Feynman.add('2-11', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>Add molecular dipole moments as vectors before dividing by the sample volume. Choose a region containing many molecules but small enough to resolve variations across the material.</p><span class=\"fl-display\">\\mathbf P=\\frac{1}{\\Delta V}\\sum_{i\\in\\Delta V}\\mathbf p_i.</span><p>The units reduce from <span class=\"fl-inline\">\\mathrm{C\\,m}/\\mathrm{m^3}</span> to <span class=\"fl-inline\">\\mathrm{C/m^2}</span>.</p>",
  "other": {
   "B": "<p>Separate equal and opposite charges slightly in a neutral cell. Its net free charge can remain zero while its dipole moment per volume grows.</p>",
   "C": "<p>Stored energy per volume is a scalar in <span class=\"fl-inline\">\\mathrm{J/m^3}</span>. Polarization has the direction of the vector sum of moments and units <span class=\"fl-inline\">\\mathrm{C/m^2}</span>.</p>",
   "D": "<p>Force per charge gives the electric field. An electric field can be present in empty space where there are no molecular dipoles to contribute to <span class=\"fl-inline\">\\mathbf P</span>.</p>"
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
   "B": "<p>The moment of each molecule is unchanged at a given field. The number contributing per unit volume has doubled.</p>",
   "C": "<p>The expression <span class=\"fl-inline\">N\\alpha</span> contains one factor of density. A second factor would require the molecular polarizability itself to double, contrary to the assumptions.</p>",
   "D": "<p>This is the scaling of volume per molecule. Susceptibility counts molecules per volume, which changes in the opposite direction.</p>"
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
   "A": "<p>Moving a wall requires collective rearrangement of domains. A field can alternate much too rapidly for that displacement while the electron clouds still respond.</p>",
   "B": "<p>Defect motion requires migration between sites. The redistribution can stop following a rapid field long before the bound electrons cease responding.</p>",
   "C": "<p>Whole-molecule rotation involves much greater inertia than electronic distortion. Above the rotational relaxation range the average orientation lags and its contribution falls.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 11,
  "why": "<p>The applied force stays fixed. Tripling <span class=\"fl-inline\">\\omega_0</span> multiplies the spring constant <span class=\"fl-inline\">m\\omega_0^2</span> by nine. The displacement and induced moment therefore fall in the same ratio.</p><span class=\"fl-display\">\\frac{p'}p=\\frac{m\\omega_0^2}{m(3\\omega_0)^2}=\\frac19.</span>",
  "other": {
   "A": "<p>Tripling <span class=\"fl-inline\">\\omega_0</span> multiplies the restoring constant <span class=\"fl-inline\">m\\omega_0^2</span> by nine. At a fixed electric force the displacement decreases as that constant rises.</p>",
   "C": "<p>A larger binding frequency means a stiffer restoring force. The induced moment measures the separation of the two charge centers, which becomes smaller at the given field.</p>",
   "D": "<p>The stiffness depends on the frequency squared, so tripling the frequency divides the static displacement by <span class=\"fl-inline\">3^2</span>.</p>"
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
   "A": "<p>This would occur at fixed ideal-gas pressure, where expansion also reduces the number density by four. Here the number of dipoles per volume stays fixed.</p>",
   "C": "<p>A permanent molecular moment keeps its magnitude as <span class=\"fl-inline\">T</span> changes. Its mean projection onto the field falls because the distribution of orientations becomes less biased.</p>",
   "D": "<p>A larger thermal energy decreases the ratio <span class=\"fl-inline\">p_0E/(k_BT)</span>. The dipoles align less efficiently, reducing the susceptibility.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 14,
  "why": "<p>Write the gas pressure as <span class=\"fl-inline\">p_{\\rm gas}</span>. The ideal-gas equation gives <span class=\"fl-inline\">N=p_{\\rm gas}/(k_BT)</span>. Substituting into the fixed-density expression gives</p><span class=\"fl-display\">\\chi_{\\rm or}=\\frac{p_{\\rm gas}p_0^2}{3\\epsilon_0(k_BT)^2}.</span><p>At constant pressure a hotter gas has fewer dipoles per unit volume and a weaker bias per dipole.</p>",
  "other": {
   "B": "<p>As the gas heats at fixed pressure, the average alignment and the number of dipoles in each unit volume both decrease.</p>",
   "C": "<p>This accounts for the orientational bias at fixed number density. The ideal-gas relation <span class=\"fl-inline\">N=p/(k_BT)</span> contributes a second inverse power at fixed pressure.</p>",
   "D": "<p>Doubling the temperature halves the density and halves the weak-field bias. Their product becomes one quarter of its original value.</p>"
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
  "why": "<p>Along the long faces the field is tangential. A narrow rectangular electrostatic loop straddling a face gives <span class=\"fl-inline\">E_{\\parallel,\\rm cav}=E_\\parallel</span>. The polarization charge at the distant ends makes a negligible contribution in the long-cavity limit.</p>",
  "other": {
   "A": "<p>The coefficient <span class=\"fl-inline\">1/3</span> comes from averaging the surface normals of a sphere. The long parallel walls here expose almost no bound surface charge.</p>",
   "B": "<p>The field is tangential along the long wall. Setting it to zero in the cavity while leaving it nonzero just outside would give nonzero electrostatic circulation around a small straddling loop.</p>",
   "D": "<p>This is the result for faces perpendicular to the field, where the normal displacement is continuous. The long faces in the question are parallel to the field.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 17,
  "why": "<p>In a thin planar vacuum gap, the normal component of <span class=\"fl-inline\">\\mathbf D</span> is continuous when there is no free surface charge. For the common field and polarization direction this gives</p><span class=\"fl-display\">\\epsilon_0 E_{\\rm cav}=\\epsilon_0 E+P.</span><p>Dividing through by <span class=\"fl-inline\">\\epsilon_0</span> gives the positive correction <span class=\"fl-inline\">P/\\epsilon_0</span> away from the edges.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">1/3</span> measures the correction for a spherical cut. The total gap field also includes the original macroscopic field, which this choice omits.</p>",
   "C": "<p>The vacuum side has <span class=\"fl-inline\">\\epsilon_0 E_{\\rm gap}=D_{\\rm bulk}</span>. With <span class=\"fl-inline\">P</span> in the field direction, <span class=\"fl-inline\">D_{\\rm bulk}=\\epsilon_0 E+P</span>, so the correction increases the field.</p>",
   "D": "<p>That equality follows from tangential electric continuity in a parallel slot. Here the normal polarization exposes bound charge on the broad faces.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 18,
  "why": "<p>A uniformly polarized sphere contributes a field <span class=\"fl-inline\">-\\mathbf P/(3\\epsilon_0)</span> inside itself. In the Lorentz construction the polarization outside the sphere stays fixed, so remove the sphere's contribution from the macroscopic field.</p><span class=\"fl-display\">\\mathbf E_{\\rm cav}=\\mathbf E-\\mathbf E_{\\rm sphere}</span><span class=\"fl-display\">=\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0}.</span><p>The sign changes because the polarized material inside the sphere has been removed.</p>",
  "other": {
   "A": "<p>That coefficient describes an extreme flat cavity, not a sphere.</p>",
   "B": "<p>The original macroscopic field must remain in the superposition.</p>",
   "D": "<p>This adds the removed plug contribution with the wrong sign.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 18,
  "why": "<p>At a cavity wall the bound surface charge is <span class=\"fl-inline\">\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}</span>, with the normal pointing out of the dielectric into the void. A wall parallel to <span class=\"fl-inline\">\\mathbf P</span> carries no charge. One perpendicular to it carries a density of magnitude <span class=\"fl-inline\">P</span>. Changing the shape rearranges the sources of the field.</p>",
  "other": {
   "B": "<p>For uniform <span class=\"fl-inline\">\\mathbf P</span>, opposite normal projections cancel in the surface integral. Zero net charge can still produce a field inside.</p>",
   "C": "<p>The coefficient <span class=\"fl-inline\">\\epsilon_0</span> in Coulomb's law is the same for every shape. Geometry changes which wall charges contribute and at what distance.</p>",
   "D": "<p>Rotate a thin slot relative to the polarization. Its area is unchanged, yet the broad faces can go from uncharged to maximally charged.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 19,
  "why": "<p>For a uniformly polarized ellipsoid the depolarizing field along principal axis <span class=\"fl-inline\">i</span> is <span class=\"fl-inline\">-g_iP_i/\\epsilon_0</span>. The trace of the depolarization tensor is fixed by Poisson's equation.</p><span class=\"fl-display\">g_1+g_2+g_3=1.</span><p>A sphere shares this sum equally. A very flat disk puts nearly the entire sum in the direction normal to its faces. Removing the ellipsoid reverses the field contribution.</p>",
  "other": {
   "A": "<p>Stretch a sphere into a thin disk while preserving volume. The normal factor approaches one while the two in-plane factors approach zero. The axis ratios matter.</p>",
   "B": "<p>A sphere is an ellipsoid whose three factors each equal <span class=\"fl-inline\">1/3</span>. Its sum already rules out a zero trace.</p>",
   "D": "<p>Equality follows from spherical symmetry. A long needle has a much smaller longitudinal factor than either transverse factor.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 20,
  "why": "<p>The Lorentz sphere separates the distant continuum from discrete neighbors near one molecule. The distant contribution is <span class=\"fl-inline\">\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>. Using this as the whole local field requires the additional neighbor contribution to vanish on average by symmetry. Nearby interfaces or anisotropic arrangements can spoil that cancellation.</p>",
  "other": {
   "A": "<p>It is primarily an averaging construction for molecular response.</p>",
   "B": "<p>Discrete crystal neighbors can give non-spherical local contributions.</p>",
   "C": "<p>The derivation is ordinarily used in the linear finite-polarization regime.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 20,
  "why": "<p>The three ideal constructions give a common expression along the polarization axis,</p><span class=\"fl-display\">E_{\\rm cav}=E+gP/\\epsilon_0,\\qquad g=0,\\ \\tfrac13,\\ 1.</span><p>All three factors are finite. As <span class=\"fl-inline\">P</span> vanishes the correction disappears for every shape, leaving whatever macroscopic field is present.</p>",
  "other": {
   "A": "<p>The wall charge density tends to zero with <span class=\"fl-inline\">P</span>. No term grows as an inverse power of <span class=\"fl-inline\">P</span> in any of the three constructions.</p>",
   "B": "<p>Removing the polarization removes the correction due to the wall. The given external sources can still sustain the nonzero macroscopic field.</p>",
   "D": "<p>The two other corrections are proportional to <span class=\"fl-inline\">P/(3\\epsilon_0)</span> and <span class=\"fl-inline\">P/\\epsilon_0</span>. Both disappear as the material response vanishes.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 21,
  "why": "<p>Insert the spherical local field into the relation between polarization and induced moment. For parallel fields,</p><span class=\"fl-display\">P=N\\epsilon_0\\alpha\\left(E+\\frac{P}{3\\epsilon_0}\\right).</span><p>Use <span class=\"fl-inline\">P=\\epsilon_0(\\kappa-1)E</span> and divide by <span class=\"fl-inline\">\\epsilon_0 E</span>. The bracket contributes a factor <span class=\"fl-inline\">1+(\\kappa-1)/3=(\\kappa+2)/3</span>. Rearrangement gives</p><span class=\"fl-display\">\\frac{\\kappa-1}{\\kappa+2}=\\frac{N\\alpha}{3}.</span>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">\\kappa</span> near one, this would give <span class=\"fl-inline\">\\kappa-1\\simeq3N\\alpha</span>. A dilute gas of independent induced moments instead has <span class=\"fl-inline\">\\kappa-1\\simeq N\\alpha</span>.</p>",
   "B": "<p>As the gas is diluted, this expression makes the susceptibility diverge. Removing the polarizable molecules should make the permittivity approach the vacuum value.</p>",
   "C": "<p>For <span class=\"fl-inline\">1&lt;\\kappa&lt;2</span> the proposed ratio is negative. A dilute gas with positive molecular polarizability has <span class=\"fl-inline\">N\\alpha/3&gt;0</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>The existing polarization adds <span class=\"fl-inline\">P/(3\\epsilon_0)</span> to the field at a molecule. That field induces additional polarization <span class=\"fl-inline\">N\\alpha P/3</span>. Moving this term to the left gives</p><span class=\"fl-display\">(1-N\\alpha/3)P=N\\epsilon_0\\alpha E.</span><p>For <span class=\"fl-inline\">0&lt;N\\alpha&lt;3</span> the feedback enhances the response above the independent-molecule value.</p>",
  "other": {
   "A": "<p>A minus correction would give <span class=\"fl-inline\">1+N\\alpha/3</span> in the denominator. Removing the field of the oppositely directed polarized plug gives a plus correction to the local field.</p>",
   "C": "<p>The individual polarizability enters the numerator as <span class=\"fl-inline\">N\\alpha</span>. The denominator arises even when the molecule retains exactly its original <span class=\"fl-inline\">\\alpha</span>.</p>",
   "D": "<p>The model holds the number density fixed while solving for <span class=\"fl-inline\">P</span>. A field-induced density change would need an additional mechanical equation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>Let <span class=\"fl-inline\">y=N\\alpha</span>. The first correction comes from expanding <span class=\"fl-inline\">1/(1-y/3)</span> around <span class=\"fl-inline\">y=0</span>.</p><span class=\"fl-display\">\\kappa-1=\\frac{y}{1-y/3}=y+\\frac{y^2}{3}+O(y^3).</span><p>The linear term gives the dilute limit. The field due to the other induced dipoles contributes only at the next order.</p>",
  "other": {
   "A": "<p>This diverges rather than vanishes in the vacuum limit.</p>",
   "B": "<p>The leading contribution is first order in density.</p>",
   "D": "<p>A dilute ordinary dielectric approaches vacuum, <i>κ=1</i>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 23,
  "why": "<p>The symmetric relation gives the requested ratio directly. The spherical local-field coefficient contributes the factor of three.</p><span class=\"fl-display\">\\frac{\\kappa-1}{\\kappa+2}=\\frac{0.30}{3}=0.10.</span><p>As a check, solving for <span class=\"fl-inline\">\\kappa</span> gives <span class=\"fl-inline\">4/3</span>, so the ratio is <span class=\"fl-inline\">(1/3)/(10/3)</span>.</p>",
  "other": {
   "A": "<p>This is the susceptibility <span class=\"fl-inline\">0.30/(1-0.10)</span> for this material. The question asks for its ratio to <span class=\"fl-inline\">\\kappa+2</span>.</p>",
   "C": "<p>This is the denominator <span class=\"fl-inline\">1-N\\alpha/3</span> in the susceptibility formula. The requested symmetric fraction equals the correction factor subtracted there.</p>",
   "D": "<p>The product <span class=\"fl-inline\">N\\alpha</span> gives the leading dilute susceptibility. For the transformed ratio the spherical factor <span class=\"fl-inline\">1/3</span> remains.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 23,
  "why": "<p>In a dense polar liquid a molecule's orientation can strongly bias its neighbors. Their fields need not cancel in a spherical average. A calculation using only the density and isolated molecular polarizability then misses the correlated response.</p>",
  "other": {
   "A": "<p>Their permanent dipoles arise precisely from separated bound charge.</p>",
   "C": "<p>It was designed as a dense-medium correction, though with restrictive assumptions.</p>",
   "D": "<p>Vacuum permittivity remains a positive universal constant.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 24,
  "why": "<p>At fixed nonzero field the formula <span class=\"fl-inline\">\\chi_e=N\\alpha/(1-N\\alpha/3)</span> predicts rapid growth as <span class=\"fl-inline\">N\\alpha</span> approaches three from below. The assumption of a small linear response can fail. Nonlinear restoring forces or collective ordering can change the state before a literal divergence is reached.</p>",
  "other": {
   "A": "<p>The predicted response grows rather than disappears.</p>",
   "B": "<p>Real materials undergo transitions, saturate, or violate the assumptions first.</p>",
   "D": "<p>A large dielectric instability is not equivalent to free-charge conduction.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 24,
  "why": "<p>The gas measurement gives <span class=\"fl-inline\">\\alpha\\simeq(\\kappa_{\\rm gas}-1)/N_{\\rm gas}</span>. Assuming each molecule retains this polarizability in the liquid, set <span class=\"fl-inline\">x=N_{\\rm liq}\\alpha/3</span>. The predicted relative permittivity is then</p><span class=\"fl-display\">\\kappa_{\\rm liq}=\\frac{1+2x}{1-x}.</span><p>The liquid number density sets the size of the local-field correction.</p>",
  "other": {
   "B": "<p>Volume alone does not determine molecular number density.</p>",
   "C": "<p>The electrostatic relation needs number density, polarizability, and <i>ε<sub>0</sub></i> through the convention.</p>",
   "D": "<p>Color does not determine the required density product.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 25,
  "why": "<p>Oppositely charged ions feel forces in opposite directions. A relative shift <span class=\"fl-inline\">u</span> of their sublattices gives each cell a dipole change <span class=\"fl-inline\">q^*u</span>, where <span class=\"fl-inline\">q^*</span> is the effective charge. The crystal remains neutral and the ions remain bound to the lattice.</p>",
  "other": {
   "B": "<p>Reorienting an existing molecular dipole changes its projection on the field. Ionic polarization instead changes the relative positions of charged sublattices inside a solid.</p>",
   "C": "<p>A steady flow through a wire transports charge over macroscopic distances. The ionic spring model reaches a finite displacement and stops moving under a static field.</p>",
   "D": "<p>Electronic polarization can occur with the nuclei held fixed. The ionic contribution requires relative motion of the ionic centers.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 26,
  "why": "<p>In a linear anisotropic crystal the response has components <span class=\"fl-inline\">D_i=\\sum_j\\epsilon_{ij}E_j</span>. For example, apply equal field components along two principal axes. If <span class=\"fl-inline\">\\epsilon_x\\ne\\epsilon_y</span>, then <span class=\"fl-inline\">D_x/D_y=\\epsilon_x/\\epsilon_y\\ne1</span>. The displacement and applied field point in different directions, which a single scalar cannot describe.</p>",
  "other": {
   "A": "<p>Independent field components can be applied along several axes at once. A tensor predicts the resulting polarization for such a combination.</p>",
   "C": "<p>With unequal principal susceptibilities, equal electric components can give unequal polarization components. The directions then differ.</p>",
   "D": "<p>Cubic symmetry can force the principal values to coincide. Even a uniaxial crystal needs only two distinct values.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>For effective charge <span class=\"fl-inline\">q^*</span>, balance the forces to get <span class=\"fl-inline\">Ku=q^*E_{\\rm loc}</span>. The polarization is the number of responding units per volume times their induced moment.</p><span class=\"fl-display\">P_{\\rm ion}=Nq^*u=\\frac{N(q^*)^2}{K}E_{\\rm loc}.</span><p>With the local-to-applied field ratio fixed, doubling <span class=\"fl-inline\">K</span> halves the displacement and the ionic susceptibility.</p>",
  "other": {
   "A": "<p>The applied electric force on each pair stays the same, but the displacement <span class=\"fl-inline\">u=q^*E_{\\rm loc}/K</span> falls. Each pair contributes a smaller induced moment.</p>",
   "B": "<p>A stiffer bond gives less displacement at the same force. Doubling the response would require halving the stiffness in this model.</p>",
   "D": "<p>The effective charge is squared because it determines both the driving force and the dipole. The stiffness appears only once, in the denominator.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 27,
  "why": "<p>Far above an ionic resonance the inertial term dominates the lattice response. In a lossless model, the displacement amplitude scales as <span class=\"fl-inline\">1/|K-M\\omega^2|</span> for mode mass <span class=\"fl-inline\">M</span>. At optical frequencies below electronic resonances the electronic cloud can still respond, while the ionic contribution is small.</p>",
  "other": {
   "A": "<p><i>ε<sub>0</sub></i> is not a material response function.</p>",
   "B": "<p>Ordinary dispersion does not require ionization.</p>",
   "C": "<p>Light has an oscillating electric field.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 27,
  "why": "<p>The bulk capacitance of a uniform slab scales as <span class=\"fl-inline\">C=\\epsilon A/d</span>. At fixed frequency, converting measurements to <span class=\"fl-inline\">Cd/A</span> should give the same intrinsic permittivity for different thicknesses <span class=\"fl-inline\">d</span> and contacts. A strong contact dependence or low-frequency loss feature suggests an interfacial contribution worth investigating.</p>",
  "other": {
   "A": "<p>A single number cannot diagnose the mechanism.</p>",
   "B": "<p>Interfaces can mimic enormous low-frequency permittivity.</p>",
   "C": "<p>Loss often exposes conduction or relaxation artifacts.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 28,
  "why": "<p>If the effective stiffness <span class=\"fl-inline\">K</span> decreases for a mode of fixed mass <span class=\"fl-inline\">M</span>, its natural frequency falls.</p><span class=\"fl-display\">\\omega_0^2=K/M,\\qquad u_{\\rm static}=q^*E_{\\rm loc}/K.</span><p>A field can then produce a large displacement. When this mode carries a dipole, its softening can signal an approaching polar structural transition.</p>",
  "other": {
   "A": "<p>The relevant mode decreases rather than increases in frequency.</p>",
   "B": "<p>Soft refers to small stiffness, not absence of matter.</p>",
   "C": "<p>The softness belongs to a collective lattice coordinate.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 29,
  "why": "<p>A single ferroelectric domain has spontaneous polarization at zero applied field. A suitable electric field can switch it to another stable orientation. A large induced moment that vanishes as soon as the field is removed would establish only a strong response.</p>",
  "other": {
   "A": "<p>The name is an analogy; iron is not required.</p>",
   "B": "<p>Ferroelectricity concerns bound polarization, not superconducting transport.</p>",
   "D": "<p>Ferroelectrics typically show a strong, nonlinear dielectric response.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 29,
  "why": "<p>Suppose two domain orientations carry <span class=\"fl-inline\">+P_s</span> and <span class=\"fl-inline\">-P_s</span>. If a fraction <span class=\"fl-inline\">f</span> of the volume points in the positive direction, the specimen average is</p><span class=\"fl-display\">\\bar P=fP_s-(1-f)P_s=(2f-1)P_s.</span><p>Equal fractions give zero, even though each region is locally polarized.</p>",
  "other": {
   "A": "<p>Domain arrangement, not vacuum field, explains the small average.</p>",
   "C": "<p>It persists in a domain at zero applied field.</p>",
   "D": "<p>Below the transition each domain can be polar.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 30,
  "why": "<p>At zero field, differentiating the quartic free-energy density gives</p><span class=\"fl-display\">f'(P)=P[a(T-T_c)+bP^2].</span><p>Below <span class=\"fl-inline\">T_c</span> the curvature at zero is negative. The nonzero stationary points satisfy</p><span class=\"fl-display\">P_\\pm=\\pm\\sqrt{\\frac{a(T_c-T)}{b}}.</span><p>Their curvature <span class=\"fl-inline\">2a(T_c-T)</span> is positive, so both are stable minima. The positive quartic term bounds the energy from below.</p>",
  "other": {
   "A": "<p>The low-temperature phase breaks the inversion-related symmetry.</p>",
   "B": "<p>The zero-polarization state becomes unstable in the ideal model.</p>",
   "C": "<p>The positive quartic term stabilizes it.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>The incremental electrical work per unit volume is <span class=\"fl-inline\">E\\,dD</span>. Over a full cycle the vacuum term integrates to zero because <span class=\"fl-inline\">\\epsilon_0 E\\,dE</span> is an exact differential. The remaining area gives the cycle loss for a closed material response.</p><span class=\"fl-display\">w_{\\rm loss}=\\left|\\oint E\\,dP\\right|.</span><p>Multiplying <span class=\"fl-inline\">\\mathrm{V/m}</span> by <span class=\"fl-inline\">\\mathrm{C/m^2}</span> gives <span class=\"fl-inline\">\\mathrm{J/m^3}</span>.</p>",
  "other": {
   "B": "<p>Number density is unrelated to the plotted loop area.</p>",
   "C": "<p>The enclosed area measures irreversible cycle loss.</p>",
   "D": "<p>Loop area has energy-density units, not polarization-squared units.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 31,
  "why": "<p>A linear coupling between stress and polarization is allowed in a polar ferroelectric domain. Piezoelectricity alone does not require two stable, electrically switchable polarization states. In an unpoled collection of domains the macroscopic coupling can also cancel.</p>",
  "other": {
   "B": "<p>Polarization and strain commonly couple in ferroelectrics.</p>",
   "C": "<p>One concerns switching of order; the other concerns linear electromechanical coupling.</p>",
   "D": "<p>Some piezoelectrics have no switchable equivalent polarization states.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 32,
  "why": "<p>An electrical loop is often reconstructed by integrating current. Leakage and trapped charge also transfer charge, and an ordinary lossy response can lag the field. Compare reversing and nonreversing pulses and look for persistent domain reversal after removing the drive.</p>",
  "other": {
   "A": "<p>Integrating the electrode current can measure changes of polarization once the vacuum and leakage contributions are accounted for. Those corrections are precisely why an isolated loop needs interpretation.</p>",
   "C": "<p>Different regions can switch at different fields. A distribution of switching thresholds can round the sides of a genuine ferroelectric loop.</p>",
   "D": "<p>Irreversible switching dissipates energy. A finite loop area can measure that loss, but other electrical processes can dissipate energy as well.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 32,
  "why": "<p>In the paraelectric phase the equilibrium equation is <span class=\"fl-inline\">E=a(T-T_c)P+bP^3</span>. Differentiate at <span class=\"fl-inline\">P=0</span> for <span class=\"fl-inline\">T&gt;T_c</span> to obtain the small-signal result</p><span class=\"fl-display\">\\chi_e=\\frac{1}{\\epsilon_0}\\frac{\\partial P}{\\partial E}</span><span class=\"fl-display\">=\\frac{1}{\\epsilon_0 a(T-T_c)}.</span><p>The divergence describes the ideal zero-field limit. At fixed nonzero field the cubic term matters sufficiently close to the transition.</p>",
  "other": {
   "B": "<p>This temperature dependence can occur for dilute orientational polarization at fixed gas pressure. The crystal model instead has a stiffness that vanishes at a finite temperature.</p>",
   "C": "<p>This is the variation of the restoring curvature <span class=\"fl-inline\">dE/dP</span> at zero polarization. The susceptibility measures the inverse slope divided by <span class=\"fl-inline\">\\epsilon_0</span>.</p>",
   "D": "<p>The spontaneous polarization vanishes in this phase. A weak field can still displace the equilibrium and produce a nonzero derivative <span class=\"fl-inline\">dP/dE</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 33,
  "why": "<p>A polar distortion establishes that local dipoles are possible in the measured phase. A dielectric anomaly tracks the transition. Matching domain reversal to switched electrical charge after controlling leakage directly tests whether the spontaneous polarization can be reversed.</p>",
  "other": {
   "A": "<p>Interfaces and leakage can produce large apparent capacitance.</p>",
   "C": "<p>Composition does not specify phase, domain state, or switchability.</p>",
   "D": "<p>Magnetic order is not the defining evidence for electric polarization switching.</p>"
  }
 },
 "FRQ-01": {
  "page": 34,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf r_i</span> measured from the chosen origin, translate that origin by <span class=\"fl-inline\">\\mathbf a</span>. The molecular dipole changes according to</p><span class=\"fl-display\">\\mathbf p=\\sum_i q_i\\mathbf r_i,\\qquad</span><span class=\"fl-display\">\\mathbf p'=\\mathbf p-\\mathbf a\\sum_i q_i=\\mathbf p.</span><p>The last equality uses neutrality. For two charges <span class=\"fl-inline\">\\pm q</span> this gives <span class=\"fl-inline\">q\\mathbf d</span>, with <span class=\"fl-inline\">\\mathbf d</span> pointing from negative to positive.</p><p><b>(b)</b> Polarization is the vector dipole moment per unit volume. Add Cartesian components before dividing.</p><span class=\"fl-display\">\\mathbf P=\\frac{\\sum_j\\mathbf p_j}{V}=\\frac{\\mathbf p_{\\rm sum}}{V}.</span><p>The unit <span class=\"fl-inline\">\\mathrm{C\\,m}/\\mathrm{m^3}=\\mathrm{C/m^2}</span> also occurs for surface charge density, which has a different definition.</p><p><b>(c)</b> The linear material response and the displacement field obey</p><span class=\"fl-display\">\\mathbf P=\\epsilon_0\\chi_e\\mathbf E,</span><span class=\"fl-display\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=\\epsilon_0\\kappa\\mathbf E.</span><p>Equating coefficients gives <span class=\"fl-inline\">\\kappa=1+\\chi_e</span> and <span class=\"fl-inline\">\\mathbf P=\\epsilon_0(\\kappa-1)\\mathbf E</span>. Here <span class=\"fl-inline\">\\mathbf E</span> is the macroscopic field. The material relation complements Maxwell's equations.</p><p><b>(d)</b> An anisotropic crystal can have different slopes along different axes. Rotate the sample while holding field amplitude, frequency and temperature fixed. Saturation can make the slope depend on amplitude, and ferroelectric switching can introduce history dependence. Sweep the field up and down on the same axis to test for those effects.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the signed vector moment. Calculate the effect of an origin shift. Use zero total charge to show invariance.</li><li><b>Part (b), 3 points.</b> Use a vector sum. Divide by the representative volume. State the SI unit.</li><li><b>Part (c), 3 points.</b> Use the macroscopic field. Relate susceptibility to polarization. Connect relative permittivity to susceptibility.</li><li><b>Part (d), 3 points.</b> Identify a physical failure and a control. Identify a distinct failure and control. Explain the observable change for each.</li></ul><h4>Alternative approach</h4><p>A continuous charge-density integral for the dipole earns full credit if neutrality and the origin argument are explicit. Tensor notation is welcome in part (c) if it reduces to the stated scalar law under isotropy.</p><h4>Common errors</h4><p>Adding magnitudes discards cancellation between opposite moments. A charge per volume has units of <span class=\"fl-inline\">\\mathrm{C/m^3}</span>. Report temperature, frequency and field history when comparing measured response coefficients.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> If a molecule has an inversion or another symmetry that maps its charge distribution onto itself while reversing a candidate dipole vector, that vector must be zero. An external field breaks the symmetry and can shift electronic charge relative to nuclei, creating an induced moment proportional to the local field in the weak regime.</p><p>For inversion symmetry the zero-field condition is <span class=\"fl-inline\">\\mathbf p_0=-\\mathbf p_0</span>. In a weak field the induced moment can instead satisfy <span class=\"fl-inline\">\\mathbf p_{\\rm ind}(-\\mathbf E)=-\\mathbf p_{\\rm ind}(\\mathbf E)</span>.</p><p><b>(b)</b> An isotropic ensemble is equally likely to contain a permanent dipole in either of two opposite directions. Consequently</p><span class=\"fl-display\">\\langle\\mathbf p\\rangle=0,\\qquad\\langle|\\mathbf p|^2\\rangle=p_0^2.</span><p>The macroscopic polarization <span class=\"fl-inline\">N\\langle\\mathbf p\\rangle</span> vanishes despite the permanent molecular moments.</p><p><b>(c)</b> The nonpolar gas has mainly electronic response, roughly temperature independent at fixed density and active to high frequency. The polar gas adds an orientation term that falls approximately as <i>1/T</i> at fixed density and disappears when molecular rotation cannot follow the drive. Both can retain electronic response at optical frequencies.</p><p><b>(d)</b> Keep density fixed and fit the low-frequency data in the dilute weak-field regime to</p><span class=\"fl-display\">\\kappa-1\\simeq N\\alpha_{\\rm el}+\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p>On a plot against <span class=\"fl-inline\">1/T</span> the slope estimates the orientation contribution and the intercept estimates the electronic background. Scan frequency through the rotational relaxation range, then compare with an optical measurement away from resonances. The temperature-sensitive part should decline while an electronic background persists.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify an appropriate molecular symmetry. Deduce a vanishing permanent vector. Explain how an applied field allows an induced dipole.</li><li><b>Part (b), 3 points.</b> Retain the molecular magnitude. Establish cancellation by orientation. Infer the macroscopic average.</li><li><b>Part (c), 3 points.</b> Give the fixed-density electronic trend. Give the additional low-frequency polar trend. Compare the driving rates each mechanism can follow.</li><li><b>Part (d), 3 points.</b> Control number density and field amplitude. Interpret the slope and intercept. Check for loss of the rotational contribution with frequency.</li></ul><h4>Alternative approach</h4><p>A symmetry argument using cancellation of bond-dipole vectors is acceptable for part (a). Spectroscopic or beam-deflection evidence for a permanent moment can supplement the dielectric temperature sweep.</p><h4>Common errors</h4><p>A fixed pressure temperature scan also changes density. A vanishing moment averaged over the gas does not establish that a single molecule lacks a permanent dipole.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">x</span> as the displacement of the positive center relative to the negative cloud along the field axis. With charge magnitude <span class=\"fl-inline\">e</span> and effective mass <span class=\"fl-inline\">m</span>, the lossless equation is</p><span class=\"fl-display\">m\\ddot x+m\\omega_0^2x=eE_{\\rm loc}(t).</span><p>The terms describe inertia, linear binding with stiffness <span class=\"fl-inline\">m\\omega_0^2</span>, and the local electric drive. The model uses one small displacement and ignores damping and the detailed spectrum.</p><p><b>(b)</b> In static equilibrium the acceleration vanishes. Balance the restoring force against the drive and multiply the resulting separation by <span class=\"fl-inline\">e</span>.</p><span class=\"fl-display\">x=\\frac{eE_{\\rm loc}}{m\\omega_0^2},\\qquad p=\\frac{e^2E_{\\rm loc}}{m\\omega_0^2}.</span><p>The induced dipole points along the applied local field. The negative cloud shifts oppositely.</p><p><b>(c)</b> Compare with <span class=\"fl-inline\">p=\\epsilon_0\\alpha E_{\\rm loc}</span>. In a dilute gas <span class=\"fl-inline\">E_{\\rm loc}\\simeq E</span> and <span class=\"fl-inline\">P=Np</span>, hence</p><span class=\"fl-display\">\\alpha=\\frac{e^2}{\\epsilon_0m\\omega_0^2},\\qquad</span><span class=\"fl-display\">\\kappa-1=\\chi_e=\\frac{P}{\\epsilon_0 E}\\simeq N\\alpha.</span><p>The polarizability in this convention has units of volume.</p><p><b>(d)</b> Real atoms have many quantum transitions with oscillator strengths, and damping or absorption makes the response complex near resonance. Dense matter also has a local field different from the macroscopic average. The robust lessons are linear static response for weak fields, inverse stiffness scaling, density proportionality in a dilute gas, and frequency dispersion near internal excitations.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the coordinate and force sign. Identify inertia, restoring force and drive. State the approximations.</li><li><b>Part (b), 3 points.</b> Set the acceleration to zero. Solve for the separation. Obtain the magnitude and direction of the induced moment.</li><li><b>Part (c), 3 points.</b> Use the stated polarizability convention. State the dilute-field approximation. Convert single-molecule response to susceptibility.</li><li><b>Part (d), 3 points.</b> Identify two limitations of a single undamped mode. Explain a physical consequence. Identify a prediction that remains useful in its regime.</li></ul><h4>Alternative approach</h4><p>Including a damping term <span class=\"fl-inline\">m\\gamma\\dot x</span> is acceptable if the static limit is taken correctly. A many-resonance sum earns full credit if it reduces to a positive low-frequency polarizability.</p><h4>Common errors</h4><p>Taking <span class=\"fl-inline\">x</span> as the electron displacement reverses both its driving force and the relation between <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">p</span>. Changing just one sign predicts a negative static polarizability for a stable oscillator.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> At low frequency in the dilute model, <span class=\"fl-inline\">\\chi_i=N_i e^2/(\\epsilon_0m_i\\omega_{0,i}^2)</span>. The common charge and vacuum permittivity cancel in the ratio.</p><span class=\"fl-display\">\\frac{\\chi_2}{\\chi_1}=\\frac{N_2}{N_1}\\frac{m_1}{m_2}\\left(\\frac{\\omega_{0,1}}{\\omega_{0,2}}\\right)^2.</span><p>More oscillators increase the response. A larger stiffness per oscillator decreases it.</p><p><b>(b)</b> Doubling the frequency at fixed mass quadruples the binding stiffness. With three times as many molecules per unit volume, the result is</p><span class=\"fl-display\">\\frac{\\chi_2}{\\chi_1}=3\\cdot1\\cdot\\left(\\frac12\\right)^2=\\frac34.</span><p>Gas 2 has a 25 percent smaller susceptibility.</p><p><b>(c)</b> As <i>N</i> tends to zero, polarization per volume and <i>κ-1</i> tend to zero, giving vacuum response. As <i>ω<sub>0</sub></i> tends to infinity at fixed density, the charge cloud becomes rigid and electronic polarizability tends to zero. Both limits provide independent checks.</p><p><b>(d)</b> Plot <span class=\"fl-inline\">\\kappa-1</span> against measured number density at fixed temperature, frequency and small field amplitude. The predicted line passes through the origin with slope <span class=\"fl-inline\">\\alpha</span>. At higher density, neighboring dipoles can change the local field. Association into molecular pairs can also change the polarizability per original molecule. Both effects can bend the graph. Inferring density from an ideal gas law for a nonideal gas can create spurious curvature.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the dilute susceptibility. Cancel the common factors. Get the mass and squared-frequency ratios in the correct directions.</li><li><b>Part (b), 3 points.</b> Insert the density and mass ratios. Include the fourfold stiffness. Evaluate and interpret the result.</li><li><b>Part (c), 3 points.</b> Take the dilute vacuum limit. Take the rigid-cloud limit. Explain how the mechanisms differ.</li><li><b>Part (d), 3 points.</b> Specify the axes and controls. Predict the line and intercept. Give two mechanisms for curvature.</li></ul><h4>Alternative approach</h4><p>A ratio written in terms of spring constants rather than <i>mω<sub>0</sub><sup>2</sup></i> is equivalent. Using refractive-index data is acceptable if the frequency regime and relation to permittivity are stated.</p><h4>Common errors</h4><p>A fixed contribution proportional to number density changes the slope without producing curvature. Distinguish the zero intercept of susceptibility from the unit intercept of relative permittivity.</p>"
 },
 "FRQ-05": {
  "page": 38,
  "why": "<p><b>(a)</b> Take a pair of charges with separation <span class=\"fl-inline\">\\mathbf d</span> pointing from negative to positive. In a uniform field the potential difference between the two sites is <span class=\"fl-inline\">-\\mathbf E\\cdot\\mathbf d</span>. Multiplying by <span class=\"fl-inline\">q</span> gives the energy with zero chosen at <span class=\"fl-inline\">\\theta=\\pi/2</span>.</p><span class=\"fl-display\">U=-\\mathbf p_0\\cdot\\mathbf E=-p_0E\\cos\\theta.</span><p><b>(b)</b> The vector torque is <span class=\"fl-inline\">\\boldsymbol\\tau=\\mathbf p_0\\times\\mathbf E</span>. For increasing angle taken as positive,</p><span class=\"fl-display\">\\tau_\\theta=-\\frac{dU}{d\\theta}=-p_0E\\sin\\theta.</span><p>Its magnitude is <span class=\"fl-inline\">p_0E|\\sin\\theta|</span>. At <span class=\"fl-inline\">\\theta=0</span> the energy has a minimum and a small rotation produces a restoring torque. At <span class=\"fl-inline\">\\pi</span> the energy has a maximum, so any small rotation takes the dipole farther from the antiparallel state.</p><p><b>(c)</b> Equilibrium weights are proportional to <span class=\"fl-inline\">e^{-U/(k_BT)}</span> per unit solid angle. With <span class=\"fl-inline\">a=p_0E/(k_BT)</span> the probability in an angular interval is</p><span class=\"fl-display\">d\\mathcal P=\\frac{e^{a\\cos\\theta}}{Z}\\sin\\theta\\,d\\theta\\,d\\varphi,</span><p>where <span class=\"fl-inline\">Z</span> is the integral of the numerator over all orientations. An additive energy constant cancels between numerator and normalization.</p><p><b>(d)</b> The scale <span class=\"fl-inline\">p_0E</span> is the energy difference between a perpendicular and an aligned dipole. For <span class=\"fl-inline\">a\\ll1</span> thermal agitation dominates, leaving a weak directional bias. For <span class=\"fl-inline\">a\\gg1</span> the distribution concentrates near alignment. The mean projection approaches <span class=\"fl-inline\">p_0</span> from below.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use a potential difference or rotational work. Recover the negative dot product. Specify the reference angle.</li><li><b>Part (b), 3 points.</b> Obtain the torque magnitude. Explain stability at alignment. Explain instability at opposite alignment.</li><li><b>Part (c), 3 points.</b> Insert the signed energy. Include the solid-angle measure. Define normalization.</li><li><b>Part (d), 3 points.</b> Form the ratio to thermal energy. Describe weak alignment. State the strong-field bound.</li></ul><h4>Alternative approach</h4><p>A different additive constant for energy is acceptable because only differences matter. Torque may be derived directly from the two electric forces if its direction and stability are correct.</p><h4>Common errors</h4><p>A uniformly distributed direction has probability proportional to <span class=\"fl-inline\">\\sin\\theta\\,d\\theta</span> after integrating over azimuth. Even at large finite <span class=\"fl-inline\">a</span> there is a range of occupied angles.</p>"
 },
 "FRQ-06": {
  "page": 39,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">a=p_0E/(k_BT)</span> and <span class=\"fl-inline\">u=\\cos\\theta</span>. Azimuthal symmetry cancels the transverse projections. Integrating over azimuth gives the normalized distribution on <span class=\"fl-inline\">-1\\le u\\le1</span>,</p><span class=\"fl-display\">Z=2\\pi\\int_{-1}^1e^{au}\\,du,\\qquad</span><span class=\"fl-display\">d\\mathcal P=\\frac{2\\pi e^{au}}{Z}\\,du.</span><p>The mean projection of one molecule is <span class=\"fl-inline\">p_0\\langle u\\rangle</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">|a|\\ll1</span>, retain <span class=\"fl-inline\">1+au</span> in the weight. The odd integrals vanish by symmetry.</p><span class=\"fl-display\">\\langle u\\rangle\\simeq\\frac{\\int_{-1}^1u(1+au)\\,du}{\\int_{-1}^1(1+au)\\,du}</span><span class=\"fl-display\">=\\frac{2a/3}{2}=\\frac a3.</span><p>Thus the one-third factor comes from the isotropic mean of <span class=\"fl-inline\">u^2</span>.</p><p><b>(c)</b> Multiply the average projection by the number of molecules per unit volume and divide the resulting polarization by <span class=\"fl-inline\">\\epsilon_0 E</span> to obtain the susceptibility.</p><span class=\"fl-display\">P_{\\rm or}\\simeq Np_0\\frac{a}{3}=\\frac{Np_0^2E}{3k_BT},</span><span class=\"fl-display\">\\chi_{\\rm or}\\simeq\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p><b>(d)</b> The factor <i>N</i> counts contributing molecules per volume. One factor of <i>p<sub>0</sub></i> determines how strongly the energy biases orientation, while the second is the projected moment carried by a biased molecule. The inverse temperature measures thermal opposition to the directional bias.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the field-axis projection. Include the correct angular measure. Normalize over all directions.</li><li><b>Part (b), 3 points.</b> Specify the small parameter. Use symmetry in the expansion. Evaluate the squared projection.</li><li><b>Part (c), 3 points.</b> Calculate the mean moment. Convert to polarization. Form the dimensionless susceptibility.</li><li><b>Part (d), 3 points.</b> Explain the density factor. Identify both roles of the permanent moment. Relate inverse temperature to thermal competition.</li></ul><h4>Alternative approach</h4><p>Direct differentiation of <i>ln Z</i> is acceptable and can reach the exact Langevin function. A component-wise isotropy argument giving three equal mean-square direction cosines also earns full credit.</p><h4>Common errors</h4><p>An average in a plane gives a different coefficient. The expansion parameter is <span class=\"fl-inline\">p_0E/(k_BT)</span>, so a field that is weak for one temperature or dipole may be too strong for another.</p>"
 },
 "FRQ-07": {
  "page": 40,
  "why": "<p><b>(a)</b> At low enough frequency that molecules can rotate, use the weak-field dilute model with measured, fixed number density <span class=\"fl-inline\">N</span>.</p><span class=\"fl-display\">\\chi_e=\\kappa-1\\simeq N\\alpha+\\frac{Np_0^2}{3\\epsilon_0 k_BT}.</span><p>Over a limited temperature interval the electronic polarizability <span class=\"fl-inline\">\\alpha</span> can be treated as constant. The second term describes orientation.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">\\chi_e</span> against <span class=\"fl-inline\">1/T</span> in inverse kelvins. The intercept estimates <span class=\"fl-inline\">N\\alpha</span>. The slope <span class=\"fl-inline\">S</span> determines the magnitude of the permanent dipole.</p><span class=\"fl-display\">S=\\frac{Np_0^2}{3\\epsilon_0 k_B},\\qquad p_0=\\sqrt{\\frac{3\\epsilon_0 k_B S}{N}}.</span><p>A slope consistent with zero gives an upper bound set by the experimental precision.</p><p><b>(c)</b> At fixed pressure <span class=\"fl-inline\">p_{\\rm gas}</span>, replace <span class=\"fl-inline\">N</span> in both terms by <span class=\"fl-inline\">p_{\\rm gas}/(k_BT)</span>.</p><span class=\"fl-display\">\\chi_e\\simeq\\frac{p_{\\rm gas}\\alpha}{k_BT}</span><span class=\"fl-display\">{}+\\frac{p_{\\rm gas}p_0^2}{3\\epsilon_0 k_B^2T^2}.</span><p>Dilution makes the electronic part vary as <span class=\"fl-inline\">1/T</span> and the orientation part as <span class=\"fl-inline\">1/T^2</span>.</p><p><b>(d)</b> Measure density independently, stay in the linear field regime, check for condensation or chemical association, repeat over frequency to identify rotational relaxation, subtract cell stray capacitance, and verify that reversing the field reverses polarization. Multiple pressures can test the predicted density proportionality.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the dilute and weak-field regime. Identify the electronic contribution. Give the orientational term at fixed density.</li><li><b>Part (b), 3 points.</b> Interpret the intercept. Relate slope to the squared moment. Invert using the positive square root.</li><li><b>Part (c), 3 points.</b> Apply the ideal-gas constraint. Update the electronic term. Derive the new orientation dependence.</li><li><b>Part (d), 3 points.</b> Check density and sample state. Test linearity and relaxation. Control a measurement artifact or cross-check pressure dependence.</li></ul><h4>Alternative approach</h4><p>A simultaneous fit using pressure and temperature is acceptable if the ideal-gas relation and electronic term are included. Microwave spectroscopy may provide an independent permanent-moment estimate.</p><h4>Common errors</h4><p>Use absolute temperature. A single straight-line fit to fixed-pressure data against <span class=\"fl-inline\">1/T</span> mixes a linear term with a quadratic one and can give a misleading moment.</p>"
 },
 "FRQ-08": {
  "page": 42,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">a=p_0E/(k_BT)</span> for a signed field along a fixed axis. The angular partition function and its logarithmic derivative give</p><span class=\"fl-display\">Z=2\\pi\\int_{-1}^1e^{au}\\,du=4\\pi\\frac{\\sinh a}{a},</span><span class=\"fl-display\">\\frac{P}{Np_0}=\\frac{d\\ln Z}{da}=\\coth a-\\frac1a=L(a).</span><p>Here <span class=\"fl-inline\">u</span> is the cosine of the dipole angle. Reversing the field reverses the average projection. At zero field the continuous limit is <span class=\"fl-inline\">L(0)=0</span>.</p><p><b>(b)</b> Expand the hyperbolic functions and cancel the <span class=\"fl-inline\">1/a</span> term.</p><span class=\"fl-display\">L(a)=\\frac a3-\\frac{a^3}{45}+O(a^5).</span><p>Thus <span class=\"fl-inline\">P\\simeq Np_0^2E/(3k_BT)</span> for <span class=\"fl-inline\">|p_0E|\\ll k_BT</span>. The magnitude of the cubic term relative to the linear term is <span class=\"fl-inline\">a^2/15</span>, which gives a first estimate of the error.</p><p><b>(c)</b> For large positive <span class=\"fl-inline\">a</span>, <span class=\"fl-inline\">\\coth a</span> approaches one exponentially quickly, leaving <span class=\"fl-inline\">L(a)\\simeq1-1/a</span>. Thus <span class=\"fl-inline\">P</span> tends to <span class=\"fl-inline\">Np_0</span>. Extending the small-field expression beyond <span class=\"fl-inline\">a=3</span> would exceed that maximum even though each molecule can project at most <span class=\"fl-inline\">p_0</span>.</p><p><b>(d)</b> Dense dipoles interact and develop correlations, making the local field and angular distribution many-body quantities. Quantum rotational levels can matter at low temperature. Collisions determine dynamic relaxation, and field-induced changes of the molecular moment can add electronic polarization.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the orienting variable. Give the Langevin function. Convert its value to signed polarization.</li><li><b>Part (b), 3 points.</b> Expand about zero. Obtain the linear polarization. Give a dimensionless validity test.</li><li><b>Part (c), 3 points.</b> Take the large-field limit. Relate saturation to a molecular projection. Explain why the linear extrapolation fails.</li><li><b>Part (d), 3 points.</b> Describe two omitted physical effects. Explain how one changes the response. Identify a regime where the other matters.</li></ul><h4>Alternative approach</h4><p>A derivation from the exact angular partition function earns full credit. Asymptotic notation for the strong-field correction is optional if the saturation limit is correct.</p><h4>Common errors</h4><p>Saturation bounds the contribution from rotating fixed moments. Electronic distortion can still add polarization. Evaluating <span class=\"fl-inline\">\\coth a</span> and <span class=\"fl-inline\">1/a</span> separately at zero hides their finite difference.</p>"
 },
 "FRQ-09": {
  "page": 43,
  "why": "<p><b>(a)</b> Run a rectangular loop of length <span class=\"fl-inline\">L</span> along a long side of the parallel slot. As its width tends to zero, the short sides contribute vanishing circulation. Electrostatics requires</p><span class=\"fl-display\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell=(E_\\parallel-E)L=0.</span><p>Hence <span class=\"fl-inline\">E_\\parallel=E</span> far from the ends.</p><p><b>(b)</b> A pillbox across a broad face of the perpendicular slot encloses no free surface charge. The normal components of <span class=\"fl-inline\">\\mathbf D</span> agree, so</p><span class=\"fl-display\">\\epsilon_0 E_\\perp=\\epsilon_0E+P,\\qquad</span><span class=\"fl-display\">E_\\perp=E+\\frac{P}{\\epsilon_0}.</span><p>The first side describes the empty slot, and the second describes the polarized material.</p><p><b>(c)</b> With the surrounding polarization held fixed, a sphere contributes one third of the perpendicular gap correction. For <span class=\"fl-inline\">P&gt;0</span> along the field,</p><span class=\"fl-display\">E_\\parallel=E&lt;E_{\\rm sph}=E+\\frac{P}{3\\epsilon_0}&lt;E_\\perp.</span><p>All three give <span class=\"fl-inline\">E</span> when <span class=\"fl-inline\">P=0</span>.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\hat{\\mathbf n}</span> point outward from the cavity into the dielectric. The outward normal of the dielectric at this surface is <span class=\"fl-inline\">-\\hat{\\mathbf n}</span>, giving <span class=\"fl-inline\">\\sigma_b=-\\mathbf P\\cdot\\hat{\\mathbf n}</span>. Changing the shape alters the charge distribution. Uniqueness applies separately to each specified geometry and boundary condition under the same Maxwell equations.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Orient a loop across the interface. Apply zero circulation. Obtain the tangential field.</li><li><b>Part (b), 3 points.</b> Apply the free-charge boundary condition. Express displacement on both sides. Solve for the gap field.</li><li><b>Part (c), 3 points.</b> State the spherical result. Order the three fields. Check the unpolarized limit.</li><li><b>Part (d), 3 points.</b> Declare the normal convention. Explain how the shape changes bound charge. Apply uniqueness to each separate problem.</li></ul><h4>Alternative approach</h4><p>A direct bound-charge calculation is acceptable for either slot if signs and normals are stated. Vector component notation is preferred but scalar aligned notation earns full credit.</p><h4>Common errors</h4><p>Continuity of normal displacement across a surface without free charge permits a jump in normal electric field. The difference reflects bound charge on the wall.</p>"
 },
 "FRQ-10": {
  "page": 44,
  "why": "<p><b>(a)</b> Split the original sources into a uniformly polarized spherical plug and everything else. With the polar axis along <span class=\"fl-inline\">\\mathbf P</span>, the plug's surface has <span class=\"fl-inline\">\\sigma_b=P\\cos\\theta</span>. At its center, each surface element contributes an axial field proportional to <span class=\"fl-inline\">-\\sigma_b\\cos\\theta</span>. With <span class=\"fl-inline\">u=\\cos\\theta</span> this gives</p><span class=\"fl-display\">E_{{\\rm plug},z}=-\\frac{P}{2\\epsilon_0}\\int_{-1}^{1}u^2du</span><span class=\"fl-display\">=-\\frac{P}{3\\epsilon_0}.</span><p>The surface charge has only the dipolar angular dependence, so the interior potential is linear in <span class=\"fl-inline\">z</span> and this field is uniform.</p><p><b>(b)</b> Before removal <span class=\"fl-inline\">\\mathbf E=\\mathbf E_{\\rm outside}+\\mathbf E_{\\rm plug}</span>. Holding all remaining sources fixed leaves</p><span class=\"fl-display\">\\mathbf E_{\\rm cav}=\\mathbf E-\\mathbf E_{\\rm plug}</span><span class=\"fl-display\">=\\mathbf E+\\frac{\\mathbf P}{3\\epsilon_0}.</span><p>The correction is positive along the polarization because the removed field was opposed to it.</p><p><b>(c)</b> Center the imaginary sphere on the molecule of interest. Treat matter outside as a continuum and restore the individual neighbors inside, excluding the molecule's own field.</p><span class=\"fl-display\">\\mathbf E_{\\rm loc}=\\mathbf E_{\\rm cav}+\\mathbf E_{\\rm near}.</span><p>If the near contribution averages to zero by symmetry, the cavity field approximates the local field. The macroscopic field is already included in <span class=\"fl-inline\">\\mathbf E_{\\rm cav}</span>.</p><p><b>(d)</b> In a low-symmetry crystal the neighbors along different axes can contribute unequally. In a strongly correlated liquid, hydrogen bonding can favor specific relative orientations. An interface, defect or domain wall breaks the symmetry around the site. High density and permanent multipoles can further increase sensitivity to the nearby arrangement.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Separate the polarized plug. Obtain the one-third factor. Explain the field direction.</li><li><b>Part (b), 3 points.</b> Sum the original fields. Subtract the plug. State the vector result.</li><li><b>Part (c), 3 points.</b> Separate near and distant sources. Exclude the self-field. Specify when the near contribution cancels.</li><li><b>Part (d), 3 points.</b> Explain a lattice example. Explain a correlation or local-structure example. Explain a boundary or defect example.</li></ul><h4>Alternative approach</h4><p>Integrating the spherical bound surface charge to obtain the one-third factor is a complete alternative. A lattice-sum discussion can replace the continuum argument if it clearly separates near and far contributions.</p><h4>Common errors</h4><p>Removing a plug reverses the sign of its field contribution. The Lorentz sphere is an averaging construction. A real drilled cavity could also change the polarization of the remaining material.</p>"
 },
 "FRQ-11": {
  "page": 45,
  "why": "<p><b>(a)</b> In the isotropic model the moments induced along the field obey <span class=\"fl-inline\">p=\\epsilon_0\\alpha E_{\\rm loc}</span> and <span class=\"fl-inline\">P=Np</span>. Approximate the molecular field by the Lorentz result <span class=\"fl-inline\">E_{\\rm loc}=E+P/(3\\epsilon_0)</span>. Combining these relations gives</p><span class=\"fl-display\">P=N\\epsilon_0\\alpha\\left(E+\\frac{P}{3\\epsilon_0}\\right).</span><p>The polarization to be found also appears in the driving field.</p><p><b>(b)</b> The second term on the right is <span class=\"fl-inline\">N\\alpha P/3</span>. Subtract it from both sides before dividing by <span class=\"fl-inline\">\\epsilon_0 E</span>.</p><span class=\"fl-display\">(1-N\\alpha/3)P=N\\epsilon_0\\alpha E,</span><span class=\"fl-display\">\\chi_e=\\frac{P}{\\epsilon_0 E}=\\frac{N\\alpha}{1-N\\alpha/3}.</span><p><b>(c)</b> With <span class=\"fl-inline\">y=N\\alpha</span>, multiply <span class=\"fl-inline\">\\kappa-1=y/(1-y/3)</span> by its denominator. Collect the terms containing <span class=\"fl-inline\">y</span>.</p><span class=\"fl-display\">\\kappa-1=y\\left(1+\\frac{\\kappa-1}{3}\\right)</span><span class=\"fl-display\">=\\frac y3(\\kappa+2).</span><p>Thus <span class=\"fl-inline\">(\\kappa-1)/(\\kappa+2)=N\\alpha/3</span>, or equivalently <span class=\"fl-inline\">\\kappa=(1+2y/3)/(1-y/3)</span>.</p><p><b>(d)</b> Expand the denominator for <span class=\"fl-inline\">y\\ll1</span>.</p><span class=\"fl-display\">\\kappa-1=y+\\frac{y^2}{3}+O(y^3).</span><p>The first term is the dilute-gas law. The positive second term accounts for the extra polarization induced by the field of the other polarized molecules.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Relate a moment to the local field. Sum the moments per volume. Use the spherical correction.</li><li><b>Part (b), 3 points.</b> Collect the terms in polarization. Isolate the desired ratio. Identify it as susceptibility.</li><li><b>Part (c), 3 points.</b> Use <span class=\"fl-inline\">\\kappa=1+\\chi_e</span>. Collect the terms to produce <span class=\"fl-inline\">\\kappa+2</span>. Give the symmetric relation.</li><li><b>Part (d), 3 points.</b> Specify the dilute limit. Calculate the first correction. Explain its positive sign.</li></ul><h4>Alternative approach</h4><p>Solving first for <i>κ</i> or first for <i>P</i> is equivalent. A geometric-series derivation of repeated local-field feedback is acceptable if it reaches the same denominator.</p><h4>Common errors</h4><p>The product <span class=\"fl-inline\">N\\alpha</span> must be dimensionless. Replacing the molecular field by the macroscopic field at the outset removes the feedback and leaves only the dilute term.</p>"
 },
 "FRQ-12": {
  "page": 46,
  "why": "<p><b>(a)</b> The dilute relation gives <span class=\"fl-inline\">N_g\\alpha\\simeq\\kappa_g-1=0.0020</span>. This uses the same response mechanism and frequency range in both phases, with any orientation contribution absent or separated.</p><p><b>(b)</b> Assume the molecular polarizability survives condensation. Multiplication by the density ratio gives <span class=\"fl-inline\">N_l\\alpha=400(0.0020)=0.80</span>. Set <span class=\"fl-inline\">x=N_l\\alpha/3=4/15</span>. Then</p><span class=\"fl-display\">\\kappa_l=\\frac{1+2x}{1-x}=\\frac{23/15}{11/15}</span><span class=\"fl-display\">=\\frac{23}{11}\\simeq2.09.</span><p>The extra digits in <span class=\"fl-inline\">x</span> avoid premature rounding.</p><p><b>(c)</b> Extrapolating the gas law directly would give <span class=\"fl-inline\">\\kappa_l\\simeq1+0.80=1.80</span>. The self-consistent value is larger by about <span class=\"fl-inline\">0.29</span> because polarization increases the local field. Specifically, the susceptibility is multiplied by <span class=\"fl-inline\">1/(1-x)=15/11</span>.</p><p><b>(d)</b> Assume molecular polarizability is unchanged on condensation, the liquid is isotropic and nonpolar, the Lorentz spherical local field is appropriate, and response remains linear. Temperature, frequency, impurities, molecular association, and density accuracy must also be controlled.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the dilute relation. Extract the correct dimensionless product. Identify the molecular contribution being transferred.</li><li><b>Part (b), 3 points.</b> Scale by the density ratio. Form the local-field parameter. Solve for the liquid permittivity.</li><li><b>Part (c), 3 points.</b> Calculate the dilute prediction. Quantify the difference. Relate the enhancement to local polarization.</li><li><b>Part (d), 3 points.</b> State an assumption about the molecular response. Justify the type of local field used. Specify a further material or experimental condition.</li></ul><h4>Alternative approach</h4><p>Using the equivalent form <i>κ-1=y/(1-y/3)</i> earns full credit. Reasonable rounding is acceptable if intermediate values and assumptions are shown.</p><h4>Common errors</h4><p>Scaling the entire gas permittivity by 400 would also multiply its vacuum contribution. Scale only the molecular contribution and use the liquid density in the feedback term.</p>"
 },
 "FRQ-13": {
  "page": 47,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">x=N\\alpha/3</span>. The predicted linear slope in units of <span class=\"fl-inline\">\\epsilon_0</span> is</p><span class=\"fl-display\">\\chi_e=\\frac{3x}{1-x}=\\frac{3}{1-x}-3.</span><p>As <span class=\"fl-inline\">x\\to1^-</span> the denominator tends to zero through positive values while the numerator <span class=\"fl-inline\">3x</span> tends to three. The slope diverges.</p><p><b>(b)</b> The derivation assumed a linear molecular response, an isotropic phase, independent polarizable units, and a fixed structure. Large response makes nonlinear terms, correlations, saturation, lattice distortion, and fluctuations important before infinity is reached. The pole therefore marks the failure or instability of the assumed state.</p><p><b>(c)</b> Polarization strengthens the local field and can reinforce itself. To see how finite order can result, supplement this idea with a stabilizing free energy <span class=\"fl-inline\">f=AP^2/2+BP^4/4</span>, with <span class=\"fl-inline\">B&gt;0</span>. At zero field,</p><span class=\"fl-display\">f'(P)=P(A+BP^2).</span><p>If <span class=\"fl-inline\">A</span> becomes negative, <span class=\"fl-inline\">P=0</span> loses stability and the minima move to <span class=\"fl-inline\">\\pm\\sqrt{-A/B}</span>. This example needs physics beyond the linear Clausius–Mossotti equation.</p><p><b>(d)</b> Look for a reproducible dielectric anomaly together with a symmetry change or a soft lattice mode. To test for ferroelectric order, look for domains that reverse under an applied field and remain switched. Vary frequency, sample thickness and electrodes, and measure leakage. A feature that follows the contacts warrants investigation as an interface effect.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Express the susceptibility in terms of the feedback parameter. Specify the direction of approach. Identify which response diverges.</li><li><b>Part (b), 3 points.</b> Identify assumptions of the linear model. Explain a mechanism that changes the response. Interpret the pole as a limit of the model.</li><li><b>Part (c), 3 points.</b> Explain the positive feedback. Relate loss of stability to spontaneous order. Describe how the polarization can remain finite.</li><li><b>Part (d), 3 points.</b> Propose a bulk dielectric test. Identify an independent structural or switching measurement. Control for artifacts.</li></ul><h4>Alternative approach</h4><p>A stability analysis based on a quadratic free-energy coefficient is acceptable. A discussion of fluctuations beyond mean field can supplement but should not obscure the assumptions of the original relation.</p><h4>Common errors</h4><p>Large susceptibility does not imply dc conduction. A fit to a pole alone cannot establish that a material has stable switchable domains.</p>"
 },
 "FRQ-14": {
  "page": 48,
  "why": "<p><b>(a)</b> The local electric force must balance the spring force in static equilibrium. One pair has moment <span class=\"fl-inline\">q^*u</span>, so</p><span class=\"fl-display\">Ku=q^*E_{\\rm loc},\\qquad u=\\frac{q^*E_{\\rm loc}}{K},</span><span class=\"fl-display\">P_{\\rm ion}=Nq^*u=\\frac{N(q^*)^2}{K}E_{\\rm loc}.</span><p>One factor of charge drives the displacement and the other converts that displacement into a dipole.</p><p><b>(b)</b> At fixed density and local field, doubling <span class=\"fl-inline\">q^*</span> doubles the displacement and quadruples the polarization. Doubling <span class=\"fl-inline\">K</span> halves both displacement and polarization. These comparisons hold while the rest of the mode structure stays fixed.</p><p><b>(c)</b> Let <span class=\"fl-inline\">M</span> be the effective mass of the relative motion. Include damping at rate <span class=\"fl-inline\">\\gamma</span> and apply a local drive proportional to <span class=\"fl-inline\">e^{-i\\omega t}</span>.</p><span class=\"fl-display\">M\\ddot u+M\\gamma\\dot u+Ku=q^*E_{\\rm loc}(t),</span><span class=\"fl-display\">u_\\omega=\\frac{q^*E_{{\\rm loc},\\omega}}{K-M\\omega^2-iM\\gamma\\omega}.</span><p>For weak damping the amplitude peaks near <span class=\"fl-inline\">\\sqrt{K/M}</span>. The heavy ions make these modes slower than electronic motion, often placing polar lattice resonances in the infrared.</p><p><b>(d)</b> Below the polar lattice resonances, both ions and electrons respond. Well above them and below electronic resonances, the ionic motion is small. Provided slower channels and electrode effects have been excluded, the difference <span class=\"fl-inline\">\\kappa_{\\rm low}-\\kappa_{\\rm optical}</span> estimates the ionic contribution. Loss peaks help identify the intervening modes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write static force balance. Calculate the moment of one pair. Multiply by pair density.</li><li><b>Part (b), 3 points.</b> Identify the squared charge dependence. Identify inverse stiffness scaling. Specify what is held fixed.</li><li><b>Part (c), 3 points.</b> Include inertia and a time-dependent drive. Obtain the resonance scale. Explain the typical frequency range.</li><li><b>Part (d), 3 points.</b> Describe both frequency regimes. Compare the permittivity plateaus. Identify a condition for isolating the ionic response.</li></ul><h4>Alternative approach</h4><p>A reduced mass for the two sublattices is more precise and earns full credit. Multiple-mode sums are acceptable if the single-mode scaling is recovered.</p><h4>Common errors</h4><p>The ions move about equilibrium positions. A steady drift current is a different process. Treating the charge as only the source of the force misses its second role in the dipole.</p>"
 },
 "FRQ-15": {
  "page": 49,
  "why": "<p><b>(a)</b> Choose the symmetry axis as <span class=\"fl-inline\">z</span> and take <span class=\"fl-inline\">x,y</span> in the equivalent perpendicular directions. In principal axes the constitutive relation is diagonal.</p><span class=\"fl-display\">\\begin{pmatrix}P_x\\\\P_y\\\\P_z\\end{pmatrix}</span><span class=\"fl-display\">=\\epsilon_0\\begin{pmatrix}\\chi_\\perp E_x\\\\\\chi_\\perp E_y\\\\\\chi_\\parallel E_z\\end{pmatrix}.</span><p><b>(b)</b> Rotate the transverse coordinates so the field lies in the <span class=\"fl-inline\">xz</span> plane. For a field with both components nonzero and <span class=\"fl-inline\">\\chi_\\perp\\ne0</span>,</p><span class=\"fl-display\">\\frac{P_z}{P_x}=\\frac{\\chi_\\parallel}{\\chi_\\perp}\\frac{E_z}{E_x}.</span><p>For positive susceptibilities the polarization tilts toward the direction with the larger response. It is collinear with the field for equal coefficients or a field along a principal direction.</p><p><b>(c)</b> A scalar is sufficient for an isotropic liquid or a crystal whose symmetry makes the linear second-rank response proportional to the identity. A uniaxial or lower-symmetry crystal generally needs a tensor, especially for oblique fields. Nonlinear response can remain anisotropic even when the linear tensor is scalar.</p><p><b>(d)</b> Fabricate capacitors with fields parallel and perpendicular to the known crystal axis, using guarded electrodes and identical geometry. Sweep frequency, test thickness scaling, record loss, and reverse contacts to identify interfacial polarization. Independent orientation and structural characterization protect against a miscut specimen.</p><p>For each cut <span class=\"fl-inline\">i</span>, the parallel-plate approximation gives</p><span class=\"fl-display\">\\chi_i=\\frac{C_i d_i}{\\epsilon_0 A_i}-1.</span><p>Compare these inferred values across thicknesses <span class=\"fl-inline\">d_i</span> after correcting for stray capacitance and measuring the electrode areas <span class=\"fl-inline\">A_i</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the symmetry axis. Give equal transverse coefficients. Give the axial coefficient and correct SI factor.</li><li><b>Part (b), 3 points.</b> Specify the field components. Calculate their polarization ratio. Explain when field and polarization have different directions.</li><li><b>Part (c), 3 points.</b> State the scalar symmetry condition. Identify an anisotropic case. Distinguish a directional measurement from a full material description.</li><li><b>Part (d), 3 points.</b> Resolve both crystal orientations. Extract the corresponding intrinsic response. Control contact and geometry effects.</li></ul><h4>Alternative approach</h4><p>Matrix notation for the diagonal tensor earns full credit. An optical birefringence measurement may supplement capacitance if the frequency dependence is explicitly acknowledged.</p><h4>Common errors</h4><p>An apparent difference in capacitance can result from different thicknesses or contacts. Compare the inferred susceptibilities at the same temperature and frequency.</p>"
 },
 "FRQ-16": {
  "page": 50,
  "why": "<p><b>(a)</b> The huge slow response may involve electrodes, mobile defects, domain walls, or orientation. A radio plateau can retain intrinsic ionic and electronic contributions. An infrared band is consistent with a polar lattice vibration, while the optical value mainly reflects electronic distortion. Exact assignments require loss and temperature data.</p><p><b>(b)</b> Use <span class=\"fl-inline\">\\epsilon=\\epsilon'+i\\epsilon''</span> with <span class=\"fl-inline\">e^{-i\\omega t}</span> time dependence. The real part gives the in-phase displacement. The quadrature part gives a component of current in phase with the field. For a peak field amplitude <span class=\"fl-inline\">E_0</span> and absolute permittivity, the cycle-averaged power dissipated per volume is</p><span class=\"fl-display\">\\langle p_{\\rm loss}\\rangle=\\tfrac12\\omega\\epsilon''|E_0|^2.</span><p>A relaxation often produces a step in <span class=\"fl-inline\">\\epsilon'</span> together with a peak in <span class=\"fl-inline\">\\epsilon''</span>. In a single-time model the loss peak occurs at <span class=\"fl-inline\">\\omega\\tau=1</span>.</p><p><b>(c)</b> For bulk material of area <span class=\"fl-inline\">A</span> and thickness <span class=\"fl-inline\">d</span>, <span class=\"fl-inline\">C_{\\rm bulk}=\\epsilon A/d</span> in the parallel-plate limit. Check whether <span class=\"fl-inline\">Cd/A</span> collapses to the same value for several thicknesses. Change electrode material, compare blocking and conducting contacts, use guarded electrodes and measure dc leakage independently. A strong contact dependence points to an interface contribution.</p><p><b>(d)</b> Evidence includes a temperature-dependent reduction of a specific infrared or terahertz mode frequency, increased dielectric strength connected to that mode, a structural displacement in diffraction, and consistent behavior across thickness and contacts. Agreement between spectroscopy and static susceptibility is much stronger than either alone.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give plausible slow mechanisms. Account for the radio and infrared observations. Interpret the optical plateau with an appropriate caveat.</li><li><b>Part (b), 3 points.</b> State the phase convention or equivalent physical description. Distinguish in-phase response from dissipation. Relate a loss feature to a mechanism or time scale.</li><li><b>Part (c), 3 points.</b> Predict bulk scaling. Vary a contact or boundary condition. Interpret the result while controlling leakage or fringing.</li><li><b>Part (d), 3 points.</b> Track a particular mode with temperature. Connect its softening to dielectric strength. Cross-check structure or independence from interfaces.</li></ul><h4>Alternative approach</h4><p>Equivalent impedance-spectroscopy language is acceptable. A first-principles lattice-dynamics comparison may replace part of the spectroscopic argument if linked to measurements.</p><h4>Common errors</h4><p>A large capacitance alone cannot identify a soft mode. With the opposite time convention the sign assigned to the imaginary part reverses, while the measured loss of a passive sample remains nonnegative.</p>"
 },
 "FRQ-17": {
  "page": 52,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">A=a(T-T_c)</span>. At zero field the stationary points and their curvatures follow from</p><span class=\"fl-display\">f'(P)=P(A+bP^2)=0,\\qquad f''(P)=A+3bP^2.</span><p>For <span class=\"fl-inline\">A&gt;0</span> the only stationary point is the minimum at zero. For <span class=\"fl-inline\">A&lt;0</span> the origin becomes a maximum. At either nonzero root <span class=\"fl-inline\">bP^2=-A</span>, so the curvature is <span class=\"fl-inline\">-2A&gt;0</span>. At <span class=\"fl-inline\">A=0</span> the quartic term still stabilizes the origin.</p><p><b>(b)</b> The spontaneous magnitude follows from the nonzero roots for <span class=\"fl-inline\">T&lt;T_c</span>.</p><span class=\"fl-display\">P_s=\\sqrt{\\frac{a(T_c-T)}{b}},\\qquad P=\\pm P_s.</span><p>The model predicts a square-root onset. The exponent follows from the assumed quartic free energy.</p><p><b>(c)</b> At nonzero field, <span class=\"fl-inline\">E=AP+bP^3</span>. Differentiate with respect to <span class=\"fl-inline\">P</span> and take the zero-field limit on the high-temperature branch.</p><span class=\"fl-display\">\\left.\\frac{\\partial E}{\\partial P}\\right|_{P=0}=A,\\qquad</span><span class=\"fl-display\">\\chi_e=\\frac{1}{\\epsilon_0}\\left.\\frac{\\partial P}{\\partial E}\\right|_{E=0}</span><span class=\"fl-display\">=\\frac{1}{\\epsilon_0 a(T-T_c)}.</span><p>Cooling toward <span class=\"fl-inline\">T_c</span> raises the predicted susceptibility. Finite fields, finite measuring frequency or sample inhomogeneity can round a measured peak.</p><p><b>(d)</b> The model ignores vector polarization, multiple structural phases, strain coupling, spatial gradients and domain walls, fluctuations, defects, long-range boundary fields, and rate-dependent switching. Barium titanate requires several components and has more than one temperature-driven phase change.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Derive the stationary equation. Classify the origin on both sides. Test the curvature at both nonzero roots.</li><li><b>Part (b), 3 points.</b> Solve the nonzero branch. Distinguish magnitude from the two signs. Give the temperature dependence and domain.</li><li><b>Part (c), 3 points.</b> Obtain the field equation. Calculate the weak-field slope in a stated convention. Interpret the high-temperature trend.</li><li><b>Part (d), 3 points.</b> Identify a structural or vector limitation. Identify omitted spatial, fluctuation or dynamical physics. Connect a limitation to a real material or observation.</li></ul><h4>Alternative approach</h4><p>A graphical free-energy classification is acceptable if curvature and the two minima are correctly explained. Additional sixth-order terms may be included if their stability role is clear.</p><h4>Common errors</h4><p>A stationary point need not be stable. The dimensionless SI susceptibility differs from <span class=\"fl-inline\">\\partial P/\\partial E</span> by <span class=\"fl-inline\">1/\\epsilon_0</span>. The divergence here refers to an ideal limiting slope.</p>"
 },
 "FRQ-18": {
  "page": 53,
  "why": "<p><b>(a)</b> Spontaneous polarization <span class=\"fl-inline\">P_s</span> describes the equilibrium order of a single domain at zero applied field. Remanence <span class=\"fl-inline\">P_r</span> is the specimen average at zero field after a specified history. The coercive field <span class=\"fl-inline\">E_c</span> is the reverse field that brings that average through zero on a specified loop. Its value can vary with sweep rate and waveform.</p><p><b>(b)</b> Domains can reduce depolarizing and elastic energy at the cost of creating domain walls. For two opposite orientations, the coupling <span class=\"fl-inline\">-EP</span> favors the aligned domain by an energy density <span class=\"fl-inline\">2EP_s</span> for <span class=\"fl-inline\">E&gt;0</span>. Favorable domains grow by nucleation and wall motion. Rotation can also contribute. Pinning helps preserve a changed population after the field is removed.</p><p><b>(c)</b> The work per volume in a closed cycle is the area of the loop. Use the positive magnitude for the loss.</p><span class=\"fl-display\">A_L=\\left|\\oint E\\,dP\\right|,\\qquad W_{\\rm cycle}=VA_L,</span><span class=\"fl-display\">\\overline{\\mathcal P}_{\\rm loss}=fVA_L.</span><p>The product <span class=\"fl-inline\">(\\mathrm{V/m})(\\mathrm{C/m^2})</span> has units of <span class=\"fl-inline\">\\mathrm{J/m^3}</span>. Multiplying by volume and cycles per second gives watts.</p><p><b>(d)</b> Higher rate can increase apparent coercive field because walls have finite mobility. Defects pin walls and broaden switching. Leakage adds conduction current that can inflate or tilt an integrated loop, while instrument phase lag can create false area. Pulse protocols and current decomposition help isolate switching charge.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define local spontaneous order. Define remanence after cycling. Locate coercivity on the measured loop.</li><li><b>Part (b), 3 points.</b> Explain the energy balance. Identify the direction favored by the field. Describe how switching can change the retained state.</li><li><b>Part (c), 3 points.</b> Express the area as an integral. Convert to energy per cycle. Compute power with the correct units.</li><li><b>Part (d), 3 points.</b> Explain the effect of finite rate. Connect defects to pinning. Explain the influence of non-switching current.</li></ul><h4>Alternative approach</h4><p>Domain nucleation and growth language is acceptable instead of a simple wall-motion picture. Energy may be expressed per mass if density conversion is shown.</p><h4>Common errors</h4><p>In a multidomain sample <span class=\"fl-inline\">P_r</span> can be far smaller than <span class=\"fl-inline\">P_s</span>. Apply the energy formula to an appropriately calibrated loop and distinguish switching loss from leakage.</p>"
 },
 "FRQ-19": {
  "page": 54,
  "why": "<p><b>(a)</b> Large apparent permittivity can arise from electrode polarization, mobile charge, Maxwell-Wagner interfaces, leakage, or a nonferroelectric soft dielectric. Ferroelectricity requires spontaneous polarization with electrically switchable equivalent states, so a single low-frequency capacitance value does not establish the defining property.</p><p><b>(b)</b> A polar phase has relative ionic displacements in the perovskite unit cell that remove inversion symmetry and generate a unit-cell dipole. Domains choose symmetry-related directions. The detailed direction and lattice symmetry depend on temperature because barium titanate passes through several structural phases.</p><p><b>(c)</b> Compare the integrated currents of a reversing pulse and a subsequent same-polarity pulse that should produce little additional switching. For electrode area <span class=\"fl-inline\">A</span> the estimated switched polarization is</p><span class=\"fl-display\">\\Delta P_{\\rm sw}\\simeq\\frac{Q_{\\rm rev}-Q_{\\rm repeat}}{A}.</span><p>Check that leakage and charging backgrounds match between pulses. Image the domains before and after reversal at zero bias, confirm the polar structure by diffraction or spectroscopy, and compare loops across sweep rates, thicknesses, contacts and samples.</p><p><b>(d)</b> For a polar mode of mass <span class=\"fl-inline\">M</span> and frequency <span class=\"fl-inline\">\\omega_0</span>, the stiffness is <span class=\"fl-inline\">K=M\\omega_0^2</span>. At nearly fixed effective charge and mode density its static contribution scales as <span class=\"fl-inline\">1/\\omega_0^2</span>. Track softening and a rise in permittivity alongside a diffraction change as temperature crosses the transition. Anharmonic forces can stabilize finite order in the polar phase. A mode need not reach zero frequency at a first-order transition.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the defining switching property. Give an alternative origin of large capacitance. Explain what the single measurement leaves unresolved.</li><li><b>Part (b), 3 points.</b> Describe relative motion of the ionic sublattices. Explain why a polar unit cell can result. Relate domain orientation to the phase.</li><li><b>Part (c), 3 points.</b> Isolate a switching signal. Test independent domain or structure evidence. Vary the measurement conditions to expose artifacts.</li><li><b>Part (d), 3 points.</b> Connect softening to weaker restoring forces. Relate stiffness to dielectric strength. Test for a correlated change of crystal structure.</li></ul><h4>Alternative approach</h4><p>Piezoresponse imaging is acceptable if electrostatic imaging artifacts are addressed. Second-harmonic optical generation can support broken inversion symmetry but does not alone prove electrical switchability.</p><h4>Common errors</h4><p>Composition alone leaves the phase undetermined. A pulse subtraction assumes comparable backgrounds, so repeat it with different delays and check for trapped charge.</p>"
 },
 "FRQ-20": {
  "page": 55,
  "why": "<p><b>(a)</b> First scan frequency. A plateau above lattice resonances but below electronic transitions suggests an electronic background. Infrared absorption suggests a lattice mode. A relaxation that loses strength with increasing temperature at fixed density suggests rotation. For remanence or nonlinear loops, test reversible domain switching, leakage and interfaces. Vary crystal orientation, amplitude, thickness and contacts to distinguish the possibilities.</p><p><b>(b)</b> In dilute material use <span class=\"fl-inline\">\\chi_{\\rm el}\\simeq N\\alpha</span>. For independent permanent dipoles and for a harmonic ionic mode, respectively, the weak static contributions satisfy</p><span class=\"fl-display\">\\chi_{\\rm or}=\\frac{Np_0^2}{3\\epsilon_0 k_BT},\\qquad</span><span class=\"fl-display\">\\frac{P_{\\rm ion}}{E_{\\rm loc}}=\\frac{N(q^*)^2}{K}.</span><p>Here <span class=\"fl-inline\">N</span> counts the relevant responding units per volume. Test a crystal in principal directions using <span class=\"fl-inline\">P_i=\\epsilon_0\\sum_j\\chi_{ij}E_j</span>. For a candidate ferroelectric, compare the reversible branches with <span class=\"fl-inline\">E=a(T-T_c)P+bP^3</span> and test for retained switching separately.</p><p><b>(c)</b> Fit <span class=\"fl-inline\">\\kappa-1</span> against <span class=\"fl-inline\">N</span> in the dilute phase, verifying the vacuum intercept. For an isotropic nonpolar phase in the Lorentz model, invert the dense-medium relation at each measured density.</p><span class=\"fl-display\">\\alpha_{\\rm inferred}=\\frac{3}{N}\\frac{\\kappa-1}{\\kappa+2}.</span><p>Compare this value with the dilute slope at matched frequency and temperature. A systematic change may indicate molecular association, correlations or a failed local-field assumption. Spectroscopy can test for altered molecular structure.</p><p><b>(d)</b> Report a mechanism only when one parameter set explains magnitude, sign, scaling, characteristic frequency, controlled-variable dependence, and limiting behavior, and when a plausible competing mechanism fails at least one independent test. Include uncertainty, sample history, field convention, and the range over which linearity was verified.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Separate the fast electronic and lattice regimes. Identify a rotational signature. Distinguish a switching candidate from an interface artifact.</li><li><b>Part (b), 3 points.</b> State dilute electronic and orientation laws. Give the ionic scaling with a field convention. Use a symmetry-sensitive response and an independent test of switching.</li><li><b>Part (c), 3 points.</b> Calibrate dilute polarizability. Remove the predicted local-field correction. Test remaining discrepancies independently.</li><li><b>Part (d), 3 points.</b> Require quantitative agreement over several controls. Challenge a plausible competing explanation. Report uncertainties, field definitions and experimental range.</li></ul><h4>Alternative approach</h4><p>A tabular workflow earns full credit if every mechanism has both a positive signature and a falsification test. Modern impedance or spectroscopic methods may replace capacitance as long as the measured observable is mapped to polarization.</p><h4>Common errors</h4><p>A single plateau can include several mechanisms. Track density during a temperature scan and distinguish a molecule's local driving field from the measured bulk field.</p>"
 }
});
