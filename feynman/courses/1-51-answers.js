Feynman.add('1-51', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>The Mach number compares the source speed with the wave speed in the medium. Divide in that order,</p><span class=\"fl-display\">M=\\frac{v_s}{c_w}=\\frac{425\\,\\mathrm{m/s}}{340\\,\\mathrm{m/s}}=1.25.</span><p>The units cancel. Since <span class=\"fl-inline\">M&gt;1</span>, the source outruns disturbances sent out earlier and a Mach cone is possible.</p>",
  "other": {
   "A": "<p><i>0.800</i> is <i>c<sub>w</sub>/v<sub>s</sub></i>, the reciprocal of the requested Mach number.</p>",
   "C": "<p>This value would require a source speed near <span class=\"fl-inline\">1.77(340)=602</span> metres per second.</p>",
   "D": "<p>Subtracting the two speeds gives <i>85.0 m/s</i>, not a dimensionless ratio.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>In time <span class=\"fl-inline\">t</span> a wavefront expands by <span class=\"fl-inline\">340t</span> meters while the source moves <span class=\"fl-inline\">425t</span> meters. The radius meets the tangent cone at right angles, so <span class=\"fl-inline\">\\sin\\theta=340/425=0.800</span>. Thus <span class=\"fl-inline\">\\theta=53.1^\\circ</span> from the direction of motion. The full opening is twice that angle.</p>",
  "other": {
   "A": "<p><i>21.8<sup>°</sup></i> would correspond to a much larger Mach number.</p>",
   "B": "<p>The angle complementary to the cone half-angle is <span class=\"fl-inline\">\\arccos(0.800)\\simeq36.9^\\circ</span>. Neither the requested angle nor its complement is <span class=\"fl-inline\">38.7^\\circ</span>.</p>",
   "C": "<p>This is close to <span class=\"fl-inline\">\\arctan(425/340)</span>. The source displacement is the hypotenuse of the tangent triangle, so the relevant ratio is a sine.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>A wavelet emitted a time <span class=\"fl-inline\">\\tau</span> ago has radius <span class=\"fl-inline\">c_w\\tau</span>. The source has moved only <span class=\"fl-inline\">0.90c_w\\tau</span> from its center, leaving the source inside that wavelet. Fronts crowd ahead, but a tangent cone would require</p><span class=\"fl-display\">\\sin\\theta=\\frac{c_w}{v_s}=\\frac1{0.90}&gt;1.</span><p>There is no real cone angle in this subsonic regime.</p>",
  "other": {
   "B": "<p><i>sinθ=c<sub>w</sub>/v<sub>s</sub>=1/0.90&gt;1</i>, so no real Mach angle exists.</p>",
   "C": "<p>A subsonic source still emits disturbances and can show a Doppler pattern.</p>",
   "D": "<p>A sine greater than one signals failure of the cone regime, not an angle above <i>90<sup>°</sup></i>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 3,
  "why": "<p>The cone is tangent to the family of wavelets emitted along the source's past path.</p><p>Thinking historically explains why observers along a corridor hear a sonic boom: the moving envelope sweeps over them after emission from many earlier positions.</p>",
  "other": {
   "A": "<p>Material parcels oscillate or flow locally; one parcel does not trace the entire cone.</p>",
   "B": "<p>One emission creates one expanding wavefront, not the persistent envelope.</p>",
   "D": "<p>The construction concerns a wave speed in a medium and does not define the vacuum causal boundary.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>The half-angle satisfies <span class=\"fl-inline\">\\sin\\theta=1/M</span>. As the speed ratio increases, the right side decreases,</p><span class=\"fl-display\">\\theta(1.2)=\\arcsin(1/1.2)\\simeq56.4^\\circ,</span><span class=\"fl-display\">\\theta(3.0)=\\arcsin(1/3)\\simeq19.5^\\circ.</span><p>As <span class=\"fl-inline\">M\\to1^+</span> the half-angle approaches <span class=\"fl-inline\">90^\\circ</span>. For very large <span class=\"fl-inline\">M</span> it tends to zero.</p>",
  "other": {
   "A": "<p>The standard half-angle stays between <i>0<sup>°</sup></i> and <i>90<sup>°</sup></i>.</p>",
   "C": "<p>A fixed sound speed does not fix the ratio when source speed changes.</p>",
   "D": "<p>The formula is defined for every <i>M&gt;1</i>; higher Mach numbers make narrower cones.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>A transparent dielectric with refractive index <span class=\"fl-inline\">n&gt;1</span> supports a light phase speed <span class=\"fl-inline\">c/n</span>. Coherent emission at that frequency is possible when a charged particle satisfies</p><span class=\"fl-display\">\\frac cn&lt;v&lt;c,\\qquad\\beta n&gt;1</span><p>with <span class=\"fl-inline\">\\beta=v/c</span>. The speed threshold concerns the wave in the material. The particle remains slower than light in vacuum.</p>",
  "other": {
   "B": "<p>Relativity governs all physical processes, including electromagnetic fields in matter.</p>",
   "C": "<p>A massive particle never needs to cross the vacuum speed <i>c</i>.</p>",
   "D": "<p>Matter reduces the relevant phase speed; it does not increase the invariant vacuum speed.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>At the threshold <span class=\"fl-inline\">\\beta n=1</span>, so the limiting speed is</p><span class=\"fl-display\">v_{\\rm th}=\\frac cn=\\frac{c}{1.40}\\simeq0.714c.</span><p>Emission at a finite cone angle requires speed above that value. If the index depends on wavelength, the threshold can also vary with wavelength.</p>",
  "other": {
   "A": "<p><i>0.400c</i> comes from subtracting rather than taking the reciprocal of <i>n</i>.</p>",
   "B": "<p>At <span class=\"fl-inline\">v=0.600c</span> the product <span class=\"fl-inline\">\\beta n=0.840</span> is still below one.</p>",
   "C": "<p><i>1.40c</i> is impossible for a massive particle and reverses the index.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 4,
  "why": "<p>Keep the phase <span class=\"fl-inline\">kx-\\omega t</span> fixed as a crest moves. Differentiating along the crest gives <span class=\"fl-inline\">k\\,dx/dt=\\omega</span>, hence <span class=\"fl-inline\">v_p=\\omega/k</span>. The envelope speed for a narrow packet is <span class=\"fl-inline\">d\\omega/dk</span> and can differ from that ratio.</p>",
  "other": {
   "A": "<p>Group velocity is <i>dω/dk</i>, a slope of the dispersion curve.</p>",
   "B": "<p>Material velocity describes local motion of the medium and is not fixed by <i>ω/k</i>.</p>",
   "D": "<p>A nonlinear shock-front speed follows jump conditions and can differ from small-wave phase speed.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 4,
  "why": "<p>In a dispersive medium, different wave numbers can have different phase speeds even for infinitesimal signals. For example, small deep-water gravity waves have <span class=\"fl-inline\">v_p=\\sqrt{g/k}</span>. Nonlinearity means superposition fails. A finite compression can then travel faster than the smaller disturbances ahead of it. Both effects can occur together.</p>",
  "other": {
   "B": "<p>Both effects occur in many gases, liquids, solids, plasmas, and optical systems.</p>",
   "C": "<p>Attenuation is loss of amplitude with propagation and is conceptually distinct.</p>",
   "D": "<p>Dispersion changes relative phase accumulation and can reshape a packet even without attenuation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 5,
  "why": "<p>In an ordinary gas the local sound speed scales as <span class=\"fl-inline\">\\sqrt T</span> for fixed composition and heat-capacity ratio. Compression warms the gas and can also give it forward velocity <span class=\"fl-inline\">u</span>. The forward propagation speed <span class=\"fl-inline\">u+c</span> can therefore be higher behind the front. Faster portions catch up from the rear and steepen the leading edge until dissipative transport matters.</p>",
  "other": {
   "A": "<p>Energy loss may broaden or weaken a wave but does not explain why its rear overtakes its front.</p>",
   "B": "<p>Acoustic steepening occurs without gravity being the longitudinal restoring mechanism.</p>",
   "C": "<p>With a single translation speed the profile would keep its shape, so the rear could never catch the front.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 5,
  "why": "<p>For fixed composition the ideal-gas relation <span class=\"fl-inline\">c^2=\\gamma RT/\\mu</span> makes the squared speed proportional to absolute temperature. Taking the square root of the ratio gives</p><span class=\"fl-display\">\\frac{c_2}{c_1}=\\sqrt{\\frac{363}{300}}=\\sqrt{1.210}=1.100.</span><p>A <span class=\"fl-inline\">21\\%</span> temperature increase raises the sound speed by <span class=\"fl-inline\">10\\%</span>.</p>",
  "other": {
   "A": "<p><i>1.210</i> is the temperature ratio, but speed scales with its square root.</p>",
   "C": "<p><i>1.464</i> is the square of the temperature ratio and has no role here.</p>",
   "D": "<p><i>0.909</i> is the reciprocal speed factor and would describe reversing the comparison.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 5,
  "why": "<p>Nonlinear propagation steepens the front. As the distance over which the gas properties change becomes small, collisions transport momentum and energy across a significant fraction of that distance. Viscosity and thermal conduction oppose further sharpening, giving a layer of finite thickness.</p>",
  "other": {
   "A": "<p>Gravity is not what regularizes an acoustic shock at molecular scale.</p>",
   "B": "<p>The source may continue moving while the front propagates.</p>",
   "D": "<p>Mass conservation allows a thin transition; it does not demand an infinitely broad one.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 5,
  "why": "<p>For a steady adiabatic shock, total energy flux includes kinetic energy and enthalpy. As the flow slows in the front's frame, enthalpy increases. Irreversible processes inside the layer produce entropy, giving <span class=\"fl-inline\">s_2&gt;s_1</span> for a compressive shock even though the total energy flux is conserved.</p>",
  "other": {
   "A": "<p>Adiabatic isolation from distant surroundings does not prevent entropy generation inside an irreversible layer.</p>",
   "B": "<p>Compression generally raises temperature behind the shock.</p>",
   "D": "<p>Organized mechanical energy may degrade, but the complete total-energy ledger remains conserved.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>Ambient acoustic speed describes infinitesimal signals in the state ahead. A finite shock speed depends on the nonlinear jump and overpressure.</p><p>As the blast spreads and weakens, its speed approaches the ordinary sound speed, consistent with the linear limit.</p>",
  "other": {
   "B": "<p>Momentum conservation is essential to blast-wave dynamics.</p>",
   "C": "<p>An infinitesimal pressure change gives the acoustic limit. A strong front separates states with a finite difference in pressure.</p>",
   "D": "<p>Small-signal sound speed is not an absolute ceiling for a strong front.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 6,
  "why": "<p>In the frame of the bore, water approaches at speed <span class=\"fl-inline\">u</span> and leaves at speed <span class=\"fl-inline\">u-v</span>. For constant density the volume flux per unit width is equal on both sides,</p><span class=\"fl-display\">uh_1=(u-v)h_2.</span><p>Rearranging gives <span class=\"fl-inline\">vh_2=u(h_2-h_1)</span>. Both sides have units of area per time. When <span class=\"fl-inline\">h_2&gt;h_1&gt;0</span> the water behind the front moves more slowly than the front.</p>",
  "other": {
   "A": "<p>This would make the water speed greater than the front speed, reversing the relative outflow.</p>",
   "B": "<p>It omits the extra volume created by the height increase behind the moving front.</p>",
   "C": "<p>The sum of depths is not the swept-volume difference.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 6,
  "why": "<p>Measure depth <span class=\"fl-inline\">z</span> downward from each local free surface. The gauge pressure is <span class=\"fl-inline\">\\rho gz</span>, so the force on a vertical section per unit width is</p><span class=\"fl-display\">F(h)=\\int_0^h\\rho gz\\,dz=\\tfrac12\\rho gh^2.</span><p>Subtract the two triangular pressure loads to get</p><span class=\"fl-display\">F(h_2)-F(h_1)=\\tfrac12\\rho g(h_2^2-h_1^2).</span><p>This vanishes at equal depths and has units of newtons per metre.</p>",
  "other": {
   "A": "<p>This is a pressure difference in <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. Integrating over depth is needed to obtain force per width in <span class=\"fl-inline\">\\mathrm{N/m}</span>.</p>",
   "C": "<p>Squaring only the depth difference ignores the two independent hydrostatic forces.</p>",
   "D": "<p>The product <i>h<sub>1</sub>h<sub>2</sub></i> does not arise from subtracting the triangular pressure profiles.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 6,
  "why": "<p>For a bore advancing into still water, conservation of mass and momentum gives</p><span class=\"fl-display\">u^2=\\frac{gh_2(h_1+h_2)}{2h_1}.</span><p>With the stated depths the length factor is <span class=\"fl-inline\">3.00\\,\\mathrm m</span>. Thus</p><span class=\"fl-display\">u=\\sqrt{29.43\\,\\mathrm{m^2/s^2}}\\simeq5.42\\,\\mathrm{m/s}.</span><p>The front outruns a small shallow-water wave in the undisturbed water, which travels at about <span class=\"fl-inline\">3.13\\,\\mathrm{m/s}</span>.</p>",
  "other": {
   "B": "<p><i>3.13 m/s</i> is <i>√(gh<sub>1</sub>)</i>, the weak-wave upstream limit.</p>",
   "C": "<p>This is <span class=\"fl-inline\">\\sqrt{gh_2}</span>, the small-wave speed relative to the deeper water. The finite bore speed also depends on <span class=\"fl-inline\">h_1</span>.</p>",
   "D": "<p><i>9.81</i> is numerically <i>g</i>, with acceleration rather than speed units.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>Mass and momentum conservation across the front give the bore speed</p><span class=\"fl-display\">u=\\sqrt{\\frac{gh_2(h_1+h_2)}{2h_1}}\\simeq5.42\\,\\mathrm{m/s}</span><p>In the moving frame, volume flow per unit width is the same on both sides, <span class=\"fl-inline\">uh_1=(u-v)h_2</span>. Thus <span class=\"fl-inline\">v=u(1-h_1/h_2)</span>, or <span class=\"fl-inline\">2.71\\,\\mathrm{m/s}</span>. The front overtakes the water it sets in motion.</p>",
  "other": {
   "A": "<p>This is the front speed, not the water speed behind it.</p>",
   "B": "<p>It introduces an extra factor of two.</p>",
   "D": "<p>A speed twice that of the front would send water through it in the wrong direction in the moving frame.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 7,
  "why": "<p>Approach equal depths from the compressive side. The finite-height expression becomes</p><span class=\"fl-display\">u^2=\\frac{gh_2(h_1+h_2)}{2h_1}\\longrightarrow\\frac{gh(2h)}{2h}=gh.</span><p>Taking the positive root gives <span class=\"fl-inline\">\\sqrt{gh}</span>, the small-amplitude long-wave speed in shallow water. The water's own velocity change tends to zero.</p>",
  "other": {
   "A": "<p><i>gh</i> has units of speed squared.</p>",
   "C": "<p><i>g/h</i> has units of inverse seconds squared.</p>",
   "D": "<p><i>√(g/h)</i> has units of inverse seconds, not speed.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 7,
  "why": "<p>Churning transfers organized motion into smaller eddies. Viscosity converts that kinetic energy into internal energy. The loss of mechanical energy per unit weight in the bore frame can be expressed as a head loss,</p><span class=\"fl-display\">H_1-H_2=\\frac{(h_2-h_1)^3}{4h_1h_2}&gt;0.</span><p>For <span class=\"fl-inline\">h_1=1\\,\\mathrm m</span> and <span class=\"fl-inline\">h_2=2\\,\\mathrm m</span> this is <span class=\"fl-inline\">0.125\\,\\mathrm m</span>. Total energy remains conserved.</p>",
  "other": {
   "A": "<p>Total energy remains conserved even though a simplified bulk mechanical ledger decreases.</p>",
   "B": "<p>Some potential-energy redistribution occurs, but it does not account for breaking and irreversible loss.</p>",
   "C": "<p>A standing wave can store and return energy. The churning at a breaking front dissipates ordered motion irreversibly.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 7,
  "why": "<p>In the direction of flow through the front, label the upstream and downstream depths <span class=\"fl-inline\">h_1</span> and <span class=\"fl-inline\">h_2</span>. The hydraulic head loss is proportional to</p><span class=\"fl-display\">\\frac{(h_2-h_1)^3}{4h_1h_2}.</span><p>Reversing the sharp jump reverses the sign of this expression. That would require mechanical energy to increase without an external supply. In the shallow-water model a freely expanding disturbance instead spreads into a rarefaction.</p>",
  "other": {
   "A": "<p>Shallower long-wave regions support lower, not greater, <i>√(gh)</i> speed.</p>",
   "B": "<p>Water can certainly flow toward a lower depth under suitable conditions.</p>",
   "C": "<p>The pressure relative to the surface grows as <span class=\"fl-inline\">\\rho gz</span> at depth <span class=\"fl-inline\">z</span>, which is why the two sides exert different forces.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 8,
  "why": "<p>A transverse displacement changes shape without compressing a small element to first order. A solid can supply the restoring shear stress <span class=\"fl-inline\">G\\partial_xu</span> for transverse displacement <span class=\"fl-inline\">u</span>. An ordinary fluid at rest has zero static shear modulus. Its finite bulk modulus still supports longitudinal sound.</p>",
  "other": {
   "A": "<p>Fluids have a bulk modulus and therefore can carry longitudinal sound.</p>",
   "C": "<p>Both fluids and solids have finite density.</p>",
   "D": "<p>A free surface supports special interface waves but is not required for an S body wave in a solid.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 8,
  "why": "<p>For a transverse displacement <span class=\"fl-inline\">u(x,t)</span>, the shear stress is <span class=\"fl-inline\">\\tau=G\\partial_xu</span>. The stress difference across a thin slice gives the force per volume,</p><span class=\"fl-display\">\\rho u_{tt}=\\partial_x\\tau=G u_{xx}.</span><p>Comparing with the wave equation gives <span class=\"fl-inline\">v_S=\\sqrt{G/\\rho}</span>. The squared speed has units <span class=\"fl-inline\">\\mathrm{Pa}/(\\mathrm{kg/m^3})=\\mathrm{m^2/s^2}</span>.</p>",
  "other": {
   "A": "<p><i>√(K/ρ)</i> represents only a bulk-compression scale and omits shear geometry.</p>",
   "B": "<p>This is the P-wave speed in an isotropic solid.</p>",
   "D": "<p>Inverting the ratio gives time per length rather than speed.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 8,
  "why": "<p>A longitudinal plane wave in an isotropic solid involves both volume change and shear strain. The longitudinal modulus is</p><span class=\"fl-display\">K+\\tfrac43G=(36+24)\\,\\mathrm{GPa}=60\\,\\mathrm{GPa}.</span><p>Convert the modulus to pascals before dividing by the density,</p><span class=\"fl-display\">v_P=\\sqrt{\\frac{60\\times10^9}{6000}}\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\simeq3.16\\,\\mathrm{km/s}.</span>",
  "other": {
   "B": "<p><i>1.73 km/s</i> is the S-wave speed from <i>G</i> alone.</p>",
   "C": "<p>A speed near <span class=\"fl-inline\">7.75\\,\\mathrm{km/s}</span> would follow from the same modulus at density <span class=\"fl-inline\">1000\\,\\mathrm{kg/m^3}</span>, one sixth of the stated density.</p>",
   "D": "<p>It would require a modulus-to-density ratio ten times larger.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 8,
  "why": "<p>Transverse motion uses the shear modulus alone. Substituting <span class=\"fl-inline\">G=18\\times10^9\\,\\mathrm{Pa}</span> gives</p><span class=\"fl-display\">v_S^2=\\frac G\\rho=3.00\\times10^6\\,\\mathrm{m^2/s^2},</span><span class=\"fl-display\">v_S\\simeq1.73\\,\\mathrm{km/s}.</span><p>The larger longitudinal modulus <span class=\"fl-inline\">K+4G/3</span> is consistent with <span class=\"fl-inline\">v_P&gt;v_S</span>.</p>",
  "other": {
   "A": "<p>A speed of <span class=\"fl-inline\">3.16\\,\\mathrm{km/s}</span> follows from the longitudinal modulus <span class=\"fl-inline\">60\\,\\mathrm{GPa}</span>.</p>",
   "C": "<p>This speed would require <span class=\"fl-inline\">G=\\rho v_S^2\\simeq180\\,\\mathrm{GPa}</span>, ten times the given shear modulus.</p>",
   "D": "<p>The material has nonzero <i>G</i>, so it supports a shear wave.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 9,
  "why": "<p>Oblique incidence commonly produces reflected and transmitted P and S waves, subject to angle and material properties.</p><p>Mode conversion explains how an S-like arrival may occur after a path segment through a layer that itself transmits only P body waves.</p>",
  "other": {
   "A": "<p>An interface can reflect and transmit energy; absorption is not the only outcome.</p>",
   "B": "<p>A reflected S component may occur, but it is not generally the sole component.</p>",
   "C": "<p>Boundary conditions on displacement and stress allow polarization conversion.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>A chain displacement proportional to <span class=\"fl-inline\">e^{i(kja-\\omega t)}</span> gains a factor <span class=\"fl-inline\">e^{ika}</span> at the next site. At <span class=\"fl-inline\">k=\\pi/a</span> that factor is <span class=\"fl-inline\">-1</span>. Neighbors move oppositely, changing each spring length maximally for a given amplitude. The wavelength is <span class=\"fl-inline\">2a</span>, and <span class=\"fl-inline\">|\\sin(ka/2)|</span> reaches one.</p>",
  "other": {
   "B": "<p>The <i>k=0</i> translation has zero frequency because no spring changes length.</p>",
   "C": "<p>Discrete sampling supplies no distinct mode with wavelength arbitrarily below the spacing.</p>",
   "D": "<p>The zone-edge frequency is maximal while group velocity approaches zero.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 9,
  "why": "<p>The maximum occurs where the sine factor in <span class=\"fl-inline\">\\omega=2\\sqrt{\\kappa/m}\\,|\\sin(ka/2)|</span> reaches unit magnitude. Here</p><span class=\"fl-display\">\\frac{\\kappa}{m}=\\frac{25}{1.00\\times10^{-25}}\\,\\mathrm{s^{-2}}</span><span class=\"fl-display\">=2.50\\times10^{26}\\,\\mathrm{s^{-2}}.</span><p>Taking the square root and doubling gives <span class=\"fl-inline\">\\omega_{\\max}\\simeq3.16\\times10^{13}\\,\\mathrm{rad/s}</span>. The result is angular frequency. Divide by <span class=\"fl-inline\">2\\pi</span> to get hertz.</p>",
  "other": {
   "A": "<p><i>5.00×10<sup>13</sup></i> results from replacing <i>√(2.50)</i> by <i>2.50</i> before applying the factor of two.</p>",
   "B": "<p>This is the raw ratio's mantissa used as though it were a frequency.</p>",
   "D": "<p>Squaring this value gives <span class=\"fl-inline\">10^{28}\\,\\mathrm{s^{-2}}</span>, ten times the required <span class=\"fl-inline\">4\\kappa/m</span>.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 9,
  "why": "<p>In the long-wave limit <span class=\"fl-inline\">|ka|\\ll1</span>, the argument of the lattice sine is small. On the positive-frequency branch,</p><span class=\"fl-display\">\\omega=2\\sqrt{\\kappa/m}\\,|\\sin(ka/2)|</span><span class=\"fl-display\">\\simeq a\\sqrt{\\kappa/m}\\,|k|.</span><p>For <span class=\"fl-inline\">k&gt;0</span>, the phase and group speeds therefore both approach <span class=\"fl-inline\">a\\sqrt{\\kappa/m}</span>. This is the continuum sound limit.</p>",
  "other": {
   "A": "<p>Atomic inertia remains finite at every wave number.</p>",
   "B": "<p>The spring constant is a fixed model parameter.</p>",
   "D": "<p>The long-wave group speed is nearly constant and nonzero; it vanishes only near the zone edge in this model.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 9,
  "why": "<p>On the branch <span class=\"fl-inline\">0&lt;k&lt;\\pi/a</span>, differentiate the dispersion law,</p><span class=\"fl-display\">v_g=\\frac{d\\omega}{dk}=a\\sqrt{\\kappa/m}\\cos(ka/2).</span><p>At the edge the cosine tends to zero while the frequency tends to <span class=\"fl-inline\">2\\sqrt{\\kappa/m}</span>. Neighboring atoms can oscillate rapidly even when a narrow packet advances very slowly.</p>",
  "other": {
   "A": "<p>The dispersion curve flattens rather than becoming vertical.</p>",
   "C": "<p>Elastic propagation in matter is not set by vacuum light speed.</p>",
   "D": "<p>The derivative does not become twice the ratio <i>ω/k</i> at the band edge.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 10,
  "why": "<p>Consider equal paths through an isotropic solid. Subtracting the squared speeds gives</p><span class=\"fl-display\">v_P^2-v_S^2=\\frac{K+G/3}{\\rho}&gt;0</span><p>for positive bulk modulus <span class=\"fl-inline\">K</span>, shear modulus <span class=\"fl-inline\">G</span> and density <span class=\"fl-inline\">\\rho</span>. The same distance takes less time at <span class=\"fl-inline\">v_P</span>. The delay grows with distance when the speeds are constant.</p>",
  "other": {
   "A": "<p>Arrival order is controlled mainly by speed and path, not guaranteed amplitude.</p>",
   "B": "<p>S waves propagate in solids, including Earth's mantle, but not through an ordinary fluid body.</p>",
   "C": "<p>P and S disturbances are generated during the same source process.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 10,
  "why": "<p>Both pulses leave together and cover the same distance <span class=\"fl-inline\">D</span>. Subtract their travel times to remove the unknown origin time,</p><span class=\"fl-display\">\\Delta t=D\\left(\\frac1{v_S}-\\frac1{v_P}\\right).</span><p>The delay per kilometre is <span class=\"fl-inline\">0.200-0.125=0.075\\,\\mathrm{s/km}</span>. Thus <span class=\"fl-inline\">D=60/0.075=800\\,\\mathrm{km}</span>. The two travel times are <span class=\"fl-inline\">100\\,\\mathrm{s}</span> and <span class=\"fl-inline\">160\\,\\mathrm{s}</span>.</p>",
  "other": {
   "B": "<p><span class=\"fl-inline\">(8-5)\\times60</span> gives the separation the waves gain during a common <span class=\"fl-inline\">60\\,\\mathrm{s}</span> of travel. The given interval instead runs between their arrivals.</p>",
   "C": "<p><span class=\"fl-inline\">480\\,\\mathrm{km}</span> is the distance the faster wave travels in <span class=\"fl-inline\">60\\,\\mathrm{s}</span>. At that range the arrivals would differ by only <span class=\"fl-inline\">36\\,\\mathrm{s}</span>.</p>",
   "D": "<p>This distance gives <span class=\"fl-inline\">1300(1/5-1/8)=97.5\\,\\mathrm{s}</span> of delay, longer than observed.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 10,
  "why": "<p>The outer core's negligible static shear modulus blocks direct S body waves; other evidence shows the inner core is solid.</p>",
  "other": {
   "A": "<p>P waves propagate through both core layers, and the solid inner core has elastic modes.</p>",
   "C": "<p>P-wave refraction through the outer core is central evidence for its properties.</p>",
   "D": "<p>Core structure is inferred remotely from seismology and related geophysical data.</p><p>\"The core is liquid\" is too coarse: modern Earth models distinguish liquid outer and solid inner regions.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 10,
  "why": "<p>A P wave can travel through the fluid outer core and generate an S component when it meets a solid boundary obliquely.</p><p>Mode labels describe each path segment. A final S segment does not require the entire route to have been S.</p>",
  "other": {
   "B": "<p>A seismometer records ground motion; it does not manufacture a seismic path from light.</p>",
   "C": "<p>An ordinary fluid has no propagating S body wave.</p>",
   "D": "<p>Arrival timing is one of the main constraints on path and velocity structure.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 11,
  "why": "<p>After a large earthquake, several free oscillations can persist together. Fourier analysis separates them by frequency. A narrow peak marks a sustained component in the record. Comparing its frequency with predicted normal modes constrains the density and elastic properties of the Earth.</p>",
  "other": {
   "A": "<p>A complicated time trace can contain many coherent sinusoidal components.</p>",
   "B": "<p>Mode frequencies belong to Earth as an oscillator, not to one geographic source location.</p>",
   "D": "<p>Fourier decomposition uses linear superposition rather than disproving it.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 11,
  "why": "<p>Rotation, ellipticity, or internal heterogeneity can shift formerly equivalent mode orientations by slightly different amounts.</p><p>Resolving the split requires an observation long enough that frequency resolution is smaller than the separation.</p>",
  "other": {
   "A": "<p>Frequency is not a conserved substance; splitting reflects changed dynamics.</p>",
   "B": "<p>Vanishing moduli would remove elastic restoring forces rather than create nearby resonances.</p>",
   "C": "<p>Perfect spherical symmetry and no rotation preserve, rather than lift, many degeneracies.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 11,
  "why": "<p>Set <span class=\"fl-inline\">z=0</span> at the undisturbed surface, positive upward. To first order a parcel at mean height <span class=\"fl-inline\">z</span> has displacement components proportional to <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\sin\\theta</span>, both with magnitude scale <span class=\"fl-inline\">ae^{kz}</span>. Squaring and adding gives a circle of radius <span class=\"fl-inline\">ae^{kz}</span>. At depth <span class=\"fl-inline\">1/k</span> the radius falls to <span class=\"fl-inline\">a/e</span>. Small forward drift can appear at higher order.</p>",
  "other": {
   "A": "<p>The crest pattern advances, but one parcel mostly oscillates around a local position.</p>",
   "B": "<p>Incompressibility requires horizontal flow as the surface rises and falls.</p>",
   "C": "<p>The horizontal and vertical components are phase shifted, producing an orbit.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 11,
  "why": "<p>For a linear wave over a horizontal bottom the vertical dependence of the velocity potential is proportional to <span class=\"fl-inline\">\\cosh[k(z+h)]</span>, giving zero normal velocity at <span class=\"fl-inline\">z=-h</span>. The ratio of its vertical derivative to its value at the surface is <span class=\"fl-inline\">k\\tanh(kh)</span>. The free-surface conditions then give</p><span class=\"fl-display\">\\omega^2=gk\\tanh(kh).</span><p>This recovers <span class=\"fl-inline\">gk</span> for deep water and <span class=\"fl-inline\">ghk^2</span> for shallow water.</p>",
  "other": {
   "A": "<p>It lacks a square and is dimensionally inconsistent because <i>gk</i> has units of inverse seconds squared.</p>",
   "B": "<p><i>gh/k</i> has the wrong dimensions and wrong depth dependence.</p>",
   "D": "<p><i>g/k</i> has units of speed squared, not angular frequency squared.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 12,
  "why": "<p>The wave number is <span class=\"fl-inline\">k=2\\pi/\\lambda</span>, so</p><span class=\"fl-display\">kh=2\\pi\\frac{40.0\\,\\mathrm{m}}{80.0\\,\\mathrm{m}}=\\pi.</span><p>Depth and wavelength must be in the same units. Here <span class=\"fl-inline\">\\tanh\\pi\\simeq0.9963</span>, so the finite-depth phase speed is only about <span class=\"fl-inline\">0.19\\%</span> below the deep-water value.</p>",
  "other": {
   "B": "<p>This is only the depth-to-wavelength ratio <i>h/λ</i>, before multiplying by <i>2π</i>.</p>",
   "C": "<p>It would correspond to depth equal to one full wavelength.</p>",
   "D": "<p>It reports the depth numerically without making a dimensionless comparison.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 12,
  "why": "<p>For deep water <span class=\"fl-inline\">\\omega^2=gk</span>. Divide by <span class=\"fl-inline\">k^2</span> and use <span class=\"fl-inline\">k=2\\pi/\\lambda</span> to find</p><span class=\"fl-display\">v_p^2=\\frac{g\\lambda}{2\\pi}\\simeq62.45\\,\\mathrm{m^2/s^2}.</span><p>Taking the square root gives <span class=\"fl-inline\">v_p\\simeq7.90\\,\\mathrm{m/s}</span>. A narrow packet at this wavelength travels at half that speed, about <span class=\"fl-inline\">3.95\\,\\mathrm{m/s}</span>.</p>",
  "other": {
   "A": "<p>A crest speed of <span class=\"fl-inline\">2.50\\,\\mathrm{m/s}</span> would imply <span class=\"fl-inline\">\\lambda=2\\pi v_p^2/g\\simeq4.00\\,\\mathrm m</span>, one tenth the given wavelength.</p>",
   "C": "<p>It is close to <i>√(gλ)</i>, missing the factor <i>2π</i>.</p>",
   "D": "<p>It is the value inside the square root, with speed-squared dimensions.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 12,
  "why": "<p>Crest speed is the ratio <span class=\"fl-inline\">\\omega/k</span>, while a narrow packet travels at the slope of the dispersion curve. For <span class=\"fl-inline\">\\omega=\\sqrt{gk}</span>,</p><span class=\"fl-display\">v_g=\\frac{d\\omega}{dk}=\\frac12\\sqrt{\\frac{g}{k}}=\\frac{v_p}{2}.</span><p>The envelope and its energy move more slowly than the crests.</p>",
  "other": {
   "B": "<p>Equality occurs in a nondispersive linear <i>ω(k)</i>, not deep-water gravity waves.</p>",
   "C": "<p>It reverses the factor and the observed crest-through-packet motion.</p>",
   "D": "<p>Both speeds scale as <i>√(λ)</i> in this regime.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 12,
  "why": "<p>Use the envelope speed <span class=\"fl-inline\">v_g=v_p/2=5.00\\,\\mathrm{m/s}</span>. First convert <span class=\"fl-inline\">5.00\\,\\mathrm{km}</span> to <span class=\"fl-inline\">5000\\,\\mathrm m</span>. The travel time is</p><span class=\"fl-display\">t=\\frac{5000\\,\\mathrm m}{5.00\\,\\mathrm{m/s}}=1000\\,\\mathrm s.</span><p>A phase front would traverse the same distance in <span class=\"fl-inline\">500\\,\\mathrm s</span> in an extended wave train.</p>",
  "other": {
   "A": "<p>It uses twice the phase speed.</p>",
   "B": "<p>It uses <i>v<sub>p</sub>=10.0 m/s</i> instead of the envelope speed.</p>",
   "C": "<p>A travel time of <span class=\"fl-inline\">750\\,\\mathrm s</span> would require a group speed of <span class=\"fl-inline\">6.67\\,\\mathrm{m/s}</span>, two thirds of the stated phase speed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 12,
  "why": "<p>The overlap of neighboring frequencies gives a slow envelope traveling at <span class=\"fl-inline\">v_g</span>. Relative to it, a crest advances at <span class=\"fl-inline\">v_p-v_g=v_p/2</span> for a narrow deep-water gravity-wave packet. As the crest crosses the packet its amplitude grows and then falls because the components move into and out of phase.</p>",
  "other": {
   "A": "<p>Mass and energy remain conserved; no water is created or destroyed.</p>",
   "C": "<p>For deep gravity waves <i>v<sub>g</sub>=v<sub>p</sub>/2</i>, not zero.</p>",
   "D": "<p>Parcels orbit locally and crests are patterns, not permanent material labels.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">kh\\ll1</span> expand <span class=\"fl-inline\">\\tanh(kh)</span> to first order in <span class=\"fl-inline\">kh</span>. The dispersion law becomes</p><span class=\"fl-display\">\\omega^2=gk\\tanh(kh)\\simeq ghk^2.</span><p>For positive <span class=\"fl-inline\">k</span> both <span class=\"fl-inline\">\\omega/k</span> and <span class=\"fl-inline\">d\\omega/dk</span> approach <span class=\"fl-inline\">\\sqrt{gh}</span>. The leading speed depends on depth and is independent of wavelength.</p>",
  "other": {
   "A": "<p>When <span class=\"fl-inline\">kh\\gg1</span>, the hyperbolic tangent tends to one and <span class=\"fl-inline\">\\omega/k</span> approaches <span class=\"fl-inline\">\\sqrt{g/k}</span>. In shallow water the depth remains in the leading term.</p>",
   "B": "<p>The quantity <span class=\"fl-inline\">g/k</span> has units <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span> and is the squared phase speed for the deep-water limit.</p>",
   "D": "<p>The product <span class=\"fl-inline\">gh</span> has units of speed squared. For example, at <span class=\"fl-inline\">h=1.00\\,\\mathrm m</span> and <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span> the speed is about <span class=\"fl-inline\">3.13\\,\\mathrm{m/s}</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 13,
  "why": "<p>When <span class=\"fl-inline\">kh\\ll1</span> the squared wave speed is <span class=\"fl-inline\">gh</span>. With <span class=\"fl-inline\">h=4.00\\,\\mathrm m</span>,</p><span class=\"fl-display\">v^2=9.81(4.00)\\,\\mathrm{m^2/s^2}=39.24\\,\\mathrm{m^2/s^2}.</span><p>Taking the positive root gives <span class=\"fl-inline\">v\\simeq6.26\\,\\mathrm{m/s}</span>. Quadrupling the depth would double the speed if the wave remained long compared with the depth.</p>",
  "other": {
   "A": "<p>It takes <i>√(h)</i> but omits <i>g</i>.</p>",
   "B": "<p>It repeats the depth as a speed.</p>",
   "D": "<p><i>39.2</i> is <i>gh</i>, the value before taking the square root.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 13,
  "why": "<p>Write <span class=\"fl-inline\">v=Cg^a\\lambda^b</span> with dimensionless <span class=\"fl-inline\">C</span>. Matching powers of time and length gives</p><span class=\"fl-display\">-2a=-1,\\qquad a+b=1.</span><p>Thus <span class=\"fl-inline\">a=b=1/2</span>. Only the wave dynamics can fix <span class=\"fl-inline\">C</span>. Inserting <span class=\"fl-inline\">k=2\\pi/\\lambda</span> into <span class=\"fl-inline\">v_p^2=g/k</span> gives <span class=\"fl-inline\">C=1/\\sqrt{2\\pi}</span> for the phase speed.</p>",
  "other": {
   "A": "<p>Dimensional analysis cannot determine pure numerical constants such as <i>2π</i>.</p>",
   "C": "<p>Density cancels for ideal gravity waves because it scales both inertia and restoring pressure.</p>",
   "D": "<p>The dimensional scale explicitly contains wavelength.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 13,
  "why": "<p>At small slopes the curvature of a sinusoidal displacement of amplitude <span class=\"fl-inline\">a</span> scales as <span class=\"fl-inline\">k^2a</span>. The associated restoring pressure has amplitude <span class=\"fl-inline\">\\sigma k^2a</span>. The moving mass per unit area scales as <span class=\"fl-inline\">\\rho/k</span> in deep water. Dividing pressure by this mass and then by <span class=\"fl-inline\">a</span> explains the cubic dependence in</p><span class=\"fl-display\">\\omega^2=gk+\\frac{\\sigma}{\\rho}k^3.</span><p>The terms become equal at <span class=\"fl-inline\">k=\\sqrt{\\rho g/\\sigma}</span>. Capillarity dominates at larger wave numbers.</p>",
  "other": {
   "A": "<p><i>ρ g/k</i> is not the capillary contribution to angular frequency squared.</p>",
   "B": "<p><i>σ k/ρ</i> has speed-squared dimensions rather than inverse-time-squared dimensions.</p>",
   "C": "<p>It gives the opposite wave-number dependence and would make capillarity weaker at short wavelengths.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 14,
  "why": "<p>A Fourier component of a steady wake must keep its phase at the moving hull. With boat velocity <span class=\"fl-inline\">\\mathbf U</span> this requires</p><span class=\"fl-display\">\\omega(\\mathbf k)=\\mathbf k\\cdot\\mathbf U.</span><p>Thus <span class=\"fl-inline\">v_p(k)=U\\cos\\alpha</span> where <span class=\"fl-inline\">\\alpha</span> is the angle between <span class=\"fl-inline\">\\mathbf k</span> and <span class=\"fl-inline\">\\mathbf U</span>. Different wavelengths select different directions. Energy travels at the group velocity, so the observed wake also depends on the motion of packets relative to the hull.</p>",
  "other": {
   "B": "<p>A hull exerts pressure and shear forces on water and thereby generates disturbances.</p>",
   "C": "<p>Gravity and surface tension provide restoring forces.</p>",
   "D": "<p>Group velocity is generally finite and directs wave energy away from the track.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 14,
  "why": "<p>For deep-water swell the energy travels with the packet at</p><span class=\"fl-display\">v_g=\\tfrac12\\sqrt{\\frac{g\\lambda}{2\\pi}}.</span><p>Compare two packets emitted together and traveling the same distance. A fourfold increase in wavelength doubles the group speed and halves the arrival time. Longer waves therefore arrive first.</p>",
  "other": {
   "A": "<p>Simultaneous arrival would indicate negligible dispersion over the band.</p>",
   "C": "<p>Parcel attachment to crests is false and would not diagnose wavelength-dependent speed.</p>",
   "D": "<p>Units of amplitude say nothing about dispersion.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 14,
  "why": "<p>For a swell arrival, first check whether the depth permits the deep-water approximation, then identify the envelope as the object being timed. Choose the group speed from the appropriate dispersion law and check that distance divided by speed has units of time. In the long-wave shallow limit the calculation should recover travel time <span class=\"fl-inline\">L/\\sqrt{gh}</span>.</p>",
  "other": {
   "A": "<p>A memorized formula may refer to the wrong velocity or asymptotic regime.</p>",
   "B": "<p>Shocks are nonlinear and water or lattice waves can be dispersive.</p>",
   "D": "<p>Moving-source geometry depends critically on properties of the medium.</p>"
  }
 },
 "FRQ-01": {
  "page": 18,
  "why": "<p><b>(a)</b> At equal intervals, draw circles centered on the aircraft's earlier positions. A circle emitted <i>τ</i> ago has radius <i>c<sub>w</sub>τ</i>, while its center is <i>v<sub>s</sub>τ</i> behind the current aircraft. Since <i>v<sub>s</sub>&gt;c<sub>w</sub></i>, the aircraft lies outside every older circle. Their common tangent is the two-dimensional section of a trailing cone. It is an envelope of many emissions, not one ray or one material path.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-51-01.svg\" width=\"720\" height=\"612\" alt=\"Four sound circles expand from past positions. The aircraft is at the tip of their common tangents. A radius meets the upper tangent at 90 degrees. The lower tangent reaches an observer 4.00 km behind and 2.63 km below the tip.\"></button><figcaption>The blue circles show emissions separated by equal time intervals. The radius <span class=\"fl-inline\">r=c_w\\tau</span> to the tangent gives <span class=\"fl-inline\">\\sin\\theta=c_w/v_s</span>. The lower triangle gives <span class=\"fl-inline\">H=x\\tan\\theta</span>.</figcaption></figure><p><b>(b)</b> Divide the source speed by the sound speed. During the same time interval, their distances give the hypotenuse and opposite side of the right triangle tangent to an earlier sound sphere. Thus the cone half-angle has sine <span class=\"fl-inline\">1/M</span>.</p><span class=\"fl-display\">M=\\frac{600}{330}=1.818.</span><p>The half-angle satisfies</p><span class=\"fl-display\">\\sin \\theta =\\frac{330}{600}=0.550,\\quad \\theta =33.4^\\circ.</span><p><b>(c)</b> In the vertical section, the trailing cone makes angle <i>θ</i> with the backward horizontal axis. With horizontal separation <i>x=4.00 km</i> and altitude <i>H</i>,</p><span class=\"fl-display\">\\tan\\theta =\\frac Hx,\\quad  H=(4.00\\,\\mathrm{km})\\tan33.4^\\circ=2.63\\,\\mathrm{km}.</span><p><b>(d)</b> Assumptions include constant aircraft velocity, homogeneous still air with one nondispersive sound speed, pointlike or far-field source geometry, and a weak straight front. Increasing <i>v<sub>s</sub></i> reduces <i>c<sub>w</sub>/v<sub>s</sub></i>, so <i>θ</i> narrows.</p>",
  "review": "<ul><li><b>(a), 3:</b> successive centers and radii (1), common tangent/envelope (1), trailing cone interpretation (1).</li><li><b>(b), 3:</b> <i>M=1.818</i> (1), Mach relation (1), <i>33.4<sup>°</sup></i> (1).</li><li><b>(c), 3:</b> correct triangle (1), tangent relation (1), <i>2.63 km</i> (1).</li><li><b>(d), 3:</b> two valid assumptions (2), correct narrowing trend with reason (1).</li></ul><p><b>Acceptable alternatives:</b> A clearly labeled geometric sketch may replace the verbal construction. Using <i>33.37<sup>°</sup></i> and <i>2.63 km</i> is equivalent.</p><p><b>Common errors:</b> Using the full opening angle in the altitude triangle, taking <i>cos<sup>−1</sup>(330/600)</i>, treating the cone as a current emission, or claiming faster flight broadens the cone.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> The threshold is</p><span class=\"fl-display\">v_{\\mathrm{th}}=\\frac cn=\\frac c{1.60}=0.625c.</span><p>The particle has <i>0.850c&gt;0.625c</i>, or <i>β n=(0.850)(1.60)=1.36&gt;1</i>, so it emits Cherenkov radiation in the stated band.</p><p><b>(b)</b> Use the optical phase speed <span class=\"fl-inline\">c/n</span> for the wavefront. The ray angle is measured from the particle direction to the wave normal, giving the cosine of the angle as <span class=\"fl-inline\">(c/n)/(\\beta c)</span>.</p><span class=\"fl-display\">\\cos \\theta _C=\\frac1{1.36}=0.7353,\\quad \\theta _C=42.7^\\circ.</span><p><b>(c)</b> The particle exceeds the electromagnetic phase speed <i>c/n</i> in the material, not the invariant vacuum speed <i>c</i>. It remains subluminal. The cone is a coherent response of polarized matter and does not allow a massive particle or causal vacuum signal to outrun <i>c</i>.</p><p><b>(d)</b> If <i>n</i> decreases at longer wavelength, <i>c/n</i> and the threshold speed increase. At fixed <i>β</i>, <i>1/(β n)</i> increases, so <i>θ<sub>C</sub></i> decreases where emission remains allowed. Direction and timing of photons can measure particle velocity or reconstruct a track.</p>",
  "review": "<ul><li><b>(a), 3:</b> threshold relation (1), <i>0.625c</i> (1), emission decision with inequality (1).</li><li><b>(b), 3:</b> substitutes <i>β n=1.36</i> (1), inverse cosine (1), <i>42.7<sup>°</sup></i> (1).</li><li><b>(c), 3:</b> distinguishes material phase speed from <i>c</i> (2), states subluminal causality (1).</li><li><b>(d), 3:</b> correct threshold trend (1), angle trend (1), valid detector use (1).</li></ul><p><b>Acceptable alternatives:</b> A complementary wavefront-cone angle is acceptable only if defined and converted to the requested radiation angle.</p><p><b>Common errors:</b> Using <i>sinθ=1/(β n)</i> without changing convention, asserting the particle exceeds <i>c</i>, or reversing the index trend.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> For the same gas, <i>c ∝ √(T)</i>:</p><span class=\"fl-display\">c_2=340\\sqrt{\\frac{432}{300}}=340(1.20)=408\\,\\mathrm{m/s}.</span><p><b>(b)</b> A finite compression raises pressure and temperature. In gas at <span class=\"fl-inline\">432\\,\\mathrm K</span> a small disturbance travels at <span class=\"fl-inline\">408\\,\\mathrm{m/s}</span> relative to the local gas. If this region moves forward at speed <span class=\"fl-inline\">u</span>, its forward characteristic travels at <span class=\"fl-inline\">u+408\\,\\mathrm{m/s}</span> in the laboratory. The leading weak disturbance travels at only <span class=\"fl-inline\">340\\,\\mathrm{m/s}</span> through gas at rest. Later characteristics overtake earlier ones, shortening the leading transition and steepening the waveform.</p><p><b>(c)</b> Once the gradient spans only several mean free paths, a smooth continuum and lossless wave equation are inadequate. Molecular collisions, viscosity, and thermal conduction transfer momentum and energy across the layer and maintain a finite thickness.</p><p><b>(d)</b> Mass, momentum, and complete total energy remain conserved across a steady shock. Organized kinetic or wave energy partly becomes internal energy, and the downstream gas is hotter. Entropy increases because the layer is irreversible. Calling the overall process adiabatic means negligible heat exchange with a remote exterior; it does not mean entropy is constant.</p>",
  "review": "<ul><li><b>(a), 3:</b> square-root scaling (1), ratio <i>1.20</i> (1), <i>408 m/s</i> (1).</li><li><b>(b), 3:</b> compression raises temperature/speed (1), rear catches front (1), links to steepening (1).</li><li><b>(c), 3:</b> identifies microscopic scale (1), names transport physics (1), finite-front conclusion (1).</li><li><b>(d), 3:</b> total-energy conservation (1), entropy increase (1), adiabatic-isentropic distinction (1).</li></ul><p><b>Acceptable alternatives:</b> A characteristic-line sketch earns the same reasoning credit. The speeds are illustrative local small-signal values, not a complete shock solution.</p><p><b>Common errors:</b> Scaling speed linearly with temperature to obtain <i>490 m/s</i>, claiming energy disappears, or treating \"no external heat\" as proof of reversibility.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> Choose a fixed section behind the front and another in the undisturbed water ahead. In time <span class=\"fl-inline\">\\Delta t</span> the inflow per unit width is <span class=\"fl-inline\">vh_2\\Delta t</span> and the outflow is zero. As the front advances by <span class=\"fl-inline\">u\\Delta t</span>, the extra volume stored per unit width is <span class=\"fl-inline\">u(h_2-h_1)\\Delta t</span>. Constant density gives</p><span class=\"fl-display\">vh_2=u(h_2-h_1)</span><p><b>(b)</b> At depth <span class=\"fl-inline\">y</span> below either free surface, the gauge pressure is <span class=\"fl-inline\">p=\\rho gy</span>. Each strip of thickness <span class=\"fl-inline\">dy</span> contributes <span class=\"fl-inline\">p\\,dy</span> to the force per unit width, in <span class=\"fl-inline\">\\mathrm{N/m}</span>. Integrating gives</p><span class=\"fl-display\">F(h)=\\int_0^h\\rho gy\\,dy=\\frac12 \\rho gh^2,</span><p>and the net forward force is</p><span class=\"fl-display\">F_{\\mathrm{net}}=\\frac12\\rho  g(h_2^2-h_1^2)</span><p><b>(c)</b> In the same fixed region the length of moving water increases at rate <span class=\"fl-inline\">u</span>, so momentum builds up at rate <span class=\"fl-inline\">\\rho h_2uv</span> per unit width. Subtract the incoming momentum flux <span class=\"fl-inline\">\\rho h_2v^2</span> to find the external force per unit width. Thus</p><span class=\"fl-display\">\\rho h_2(u-v)v=\\frac12 \\rho g(h_2^2-h_1^2).</span><p>From continuity, <i>v=u(h<sub>2</sub>-h<sub>1</sub>)/h<sub>2</sub></i> and <i>u-v=uh<sub>1</sub>/h<sub>2</sub></i>. Substitute, cancel <i>ρ(h<sub>2</sub>-h<sub>1</sub>)</i>, and obtain</p><span class=\"fl-display\">\\frac{u^2h_1}{h_2}=\\frac{g(h_1+h_2)}2,\\quad  u^2=\\frac{gh_2(h_1+h_2)}{2h_1}.</span><p><b>(d)</b> Let <i>h<sub>2</sub>→ h<sub>1</sub>=h</i>. Then <i>u<sup>2</sup>→ gh</i>, so <i>u→√(gh)</i>, the long-wave shallow-water speed. Since <i>gh</i> has units <i>m<sup>2</sup>/s<sup>2</sup></i>, the units close.</p>",
  "review": "<ul><li><b>(a), 3:</b> identifies both swept volumes (2), equates them (1).</li><li><b>(b), 3:</b> hydrostatic profile (1), integration/factor one half (1), net difference (1).</li><li><b>(c), 3:</b> momentum equation (1), continuity substitution (1), final <i>u<sup>2</sup></i> (1).</li><li><b>(d), 3:</b> limit (1), square root result (1), interpretation and units (1).</li></ul><p><b>Acceptable alternatives:</b> A front-frame derivation using equal mass flux and momentum flux earns full credit if transformed consistently.</p><p><b>Common errors:</b> Using bottom pressure over the full face without one half, interchanging <i>u</i> and <i>v</i>, canceling <i>h<sub>2</sub>-h<sub>1</sub></i> before writing a valid finite-jump equation, or reporting <i>gh</i> as a speed.</p>"
 },
 "FRQ-05": {
  "page": 21,
  "why": "<p><b>(a)</b> Assume the upstream water is at rest. In the frame of the bore the discharge per unit width is <span class=\"fl-inline\">j=h_1u=h_2(u-v)</span>. Equating <span class=\"fl-inline\">j^2/h+gh^2/2</span> on the two sides gives <span class=\"fl-inline\">j^2=gh_1h_2(h_1+h_2)/2</span>. Divide by <span class=\"fl-inline\">h_1^2</span> and take the positive root for the front speed.</p><span class=\"fl-display\">u=\\sqrt{\\frac{(9.81)(1.20)(0.800+1.20)}{2(0.800)}}=\\sqrt{14.715}=3.84\\,\\mathrm{m/s}.</span><p><b>(b)</b> The downstream flow speed relative to the front is <span class=\"fl-inline\">j/h_2=u h_1/h_2</span>. Subtract it from the front speed to recover the water velocity in the laboratory.</p><span class=\"fl-display\">v=u\\left(1-\\frac{h_1}{h_2}\\right)=3.84\\left(1-\\frac{0.800}{1.20}\\right)=1.28\\,\\mathrm{m/s}.</span><p><b>(c)</b> The weak upstream shallow-water speed is</p><span class=\"fl-display\">\\sqrt{gh_1}=\\sqrt{(9.81)(0.800)}=2.80\\,\\mathrm{m/s}.</span><p>The finite compression front is faster because greater water depth supports greater shallow-water propagation speed and later disturbances pile onto the front.</p><p><b>(d)</b> Breaking and turbulence transfer organized mean-flow energy into smaller eddies and finally internal energy through viscosity; total energy remains conserved and entropy increases. Reversing the video would require heat and random motion to organize spontaneously into a sharp downward jump. A real decrease spreads as a rarefaction, so it is not the ordinary time reverse.</p>",
  "review": "<ul><li><b>(a), 3:</b> correct bore formula (1), substitution (1), <i>3.84 m/s</i> (1).</li><li><b>(b), 3:</b> continuity relation (1), calculation (1), <i>1.28 m/s</i> (1).</li><li><b>(c), 3:</b> <i>2.80 m/s</i> (1), comparison (1), nonlinear-depth explanation (1).</li><li><b>(d), 3:</b> energy destination (1), entropy/irreversibility (1), rarefaction conclusion (1).</li></ul><p><b>Acceptable alternatives:</b> Values within rounding of <i>3.836</i> and <i>1.279 m/s</i> are equivalent.</p><p><b>Common errors:</b> Treating <i>u</i> as the material speed, using <i>h<sub>2</sub>-h<sub>1</sub></i> in <i>√(gh)</i>, or saying mechanical dissipation destroys total energy.</p>"
 },
 "FRQ-06": {
  "page": 22,
  "why": "<p><b>(a)</b> In the stationary shock frame, steady mass flux per unit area is</p><span class=\"fl-display\">\\rho_1 w_1=\\rho_2 w_2=j.</span><p><b>(b)</b> The momentum flux is</p><span class=\"fl-display\">p_1+\\rho _1w_1^2=p_2+\\rho _2w_2^2</span><p>Pressure is normal stress acting across a control face; <i>ρ w<sup>2</sup></i> is momentum carried advectively by mass crossing it.</p><p><b>(c)</b> With no external heat or shaft work far from the thin layer,</p><span class=\"fl-display\">H_1+\\frac{w_1^2}2=H_2+\\frac{w_2^2}2</span><p>Enthalpy contains internal energy plus pressure-flow work. Compression heats the gas, so a kinetic-only ledger would falsely lose energy and could not determine the downstream temperature.</p><p><b>(d)</b> A physical compressive shock obeys <i>s<sub>2</sub>&gt;s<sub>1</sub></i>. Take the positive direction along the flow in the shock frame and denote each local sound speed by <span class=\"fl-inline\">c_i</span>. Upstream, <span class=\"fl-inline\">w_1&gt;c_1</span> so even the backward characteristic <span class=\"fl-inline\">w_1-c_1</span> points into the shock. Downstream, <span class=\"fl-inline\">w_2&lt;c_2</span> so <span class=\"fl-inline\">w_2-c_2&lt;0</span> points back toward the front. The gas behind can therefore influence the shock while the undisturbed gas receives no acoustic warning.</p>",
  "review": "<ul><li><b>(a), 3:</b> equal mass flux with both sides and correct variables.</li><li><b>(b), 3:</b> full equation (2), term interpretation (1).</li><li><b>(c), 3:</b> energy equation (1), enthalpy meaning (1), necessity of internal energy (1).</li><li><b>(d), 3:</b> entropy inequality (1), front outruns upstream signals (1), downstream signals catch it (1).</li></ul><p><b>Acceptable alternatives:</b> Specific total energy written as <i>e+p/ρ+w<sup>2</sup>/2</i> is identical because <i>H=e+p/ρ</i>.</p><p><b>Common errors:</b> Applying laboratory speeds inside front-frame fluxes, imposing <i>s<sub>2</sub>=s<sub>1</sub></i>, omitting pressure work, or saying a shock violates energy conservation.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> The longitudinal modulus combination is <i>K+4G/3=75.0+40.0=115 GPa</i>:</p><span class=\"fl-display\">v_P=\\sqrt{\\frac{115\\times10^9}{2500}}=\\sqrt{46.0\\times10^6}=6.78\\,\\mathrm{km/s}.</span><p><b>(b)</b> A transverse wave changes shape without local compression, so its restoring modulus is <span class=\"fl-inline\">G</span> alone. Use <span class=\"fl-inline\">v_S=\\sqrt{G/\\rho}</span>, then compare with the compressional wave. The density cancels in the ratio.</p><span class=\"fl-display\">v_S=\\sqrt{\\frac{30.0\\times10^9}{2500}}=\\sqrt{12.0\\times10^6}=3.46\\,\\mathrm{km/s},\\quad \\frac{v_P}{v_S}=1.96.</span><p><b>(c)</b> A P wave displaces material parallel to propagation and alternately compresses and dilates it. An S wave displaces material perpendicular to propagation; in an isotropic three-dimensional solid it has two independent transverse polarizations.</p><p><b>(d)</b> On melting, <i>G→0</i>. The S speed goes to zero, so no ordinary transverse body wave propagates. The P speed becomes <span class=\"fl-inline\">\\sqrt{K_{\\rm liquid}/\\rho_{\\rm liquid}}</span>. If the bulk modulus and density retain their original values this is <span class=\"fl-inline\">\\sqrt{75.0\\times10^9/2500}\\simeq5.48\\,\\mathrm{km/s}</span>. A finite but unspecified liquid modulus only guarantees a finite speed.</p>",
  "review": "<ul><li><b>(a), 3:</b> modulus combination (1), substitution (1), <i>6.78 km/s</i> (1).</li><li><b>(b), 3:</b> <i>3.46 km/s</i> (1), ratio <i>1.96</i> (1), units/order check (1).</li><li><b>(c), 3:</b> P displacement (1), S displacement (1), transverse polarization statement (1).</li><li><b>(d), 3:</b> <i>v<sub>S</sub>→0</i> (1), finite <i>v<sub>P</sub></i> expression (1), physical explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Values in metres per second are fully equivalent.</p><p><b>Common errors:</b> Using <i>K</i> alone for the solid P wave, reversing displacement directions, or claiming zero shear modulus also eliminates longitudinal pressure waves.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> Nearest-neighbor spring forces give</p><span class=\"fl-display\">m\\ddot u_n=\\kappa(u_{n+1}-u_n)+\\kappa(u_{n-1}-u_n)=\\kappa(u_{n+1}-2u_n+u_{n-1}).</span><p><b>(b)</b> Stepping one site right or left changes the mode phase by <span class=\"fl-inline\">\\pm ka</span>. Substitution gives <span class=\"fl-inline\">u_{n\\pm1}=u_ne^{\\pm ika}</span> and <span class=\"fl-inline\">\\ddot u_n=-\\omega^2u_n</span>. Hence</p><span class=\"fl-display\">-m\\omega ^2=\\kappa(e^{ika}+e^{-ika}-2)=2\\kappa(\\cos  ka-1).</span><p>Divide by <span class=\"fl-inline\">-m</span> and use <span class=\"fl-inline\">1-\\cos(ka)=2\\sin^2(ka/2)</span> to obtain</p><span class=\"fl-display\">\\omega ^2=\\frac{4\\kappa}m\\sin^2\\left(\\frac{ka}2\\right).</span><p><b>(c)</b> For <span class=\"fl-inline\">|ka|\\ll1</span>, <span class=\"fl-inline\">\\sin(ka/2)\\simeq ka/2</span>, so the positive frequency is <span class=\"fl-inline\">\\omega\\simeq a\\sqrt{\\kappa/m}\\,|k|</span>. The phase speed <span class=\"fl-inline\">\\omega/|k|</span> approaches <span class=\"fl-inline\">a\\sqrt{\\kappa/m}</span>. Neighboring atoms move almost together and the discrete chain appears continuous.</p><p><b>(d)</b> At <span class=\"fl-inline\">k=\\pi/a</span> the factor <span class=\"fl-inline\">e^{ika}=-1</span> reverses the displacement from site to site. The frequency reaches <span class=\"fl-inline\">\\omega_{\\max}=2\\sqrt{\\kappa/m}</span>. On the positive-<span class=\"fl-inline\">k</span> branch, <span class=\"fl-inline\">d\\omega/dk=a\\sqrt{\\kappa/m}\\cos(ka/2)</span>. At the edge the cosine vanishes, so the group velocity is zero.</p>",
  "review": "<ul><li><b>(a), 3:</b> both neighbor forces (2), combined equation (1).</li><li><b>(b), 3:</b> mode substitution (1), cosine form (1), sine-squared dispersion (1).</li><li><b>(c), 3:</b> small-angle step (1), speed (1), continuum interpretation (1).</li><li><b>(d), 3:</b> alternating pattern (1), maximum frequency (1), zero group speed (1).</li></ul><p><b>Acceptable alternatives:</b> Either sign of <i>k</i> is valid; writing <i>ω=2√(κ/m)|sin(ka/2)|</i> is equivalent.</p><p><b>Common errors:</b> Losing the factor four, treating <i>k=0</i> as maximum frequency, or claiming arbitrarily short distinct lattice wavelengths.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p>The characteristic rate is</p><span class=\"fl-display\">\\sqrt{\\frac{\\kappa}m}=\\sqrt{\\frac{20.0}{5.00\\times10^{-26}}}=2.00\\times10^{13}\\,\\mathrm{s^{-1}}.</span><p><b>(a)</b> With <i>ka=π/3</i>, <i>sin(ka/2)=sin(π/6)=1/2</i>:</p><span class=\"fl-display\">\\omega =2\\sqrt{\\frac{\\kappa}m}\\sin \\frac{ka}2=2.00\\times10^{13}\\,\\mathrm{rad/s}.</span><p><b>(b)</b> <i>k=(π/3)/a=3.49×10<sup>9</sup> m<sup>−1</sup></i>, so</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=5.73\\times10^3\\,\\mathrm{m/s}.</span><p><b>(c)</b> For positive <span class=\"fl-inline\">ka</span> in the first half of the dispersion curve, differentiating <span class=\"fl-inline\">\\omega=2\\sqrt{\\kappa/m}\\sin(ka/2)</span> introduces a factor <span class=\"fl-inline\">a/2</span>. Evaluate the resulting cosine at half the specified phase.</p><span class=\"fl-display\">v_g=(3.00\\times10^{-10})(2.00\\times10^{13})\\cos \\frac{\\pi }6=5.20\\times10^3\\,\\mathrm{m/s}.</span><p><b>(d)</b> The long-wave speed is <i>a√(κ/m)=6.00×10<sup>3</sup> m/s</i>. Thus <i>v<sub>g</sub>&lt;v<sub>p</sub>&lt;v<sub>long</sub></i>. Curvature of the lattice dispersion lowers both finite-<i>k</i> speeds, and the derivative and ratio need not agree.</p>",
  "review": "<ul><li><b>(a), 3:</b> characteristic rate (1), sine factor (1), <i>ω=2.00×10<sup>13</sup></i> (1).</li><li><b>(b), 3:</b> wave number (1), division (1), <i>5.73 km/s</i> (1).</li><li><b>(c), 3:</b> cosine formula (1), substitution (1), <i>5.20 km/s</i> (1).</li><li><b>(d), 3:</b> <i>6.00 km/s</i> (1), correct ordering (1), dispersion explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Rounding <i>k</i> to <i>3.491×10<sup>9</sup> m<sup>−1</sup></i> changes only the last digit.</p><p><b>Common errors:</b> Using <i>ka</i> itself as <i>k</i>, omitting <i>a</i> from a velocity, or confusing hertz and radians per second.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> For a common path length <span class=\"fl-inline\">D</span>, subtract <span class=\"fl-inline\">t_P=t_0+D/v_P</span> from <span class=\"fl-inline\">t_S=t_0+D/v_S</span>. The unknown start time <span class=\"fl-inline\">t_0</span> cancels, leaving <span class=\"fl-inline\">80\\,\\mathrm s=D(1/v_S-1/v_P)</span>. Hence</p><span class=\"fl-display\">D=\\frac{80}{1/4.50-1/8.00}=823\\,\\mathrm{km}.</span><p><b>(b)</b> From the stated origin time,</p><span class=\"fl-display\">D_P=(8.00)(102)=816\\,\\mathrm{km},\\quad  D_S=(4.50)(182)=819\\,\\mathrm{km}.</span><p>The two estimates differ by <span class=\"fl-inline\">3\\,\\mathrm{km}</span>. For comparison, an error of just <span class=\"fl-inline\">1\\,\\mathrm s</span> in the delay changes the first estimate by <span class=\"fl-inline\">1/(1/4.50-1/8.00)\\simeq10.3\\,\\mathrm{km}</span>.</p><p><b>(c)</b> Representative speeds are not constant along real curved paths. The hypocenter has depth, P and S rays bend differently, and picked arrival times and origin time have uncertainty. Heterogeneous temperature and composition also perturb velocity.</p><p><b>(d)</b> Several stations provide intersecting distance constraints and different path sampling. A location algorithm adjusts hypocenter coordinates, origin time, and sometimes velocity corrections to minimize travel-time residuals in a depth-dependent spherical Earth model. Redundancy yields uncertainty estimates and identifies inconsistent picks.</p>",
  "review": "<ul><li><b>(a), 3:</b> delay (1), reciprocal-speed equation (1), <i>823 km</i> (1).</li><li><b>(b), 3:</b> <i>816 km</i> (1), <i>819 km</i> (1), comparison (1).</li><li><b>(c), 3:</b> any three specific real-Earth or measurement limitations.</li><li><b>(d), 3:</b> multiple stations (1), fitted origin/location (1), realistic velocity model or residuals (1).</li></ul><p><b>Acceptable alternatives:</b> <i>822.9 km</i> is the unrounded delay result.</p><p><b>Common errors:</b> Adding reciprocal speeds, using absolute S time as the delay, claiming one distance fixes a unique three-dimensional location, or treating small disagreement as energy loss.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> For an isotropic elastic medium the squared speeds are</p><span class=\"fl-display\">v_P^2=\\frac{K+4G/3}{\\rho},\\qquad v_S^2=\\frac G\\rho.</span><p>Mantle S waves show a finite shear modulus <span class=\"fl-inline\">G</span>. As <span class=\"fl-inline\">G</span> tends to zero in a fluid, a finite bulk modulus <span class=\"fl-inline\">K</span> still permits P waves. A region that carries P but blocks direct S waves is a candidate for a liquid layer.</p><p><b>(b)</b> A broad angular region lacks direct S arrivals, while P travel times and amplitudes show strong refraction and a P shadow associated with a major speed change. Ray models that introduce a fluid outer-core boundary reproduce both patterns. The data constrain boundary depth and the lower P speed in the outer core.</p><p><b>(c)</b> The boundary must transmit normal motion and normal stress. An ideal fluid exerts no tangential stress. An obliquely incident P wave can satisfy these conditions by exciting both P and S motion in a solid. A signal can therefore cross the outer core as P and reach the station as S after conversion. Its final polarization describes only the last segment.</p><p><b>(d)</b> A change in P speed can identify a boundary without proving rigidity. Test rigidity in two ways. Compare the frequencies of Earth modes sensitive to inner-core shear against models with and without a finite inner-core <span class=\"fl-inline\">G</span>. Also look for arrivals with a shear segment inside the inner core, called J waves, using correlations of many earthquake records to recover the weak signal.</p><p>A global network samples many paths. Checking how delays vary with station separation helps distinguish inner-core propagation from effects of the source or one receiver.</p>",
  "review": "<ul><li><b>(a), 3:</b> P-bulk relation (1), S-shear relation (1), fluid implication (1).</li><li><b>(b), 3:</b> S shadow (1), P refraction/shadow (1), boundary inference (1).</li><li><b>(c), 3:</b> mode conversion mechanism (1), P fluid segment (1), final S interpretation (1).</li><li><b>(d), 3:</b> two valid inner-core observations (2), network advantage (1).</li></ul><p><b>Acceptable alternatives:</b> A labeled ray sketch with mantle, liquid outer core, and solid inner core may supply most of the explanation.</p><p><b>Common errors:</b> Saying all of Earth's core is liquid, asserting P waves cannot enter fluid, or treating any final S motion as proof of uninterrupted S propagation.</p>"
 },
 "FRQ-12": {
  "page": 27,
  "why": "<p><b>(a)</b> Convert minutes to seconds before taking the reciprocal of each period. Retain extra digits in both frequencies because their difference is much smaller than either frequency.</p><span class=\"fl-display\">f_1=\\frac1{54.7(60)}=3.04692\\times10^{-4}\\,\\mathrm{Hz}=0.304692\\,\\mathrm{mHz},</span><span class=\"fl-display\">f_2=\\frac1{53.1(60)}=0.313873\\,\\mathrm{mHz}.</span><p>The separation is</p><span class=\"fl-display\">\\Delta f\\approx0.00918\\,\\mathrm{mHz}=9.18\\times10^{-6}\\,\\mathrm{Hz}.</span><p><b>(b)</b> After a time <span class=\"fl-inline\">T</span>, the modes have slipped by <span class=\"fl-inline\">\\Delta f T</span> cycles relative to one another. A slip of about one full cycle sets the usual Fourier resolution scale.</p><span class=\"fl-display\">T_{\\mathrm{obs}}\\sim\\frac1{\\Delta f}=1.09\\times10^5\\,\\mathrm{s}=30.3\\,\\mathrm h.</span><p>This is an order-of-magnitude resolution condition; windowing, noise, and damping can require longer data.</p><p><b>(c)</b> Multiplying the record by <i>cosω t</i> and <i>sinω t</i> and integrating forms projections. A matching component maintains phase and accumulates; mismatched components alternate sign and largely cancel. Squaring and adding the two quadratures gives phase-independent spectral power.</p><p><b>(d)</b> Rotation, ellipticity, and lateral heterogeneity can split a degenerate mode. Damping or finite record length broadens peaks; noise and window choice also affect their apparent shape.</p>",
  "review": "<ul><li><b>(a), 3:</b> two frequencies (2), separation with conversion (1).</li><li><b>(b), 3:</b> reciprocal idea (1), <i>1.09×10<sup>5</sup> s</i> (1), about <i>30.3 h</i> and qualification (1).</li><li><b>(c), 3:</b> sine/cosine projection (1), coherent addition (1), cancellation/quadratures (1).</li><li><b>(d), 3:</b> two splitting mechanisms (2), one broadening mechanism (1).</li></ul><p><b>Acceptable alternatives:</b> Values <i>0.3047</i>, <i>0.3139</i>, and <i>0.0092 mHz</i> are sufficient.</p><p><b>Common errors:</b> Subtracting periods instead of frequencies, treating millihertz as hertz, or saying every Fourier peak is a separate earthquake.</p>"
 },
 "FRQ-13": {
  "page": 28,
  "why": "<p><b>(a)</b> Measure height upward. For a mean parcel position <span class=\"fl-inline\">(x_0,z_0)</span> let <span class=\"fl-inline\">\\theta=kx_0-\\omega t</span> and <span class=\"fl-inline\">R=Ae^{kz_0}</span>. To first order the horizontal and vertical displacements are</p><span class=\"fl-display\">\\xi=-R\\sin\\theta,\\qquad \\zeta=R\\cos\\theta.</span><p>The quarter-cycle difference gives <span class=\"fl-inline\">\\xi^2+\\zeta^2=R^2</span>. A parcel moves forward under a crest, then downward, then backward under a trough and finally upward.</p><p><b>(b)</b> For an incompressible irrotational flow, a sinusoidal velocity potential with depth factor <span class=\"fl-inline\">F</span> obeys <span class=\"fl-inline\">F''-k^2F=0</span>. Of the solutions <span class=\"fl-inline\">e^{kz}</span> and <span class=\"fl-inline\">e^{-kz}</span>, only <span class=\"fl-inline\">e^{kz}</span> decays as <span class=\"fl-inline\">z\\to-\\infty</span> for <span class=\"fl-inline\">k&gt;0</span>. The orbit shrinks by a factor <span class=\"fl-inline\">e</span> at depth <span class=\"fl-inline\">1/k=\\lambda/(2\\pi)</span>. A longer wave therefore reaches deeper.</p><p><b>(c)</b> Differentiating gives orbital speed <span class=\"fl-inline\">\\omega R</span>. A crest moves at <span class=\"fl-inline\">v_p=\\omega/k</span>, so the ratio at the surface is <span class=\"fl-inline\">kA\\ll1</span>. Linear orbits close after one period. At the next order, the parcel samples slightly stronger forward motion near the crest than backward motion below a trough. The resulting mean forward motion relative to the local Eulerian mean is Stokes drift.</p><p><b>(d)</b> Incompressibility requires <span class=\"fl-inline\">\\partial_xu+\\partial_zw=0</span>. If horizontal velocity <span class=\"fl-inline\">u</span> vanished everywhere, vertical velocity <span class=\"fl-inline\">w</span> would be independent of depth. Decay at great depth would then force <span class=\"fl-inline\">w=0</span> even at the surface. Horizontal flow supplies water beneath a rising crest and drains it from the developing trough.</p>",
  "review": "<ul><li><b>(a), 3:</b> both components (1), phase relation (1), orbit description (1).</li><li><b>(b), 3:</b> depth factor (1), correct decay (1), wavelength comparison (1).</li><li><b>(c), 3:</b> distinguishes all three requested motions.</li><li><b>(d), 3:</b> incompressibility (1), need for horizontal flow (1), crest-trough volume explanation (1).</li></ul><p><b>Acceptable alternatives:</b> An accurately oriented parcel-orbit sketch earns full credit for part (a).</p><p><b>Common errors:</b> Attaching one parcel to a crest, calling surface waves pure transverse S waves, or equating Stokes drift with the full phase speed.</p>"
 },
 "FRQ-14": {
  "page": 29,
  "why": "<p><b>(a)</b> From <i>ω<sup>2</sup>=gk</i>, take the positive-frequency branch <i>ω=√(gk)</i>:</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=\\sqrt{\\frac gk}</span><p>Since <i>k=2π/λ</i>,</p><span class=\"fl-display\">v_p=\\sqrt{\\frac{g\\lambda }{2\\pi }}.</span><p><b>(b)</b> A narrow packet moves at the slope of the positive-frequency dispersion curve. Differentiate with respect to <span class=\"fl-inline\">k</span> and compare with the ratio <span class=\"fl-inline\">\\omega/k</span> from part (a).</p><span class=\"fl-display\">v_g=\\frac d{dk}(gk)^{1/2}=\\frac12 \\sqrt{\\frac gk}=\\frac{v_p}2.</span><p><b>(c)</b> For <i>λ=64.0 m</i>,</p><span class=\"fl-display\">v_p=\\sqrt{\\frac{(9.81)(64.0)}{2\\pi }}=10.0\\,\\mathrm{m/s},\\quad  v_g=5.00\\,\\mathrm{m/s},</span><span class=\"fl-display\">T=\\frac{\\lambda }{v_p}=6.40\\,\\mathrm{s}.</span><p><b>(d)</b> A crest moves at <i>v<sub>p</sub></i>, twice the envelope speed. It grows from interference near the rear, advances through the packet, and fades at the front. The packet's energy remains associated with the slower envelope; no permanent material crest is born or destroyed.</p>",
  "review": "<ul><li><b>(a), 3:</b> square root (1), ratio (1), wavelength form (1).</li><li><b>(b), 3:</b> derivative (2), factor one half (1).</li><li><b>(c), 3:</b> <i>v<sub>p</sub></i> (1), <i>v<sub>g</sub></i> (1), period (1).</li><li><b>(d), 3:</b> crest motion (1), envelope motion (1), interference/energy interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> <i>9.996</i>, <i>4.998 m/s</i>, and <i>6.403 s</i> are the less-rounded values.</p><p><b>Common errors:</b> Differentiating <i>v<sub>p</sub></i> rather than <i>ω</i>, using <i>v<sub>p</sub></i> for packet transport, or omitting <i>2π</i>.</p>"
 },
 "FRQ-15": {
  "page": 30,
  "why": "<p><b>(a)</b> Deep-water phase speeds are</p><span class=\"fl-display\">v_{p,144}=\\sqrt{\\frac{(9.81)(144)}{2\\pi }}=15.0\\,\\mathrm{m/s},</span><span class=\"fl-display\">v_{p,36}=\\sqrt{\\frac{(9.81)(36.0)}{2\\pi }}=7.50\\,\\mathrm{m/s}.</span><p><b>(b)</b> Their group speeds are one half:</p><span class=\"fl-display\">v_{g,144}=7.50\\,\\mathrm{m/s},\\quad  v_{g,36}=3.75\\,\\mathrm{m/s}.</span><p><b>(c)</b> The buoy first senses the envelope of each arriving packet. Divide the common distance in meters by the group speed of each packet and subtract the travel times.</p><span class=\"fl-display\">t_{144}=\\frac{18{,}000}{7.50}=2.40\\times10^3\\,\\mathrm{s}=40.0\\,\\mathrm{min},</span><span class=\"fl-display\">t_{36}=\\frac{18{,}000}{3.75}=4.80\\times10^3\\,\\mathrm{s}=80.0\\,\\mathrm{min}.</span><p>The shorter component arrives about <i>40.0 min</i> after the longer one.</p><p><b>(d)</b> The long component has period <i>T=λ/v<sub>p</sub>≈9.60 s</i>; the short one has about <i>4.80 s</i>. The buoy therefore sees slower, longer-period swell first, then quicker oscillations. Phase velocity follows crests inside each packet and would predict arrivals twice too early.</p>",
  "review": "<ul><li><b>(a), 3:</b> both phase speeds with method and units.</li><li><b>(b), 3:</b> factor one half (1), both group speeds (2).</li><li><b>(c), 3:</b> both times (2), difference/order (1).</li><li><b>(d), 3:</b> period sequence (1), group-arrival reason (1), phase-speed error (1).</li></ul><p><b>Acceptable alternatives:</b> Rounding between <i>14.99</i>-<i>15.0</i> and <i>7.49</i>-<i>7.50 m/s</i> is equivalent.</p><p><b>Common errors:</b> Reversing arrival order, using crest speed for envelope time, or assuming longer wavelength means higher frequency.</p>"
 },
 "FRQ-16": {
  "page": 31,
  "why": "<p><b>(a)</b> Compare the depth with the vertical decay length <span class=\"fl-inline\">1/k=\\lambda/(2\\pi)</span>. Their dimensionless ratio determines how much <span class=\"fl-inline\">\\tanh(kh)</span> differs from its shallow-water approximation <span class=\"fl-inline\">kh</span>.</p><span class=\"fl-display\">k=\\frac{2\\pi }{120}=0.05236\\,\\mathrm m^{-1},\\quad  kh=(0.05236)(6.00)=0.314.</span><p>This is below one, so shallow-water reasoning is useful, though not exact.</p><p><b>(b)</b> With <i>tanh(0.314)=0.304</i>,</p><span class=\"fl-display\">\\omega =\\sqrt{(9.81)(0.05236)(0.304)}=0.395\\,\\mathrm{rad/s}.</span><p>Therefore</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=7.55\\,\\mathrm{m/s}.</span><p><b>(c)</b> The shallow estimate is</p><span class=\"fl-display\">\\sqrt{gh}=\\sqrt{(9.81)(6.00)}=7.67\\,\\mathrm{m/s},</span><p>only about <i>1.6%</i> high. The deep estimate is</p><span class=\"fl-display\">\\sqrt{\\frac{g\\lambda }{2\\pi }}=13.7\\,\\mathrm{m/s},</span><p>which ignores the nearby bottom and is poor.</p><p><b>(d)</b> Reducing depth lowers shallow-wave speed roughly as <i>√(h)</i> and makes <i>kh</i> even smaller. At a rigid impermeable bottom, the vertical fluid velocity must vanish.</p>",
  "review": "<ul><li><b>(a), 3:</b> <i>k</i> (1), <i>kh=0.314</i> (1), regime assessment (1).</li><li><b>(b), 3:</b> hyperbolic tangent (1), <i>ω</i> (1), <i>7.55 m/s</i> (1).</li><li><b>(c), 3:</b> shallow value (1), deep value (1), comparison (1).</li><li><b>(d), 3:</b> speed trend (1), stronger shallow limit (1), bottom boundary condition (1).</li></ul><p><b>Acceptable alternatives:</b> Directly calculating <i>v<sub>p</sub>=√((g/k)tanh(kh))</i> is equivalent.</p><p><b>Common errors:</b> Calling <i>h=6 m</i> \"deep\" without comparing wavelength, using degrees inside <i>tanh</i>, or imposing zero horizontal rather than zero normal velocity at the bottom.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> Equate the two contributions:</p><span class=\"fl-display\">gk_c=\\frac{\\sigma}{\\rho}k_c^3.</span><p>For nonzero <i>k<sub>c</sub></i>,</p><span class=\"fl-display\">k_c=\\sqrt{\\frac{\\rho g}{\\sigma}}=\\sqrt{\\frac{(1000)(9.81)}{0.0720}}=369\\,\\mathrm m^{-1}.</span><p><b>(b)</b> The two restoring terms are equal at <span class=\"fl-inline\">k_c=\\sqrt{\\rho g/\\sigma}</span>. One full cycle corresponds to <span class=\"fl-inline\">2\\pi</span> radians of spatial phase, so multiply the inverse wave number by <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">\\lambda _c=\\frac{2\\pi }{k_c}=1.70\\times10^{-2}\\,\\mathrm{m}=1.70\\,\\mathrm{cm}.</span><p><b>(c)</b> The capillary-to-gravity term ratio is</p><span class=\"fl-display\">\\frac{(\\sigma/\\rho)k^3}{gk}=\\left(\\frac k{k_c}\\right)^2.</span><p>At ten times the wavelength, <i>k=k<sub>c</sub>/10</i>, the ratio is <i>0.01</i>: gravity dominates. At one tenth the wavelength, <i>k=10k<sub>c</sub></i>, the ratio is <i>100</i>: capillarity dominates.</p><p><b>(d)</b> Hydrostatic restoring pressure and fluid inertia both scale with <i>ρ</i>, so density cancels for pure gravity waves. Surface force per length is set by <i>σ</i>, while the accelerated mass still scales with <i>ρ</i>, leaving <i>σ/ρ</i>.</p>",
  "review": "<ul><li><b>(a), 3:</b> equality (1), algebra (1), <i>369 m<sup>−1</sup></i> (1).</li><li><b>(b), 3:</b> <i>2π/k</i> (1), <i>0.0170 m</i> (1), centimetre conversion (1).</li><li><b>(c), 3:</b> ratio form (1), long-wave dominance (1), short-wave dominance (1).</li><li><b>(d), 3:</b> gravity cancellation (1), capillary force scale (1), inertia/density explanation (1).</li></ul><p><b>Acceptable alternatives:</b> <i>1.702 cm</i> is the unrounded wavelength.</p><p><b>Common errors:</b> Solving <i>k<sub>c</sub>=ρ g/σ</i> without a square root, forgetting <i>2π</i>, or reversing which term dominates at high <i>k</i>.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> At a fixed position <span class=\"fl-inline\">\\mathbf r'</span> on the boat, the laboratory position is <span class=\"fl-inline\">\\mathbf r'+\\mathbf U t</span>. A plane wave sampled there has phase</p><span class=\"fl-display\">\\mathbf k\\cdot\\mathbf r'+(\\mathbf k\\cdot\\mathbf U-\\omega)t.</span><p>A steady crest pattern requires <span class=\"fl-inline\">\\omega=\\mathbf k\\cdot\\mathbf U</span>. If <span class=\"fl-inline\">\\alpha</span> is the angle between <span class=\"fl-inline\">\\mathbf k</span> and the track, the component of <b>boat velocity along the wave normal</b> must equal the phase speed, <span class=\"fl-inline\">U\\cos\\alpha=v_p</span>.</p><p><b>(b)</b> A narrow packet carries energy along <span class=\"fl-inline\">\\mathbf v_g=\\nabla_{\\mathbf k}\\omega</span> in the water frame. In the boat frame it travels at <span class=\"fl-inline\">\\mathbf v_g-\\mathbf U</span>. Phase matching chooses the waves that the hull reinforces. These relative group velocities determine where their energy goes.</p><p><b>(c)</b> For deep-water gravity waves, inserting <span class=\"fl-inline\">v_p=\\sqrt{g\\lambda/(2\\pi)}</span> gives</p><span class=\"fl-display\">\\lambda=\\frac{2\\pi U^2}{g}\\cos^2\\alpha.</span><p>At <span class=\"fl-inline\">\\alpha=60^\\circ</span> the selected wavelength is one quarter of its value at <span class=\"fl-inline\">\\alpha=0</span>. Superposing the allowed directions can produce transverse crests behind the boat and diverging crests to its sides.</p><p><b>(d)</b> A nondispersive sound speed <span class=\"fl-inline\">c_w</span> gives a single cone half-angle with <span class=\"fl-inline\">\\sin\\theta=c_w/U</span> when <span class=\"fl-inline\">U&gt;c_w</span>. In deep water the phase speeds vary and <span class=\"fl-inline\">v_g=v_p/2</span>. Finite depth and surface tension can change that relation. Viscosity, breaking and the size of the hull can also change the visible wake.</p>",
  "review": "<ul><li><b>(a), 3:</b> stationary boat-frame phase (1), velocity/wave-vector condition (1), interpretation (1).</li><li><b>(b), 3:</b> group velocity (1), energy direction (1), distinction from phase selection (1).</li><li><b>(c), 3:</b> wavelength dependence (1), different angles (1), multi-family pattern (1).</li><li><b>(d), 3:</b> nondispersive comparison (1), need for dispersion relation (1), two real omissions (1).</li></ul><p><b>Acceptable alternatives:</b> A geometrical phase-matching diagram earns full credit without vector notation.</p><p><b>Common errors:</b> Substituting one arbitrary water speed into the Mach formula, equating phase and group velocities, or saying a boat makes no waves below a universal threshold.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> Use the long-wave phase speed to construct the envelope of weak wavefronts. The ratio of a wavefront radius to the source displacement in the same interval gives <span class=\"fl-inline\">\\sin\\theta=1/M</span>.</p><span class=\"fl-display\">M=\\frac{250}{200}=1.25,\\quad \\theta =\\sin^{-1}\\left(\\frac1{1.25}\\right)=53.1^\\circ.</span><p>This is a long-wave, weak-disturbance estimate.</p><p><b>(b)</b> The measured packet speed <i>160 m/s</i> differs from phase speed <i>200 m/s</i>, demonstrating dispersion over the pulse band. Increasing steepness specifically at high amplitude demonstrates nonlinearity; amplitude changes the evolution.</p><p><b>(c)</b> The detector responding to packet arrival should use group speed:</p><span class=\"fl-display\">t=\\frac{800\\,\\mathrm{m}}{160\\,\\mathrm{m/s}}=5.00\\,\\mathrm{s}.</span><p><b>(d)</b> A broadband pulse contains components with different <i>v<sub>p</sub></i>, <i>v<sub>g</sub></i>, and phase-matching angles; high amplitude can also change front speed and curve or steepen the envelope. Measure <i>ω(k)</i> across the band and repeat at several amplitudes. Direct front-speed, waveform, attenuation, or local state measurements would also help.</p>",
  "review": "<ul><li><b>(a), 3:</b> <i>M=1.25</i> (1), relation (1), <i>53.1<sup>°</sup></i> (1).</li><li><b>(b), 3:</b> phase-group difference as dispersion (2), amplitude steepening as nonlinearity (1).</li><li><b>(c), 3:</b> group choice (1), calculation (1), <i>5.00 s</i> (1).</li><li><b>(d), 3:</b> bandwidth reason (1), amplitude reason (1), two useful measurements (1).</li></ul><p><b>Acceptable alternatives:</b> Arrival of an ideal mathematical leading edge can require a front-velocity discussion; full credit follows if that distinction is clearly stated.</p><p><b>Common errors:</b> Using <i>200 m/s</i> for packet time, calling phase-group difference attenuation, or treating the weak long-wave angle as exact for the nonlinear broadband pulse.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> A wave pattern can move while the material oscillates locally. For a small deep-water gravity wave, a crest advances at <span class=\"fl-inline\">v_p=\\omega/k</span> while a surface parcel travels around an orbit of radius <span class=\"fl-inline\">A</span>. In one period the crest moves one wavelength and the parcel returns to its starting point to first order in <span class=\"fl-inline\">A</span>.</p><p><b>(b)</b> Mass, momentum and total energy flux are continuous across a steady isolated shock. Viscosity and heat conduction in the layer make the process irreversible. Organized kinetic energy becomes internal energy. The entropy per mass increases, <span class=\"fl-inline\">s_2&gt;s_1</span>, even without heat entering from outside.</p><p><b>(c)</b> An isotropic elastic solid supports one longitudinal polarization and two transverse ones. Their speeds obey</p><span class=\"fl-display\">v_P^2=\\frac{K+4G/3}{\\rho},\\qquad v_S^2=\\frac{G}{\\rho}.</span><p>For an ordinary liquid, <span class=\"fl-inline\">G</span> vanishes in the static limit. Bulk sound survives at <span class=\"fl-inline\">\\sqrt{K/\\rho}</span> but the shear restoring force is lost.</p><p><b>(d)</b> In deep water, <span class=\"fl-inline\">kh\\gg1</span> gives <span class=\"fl-inline\">v_p=\\sqrt{g\\lambda/(2\\pi)}</span>, which increases with wavelength. For <span class=\"fl-inline\">kh\\ll1</span>, <span class=\"fl-inline\">v_p\\simeq\\sqrt{gh}</span> is nearly independent of wavelength. Identify whether the observation tracks a front, crest, packet, source or parcel. Check amplitude and the relevant dimensionless parameters, such as <span class=\"fl-inline\">M</span>, <span class=\"fl-inline\">ka</span> or <span class=\"fl-inline\">kh</span>, then verify the chosen law against units, limiting cases and signal propagation.</p>",
  "review": "<ul><li><b>(a), 3:</b> pattern-material distinction (1), specific example (1), correct motion description (1).</li><li><b>(b), 3:</b> conservation ledger (1), entropy increase (1), internal-energy destination (1).</li><li><b>(c), 3:</b> P formula/meaning (1), S formula/polarization (1), fluid limit (1).</li><li><b>(d), 3:</b> deep trend (1), shallow trend (1), usable regime checklist (1).</li></ul><p><b>Acceptable alternatives:</b> A Mach envelope, lattice packet, or seismic ray can replace the water-wave example in part (a) if the two velocities are explicitly distinguished.</p><p><b>Common errors:</b> Replacing one universal claim with another, saying shocks destroy energy, treating a surface wave as an S body wave, or applying the deep-water formula without evaluating <i>kh</i>.</p>"
 }
});
