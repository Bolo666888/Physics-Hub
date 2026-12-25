Feynman.add('2-15', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>For a planar loop, curl the fingers of the right hand in the current direction. The thumb gives the oriented normal. Multiplying the area vector by the current yields</p><span class=\"fl-display\">\\boldsymbol\\mu=IA\\hat{\\mathbf n}.</span><p>At fixed current the moment doubles if the enclosed area doubles.</p>",
  "other": {
   "B": "<p>Multiplying a field by area gives flux units. The loop can have a moment even with no external field.</p>",
   "C": "<p>Current divided by area has the units of current density and predicts a smaller moment for a larger loop.</p>",
   "D": "<p>This would align every moment with the external field independently of the orientation of the loop.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Forces on opposite sides of a loop form a couple. For angle <span class=\"fl-inline\">\\theta</span> between its moment and the field, the torque magnitude is <span class=\"fl-inline\">\\mu B\\sin\\theta</span>. Its direction turns the moment toward the field.</p><span class=\"fl-display\">\\boldsymbol\\tau=\\boldsymbol\\mu\\times\\mathbf B.</span><p>For a moment along <span class=\"fl-inline\">x</span> and a field along <span class=\"fl-inline\">y</span> the torque points along <span class=\"fl-inline\">z</span>.</p>",
  "other": {
   "B": "<p>The two vectors have different units, and their sum would lie in their plane.</p>",
   "C": "<p>The divergence of the magnetic field is a vanishing scalar. Torque is a vector and can be nonzero here.</p>",
   "D": "<p>Swapping the factors reverses the torque. For the example in the solution it would point along negative <span class=\"fl-inline\">z</span>.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>With a uniform <span class=\"fl-inline\">\\mathbf B</span>, factor the field out of the force integral for a steady loop current.</p><span class=\"fl-display\">\\mathbf F=I\\left(\\oint d\\boldsymbol\\ell\\right)\\times\\mathbf B=0.</span><p>The directed displacements sum to zero on a closed path. The forces act at different positions, however, so their moments can add.</p>",
  "other": {
   "A": "<p><span class=\"fl-inline\">IAB</span> has units of torque. A constant field gives no preferred side on which the loop experiences a larger translational force.</p>",
   "B": "<p>A segment perpendicular to the field feels a force of magnitude <span class=\"fl-inline\">IB\\,d\\ell</span> even when the total force vanishes.</p>",
   "D": "<p>In a uniform field the total force cancels. If the moment is also parallel to the field, the torque vanishes too.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 5,
  "why": "<p>Use the fixed-moment potential and choose zero energy at right angles.</p><span class=\"fl-display\">U_{\\rm mech}=-\\boldsymbol\\mu\\cdot\\mathbf B=-\\mu B\\cos\\theta.</span><p>At <span class=\"fl-inline\">\\theta=0</span> the cosine reaches its maximum, giving the lowest energy <span class=\"fl-inline\">-\\mu B</span>. A small tilt raises the energy.</p>",
  "other": {
   "B": "<p>Rotation from parallel to antiparallel changes the energy by <span class=\"fl-inline\">2\\mu B</span> for a nonzero moment and field.</p>",
   "C": "<p>At a right angle the potential is zero in this convention and the torque has maximum magnitude.</p>",
   "D": "<p>Opposite alignment gives zero torque but maximum energy. A small rotation away from that state lowers the energy.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 6,
  "why": "<p>Hold the dipole magnitude and orientation fixed while translating the small loop. Use <span class=\"fl-inline\">U_{\\rm mech}=-\\boldsymbol\\mu\\cdot\\mathbf B</span> and take its negative spatial gradient.</p><span class=\"fl-display\">\\mathbf F\\simeq\\nabla(\\boldsymbol\\mu\\cdot\\mathbf B).</span><p>For a moment fixed along <span class=\"fl-inline\">z</span>, the component <span class=\"fl-inline\">F_x</span> is <span class=\"fl-inline\">\\mu\\,\\partial_xB_z</span>.</p>",
  "other": {
   "B": "<p>A cross product of moment and field describes rotation, even in a uniform field where the net force is zero.</p>",
   "C": "<p>The dot product gives an energy scale. Taking a spatial derivative supplies the inverse length needed for a force.</p>",
   "D": "<p>Curl alone contains no dependence on the moment. A nonuniform field with zero curl can still exert a dipole force.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 7,
  "why": "<p>Reversing the current reverses the magnetic moment of a fixed loop. Simultaneously reversing the external field introduces a second minus sign.</p><span class=\"fl-display\">(-\\boldsymbol\\mu)\\times(-\\mathbf B)=\\boldsymbol\\mu\\times\\mathbf B.</span><p>Both the direction and magnitude of a nonzero torque are preserved.</p>",
  "other": {
   "A": "<p>The angle between the moment and field stays the same. A nonzero initial torque remains nonzero.</p>",
   "B": "<p>Both magnitudes are unchanged. Two sign reversals supply a positive factor of one.</p>",
   "C": "<p>Reversing just the current or just the field would reverse the torque. Here both reverse.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>A loop moment is current times area, so its SI units are <span class=\"fl-inline\">\\mathrm{A\\,m^2}</span>. The energy formula supplies a second check.</p><span class=\"fl-display\">\\frac{\\mathrm J}{\\mathrm T}=\\frac{\\mathrm{N\\,m}}{\\mathrm{N/(A\\,m)}}=\\mathrm{A\\,m^2}.</span>",
  "other": {
   "A": "<p>A tesla meter has units of force per current. It also occurs in the units of magnetic vector potential.</p>",
   "B": "<p>A joule per meter is a newton, the unit of force.</p>",
   "C": "<p>Charge per area is the unit of surface charge density and electric polarization.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 8,
  "why": "<p>Expand the external field about the center of a loop of size <span class=\"fl-inline\">d</span>. If the field varies over length <span class=\"fl-inline\">L</span>, successive spatial terms are generally suppressed by powers of <span class=\"fl-inline\">d/L</span>. For <span class=\"fl-inline\">d/L\\ll1</span> the dipole term captures the leading response unless symmetry makes it vanish.</p>",
  "other": {
   "A": "<p>If the field varies substantially across the loop, the neglected spatial moments can matter.</p>",
   "B": "<p>A uniform nonzero field is a particularly simple case where the dipole torque is exact.</p>",
   "C": "<p>Rapid changes can introduce induction and radiation effects. The spatial approximation depends on the loop size relative to field variation.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Power is the force component along the velocity times speed. For the magnetic part of the Lorentz force,</p><span class=\"fl-display\">P_B=q\\mathbf v\\cdot(\\mathbf v\\times\\mathbf B)=0.</span><p>The magnetic force can turn a trajectory without changing the speed of a point charge.</p>",
  "other": {
   "B": "<p>A moving charge with velocity across the field experiences a magnetic force of magnitude <span class=\"fl-inline\">|q|vB</span>.</p>",
   "C": "<p>An orbiting charge has kinetic energy even when its speed remains constant.</p>",
   "D": "<p>The electric and magnetic fields may have any relative orientation. The relevant perpendicularity involves the particle velocity.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 9,
  "why": "<p>Split a carrier's velocity into bulk motion <span class=\"fl-inline\">\\mathbf V</span> and drift <span class=\"fl-inline\">\\mathbf u</span>. Zero total magnetic power implies</p><span class=\"fl-display\">\\mathbf F_B\\cdot\\mathbf V=-\\mathbf F_B\\cdot\\mathbf u.</span><p>A moving wire can therefore receive mechanical power while the drift contribution has the opposite sign. Constraints transmit force to the wire and electric fields maintained by a source can sustain the current.</p>",
  "other": {
   "A": "<p>The magnetic force on a wire segment is proportional to its current. Motion need not interrupt that current.</p>",
   "C": "<p>For each carrier the dot product of its magnetic force with its full velocity is zero.</p>",
   "D": "<p>Mechanical output must be balanced by an energy change elsewhere, for instance electrical work from a current regulator.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>Take <span class=\"fl-inline\">\\theta</span> positive away from alignment and keep the moment fixed in the loop. The mechanical potential must give the restoring torque by a negative angular derivative.</p><span class=\"fl-display\">-\\frac{\\partial}{\\partial\\theta}(-\\mu B\\cos\\theta)=-\\mu B\\sin\\theta.</span><p>This selects <span class=\"fl-inline\">U_{\\rm mech}=-\\boldsymbol\\mu\\cdot\\mathbf B</span> up to an additive constant.</p>",
  "other": {
   "A": "<p>At fixed field and moment magnitudes this has no angular dependence and predicts no aligning torque.</p>",
   "C": "<p>The positive dot product gives the field interaction energy of prescribed currents. Using its negative derivative alone reverses the mechanical torque.</p>",
   "D": "<p>Dividing moment by field gives the wrong units for energy and misses the orientation.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 10,
  "why": "<p>Consider two maintained currents with changing mutual inductance <span class=\"fl-inline\">M</span> and fixed self-inductances. The field cross energy changes by <span class=\"fl-inline\">I_1I_2\\,dM</span>. Each source supplies this amount through the changing flux of the other loop. The remainder is available for mechanical work.</p><span class=\"fl-display\">dW_{\\rm mech}=2I_1I_2\\,dM-I_1I_2\\,dM</span><span class=\"fl-display\">=I_1I_2\\,dM=-dU_{\\rm mech}.</span><p>That is why the mechanical potential has the opposite geometry-dependent sign.</p>",
  "other": {
   "A": "<p>A sign difference between two energies comes from the work balance. Physical units cannot introduce such a sign.</p>",
   "B": "<p>Conservation applies to the whole apparatus. Electrical energy can enter or leave its mechanical part.</p>",
   "C": "<p>The energy contains a scalar product of fields. Reordering a vector cross product cannot account for source work.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 11,
  "why": "<p>Charging a linear capacitor at fixed geometry requires incremental work <span class=\"fl-inline\">V(q)\\,dq=(q/C)\\,dq</span>. Integrating gives</p><span class=\"fl-display\">U=\\int_0^Q\\frac qC\\,dq=\\frac{Q^2}{2C}.</span><p>Once isolated, the charge stays fixed during a displacement. The force follows from <span class=\"fl-inline\">-(\\partial U/\\partial x)_Q</span> with <span class=\"fl-inline\">C=C(x)</span>.</p>",
  "other": {
   "A": "<p>Charge times voltage has energy units. A second power of voltage gives an extra factor with dimensions.</p>",
   "C": "<p>The negative expression includes the effect of a voltage reservoir. The capacitor here is isolated.</p>",
   "D": "<p>This scales inversely with the square of the charge and has units of inverse energy.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 12,
  "why": "<p>At fixed <span class=\"fl-inline\">V</span> a capacitance change draws charge <span class=\"fl-inline\">dQ=V\\,dC</span> from the supply. The supply delivers <span class=\"fl-inline\">V\\,dQ=V^2dC</span>, while the stored energy increases by half that amount.</p><span class=\"fl-display\">U_{\\rm mech,V}=U_{\\rm field}-VQ</span><span class=\"fl-display\">=\\tfrac12 CV^2-CV^2=-\\tfrac12 CV^2.</span><p>The negative derivative predicts a force toward larger capacitance.</p>",
  "other": {
   "A": "<p>The product <span class=\"fl-inline\">CV</span> is the charge on the capacitor.</p>",
   "B": "<p>This counts only the energy stored in the field and leaves out the electrical work done as charge flows.</p>",
   "C": "<p>Holding <span class=\"fl-inline\">Q</span> fixed would generally change <span class=\"fl-inline\">V</span> during the motion, contradicting the prescribed voltage.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 12,
  "why": "<p>For the same path and rate-independent force, halving the speed halves the instantaneous mechanical power <span class=\"fl-inline\">P=\\mathbf F\\cdot\\mathbf v</span> at each position. The time spent in each segment doubles, leaving the work unchanged.</p><span class=\"fl-display\">W=\\int P\\,dt=\\int\\mathbf F\\cdot d\\mathbf r.</span>",
  "other": {
   "A": "<p>Power approaches zero as speed decreases, but the duration for a fixed displacement increases.</p>",
   "B": "<p>Doubling the time would double the work only at unchanged power. The power also changes here.</p>",
   "C": "<p>Half the power acts for twice as long. The two factors cancel in the time integral.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 13,
  "why": "<p>Define what can exchange energy with the moving part and what stays fixed. For example, varying capacitor spacing at fixed voltage includes source work, while at fixed charge no charge flows to a reservoir. These choices determine which potential to differentiate.</p>",
  "other": {
   "B": "<p>Source appearance gives no information about the electrical work it performs during displacement.</p>",
   "C": "<p>A single field value gives no variation with position or information about the controlling supply.</p>",
   "D": "<p>Coordinates affect how a derivative is written. They do not identify which energy exchanges are permitted.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 14,
  "why": "<p>For reciprocal loops, <span class=\"fl-inline\">\\Phi_{21}=MI_2</span> is the flux through loop 1 from loop 2 and <span class=\"fl-inline\">\\Phi_{12}=MI_1</span> is the reverse contribution. The mutual part of the total magnetic field energy is</p><span class=\"fl-display\">U_{12}=\\tfrac12(I_1\\Phi_{21}+I_2\\Phi_{12})</span><span class=\"fl-display\">=I_1\\Phi_{21}=MI_1I_2.</span><p>An ampere times a weber is a joule.</p>",
  "other": {
   "A": "<p>Flux divided by current has units of inductance. Multiplication by current is needed for energy.</p>",
   "B": "<p>The flux already supplies one power of the second current. An extra power of the first current spoils the bilinear dependence.</p>",
   "C": "<p>This has units of inverse inductance and becomes singular when the loops have zero linked flux.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 14,
  "why": "<p>Orient <span class=\"fl-inline\">C=\\partial S</span> by the right-hand rule relative to the surface normal. Stokes' theorem turns circulation of the potential into flux of its curl.</p><span class=\"fl-display\">\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf a</span><span class=\"fl-display\">=\\int_S\\mathbf B\\cdot d\\mathbf a.</span><p>Reversing both orientations changes the sign of both integrals.</p>",
  "other": {
   "B": "<p>Circulation of <span class=\"fl-inline\">\\mathbf B</span> would involve the flux of <span class=\"fl-inline\">\\nabla\\times\\mathbf B</span>, which generally differs from <span class=\"fl-inline\">\\mathbf A</span>.</p>",
   "C": "<p>A loop encircling nonzero magnetic flux has nonzero circulation of the vector potential.</p>",
   "D": "<p>A divergence is a local scalar with units of field here. The surface integral is a flux and depends on the whole surface.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 15,
  "why": "<p>Expand <span class=\"fl-inline\">\\mathbf j=\\mathbf j_1+\\mathbf j_2</span> and <span class=\"fl-inline\">\\mathbf A=\\mathbf A_1+\\mathbf A_2</span>. The cross contributions <span class=\"fl-inline\">\\int\\mathbf j_1\\cdot\\mathbf A_2\\,dV</span> and <span class=\"fl-inline\">\\int\\mathbf j_2\\cdot\\mathbf A_1\\,dV</span> are equal by reciprocity. Their half-sum counts the mutual interaction once. Linear buildup from zero also gives the half factor for self-energy.</p>",
  "other": {
   "B": "<p>All three spatial components can contribute to the dot product.</p>",
   "C": "<p>Every current element participates in the field. The factor corrects how contributions are summed.</p>",
   "D": "<p>The vector potential already gives the properly normalized magnetic field through its curl.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 15,
  "why": "<p>In vacuum substitute <span class=\"fl-inline\">\\mu_0\\mathbf j=\\nabla\\times\\mathbf B</span> into the source expression. Integrating by parts for localized sources with negligible boundary term gives</p><span class=\"fl-display\">U_B=\\frac{1}{2\\mu_0}\\int\\mathbf B\\cdot(\\nabla\\times\\mathbf A)\\,dV</span><span class=\"fl-display\">=\\int\\frac{B^2}{2\\mu_0}\\,dV.</span><p>The integrand is the nonnegative magnetic energy density.</p>",
  "other": {
   "A": "<p>This multiplies by permeability and uses only one field factor, giving the wrong dimensions.</p>",
   "B": "<p>The negative sign would make the stored vacuum field energy negative wherever <span class=\"fl-inline\">B</span> is nonzero.</p>",
   "C": "<p><span class=\"fl-inline\">B/\\mu_0</span> has units of amperes per meter. Another field factor is needed to obtain joules per cubic meter.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 16,
  "why": "<p>A linear inductor of fixed inductance has flux linkage <span class=\"fl-inline\">\\lambda=LI</span>. Increasing the current from zero requires work</p><span class=\"fl-display\">U(I)=\\int_0^I i\\,d\\lambda=\\int_0^I Li\\,di=\\tfrac12 LI^2.</span><p>Replacing <span class=\"fl-inline\">I</span> by <span class=\"fl-inline\">2I</span> multiplies the squared current by four.</p>",
  "other": {
   "A": "<p>The stored energy grows with current magnitude at fixed positive inductance.</p>",
   "B": "<p>The inductance stays fixed, while the field produced by the current changes.</p>",
   "C": "<p>Flux linkage doubles. The energy includes the current as another factor.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 17,
  "why": "<p>Expand the square of the summed field.</p><span class=\"fl-display\">|\\mathbf B_1+\\mathbf B_2|^2=B_1^2+B_2^2+2\\mathbf B_1\\cdot\\mathbf B_2.</span><p>Oppositely directed fields give a negative cross contribution. For instance, equal and opposite fields cancel exactly, leaving zero total energy density in that region.</p>",
  "other": {
   "A": "<p>Reversing one current changes the sign of the cross term even with constant positive permeability.</p>",
   "B": "<p>The full square is nonnegative. The mixed term can reduce the sum of the separate field energies.</p>",
   "D": "<p>If both currents vanish, their mutual term vanishes as well. Misaligned nonzero fields can give negative contributions.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 17,
  "why": "<p>The vector identity for <span class=\"fl-inline\">\\nabla\\cdot(\\mathbf A\\times\\mathbf B)</span> produces the surface term</p><span class=\"fl-display\">\\oint_{\\partial V}(\\mathbf A\\times\\mathbf B)\\cdot d\\mathbf a.</span><p>For localized sources in a decaying gauge, <span class=\"fl-inline\">|\\mathbf A|</span> and <span class=\"fl-inline\">|\\mathbf B|</span> fall fast enough that growth of the distant area cannot compensate. The integral vanishes in the infinite-volume limit.</p>",
  "other": {
   "A": "<p>If the vector potential were identically zero throughout space, its curl would also vanish everywhere.</p>",
   "C": "<p>A singular boundary current is unnecessary. The derivation places the far boundary beyond the localized current distribution.</p>",
   "D": "<p>Individual open surfaces can carry nonzero magnetic flux even when the surface term at infinity vanishes.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 18,
  "why": "<p>For a hysteretic material the field change on the return path differs from that on the outward path. A quasistatic cycle can dissipate energy per volume</p><span class=\"fl-display\">w_{\\rm loss}=\\left|\\oint\\mathbf H\\cdot d\\mathbf B\\right|.</span><p>A function of <span class=\"fl-inline\">B</span> alone returns to its original value after a cycle and cannot describe this loss or the material's history.</p>",
  "other": {
   "A": "<p>Magnetization can arise from microscopic currents. The issue is how the material responds to the field over time.</p>",
   "C": "<p>Vacuum permeability retains its SI dimensions in a calculation that includes matter.</p>",
   "D": "<p>The magnetic field remains a vector. Even a cycle along a single axis can exhibit hysteresis.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 19,
  "why": "<p>The vector potential is chosen so that <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span>. Taking its divergence immediately enforces the magnetic flux law because the divergence of any smooth curl is zero.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf B=\\nabla\\cdot(\\nabla\\times\\mathbf A)=0.</span>",
  "other": {
   "A": "<p>Divergence produces a scalar. A magnetic field has three vector components.</p>",
   "B": "<p>A changing vector potential contributes to the electric field through <span class=\"fl-inline\">-\\partial_t\\mathbf A</span>. A static potential can still have a nonzero curl.</p>",
   "C": "<p>The full gradient of a vector contains a matrix of derivatives. The curl combines particular antisymmetric differences to form a vector.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 19,
  "why": "<p>At any fixed time a smooth gradient contributes zero curl. Consequently</p><span class=\"fl-display\">\\nabla\\times(\\mathbf A+\\nabla\\chi)=\\nabla\\times\\mathbf A=\\mathbf B.</span><p>For a time-dependent <span class=\"fl-inline\">\\chi</span>, also set <span class=\"fl-inline\">\\phi'=\\phi-\\partial_t\\chi</span> to keep the electric field unchanged.</p>",
  "other": {
   "B": "<p>A magnetic field has different units from its potential, and adding a term with nonzero curl would change the field.</p>",
   "C": "<p>Multiplication by an arbitrary scalar does not preserve the curl. A varying multiplier also introduces a gradient term.</p>",
   "D": "<p>Taking the curl produces the magnetic field itself. Applying another curl generally gives a different vector.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 20,
  "why": "<p>The change under <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> is the line integral of a gradient. Begin and end at the same point <span class=\"fl-inline\">P</span>.</p><span class=\"fl-display\">\\oint_C\\nabla\\chi\\cdot d\\boldsymbol\\ell=\\chi(P)-\\chi(P)=0.</span><p>Single-valuedness makes both endpoint values agree even when the loop surrounds an excluded region.</p>",
  "other": {
   "A": "<p>The magnetic field already stays fixed because the curl of the added gradient vanishes.</p>",
   "B": "<p>A closed path can pass through points with nonzero vector potential. The added gradient integrates to zero along it.</p>",
   "D": "<p>A nonconstant function such as <span class=\"fl-inline\">\\chi=x^2</span> gives a perfectly valid smooth gauge change.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 20,
  "why": "<p>For an oriented path from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span>, integrating <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> gives</p><span class=\"fl-display\">\\int_P^Q(\\mathbf A'-\\mathbf A)\\cdot d\\boldsymbol\\ell=\\chi(Q)-\\chi(P).</span><p>Two open paths with the same endpoints acquire the same extra term, so their difference is invariant.</p>",
  "other": {
   "A": "<p>Integrating the potential along a path has units of magnetic flux. A gauge change supplies no energy factor.</p>",
   "B": "<p>A straight segment parallel to a nonzero constant vector potential gives a nonzero integral.</p>",
   "D": "<p>Choosing <span class=\"fl-inline\">\\chi=x</span> for endpoints at different <span class=\"fl-inline\">x</span> coordinates gives a nonzero change.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 21,
  "why": "<p>In the Coulomb gauge <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>, the magnetostatic equation <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j</span> reduces to <span class=\"fl-inline\">-\\nabla^2\\mathbf A=\\mu_0\\mathbf j</span>. Apply the three-dimensional Poisson solution to each component with decay at infinity.</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,dV'.</span><p>Each source element contributes along its current direction with inverse-distance weight.</p>",
  "other": {
   "B": "<p>The divergence of a steady current is zero and scalar. The vector potential need not vanish.</p>",
   "C": "<p>A volume integral of squared field is a scalar related to stored energy and lacks any current direction.</p>",
   "D": "<p>A purely local proportionality would predict zero potential everywhere outside the current region, missing contributions from distant sources.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 22,
  "why": "<p>For a uniform field <span class=\"fl-inline\">B_0\\hat{\\mathbf z}</span> one can use <span class=\"fl-inline\">\\mathbf A=B_0(-y,x,0)/2</span>. The potential vanishes on the axis but</p><span class=\"fl-display\">B_z=\\partial_xA_y-\\partial_yA_x=B_0.</span><p>Values restricted to the axis miss the transverse derivatives. When symmetry simplifies a direct field calculation it can save this extra work.</p>",
  "other": {
   "A": "<p>A regular vector potential can exist at the symmetry point. Its value there alone gives no spatial derivatives.</p>",
   "C": "<p>General magnetic fields can have several components. A particular geometry may single out one on an axis.</p>",
   "D": "<p>Smooth gauge transformations are compatible with differentiation. Their gradient contributions cancel in the curl.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 22,
  "why": "<p>Choose <span class=\"fl-inline\">\\chi=\\mathbf c\\cdot\\mathbf r</span> with constant <span class=\"fl-inline\">\\mathbf c</span>. Locally the transformation adds <span class=\"fl-inline\">\\mathbf c</span> to <span class=\"fl-inline\">\\mathbf A</span> while leaving <span class=\"fl-inline\">\\mathbf B</span> unchanged. A single point value can therefore depend on convention even when the measured fields and loop phases agree.</p>",
  "other": {
   "A": "<p>Outside a current distribution, the potential can vary with position and can have nonzero circulation.</p>",
   "B": "<p>The field is the curl of the potential. A vector and its spatial derivatives are distinct data.</p>",
   "D": "<p>The potential enters the Hamiltonian and helps determine interference phases through gauge-invariant combinations.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 23,
  "why": "<p>An ideal excluded flux tube leaves an accessible region with <span class=\"fl-inline\">\\nabla\\times\\mathbf A=0</span> locally. A loop that links the tube has no spanning disk wholly within that region. For a circle enclosing the flux <span class=\"fl-inline\">\\Phi</span> once,</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=2\\pi r\\frac{\\Phi}{2\\pi r}=\\Phi.</span><p>A nonzero result is compatible with zero local field along the path.</p>",
  "other": {
   "A": "<p>The obstruction concerns paths in space and is independent of the numerical value of vacuum permeability.</p>",
   "B": "<p>A smooth single-valued gauge still leaves the closed integral invariant. The hole changes which paths can be contracted.</p>",
   "D": "<p>The field can be exactly zero throughout the accessible exterior. The enclosed flux lies in the excluded region.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 24,
  "why": "<p>For a spinless particle the kinetic momentum is <span class=\"fl-inline\">\\boldsymbol\\pi=\\mathbf p-q\\mathbf A</span>. Write the kinetic energy as <span class=\"fl-inline\">\\boldsymbol\\pi^2/(2m)</span> and add the electric potential energy.</p><span class=\"fl-display\">H=\\frac{(\\mathbf p-q\\mathbf A)^2}{2m}+q\\phi.</span><p>In the quantum Hamiltonian <span class=\"fl-inline\">\\mathbf p=-i\\hbar\\nabla</span> acts on the factors to its right.</p>",
  "other": {
   "B": "<p>A dot product of vector potential with field leaves out the particle momentum and the scalar potential.</p>",
   "C": "<p>The product <span class=\"fl-inline\">qB</span> has units of mass per time. Minimal coupling changes the momentum in the kinetic term.</p>",
   "D": "<p>This expression fails the free-particle limit when the potentials vanish and is singular at zero charge.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 24,
  "why": "<p>Start from <span class=\"fl-inline\">L=mv^2/2+q\\mathbf A\\cdot\\mathbf v-q\\phi</span>. The derivative with respect to velocity gives</p><span class=\"fl-display\">\\mathbf p=\\frac{\\partial L}{\\partial\\mathbf v}=m\\mathbf v+q\\mathbf A.</span><p>Subtracting <span class=\"fl-inline\">q\\mathbf A</span> leaves the kinetic momentum. The sign of the particle's charge is already contained in <span class=\"fl-inline\">q</span>.</p>",
  "other": {
   "A": "<p><span class=\"fl-inline\">\\mathbf A</span> must be multiplied by charge before it can be combined with momentum. The subtraction is reversed as well.</p>",
   "B": "<p>A magnetic field enters the Lorentz force. Multiplying by charge alone does not give momentum.</p>",
   "D": "<p>A neutral free particle still has kinetic momentum equal to its canonical momentum. Multiplication by <span class=\"fl-inline\">q</span> would erase it.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 25,
  "why": "<p>The vector interaction contributes <span class=\"fl-inline\">q\\mathbf A\\cdot\\mathbf v</span> to the Lagrangian. Integrate in time and use <span class=\"fl-inline\">\\mathbf v\\,dt=d\\boldsymbol\\ell</span>. The action divided by <span class=\"fl-inline\">\\hbar</span> gives</p><span class=\"fl-display\">\\Delta\\varphi_A=\\frac q\\hbar\\int_C\\mathbf A\\cdot d\\boldsymbol\\ell.</span><p>For an open path this is one gauge-dependent contribution to a complete phase.</p>",
  "other": {
   "A": "<p>A line integral of <span class=\"fl-inline\">\\mathbf B</span> is a circulation of field. The magnetic flux relation uses the circulation of <span class=\"fl-inline\">\\mathbf A</span>.</p>",
   "C": "<p>A squared potential would give the same integral for a reversed path at the same speed in a static field. The vector term changes sign.</p>",
   "D": "<p>The divergence can vanish in Coulomb gauge even when two paths acquire different magnetic phases.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 25,
  "why": "<p>The scalar potential contributes potential energy <span class=\"fl-inline\">q\\phi</span> and hence a term <span class=\"fl-inline\">-q\\phi</span> to the Lagrangian. In the phase <span class=\"fl-inline\">S/\\hbar</span> this gives</p><span class=\"fl-display\">\\Delta\\varphi_\\phi=-\\frac q\\hbar\\int\\phi(\\mathbf r(t),t)\\,dt.</span><p>A constant potential for duration <span class=\"fl-inline\">T</span> gives the phase <span class=\"fl-inline\">-q\\phi T/\\hbar</span>.</p>",
  "other": {
   "A": "<p>The electric potential enters the action linearly. Squaring it also removes the effect of its sign.</p>",
   "C": "<p>The scalar term accumulates with time spent at each potential. A stationary particle can acquire it while traversing no distance.</p>",
   "D": "<p>A positive potential energy enters the Lagrangian with a minus sign. This choice would reverse the time phase.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 26,
  "why": "<p>Subtract the phase of path 2 from that of path 1 between the same endpoints. This joins path 1 to the reverse of path 2, forming an oriented loop <span class=\"fl-inline\">C</span>. For static flux, Stokes' theorem gives</p><span class=\"fl-display\">\\Delta\\varphi_A=\\frac q\\hbar\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\frac{q\\Phi_B}{\\hbar}\\pmod{2\\pi}.</span><p>The flux sign uses the orientation of this loop.</p>",
  "other": {
   "A": "<p>The phase should approach zero with the flux. This reciprocal expression diverges there.</p>",
   "C": "<p>A squared field loses the sign of the flux and gives a local expression instead of a loop contribution.</p>",
   "D": "<p>The phase must be dimensionless. The product of charge and flux already has units of action, so divide it by <span class=\"fl-inline\">\\hbar</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 26,
  "why": "<p>A complete fringe period requires a phase change of magnitude <span class=\"fl-inline\">2\\pi</span>. Set the magnetic phase change equal to that value.</p><span class=\"fl-display\">\\frac{|q|\\,|\\Delta\\Phi|}{\\hbar}=2\\pi,\\qquad</span><span class=\"fl-display\">|\\Delta\\Phi|=\\frac{2\\pi\\hbar}{|q|}=\\frac{h}{|q|}.</span><p>A doubly charged particle therefore has half the flux period of a singly charged particle.</p>",
  "other": {
   "A": "<p>This has units of inverse magnetic flux and gives the reciprocal of a period.</p>",
   "C": "<p>A larger charge accumulates more phase per unit flux, so the required flux period decreases with charge magnitude.</p>",
   "D": "<p>A change of <span class=\"fl-inline\">\\hbar/|q|</span> gives a phase shift of one radian. A complete period requires <span class=\"fl-inline\">2\\pi</span> radians.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 27,
  "why": "<p>In the magnetic Aharonov–Bohm arrangement the paths pass on opposite sides of a shielded flux region. Even with <span class=\"fl-inline\">\\mathbf B=0</span> on the paths, their closed vector-potential integral can equal a nonzero enclosed flux. Recombination converts the relative phase into a measurable fringe displacement for generic flux.</p>",
  "other": {
   "A": "<p>An absolute point value of <span class=\"fl-inline\">\\mathbf A</span> can be changed by a gauge transformation with no change in the interference pattern.</p>",
   "B": "<p>The field can be confined to the region inaccessible to both paths, avoiding ordinary magnetic deflection along them.</p>",
   "D": "<p>Coherent amplitudes supply the interference term. Adding incoherent probabilities loses sensitivity to their relative phase.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 28,
  "why": "<p>Compare two static settings after transients have died away. For a linear solenoid, reversing the current changes <span class=\"fl-inline\">\\Phi_B</span> to <span class=\"fl-inline\">-\\Phi_B</span>. With charge and path orientation fixed,</p><span class=\"fl-display\">\\Delta\\varphi_A(-\\Phi_B)=-\\Delta\\varphi_A(\\Phi_B).</span><p>The signed shift reverses. Periodicity can make the two observed patterns coincide at special fluxes.</p>",
  "other": {
   "A": "<p>An electron retains charge <span class=\"fl-inline\">-e</span> when an external current is reversed.</p>",
   "B": "<p>At general flux the fringe position changes. A coincident pattern is possible for special phase differences modulo <span class=\"fl-inline\">2\\pi</span>.</p>",
   "D": "<p>The new flux has the same magnitude as before. Reversal alone does not remove the phase contribution.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 28,
  "why": "<p>For <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> and <span class=\"fl-inline\">\\phi'=\\phi-\\partial_t\\chi</span>, multiply the state by a phase,</p><span class=\"fl-display\">\\psi'=e^{iq\\chi/\\hbar}\\psi.</span><p>The modulus is unchanged. Differentiating the phase produces a term <span class=\"fl-inline\">q\\nabla\\chi</span> that cancels the extra potential in <span class=\"fl-inline\">-i\\hbar\\nabla-q\\mathbf A'</span>. The probability current is therefore unchanged too.</p>",
  "other": {
   "B": "<p>A change of potentials representing the same fields leaves the particle mass unchanged.</p>",
   "C": "<p>The phase multiplier has unit magnitude, which preserves <span class=\"fl-inline\">|\\psi|^2</span> at every point.</p>",
   "D": "<p>Phase multiplication is invertible. It preserves the original nodes without creating a zero state.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 29,
  "why": "<p>In the small-deflection limit, the speed across the strip stays close to <span class=\"fl-inline\">v</span>, so the transit time is <span class=\"fl-inline\">w/v</span>. Project the force along the direction of <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> and retain the sign of <span class=\"fl-inline\">q</span>.</p><span class=\"fl-display\">\\Delta p_\\perp\\simeq qvB\\,\\frac wv=qBw.</span><p>For paths separated transversely by <span class=\"fl-inline\">dy</span>, the flux difference has magnitude <span class=\"fl-inline\">Bw\\,|dy|</span>. The phase gradient multiplied by <span class=\"fl-inline\">\\hbar</span> gives the same impulse magnitude.</p>",
  "other": {
   "A": "<p>A magnetic field can turn the momentum even though it does no work on the charge.</p>",
   "C": "<p>A wider strip increases the time spent in the field. Dividing by width predicts the opposite trend.</p>",
   "D": "<p>Force times width has units of energy. For impulse the transit time supplies another factor of <span class=\"fl-inline\">1/v</span>.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 29,
  "why": "<p>Insert <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> into Faraday's law. This gives <span class=\"fl-inline\">\\nabla\\times(\\mathbf E+\\partial_t\\mathbf A)=0</span>. Locally, the quantity in parentheses is a negative gradient.</p><span class=\"fl-display\">\\mathbf E=-\\nabla\\phi-\\frac{\\partial\\mathbf A}{\\partial t}.</span><p>Both terms must transform together under a time-dependent gauge change.</p>",
  "other": {
   "A": "<p>A time derivative of a scalar remains scalar and has units of potential per time.</p>",
   "C": "<p>The curl of the vector potential is the magnetic field.</p>",
   "D": "<p>A pure scalar gradient cannot produce the circulation associated with changing magnetic flux.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a fixed loop the electric circulation equals the negative rate of change of magnetic flux.</p><span class=\"fl-display\">\\oint_C\\mathbf E\\cdot d\\boldsymbol\\ell=-\\frac{d}{dt}\\int_S\\mathbf B\\cdot d\\mathbf a.</span><p>Applying Stokes' theorem for arbitrary fixed surfaces yields <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. The minus sign sets the induced circulation relative to the changing flux.</p>",
  "other": {
   "A": "<p>A constant magnetic field can be present with zero electric circulation. Its rate of change is what enters this law.</p>",
   "B": "<p>Charge density divided by <span class=\"fl-inline\">\\epsilon_0</span> is the divergence of the electric field, a scalar.</p>",
   "C": "<p>The current density enters the magnetic curl equation. Faraday's law relates electric curl to magnetic induction.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 31,
  "why": "<p>In vacuum the complete equation is</p><span class=\"fl-display\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j+\\mu_0\\epsilon_0\\partial_t\\mathbf E.</span><p>Take the divergence. The left side vanishes and Gauss's law converts the last term to <span class=\"fl-inline\">\\mu_0\\partial_t\\rho</span>. The result <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j+\\partial_t\\rho=0</span> is precisely charge conservation.</p>",
  "other": {
   "A": "<p>Charge density times field is an electric force density.</p>",
   "B": "<p>This is a scalar magnetic energy density. The curl equation requires a vector with units of field per length.</p>",
   "D": "<p>The negative potential gradient contributes to the electric field but contains no time derivative to account for charge accumulation.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 31,
  "why": "<p>The static conversion uses <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j</span> and a vanishing remote surface term. Dynamics adds displacement current and allows energy to flow through a boundary. A radiation pulse propagating in vacuum can have positive field energy in a region where <span class=\"fl-inline\">\\mathbf j=0</span> throughout.</p>",
  "other": {
   "A": "<p>Time-dependent scalar and vector potentials are valid and together determine the fields.</p>",
   "B": "<p>The factor of one half is dimensionless. Changing time units cannot restore the missing field dynamics.</p>",
   "D": "<p>Steady currents can be nonzero and produce time-independent magnetic fields.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 32,
  "why": "<p>In a plane wave in vacuum the fields are transverse and <span class=\"fl-inline\">E=cB</span>. Electric and magnetic terms therefore contribute equally to the instantaneous energy density.</p><span class=\"fl-display\">u=\\frac{\\epsilon_0E^2}{2}+\\frac{B^2}{2\\mu_0}=\\epsilon_0E^2,</span><span class=\"fl-display\">\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0},\\qquad |\\mathbf S|=cu.</span><p>A nonzero traveling wave transports energy on average through a region free of charges and currents.</p>",
  "other": {
   "A": "<p>The magnetic field varies in time, requiring nonzero electric curl over parts of the cycle.</p>",
   "B": "<p>An electrostatic potential alone cannot generate a traveling field with time-dependent magnetic flux.</p>",
   "D": "<p>The absence of local sources removes the work term <span class=\"fl-inline\">\\mathbf j\\cdot\\mathbf E</span> there. Energy can still enter and leave the region.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 32,
  "why": "<p>The transit time across a device of size <span class=\"fl-inline\">L</span> in vacuum is <span class=\"fl-inline\">L/c</span>. For angular frequency <span class=\"fl-inline\">\\omega</span> the phase changes during transit by</p><span class=\"fl-display\">\\eta=\\frac{\\omega L}{c}=\\frac{2\\pi L}{\\lambda}.</span><p>A small phase difference supports neglecting propagation delay across the device. The size of any induction or displacement-current term still needs its own check.</p>",
  "other": {
   "B": "<p>Slow variation can leave appreciable time derivatives, especially in an induction measurement.</p>",
   "C": "<p>A static field near a small coil can vary sharply in space even when <span class=\"fl-inline\">\\eta=0</span>.</p>",
   "D": "<p>The ratio compares propagation time with a classical oscillation scale and contains no quantum criterion.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 33,
  "why": "<p>Evaluate both fields at the charge's position and at the current time. The classical force law retains the same form for steady and varying fields.</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>The field equations must still include induction and displacement current where applicable.</p>",
  "other": {
   "A": "<p>Time-dependent vector potentials can contribute an extra term <span class=\"fl-inline\">-\\partial_t\\mathbf A</span>.</p>",
   "C": "<p>Changing magnetic flux produces a circulating electric field by Faraday's law.</p>",
   "D": "<p>This omits the time-dependent electric contribution needed, for example, in the gap of a charging capacitor.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 34,
  "why": "<p>First specify which currents are maintained and what boundaries and sources supply energy. Compare the transit time with the time scale of the drive and estimate the terms to be neglected. After solving, check the boundary conditions, energy balance, gauge independence of observables and the static limit.</p>",
  "other": {
   "A": "<p>Fields can have the right units while failing the required boundary conditions at every point.</p>",
   "B": "<p>A snapshot of field lines gives no bound on the rate of change of their sources.</p>",
   "C": "<p>Holding current fixed can involve source work. An energy derivative without the constraint can predict the wrong sign of force.</p>"
  }
 },
 "FRQ-01": {
  "page": 35,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">d\\mathbf F=I\\,d\\boldsymbol\\ell\\times\\mathbf B</span>. The current flows along <span class=\"fl-inline\">+y</span> on the right side at <span class=\"fl-inline\">x=a/2</span>, so that side feels</p><span class=\"fl-display\">\\mathbf F_R=IbB(\\cos\\theta\\,\\hat{\\mathbf x}-\\sin\\theta\\,\\hat{\\mathbf z}).</span><p>The left side feels <span class=\"fl-inline\">-\\mathbf F_R</span>. Their opposite <span class=\"fl-inline\">z</span> forces act at different <span class=\"fl-inline\">x</span> coordinates and form the couple. The forces on the two sides of length <span class=\"fl-inline\">a</span> lie along a common <span class=\"fl-inline\">y</span> line through their midpoints.</p><p><b>(b)</b> The two active components have magnitude <span class=\"fl-inline\">IbB\\sin\\theta</span> and lever arms <span class=\"fl-inline\">a/2</span>. Both turn the loop toward positive <span class=\"fl-inline\">y</span> rotation.</p><span class=\"fl-display\">|\\boldsymbol\\tau|=2\\frac a2IbB\\sin\\theta=IabB\\sin\\theta.</span><p>Using <span class=\"fl-inline\">\\boldsymbol\\mu=Iab\\hat{\\mathbf z}</span> gives <span class=\"fl-inline\">\\boldsymbol\\tau=\\boldsymbol\\mu\\times\\mathbf B</span>. For any other in-plane field projection, the two transverse components contribute by superposition to the same vector law.</p><p><b>(c)</b> For nonzero current and field, equilibrium occurs at <span class=\"fl-inline\">\\theta=0</span> or <span class=\"fl-inline\">\\pi</span>. The mechanical potential <span class=\"fl-inline\">U=-\\mu B\\cos\\theta</span> has curvature <span class=\"fl-inline\">\\mu B\\cos\\theta</span>. It is positive at parallel alignment and negative at antiparallel alignment, so the former is stable and the latter unstable. The torque magnitude peaks at <span class=\"fl-inline\">\\pi/2</span>.</p><p><b>(d)</b> Closed-loop displacement sums to zero. For uniform field,</p><span class=\"fl-display\">\\mathbf F_{\\rm net}=I\\left(\\oint d\\boldsymbol\\ell\\right)\\times\\mathbf B=0.</span><p>Torque instead sums <span class=\"fl-inline\">\\mathbf r\\times d\\mathbf F</span>. For a pair <span class=\"fl-inline\">\\mathbf F,-\\mathbf F</span> it equals <span class=\"fl-inline\">(\\mathbf r_1-\\mathbf r_2)\\times\\mathbf F</span>, which can be nonzero. Translation can therefore cancel while rotation remains.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply the wire-force law. Identify the directions on opposite sides. Identify the separated force components.</li><li><b>Part (b), 3 points.</b> Combine both lever arms. Obtain the angular dependence. Express the vector torque using the moment.</li><li><b>Part (c), 3 points.</b> Find the torque zeros. Use energy or a perturbation to test stability. Classify both orientations.</li><li><b>Part (d), 3 points.</b> Show vector force cancellation. Include the position dependence of torque. Explain the nonzero couple.</li></ul><h4>Alternative approach</h4><p>A direct virtual-work derivation of torque is acceptable if the segment-force origin and zero net force are also explained.</p><h4>Common errors</h4><p>Measuring the angle from the plane instead of the normal interchanges sine and cosine. A zero torque does not by itself imply stability.</p>"
 },
 "FRQ-02": {
  "page": 36,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\theta</span> increase away from parallel alignment. For fixed current the magnetic torque in this coordinate is <span class=\"fl-inline\">\\tau_\\theta=-\\mu B\\sin\\theta</span>. Use <span class=\"fl-inline\">\\tau_\\theta=-dU_{\\rm mech}/d\\theta</span> to obtain</p><span class=\"fl-display\">U_{\\rm mech}(\\theta)=\\int\\mu B\\sin\\theta\\,d\\theta</span><span class=\"fl-display\">=-\\mu B\\cos\\theta+C.</span><p>Choose <span class=\"fl-inline\">C=0</span> so the energy vanishes at a right angle.</p><p><b>(b)</b> In reversible quasistatic rotation the external torque balances the magnetic one. The required mechanical work is</p><span class=\"fl-display\">W_{\\rm ext}=U_{\\rm mech}(\\pi/2)-U_{\\rm mech}(0)</span><span class=\"fl-display\">=0-(-\\mu B)=+\\mu B.</span><p>The magnetic torque does work <span class=\"fl-inline\">-\\mu B</span> during this rotation.</p><p><b>(c)</b> Rotation changes the magnetic flux linked by the loop. Maintaining current can require electrical work by both its regulator and the source of the applied field. The reduced potential predicts mechanical work under this constraint. Total energy accounting also includes the sources, self-energies and mutual field energy.</p><p><b>(d)</b> At <span class=\"fl-inline\">\\theta=\\pi/2</span> the dot product vanishes but the cross product is maximal. Reversing current at fixed geometry reverses <span class=\"fl-inline\">\\boldsymbol\\mu</span> and therefore the torque. On release, the initial angular acceleration reverses. The new moment tends toward alignment with the field, so the original current-defined normal tends toward antiparallel alignment. Without damping the loop may overshoot.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the torque sign. Integrate the negative torque. Set a consistent energy reference.</li><li><b>Part (b), 3 points.</b> Use the quasistatic work relation. Evaluate both endpoints. Give the sign and magnitude of external work.</li><li><b>Part (c), 3 points.</b> Identify the current constraint. Explain the induced electrical exchange. Distinguish the reduced potential from total energy.</li><li><b>Part (d), 3 points.</b> Recognize the nonzero perpendicular torque. Apply reversal to the moment. Predict the initial motion and preferred alignment.</li></ul><h4>Alternative approach</h4><p>A sign convention with generalized torque defined oppositely is acceptable if it yields the same stable orientation and work magnitude.</p><h4>Common errors</h4><p>The additive constant in the potential cannot affect work differences. A zero value at the release angle does not imply a zero derivative there.</p>"
 },
 "FRQ-03": {
  "page": 37,
  "why": "<p><b>(a)</b> Take the loop in the <span class=\"fl-inline\">xy</span> plane, width <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">x</span>, length <span class=\"fl-inline\">b</span> along <span class=\"fl-inline\">y</span> and current along <span class=\"fl-inline\">+y</span> on the right. Let the external field at the loop be <span class=\"fl-inline\">B(x)\\hat{\\mathbf z}</span>. The two sides parallel to <span class=\"fl-inline\">y</span> experience oppositely directed magnetic forces along <span class=\"fl-inline\">x</span>. Adding them gives</p><span class=\"fl-display\">F_x=Ib[B(x+a/2)-B(x-a/2)].</span><p>For a slowly varying field the bracket is <span class=\"fl-inline\">aB'(x)+O(a^3)</span>. Thus <span class=\"fl-inline\">F_x\\simeq IabB'(x)=\\mu B'(x)</span>.</p><p><b>(b)</b> At fixed moment and orientation, the reduced potential is <span class=\"fl-inline\">U_{\\rm mech}(x)=-\\mu B(x)</span>. Its negative derivative is</p><span class=\"fl-display\">F_x=-\\frac{dU_{\\rm mech}}{dx}=\\mu\\frac{dB}{dx}.</span><p>A fixed aligned moment accelerates toward the stronger field unless constrained by an external force.</p><p><b>(c)</b> The magnetic force does mechanical work along the path. For constant <span class=\"fl-inline\">\\mu</span>,</p><span class=\"fl-display\">W_{\\rm mech}=\\int_{x_1}^{x_2}F_x\\,dx</span><span class=\"fl-display\">=\\mu[B(x_2)-B(x_1)]=-\\Delta U_{\\rm mech}.</span><p>This is the work on the moving loop. The regulator also exchanges electrical energy as the linked flux changes.</p><p><b>(d)</b> The loop must be small compared with the field-variation length, rigid, slowly moved, and maintained at fixed current and orientation. A large loop requires integrating the actual field over segments or adding higher multipoles; a rapidly moved loop requires induction and dynamics.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the geometry and signs. Subtract the two segment forces. Expand to leading dipole order.</li><li><b>Part (b), 3 points.</b> Use the fixed-moment potential. Take its negative derivative. Interpret the force direction.</li><li><b>Part (c), 3 points.</b> Integrate along the displacement. Evaluate the field difference. Relate mechanical work to the reduced potential.</li><li><b>Part (d), 3 points.</b> State the separation of length scales. Specify the maintained quantities and slow motion. Give a correction when an assumption fails.</li></ul><h4>Alternative approach</h4><p>A vector derivation starts with <span class=\"fl-inline\">\\mathbf F\\simeq\\nabla(\\boldsymbol\\mu\\cdot\\mathbf B)</span> and recovers the same <span class=\"fl-inline\">x</span> component for the chosen orientation.</p><h4>Common errors</h4><p>A uniform external field gives zero force even for a large nonzero moment. A varying induced moment requires its own energy analysis.</p>"
 },
 "FRQ-04": {
  "page": 38,
  "why": "<p><b>(a)</b> For a carrier of charge <span class=\"fl-inline\">q</span> and full velocity <span class=\"fl-inline\">\\mathbf v_c</span>, the magnetic term in the Lorentz force is <span class=\"fl-inline\">q\\mathbf v_c\\times\\mathbf B</span>. Its instantaneous power is</p><span class=\"fl-display\">P_B=q\\mathbf v_c\\cdot(\\mathbf v_c\\times\\mathbf B)=0.</span><p>The force can change the momentum direction while leaving the kinetic energy unchanged.</p><p><b>(b)</b> Write <span class=\"fl-inline\">\\mathbf v_c=\\mathbf V+\\mathbf u</span>, the sum of bulk wire velocity and drift relative to the wire. The identity in part (a) becomes</p><span class=\"fl-display\">\\mathbf F_B\\cdot\\mathbf V=-\\mathbf F_B\\cdot\\mathbf u.</span><p>The magnetic force can have a component along the wire's bulk motion. Constraints transmit this force to the lattice. The opposite contribution along the drift is balanced by electrical forces sustaining the current.</p><p><b>(c)</b> In this geometry <span class=\"fl-inline\">F=ILB</span> and the motional emf has magnitude <span class=\"fl-inline\">BLv</span>. The mechanical and electrical powers have matching magnitudes,</p><span class=\"fl-display\">|P_{\\rm mech}|=ILBv=I|\\mathcal E_{\\rm mot}|.</span><p>For motion along the magnetic force, the source supplies the mechanical output. For forced motion against it, the ideal source absorbs energy, assuming constant stored energy.</p><p><b>(d)</b> With resistance <span class=\"fl-inline\">R</span> include heating at <span class=\"fl-inline\">I^2R</span>. Taking source delivery and mechanical output as positive, the circuit balance, with other losses absent, is</p><span class=\"fl-display\">P_{\\rm src}=P_{\\rm mech}+I^2R+\\frac{dU_{\\rm stored}}{dt}.</span><p>The regulator adjusts its voltage to maintain current. The point-charge magnetic power remains zero throughout.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the magnetic force. Use the full carrier velocity. Prove the scalar product vanishes.</li><li><b>Part (b), 3 points.</b> Decompose the velocity. Relate bulk and drift contributions. Explain the transfer through constraints and electric fields.</li><li><b>Part (c), 3 points.</b> Compute the mechanical power. Relate motional emf to electrical power. State the direction of exchange.</li><li><b>Part (d), 3 points.</b> Add Joule heating. Include changes of stored energy. Explain what adjusts under current regulation.</li></ul><h4>Alternative approach</h4><p>A moving-rod motional-emf derivation earns credit if the carrier and lattice forces and source sign are explained.</p><h4>Common errors</h4><p>A zero scalar product with the full carrier velocity leaves room for nonzero mechanical power of the wire. The sign of motor or generator power depends on the direction of motion.</p>"
 },
 "FRQ-05": {
  "page": 39,
  "why": "<p><b>(a)</b> Choose oriented current paths, and orient each flux surface by the right-hand rule. In a linear reciprocal medium the mutual inductance <span class=\"fl-inline\">M</span> is signed and common to the two relations.</p><span class=\"fl-display\">\\Phi_{21}=MI_2,\\qquad \\Phi_{12}=MI_1,</span><span class=\"fl-display\">U_{12}=I_1\\Phi_{21}=I_2\\Phi_{12}=MI_1I_2.</span><p>The two products represent the same pair of circuits and must be counted once.</p><p><b>(b)</b> Let the loops remain rigid in vacuum so their self-inductances stay fixed. A displacement changes <span class=\"fl-inline\">M</span>, inducing emf <span class=\"fl-inline\">-d\\Phi/dt</span> in each circuit. To maintain the currents, the supplies oppose these emfs. Their combined work delivered is</p><span class=\"fl-display\">dW_{\\rm src}=I_1\\,d\\Phi_{21}+I_2\\,d\\Phi_{12}</span><span class=\"fl-display\">=2I_1I_2\\,dM.</span><p>A negative result means the regulators absorb energy.</p><p><b>(c)</b> Only the mutual term of the stored energy varies in this example. The rest of the source work goes into mechanical output.</p><span class=\"fl-display\">dW_{\\rm mech}=dW_{\\rm src}-dU_B=I_1I_2\\,dM.</span><p>Thus <span class=\"fl-inline\">U_{\\rm mech}=-MI_1I_2+C</span> generates the magnetic force by its negative derivative at fixed currents. For a small loop in an approximately uniform field this gives <span class=\"fl-inline\">-\\boldsymbol\\mu\\cdot\\mathbf B</span> up to a constant. The stored cross term is still <span class=\"fl-inline\">+MI_1I_2</span>, which can have either sign.</p><p><b>(d)</b> For a reversible step, count energy gained by each subsystem as positive.</p><span class=\"fl-display\">\\Delta U_B+\\Delta U_{\\rm regulators}+\\Delta E_{\\rm load}=0.</span><p>The regulator change is <span class=\"fl-inline\">-W_{\\rm src}</span> and the load receives <span class=\"fl-inline\">W_{\\rm mech}</span>. Include any changing self-energies in <span class=\"fl-inline\">\\Delta U_B</span> if the loops deform. Dissipation would add a thermal term.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the sign convention. Write both mutual fluxes. Obtain one signed mutual term.</li><li><b>Part (b), 3 points.</b> Relate the displacement to flux change. Explain compensation of induction. Sum work from both supplies with a consistent sign.</li><li><b>Part (c), 3 points.</b> Calculate the change in stored field energy. Subtract it from source delivery. Obtain the mechanical potential and interpret its sign.</li><li><b>Part (d), 3 points.</b> Include field energy. Account for the regulator signs. Balance mechanical output without double counting.</li></ul><h4>Alternative approach</h4><p>Using motional and induced emfs with <span class=\"fl-inline\">P=I\\mathcal E</span> gives the same balance if the sign of source delivery and both loop orientations are explicit.</p><h4>Common errors</h4><p>A fixed current can require a changing source voltage. The reduced mechanical potential already accounts for regulator work, so adding it as another store alongside the field, regulators and load counts energy twice.</p>"
 },
 "FRQ-06": {
  "page": 40,
  "why": "<p><b>(a)</b> For capacitance <span class=\"fl-inline\">C(x)</span> and isolated plates the field energy is <span class=\"fl-inline\">U_Q=Q^2/(2C)</span>. Differentiate at fixed charge.</p><span class=\"fl-display\">dU_Q=-\\frac{Q^2}{2C^2}\\,dC,\\qquad</span><span class=\"fl-display\">F_Q=-\\left(\\frac{\\partial U_Q}{\\partial x}\\right)_Q=\\frac{Q^2}{2C^2}C'(x).</span><p>The force acts toward increasing capacitance.</p><p><b>(b)</b> At fixed voltage the charge changes by <span class=\"fl-inline\">dQ=V\\,dC</span>. The source delivers <span class=\"fl-inline\">V\\,dQ</span> and the field energy changes by <span class=\"fl-inline\">V^2dC/2</span>. The mechanical potential must include both effects.</p><span class=\"fl-display\">dU_{\\rm mech,V}=dU_{\\rm field}-V\\,dQ</span><span class=\"fl-display\">=-\\tfrac12 V^2\\,dC.</span><p>Thus <span class=\"fl-inline\">U_{\\rm mech,V}=-CV^2/2</span> up to a constant, giving <span class=\"fl-inline\">F_V=V^2C'(x)/2</span>.</p><p><b>(c)</b> For comparison at the same instantaneous geometry and field, insert <span class=\"fl-inline\">Q=CV</span> in the force from part (a). It becomes <span class=\"fl-inline\">F_Q=V^2C'(x)/2=F_V</span>. With <span class=\"fl-inline\">x</span> the plate gap and negligible fringing, <span class=\"fl-inline\">C=\\epsilon A/x</span>, so both give</p><span class=\"fl-display\">F_x=-\\frac{\\epsilon A V^2}{2x^2}.</span><p>The negative sign means attraction. The subsequent force curves can differ as the gap changes.</p><p><b>(d)</b> Current sources likewise exchange work when a displacement changes flux linkage <span class=\"fl-inline\">\\lambda</span>. Include <span class=\"fl-inline\">\\sum_i I_i\\,d\\lambda_i</span> in source delivery. For two rigid loops with constant currents the geometry-dependent mechanical potential is <span class=\"fl-inline\">-MI_1I_2</span>, whereas the stored mutual term is <span class=\"fl-inline\">+MI_1I_2</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the isolated field energy. Differentiate at fixed charge. Obtain the force direction.</li><li><b>Part (b), 3 points.</b> Identify source work. Calculate the field energy change. Derive the reduced potential.</li><li><b>Part (c), 3 points.</b> Compare after the constrained derivatives. Show equality at a common state. Explain the sign for a plate gap.</li><li><b>Part (d), 3 points.</b> Identify the regulated magnetic variable. Describe the source exchange. Relate the two energy signs.</li></ul><h4>Alternative approach</h4><p>A direct plate-pressure derivation may verify attraction if both source ensembles are still treated.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">-\\partial_x(CV^2/2)</span> at fixed voltage ignores charge transfer. Eliminating a variable before choosing what stays fixed can reverse the predicted direction.</p>"
 },
 "FRQ-07": {
  "page": 41,
  "why": "<p><b>(a)</b> Divide an oriented surface <span class=\"fl-inline\">S</span> spanning <span class=\"fl-inline\">C_1</span> into small tiles. Circulate current <span class=\"fl-inline\">I_1</span> around each tile in the direction set by its normal. Shared edges carry equal and opposite currents, leaving only the boundary current. For the stored interaction sum <span class=\"fl-inline\">I_1\\mathbf B_2\\cdot\\Delta\\mathbf a</span> over the tiles to obtain</p><span class=\"fl-display\">U_{12}=I_1\\int_S\\mathbf B_2\\cdot d\\mathbf a=I_1\\Phi_{21}.</span><p><b>(b)</b> Substitute <span class=\"fl-inline\">\\mathbf B_2=\\nabla\\times\\mathbf A_2</span>. With <span class=\"fl-inline\">C_1=\\partial S</span> oriented consistently, Stokes' theorem gives</p><span class=\"fl-display\">U_{12}=I_1\\int_S(\\nabla\\times\\mathbf A_2)\\cdot d\\mathbf a</span><span class=\"fl-display\">=I_1\\oint_{C_1}\\mathbf A_2\\cdot d\\boldsymbol\\ell.</span><p>Use a regular description of the source field on the spanning surface.</p><p><b>(c)</b> Add a smooth single-valued gradient <span class=\"fl-inline\">\\nabla\\chi</span> to <span class=\"fl-inline\">\\mathbf A_2</span>. Its contribution to the energy for a loop starting at <span class=\"fl-inline\">P</span> is</p><span class=\"fl-display\">\\Delta U_{12}=I_1[\\chi(P)-\\chi(P)]=0.</span><p>The integrand can change point by point even though the circulation is invariant.</p><p><b>(d)</b> Reciprocity holds for stationary linear reciprocal media and consistently oriented circuits. Nonlinear, hysteretic, moving, or nonreciprocal media may require a more general description and can make a single constant <i>M</i> inadequate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Orient each tile. Explain cancellation along common edges. Sum the signed mutual energies.</li><li><b>Part (b), 3 points.</b> Use the potential of circuit 2. Apply Stokes' theorem. Retain the current and orientation of circuit 1.</li><li><b>Part (c), 3 points.</b> Apply a gradient gauge change. Evaluate the endpoint cancellation. State the single-valuedness assumption.</li><li><b>Part (d), 3 points.</b> State the linear reciprocal assumptions. Use consistent path orientations. Identify a reason reciprocity or a fixed mutual coefficient can fail.</li></ul><h4>Alternative approach</h4><p>A Neumann mutual-inductance double line integral is acceptable if orientation and reciprocity are explained.</p><h4>Common errors</h4><p>Replacing the other circuit's potential with the loop's own potential changes the problem to self-energy. Closing the path is essential to the endpoint argument.</p>"
 },
 "FRQ-08": {
  "page": 42,
  "why": "<p><b>(a)</b> Each element of <span class=\"fl-inline\">\\mathbf j</span> contributes to the potential at every other element. Summing <span class=\"fl-inline\">\\mathbf j\\cdot\\mathbf A</span> therefore counts an interaction in both orders. For a steady localized distribution in vacuum,</p><span class=\"fl-display\">U_B=\\tfrac12\\int_V\\mathbf j\\cdot\\mathbf A\\,dV.</span><p>The factor of one half gives one contribution per unordered pair. Equivalently, building the current up linearly from zero gives the average of the initial and final potentials.</p><p><b>(b)</b> A smooth gauge change <span class=\"fl-inline\">\\mathbf A\\to\\mathbf A+\\nabla\\chi</span> adds a term involving <span class=\"fl-inline\">\\mathbf j\\cdot\\nabla\\chi</span>. Use the product rule and divergence theorem.</p><span class=\"fl-display\">2\\Delta U_B=\\int_V\\mathbf j\\cdot\\nabla\\chi\\,dV</span><span class=\"fl-display\">=\\oint_{\\partial V}\\chi\\mathbf j\\cdot d\\mathbf a-\\int_V\\chi\\nabla\\cdot\\mathbf j\\,dV.</span><p>Steady continuity sets the volume term to zero. Choose a boundary beyond the currents or take a limit where the weighted normal current term vanishes. Then <span class=\"fl-inline\">\\Delta U_B=0</span>.</p><p><b>(c)</b> At a point with <span class=\"fl-inline\">\\mathbf j\\ne0</span>, the local change <span class=\"fl-inline\">\\mathbf j\\cdot\\nabla\\chi/2</span> can be nonzero. Opposite changes elsewhere keep the integral fixed. The standard vacuum magnetic density <span class=\"fl-inline\">B^2/(2\\mu_0)</span> uses gauge-invariant fields and can also be nonzero where no current flows.</p><p><b>(d)</b> Near an ideal current filament, <span class=\"fl-inline\">B\\propto1/r</span> gives an energy per length proportional to <span class=\"fl-inline\">\\int dr/r</span>, which diverges at the axis. A finite cross section removes that singularity. For time-dependent sources, propagation, displacement current and radiation can invalidate the static identity. Insufficient decay can also leave boundary terms.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Recognize the total potential. Explain the repeated pair. Give the normalized energy integral.</li><li><b>Part (b), 3 points.</b> Express the gauge change. Use zero current divergence. Control the surface term.</li><li><b>Part (c), 3 points.</b> Identify a possible local change. Explain how the total stays fixed. Give the field-based density.</li><li><b>Part (d), 3 points.</b> Identify a geometric divergence. Explain its scaling or regularization. Give another distinct failure condition.</li></ul><h4>Alternative approach</h4><p>A discrete pair-sum proof earns credit if it explicitly reaches the continuous integral and gauge boundary conditions.</p><h4>Common errors</h4><p>Closing the circuit matters for the divergence argument. An isolated segment ending on a charging electrode cannot by itself be treated as a localized divergence-free steady current.</p>"
 },
 "FRQ-09": {
  "page": 43,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\mathbf j=(\\nabla\\times\\mathbf B)/\\mu_0</span> in the source formula. The vector identity</p><span class=\"fl-display\">\\nabla\\cdot(\\mathbf A\\times\\mathbf B)</span><span class=\"fl-display\">=\\mathbf B\\cdot(\\nabla\\times\\mathbf A)-\\mathbf A\\cdot(\\nabla\\times\\mathbf B)</span><p>gives, on integration and using <span class=\"fl-inline\">\\nabla\\times\\mathbf A=\\mathbf B</span>,</p><span class=\"fl-display\">2\\mu_0 U_B=\\int_V B^2\\,dV-\\oint_{\\partial V}(\\mathbf A\\times\\mathbf B)\\cdot d\\mathbf a.</span><p>For localized sources and sufficient decay the remote surface term tends to zero, leaving <span class=\"fl-inline\">U_B=\\int B^2/(2\\mu_0)\\,dV</span> over space.</p><p><b>(b)</b> In a lossless fixed geometry the source voltage balances the induced emf, so <span class=\"fl-inline\">V=d\\lambda/dt</span>. Multiplying by the instantaneous current <span class=\"fl-inline\">i</span> gives incremental work <span class=\"fl-inline\">dU=i\\,d\\lambda</span>. For constant inductance <span class=\"fl-inline\">\\lambda=Li</span>, hence</p><span class=\"fl-display\">U=\\int_0^I Li\\,di=\\tfrac12 LI^2.</span><p>The alternative integral <span class=\"fl-inline\">\\int\\lambda\\,di</span> gives the same result for this linear relation but corresponds in general to magnetic coenergy.</p><p><b>(c)</b> Expand the total field square. The interaction energy is</p><span class=\"fl-display\">U_{12}=\\frac1{\\mu_0}\\int\\mathbf B_1\\cdot\\mathbf B_2\\,dV.</span><p>Opposing fields can make this negative. It lowers the stored energy relative to the sum of the two self-energies, while the complete integrand <span class=\"fl-inline\">|\\mathbf B_1+\\mathbf B_2|^2/(2\\mu_0)</span> remains nonnegative.</p><p><b>(d)</b> For reversible magnetic matter, evaluate the material work density <span class=\"fl-inline\">\\int\\mathbf H\\cdot d\\mathbf B</span> using its constitutive law. Hysteresis introduces loss, and dispersion requires accounting for the material dynamics. An ideal infinite solenoid can be described per unit length. For an isolated infinite straight wire even the per-length exterior integral grows logarithmically at large radius, so specify a return path or other physical boundary.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Substitute the magnetostatic current relation. Include the boundary term with a consistent sign. Use the stated decay to obtain the field integral.</li><li><b>Part (b), 3 points.</b> Start from electrical power or equivalent work. Use the linear flux linkage. Integrate from zero current.</li><li><b>Part (c), 3 points.</b> Separate self and mutual terms. Identify the signed overlap. Establish positivity of the total.</li><li><b>Part (d), 3 points.</b> Account for material response. Explain a history or loss effect. Address the relevant infinite-geometry divergence.</li></ul><h4>Alternative approach</h4><p>An inductance-matrix derivation is acceptable if field positivity and boundary assumptions are stated.</p><h4>Common errors</h4><p>The source and field integrals agree under the static and boundary assumptions. Applying either as a complete energy balance for a dispersive medium can omit material energy exchange.</p>"
 },
 "FRQ-10": {
  "page": 44,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\lambda_1=L_1I_1+MI_2</span> and <span class=\"fl-inline\">\\lambda_2=MI_1+L_2I_2</span>, build the linear currents from zero. Reciprocity gives</p><span class=\"fl-display\">U=\\tfrac12(I_1\\lambda_1+I_2\\lambda_2)</span><span class=\"fl-display\">=\\tfrac12 L_1I_1^2+\\tfrac12 L_2I_2^2+MI_1I_2.</span><p>The half factors on the two equal mixed products combine to one.</p><p><b>(b)</b> Complete the square in <span class=\"fl-inline\">I_1</span>.</p><span class=\"fl-display\">2U=L_1\\left(I_1+\\frac M{L_1}I_2\\right)^2</span><span class=\"fl-display\">{}+\\left(L_2-\\frac{M^2}{L_1}\\right)I_2^2.</span><p>Choose <span class=\"fl-inline\">I_1=-MI_2/L_1</span> with <span class=\"fl-inline\">I_2\\ne0</span> to eliminate the first square. Nonnegative energy for this choice requires <span class=\"fl-inline\">M^2\\le L_1L_2</span>. The same decomposition shows that the condition suffices for all currents.</p><p><b>(c)</b> Equality describes ideal complete coupling. The field patterns per unit current are proportional in the field-energy inner product, so the combination from part (b) can cancel the total field. Reversing one winding reference changes the sign of <span class=\"fl-inline\">M</span> and the label of its current together. Physically reversing one winding relative to the other also reverses their coupling sign for a fixed current convention.</p><p><b>(d)</b> The mutual term is a signed overlap. Even in the most unfavorable case the bound gives</p><span class=\"fl-display\">2U\\ge\\left(\\sqrt{L_1}|I_1|-\\sqrt{L_2}|I_2|\\right)^2\\ge0.</span><p>The cross term can reduce the energy without making the whole field energy negative.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the self contributions. Include the oriented mutual term. Explain its coefficient.</li><li><b>Part (b), 3 points.</b> Complete the square or equivalent matrix test. Test the minimum over current ratios. Obtain <span class=\"fl-inline\">|M|\\le\\sqrt{L_1L_2}</span>.</li><li><b>Part (c), 3 points.</b> Interpret the zero-energy combination. Recognize complete coupling. Explain the sign convention.</li><li><b>Part (d), 3 points.</b> Interpret opposite fields. Use the mutual bound. Demonstrate nonnegativity of the sum.</li></ul><h4>Alternative approach</h4><p>A Cauchy-Schwarz proof using the field-energy inner product is acceptable and directly yields the same mutual-inductance bound.</p><h4>Common errors</h4><p>Checking one pair of currents cannot establish the bound. The mutual inductance can be negative even though each self-inductance is positive.</p>"
 },
 "FRQ-11": {
  "page": 45,
  "why": "<p><b>(a)</b> Apply the curl operator to <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span>.</p><span class=\"fl-display\">\\nabla\\times\\mathbf A'=\\mathbf B+\\nabla\\times\\nabla\\chi=\\mathbf B.</span><p>Smoothness ensures that mixed second derivatives of <span class=\"fl-inline\">\\chi</span> cancel in each component. For example, the <span class=\"fl-inline\">z</span> component adds <span class=\"fl-inline\">\\partial_x\\partial_y\\chi-\\partial_y\\partial_x\\chi=0</span>.</p><p><b>(b)</b> On a path from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span> the change in the integral is</p><span class=\"fl-display\">\\int_P^Q\\nabla\\chi\\cdot d\\boldsymbol\\ell=\\chi(Q)-\\chi(P).</span><p>An open path can therefore acquire a shift. On a loop <span class=\"fl-inline\">Q=P</span> and the single-valued gauge function gives zero shift. The circulation equals the oriented magnetic flux by Stokes' theorem.</p><p><b>(c)</b> The change in twice the energy is</p><span class=\"fl-display\">2\\Delta U=\\int_V\\mathbf j\\cdot\\nabla\\chi\\,dV</span><span class=\"fl-display\">=\\oint_{\\partial V}\\chi\\mathbf j\\cdot d\\mathbf a-\\int_V\\chi\\nabla\\cdot\\mathbf j\\,dV.</span><p>Choose a boundary outside the localized current or require the first term to vanish in the distant limit. Steady current conservation kills the second term. The total energy is invariant even though its source integrand can change.</p><p><b>(d)</b> A point value of <span class=\"fl-inline\">\\mathbf A</span> is gauge dependent. The flux <span class=\"fl-inline\">\\Phi_B=\\int_S\\mathbf B\\cdot d\\mathbf a</span> is invariant for a specified oriented surface. So is a closed magnetic phase difference</p><span class=\"fl-display\">\\Delta\\varphi=\\frac{q\\Phi_B}{\\hbar}\\pmod{2\\pi}.</span><p>The wavefunction changes by <span class=\"fl-inline\">e^{iq\\chi/\\hbar}</span>, so a consistent comparison between common endpoints also cancels any endpoint phase.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Substitute the changed potential. Justify vanishing curl of a gradient. Infer unchanged magnetic field.</li><li><b>Part (b), 3 points.</b> Derive the endpoint term. Evaluate it for a closed path. Relate the unchanged circulation to flux.</li><li><b>Part (c), 3 points.</b> Use integration by parts. Control the weighted boundary flux. Use steady current conservation.</li><li><b>Part (d), 3 points.</b> Classify the point value. Classify magnetic flux. Identify the observable phase including its periodicity.</li></ul><h4>Alternative approach</h4><p>A differential-forms explanation earns full credit if exact forms, closed loops, and the wavefunction transformation are connected explicitly.</p><h4>Common errors</h4><p>Simple connectivity alone does not make an open integral of the potential gauge invariant. The current integral proof depends on both local continuity and a boundary condition.</p>"
 },
 "FRQ-12": {
  "page": 46,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">\\mathbf A=A_\\varphi(r)\\hat{\\boldsymbol\\varphi}</span> and orient circular paths counterclockwise viewed from <span class=\"fl-inline\">+z</span>. For <span class=\"fl-inline\">r&lt;R</span> Stokes' theorem gives</p><span class=\"fl-display\">2\\pi r A_\\varphi=B_0\\pi r^2,\\qquad A_\\varphi=\\frac{B_0r}{2}.</span><p>The resulting field <span class=\"fl-inline\">B_z=(1/r)d(rA_\\varphi)/dr</span> equals <span class=\"fl-inline\">B_0</span> in the interior.</p><p><b>(b)</b> Once <span class=\"fl-inline\">r&gt;R</span> the enclosed flux stays fixed at <span class=\"fl-inline\">\\Phi_B=B_0\\pi R^2</span>. The same circulation rule now gives</p><span class=\"fl-display\">A_\\varphi=\\frac{\\Phi_B}{2\\pi r}=\\frac{B_0R^2}{2r}.</span><p>At <span class=\"fl-inline\">r=R</span> both formulas give <span class=\"fl-inline\">B_0R/2</span>, a useful check on the normalization.</p><p><b>(c)</b> Outside the solenoid <span class=\"fl-inline\">rA_\\varphi</span> is constant, so</p><span class=\"fl-display\">B_z=\\frac1r\\frac{d(rA_\\varphi)}{dr}=0,</span><span class=\"fl-display\">\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=2\\pi r A_\\varphi=\\Phi_B.</span><p>The other curl components vanish by symmetry. A path encircling the excluded solenoid cannot be contracted within the exterior, so local zero curl is compatible with nonzero circulation.</p><p><b>(d)</b> Two coherent exterior paths whose difference winds once around the solenoid have an extra magnetic phase <span class=\"fl-inline\">q\\Phi_B/\\hbar</span> for the chosen orientation. Their fringe positions can change as the flux is varied between steady settings, even with negligible magnetic force on either arm. A gauge change cannot alter this closed comparison, although it can change point values of <span class=\"fl-inline\">\\mathbf A</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose an oriented azimuthal potential. Compute the enclosed flux. Obtain the regular interior expression.</li><li><b>Part (b), 3 points.</b> Use the solenoid area for the flux. Obtain the inverse-radius potential. Check the coefficient or boundary value.</li><li><b>Part (c), 3 points.</b> Verify the exterior curl. Evaluate the circulation. Explain the role of the excluded region.</li><li><b>Part (d), 3 points.</b> Form the relative magnetic phase. Connect phase to interference. Distinguish global circulation from a local force or point value.</li></ul><h4>Alternative approach</h4><p>Any gauge related to this azimuthal choice is acceptable if it has the correct curl and loop circulation and is handled consistently.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">\\pi r^2B_0</span> at an exterior radius incorrectly fills the field-free annulus with uniform field. Setting the potential to zero throughout the exterior would also erase the required circulation.</p>"
 },
 "FRQ-13": {
  "page": 48,
  "why": "<p><b>(a)</b> For the wire, integrate <span class=\"fl-inline\">d\\mathbf F=I\\,d\\boldsymbol\\ell\\times\\mathbf B</span> using the known field. For a complicated loop, use <span class=\"fl-inline\">\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell</span> when the potential on the wire is easy to evaluate, or integrate <span class=\"fl-inline\">\\mathbf B</span> over a simpler spanning surface. For two coherent paths, compare the electromagnetic phase contributions from <span class=\"fl-inline\">\\mathbf A</span> and <span class=\"fl-inline\">\\phi</span> at common spacetime endpoints.</p><p><b>(b)</b> At a symmetry point, direction and allowed components of the field may be fixed before integration. Ampere's law or Biot-Savart can then give the desired field immediately. Computing a potential only on the symmetry axis may be insufficient because taking a curl needs neighboring spatial dependence.</p><p>For instance, just outside a long straight wire carrying current <span class=\"fl-inline\">I</span>, symmetry makes the field tangent to a centered circle and constant in magnitude along it. Ampère's law gives <span class=\"fl-inline\">2\\pi rB=\\mu_0 I</span> without choosing a gauge.</p><p><b>(c)</b> For a circuit, the same oriented circulation supplies several quantities in the static case,</p><span class=\"fl-display\">\\Phi=\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell,\\qquad</span><span class=\"fl-display\">U_{12}=I_1\\Phi_{21},\\qquad \\Delta\\varphi_A=\\frac{q\\Phi}{\\hbar}.</span><p>In a linear medium, potentials from separate steady sources superpose. For a distributed self-field in vacuum, <span class=\"fl-inline\">\\tfrac12\\int\\mathbf j\\cdot\\mathbf A\\,dV</span> can restrict the integral to the current region.</p><p><b>(d)</b> Check <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> and verify that reversing the source current reverses the field. Compare <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span> with the direct field and its oriented flux with the potential circulation. Add a smooth gradient and confirm that the final force, flux or phase comparison is unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a field for the local force. Justify a surface or line representation for flux. Identify the potential contribution to the relative phase.</li><li><b>Part (b), 3 points.</b> Explain the symmetry reduction. Give an applicable direct field law. Explain why the curl can require extra data.</li><li><b>Part (c), 3 points.</b> Relate potential to flux. Apply it to energy with correct pair counting. Connect circulation to interference.</li><li><b>Part (d), 3 points.</b> Give a direct field test. Check curl and orientation. Verify gauge independence of the observable.</li></ul><h4>Alternative approach</h4><p>A different primary choice receives full credit if the student demonstrates that it is computationally efficient and validates the same observable.</p><h4>Common errors</h4><p>A potential specified only on one line generally lacks transverse derivatives. Closed circulation provides a check independent of any one point value.</p>"
 },
 "FRQ-14": {
  "page": 49,
  "why": "<p><b>(a)</b> At fixed position and time the potentials are independent of the canonical momentum <span class=\"fl-inline\">\\mathbf p</span>. Hamilton's first equation gives</p><span class=\"fl-display\">\\mathbf v=\\frac{\\partial H}{\\partial\\mathbf p}=\\frac{\\mathbf p-q\\mathbf A}{m}.</span><p>Thus <span class=\"fl-inline\">\\mathbf p</span> is conjugate to position, while the kinetic momentum <span class=\"fl-inline\">m\\mathbf v</span> is <span class=\"fl-inline\">\\mathbf p-q\\mathbf A</span>.</p><p><b>(b)</b> Under <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> and <span class=\"fl-inline\">\\phi'=\\phi-\\partial_t\\chi</span>, canonical momentum changes to <span class=\"fl-inline\">\\mathbf p'=\\mathbf p+q\\nabla\\chi</span>. The two shifts cancel,</p><span class=\"fl-display\">\\mathbf p'-q\\mathbf A'=\\mathbf p-q\\mathbf A.</span><p>The quantum counterpart is <span class=\"fl-inline\">\\psi'=e^{iq\\chi/\\hbar}\\psi</span>. Acting on the phase factor with <span class=\"fl-inline\">-i\\hbar\\nabla</span> supplies the same momentum shift, preserving density and physical current.</p><p><b>(c)</b> The interaction part of the action divided by <span class=\"fl-inline\">\\hbar</span> gives</p><span class=\"fl-display\">\\delta_{\\rm em}=\\frac q\\hbar\\int(\\mathbf A\\cdot d\\boldsymbol\\ell-\\phi\\,dt).</span><p>The change of the integrand is <span class=\"fl-inline\">d\\chi</span>, so two paths with common spacetime endpoints gain equal extra phases. In a static magnetic comparison the difference reduces to <span class=\"fl-inline\">q\\Phi_B/\\hbar</span> when the scalar contributions cancel.</p><p><b>(d)</b> Hamilton's second equation gives <span class=\"fl-inline\">\\dot p_i=q\\sum_j v_j\\partial_i A_j-q\\partial_i\\phi</span>. Subtract the full time derivative of <span class=\"fl-inline\">qA_i</span> along the trajectory.</p><span class=\"fl-display\">m\\dot v_i=q(-\\partial_i\\phi-\\partial_tA_i)</span><span class=\"fl-display\">{}+q\\sum_jv_j(\\partial_iA_j-\\partial_jA_i).</span><p>The second line is <span class=\"fl-inline\">q(\\mathbf v\\times\\mathbf B)_i</span>, giving the Lorentz force. The potentials describe local dynamics through their derivatives and also organize the measurable relative phase of coherent paths.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the canonical variable. Differentiate the Hamiltonian. Give the kinetic momentum.</li><li><b>Part (b), 3 points.</b> Transform both potentials. Account for the canonical or phase-gradient shift. Show mechanical invariance.</li><li><b>Part (c), 3 points.</b> Give the signed path terms. Explain endpoint cancellation. Recover the static magnetic phase under its conditions.</li><li><b>Part (d), 3 points.</b> Use the canonical momentum equation. Include both time and position changes of the potential. Recover the force and identify the phase role.</li></ul><h4>Alternative approach</h4><p>Starting from <span class=\"fl-inline\">L=mv^2/2+q\\mathbf A\\cdot\\mathbf v-q\\phi</span> gives the same canonical momentum and Lorentz force via the Euler–Lagrange equations.</p><h4>Common errors</h4><p>A derivative along the path includes <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla</span> as well as <span class=\"fl-inline\">\\partial_t</span>. Omitting it removes part of the magnetic force.</p>"
 },
 "FRQ-15": {
  "page": 50,
  "why": "<p><b>(a)</b> The magnetic phase on one path is <i>q∫</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>/</i>ℏ. Subtracting the second path gives <i>Δδ=(q/</i>ℏ<i>)∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b>, with contour orientation fixed by the forward-minus-backward convention.</p><p><b>(b)</b> Stokes' theorem gives <i>∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=∫<sub>S</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>a</i></b> <i>=Φ<sub>B</sub></i>. Hence <i>Δδ=qΦ<sub>B</sub>/</i>ℏ. Reversing charge, flux orientation, or contour orientation reverses phase; reversing two of them leaves it unchanged.</p><p><b>(c)</b> The pattern repeats when the phase changes by <i>2π</i>: <i>|q|ΔΦ/</i>ℏ<i>=2π</i>. Since <i>h=2π</i>ℏ, the flux period is <i>ΔΦ=h/|q|</i>. A sign changes the direction of fringe displacement, not the period magnitude.</p><p><b>(d)</b> Under a gauge change, each open integral gains the endpoint difference <i>χ(D)-χ(S)</i>. The same term occurs for both paths and cancels in their difference. Equivalently, the closed integral of a smooth single-valued gradient vanishes. Interference reads the invariant relative phase, never either arm's absolute phase alone.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The magnetic phase on one path is <i>q∫</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>/</i>ℏ. Subtracting the second path gives <i>Δδ=(q/</i>ℏ<i>)∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b>, with contour orientation fixed by the forward-minus-backward convention.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Stokes' theorem gives <i>∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=∫<sub>S</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>a</i></b> <i>=Φ<sub>B</sub></i>. Hence <i>Δδ=qΦ<sub>B</sub>/</i>ℏ. Reversing charge, flux orientation, or contour orientation reverses phase; reversing two of them leaves it unchanged.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The pattern repeats when the phase changes by <i>2π</i>: <i>|q|ΔΦ/</i>ℏ<i>=2π</i>. Since <i>h=2π</i>ℏ, the flux period is <i>ΔΦ=h/|q|</i>. A sign changes the direction of fringe displacement, not the period magnitude.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Under a gauge change, each open integral gains the endpoint difference <i>χ(D)-χ(S)</i>. The same term occurs for both paths and cancels in their difference. Equivalently, the closed integral of a smooth single-valued gradient vanishes. Interference reads the invariant relative phase, never either arm's absolute phase alone.</li></ul><p><b>Acceptable alternatives.</b> A path-integral or action-based derivation earns full credit if endpoint cancellation and the same flux period are obtained. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Using ℏ<i>/|q|</i> instead of <i>h/|q|</i>, adding rather than subtracting arm phases, or claiming each open integral is observable on its own. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 },
 "FRQ-16": {
  "page": 51,
  "why": "<p><b>(a)</b> The relative phase is <i>Δδ=qΦ<sub>B</sub>/</i>ℏ, so the interference fringes shift continuously with flux and repeat when flux changes by <i>h/|q|</i>. Reversing solenoid current reverses the signed shift. The result depends on enclosed flux, not on how far each arm lies from an ideal solenoid provided coherence is preserved.</p><p><b>(b)</b> In the ideal geometry, the electron-accessible arms have negligible local magnetic field, so <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> gives negligible transverse impulse there. Yet the union of the two paths encircles excluded flux. The region is multiply connected, allowing a nonzero closed potential circulation despite zero local curl along the arms.</p><p><b>(c)</b> Map residual magnetic field along both arms with independent probes; reverse flux and test odd symmetry of the phase; use a shielded zero-current control; vary electron speed to distinguish a magnetic flux phase from ordinary time-dependent electrostatic phase; interchange paths or reverse propagation geometry; monitor charging and contact potentials; and verify the expected flux period.</p><p><b>(d)</b> The experiment does not measure an absolute vector potential at one point. It establishes that electromagnetic potentials enter quantum dynamics through gauge-covariant phase, while the observable closed phase is gauge invariant. The noncontractible loop around excluded flux makes global information survive where the local magnetic field vanishes.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The relative phase is <i>Δδ=qΦ<sub>B</sub>/</i>ℏ, so the interference fringes shift continuously with flux and repeat when flux changes by <i>h/|q|</i>. Reversing solenoid current reverses the signed shift. The result depends on enclosed flux, not on how far each arm lies from an ideal solenoid provided coherence is preserved.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: In the ideal geometry, the electron-accessible arms have negligible local magnetic field, so <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> gives negligible transverse impulse there. Yet the union of the two paths encircles excluded flux. The region is multiply connected, allowing a nonzero closed potential circulation despite zero local curl along the arms.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Map residual magnetic field along both arms with independent probes; reverse flux and test odd symmetry of the phase; use a shielded zero-current control; vary electron speed to distinguish a magnetic flux phase from ordinary time-dependent electrostatic phase; interchange paths or reverse propagation geometry; monitor charging and contact potentials; and verify the expected flux period.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The experiment does not measure an absolute vector potential at one point. It establishes that electromagnetic potentials enter quantum dynamics through gauge-covariant phase, while the observable closed phase is gauge invariant. The noncontractible loop around excluded flux makes global information survive where the local magnetic field vanishes.</li></ul><p><b>Acceptable alternatives.</b> A historically different coherent-particle or mesoscopic-ring implementation is acceptable if it encloses inaccessible flux and includes artifact controls. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Claiming gauge symmetry is broken, claiming the experiment measures one point value of the potential, or ignoring leakage fields and electrostatic phase shifts. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 },
 "FRQ-17": {
  "page": 52,
  "why": "<p><b>(a)</b> The magnetic force magnitude is <i>|q|vB</i> with signed direction from <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. Transit time is <i>w/v</i>. Therefore the signed transverse impulse is <i>Δ p<sub>⊥</sub> =qBw</i> in the declared orientation; the speed cancels.</p><p><b>(b)</b> The eikonal or short-wavelength relation associates transverse momentum with ℏ ∇ <i><sub>⊥</sub> δ</i>. Neighboring rays enclose an incremental flux whose phase difference is <i>q dΦ/</i>ℏ. Across a uniform strip, differentiating phase with respect to transverse displacement yields <i>Δ p<sub>⊥</sub> =qBw</i>, matching Lorentz impulse.</p><p><b>(c)</b> The path is approximately straight, deflection angle is small, field is static and uniform over the strip, edge-field corrections are negligible, wavepackets remain coherent over the compared paths, and the wavelength is short compared with the scale on which phase changes. Energy is unchanged because the magnetic force is transverse.</p><p><b>(d)</b> Here the particle actually traverses nonzero local magnetic field and receives classical Lorentz impulse. In the ideal Aharonov-Bohm geometry, accessible arms have negligible local field and no such local force; their relative phase instead records inaccessible enclosed flux through global loop circulation.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The magnetic force magnitude is <i>|q|vB</i> with signed direction from <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. Transit time is <i>w/v</i>. Therefore the signed transverse impulse is <i>Δ p<sub>⊥</sub> =qBw</i> in the declared orientation; the speed cancels.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The eikonal or short-wavelength relation associates transverse momentum with ℏ ∇ <i><sub>⊥</sub> δ</i>. Neighboring rays enclose an incremental flux whose phase difference is <i>q dΦ/</i>ℏ. Across a uniform strip, differentiating phase with respect to transverse displacement yields <i>Δ p<sub>⊥</sub> =qBw</i>, matching Lorentz impulse.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The path is approximately straight, deflection angle is small, field is static and uniform over the strip, edge-field corrections are negligible, wavepackets remain coherent over the compared paths, and the wavelength is short compared with the scale on which phase changes. Energy is unchanged because the magnetic force is transverse.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Here the particle actually traverses nonzero local magnetic field and receives classical Lorentz impulse. In the ideal Aharonov-Bohm geometry, accessible arms have negligible local field and no such local force; their relative phase instead records inaccessible enclosed flux through global loop circulation.</li></ul><p><b>Acceptable alternatives.</b> A semiclassical action calculation is acceptable if it yields the same impulse and clearly separates local-field deflection from excluded-flux phase. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Keeping an extra factor of speed, claiming the magnetic force changes kinetic energy, or describing the local strip as field-free. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 },
 "FRQ-18": {
  "page": 53,
  "why": "<p><b>(a)</b> The definition <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b> and Lorentz force <b><i>F</i></b> <i>=q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i> are general within classical electromagnetism. The scalar-only form <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i> requires no relevant time-varying vector potential, and ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> without displacement current is magnetostatic.</p><p><b>(b)</b> The general potential relation is <b><i>E</i></b> <i>=-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t</i>. The general vacuum curl law is ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> <i>+μ<sub>0</sub>ε<sub>0</sub> ∂</i> <b><i>E</i></b> <i>/∂ t</i>. Faraday's law correspondingly gives ∇ <i>×</i> <b><i>E</i></b> <i>=-∂</i> <b><i>B</i></b> <i>/∂ t</i>.</p><p><b>(c)</b> Taking divergence of a curl gives zero. Without displacement current, Ampere's law would imply ∇ <i>·</i> <b><i>j</i></b> <i>=0</i>, contradicting continuity ∇ <i>·</i> <b><i>j</i></b> <i>=-∂ρ/∂ t</i> when charge accumulates. Gauss' law makes the added term contribute <i>μ<sub>0</sub>ε<sub>0</sub>∂(</i> ∇ <i>·</i> <b><i>E</i></b> <i>)/∂ t=μ<sub>0</sub>∂ρ/∂ t</i>, restoring consistency.</p><p><b>(d)</b> A common retardation parameter is <i>η=ω L/c</i>, comparing device size <i>L</i> with wavelength scale <i>c/ω</i>. If <i>η&lt;&lt;1</i>, propagation phase across the device may be small. It does not make all time derivatives exactly zero, guarantee negligible radiation, or identify which electric, magnetic, resistive, and inductive terms are negligible; those require additional scale comparisons and an accuracy target.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The definition <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b> and Lorentz force <b><i>F</i></b> <i>=q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i> are general within classical electromagnetism. The scalar-only form <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i> requires no relevant time-varying vector potential, and ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> without displacement current is magnetostatic.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The general potential relation is <b><i>E</i></b> <i>=-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t</i>. The general vacuum curl law is ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> <i>+μ<sub>0</sub>ε<sub>0</sub> ∂</i> <b><i>E</i></b> <i>/∂ t</i>. Faraday's law correspondingly gives ∇ <i>×</i> <b><i>E</i></b> <i>=-∂</i> <b><i>B</i></b> <i>/∂ t</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Taking divergence of a curl gives zero. Without displacement current, Ampere's law would imply ∇ <i>·</i> <b><i>j</i></b> <i>=0</i>, contradicting continuity ∇ <i>·</i> <b><i>j</i></b> <i>=-∂ρ/∂ t</i> when charge accumulates. Gauss' law makes the added term contribute <i>μ<sub>0</sub>ε<sub>0</sub>∂(</i> ∇ <i>·</i> <b><i>E</i></b> <i>)/∂ t=μ<sub>0</sub>∂ρ/∂ t</i>, restoring consistency.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: A common retardation parameter is <i>η=ω L/c</i>, comparing device size <i>L</i> with wavelength scale <i>c/ω</i>. If <i>η&lt;&lt;1</i>, propagation phase across the device may be small. It does not make all time derivatives exactly zero, guarantee negligible radiation, or identify which electric, magnetic, resistive, and inductive terms are negligible; those require additional scale comparisons and an accuracy target.</li></ul><p><b>Acceptable alternatives.</b> An integral-law classification is acceptable if the same dynamic terms, continuity argument, and scale criterion are given. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Calling every potential relation static, omitting displacement current in a charging region, or treating a small parameter as an exact equality. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 },
 "FRQ-19": {
  "page": 54,
  "why": "<p><b>(a)</b> In vacuum, <i>u=ε<sub>0</sub>E<sup>2</sup>/2+B<sup>2</sup>/(2μ<sub>0</sub>)</i> and <b><i>S</i></b> <i>=</i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>. Both can be nonzero where charge and current densities vanish. For a plane wave the electric and magnetic contributions are equal and the flux points in the propagation direction.</p><p><b>(b)</b> Poynting's theorem is <i>∂ u/∂ t+</i> ∇ <i>·</i> <b><i>S</i></b> <i>=-</i> <b><i>j</i></b> <i>·</i> <b><i>E</i></b>. In the stated source-free region the right side is zero, so a local decrease of field energy is balanced by net outward electromagnetic flux, and an increase is balanced by inward flux.</p><p><b>(c)</b> The magnetostatic identity <i>½∫</i> <b><i>j</i></b> <i>·</i> <b><i>A</i></b> <i>dV</i> assigns energy through instantaneous steady sources. It would give zero when applied only to this local source-free volume even though the pulse carries energy. Dynamic fields possess independent propagation and transport, so one must use the general field density and boundary flux.</p><p><b>(d)</b> Choose a closed volume, compute total field energy at two times, and integrate outward <b><i>S</i></b> <i>· d</i> <b><i>a</i></b> over every face and over the time interval. With no currents inside, the energy decrease should equal outward flux within discretization error. Repeat with grid refinement, reverse propagation, and enlarge the volume to test boundary absorption and numerical conservation.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: In vacuum, <i>u=ε<sub>0</sub>E<sup>2</sup>/2+B<sup>2</sup>/(2μ<sub>0</sub>)</i> and <b><i>S</i></b> <i>=</i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>. Both can be nonzero where charge and current densities vanish. For a plane wave the electric and magnetic contributions are equal and the flux points in the propagation direction.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Poynting's theorem is <i>∂ u/∂ t+</i> ∇ <i>·</i> <b><i>S</i></b> <i>=-</i> <b><i>j</i></b> <i>·</i> <b><i>E</i></b>. In the stated source-free region the right side is zero, so a local decrease of field energy is balanced by net outward electromagnetic flux, and an increase is balanced by inward flux.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: The magnetostatic identity <i>½∫</i> <b><i>j</i></b> <i>·</i> <b><i>A</i></b> <i>dV</i> assigns energy through instantaneous steady sources. It would give zero when applied only to this local source-free volume even though the pulse carries energy. Dynamic fields possess independent propagation and transport, so one must use the general field density and boundary flux.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Choose a closed volume, compute total field energy at two times, and integrate outward <b><i>S</i></b> <i>· d</i> <b><i>a</i></b> over every face and over the time interval. With no currents inside, the energy decrease should equal outward flux within discretization error. Repeat with grid refinement, reverse propagation, and enlarge the volume to test boundary absorption and numerical conservation.</li></ul><p><b>Acceptable alternatives.</b> An integral energy-conservation derivation directly from Maxwell's curl equations earns full credit. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Setting energy to zero because local sources vanish, omitting electric energy in a wave, or comparing instantaneous power flux with a finite energy change without time integration. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 },
 "FRQ-20": {
  "page": 56,
  "why": "<p><b>(a)</b> Include both coils, their field energy, mechanical stage, current regulators, electrical leads, supports, and any dissipative load. State whether each current or flux linkage is controlled, which coordinate is displaced, and whether the desired output is mechanical work, regulator work, stored energy, or total energy. Keep external and self-fields distinct.</p><p><b>(b)</b> Require coil size small relative to source-field variation length for a dipole model; motion speed small enough for negligible deformation and radiation; <i>η=ω L/c&lt;&lt;1</i> for small retardation; electrical time constants compatible with maintained current; conductor skin depth large enough for the assumed current distribution; linear reciprocal media; and negligible hysteresis or explicitly modeled loss.</p><p><b>(c)</b> First calculate external <b><i>B</i></b> or <b><i>A</i></b> with stated orientation. Obtain linked flux and <i>M</i>, then compute force or torque from segment forces and independently from the correct fixed-current reduced potential. Verify <i>I<sub>1</sub>Φ<sub>21</sub>=I<sub>2</sub>Φ<sub>12</sub></i>, check <i>∮</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=Φ</i>, reverse a current for a sign audit, and balance mechanical, field, and regulator energy.</p><p><b>(d)</b> Retain retarded potentials and the <i>-∂</i> <b><i>A</i></b> <i>/∂ t</i> electric field; include displacement current, radiation, and Poynting flux; solve coupled circuit transients instead of imposing instantaneous current; allow eddy currents, skin effect, resistance, magnetic dispersion, and hysteresis; and replace the point dipole by finite-geometry integration or higher multipoles.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Include both coils, their field energy, mechanical stage, current regulators, electrical leads, supports, and any dissipative load. State whether each current or flux linkage is controlled, which coordinate is displaced, and whether the desired output is mechanical work, regulator work, stored energy, or total energy. Keep external and self-fields distinct.</li><li><b>Part (b), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Require coil size small relative to source-field variation length for a dipole model; motion speed small enough for negligible deformation and radiation; <i>η=ω L/c&lt;&lt;1</i> for small retardation; electrical time constants compatible with maintained current; conductor skin depth large enough for the assumed current distribution; linear reciprocal media; and negligible hysteresis or explicitly modeled loss.</li><li><b>Part (c), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: First calculate external <b><i>B</i></b> or <b><i>A</i></b> with stated orientation. Obtain linked flux and <i>M</i>, then compute force or torque from segment forces and independently from the correct fixed-current reduced potential. Verify <i>I<sub>1</sub>Φ<sub>21</sub>=I<sub>2</sub>Φ<sub>12</sub></i>, check <i>∮</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=Φ</i>, reverse a current for a sign audit, and balance mechanical, field, and regulator energy.</li><li><b>Part (d), 3 points:</b> Award 1 point for identifying the governing principle, 1 point for a correct derivation or logically connected development, and 1 point for the signed conclusion, interpretation, units, or model boundary. Expected substance: Retain retarded potentials and the <i>-∂</i> <b><i>A</i></b> <i>/∂ t</i> electric field; include displacement current, radiation, and Poynting flux; solve coupled circuit transients instead of imposing instantaneous current; allow eddy currents, skin effect, resistance, magnetic dispersion, and hysteresis; and replace the point dipole by finite-geometry integration or higher multipoles.</li></ul><p><b>Acceptable alternatives.</b> A finite-element or circuit-field co-simulation workflow is acceptable if it identifies the same controlled variables, conservation checks, and approximation hierarchy. A reversed coordinate, surface normal, loop traversal, or current reference is fully acceptable when every linked sign changes consistently. Algebraically equivalent expressions, clearly justified approximations, and sensible numerical rounding also receive full credit.</p><p><b>Common errors.</b> Beginning with an energy derivative before naming what is fixed, using the loop self-field as the external force field, or adding dynamic corrections without estimating their size. A memorized formula earns limited credit if the response does not identify the external field, controlled variable, source reservoir, gauge-invariant observable, or static-versus-dynamic regime required by the problem.</p>"
 }
});
