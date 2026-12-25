Feynman.add('2-11', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>Add molecular dipole moments as vectors before dividing by the sample volume. Choose a region containing many molecules but small enough to resolve variations across the material.</p><span class=\"fl-display\">\\mathbf P=\\frac{1}{\\Delta V}\\sum_{i\\in\\Delta V}\\mathbf p_i.</span><p>The units reduce from <span class=\"fl-inline\">\\mathrm{C\\,m}/\\mathrm{m^3}</span> to <span class=\"fl-inline\">\\mathrm{C/m^2}</span>.</p>",
  "other": {
   "B": "<p>That quantity is free-charge density, not dipole density.</p>",
   "C": "<p>That is an energy density, with different units and meaning.</p>",
   "D": "<p>That defines electric field.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 4,
  "why": "<p>If the charges sit at <span class=\"fl-inline\">\\mathbf r_+</span> and <span class=\"fl-inline\">\\mathbf r_-</span>, the signed first moment of the pair is</p><span class=\"fl-display\">\\mathbf p=q\\mathbf r_+-q\\mathbf r_-=q\\mathbf d.</span><p>The separation vector starts on the negative charge and ends on the positive one. Doubling the separation doubles the moment.</p>",
  "other": {
   "A": "<p>Squaring the distance would give <span class=\"fl-inline\">\\mathrm{C\\,m^2}</span>. The first moment contains one power of length.</p>",
   "B": "<p>This reverses the conventional dipole direction.</p>",
   "C": "<p>Dipole magnitude grows with separation rather than decreasing with it.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 5,
  "why": "<p>At zero field the centers of positive and negative charge can coincide. A field pulls them in opposite directions, producing a separation <span class=\"fl-inline\">\\mathbf d</span> and a moment <span class=\"fl-inline\">q\\mathbf d</span>. The total charge remains zero.</p>",
  "other": {
   "B": "<p>Polarization separates bound charge without requiring a net molecular charge.</p>",
   "C": "<p>Electronic distortion occurs at ordinary temperatures and is not contingent on zero temperature.</p>",
   "D": "<p>A nonpolar molecule has no permanent moment to orient.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 5,
  "why": "<p>Write the polarization as <span class=\"fl-inline\">\\mathbf P=N\\langle\\mathbf p\\rangle</span>, where <span class=\"fl-inline\">N</span> counts molecules per unit volume. In an isotropic gas each direction is as probable as its opposite. The vector average vanishes even though <span class=\"fl-inline\">\\langle|\\mathbf p|\\rangle=p_0</span>.</p>",
  "other": {
   "B": "<p>That is the saturation value for perfect alignment, not a random gas.</p>",
   "C": "<p>Polarization and charge density have different units and definitions.</p>",
   "D": "<p>Thermal equilibrium and finite density do not imply an infinite vector sum.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 6,
  "why": "<p>Substitute <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi_e\\mathbf E</span> into <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span>. Comparing the coefficient of <span class=\"fl-inline\">\\mathbf E</span> with <span class=\"fl-inline\">\\epsilon_0\\kappa</span> gives</p><span class=\"fl-display\">\\kappa=1+\\chi_e,\\qquad \\chi_e=2.4-1=1.4.</span><p>Both quantities are dimensionless. The unit contribution to <span class=\"fl-inline\">\\kappa</span> is present even in vacuum.</p>",
  "other": {
   "B": "<p>Susceptibility is found by subtraction, not addition.</p>",
   "C": "<p>This confuses relative permittivity with susceptibility.</p>",
   "D": "<p>The reciprocal is not the constitutive relation used here.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 7,
  "why": "<p>A permanent moment can rotate toward the field. Thermal motion opposes this alignment, and the weak-field orientational contribution in a dilute gas is</p><span class=\"fl-display\">\\chi_{\\rm or}=\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p>Holding the number density <span class=\"fl-inline\">N</span> fixed isolates the inverse-temperature dependence. A slowly varying field gives the dipoles time to turn.</p>",
  "other": {
   "A": "<p>That would show no measurable polarization response.</p>",
   "B": "<p>That is more consistent with a restricted electronic plateau, not orientation.</p>",
   "D": "<p>Ordinary linear polarizability is first order in field.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Move the origin by <span class=\"fl-inline\">\\mathbf a</span> while keeping the charges fixed. Every position becomes <span class=\"fl-inline\">\\mathbf r_i-\\mathbf a</span>, so</p><span class=\"fl-display\">\\mathbf p'=\\sum_i q_i(\\mathbf r_i-\\mathbf a)=\\mathbf p-Q\\mathbf a.</span><p>The change vanishes for every shift precisely when the total charge <span class=\"fl-inline\">Q</span> is zero.</p>",
  "other": {
   "A": "<p>Net charge normally produces a nonzero field.</p>",
   "B": "<p>Neutral molecules are the standard dipole example.</p>",
   "C": "<p>Neutrality constrains total charge but permits internal separation.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>A small separation <span class=\"fl-inline\">x</span> of the charge centers raises the binding energy by approximately <span class=\"fl-inline\">Kx^2/2</span>. Its negative derivative is <span class=\"fl-inline\">-Kx</span>, a force pointing back toward equilibrium. The oscillator model identifies <span class=\"fl-inline\">K=m\\omega_0^2</span>.</p>",
  "other": {
   "B": "<p>The static electronic displacement is determined by electric and binding forces.</p>",
   "C": "<p>Collisions do not provide the restoring spring in this model.</p>",
   "D": "<p>The molecule remains neutral and uses bound internal charge.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 9,
  "why": "<p>Let <span class=\"fl-inline\">x</span> measure the separation along the induced moment, with <span class=\"fl-inline\">e&gt;0</span> the charge magnitude. Static balance gives <span class=\"fl-inline\">m\\omega_0^2x=eE_{\\rm loc}</span>. Multiplying by <span class=\"fl-inline\">e</span> gives</p><span class=\"fl-display\">p=ex=\\frac{e^2 E_{\\rm loc}}{m\\omega_0^2}.</span><p>At fixed charge and mass a higher natural frequency means a stiffer restoring force and a smaller polarizability.</p>",
  "other": {
   "A": "<p>It misses the squared frequency in the restoring constant.</p>",
   "B": "<p>That discards the connection between binding stiffness and response.</p>",
   "D": "<p>This predicts greater distortion for stronger binding.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 9,
  "why": "<p>In a dilute gas the local field is approximately the applied macroscopic field. The moment per molecule stays fixed and twice as many moments contribute per unit volume.</p><span class=\"fl-display\">\\kappa'-1\\simeq (2N)\\alpha\\simeq2(\\kappa-1).</span><p>For example, a relative permittivity of <span class=\"fl-inline\">1.001</span> would become about <span class=\"fl-inline\">1.002</span>.</p>",
  "other": {
   "B": "<p>That would ignore the additional polarizable molecules per volume.</p>",
   "C": "<p>The density appears to the first power, not squared.</p>",
   "D": "<p>That reverses the density scaling.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 10,
  "why": "<p>For a drive proportional to <span class=\"fl-inline\">e^{-i\\omega t}</span> the damped oscillator has a response proportional to</p><span class=\"fl-display\">\\frac{1}{\\omega_0^2-\\omega^2-i\\gamma\\omega}.</span><p>At <span class=\"fl-inline\">\\omega=\\omega_0</span> the damping term limits the amplitude and produces a phase lag that allows energy absorption. The undamped model has no bounded steady response there. Actual atomic transitions also have distinct frequencies and finite linewidths.</p>",
  "other": {
   "A": "<p>The coupling remains; energy transfer becomes especially effective.</p>",
   "B": "<p>The natural frequency still reflects the internal spectrum.</p>",
   "C": "<p>Charge does not vanish when the drive matches a transition.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 10,
  "why": "<p>A dipole moment has units of charge times length, while <span class=\"fl-inline\">\\epsilon_0 E_{\\rm loc}</span> has units of charge per area. Dividing gives</p><span class=\"fl-display\">[\\alpha]=\\frac{\\mathrm{C\\,m}}{\\mathrm{C/m^2}}=\\mathrm{m^3}.</span><p>This result depends on including <span class=\"fl-inline\">\\epsilon_0</span> explicitly in the definition.</p>",
  "other": {
   "A": "<p>That would describe a rate, not static polarizability.</p>",
   "B": "<p>The product <i>Nα</i>, not <i>α</i> itself, is dimensionless.</p>",
   "D": "<p>Those are the dimensions of polarization.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 11,
  "why": "<p>A mechanism contributes its nearly static response when its characteristic time is short compared with the drive period. Displacing an electron cloud requires much less inertia than rotating a whole molecule or moving a domain wall. Electronic polarization can persist into the optical range.</p>",
  "other": {
   "A": "<p>Domain walls respond on much longer time scales than electronic clouds.</p>",
   "B": "<p>Defect motion is generally slow.</p>",
   "C": "<p>Whole-molecule orientation becomes ineffective at much lower frequencies.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 11,
  "why": "<p>The applied force stays fixed. Tripling <span class=\"fl-inline\">\\omega_0</span> multiplies the spring constant <span class=\"fl-inline\">m\\omega_0^2</span> by nine. The displacement and induced moment therefore fall in the same ratio.</p><span class=\"fl-display\">\\frac{p'}p=\\frac{m\\omega_0^2}{m(3\\omega_0)^2}=\\frac19.</span>",
  "other": {
   "A": "<p>Higher binding frequency reduces rather than enhances distortion.</p>",
   "C": "<p>This reverses the stiffness trend.</p>",
   "D": "<p>Inverse linear scaling would apply if the spring constant itself tripled. Here the frequency triples.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 12,
  "why": "<p>For an angle <span class=\"fl-inline\">\\theta</span> measured from the field, the torque toward alignment is <span class=\"fl-inline\">\\tau_\\theta=-p_0E\\sin\\theta</span>. Using <span class=\"fl-inline\">\\tau_\\theta=-dU/d\\theta</span> and setting <span class=\"fl-inline\">U(\\pi/2)=0</span> gives</p><span class=\"fl-display\">U=-p_0E\\cos\\theta=-\\mathbf p_0\\cdot\\mathbf E.</span><p>The minimum occurs when the dipole points along the field.</p>",
  "other": {
   "A": "<p>This would make antiparallel alignment the minimum.</p>",
   "C": "<p>The energy involves the cosine; the sine enters torque magnitude.</p>",
   "D": "<p>This has the wrong dimensions and angular dependence.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 13,
  "why": "<p>Substitute <span class=\"fl-inline\">U=-p_0E\\cos\\theta</span> into the Boltzmann factor. The coefficient of <span class=\"fl-inline\">\\cos\\theta</span> in the exponent compares the alignment energy with the thermal energy.</p><span class=\"fl-display\">e^{-U/(k_BT)}=e^{x\\cos\\theta},\\qquad x=\\frac{p_0E}{k_BT}.</span><p>For <span class=\"fl-inline\">x\\ll1</span> the distribution is nearly isotropic.</p>",
  "other": {
   "A": "<p>A product of energies is not dimensionless.</p>",
   "B": "<p>Number density is not part of the single-dipole orientation parameter.</p>",
   "C": "<p>This does not form the required energy ratio.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 13,
  "why": "<p>With <span class=\"fl-inline\">u=\\cos\\theta</span>, isotropic directions distribute <span class=\"fl-inline\">u</span> uniformly between <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">1</span>. The first-order weight is <span class=\"fl-inline\">1+xu</span> for <span class=\"fl-inline\">x=p_0E/(k_BT)</span>. Averaging the projection multiplies this by another <span class=\"fl-inline\">u</span>.</p><span class=\"fl-display\">\\langle u\\rangle\\simeq\\frac12\\int_{-1}^{1}(u+xu^2)\\,du=\\frac{x}{3}.</span><p>The odd term cancels, leaving the mean squared projection.</p>",
  "other": {
   "A": "<p>The factor is geometrical and independent of molecular charge count.</p>",
   "B": "<p>That confuses orientation averaging with a cavity-field factor.</p>",
   "D": "<p>Alignment is a continuous angular bias, not a fixed fraction.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 14,
  "why": "<p>For freely rotating independent dipoles in weak fields, <span class=\"fl-inline\">\\chi_{\\rm or}=Np_0^2/(3\\epsilon_0 k_BT)</span>. With the number density and permanent moment unchanged, the ratio is</p><span class=\"fl-display\">\\frac{\\chi_{\\rm or}(4T)}{\\chi_{\\rm or}(T)}=\\frac{T}{4T}=\\frac14.</span><p>Thermal agitation makes alignment less effective.</p>",
  "other": {
   "A": "<p>Only one explicit temperature factor occurs at fixed density.</p>",
   "C": "<p>That would omit thermal competition with alignment.</p>",
   "D": "<p>That reverses thermal disordering.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 14,
  "why": "<p>Write the gas pressure as <span class=\"fl-inline\">p_{\\rm gas}</span>. The ideal-gas equation gives <span class=\"fl-inline\">N=p_{\\rm gas}/(k_BT)</span>. Substituting into the fixed-density expression gives</p><span class=\"fl-display\">\\chi_{\\rm or}=\\frac{p_{\\rm gas}p_0^2}{3\\epsilon_0(k_BT)^2}.</span><p>At constant pressure a hotter gas has fewer dipoles per unit volume and a weaker bias per dipole.</p>",
  "other": {
   "B": "<p>That ignores both thermal bias and density change.</p>",
   "C": "<p>That is the fixed-density result.</p>",
   "D": "<p>Both actual factors decrease rather than increase with temperature.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 15,
  "why": "<p>Each dipole contributes at most <span class=\"fl-inline\">p_0</span> along any chosen direction. For number density <span class=\"fl-inline\">N</span>, the largest vector sum per volume is reached when every dipole points the same way.</p><span class=\"fl-display\">|\\mathbf P_{\\rm or}|\\le Np_0.</span><p>The weak-field linear law must break down as the polarization approaches this bound.</p>",
  "other": {
   "A": "<p>Increasing the number of dipoles should not reduce the saturation polarization.</p>",
   "B": "<p>That has the wrong dimensions for polarization.</p>",
   "C": "<p>The finite number of finite moments imposes saturation.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 16,
  "why": "<p>Reorientation takes a finite time <span class=\"fl-inline\">\\tau</span>. In a single-relaxation-time model the response amplitude relative to the static value is <span class=\"fl-inline\">1/\\sqrt{1+\\omega^2\\tau^2}</span>. For <span class=\"fl-inline\">\\omega\\tau\\gg1</span> the field reverses before the distribution can approach its new equilibrium.</p>",
  "other": {
   "A": "<p>An oscillating field has a well-defined instantaneous direction.</p>",
   "C": "<p>The constant does not change with drive frequency.</p>",
   "D": "<p>The moments remain, but their orientations cannot track the drive.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 16,
  "why": "<p>A larger moment strengthens the thermal bias toward alignment and increases the dipole contributed by each aligned molecule. Together these give two factors of <span class=\"fl-inline\">p_0</span>.</p><span class=\"fl-display\">P_{\\rm or}\\simeq Np_0\\frac{p_0E}{3k_BT}.</span><p>Doubling the moment therefore quadruples the polarization, provided the new value still satisfies <span class=\"fl-inline\">2p_0E\\ll k_BT</span>.</p>",
  "other": {
   "A": "<p>The equilibrium polarization vanishes with weak applied field in a nonordered gas.</p>",
   "C": "<p>The response is proportional to number density.</p>",
   "D": "<p>Higher temperature halves the response at fixed density.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 17,
  "why": "<p>Tangential electric field is continuous across the boundary, and the long faces carry little bound charge.</p>",
  "other": {
   "A": "<p>That is the spherical Lorentz-cavity result.</p>",
   "B": "<p>Removing dielectric does not force the cavity field to vanish.</p>",
   "D": "<p>That is the ideal perpendicular-slot result.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 17,
  "why": "<p>Continuity of normal <i>D</i> across the cavity produces the full polarization correction.</p>",
  "other": {
   "A": "<p>This omits the macroscopic field and uses a spherical coefficient.</p>",
   "C": "<p>The sign is opposite for the stated aligned cavity construction.</p>",
   "D": "<p>That is the parallel-slot result.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 18,
  "why": "<p>Removing a uniformly polarized spherical plug removes its internal field <i>-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>.</p>",
  "other": {
   "A": "<p>That coefficient describes an extreme flat cavity, not a sphere.</p>",
   "B": "<p>The original macroscopic field must remain in the superposition.</p>",
   "D": "<p>This adds the removed plug contribution with the wrong sign.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 18,
  "why": "<p>Different shapes expose different distributions of polarization charge and hence different depolarization fields.</p>",
  "other": {
   "B": "<p>The law is unchanged; the boundary geometry and charge distribution change.</p>",
   "C": "<p>Vacuum permittivity is a constant.</p>",
   "D": "<p>Potential and field are well defined once boundaries are specified.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 19,
  "why": "<p>Electrostatic geometry partitions the polarization correction among the three principal axes.</p>",
  "other": {
   "A": "<p>They are geometrical factors.</p>",
   "B": "<p>That would contradict the known spherical and extreme-shape limits.</p>",
   "D": "<p>Only a sphere has three equal one-third factors.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 20,
  "why": "<p>The construction relies on uniform polarization and the cancellation of detailed neighbors by symmetry.</p>",
  "other": {
   "A": "<p>It is primarily an averaging construction for molecular response.</p>",
   "B": "<p>Discrete crystal neighbors can give non-spherical local contributions.</p>",
   "C": "<p>The derivation is ordinarily used in the linear finite-polarization regime.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 20,
  "why": "<p>Every correction is proportional to polarization, so the distinctions vanish in the unpolarized limit.</p>",
  "other": {
   "A": "<p>The cavity formulas remain finite as polarization disappears.</p>",
   "B": "<p>The applied macroscopic field remains.</p>",
   "D": "<p>The other corrections also vanish with <i>P</i>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 21,
  "why": "<p>It follows by combining the Lorentz local field with <i>P=Nε<sub>0</sub>α E<sub>loc</sub></i>.</p>",
  "other": {
   "A": "<p>The offsets and coefficient do not follow the self-consistent algebra.</p>",
   "B": "<p>It reverses the dilute scaling.</p>",
   "C": "<p>This has incorrect dimensions and density dependence.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>Existing polarization increases the Lorentz field that induces further molecular polarization.</p>",
  "other": {
   "A": "<p>The model is electrostatic.</p>",
   "C": "<p>The denominator enhances rather than removes the response for positive polarizability.</p>",
   "D": "<p>Density is treated as a specified parameter in the derivation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>Expanding the self-consistent denominator to leading order recovers the dilute-gas law.</p>",
  "other": {
   "A": "<p>This diverges rather than vanishes in the vacuum limit.</p>",
   "B": "<p>The leading contribution is first order in density.</p>",
   "D": "<p>A dilute ordinary dielectric approaches vacuum, <i>κ=1</i>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 23,
  "why": "<p>The right side of the symmetric relation is <i>Nα/3</i>.</p>",
  "other": {
   "A": "<p>This adds an unrelated constant.</p>",
   "C": "<p>This multiplies by three rather than divides.</p>",
   "D": "<p>This omits the geometrical factor of three.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 23,
  "why": "<p>The mean-field derivation assumes nonpolar, isotropic molecules and a Lorentz local field.</p>",
  "other": {
   "A": "<p>Their permanent dipoles arise precisely from separated bound charge.</p>",
   "C": "<p>It was designed as a dense-medium correction, though with restrictive assumptions.</p>",
   "D": "<p>Vacuum permittivity remains a positive universal constant.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 24,
  "why": "<p>A pole in an approximate constitutive model is a warning, not permission for an infinite response.</p>",
  "other": {
   "A": "<p>The predicted response grows rather than disappears.</p>",
   "B": "<p>Real materials undergo transitions, saturate, or violate the assumptions first.</p>",
   "D": "<p>A large dielectric instability is not equivalent to free-charge conduction.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 24,
  "why": "<p>The self-consistent parameter is the product <i>Nα</i> in the liquid.</p>",
  "other": {
   "B": "<p>Volume alone does not determine molecular number density.</p>",
   "C": "<p>The electrostatic relation needs number density, polarizability, and <i>ε<sub>0</sub></i> through the convention.</p>",
   "D": "<p>Color does not determine the required density product.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 25,
  "why": "<p>Oppositely charged ions shift under the field while lattice forces restore them.</p>",
  "other": {
   "B": "<p>That is orientation polarization.</p>",
   "C": "<p>That is conduction current, not bound ionic polarization.</p>",
   "D": "<p>That is electronic polarization.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 26,
  "why": "<p>A vector component of polarization can depend differently on field components along crystallographic axes.</p>",
  "other": {
   "A": "<p>Electric field remains a vector.</p>",
   "C": "<p>The need follows from anisotropy, not the unit system.</p>",
   "D": "<p>Cubic symmetry can make the linear permittivity isotropic.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>The displacement and polarization are inversely proportional to the restoring constant.</p>",
  "other": {
   "A": "<p>Stiffness directly controls displacement.</p>",
   "B": "<p>That reverses the effect of a stiffer lattice.</p>",
   "D": "<p>No squared stiffness appears in the static balance.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 27,
  "why": "<p>The accessible polarization mechanisms depend on the driving time scale.</p>",
  "other": {
   "A": "<p><i>ε<sub>0</sub></i> is not a material response function.</p>",
   "B": "<p>Ordinary dispersion does not require ionization.</p>",
   "C": "<p>Light has an oscillating electric field.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 27,
  "why": "<p>Intrinsic mechanisms and interfacial artifacts have different time scales and geometry dependence.</p>",
  "other": {
   "A": "<p>A single number cannot diagnose the mechanism.</p>",
   "B": "<p>Interfaces can mimic enormous low-frequency permittivity.</p>",
   "C": "<p>Loss often exposes conduction or relaxation artifacts.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 28,
  "why": "<p>A softer mode yields a larger displacement for a given field and can precede a polar structural transition.</p>",
  "other": {
   "A": "<p>The relevant mode decreases rather than increases in frequency.</p>",
   "B": "<p>Soft refers to small stiffness, not absence of matter.</p>",
   "C": "<p>The softness belongs to a collective lattice coordinate.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 29,
  "why": "<p>Switchability distinguishes ferroelectric order from a merely polar or high-permittivity material.</p>",
  "other": {
   "A": "<p>The name is an analogy; iron is not required.</p>",
   "B": "<p>Ferroelectricity concerns bound polarization, not superconducting transport.</p>",
   "D": "<p>Ferroelectrics typically show a strong, nonlinear dielectric response.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 29,
  "why": "<p>Zero specimen average does not mean zero order within each domain.</p>",
  "other": {
   "A": "<p>Domain arrangement, not vacuum field, explains the small average.</p>",
   "C": "<p>It persists in a domain at zero applied field.</p>",
   "D": "<p>Below the transition each domain can be polar.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 30,
  "why": "<p>The quadratic coefficient becomes negative while the positive quartic term stabilizes finite values.</p>",
  "other": {
   "A": "<p>The low-temperature phase breaks the inversion-related symmetry.</p>",
   "B": "<p>The zero-polarization state becomes unstable in the ideal model.</p>",
   "C": "<p>The positive quartic term stabilizes it.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>The cyclic work density is the closed integral of field with respect to polarization.</p>",
  "other": {
   "B": "<p>Number density is unrelated to the plotted loop area.</p>",
   "C": "<p>The enclosed area measures irreversible cycle loss.</p>",
   "D": "<p>Loop area has energy-density units, not polarization-squared units.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 31,
  "why": "<p>Switchable spontaneous polarization is a stronger requirement than electromechanical coupling.</p>",
  "other": {
   "B": "<p>Polarization and strain commonly couple in ferroelectrics.</p>",
   "C": "<p>One concerns switching of order; the other concerns linear electromechanical coupling.</p>",
   "D": "<p>Some piezoelectrics have no switchable equivalent polarization states.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 32,
  "why": "<p>Artifacts can create history-dependent current without reversible domain polarization.</p>",
  "other": {
   "A": "<p>It can, but measurement must control nonpolar currents.</p>",
   "C": "<p>Real loop shape depends on domains, frequency, defects, and geometry.</p>",
   "D": "<p>Domain switching commonly dissipates energy.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 32,
  "why": "<p>Neglecting the cubic term gives the Curie-Weiss mean-field response.</p>",
  "other": {
   "B": "<p>That scaling belongs to a different fixed-pressure orientation-gas context.</p>",
   "C": "<p>This reverses the softening trend.</p>",
   "D": "<p>The paraelectric phase remains polarizable.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 33,
  "why": "<p>Independent probes distinguish intrinsic switchable order from electrical artifacts.</p>",
  "other": {
   "A": "<p>Interfaces and leakage can produce large apparent capacitance.</p>",
   "C": "<p>Composition does not specify phase, domain state, or switchability.</p>",
   "D": "<p>Magnetic order is not the defining evidence for electric polarization switching.</p>"
  }
 },
 "FRQ-01": {
  "page": 34,
  "why": "<p><b>(a)</b> For a neutral distribution, <b><i>p</i></b> <i>=Σ<sub>i</sub>q<sub>i</sub></i> <b><i>r</i></b><i><sub>i</sub></i>, or <i>q</i> <b><i>d</i></b> for a two-charge model with <b><i>d</i></b> from negative to positive. Shifting the origin changes this sum by the shift vector times total charge; because total charge is zero, the dipole is origin independent.</p><p><b>(b)</b> Polarization is dipole moment per unit volume, so <b><i>P</i></b> <i>=</i> <b><i>p</i></b><i><sub>sum</sub>/V</i>. It is a vector and must be formed by adding components before dividing. Its SI unit is <i>C m<sup>−2</sup></i>, the same as surface charge density but not the same physical definition.</p><p><b>(c)</b> The weak isotropic constitutive law is <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b> <i>=ε<sub>0</sub>(κ-1)</i> <b><i>E</i></b>, hence <i>κ=1+χ<sub>e</sub></i>. The equation describes material response and does not replace Maxwell's field equations. It also assumes the macroscopic rather than an unspecified microscopic field.</p><p><b>(d)</b> Crystal anisotropy can make the response tensorial; rotate or cut the specimen along different axes to test it. Strong-field saturation or ferroelectric switching makes the response nonlinear and history dependent; sweep amplitude in both directions. Frequency dependence and temperature dependence are two additional controlled tests of mechanism.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For a neutral distribution, <b><i>p</i></b> <i>=Σ<sub>i</sub>q<sub>i</sub></i> <b><i>r</i></b><i><sub>i</sub></i>, or <i>q</i> <b><i>d</i></b> for a two-charge model with <b><i>d</i></b> from negative to positive. Shifting the origin changes this sum by the shift vector times total charge; because total charge is zero, the dipole is origin independent.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Polarization is dipole moment per unit volume, so <b><i>P</i></b> <i>=</i> <b><i>p</i></b><i><sub>sum</sub>/V</i>. It is a vector and must be formed by adding components before dividing. Its SI unit is <i>C m<sup>−2</sup></i>, the same as surface charge density but not the same physical definition.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The weak isotropic constitutive law is <b><i>P</i></b> <i>=ε<sub>0</sub>χ<sub>e</sub></i> <b><i>E</i></b> <i>=ε<sub>0</sub>(κ-1)</i> <b><i>E</i></b>, hence <i>κ=1+χ<sub>e</sub></i>. The equation describes material response and does not replace Maxwell's field equations. It also assumes the macroscopic rather than an unspecified microscopic field.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Crystal anisotropy can make the response tensorial; rotate or cut the specimen along different axes to test it. Strong-field saturation or ferroelectric switching makes the response nonlinear and history dependent; sweep amplitude in both directions. Frequency dependence and temperature dependence are two additional controlled tests of mechanism.</li></ul><p><b>Acceptable alternatives.</b> A continuous charge-density integral for the dipole earns full credit if neutrality and the origin argument are explicit. Tensor notation is welcome in part (c) if it reduces to the stated scalar law under isotropy. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Adding dipole magnitudes instead of vectors, using charge per volume as polarization, reversing the dipole direction, or treating <i>κ</i> as independent of frequency and field history. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> If a molecule has an inversion or another symmetry that maps its charge distribution onto itself while reversing a candidate dipole vector, that vector must be zero. An external field breaks the symmetry and can shift electronic charge relative to nuclei, creating an induced moment proportional to the local field in the weak regime.</p><p><b>(b)</b> Each polar molecule retains magnitude <i>p<sub>0</sub></i>, but without an aligning field its directions are isotropic. Opposite directions occur with equal probability and every Cartesian component averages to zero. Thus microscopic permanent moments and macroscopic spontaneous order are logically separate; the gas has the former but not the latter.</p><p><b>(c)</b> The nonpolar gas has mainly electronic response, roughly temperature independent at fixed density and active to high frequency. The polar gas adds an orientation term that falls approximately as <i>1/T</i> at fixed density and disappears when molecular rotation cannot follow the drive. Both can retain electronic response at optical frequencies.</p><p><b>(d)</b> Hold number density fixed and measure low-frequency <i>κ-1</i> as a function of <i>1/T</i>. A slope indicates orientation and an intercept estimates induced response. Repeat at microwave and optical frequencies: loss of the temperature-sensitive component as frequency rises identifies rotational relaxation rather than a purely electronic mechanism.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: If a molecule has an inversion or another symmetry that maps its charge distribution onto itself while reversing a candidate dipole vector, that vector must be zero. An external field breaks the symmetry and can shift electronic charge relative to nuclei, creating an induced moment proportional to the local field in the weak regime.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Each polar molecule retains magnitude <i>p<sub>0</sub></i>, but without an aligning field its directions are isotropic. Opposite directions occur with equal probability and every Cartesian component averages to zero. Thus microscopic permanent moments and macroscopic spontaneous order are logically separate; the gas has the former but not the latter.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The nonpolar gas has mainly electronic response, roughly temperature independent at fixed density and active to high frequency. The polar gas adds an orientation term that falls approximately as <i>1/T</i> at fixed density and disappears when molecular rotation cannot follow the drive. Both can retain electronic response at optical frequencies.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Hold number density fixed and measure low-frequency <i>κ-1</i> as a function of <i>1/T</i>. A slope indicates orientation and an intercept estimates induced response. Repeat at microwave and optical frequencies: loss of the temperature-sensitive component as frequency rises identifies rotational relaxation rather than a purely electronic mechanism.</li></ul><p><b>Acceptable alternatives.</b> A symmetry argument using cancellation of bond-dipole vectors is acceptable for part (a). Spectroscopic or beam-deflection evidence for a permanent moment can supplement the dielectric temperature sweep. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Equating zero ensemble mean with zero molecular moment, claiming a nonpolar molecule cannot distort, or invoking temperature scaling without specifying fixed density versus fixed pressure. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> For displacement <i>x</i> along the field, the lossless model is <span class=\"fl-inline\">m\\ddot x+m\\omega_0^2x=eE(t)</span>. The first term is effective inertia, the second a linear restoring force, and the right side the electric force magnitude. It assumes small displacement, one effective coordinate, and initially neglects damping and quantum structure.</p><p><b>(b)</b> For a constant field at equilibrium, acceleration vanishes. Thus <i>x=eE/(mω<sub>0</sub><sup>2</sup>)</i>. Multiplying displacement by the charge magnitude gives <i>p=ex=e<sup>2</sup>E/(mω<sub>0</sub><sup>2</sup>)</i>, directed along the applied field for the induced dipole convention.</p><p><b>(c)</b> From <i>p=ε<sub>0</sub>α E<sub>loc</sub></i>, <i>α=e<sup>2</sup>/(ε<sub>0</sub>mω<sub>0</sub><sup>2</sup>)</i>. In a dilute gas <i>E<sub>loc</sub>≈ E</i> and <i>P=Np</i>, so <i>χ<sub>e</sub>=P/(ε<sub>0</sub>E)=Nα</i>, equivalent to <i>κ-1≈ Nα</i>.</p><p><b>(d)</b> Real atoms have many quantum transitions with oscillator strengths, and damping or absorption makes the response complex near resonance. Dense matter also has a local field different from the macroscopic average. The robust lessons are linear static response for weak fields, inverse stiffness scaling, density proportionality in a dilute gas, and frequency dispersion near internal excitations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For displacement <i>x</i> along the field, the lossless model is <span class=\"fl-inline\">m\\ddot x+m\\omega_0^2x=eE(t)</span>. The first term is effective inertia, the second a linear restoring force, and the right side the electric force magnitude. It assumes small displacement, one effective coordinate, and initially neglects damping and quantum structure.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For a constant field at equilibrium, acceleration vanishes. Thus <i>x=eE/(mω<sub>0</sub><sup>2</sup>)</i>. Multiplying displacement by the charge magnitude gives <i>p=ex=e<sup>2</sup>E/(mω<sub>0</sub><sup>2</sup>)</i>, directed along the applied field for the induced dipole convention.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: From <i>p=ε<sub>0</sub>α E<sub>loc</sub></i>, <i>α=e<sup>2</sup>/(ε<sub>0</sub>mω<sub>0</sub><sup>2</sup>)</i>. In a dilute gas <i>E<sub>loc</sub>≈ E</i> and <i>P=Np</i>, so <i>χ<sub>e</sub>=P/(ε<sub>0</sub>E)=Nα</i>, equivalent to <i>κ-1≈ Nα</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Real atoms have many quantum transitions with oscillator strengths, and damping or absorption makes the response complex near resonance. Dense matter also has a local field different from the macroscopic average. The robust lessons are linear static response for weak fields, inverse stiffness scaling, density proportionality in a dilute gas, and frequency dispersion near internal excitations.</li></ul><p><b>Acceptable alternatives.</b> Including a damping term <span class=\"fl-inline\">m\\gamma\\dot x</span> is acceptable if the static limit is taken correctly. A many-resonance sum earns full credit if it reduces to a positive low-frequency polarizability. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Dropping the square on <i>ω<sub>0</sub></i>, treating the electron as unbound, using a net charged atom, or applying the dilute result to a dense liquid without a local-field correction. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> Using <i>χ=N e<sup>2</sup>/(ε<sub>0</sub>mω<sub>0</sub><sup>2</sup>)</i> for the same effective charge, the ratio is <i>χ<sub>2</sub>/χ<sub>1</sub>=(N<sub>2</sub>/N<sub>1</sub>)(m<sub>1</sub>/m<sub>2</sub>)(ω<sub>0,1</sub>/ω<sub>0,2</sub>)<sup>2</sup></i>. Every factor is dimensionless and its physical direction is sensible.</p><p><b>(b)</b> Insert the stated ratios: <i>χ<sub>2</sub>/χ<sub>1</sub>=3×1×(1/2)<sup>2</sup>=3/4</i>. Although gas 2 is denser, its fourfold larger restoring coefficient more than offsets part of that increase, leaving a susceptibility twenty-five percent smaller.</p><p><b>(c)</b> As <i>N</i> tends to zero, polarization per volume and <i>κ-1</i> tend to zero, giving vacuum response. As <i>ω<sub>0</sub></i> tends to infinity at fixed density, the charge cloud becomes rigid and electronic polarizability tends to zero. Both limits provide independent checks.</p><p><b>(d)</b> Plot <i>κ-1</i> against independently measured number density at fixed temperature and sufficiently low field; the dilute prediction is a line through the origin. Curvature can arise from intermolecular local-field effects at higher density, density-dependent structure, imperfect gas behavior, or an unrecognized orientational contribution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Using <i>χ=N e<sup>2</sup>/(ε<sub>0</sub>mω<sub>0</sub><sup>2</sup>)</i> for the same effective charge, the ratio is <i>χ<sub>2</sub>/χ<sub>1</sub>=(N<sub>2</sub>/N<sub>1</sub>)(m<sub>1</sub>/m<sub>2</sub>)(ω<sub>0,1</sub>/ω<sub>0,2</sub>)<sup>2</sup></i>. Every factor is dimensionless and its physical direction is sensible.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Insert the stated ratios: <i>χ<sub>2</sub>/χ<sub>1</sub>=3×1×(1/2)<sup>2</sup>=3/4</i>. Although gas 2 is denser, its fourfold larger restoring coefficient more than offsets part of that increase, leaving a susceptibility twenty-five percent smaller.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: As <i>N</i> tends to zero, polarization per volume and <i>κ-1</i> tend to zero, giving vacuum response. As <i>ω<sub>0</sub></i> tends to infinity at fixed density, the charge cloud becomes rigid and electronic polarizability tends to zero. Both limits provide independent checks.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Plot <i>κ-1</i> against independently measured number density at fixed temperature and sufficiently low field; the dilute prediction is a line through the origin. Curvature can arise from intermolecular local-field effects at higher density, density-dependent structure, imperfect gas behavior, or an unrecognized orientational contribution.</li></ul><p><b>Acceptable alternatives.</b> A ratio written in terms of spring constants rather than <i>mω<sub>0</sub><sup>2</sup></i> is equivalent. Using refractive-index data is acceptable if the frequency regime and relation to permittivity are stated. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Scaling susceptibility as <i>ω<sub>0</sub><sup>−1</sup></i>, forgetting the vacuum intercept, or changing pressure while claiming number density is fixed. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-05": {
  "page": 38,
  "why": "<p><b>(a)</b> Choosing the additive constant so the energy is zero at ninety degrees, <i>U=-</i> <b><i>p</i></b><i><sub>0</sub>·</i> <b><i>E</i></b> <i>=-p<sub>0</sub>Ecosθ</i>. It can be derived from the work required to rotate the dipole or from the potential energies of its two charges in a slowly varying potential.</p><p><b>(b)</b> The torque magnitude is <i>τ=| -dU/dθ|=p<sub>0</sub>E|sinθ|</i>, with vector <b><i>τ</i></b> <i>=</i> <b><i>p</i></b><i><sub>0</sub>×</i> <b><i>E</i></b>. Parallel alignment is stable because it minimizes energy; antiparallel alignment is unstable in the absence of constraints because it maximizes energy.</p><p><b>(c)</b> At thermal equilibrium the probability density per unit solid angle is proportional to <span class=\"fl-inline\">e^{-U/(k_B T)}</span><i>=</i><span class=\"fl-inline\">e^{p_0 E\\cos\\theta/(k_B T)}</span>. The solid-angle measure includes <i>sinθ dθ dφ</i>; omitting it gives the wrong angular average.</p><p><b>(d)</b> The ratio <i>a=p<sub>0</sub>E/(k<sub>B</sub>T)</i> compares the maximum aligning-energy scale with thermal energy. When <i>a&lt;&lt;1</i>, orientations are only weakly biased. When <i>a&gt;&gt;1</i>, alignment is strong and the average moment approaches, but cannot exceed, <i>p<sub>0</sub></i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Choosing the additive constant so the energy is zero at ninety degrees, <i>U=-</i> <b><i>p</i></b><i><sub>0</sub>·</i> <b><i>E</i></b> <i>=-p<sub>0</sub>Ecosθ</i>. It can be derived from the work required to rotate the dipole or from the potential energies of its two charges in a slowly varying potential.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The torque magnitude is <i>τ=| -dU/dθ|=p<sub>0</sub>E|sinθ|</i>, with vector <b><i>τ</i></b> <i>=</i> <b><i>p</i></b><i><sub>0</sub>×</i> <b><i>E</i></b>. Parallel alignment is stable because it minimizes energy; antiparallel alignment is unstable in the absence of constraints because it maximizes energy.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: At thermal equilibrium the probability density per unit solid angle is proportional to <span class=\"fl-inline\">e^{-U/(k_B T)}</span><i>=</i><span class=\"fl-inline\">e^{p_0 E\\cos\\theta/(k_B T)}</span>. The solid-angle measure includes <i>sinθ dθ dφ</i>; omitting it gives the wrong angular average.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The ratio <i>a=p<sub>0</sub>E/(k<sub>B</sub>T)</i> compares the maximum aligning-energy scale with thermal energy. When <i>a&lt;&lt;1</i>, orientations are only weakly biased. When <i>a&gt;&gt;1</i>, alignment is strong and the average moment approaches, but cannot exceed, <i>p<sub>0</sub></i>.</li></ul><p><b>Acceptable alternatives.</b> A different additive constant for energy is acceptable because only differences matter. Torque may be derived directly from the two electric forces if its direction and stability are correct. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Using sine in the energy, missing the minus sign, treating the probability as uniform in <i>θ</i> rather than solid angle, or claiming finite-temperature perfect alignment for small <i>a</i>. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-06": {
  "page": 39,
  "why": "<p><b>(a)</b> With <i>a=p<sub>0</sub>E/(k<sub>B</sub>T)</i>, the probability per solid angle is <i>e<sup>acosθ</sup>/Z</i>, where <i>Z=∫ e<sup>acosθ</sup>dΩ</i>. The required molecular projection is <i>p<sub>0</sub>mean(cosθ)</i>; azimuthal symmetry cancels transverse components.</p><p><b>(b)</b> For <i>|a|&lt;&lt;1</i>, expand <i>e<sup>acosθ</sup>≈1+acosθ</i>. The zeroth-order numerator vanishes. The first-order numerator contains <i>amean(cos<sup>2</sup>θ)<sub>0</sub></i>, and an isotropic three-dimensional average gives <i>mean(cos<sup>2</sup>θ)<sub>0</sub>=1/3</i>.</p><p><b>(c)</b> One molecule has average field-directed moment <i>p<sub>0</sub>a/3=p<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>. Multiplying by number density gives <i>P<sub>or</sub>=Np<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>, so <i>χ<sub>or</sub>=Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>.</p><p><b>(d)</b> The factor <i>N</i> counts contributing molecules per volume. One factor of <i>p<sub>0</sub></i> determines how strongly the energy biases orientation, while the second is the projected moment carried by a biased molecule. The inverse temperature measures thermal opposition to the directional bias.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: With <i>a=p<sub>0</sub>E/(k<sub>B</sub>T)</i>, the probability per solid angle is <i>e<sup>acosθ</sup>/Z</i>, where <i>Z=∫ e<sup>acosθ</sup>dΩ</i>. The required molecular projection is <i>p<sub>0</sub>mean(cosθ)</i>; azimuthal symmetry cancels transverse components.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For <i>|a|&lt;&lt;1</i>, expand <i>e<sup>acosθ</sup>≈1+acosθ</i>. The zeroth-order numerator vanishes. The first-order numerator contains <i>amean(cos<sup>2</sup>θ)<sub>0</sub></i>, and an isotropic three-dimensional average gives <i>mean(cos<sup>2</sup>θ)<sub>0</sub>=1/3</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: One molecule has average field-directed moment <i>p<sub>0</sub>a/3=p<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>. Multiplying by number density gives <i>P<sub>or</sub>=Np<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i>, so <i>χ<sub>or</sub>=Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The factor <i>N</i> counts contributing molecules per volume. One factor of <i>p<sub>0</sub></i> determines how strongly the energy biases orientation, while the second is the projected moment carried by a biased molecule. The inverse temperature measures thermal opposition to the directional bias.</li></ul><p><b>Acceptable alternatives.</b> Direct differentiation of <i>ln Z</i> is acceptable and can reach the exact Langevin function. A component-wise isotropy argument giving three equal mean-square direction cosines also earns full credit. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Forgetting the solid-angle factor, obtaining one half from a two-dimensional average, losing one factor of <i>p<sub>0</sub></i>, or applying the weak expansion when <i>a</i> is not small. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-07": {
  "page": 40,
  "why": "<p><b>(a)</b> In the dilute weak-field regime, <i>χ<sub>e</sub>=Nα+Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>. The first term is the approximately temperature-independent electronic intercept over a limited range; the second is the Curie orientation term. Number density must be measured or held fixed.</p><p><b>(b)</b> At fixed <i>N</i>, a plot of <i>χ<sub>e</sub></i> against <i>1/T</i> is linear. Its slope is <i>Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>)</i>, so <i>p<sub>0</sub></i> is obtained by multiplying the slope by <i>3ε<sub>0</sub>k<sub>B</sub>/N</i> and taking the positive square root. The intercept estimates <i>Nα</i>.</p><p><b>(c)</b> For an ideal gas at fixed pressure, <i>N=p/(k<sub>B</sub>T)</i>. Substitution makes the orientation term <i>p p<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub><sup>2</sup>T<sup>2</sup>)</i>, so it scales as <i>1/T<sup>2</sup></i>, while the electronic density term also changes approximately as <i>1/T</i>.</p><p><b>(d)</b> Measure density independently, stay in the linear field regime, check for condensation or chemical association, repeat over frequency to identify rotational relaxation, subtract cell stray capacitance, and verify that reversing the field reverses polarization. Multiple pressures can test the predicted density proportionality.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: In the dilute weak-field regime, <i>χ<sub>e</sub>=Nα+Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i>. The first term is the approximately temperature-independent electronic intercept over a limited range; the second is the Curie orientation term. Number density must be measured or held fixed.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: At fixed <i>N</i>, a plot of <i>χ<sub>e</sub></i> against <i>1/T</i> is linear. Its slope is <i>Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>)</i>, so <i>p<sub>0</sub></i> is obtained by multiplying the slope by <i>3ε<sub>0</sub>k<sub>B</sub>/N</i> and taking the positive square root. The intercept estimates <i>Nα</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For an ideal gas at fixed pressure, <i>N=p/(k<sub>B</sub>T)</i>. Substitution makes the orientation term <i>p p<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub><sup>2</sup>T<sup>2</sup>)</i>, so it scales as <i>1/T<sup>2</sup></i>, while the electronic density term also changes approximately as <i>1/T</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Measure density independently, stay in the linear field regime, check for condensation or chemical association, repeat over frequency to identify rotational relaxation, subtract cell stray capacitance, and verify that reversing the field reverses polarization. Multiple pressures can test the predicted density proportionality.</li></ul><p><b>Acceptable alternatives.</b> A simultaneous fit using pressure and temperature is acceptable if the ideal-gas relation and electronic term are included. Microwave spectroscopy may provide an independent permanent-moment estimate. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Calling a fixed-pressure scan Curie <i>1/T</i>, ignoring the electronic intercept, extracting <i>p<sub>0</sub></i> without a square root, or using Celsius instead of absolute temperature. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-08": {
  "page": 42,
  "why": "<p><b>(a)</b> The partition-function average gives <i>P=Np<sub>0</sub>L(a)</i>, with <i>L(a)=coth(a)-1/a</i>. The function is odd, so reversing the field reverses the polarization, and its magnitude remains less than one for finite <i>a</i>.</p><p><b>(b)</b> Expanding about zero gives <i>L(a)=a/3+O(a<sup>3</sup>)</i>. Therefore <i>P≈ Np<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i> when <i>|p<sub>0</sub>E|&lt;&lt; k<sub>B</sub>T</i>. The first neglected correction is cubic in field, so a linearity test can diagnose the range.</p><p><b>(c)</b> As large positive <i>a</i> is approached, <i>L(a)</i> tends to one, so <i>P</i> tends to <i>Np<sub>0</sub></i>. A linear law would eventually predict a larger value, impossible because no molecule can contribute a field-direction projection exceeding its fixed moment.</p><p><b>(d)</b> Dense dipoles interact and develop correlations, making the local field and angular distribution many-body quantities. Quantum rotational levels can matter at low temperature. Collisions determine dynamic relaxation, and field-induced changes of the molecular moment can add electronic polarization.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The partition-function average gives <i>P=Np<sub>0</sub>L(a)</i>, with <i>L(a)=coth(a)-1/a</i>. The function is odd, so reversing the field reverses the polarization, and its magnitude remains less than one for finite <i>a</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Expanding about zero gives <i>L(a)=a/3+O(a<sup>3</sup>)</i>. Therefore <i>P≈ Np<sub>0</sub><sup>2</sup>E/(3k<sub>B</sub>T)</i> when <i>|p<sub>0</sub>E|&lt;&lt; k<sub>B</sub>T</i>. The first neglected correction is cubic in field, so a linearity test can diagnose the range.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: As large positive <i>a</i> is approached, <i>L(a)</i> tends to one, so <i>P</i> tends to <i>Np<sub>0</sub></i>. A linear law would eventually predict a larger value, impossible because no molecule can contribute a field-direction projection exceeding its fixed moment.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Dense dipoles interact and develop correlations, making the local field and angular distribution many-body quantities. Quantum rotational levels can matter at low temperature. Collisions determine dynamic relaxation, and field-induced changes of the molecular moment can add electronic polarization.</li></ul><p><b>Acceptable alternatives.</b> A derivation from the exact angular partition function earns full credit. Asymptotic notation for the strong-field correction is optional if the saturation limit is correct. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Treating the Langevin function as unbounded, using the weak expansion for <i>a</i> near or above one, or forgetting that induced polarization may coexist with the orientation term. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-09": {
  "page": 43,
  "why": "<p><b>(a)</b> A very narrow rectangular loop straddling the interface has zero circulation because electrostatics has zero curl. The tangential electric field is continuous, and a slot parallel to <b><i>E</i></b> samples that tangential component. Therefore <i>E <sub>∥</sub> =E</i> in the ideal elongated geometry.</p><p><b>(b)</b> With no free charge on the imagined cavity boundary, normal <i>D</i> is continuous. In the dielectric <i>D=ε<sub>0</sub>E+P</i>, while in the empty slot <i>D=ε<sub>0</sub>E <sub>⊥</sub></i> . Hence <i>E <sub>⊥</sub> =E+P/ε<sub>0</sub></i> for parallel signed components.</p><p><b>(c)</b> The Lorentz spherical-cavity field is <i>E<sub>sph</sub>=E+P/(3ε<sub>0</sub>)</i>. For positive <i>P</i> parallel to <i>E</i>, the order is <i>E <sub>∥</sub> &lt;E<sub>sph</sub>&lt;E<sub>⊥</sub></i> . All three coincide when <i>P=0</i>.</p><p><b>(d)</b> Each cavity shape creates a different boundary and a different distribution of bound surface charge <i>σ<sub>b</sub>=-</i> <b><i>P</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>. Uniqueness says each fully specified boundary-value problem has one solution; it does not say different boundaries must produce the same solution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: A very narrow rectangular loop straddling the interface has zero circulation because electrostatics has zero curl. The tangential electric field is continuous, and a slot parallel to <b><i>E</i></b> samples that tangential component. Therefore <i>E <sub>∥</sub> =E</i> in the ideal elongated geometry.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: With no free charge on the imagined cavity boundary, normal <i>D</i> is continuous. In the dielectric <i>D=ε<sub>0</sub>E+P</i>, while in the empty slot <i>D=ε<sub>0</sub>E <sub>⊥</sub></i> . Hence <i>E<sub>⊥</sub> =E+P/ε<sub>0</sub></i> for parallel signed components.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The Lorentz spherical-cavity field is <i>E<sub>sph</sub>=E+P/(3ε<sub>0</sub>)</i>. For positive <i>P</i> parallel to <i>E</i>, the order is <i>E <sub>∥</sub> &lt;E<sub>sph</sub>&lt;E <sub>⊥</sub></i> . All three coincide when <i>P=0</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Each cavity shape creates a different boundary and a different distribution of bound surface charge <i>σ<sub>b</sub>=-</i> <b><i>P</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>. Uniqueness says each fully specified boundary-value problem has one solution; it does not say different boundaries must produce the same solution.</li></ul><p><b>Acceptable alternatives.</b> A direct bound-charge calculation is acceptable for either slot if signs and normals are stated. Vector component notation is preferred but scalar aligned notation earns full credit. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Using continuity of normal <i>E</i> rather than normal <i>D</i>, swapping slot orientations, omitting the macroscopic <i>E</i>, or claiming cavity shape changes Maxwell's laws. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-10": {
  "page": 44,
  "why": "<p><b>(a)</b> Before removal, decompose the original dielectric into material outside the sphere plus a uniformly polarized spherical plug. A uniformly polarized sphere has a uniform internal depolarization field <b><i>E</i></b><i><sub>plug</sub>=-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. The negative sign means its bound charges oppose its polarization inside.</p><p><b>(b)</b> The macroscopic field satisfies <b><i>E</i></b> <i>=</i> <b><i>E</i></b><i><sub>outside</sub>+</i> <b><i>E</i></b><i><sub>plug</sub></i>. After removing the plug, the cavity contains only <b><i>E</i></b><i><sub>outside</sub></i>, so <b><i>E</i></b><i><sub>cav</sub>=</i> <b><i>E</i></b> <i>-</i> <b><i>E</i></b><i><sub>plug</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>.</p><p><b>(c)</b> Imagine the chosen molecule at the cavity center and treat the surrounding medium outside a small sphere as a continuum. If discrete neighbors inside the conceptual sphere average to zero by isotropy, the field from the outside continuum plus the macroscopic contribution approximates the field driving the molecule.</p><p><b>(d)</b> A low-symmetry crystal has directional discrete neighbors; a hydrogen-bonded or strongly correlated liquid has organized local structure; and a location near an interface, defect, or domain wall lacks spherical surroundings. Permanent multipoles and very high density also make the independent isotropic mean approximation suspect.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Before removal, decompose the original dielectric into material outside the sphere plus a uniformly polarized spherical plug. A uniformly polarized sphere has a uniform internal depolarization field <b><i>E</i></b><i><sub>plug</sub>=-</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>. The negative sign means its bound charges oppose its polarization inside.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The macroscopic field satisfies <b><i>E</i></b> <i>=</i> <b><i>E</i></b><i><sub>outside</sub>+</i> <b><i>E</i></b><i><sub>plug</sub></i>. After removing the plug, the cavity contains only <b><i>E</i></b><i><sub>outside</sub></i>, so <b><i>E</i></b><i><sub>cav</sub>=</i> <b><i>E</i></b> <i>-</i> <b><i>E</i></b><i><sub>plug</sub>=</i> <b><i>E</i></b> <i>+</i> <b><i>P</i></b> <i>/(3ε<sub>0</sub>)</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Imagine the chosen molecule at the cavity center and treat the surrounding medium outside a small sphere as a continuum. If discrete neighbors inside the conceptual sphere average to zero by isotropy, the field from the outside continuum plus the macroscopic contribution approximates the field driving the molecule.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: A low-symmetry crystal has directional discrete neighbors; a hydrogen-bonded or strongly correlated liquid has organized local structure; and a location near an interface, defect, or domain wall lacks spherical surroundings. Permanent multipoles and very high density also make the independent isotropic mean approximation suspect.</li></ul><p><b>Acceptable alternatives.</b> Integrating the spherical bound surface charge to obtain the one-third factor is a complete alternative. A lattice-sum discussion can replace the continuum argument if it clearly separates near and far contributions. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Using the plug field without reversing its sign upon removal, dropping the original field, or asserting that an actual drilled hole is required around every molecule. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-11": {
  "page": 45,
  "why": "<p><b>(a)</b> The molecular moment is <i>p=ε<sub>0</sub>α E<sub>loc</sub></i>, and aligned induced moments give <i>P=Np</i>. The Lorentz field is <i>E<sub>loc</sub>=E+P/(3ε<sub>0</sub>)</i>. Combining them gives <i>P=Nε<sub>0</sub>α[E+P/(3ε<sub>0</sub>)]</i>.</p><p><b>(b)</b> Move the feedback term left: <i>P(1-Nα/3)=Nε<sub>0</sub>α E</i>. Therefore <i>P/(ε<sub>0</sub>E)=Nα/(1-Nα/3)</i>. Since this ratio is <i>κ-1</i>, it is the susceptibility predicted by the model.</p><p><b>(c)</b> Let <i>y=Nα</i>. From <i>κ-1=y/[1-y/3]</i>, multiply through and collect terms to obtain <i>κ=(1+2y/3)/(1-y/3)</i>. It follows that <i>(κ-1)/(κ+2)=y/3=Nα/3</i>.</p><p><b>(d)</b> For <i>y&lt;&lt;1</i>, use <i>1/(1-y/3)≈1+y/3</i>. Then <i>κ-1≈ y+y<sup>2</sup>/3</i>. The first term is the independent dilute-gas result; the positive second-order term is the leading Lorentz local-field feedback correction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The molecular moment is <i>p=ε<sub>0</sub>α E<sub>loc</sub></i>, and aligned induced moments give <i>P=Np</i>. The Lorentz field is <i>E<sub>loc</sub>=E+P/(3ε<sub>0</sub>)</i>. Combining them gives <i>P=Nε<sub>0</sub>α[E+P/(3ε<sub>0</sub>)]</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Move the feedback term left: <i>P(1-Nα/3)=Nε<sub>0</sub>α E</i>. Therefore <i>P/(ε<sub>0</sub>E)=Nα/(1-Nα/3)</i>. Since this ratio is <i>κ-1</i>, it is the susceptibility predicted by the model.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Let <i>y=Nα</i>. From <i>κ-1=y/[1-y/3]</i>, multiply through and collect terms to obtain <i>κ=(1+2y/3)/(1-y/3)</i>. It follows that <i>(κ-1)/(κ+2)=y/3=Nα/3</i>.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For <i>y&lt;&lt;1</i>, use <i>1/(1-y/3)≈1+y/3</i>. Then <i>κ-1≈ y+y<sup>2</sup>/3</i>. The first term is the independent dilute-gas result; the positive second-order term is the leading Lorentz local-field feedback correction.</li></ul><p><b>Acceptable alternatives.</b> Solving first for <i>κ</i> or first for <i>P</i> is equivalent. A geometric-series derivation of repeated local-field feedback is acceptable if it reaches the same denominator. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Using the macroscopic field for each molecule in the dense liquid, losing <i>ε<sub>0</sub></i>, reversing the feedback sign, or writing a dimensionful quantity equal to <i>κ</i>. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-12": {
  "page": 46,
  "why": "<p><b>(a)</b> Because the gas is dilute, <i>N<sub>g</sub>α≈κ<sub>g</sub>-1=0.0020</i>. This inference assumes the measurement frequency samples the same electronic mechanism that will be used in the liquid prediction and that the gas is nonpolar or its orientation part has been removed.</p><p><b>(b)</b> The density scaling gives <i>N<sub>l</sub>α=400(0.0020)=0.80</i>. With <i>x=N<sub>l</sub>α/3=0.2667</i>, <i>κ<sub>l</sub>=(1+2x)/(1-x)≈1.5333/0.7333≈2.09</i>.</p><p><b>(c)</b> Naive dilute scaling would give <i>κ<sub>l</sub>≈1+0.80=1.80</i>. The larger mean-field value arises because polarization increases the spherical local field, which induces additional polarization. The comparison quantifies why a density correction matters in a liquid.</p><p><b>(d)</b> Assume molecular polarizability is unchanged on condensation, the liquid is isotropic and nonpolar, the Lorentz spherical local field is appropriate, and response remains linear. Temperature, frequency, impurities, molecular association, and density accuracy must also be controlled.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Because the gas is dilute, <i>N<sub>g</sub>α≈κ<sub>g</sub>-1=0.0020</i>. This inference assumes the measurement frequency samples the same electronic mechanism that will be used in the liquid prediction and that the gas is nonpolar or its orientation part has been removed.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The density scaling gives <i>N<sub>l</sub>α=400(0.0020)=0.80</i>. With <i>x=N<sub>l</sub>α/3=0.2667</i>, <i>κ<sub>l</sub>=(1+2x)/(1-x)≈1.5333/0.7333≈2.09</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Naive dilute scaling would give <i>κ<sub>l</sub>≈1+0.80=1.80</i>. The larger mean-field value arises because polarization increases the spherical local field, which induces additional polarization. The comparison quantifies why a density correction matters in a liquid.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Assume molecular polarizability is unchanged on condensation, the liquid is isotropic and nonpolar, the Lorentz spherical local field is appropriate, and response remains linear. Temperature, frequency, impurities, molecular association, and density accuracy must also be controlled.</li></ul><p><b>Acceptable alternatives.</b> Using the equivalent form <i>κ-1=y/(1-y/3)</i> earns full credit. Reasonable rounding is acceptable if intermediate values and assumptions are shown. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Scaling <i>κ</i> rather than <i>κ-1</i>, forgetting the density ratio, using the gas density in the liquid formula, or accepting a polar liquid without modifying the model. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-13": {
  "page": 47,
  "why": "<p><b>(a)</b> The model gives <i>χ<sub>e</sub>=Nα/(1-Nα/3)</i>. With a positive numerator, the denominator tends to zero from above as <i>Nα/3</i> tends to one, so the linear slope <i>P/E</i> becomes unbounded within the algebra.</p><p><b>(b)</b> The derivation assumed a linear molecular response, an isotropic phase, independent polarizable units, and a fixed structure. Large response makes nonlinear terms, correlations, saturation, lattice distortion, and fluctuations important before infinity is reached. The pole therefore marks the failure or instability of the assumed state.</p><p><b>(c)</b> Positive feedback means a small polarization increases the local field, which creates more polarization. If the unpolarized state loses stability, the system can select a finite nonzero polarization stabilized by nonlinear energy terms. This is the mean-field logic behind a collective polar phase, though Clausius-Mossotti alone is not a complete ferroelectric theory.</p><p><b>(d)</b> Seek a reproducible temperature-dependent dielectric anomaly, structural symmetry change, soft-mode behavior, switchable domains, and controlled hysteresis. Test frequency, sample thickness, electrodes, and leakage. A fitting pole that shifts with contacts or disappears at modest frequency is likely interfacial rather than an intrinsic transition.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The model gives <i>χ<sub>e</sub>=Nα/(1-Nα/3)</i>. With a positive numerator, the denominator tends to zero from above as <i>Nα/3</i> tends to one, so the linear slope <i>P/E</i> becomes unbounded within the algebra.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The derivation assumed a linear molecular response, an isotropic phase, independent polarizable units, and a fixed structure. Large response makes nonlinear terms, correlations, saturation, lattice distortion, and fluctuations important before infinity is reached. The pole therefore marks the failure or instability of the assumed state.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Positive feedback means a small polarization increases the local field, which creates more polarization. If the unpolarized state loses stability, the system can select a finite nonzero polarization stabilized by nonlinear energy terms. This is the mean-field logic behind a collective polar phase, though Clausius-Mossotti alone is not a complete ferroelectric theory.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Seek a reproducible temperature-dependent dielectric anomaly, structural symmetry change, soft-mode behavior, switchable domains, and controlled hysteresis. Test frequency, sample thickness, electrodes, and leakage. A fitting pole that shifts with contacts or disappears at modest frequency is likely interfacial rather than an intrinsic transition.</li></ul><p><b>Acceptable alternatives.</b> A stability analysis based on a quadratic free-energy coefficient is acceptable. A discussion of fluctuations beyond mean field can supplement but should not obscure the assumptions of the original relation. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Calling the pole a perfect conductor, asserting exactly infinite polarization, or claiming any large <i>κ</i> proves ferroelectric switching. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-14": {
  "page": 48,
  "why": "<p><b>(a)</b> Static force balance gives <i>Ku=q<sup>*</sup>E<sub>loc</sub></i>, so <i>u=q<sup>*</sup>E<sub>loc</sub>/K</i>. Each pair contributes moment <i>q<sup>*</sup>u</i>, hence <i>P<sub>ion</sub>=N(q<sup>*</sup>)<sup>2</sup>E<sub>loc</sub>/K</i>. The effective charge appears twice for the same bias-and-contribution reason seen in orientation response.</p><p><b>(b)</b> At fixed local field and density, doubling <i>q<sup>*</sup></i> quadruples ionic polarization, while doubling <i>K</i> halves it. A softer lattice therefore has a larger static dielectric contribution. These trends assume that changing a parameter does not simultaneously restructure the mode.</p><p><b>(c)</b> Adding effective mass <i>M</i> gives <span class=\"fl-inline\">M\\ddot u+Ku=q^*E(t)</span>, plus damping in a real crystal. The natural frequency is roughly <i>√(K/M)</i>, commonly in the infrared for polar lattice modes because ions are much heavier than electrons.</p><p><b>(d)</b> At low frequency, ions and electrons can follow, so both contributions enter. At optical frequencies above the ionic response range, ions are effectively stationary during a cycle and the measured permittivity approaches the electronic contribution. The difference between plateaus estimates the slower contribution, with loss peaks marking its resonance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Static force balance gives <i>Ku=q<sup>*</sup>E<sub>loc</sub></i>, so <i>u=q<sup>*</sup>E<sub>loc</sub>/K</i>. Each pair contributes moment <i>q<sup>*</sup>u</i>, hence <i>P<sub>ion</sub>=N(q<sup>*</sup>)<sup>2</sup>E<sub>loc</sub>/K</i>. The effective charge appears twice for the same bias-and-contribution reason seen in orientation response.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: At fixed local field and density, doubling <i>q<sup>*</sup></i> quadruples ionic polarization, while doubling <i>K</i> halves it. A softer lattice therefore has a larger static dielectric contribution. These trends assume that changing a parameter does not simultaneously restructure the mode.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Adding effective mass <i>M</i> gives <span class=\"fl-inline\">M\\ddot u+Ku=q^*E(t)</span>, plus damping in a real crystal. The natural frequency is roughly <i>√(K/M)</i>, commonly in the infrared for polar lattice modes because ions are much heavier than electrons.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: At low frequency, ions and electrons can follow, so both contributions enter. At optical frequencies above the ionic response range, ions are effectively stationary during a cycle and the measured permittivity approaches the electronic contribution. The difference between plateaus estimates the slower contribution, with loss peaks marking its resonance.</li></ul><p><b>Acceptable alternatives.</b> A reduced mass for the two sublattices is more precise and earns full credit. Multiple-mode sums are acceptable if the single-mode scaling is recovered. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Using free-current drift instead of bound displacement, losing one effective-charge factor, or claiming heavy ions respond faster than electronic clouds. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-15": {
  "page": 49,
  "why": "<p><b>(a)</b> Choose the symmetry axis as <i>z</i>. Then <i>P<sub>x</sub>=ε<sub>0</sub>χ <sub>⊥</sub> E<sub>x</sub></i>, <i>P<sub>y</sub>=ε<sub>0</sub>χ <sub>⊥</sub> E<sub>y</sub></i>, and <i>P<sub>z</sub>=ε<sub>0</sub>χ <sub>∥</sub> E<sub>z</sub></i>. This is a diagonal susceptibility tensor in its principal basis.</p><p><b>(b)</b> Each field component is scaled differently. Unless the field lies exactly along a principal axis or the two susceptibilities are equal, <b><i>P</i></b> is not parallel to <b><i>E</i></b>. The angle follows from the ratio <i>P<sub>z</sub>/P<sub>x</sub>=(χ <sub>∥</sub> /χ <sub>⊥</sub> )(E<sub>z</sub>/E<sub>x</sub>)</i>.</p><p><b>(c)</b> A scalar is sufficient for an isotropic liquid or a crystal whose symmetry makes the linear second-rank response proportional to the identity. A uniaxial or lower-symmetry crystal generally needs a tensor, especially for oblique fields. Nonlinear response can remain anisotropic even when the linear tensor is scalar.</p><p><b>(d)</b> Fabricate capacitors with fields parallel and perpendicular to the known crystal axis, using guarded electrodes and identical geometry. Sweep frequency, test thickness scaling, record loss, and reverse contacts to identify interfacial polarization. Independent orientation and structural characterization protect against a miscut specimen.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Choose the symmetry axis as <i>z</i>. Then <i>P<sub>x</sub>=ε<sub>0</sub>χ <sub>⊥</sub> E<sub>x</sub></i>, <i>P<sub>y</sub>=ε<sub>0</sub>χ <sub>⊥</sub> E<sub>y</sub></i>, and <i>P<sub>z</sub>=ε<sub>0</sub>χ <sub>∥</sub> E<sub>z</sub></i>. This is a diagonal susceptibility tensor in its principal basis.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Each field component is scaled differently. Unless the field lies exactly along a principal axis or the two susceptibilities are equal, <b><i>P</i></b> is not parallel to <b><i>E</i></b>. The angle follows from the ratio <i>P<sub>z</sub>/P<sub>x</sub>=(χ <sub>∥</sub> /χ <sub>⊥</sub> )(E<sub>z</sub>/E<sub>x</sub>)</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: A scalar is sufficient for an isotropic liquid or a crystal whose symmetry makes the linear second-rank response proportional to the identity. A uniaxial or lower-symmetry crystal generally needs a tensor, especially for oblique fields. Nonlinear response can remain anisotropic even when the linear tensor is scalar.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Fabricate capacitors with fields parallel and perpendicular to the known crystal axis, using guarded electrodes and identical geometry. Sweep frequency, test thickness scaling, record loss, and reverse contacts to identify interfacial polarization. Independent orientation and structural characterization protect against a miscut specimen.</li></ul><p><b>Acceptable alternatives.</b> Matrix notation for the diagonal tensor earns full credit. An optical birefringence measurement may supplement capacitance if the frequency dependence is explicitly acknowledged. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Assuming <b><i>P</i></b> must always be parallel to <b><i>E</i></b>, rotating tensor components as scalars, or attributing contact effects to intrinsic anisotropy. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-16": {
  "page": 50,
  "why": "<p><b>(a)</b> The huge slow response may involve electrodes, mobile defects, domain walls, or orientation. A radio plateau can retain intrinsic ionic and electronic contributions. An infrared band is consistent with a polar lattice vibration, while the optical value mainly reflects electronic distortion. Exact assignments require loss and temperature data.</p><p><b>(b)</b> The real component measures the in-phase response associated with reversible energy storage and dispersion. The imaginary component measures phase-lagged response and dissipative loss. A relaxation often produces a step in the real part and a peak in loss, which locates its characteristic time.</p><p><b>(c)</b> Change specimen thickness and electrode material, use blocking versus conducting contacts, and compare guarded geometries. A bulk intrinsic capacitance scales inversely with thickness in the expected way, whereas electrode layers can generate anomalous thickness or contact dependence. Direct-current leakage should be measured separately.</p><p><b>(d)</b> Evidence includes a temperature-dependent reduction of a specific infrared or terahertz mode frequency, increased dielectric strength connected to that mode, a structural displacement in diffraction, and consistent behavior across thickness and contacts. Agreement between spectroscopy and static susceptibility is much stronger than either alone.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The huge slow response may involve electrodes, mobile defects, domain walls, or orientation. A radio plateau can retain intrinsic ionic and electronic contributions. An infrared band is consistent with a polar lattice vibration, while the optical value mainly reflects electronic distortion. Exact assignments require loss and temperature data.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The real component measures the in-phase response associated with reversible energy storage and dispersion. The imaginary component measures phase-lagged response and dissipative loss. A relaxation often produces a step in the real part and a peak in loss, which locates its characteristic time.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Change specimen thickness and electrode material, use blocking versus conducting contacts, and compare guarded geometries. A bulk intrinsic capacitance scales inversely with thickness in the expected way, whereas electrode layers can generate anomalous thickness or contact dependence. Direct-current leakage should be measured separately.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Evidence includes a temperature-dependent reduction of a specific infrared or terahertz mode frequency, increased dielectric strength connected to that mode, a structural displacement in diffraction, and consistent behavior across thickness and contacts. Agreement between spectroscopy and static susceptibility is much stronger than either alone.</li></ul><p><b>Acceptable alternatives.</b> Equivalent impedance-spectroscopy language is acceptable. A first-principles lattice-dynamics comparison may replace part of the spectroscopic argument if linked to measurements. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Assigning every low-frequency enhancement to intrinsic polarization, ignoring the imaginary component, or inferring a soft mode from capacitance alone. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-17": {
  "page": 52,
  "why": "<p><b>(a)</b> At <i>E=0</i>, stationarity gives <i>P[a(T-T<sub>c</sub>)+bP<sup>2</sup>]=0</i>. Above <i>T<sub>c</sub></i>, the quadratic coefficient is positive and <i>P=0</i> is the only stable minimum. Below <i>T<sub>c</sub></i>, <i>P=0</i> has negative curvature and becomes unstable, while two nonzero minima appear.</p><p><b>(b)</b> For a nonzero stationary point, <i>bP<sup>2</sup>=a(T<sub>c</sub>-T)</i>, so <i>P<sub>s</sub>=√(a(T<sub>c</sub>-T)/b)</i> and the two stable values are <i>± P<sub>s</sub></i>. The square-root onset is a mean-field prediction, not a universal exact critical exponent.</p><p><b>(c)</b> Above <i>T<sub>c</sub></i> and at weak field, neglect <i>bP<sup>3</sup></i> in <i>E=a(T-T<sub>c</sub>)P+bP<sup>3</sup></i>. Then <i>P/E=1/[a(T-T<sub>c</sub>)]</i>, so the susceptibility grows on cooling toward the transition. Real response remains finite because of fluctuations, finite frequency, defects, and other terms.</p><p><b>(d)</b> The model ignores vector polarization, multiple structural phases, strain coupling, spatial gradients and domain walls, fluctuations, defects, long-range boundary fields, and rate-dependent switching. Barium titanate requires several components and has more than one temperature-driven phase change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: At <i>E=0</i>, stationarity gives <i>P[a(T-T<sub>c</sub>)+bP<sup>2</sup>]=0</i>. Above <i>T<sub>c</sub></i>, the quadratic coefficient is positive and <i>P=0</i> is the only stable minimum. Below <i>T<sub>c</sub></i>, <i>P=0</i> has negative curvature and becomes unstable, while two nonzero minima appear.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: For a nonzero stationary point, <i>bP<sup>2</sup>=a(T<sub>c</sub>-T)</i>, so <i>P<sub>s</sub>=√(a(T<sub>c</sub>-T)/b)</i> and the two stable values are <i>± P<sub>s</sub></i>. The square-root onset is a mean-field prediction, not a universal exact critical exponent.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Above <i>T<sub>c</sub></i> and at weak field, neglect <i>bP<sup>3</sup></i> in <i>E=a(T-T<sub>c</sub>)P+bP<sup>3</sup></i>. Then <i>P/E=1/[a(T-T<sub>c</sub>)]</i>, so the susceptibility grows on cooling toward the transition. Real response remains finite because of fluctuations, finite frequency, defects, and other terms.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The model ignores vector polarization, multiple structural phases, strain coupling, spatial gradients and domain walls, fluctuations, defects, long-range boundary fields, and rate-dependent switching. Barium titanate requires several components and has more than one temperature-driven phase change.</li></ul><p><b>Acceptable alternatives.</b> A graphical free-energy classification is acceptable if curvature and the two minima are correctly explained. Additional sixth-order terms may be included if their stability role is clear. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Calling <i>P=0</i> stable below the transition, missing the plus-minus pair, interpreting the ideal susceptibility divergence as an infinite measured value, or forgetting the field-coupling term. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-18": {
  "page": 53,
  "why": "<p><b>(a)</b> Spontaneous polarization is the zero-field equilibrium order within a domain. Remanent polarization is the specimen's net polarization remaining after a field history. The coercive field is the reverse field associated with switching through zero net polarization under a specified waveform and rate; it is not simply a thermodynamic constant.</p><p><b>(b)</b> Domains reduce depolarizing and elastic energy by arranging symmetry-related polarization directions. An applied field lowers the energy of favorably oriented domains, so their walls move and polarization can rotate. Pinning by defects makes the process history dependent and enables a remanent state.</p><p><b>(c)</b> The loop area <i>A<sub>L</sub>=∮ E dP</i> is energy dissipated per unit volume per cycle. The energy per cycle for the sample is <i>A<sub>L</sub>V</i>, and average dissipated power at cycling frequency <i>f</i> is <i>P<sub>loss</sub>=fA<sub>L</sub>V</i>. Units reduce to watts.</p><p><b>(d)</b> Higher rate can increase apparent coercive field because walls have finite mobility. Defects pin walls and broaden switching. Leakage adds conduction current that can inflate or tilt an integrated loop, while instrument phase lag can create false area. Pulse protocols and current decomposition help isolate switching charge.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Spontaneous polarization is the zero-field equilibrium order within a domain. Remanent polarization is the specimen's net polarization remaining after a field history. The coercive field is the reverse field associated with switching through zero net polarization under a specified waveform and rate; it is not simply a thermodynamic constant.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Domains reduce depolarizing and elastic energy by arranging symmetry-related polarization directions. An applied field lowers the energy of favorably oriented domains, so their walls move and polarization can rotate. Pinning by defects makes the process history dependent and enables a remanent state.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: The loop area <i>A<sub>L</sub>=∮ E dP</i> is energy dissipated per unit volume per cycle. The energy per cycle for the sample is <i>A<sub>L</sub>V</i>, and average dissipated power at cycling frequency <i>f</i> is <i>P<sub>loss</sub>=fA<sub>L</sub>V</i>. Units reduce to watts.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Higher rate can increase apparent coercive field because walls have finite mobility. Defects pin walls and broaden switching. Leakage adds conduction current that can inflate or tilt an integrated loop, while instrument phase lag can create false area. Pulse protocols and current decomposition help isolate switching charge.</li></ul><p><b>Acceptable alternatives.</b> Domain nucleation and growth language is acceptable instead of a simple wall-motion picture. Energy may be expressed per mass if density conversion is shown. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Equating remanence with the polarization of one ideal domain, treating coercive field as rate independent, forgetting specimen volume in energy, or interpreting leakage current as switched bound charge. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-19": {
  "page": 54,
  "why": "<p><b>(a)</b> Large apparent permittivity can arise from electrode polarization, mobile charge, Maxwell-Wagner interfaces, leakage, or a nonferroelectric soft dielectric. Ferroelectricity requires spontaneous polarization with electrically switchable equivalent states, so a single low-frequency capacitance value does not establish the defining property.</p><p><b>(b)</b> A polar phase has relative ionic displacements in the perovskite unit cell that remove inversion symmetry and generate a unit-cell dipole. Domains choose symmetry-related directions. The detailed direction and lattice symmetry depend on temperature because barium titanate passes through several structural phases.</p><p><b>(c)</b> Use compensated switching-current or pulse measurements, polarization-field loops over rate, thickness, and electrode controls, and domain imaging before and after reversal. Add diffraction or spectroscopy to verify a polar structure, measure leakage separately, and reproduce results across specimens. These independent observables close loopholes left by one electrical trace.</p><p><b>(d)</b> As a polar lattice mode softens, its restoring force decreases and its dielectric contribution rises. Near the structural transition the permittivity shows a strong anomaly, and diffraction shows symmetry change or ionic displacement. Below the transition, anharmonicity stabilizes finite order; domains and finite frequency prevent the ideal mean-field divergence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Large apparent permittivity can arise from electrode polarization, mobile charge, Maxwell-Wagner interfaces, leakage, or a nonferroelectric soft dielectric. Ferroelectricity requires spontaneous polarization with electrically switchable equivalent states, so a single low-frequency capacitance value does not establish the defining property.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: A polar phase has relative ionic displacements in the perovskite unit cell that remove inversion symmetry and generate a unit-cell dipole. Domains choose symmetry-related directions. The detailed direction and lattice symmetry depend on temperature because barium titanate passes through several structural phases.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Use compensated switching-current or pulse measurements, polarization-field loops over rate, thickness, and electrode controls, and domain imaging before and after reversal. Add diffraction or spectroscopy to verify a polar structure, measure leakage separately, and reproduce results across specimens. These independent observables close loopholes left by one electrical trace.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: As a polar lattice mode softens, its restoring force decreases and its dielectric contribution rises. Near the structural transition the permittivity shows a strong anomaly, and diffraction shows symmetry change or ionic displacement. Below the transition, anharmonicity stabilizes finite order; domains and finite frequency prevent the ideal mean-field divergence.</li></ul><p><b>Acceptable alternatives.</b> Piezoresponse imaging is acceptable if electrostatic imaging artifacts are addressed. Second-harmonic optical generation can support broken inversion symmetry but does not alone prove electrical switchability. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Treating chemical composition as proof of phase, equating any current loop with polarization, ignoring temperature-dependent crystal structure, or omitting electrode and leakage controls. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 },
 "FRQ-20": {
  "page": 55,
  "why": "<p><b>(a)</b> Begin with frequency: a high-frequency plateau suggests electronic response; infrared resonances suggest ionic modes; microwave relaxation plus strong temperature dependence suggests orientation; low-frequency nonlinearity and remanence suggest domains or interfaces. Next vary temperature, field amplitude, orientation, thickness, and contacts to split intrinsic from extrinsic effects.</p><p><b>(b)</b> Use <i>χ≈ Nα</i> for a dilute nonpolar gas, <i>Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i> for weak orientation at fixed density, Clausius-Mossotti for an appropriate isotropic nonpolar dense phase, tensor relations for crystals, and a nonlinear free energy plus hysteresis analysis for a candidate ferroelectric.</p><p><b>(c)</b> Infer <i>α</i> at several dilute densities and test a line through the vacuum limit. Then use measured dense-phase density in the local-field equation. If discrepancies depend strongly on temperature, orientation, association, or frequency, molecular structure or correlations are changing rather than a simple density-only Lorentz correction.</p><p><b>(d)</b> Report a mechanism only when one parameter set explains magnitude, sign, scaling, characteristic frequency, controlled-variable dependence, and limiting behavior, and when a plausible competing mechanism fails at least one independent test. Include uncertainty, sample history, field convention, and the range over which linearity was verified.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Begin with frequency: a high-frequency plateau suggests electronic response; infrared resonances suggest ionic modes; microwave relaxation plus strong temperature dependence suggests orientation; low-frequency nonlinearity and remanence suggest domains or interfaces. Next vary temperature, field amplitude, orientation, thickness, and contacts to split intrinsic from extrinsic effects.</li><li><b>Part (b), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Use <i>χ≈ Nα</i> for a dilute nonpolar gas, <i>Np<sub>0</sub><sup>2</sup>/(3ε<sub>0</sub>k<sub>B</sub>T)</i> for weak orientation at fixed density, Clausius-Mossotti for an appropriate isotropic nonpolar dense phase, tensor relations for crystals, and a nonlinear free energy plus hysteresis analysis for a candidate ferroelectric.</li><li><b>Part (c), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Infer <i>α</i> at several dilute densities and test a line through the vacuum limit. Then use measured dense-phase density in the local-field equation. If discrepancies depend strongly on temperature, orientation, association, or frequency, molecular structure or correlations are changing rather than a simple density-only Lorentz correction.</li><li><b>Part (d), 3 points:</b> Award 1 point for choosing the governing definition, law, or approximation; 1 point for a correct derivation, comparison, or experimental inference; and 1 point for the conclusion with units, direction, controlled variables, or validity range. The expected substance is: Report a mechanism only when one parameter set explains magnitude, sign, scaling, characteristic frequency, controlled-variable dependence, and limiting behavior, and when a plausible competing mechanism fails at least one independent test. Include uncertainty, sample history, field convention, and the range over which linearity was verified.</li></ul><p><b>Acceptable alternatives.</b> A tabular workflow earns full credit if every mechanism has both a positive signature and a falsification test. Modern impedance or spectroscopic methods may replace capacitance as long as the measured observable is mapped to polarization. Algebraically equivalent exact expressions, consistent sign conventions, and well-justified modern notation should not lose credit.</p><p><b>Common errors.</b> Assigning a mechanism from one number, mixing local and macroscopic fields, ignoring density during a temperature scan, or treating an approximate constitutive law as valid outside its tested regime. A formula without a named field convention, boundary, control variable, or approximation earns only partial reasoning credit even if its final symbols resemble the expected result.</p>"
 }
});
