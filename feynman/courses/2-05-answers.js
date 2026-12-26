Feynman.add('2-05', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>Gauss's law determines <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E</span>. A static field also satisfies <span class=\"fl-inline\">\\nabla\\times\\mathbf E=\\mathbf0</span>. Even both differential equations permit adding a uniform field if the boundaries are left unspecified. Prescribing the potential on a closed boundary of a regular simply connected region removes that freedom.</p>",
  "other": {
   "B": "<p>A larger closed surface still supplies only a relation between integrated normal field and total enclosed charge. It leaves the influence of the boundary undetermined.</p>",
   "C": "<p>A probe's mass helps convert its acceleration into force. It supplies no boundary values or constraint on the field's curl.</p>",
   "D": "<p>Adding a constant to a potential can make it positive throughout a finite box without affecting any electric field.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>A uniform field <span class=\"fl-inline\">\\mathbf E_0</span> has both zero divergence and zero curl. Its flux through every closed surface is zero, including a larger one. The added potential <span class=\"fl-inline\">-\\mathbf E_0\\cdot\\mathbf r</span> varies along the walls. Prescribing the wall potential can therefore distinguish the fields.</p>",
  "other": {
   "B": "<p>The added constant field contributes opposite fluxes on every pair of parallel faces, regardless of the cube's size.</p>",
   "C": "<p>The two fields have the same divergence and give the same enclosed charge on the original surface.</p>",
   "D": "<p>The extra contribution is the constant vector dotted with the net displacement around the path. That displacement is zero.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>If <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E_1=\\nabla\\cdot\\mathbf E_2</span>, then the difference has zero divergence. That leaves its other properties open. External electrodes can add a uniform field that changes the force on a probe while leaving every local divergence measurement unchanged.</p>",
  "other": {
   "A": "<p>Divergence specifies only the sum of the three diagonal derivatives. Even a constant vector can be added without changing that sum.</p>",
   "B": "<p>A static field in a region of nonzero charge density has <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0</span>. Time dependence is unnecessary.</p>",
   "D": "<p>A field can have specified values on the boundary, such as its normal component at each point of a surface.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>The divergence is a sum of three diagonal derivatives. For the two candidates the sums are <span class=\"fl-inline\">a+0+0</span> and <span class=\"fl-inline\">0+a+0</span>. Yet at the specified point the second field vanishes and the first points along <span class=\"fl-inline\">+x</span>. Both are curl-free. Their boundary potentials differ.</p>",
  "other": {
   "A": "<p>The second field also contributes <span class=\"fl-inline\">a</span> through <span class=\"fl-inline\">\\partial_y E_{2y}</span>. Its value can vanish at a point where its derivative is nonzero.</p>",
   "B": "<p>At <span class=\"fl-inline\">(L,0,0)</span> the two fields are <span class=\"fl-inline\">aL\\hat{\\mathbf x}</span> and zero. Equal sums of derivatives do not require equal values.</p>",
   "C": "<p>The <span class=\"fl-inline\">x</span> derivative of <span class=\"fl-inline\">ax</span> and the <span class=\"fl-inline\">y</span> derivative of <span class=\"fl-inline\">ay</span> each equal <span class=\"fl-inline\">a&gt;0</span> in the respective fields.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>The only force in this model is <span class=\"fl-inline\">\\mathbf F=q\\mathbf E_{\\rm ext}</span>. If <span class=\"fl-inline\">q\\ne0</span>, force balance requires zero external field at the particle. An arbitrary shift of the potential reference has no effect on that condition. Stability requires a separate test after displacement.</p>",
  "other": {
   "B": "<p>Potential zero depends on the reference. A constant shift in potential leaves any equilibrium point in place.</p>",
   "C": "<p>A nonzero uniform field can be added without changing the divergence and can spoil force balance at the test point.</p>",
   "D": "<p>Both signs of charge have zero electric force in a zero external field. The sign can affect stability under displacement.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 6,
  "why": "<p>At the origin the potential is zero, but its slope is <span class=\"fl-inline\">-b</span>. Thus <span class=\"fl-inline\">E_x=-d\\phi/dx=b</span> and <span class=\"fl-inline\">F_x=qb</span>. Moving the reference level can relocate a zero of potential without changing the force.</p>",
  "other": {
   "A": "<p>Stable equilibrium first requires zero force. Here the potential has a nonzero slope at the origin.</p>",
   "B": "<p>Unstable equilibrium also requires the force to vanish at the equilibrium point. This bead accelerates even when released exactly at zero.</p>",
   "C": "<p>The electric field is the negative slope, <span class=\"fl-inline\">E_x=b&gt;0</span>. A positive charge is accelerated along <span class=\"fl-inline\">+x</span>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>Near a simple equilibrium <span class=\"fl-inline\">x_0</span>, the leading force is <span class=\"fl-inline\">F_x\\simeq-U''(x_0)(x-x_0)</span>. Positive curvature makes that force restoring. If the curvature vanishes, inspect higher orders. For example, <span class=\"fl-inline\">U=ax^4</span> with <span class=\"fl-inline\">a&gt;0</span> still gives a restoring force on both sides of zero.</p>",
  "other": {
   "A": "<p>A displacement from a strict maximum lowers the potential energy. The force then points away from the equilibrium on either side.</p>",
   "B": "<p>The additive energy reference leaves the shape of the energy curve unchanged and therefore cannot determine stability.</p>",
   "C": "<p>A constant field component along the track produces a constant force on a charge. A transverse field alone gives no restoring force along the track.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 7,
  "why": "<p>At <span class=\"fl-inline\">x=0</span> the force vanishes. Differentiating the energy gives <span class=\"fl-inline\">F_x=2ax</span>, which points right for <span class=\"fl-inline\">x&gt;0</span> and left for <span class=\"fl-inline\">x&lt;0</span>. Either displacement grows when the bead is released. The energy maximum is unstable.</p>",
  "other": {
   "A": "<p>A maximum means that a move away from zero lowers the energy. The motion can release potential energy as kinetic energy.</p>",
   "B": "<p>The derivative vanishes exactly at zero, but the nearby force is <span class=\"fl-inline\">+2ax</span>, which is nonzero for <span class=\"fl-inline\">x\\ne0</span>.</p>",
   "C": "<p>This sign would follow from <span class=\"fl-inline\">U_0+ax^2</span>. Differentiating the given negative quadratic and taking the negative gradient gives <span class=\"fl-inline\">+2ax</span>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 8,
  "why": "<p>A persistent macroscopic field in the conducting material would drive mobile charges. During relaxation the charges redistribute until their induced field cancels the interior field. The potential is then constant throughout each connected piece, even when the exterior field is large.</p>",
  "other": {
   "A": "<p>Even a spatially uniform nonzero field would exert a force on mobile charges and cause redistribution.</p>",
   "B": "<p>The expression <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> describes the normal field of a uniform isolated charge sheet. A tangential field in the metal would drive current.</p>",
   "C": "<p>Local fields near individual particles are distinct from the macroscopic field averaged over many atoms.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 8,
  "why": "<p>Integrate through the connected metal from one point to the other. The electrostatic field in the bulk is zero along the entire path.</p><span class=\"fl-display\">\\phi_B-\\phi_A=-\\int_A^B\\mathbf E\\cdot d\\boldsymbol\\ell=0.</span><p>The conductor can still carry surface charge and have a nonzero potential relative to infinity.</p>",
  "other": {
   "A": "<p>This uses the initially applied field as the final field inside the metal. The redistributed surface charge cancels that field in the bulk.</p>",
   "C": "<p>The negative sign is appropriate for a step along a positive field, but the final total field along the interior path is zero.</p>",
   "D": "<p>The response of an ideal conductor cancels the entire static interior field, with no residual factor of one half.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 9,
  "why": "<p>Connect any two points through the metal. Along that path <span class=\"fl-inline\">\\mathbf E=0</span>, so the integral giving their potential difference vanishes. An isolated charged conductor can have a nonzero common potential. Grounding fixes the potential relative to the ground reference.</p>",
  "other": {
   "A": "<p>A linear drop would require a nonzero bulk electric field and would move the free charges.</p>",
   "B": "<p>An isolated charged sphere can have surface potential <span class=\"fl-inline\">kQ/R</span> when the value at infinity is zero. Equilibrium fixes constancy through the metal.</p>",
   "C": "<p>The question concerns the macroscopic potential. Atomic-scale variations do not imply alternating macroscopic voltages within a connected conductor.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 9,
  "why": "<p>Write a proposed depth dependence as <span class=\"fl-inline\">\\phi(z)=\\phi_0+bz</span>. A nonzero slope gives <span class=\"fl-inline\">E_z=-b</span>, which would drive mobile charge. The only allowed slope in the conducting bulk at electrostatic equilibrium is zero. This restriction leaves the constant <span class=\"fl-inline\">\\phi_0</span> free until a reference and boundary conditions are supplied.</p>",
  "other": {
   "A": "<p>Setting the intercept to zero still allows <span class=\"fl-inline\">E_z=-b</span> to drive charges. The slope must vanish independently of the zero reference.</p>",
   "C": "<p>Positive charge can raise the common potential of an isolated conductor. It does not create a potential slope inside the bulk.</p>",
   "D": "<p>Grounding sets a reference value throughout the connected metal, leaving the internal slope zero.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 10,
  "why": "<p>A thin Gaussian pillbox straddling the conductor surface gives <span class=\"fl-inline\">E_{\\rm out,n}-E_{\\rm in,n}=\\sigma/\\epsilon_0</span>. The inner face is in metal where the field vanishes. The entire jump therefore appears in the outer normal component.</p>",
  "other": {
   "A": "<p>For an isolated symmetric sheet two faces of a pillbox share the flux equally. For a conductor the interior face has zero field.</p>",
   "B": "<p>The interior normal component vanishes, but the surface charge produces a jump across the interface.</p>",
   "D": "<p>The pillbox obeys <span class=\"fl-inline\">E_n A=\\sigma A/\\epsilon_0</span>. Multiplying by <span class=\"fl-inline\">\\epsilon_0</span> would give the wrong field units.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 10,
  "why": "<p>Both pillboxes enclose <span class=\"fl-inline\">\\sigma A</span>. For a free uniform sheet in otherwise empty space, reflection symmetry splits the flux equally between the two faces. For the metal the inner face contributes zero, so the outer field is twice the single-sheet value.</p>",
  "other": {
   "A": "<p>This is the inverse ratio. The free sheet divides the flux between two sides, leaving a smaller field on either one.</p>",
   "C": "<p>The jumps in normal field agree, but the field on the other side is zero only for the conductor.</p>",
   "D": "<p>Replacing two identical flux-carrying faces by one doubles the field. A factor of four would apply to the ratio of the squared fields.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 11,
  "why": "<p>Run a rectangular loop along the surface with one long edge in the metal and the other just outside. Let its short edges shrink to zero. Zero circulation forces the tangential fields on the two long edges to agree. The interior edge has zero field, so the exterior tangent component vanishes too.</p>",
  "other": {
   "B": "<p>The pillbox version of Gauss's law relates normal components. A tangential component does not cross either broad face.</p>",
   "C": "<p>The half-field rule relies on two-side symmetry of an isolated sheet. It gives no condition on a field directed along a conductor.</p>",
   "D": "<p>The surface is equipotential. A voltage change along it would cause mobile charges to move until equilibrium was restored.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 12,
  "why": "<p>A pillbox measures the normal jump through its two faces. To test a tangent component, integrate along a narrow rectangle with long sides parallel to the surface. The electrostatic circulation vanishes, so there is no tangential jump. Together the two arguments determine the field just outside a smooth conductor.</p>",
  "other": {
   "A": "<p>The pillbox compares normal projections on the two broad faces. Its shrinking side area eliminates the terms needed to test a tangential field.</p>",
   "C": "<p>The sphere tests the total enclosed charge. It cannot resolve a local tangential component at the metal surface.</p>",
   "D": "<p>A normal step samples the normal projection alone. To compare tangential fields one needs directed steps parallel to the surface on both sides.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 12,
  "why": "<p>In a charge-free ball, the average potential on each concentric sphere equals the potential at its center. A strict minimum would place every point on a small sphere above that center value. A strict maximum would place them all below it. Either would change the average. This argument also covers points at which all second derivatives vanish.</p>",
  "other": {
   "B": "<p>Between parallel plates a charge-free region can have a uniform field. The potential then changes linearly, with lower values on one side of each point.</p>",
   "C": "<p>Any constant potential satisfies Laplace's equation. Its actual value depends on the boundary and reference choice.</p>",
   "D": "<p>If <span class=\"fl-inline\">\\phi</span> is harmonic, so is <span class=\"fl-inline\">-\\phi</span>. The mean-value argument rules out strict interior maxima and minima equally.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 13,
  "why": "<p>A uniform electric field is a counterexample. Its potential decreases steadily along the field, even though the region has no charge. More generally, a harmonic potential has the same value at a point as its average on any sufficiently small sphere centered there. This rules out a strict isolated minimum or maximum.</p>",
  "other": {
   "A": "<p>At a strict minimum the value must be lower than nearby values. A constant potential has the same value throughout.</p>",
   "C": "<p>For <span class=\"fl-inline\">\\phi=x^2-y^2</span> the two nonzero curvatures have opposite signs and add to zero. The origin is a saddle.</p>",
   "D": "<p>Finiteness only rules out a divergence. For <span class=\"fl-inline\">\\phi=x</span> there are smaller and larger finite values arbitrarily close to every point.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 13,
  "why": "<p>Static electric forces alone cannot produce a strict isolated energy minimum for a test charge in empty space. A classical orbit introduces another difficulty. The orbiting electron accelerates and would radiate energy. Quantum mechanics retains Coulomb attraction while supplying stationary bound states.</p>",
  "other": {
   "B": "<p>The attraction between opposite charges still enters the hydrogen energy. The difficulty is explaining a stable size and energy.</p>",
   "C": "<p>Electrons in an atom are negatively charged. Overall neutrality can result when the nuclear and electronic charges cancel.</p>",
   "D": "<p>Gauss's law accounts for the electrostatic field of an isolated charge in vacuum. It alone does not describe a bound electron state.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 14,
  "why": "<p>For a bound electron localized on a scale <span class=\"fl-inline\">a</span>, the momentum scale is of order <span class=\"fl-inline\">\\hbar/a</span>. The kinetic cost grows as <span class=\"fl-inline\">1/a^2</span>, while the attractive potential energy scales as <span class=\"fl-inline\">-1/a</span>. As the state shrinks the kinetic term eventually dominates. This model gives a finite energy-minimizing scale while retaining the attraction.</p>",
  "other": {
   "A": "<p>The ideal Coulomb energy <span class=\"fl-inline\">-ke^2/r</span> becomes more negative at shorter separation.</p>",
   "C": "<p>Binding changes the state and energy of the electron while its charge remains <span class=\"fl-inline\">-e</span>.</p>",
   "D": "<p>The attractive potential <span class=\"fl-inline\">-ke^2/r</span> is monotone for <span class=\"fl-inline\">r&gt;0</span>. A finite minimum appears in the estimate of <b>total</b> energy once the kinetic cost is included.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>Choose a coaxial cylinder of radius <span class=\"fl-inline\">s</span> and length <span class=\"fl-inline\">L</span>. Its side has area <span class=\"fl-inline\">2\\pi sL</span>, and the end caps have no normal field. Gauss's law gives</p><span class=\"fl-display\">E_s(2\\pi sL)=\\frac{\\lambda L}{\\epsilon_0},</span><span class=\"fl-display\">E_s=\\frac{\\lambda}{2\\pi\\epsilon_0s}.</span><p>The circumference grows linearly with radius, so the field falls as <span class=\"fl-inline\">1/s</span>.</p>",
  "other": {
   "A": "<p>Inverse-square falloff comes from flux spreading over a spherical area. A cylinder of fixed length has side area proportional to <span class=\"fl-inline\">s</span>.</p>",
   "B": "<p>Linear growth would occur inside an infinite cylinder with uniform volume charge, where the enclosed charge grows as <span class=\"fl-inline\">s^2</span>.</p>",
   "D": "<p>A constant radial field would make the cylinder's flux grow with <span class=\"fl-inline\">s</span> even though its enclosed line charge stays the same.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 15,
  "why": "<p>A cylinder of twice the radius encloses the same line charge for fixed length and has twice the side area. Its field is half as large, so the second reading is <span class=\"fl-inline\">60\\,\\mathrm{N/C}</span>. A fall to one quarter would describe a point source at twice the distance.</p>",
  "other": {
   "B": "<p>This quarters the field when the distance doubles, as for a point charge. A line has a different radial dependence.</p>",
   "C": "<p>Constant field with changing distance describes an ideal uniform plane of charge. The field of a line weakens.</p>",
   "D": "<p>Doubling the radius doubles the flux-carrying area. The field must fall to maintain the same flux.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 16,
  "why": "<p>The field is radial in the plane normal to the line. The end-cap normals point along the line, so their dot products with the field vanish. On the side the outward normal is radial and the signed flux is <span class=\"fl-inline\">E_s(2\\pi sL)</span>.</p>",
  "other": {
   "A": "<p>The end normals run along the line charge, perpendicular to its radial field. Both cap integrals vanish.</p>",
   "B": "<p>The field magnitude on the caps varies with radius, but even where it is large its cap-normal projection is zero.</p>",
   "D": "<p>The field lies in the cap planes and is normal to the curved side. That side accounts for the entire enclosed charge.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 16,
  "why": "<p>Neither cap contributes. Doubling the length doubles both the side area and the enclosed charge. The radial field at a fixed radius stays the same, so the side flux doubles.</p>",
  "other": {
   "B": "<p>The cap flux is already zero because the field is perpendicular to the axis. Increasing the length leaves that projection zero.</p>",
   "C": "<p>Radial field crosses the curved surface, while both caps see tangential field. The longer side collects more flux.</p>",
   "D": "<p>The field at the chosen radius stays fixed, but the curved area and the enclosed charge both double.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>The radial field tends to zero as <span class=\"fl-inline\">1/s</span>, but its integral to infinity diverges. Between finite positive radii the voltage is well defined.</p><span class=\"fl-display\">\\phi(s_2)-\\phi(s_1)=-\\frac{\\lambda}{2\\pi\\epsilon_0}\\ln\\frac{s_2}{s_1}.</span><p>As <span class=\"fl-inline\">s_2</span> grows without bound, the logarithm grows without bound. Fix the reference at a finite radius for the ideal infinite line.</p>",
  "other": {
   "A": "<p>The field actually tends to zero. The integral <span class=\"fl-inline\">\\int_s^R dr/r=\\ln(R/s)</span> still grows without bound as <span class=\"fl-inline\">R</span> increases.</p>",
   "C": "<p>Pick any finite reference radius <span class=\"fl-inline\">s_0&gt;0</span>. Potential differences to other positive finite radii are well defined.</p>",
   "D": "<p>The model assumes a nonzero charge per unit length. Its extension over arbitrarily large distances causes the reference problem.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 18,
  "why": "<p>With <span class=\"fl-inline\">E(s)=K/s</span> for <span class=\"fl-inline\">K&gt;0</span>, integrating from <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">2s</span> gives a drop <span class=\"fl-inline\">K\\ln2</span>. From <span class=\"fl-inline\">2s</span> to <span class=\"fl-inline\">4s</span> the ratio of the endpoints is again two. The weaker field is integrated over a longer distance, leaving the same drop.</p>",
  "other": {
   "A": "<p>The field points outward, so potential decreases when moving to a larger radius.</p>",
   "B": "<p>The interval is twice as long as the first one. The weaker field is integrated over that longer path, preserving the drop.</p>",
   "C": "<p>This would be the total change from <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">4s</span>. The requested interval begins at <span class=\"fl-inline\">2s</span>.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>An isolated uniform sheet is symmetric under reflection through its plane. The fields above and below have equal magnitude and opposite directions. Each pillbox face contributes the same signed flux, giving <span class=\"fl-inline\">2EA=|\\sigma|A/\\epsilon_0</span> in magnitude. The two faces explain the factor of two.</p>",
  "other": {
   "A": "<p>This gives the magnitude of the jump across the sheet. Reflection symmetry divides that jump equally between the two sides.</p>",
   "B": "<p>A pillbox with two faces of area <span class=\"fl-inline\">A</span> would collect flux <span class=\"fl-inline\">|\\sigma|A/(2\\epsilon_0)</span> in magnitude, only half the required value.</p>",
   "D": "<p>A one-sided field needs an additional source or boundary condition. The isolated plane gives equal magnitudes on the two sides.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>The expression <span class=\"fl-inline\">\\sigma/\\epsilon_0</span> is the jump in the signed normal field. In this case <span class=\"fl-inline\">E_z</span> changes from <span class=\"fl-inline\">-\\sigma/(2\\epsilon_0)</span> below to <span class=\"fl-inline\">+\\sigma/(2\\epsilon_0)</span> above. Its magnitude on one side is half the jump.</p>",
  "other": {
   "A": "<p>This uses only the upper value. The lower field contributes a negative term inside the subtraction.</p>",
   "C": "<p>The magnitudes agree, but the components along the fixed <span class=\"fl-inline\">z</span> axis are opposite.</p>",
   "D": "<p>This subtracts upper from lower. The specified order is upper minus lower, so the jump is positive.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 19,
  "why": "<p>Between the sheets each field points from the positive sheet toward the negative one. The two contributions have equal magnitude <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> and add. Outside, one points away from the positive sheet and the other toward the negative sheet, in opposite directions.</p>",
  "other": {
   "A": "<p>This is the field of one plane alone. Both sources contribute at points on either side of the pair.</p>",
   "C": "<p>The field points away from positive charge and toward negative charge. These directions agree between the planes.</p>",
   "D": "<p>For an infinite uniform sheet the flux through two fixed-area caps is independent of their distance from the sheet.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 20,
  "why": "<p>In the gap both fields point upward and add to <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. Above the upper sheet the positive sheet's field points up and the negative sheet's field points down, so they cancel. Doubling the gap doubles the voltage drop at fixed sheet charge but leaves these ideal fields unchanged.</p>",
  "other": {
   "A": "<p>Above the pair the positive sheet pushes a test charge upward and the negative one pulls it downward with equal strength.</p>",
   "B": "<p>Doubling the gap leaves each sheet's field unchanged. In the gap the two contributions still add.</p>",
   "C": "<p>Above both sheets the two contributions oppose each other. The region of reinforcement lies inside the gap.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 20,
  "why": "<p>Each positive sheet produces a field directed away from its plane. Between the sheets those directions are opposite and each magnitude is <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span>. Their sum vanishes throughout the gap. Outside the two sheets the contributions reinforce.</p>",
  "other": {
   "A": "<p>A positive plane repels a positive probe. The two repulsions are equal even at unequal distances from the planes.</p>",
   "B": "<p>Each sheet contributes only <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> in magnitude. Their vertical components have opposite signs in the gap.</p>",
   "D": "<p>A pillbox still measures the correct field jump at each sheet. Superposition gives the field in each region.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 21,
  "why": "<p>The isolated pair is symmetric about the midpoint plane. A positive sheet produces a distance-independent normal field. The fields cancel everywhere in the gap, including points much closer to one sheet. A nonzero net field appears outside the pair.</p>",
  "other": {
   "A": "<p>The repulsion from the more distant plane would have to be stronger to push a positive probe toward the nearer plane.</p>",
   "B": "<p>Moving closer to the first plane does not strengthen its field. The repulsions remain equal.</p>",
   "D": "<p>An inverse-distance law describes a line of charge. The ideal sheet field is independent of distance.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 22,
  "why": "<p>For a concentric Gaussian sphere of radius <span class=\"fl-inline\">r&lt;R</span>, no shell charge is enclosed. Rotational symmetry makes the radial component constant over the Gaussian sphere. The relation <span class=\"fl-inline\">4\\pi r^2E_r=0</span> gives zero field for <span class=\"fl-inline\">0&lt;r&lt;R</span>, and symmetry also gives zero at the center.</p>",
  "other": {
   "A": "<p>This uses the total shell charge inside the Gaussian sphere. All of it lies at <span class=\"fl-inline\">R&gt;r</span>.</p>",
   "B": "<p>Such a field would produce nonzero flux <span class=\"fl-inline\">4\\pi r^2 E_r</span> around empty space, contrary to Gauss's law.</p>",
   "C": "<p>Spherical symmetry fixes a common radial component on <b>every</b> concentric sphere. Zero flux therefore gives zero field on each one.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 22,
  "why": "<p>The expression <span class=\"fl-inline\">kQ/r^2</span> assumes all <span class=\"fl-inline\">Q</span> is enclosed. Inside a uniform shell the entire shell is outside the Gaussian sphere, and spherical symmetry gives zero field. Moving the probe off center does not create enclosed charge or break the source symmetry.</p>",
  "other": {
   "A": "<p>Substituting <span class=\"fl-inline\">R/2</span> into the exterior result wrongly puts the charge of the entire shell inside the smaller sphere.</p>",
   "B": "<p>This is the field immediately outside the shell. The normal field jumps across the charged surface.</p>",
   "D": "<p>A field proportional to radius would arise inside a uniformly filled ball. The hollow shell has no volume charge in its interior.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 23,
  "why": "<p>The exterior field integrates to <span class=\"fl-inline\">\\phi(R)=Q/(4\\pi\\epsilon_0R)</span> at the surface. In the interior <span class=\"fl-inline\">\\mathbf E=\\mathbf0</span>, so there is no additional change in potential on the way to the center. The potential retains the surface value throughout.</p>",
  "other": {
   "A": "<p>Zero field fixes the slope of the potential. The reference at infinity and the exterior field fix the constant inside.</p>",
   "B": "<p>A <span class=\"fl-inline\">1/r</span> potential has a nonzero gradient inside the shell. It would require a point charge at the center.</p>",
   "D": "<p>The shell lies a finite distance from every strictly interior point. Integrating over the shell gives a finite potential.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 23,
  "why": "<p>Zero interior field means zero potential difference between any two interior points. Since potential is continuous through an ordinary surface charge layer, the center and surface have the same potential relative to infinity.</p>",
  "other": {
   "B": "<p>The zero of potential is already assigned to infinity. The center shares the potential of the surface.</p>",
   "C": "<p>No part of the exterior voltage drop occurs in the cavity. The probe experiences no electric force along the interior path.</p>",
   "D": "<p>Work depends on the potential <b>difference</b> along the path. Both endpoints are at the same voltage.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 24,
  "why": "<p>The radial field is constant in magnitude on a sphere of radius <span class=\"fl-inline\">r</span>. The surface area contributes a factor <span class=\"fl-inline\">r^2</span>, so the powers combine as</p><span class=\"fl-display\">\\Phi_E\\propto r^2r^{-(2+\\delta)}=r^{-\\delta}.</span><p>Only <span class=\"fl-inline\">\\delta=0</span> makes the nonzero flux independent of radius in this trial model.</p>",
  "other": {
   "A": "<p>This reverses the sign of the field exponent and leaves out the spherical area.</p>",
   "B": "<p>A flux requires multiplication by <span class=\"fl-inline\">4\\pi r^2</span>. Even for <span class=\"fl-inline\">\\delta=0</span> the inverse square in the field disappears from the flux.</p>",
   "C": "<p>Geometry supplies <span class=\"fl-inline\">r^2</span> in the area. Only a matching <span class=\"fl-inline\">r^{-2}</span> field makes the product constant.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 24,
  "why": "<p>For two radii the common normalization cancels. The flux ratio is <span class=\"fl-inline\">(r_2/r_1)^{-\\delta}=10^{-0.01}\\simeq0.977</span>. A slightly steeper field decay than inverse square leaves slightly less flux at larger radius.</p>",
  "other": {
   "A": "<p>A positive exponent here would mean the area grows faster than the field falls. The assumed field falls slightly faster than inverse square.</p>",
   "C": "<p>This is the field ratio alone. The larger sphere has one hundred times the area.</p>",
   "D": "<p>Exact cancellation would require an exponent of <span class=\"fl-inline\">-2</span>. The additional <span class=\"fl-inline\">-0.01</span> produces a small measurable decrease.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 25,
  "why": "<p>A measured ratio agrees with a prediction only to the precision allowed by calibration, geometry and repeatability. Translate the uncertainty into a permitted range of exponents or other model parameters over the tested distances. Agreement still rules out some alternatives.</p>",
  "other": {
   "B": "<p>A nonzero experimental error allows a range of exponents arbitrarily close to two.</p>",
   "C": "<p>Even a null result excludes departures large enough to have been detected at the tested distances.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">4\\pi r^2</span> is specific to spheres in three spatial dimensions. It enters directly into the flux prediction.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 26,
  "why": "<p>Taking logarithms of <span class=\"fl-inline\">\\Phi_E(10r)/\\Phi_E(r)=10^{-\\delta}</span> gives <span class=\"fl-inline\">\\delta=-\\ln[\\Phi_E(10r)/\\Phi_E(r)]/\\ln10</span>. A small fractional tolerance of <span class=\"fl-inline\">0.002</span> corresponds approximately to</p><span class=\"fl-display\">|\\delta|\\lesssim\\frac{0.002}{\\ln10}\\simeq8.7\\times10^{-4}.</span><p>This is a constraint within the assumed power law and distance range. A null result has finite resolving power.</p>",
  "other": {
   "A": "<p>Ratios slightly above or below one are still allowed by the stated uncertainty.</p>",
   "B": "<p>For example, <span class=\"fl-inline\">\\delta=0.0005</span> shifts the ratio by about <span class=\"fl-inline\">0.115\\%</span>, small enough to pass this test.</p>",
   "C": "<p>A sufficiently steep power gives a ratio outside <span class=\"fl-inline\">0.998</span> to <span class=\"fl-inline\">1.002</span>. The radius ratio provides a finite constraint.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 26,
  "why": "<p>The field acting on a small surface patch excludes the field it creates itself. In the smooth-surface limit, average the limiting fields just outside and inside to remove the patch's opposing self-fields.</p><span class=\"fl-display\">E_{\\rm other}=\\frac12\\left(\\frac{\\sigma}{\\epsilon_0}+0\\right).</span><p>The outward force per area is <span class=\"fl-inline\">\\sigma E_{\\rm other}=\\sigma^2/(2\\epsilon_0)</span>. Reversing the sign of the surface charge leaves the pressure outward.</p>",
  "other": {
   "A": "<p>Multiplying by the full exterior field includes the patch's own field. The other charges supply only half that field at the patch.</p>",
   "C": "<p>This has units of electric field. Multiplication by the surface charge per unit area gives force per area.</p>",
   "D": "<p>This scales as inverse pressure and would diverge as the surface charge disappears.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 27,
  "why": "<p>Use <span class=\"fl-inline\">p=\\sigma^2/(2\\epsilon_0)</span>. Doubling <span class=\"fl-inline\">\\sigma</span> multiplies the pressure by four, giving <span class=\"fl-inline\">8.0\\,\\mathrm{Pa}</span>. The factor of one half accounts for removing the field of the surface patch from its own force. Multiplying the new surface charge by the entire exterior field would double the correct result.</p>",
  "other": {
   "B": "<p>This would follow from using the full exterior field on the patch. Its own contribution must be removed.</p>",
   "C": "<p>This scales the original <span class=\"fl-inline\">2.0\\,\\mathrm{Pa}</span> linearly. Both the charge per area and the field from the other charges double.</p>",
   "D": "<p>This is the pressure at the original density. The new pressure grows as the square of the density.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 27,
  "why": "<p>A conducting surface is equipotential. A small spacing to the next equipotential means a large normal potential gradient. Charge redistribution often makes these contours crowd near an exposed point. The local geometry and the rest of the boundary together determine the enhancement.</p>",
  "other": {
   "B": "<p>A field inside the metal would drive mobile charge. The enhanced field is just outside the point.</p>",
   "C": "<p>Mobile charges redistribute over the surface. A high density on a small patch is compatible with fixed total charge.</p>",
   "D": "<p>The potential is continuous at an ordinary charged surface. Its <b>normal derivative</b> changes abruptly there.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 28,
  "why": "<p>For two well-separated spheres joined by a thin wire, approximate each surface potential by <span class=\"fl-inline\">V=kQ/R</span>. Equal potentials require charge proportional to radius. The surface field is then <span class=\"fl-inline\">E=kQ/R^2=V/R</span>. The smaller sphere has the larger field outside while both interiors remain field-free.</p>",
  "other": {
   "A": "<p>The equilibrium field in the metal vanishes in both spheres. A nonzero ratio of interior field strengths has no meaning here.</p>",
   "B": "<p>Equal surface potentials constrain <span class=\"fl-inline\">Q/R</span> for each sphere. The surface field depends on <span class=\"fl-inline\">Q/R^2</span>.</p>",
   "D": "<p>The larger sphere carries three times the charge spread over nine times the area, giving a smaller surface density.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 29,
  "why": "<p>The empty cavity has no volume charge, so <span class=\"fl-inline\">\\nabla^2\\phi=0</span>. Its whole wall lies on one connected equipotential conductor. A constant potential equal to that wall value solves the problem. By uniqueness it is the only solution, giving zero field throughout the cavity.</p>",
  "other": {
   "A": "<p>A nonzero uniform field would give different potentials at opposite ends of the cavity, contrary to the common wall voltage.</p>",
   "C": "<p>The full potential must satisfy the boundary condition around the entire wall. Selecting one element ignores the rest of the conductor.</p>",
   "D": "<p>Electrostatics also requires zero curl and a constant potential on the closed wall. These conditions fix the empty-cavity solution.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 29,
  "why": "<p>The cavity wall is at the conductor's common potential. With no interior source the potential is constant throughout the cavity, so the field is zero. Outside electrodes may change the conductor's potential relative to a remote reference without creating a potential difference between two interior points.</p>",
  "other": {
   "A": "<p>The metal fixes the wall at <span class=\"fl-inline\">+12\\,\\mathrm V</span> and redistributes its charge to screen the external static field.</p>",
   "B": "<p>A constant solution fits the entire boundary for any cavity shape. Uniqueness excludes a second solution with a nonzero field.</p>",
   "D": "<p>Zero electric field implies a constant voltage. Here the wall sets that constant at <span class=\"fl-inline\">+12\\,\\mathrm V</span>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 30,
  "why": "<p>Surround the cavity by a closed Gaussian surface lying wholly in the conducting material. The field there is zero. The enclosed charge therefore obeys <span class=\"fl-inline\">q+Q_{\\rm inner}=0</span>. This fixes the total induced charge regardless of whether the source sits at the cavity center.</p>",
  "other": {
   "A": "<p>This would make the enclosed charge <span class=\"fl-inline\">2q</span> for a Gaussian surface just inside the metal. The flux through that surface must vanish.</p>",
   "C": "<p>An initially neutral conductor can redistribute charge between its inner and outer surfaces. Neutrality alone does not fix either one.</p>",
   "D": "<p>This would leave <span class=\"fl-inline\">q/2</span> enclosed by the Gaussian surface in the metal, requiring nonzero flux there.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 30,
  "why": "<p>A Gaussian surface in the metal must enclose zero net charge. The source contributes <span class=\"fl-inline\">+3.0\\,\\mathrm{nC}</span>, so the inner wall carries <span class=\"fl-inline\">-3.0\\,\\mathrm{nC}</span>. An off-center source breaks spherical symmetry. The local density can vary sharply even though its integral is fixed.</p>",
  "other": {
   "B": "<p>This would reinforce the enclosed source and give <span class=\"fl-inline\">+6.0\\,\\mathrm{nC}</span> inside a Gaussian surface in the metal.</p>",
   "C": "<p>A uniform spherical layer would contribute the same potential everywhere on the wall. It could not cancel the angular variation from the displaced charge.</p>",
   "D": "<p>A Gaussian surface in the metal would still enclose <span class=\"fl-inline\">+3.0\\,\\mathrm{nC}</span> despite having zero electric flux.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>Keep the charge in the cavity separate from the charge belonging to the metal. The inner surface carries <span class=\"fl-inline\">-q</span>. For neutral isolated metal, <span class=\"fl-inline\">Q_{\\rm inner}+Q_{\\rm outer}=0</span>, so the outside has <span class=\"fl-inline\">+q</span>. A Gaussian surface outside the whole system then encloses net charge <span class=\"fl-inline\">q</span>.</p>",
  "other": {
   "A": "<p>The negative of the inserted charge is already on the inner wall. Putting the same amount outside would change the metal's total charge.</p>",
   "B": "<p>With zero outer charge the metal itself would carry <span class=\"fl-inline\">-q</span>. Its isolation prevents such a change in net charge.</p>",
   "D": "<p>Subtracting the inner contribution from this amount leaves <span class=\"fl-inline\">+q</span> on the metal. The suspended source never transfers its charge.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 32,
  "why": "<p>The inner wall carries <span class=\"fl-inline\">-q</span> to cancel the enclosed source in a Gaussian surface inside the metal. The isolated conductor retains its own net charge <span class=\"fl-inline\">Q</span>. Thus</p><span class=\"fl-display\">Q_{\\rm outer}=Q-Q_{\\rm inner}=Q+q.</span><p>For <span class=\"fl-inline\">Q=0</span> this reduces to <span class=\"fl-inline\">+q</span>. If the conductor were grounded, charge could be exchanged with the reservoir and the fixed-<span class=\"fl-inline\">Q</span> step would need revision.</p>",
  "other": {
   "A": "<p>This gives the charge of the inner wall. The outer surface must also account for the metal's initial charge.</p>",
   "B": "<p>The inner surface gains <span class=\"fl-inline\">-q</span>. Subtracting that signed amount from <span class=\"fl-inline\">Q</span> adds <span class=\"fl-inline\">q</span>.</p>",
   "C": "<p>Keeping the outer charge fixed would make the metal's final charge <span class=\"fl-inline\">Q-q</span>, even though it is isolated.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> Both candidates satisfy <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E_i=\\rho/\\epsilon_0</span> in the same region. Their difference <span class=\"fl-inline\">\\mathbf D=\\mathbf E_2-\\mathbf E_1</span> has zero divergence. If both are electrostatic it also has zero curl. Neither condition alone supplies boundary data.</p><p><b>(b)</b> For <span class=\"fl-inline\">a\\ne0</span>, the addition <span class=\"fl-inline\">a(-y,x,0)</span> has zero divergence and curl <span class=\"fl-inline\">2a\\hat{\\mathbf z}</span>. Its circulation around a positively oriented rectangle of area <span class=\"fl-inline\">S</span> in an <span class=\"fl-inline\">xy</span> plane is <span class=\"fl-inline\">2aS</span>. A constant addition <span class=\"fl-inline\">E_0\\hat{\\mathbf x}</span> has zero curl as well as zero divergence, so the differential equations permit it.</p><p><b>(c)</b> Write <span class=\"fl-inline\">\\mathbf D=-\\nabla w</span> with <span class=\"fl-inline\">w=\\phi_2-\\phi_1</span>. Then <span class=\"fl-inline\">\\nabla^2w=0</span> and <span class=\"fl-inline\">w=0</span> on the boundary. Integrate the identity <span class=\"fl-inline\">\\nabla\\cdot(w\\nabla w)=|\\nabla w|^2+w\\nabla^2w</span>.</p><span class=\"fl-display\">\\int_V|\\nabla w|^2\\,dV=\\oint_{\\partial V}w\\,\\partial_nw\\,dA=0.</span><p>The continuous nonnegative integrand must vanish. Hence <span class=\"fl-inline\">\\nabla w=0</span> and the fields agree.</p><p><b>(d)</b> A uniform addition requires <span class=\"fl-inline\">w=-E_0x+C</span>. It would change the voltage between wall points separated in <span class=\"fl-inline\">x</span> by <span class=\"fl-inline\">\\Delta x</span> by <span class=\"fl-inline\">-E_0\\Delta x</span>. The prescribed wall values exclude it. A common additive constant alone leaves all potential differences and fields unchanged.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Subtract the divergence equations, impose zero curl and distinguish boundary information.</li><li><b>(b)</b> Give a solenoidal example, show nonzero circulation and give a uniform addition.</li><li><b>(c)</b> Form the harmonic difference, apply the integral identity and conclude field uniqueness.</li><li><b>(d)</b> Write the uniform potential, test two wall points and identify the reference freedom.</li></ul><p><b>Alternative approach.</b> The maximum and minimum principles applied to <span class=\"fl-inline\">w</span> with zero boundary data also imply <span class=\"fl-inline\">w=0</span> everywhere.</p><p><b>Common errors.</b> A field with zero divergence can circulate. A field with zero divergence and curl can still be nonzero if the boundary conditions have not been set.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Fix the charge sources and mark <span class=\"fl-inline\">x</span> increasing from one side of the box to the other. Map the same region with the additional electrode voltage off and on after equilibration. Measure the voltage with one reference and the field components independently, then subtract the two maps.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">w=\\phi_{\\rm on}-\\phi_{\\rm off}</span> in volts against <span class=\"fl-inline\">x</span> in meters. The prediction is</p><span class=\"fl-display\">w(x)=C-E_0x.</span><p>The slope is <span class=\"fl-inline\">-E_0</span> in <span class=\"fl-inline\">\\mathrm{V/m}</span>. The intercept <span class=\"fl-inline\">C</span> vanishes if both maps are referenced at <span class=\"fl-inline\">x=0</span>. With <span class=\"fl-inline\">E_0=0</span> the curve is flat. Every closed-surface flux difference is zero because the enclosed sources agree.</p><p><b>(c)</b> A reference shift changes the intercept while leaving all field readings and voltage differences unchanged. A contamination with nonzero curl can give a nonzero loop integral of the measured field. Check several small oriented loops and field measurements against voltage slopes. A systematic nonzero circulation calls for checking time variation and probe calibration.</p><p><b>(d)</b> With the same source density and the same wall values the potential difference solves the zero-boundary Laplace problem. Uniqueness requires zero residual field within uncertainty. Matching only one point fixes a reference but permits a linear difference elsewhere.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Keep sources fixed, use common spatial and voltage references and subtract field maps.</li><li><b>(b)</b> Plot the line with units, give the limiting intercept and predict the flux difference.</li><li><b>(c)</b> Identify a reference shift, measure circulation and explain a nonzero result.</li><li><b>(d)</b> Restore the entire boundary, invoke uniqueness and state the null prediction.</li></ul><p><b>Alternative approach.</b> Fit <span class=\"fl-inline\">w</span> at several wall points with different <span class=\"fl-inline\">x</span> coordinates. Compare the fitted negative slope with the interior field change.</p><p><b>Common errors.</b> A null flux reading alone cannot distinguish two fields differing by a constant. One fixed wall voltage does not constrain the gradient.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> For a charged bead with conservative forces write <span class=\"fl-inline\">U=q\\phi+U_{\\rm other}</span>. The total force is <span class=\"fl-inline\">-\\nabla U</span>. A bead at rest is in equilibrium if every force component along an allowed displacement vanishes. A constraint can supply forces transverse to the allowed motion.</p><p><b>(b)</b> The derivative of each square gives a force linear in its coordinate.</p><span class=\"fl-display\">\\mathbf F=(-2ax,-2ay,4az).</span><p>The diagonal curvatures of <span class=\"fl-inline\">U</span> are <span class=\"fl-inline\">2a,2a,-4a</span>. Each force component vanishes at the origin. Only the first two have a negative force slope.</p><p><b>(c)</b> The origin is a saddle in space. Motion along <span class=\"fl-inline\">z</span> can lower the energy, so an unconstrained bead is unstable there. On the track <span class=\"fl-inline\">U=U_0+ax^2</span> has a strict minimum and the motion satisfies <span class=\"fl-inline\">m\\ddot x=-2ax</span>. The angular frequency is <span class=\"fl-inline\">\\sqrt{2a/m}</span>.</p><p><b>(d)</b> Positive <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> displacements give forces back toward zero. A positive <span class=\"fl-inline\">z</span> displacement drives the bead farther out, and each sign reverses for the corresponding negative displacement. If the quadratic term vanishes, inspect higher powers. The energies <span class=\"fl-inline\">+bx^4</span> and <span class=\"fl-inline\">-bx^4</span> for <span class=\"fl-inline\">b&gt;0</span> have identical zero curvature at the origin and opposite stability.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Write total energy, relate force to gradient and specify allowed directions.</li><li><b>(b)</b> Obtain the force, give the three curvatures and identify restoring slopes.</li><li><b>(c)</b> Classify the free equilibrium, restrict the track energy and derive the oscillation scale.</li><li><b>(d)</b> Test the transverse directions, test the axial direction and discuss a zero curvature.</li></ul><p><b>Alternative approach.</b> Linearize the three equations of motion. Two modes oscillate and the axial mode has an exponentially growing solution.</p><p><b>Common errors.</b> A force zero is only the equilibrium test. A stable constrained direction cannot establish unconstrained three-dimensional stability.</p>"
 },
 "FRQ-04": {
  "page": 34,
  "why": "<p><b>(a)</b> Mark the force-free point independently. Move the bead by <span class=\"fl-inline\">\\pm h</span> along each chosen direction, release it from rest and measure the initial acceleration before appreciable drift. Keep the charge, electrode voltages and mass fixed. Measure all acceleration components to reveal coupling between axes.</p><p><b>(b)</b> Let <span class=\"fl-inline\">s</span> measure signed displacement and <span class=\"fl-inline\">\\kappa=U''(0)</span> along that axis. Plot <span class=\"fl-inline\">F_s=m a_s</span> in newtons against <span class=\"fl-inline\">s</span> in meters. Near equilibrium <span class=\"fl-inline\">F_s\\simeq-\\kappa s</span>, a line through the origin with slope <span class=\"fl-inline\">-\\kappa</span>.</p><span class=\"fl-display\">\\kappa\\simeq-\\frac{F_s(h)-F_s(-h)}{2h}.</span><p>Positive curvature gives a restoring force. A zero fitted slope requires checking nonlinear terms.</p><p><b>(c)</b> A constant stray force adds an intercept. Reverse the displacement and use the average of the two readings to estimate that bias at small <span class=\"fl-inline\">h</span>. A track can suppress an unstable transverse motion. Release the constraint or rotate it, accounting for gravity and any contact forces.</p><p><b>(d)</b> With only the electric potential energy <span class=\"fl-inline\">q\\phi</span> and no local charge, <span class=\"fl-inline\">\\nabla^2U=0</span>. The principal curvatures therefore sum to zero. The third is <span class=\"fl-inline\">-3k</span> and the force is <span class=\"fl-inline\">+3ks</span> to first order. Releasing a bead on that axis drives it away. Additional mechanical forces would invalidate the zero-trace inference.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Calibrate the origin, compare both displacement signs and measure initial accelerations.</li><li><b>(b)</b> Label the signed axes, connect slope to curvature and give a centered estimate.</li><li><b>(c)</b> Explain an intercept, test for it and check for hidden constraints.</li><li><b>(d)</b> Use the charge-free trace, calculate the last curvature and give the direction of motion.</li></ul><p><b>Alternative approach.</b> Fit the full linear relation between the displacement vector and the initial force. Diagonalizing its symmetric matrix reveals the principal directions.</p><p><b>Common errors.</b> Fitting force magnitudes discards the sign needed to classify stability. Uncoupled measurements along arbitrary axes may miss an unstable combination.</p>"
 },
 "FRQ-05": {
  "page": 35,
  "why": "<p><b>(a)</b> Charges in the conducting material can move. In electrostatic equilibrium they have already redistributed until the bulk field vanishes. Integrating the field along any path in the connected metal gives zero potential difference, so the metal and its surface lie at one potential.</p><p><b>(b)</b> Place a pillbox of face area <span class=\"fl-inline\">A</span> across the surface. As its height tends to zero, the rim flux vanishes for finite fields. The two face normals are opposite. Gauss's law gives</p><span class=\"fl-display\">(E_{\\rm out,n}-E_{\\rm in,n})A=\\frac{\\sigma A}{\\epsilon_0}.</span><p>The inner normal component is zero, so <span class=\"fl-inline\">E_{\\rm out,n}=\\sigma/\\epsilon_0</span>.</p><p><b>(c)</b> Take a narrow rectangular loop with one long edge in the vacuum and one in the metal. Their orientations are opposite. In the thin limit the short sides contribute nothing. Zero circulation then requires equal tangential fields, hence both vanish.</p><span class=\"fl-display\">\\mathbf E_{\\rm out}=\\frac{\\sigma}{\\epsilon_0}\\hat{\\mathbf n}.</span><p>For <span class=\"fl-inline\">\\sigma&lt;0</span> this points into the metal.</p><p><b>(d)</b> Use a patch small compared with both the radius of curvature and the scale of variation of <span class=\"fl-inline\">\\sigma</span>. Make the height much smaller than the lateral dimension. At an ideal corner a unique normal may be absent and the field may diverge. Evaluate a limit along a specified smooth side or use a finite rounding radius.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Explain charge relaxation, give the interior field and infer equipotentiality.</li><li><b>(b)</b> Orient the pillbox, neglect the vanishing rim and solve the normal jump.</li><li><b>(c)</b> Apply zero circulation, eliminate the tangential component and give the signed vector.</li><li><b>(d)</b> State the scale hierarchy, identify the corner problem and specify a physical limit.</li></ul><p><b>Alternative approach.</b> The equipotential condition gives the tangent result by differentiation along the surface. Relate it to the vanishing circulation around the small loop.</p><p><b>Common errors.</b> The two faces of a conducting pillbox carry unequal flux. Assigning equal contributions incorrectly inserts the isolated-sheet factor of one half.</p>"
 },
 "FRQ-06": {
  "page": 36,
  "why": "<p><b>(a)</b> Select smooth points, mark the local outward normals and work at a series of small probe heights. Use separate normal and tangential readings. Repeat at several applied voltages to obtain a range of signed surface densities measured independently, for example from charge on a calibrated flush sensing patch divided by its area.</p><p><b>(b)</b> Plot the field in <span class=\"fl-inline\">\\mathrm{N/C}</span> against <span class=\"fl-inline\">\\sigma</span> in <span class=\"fl-inline\">\\mathrm{C/m^2}</span>. The normal graph is a straight line through zero of slope <span class=\"fl-inline\">1/\\epsilon_0</span>. The tangential graph lies on zero. Reversing the charge reverses the normal field.</p><p><b>(c)</b> An angular error <span class=\"fl-inline\">\\alpha</span> projects a field of magnitude <span class=\"fl-inline\">|E_n|</span> into the tangent channel with magnitude <span class=\"fl-inline\">|E_n\\sin\\alpha|</span>. Rotate to minimize that signal and reverse the tilt to check the sign. A broad probe averages neighboring fields and blurs a narrow peak. Repeat at smaller footprints and controlled heights.</p><p><b>(d)</b> At every smooth point the extrapolated result should approach</p><span class=\"fl-display\">\\epsilon_0 E_n-\\sigma=0,\\qquad E_t=0.</span><p>A rounded edge can have a large field varying over short distances. Both probe size and height must become small relative to the rounding scale. The local normal test cannot be assigned a unique orientation at a mathematical corner.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Establish local axes, approach the surface and vary an independently measured density.</li><li><b>(b)</b> Label axes, predict the signed normal line and give the tangential null.</li><li><b>(c)</b> Explain angular leakage, explain spatial averaging and test both mechanisms.</li><li><b>(d)</b> Compare the two geometries, require convergence on smooth patches and discuss the corner limit.</li></ul><p><b>Alternative approach.</b> Measure potential along several short normals and extrapolate its negative derivative to the surface. Use contour readings to check the tangential field.</p><p><b>Common errors.</b> Inferring <span class=\"fl-inline\">\\sigma</span> from the very field measurement being tested makes the comparison circular. A field measured far from the wall need not be exactly normal to it.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> In the open ball surrounding the proposed trap there is no source charge. Use the field of the electrodes alone, excluding the test particle's own field. Static electric forces give <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, and Gauss's law gives <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span>. Combining them yields</p><span class=\"fl-display\">\\partial_x^2\\phi+\\partial_y^2\\phi+\\partial_z^2\\phi=0.</span><p><b>(b)</b> For charge <span class=\"fl-inline\">q\\ne0</span> the energy <span class=\"fl-inline\">U=q\\phi</span> also satisfies <span class=\"fl-inline\">\\nabla^2U=0</span>. At equilibrium <span class=\"fl-inline\">\\nabla U=0</span>. The three principal curvatures sum to zero. If one is nonzero, there must be a positive and a negative curvature. At least one displacement lowers the energy, making the point a saddle.</p><p><b>(c)</b> For a sphere of radius <span class=\"fl-inline\">r</span> inside the empty region, average over solid angle about the proposed trap center. Differentiating that average gives</p><span class=\"fl-display\">\\frac{d\\langle\\phi\\rangle_r}{dr}</span><span class=\"fl-display\">=\\frac{1}{4\\pi r^2}\\oint_{S_r}\\nabla\\phi\\cdot d\\mathbf a=0.</span><p>The last equality follows from zero enclosed charge. By continuity as <span class=\"fl-inline\">r\\to0</span>, the sphere average equals the central potential. If the center were a strict minimum or maximum, all points on a sufficiently small sphere would be higher or lower. Their average could not equal the center. This also excludes a strict minimum of <span class=\"fl-inline\">q\\phi</span> for either charge sign.</p><p><b>(d)</b> A driven trap requires following motion over the drive cycle. A static minimum of the instantaneous potential is unnecessary for dynamic stability. A quantum bound state has kinetic energy associated with localization, so its total energy cannot be inferred just from the potential of a stationary point particle.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Exclude self-field, state the vacuum and static conditions and derive Laplace's equation.</li><li><b>(b)</b> Identify equilibrium, sum the principal curvatures and diagnose a saddle.</li><li><b>(c)</b> Show the spherical average is constant, identify its central limit and exclude a strict extremum.</li><li><b>(d)</b> Identify the static assumption, explain a driven alternative and include quantum kinetic energy.</li></ul><p><b>Alternative approach.</b> Invoke the mean-value theorem for harmonic functions and explicitly compare a small sphere with the proposed strict extremum.</p><p><b>Common errors.</b> A zero trace alone leaves open the case in which all second derivatives vanish. A source charge at the proposed center also violates the empty-ball hypothesis.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Identify the candidate center independently of the desired voltage pattern. Check that a small ball around it contains no electrodes or source charges. Measure the central potential and voltage on several complete concentric spheres with a common reference, fixed electrode settings and a minimally disturbing probe.</p><p><b>(b)</b> For patches with areas <span class=\"fl-inline\">A_i</span> at radius <span class=\"fl-inline\">r</span>, plot the residual in volts against <span class=\"fl-inline\">r</span> in meters.</p><span class=\"fl-display\">D(r)=\\frac{\\sum_i A_i\\phi_i}{\\sum_i A_i}-\\phi(0).</span><p>The ideal harmonic prediction is zero at every allowed radius. A strict minimum would require a positive residual for every sufficiently small sphere. A positive residual alone is insufficient to prove a minimum since some points could still be lower.</p><p><b>(c)</b> A potential proportional to <span class=\"fl-inline\">x^2+y^2-2z^2</span> rises around the center in a horizontal scan but falls along <span class=\"fl-inline\">z</span>. Sampling mostly near the equator gives too much weight to the positive directions. Measure polar regions and compare successively finer equal-area maps with the individual directional readings.</p><p><b>(d)</b> Record motion over many cycles after small displacements in several directions and at different initial drive phases. Compare bounded motion with the drive on and off. A snapshot of the potential cannot determine the stability of a trajectory in a periodically varying field. Control for mechanical support and damping.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Check the empty ball, control sources and reference and sample full spheres.</li><li><b>(b)</b> Define the weighted residual, plot its zero prediction and state the minimum sign.</li><li><b>(c)</b> Demonstrate the missed axis, explain weighting bias and propose a refinement.</li><li><b>(d)</b> Vary drive phase, monitor repeated motion and distinguish dynamic from static stability.</li></ul><p><b>Alternative approach.</b> Measure the normal electric flux through each sphere to check the empty-region assumption, then use the measured potential map to examine every direction.</p><p><b>Common errors.</b> Equal increments of latitude do not give equal-area patches. A horizontal bowl can be a three-dimensional saddle.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Measure <span class=\"fl-inline\">s</span> from the line. Translation along the line rules out a dependence on axial position, and rotation about it rules out angular dependence. Reflection in a plane perpendicular to the line excludes an axial component. Reflection in a plane containing the line excludes an azimuthal component. The field is radial.</p><p><b>(b)</b> The radial field is tangent to both flat end faces and normal to the curved side. The enclosed charge is <span class=\"fl-inline\">\\lambda L</span>, so</p><span class=\"fl-display\">E_s(2\\pi sL)=\\frac{\\lambda L}{\\epsilon_0},</span><span class=\"fl-display\">\\mathbf E=\\frac{\\lambda}{2\\pi\\epsilon_0 s}\\hat{\\mathbf s}.</span><p>The length cancels. A negative line would reverse the direction.</p><p><b>(c)</b> Integrate radially outward.</p><span class=\"fl-display\">\\phi(2s)-\\phi(s)=-\\frac{\\lambda}{2\\pi\\epsilon_0}\\ln2.</span><p>The electric field at <span class=\"fl-inline\">2s</span> is half that at <span class=\"fl-inline\">s</span>. A point-source field would be one quarter, since a spherical area grows as the square of radius.</p><p><b>(d)</b> Both radii and the Gaussian segment should be small compared with the distance to the ends. Near an end an axial field can appear, and at distances much larger than the whole wire length the finite source looks like a point charge. The ideal <span class=\"fl-inline\">1/s</span> field gives an unbounded logarithmic integral to infinity. Choose a finite reference radius for that model.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> State the radial coordinate, use translation and rotation and exclude nonradial components.</li><li><b>(b)</b> Give the cap flux, equate the side flux to enclosed charge over permittivity and solve.</li><li><b>(c)</b> Integrate for voltage, compute the line ratio and contrast the point ratio.</li><li><b>(d)</b> Describe the length hierarchy, predict the distant finite-source limit and explain the reference issue.</li></ul><p><b>Alternative approach.</b> Sum the transverse Coulomb components of line elements. Paired axial components cancel for a line extending equally in both directions without end.</p><p><b>Common errors.</b> The Gaussian cylinder is a mathematical surface. Its length cancels, but replacing its side area with a spherical area changes the radial power.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Measure the distance from the wire axis, including its radius in the calibration. Use a radial probe near the longitudinal midpoint and hold <span class=\"fl-inline\">\\lambda</span> fixed. Scan over distances large compared with the wire radius and small compared with the distance to either end. Repeat on the opposite side with the radial sign convention adjusted.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">E_s</span> in <span class=\"fl-inline\">\\mathrm{N/C}</span> against <span class=\"fl-inline\">1/s</span> in <span class=\"fl-inline\">\\mathrm{m^{-1}}</span>. The ideal slope is <span class=\"fl-inline\">\\lambda/(2\\pi\\epsilon_0)</span> and the intercept is zero. The ratio <span class=\"fl-inline\">E_s(2s)/E_s(s)</span> should be <span class=\"fl-inline\">1/2</span> for the line and <span class=\"fl-inline\">1/4</span> for a point charge.</p><p><b>(c)</b> If the recorded gap is <span class=\"fl-inline\">g</span> from a wire of radius <span class=\"fl-inline\">a</span>, the true distance is <span class=\"fl-inline\">g+a</span>. Plotting against <span class=\"fl-inline\">1/g</span> overpredicts the field near the surface using the ideal slope. Correct the geometry. At large distances finite ends steepen the radial decay. Vary the wire length at fixed <span class=\"fl-inline\">\\lambda</span> and repeat near its middle to test this effect.</p><p><b>(d)</b> Use a high-impedance voltage probe to compare <span class=\"fl-inline\">s,2s,4s</span> with the same reference. For positive <span class=\"fl-inline\">\\lambda</span> the outward drops obey</p><span class=\"fl-display\">\\phi(s)-\\phi(2s)=\\phi(2s)-\\phi(4s)</span><span class=\"fl-display\">=\\frac{\\lambda\\ln2}{2\\pi\\epsilon_0}.</span><p>Each drop divided by <span class=\"fl-inline\">\\ln2</span> should match the field-plot slope. This comparison eliminates a common voltage offset.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Measure from the axis, hold density and orientation fixed and avoid the ends.</li><li><b>(b)</b> Give labeled axes, predict the line and compare the two ratios.</li><li><b>(c)</b> Explain the origin bias, identify end effects and provide separate controls.</li><li><b>(d)</b> Use doubled radii, obtain equal signed drops and extract the charge scale.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">\\ln E_s</span> against <span class=\"fl-inline\">\\ln s</span> using fixed units for the measured values. The limiting slopes are <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">-2</span>.</p><p><b>Common errors.</b> The wire surface and the wire axis are distinct distance origins. Extending a short-range straight-line fit beyond the wire length can hide the eventual crossover.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Place the positive sheet at <span class=\"fl-inline\">z=0</span> and the negative one at <span class=\"fl-inline\">z=d</span>. For one isolated uniform sheet in vacuum, symmetry makes its field normal to the plane and equal in magnitude on opposite sides. A pillbox of face area <span class=\"fl-inline\">A</span> has flux <span class=\"fl-inline\">2E_1A</span> for positive density <span class=\"fl-inline\">\\sigma</span>.</p><span class=\"fl-display\">E_1=\\frac{\\sigma}{2\\epsilon_0}.</span><p><b>(b)</b> The positive sheet points the field away from itself, and the negative sheet points it toward itself. Below both plates the two contributions are <span class=\"fl-inline\">-E_1</span> and <span class=\"fl-inline\">+E_1</span>. Above both they are <span class=\"fl-inline\">+E_1</span> and <span class=\"fl-inline\">-E_1</span>. In the gap they are both positive.</p><span class=\"fl-display\">\\mathbf E_{\\rm gap}=\\frac{\\sigma}{\\epsilon_0}\\hat{\\mathbf z},</span><span class=\"fl-display\">\\mathbf E_{\\rm outside}=\\mathbf0.</span><p><b>(c)</b> Integrate the uniform field along <span class=\"fl-inline\">+z</span>.</p><span class=\"fl-display\">\\phi(d)-\\phi(0)=-\\int_0^d E_z\\,dz=-\\frac{\\sigma d}{\\epsilon_0}.</span><p>At fixed density, doubling the separation doubles the magnitude of the voltage while leaving the ideal field unchanged.</p><p><b>(d)</b> Use the infinite-sheet approximation well inside the plate outlines with edge distances much greater than <span class=\"fl-inline\">d</span>. Near a finite rim translational symmetry fails. The field develops lateral components, the gap field becomes nonuniform and the external cancellation is incomplete.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use sheet symmetry, form the two-face flux and solve for one field.</li><li><b>(b)</b> Give the directions below, in the gap and above the plates.</li><li><b>(c)</b> Orient the voltage integral, obtain the signed difference and predict fixed-charge scaling.</li><li><b>(d)</b> Specify the scale separation, explain lost symmetry and predict fringing.</li></ul><p><b>Alternative approach.</b> A one-dimensional potential with a constant slope in the gap and zero slopes outside gives the same fields when its slopes have the correct jumps at both sheets.</p><p><b>Common errors.</b> Each isolated sheet contributes half the gap field. Keeping voltage fixed while increasing separation is a different experimental condition.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Mark the positive normal from the lower positive plate to the upper negative plate. Keep the charge densities fixed while varying the gap. In the central region use a calibrated probe to measure <span class=\"fl-inline\">E_z</span> and a high-impedance meter to read <span class=\"fl-inline\">V=\\phi(0)-\\phi(d)</span>. Survey exterior points at matched distances above and below the plates.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">E_z</span> in <span class=\"fl-inline\">\\mathrm{V/m}</span> against <span class=\"fl-inline\">d</span> in meters. The central trace is approximately horizontal at <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. The voltage <span class=\"fl-inline\">V</span> in volts rises linearly from zero with slope <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. A change in slope or intercept can be tested against the independently measured central field.</p><p><b>(c)</b> If the densities are <span class=\"fl-inline\">+\\sigma_1</span> and <span class=\"fl-inline\">-\\sigma_2</span>, an ideal sheet calculation gives</p><span class=\"fl-display\">E_{\\rm above}=\\frac{\\sigma_1-\\sigma_2}{2\\epsilon_0},</span><span class=\"fl-display\">E_{\\rm below}=-E_{\\rm above}.</span><p>This produces a broad residual even above central regions. Fringing is strongest near the perimeter and includes transverse components. Scan from the center to the rim, then independently check the total charges and active areas.</p><p><b>(d)</b> Increase <span class=\"fl-inline\">W</span> at fixed <span class=\"fl-inline\">d</span> and fixed charge densities. The central region should approach the ideal uniform field with smaller outside residuals for balanced plates. Within a distance of order <span class=\"fl-inline\">d</span> of the new rim, fringing can remain significant. Repeat at the same distance from the rim to compare edge profiles.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Specify polarity, hold density fixed and place interior and exterior probes.</li><li><b>(b)</b> Give the field trace, label the voltage line and equate its slope to the field.</li><li><b>(c)</b> Derive the imbalance field, identify spatial fringing and propose independent charge checks.</li><li><b>(d)</b> Vary the width, predict the central limit and distinguish the near-rim measurement.</li></ul><p><b>Alternative approach.</b> Hold the plate geometry fixed and translate a small vector probe across the edge. Compare the growth of transverse components with the nearly normal central field.</p><p><b>Common errors.</b> Changing width at fixed total charge also changes charge density. The plate charge must scale with area for this particular width test.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Take concentric Gaussian spheres in vacuum. The uniform spherical charge is invariant under every rotation about the center. The field is radial, with one signed radial component on each Gaussian sphere. Use an outward normal and <span class=\"fl-inline\">\\phi(\\infty)=0</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">r&lt;R</span> the enclosed charge vanishes. For <span class=\"fl-inline\">r&gt;R</span> the entire charge is enclosed. Dividing each flux by <span class=\"fl-inline\">4\\pi r^2</span> gives</p><span class=\"fl-display\">E_r=0\\quad(r&lt;R),\\qquad</span><span class=\"fl-display\">E_r=\\frac{Q}{4\\pi\\epsilon_0r^2}\\quad(r&gt;R).</span><p>At the origin the field vanishes by symmetry.</p><p><b>(c)</b> Integration from infinity to <span class=\"fl-inline\">R</span> gives <span class=\"fl-inline\">Q/(4\\pi\\epsilon_0 R)</span>. The remaining integral through the interior is zero, so the potential has this same nonzero value everywhere inside. For <span class=\"fl-inline\">\\sigma=Q/(4\\pi R^2)</span> the normal jump is</p><span class=\"fl-display\">E_r(R^+)-E_r(R^-)=\\frac{\\sigma}{\\epsilon_0}.</span><p><b>(d)</b> Every closed surface strictly inside still has zero net flux, but spherical symmetry is lost. More positive charge at the north pole and less at the south both change the center field toward the south. The exact center potential stays <span class=\"fl-inline\">Q/(4\\pi\\epsilon_0 R)</span> because every charge element is still the same distance from that point.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose concentric surfaces, justify radial constancy and fix the reference.</li><li><b>(b)</b> Identify both enclosed charges, find the interior field and find the exterior field.</li><li><b>(c)</b> Integrate to the shell, extend the constant inward and verify the normal jump.</li><li><b>(d)</b> Retain zero net interior flux, predict the center field direction and explain unchanged center potential.</li></ul><p><b>Alternative approach.</b> Add the potential contribution <span class=\"fl-inline\">k\\,dq/R</span> directly at the center. Use the integral of the field to show that it applies to the entire interior only in the uniform case.</p><p><b>Common errors.</b> An insulating shell can retain the prescribed uneven charge. A conductor at equilibrium would redistribute charge and obey a different boundary constraint.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> Locate the center and radius without using the field data. Map the potential relative to a calibrated distant reference along several radii. Record signed radial field values separately. Keep the shell fixed, maintain the total charge and avoid perturbing the distribution.</p><p><b>(b)</b> Set <span class=\"fl-inline\">x=r/R</span> and take <span class=\"fl-inline\">\\phi(\\infty)=0</span>. A concentric sphere encloses no charge inside the shell and encloses <span class=\"fl-inline\">Q</span> outside it. Gauss's law gives the normalized radial field</p><span class=\"fl-display\">\\frac{E_rR}{V_s}=\\begin{cases}0,&amp;x&lt;1,\\\\1/x^2,&amp;x&gt;1.\\end{cases}</span><p>Integrate the exterior field from the observation radius to infinity to obtain <span class=\"fl-inline\">\\phi=Q/(4\\pi\\epsilon_0 r)</span>. Continuing inward from the shell adds no potential difference because the interior field vanishes.</p><span class=\"fl-display\">\\frac{\\phi}{V_s}=\\begin{cases}1,&amp;0\\le x\\le1,\\\\1/x,&amp;x&gt;1.\\end{cases}</span><p>The potential reaches one from both sides. The normalized field has distinct one-sided limits of zero and one. Its value at the ideal charge sheet cannot be assigned by continuity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-2-05-14.svg\" width=\"720\" height=\"467\" alt=\"Inside the shell the potential ratio stays at one and the field ratio stays at zero. Outside, the potential falls as one over radius and the field as the inverse square. The potential is continuous at the shell but the radial field jumps.\"></button><figcaption>Here <span class=\"fl-inline\">V_s</span> is the surface potential. The dashed vertical line locates the shell. Gold rings show the inner and outer limits of the field, and the central dot marks the potential at the surface.</figcaption></figure><p><b>(c)</b> A wrong reference shifts the potential graph vertically, including its large-distance limit. A probe that averages across the shell rounds the field jump. Check the potential reference independently, then reduce the sensor footprint and take one-sided measurements without straddling the surface.</p><p><b>(d)</b> Take <span class=\"fl-inline\">+z</span> toward the north pole. Moving positive charge <span class=\"fl-inline\">\\Delta q</span> from south to north removes an upward field and adds a downward field at the center. In the small-patch limit,</p><span class=\"fl-display\">\\Delta E_z\\simeq-\\frac{2k\\Delta q}{R^2}.</span><p>The change should reverse if the transfer is reversed. The flux through every closed surface wholly inside remains zero, and exterior enclosing surfaces still give <span class=\"fl-inline\">Q/\\epsilon_0</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Calibrate the center and radius, vary direction and control charge and probe loading.</li><li><b>(b)</b> Give the two interior lines, both exterior decays and the one-sided limits.</li><li><b>(c)</b> Predict the voltage shift, explain field averaging and give distinct controls.</li><li><b>(d)</b> Determine the center direction, calculate the two-patch contribution and identify an unchanged flux.</li></ul><p><b>Alternative approach.</b> Compare opposite radial scans before and after the transfer. Differences reveal angular structure while eliminating common instrument offsets.</p><p><b>Common errors.</b> Zero flux through an interior sphere constrains the integral. It cannot establish zero field at every sampled point after charge symmetry is broken.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Assume a spherically symmetric source and measure outside it. Parameterize the trial field relative to the measured value at <span class=\"fl-inline\">R</span>, so the exponent acts on a dimensionless ratio.</p><span class=\"fl-display\">E(r)=E(R)\\left(\\frac{R}{r}\\right)^{2+\\delta}.</span><p><b>(b)</b> The flux on a sphere is <span class=\"fl-inline\">4\\pi r^2E(r)</span> for an outward radial field. Its area grows by a factor of four when the radius doubles. Thus</p><span class=\"fl-display\">F=\\frac{\\Phi(2R)}{\\Phi(R)}=4\\cdot 2^{-(2+\\delta)}=2^{-\\delta},</span><span class=\"fl-display\">\\delta=-\\frac{\\ln F}{\\ln2}.</span><p><b>(c)</b> With <span class=\"fl-inline\">F=1+\\eta</span> and <span class=\"fl-inline\">|\\eta|\\le0.001</span>, approximate <span class=\"fl-inline\">\\ln(1+\\eta)</span> by <span class=\"fl-inline\">\\eta</span>. This gives</p><span class=\"fl-display\">|\\delta|\\lesssim\\frac{0.001}{\\ln2}\\simeq1.44\\times10^{-3}.</span><p>A ratio below one implies <span class=\"fl-inline\">\\delta&gt;0</span>, a field that falls faster than inverse square. The bound applies to the tested radii under the assumed power law.</p><p><b>(d)</b> For <span class=\"fl-inline\">s=r/R</span>, plot <span class=\"fl-inline\">Y=\\ln[\\Phi(sR)/\\Phi(R)]</span> against <span class=\"fl-inline\">X=\\ln s</span>. A constant offset <span class=\"fl-inline\">b</span> in <span class=\"fl-inline\">Y</span> gives <span class=\"fl-inline\">Y=b-\\delta X</span>. Several <span class=\"fl-inline\">s</span> values separate the slope from the intercept. A radius-dependent calibration error can still mimic a slope, so verify the length scale and leakage separately.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> State radial symmetry, fix the normalization and write the dimensionless power law.</li><li><b>(b)</b> Include the spherical area, simplify the ratio and invert the logarithm.</li><li><b>(c)</b> Linearize the logarithm, obtain a numerical tolerance and interpret the sign.</li><li><b>(d)</b> Linearize several ratios, distinguish slope from offset and identify a remaining systematic.</li></ul><p><b>Alternative approach.</b> Use the endpoints directly. The exact range runs from <span class=\"fl-inline\">-\\ln(1.001)/\\ln2</span> to <span class=\"fl-inline\">-\\ln(0.999)/\\ln2</span>.</p><p><b>Common errors.</b> Using the inverse-square form of Gauss's law to assert equal fluxes assumes the result under test. A finite tolerance also cannot establish that <span class=\"fl-inline\">\\delta</span> is exactly zero.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Center the spherical probes on the source, calibrate each radius and map the normal field over the full area. Record a reference reading at <span class=\"fl-inline\">R</span> between measurements at other radii to monitor drift. Repeat with the source off to estimate background and monitor charge leakage.</p><p><b>(b)</b> Use the measured ratio <span class=\"fl-inline\">F_m(s)=G s^{-\\delta}</span>. Plot <span class=\"fl-inline\">\\ln F_m</span> vertically against <span class=\"fl-inline\">\\ln s</span> horizontally. Both axes are dimensionless. The intercept is <span class=\"fl-inline\">\\ln G</span> and the slope is <span class=\"fl-inline\">-\\delta</span>. Equal radii provide a direct intercept check.</p><p><b>(c)</b> Exchange the two channels while preserving the order of the radii in the ratio. The gain factor becomes <span class=\"fl-inline\">1/G</span>. The geometric mean of the two readings is the physical ratio for stable gains. A fractional error <span class=\"fl-inline\">e</span> in a radius changes the assigned area by about <span class=\"fl-inline\">2e</span>. An error varying with radius can imitate a slope, so measure radii independently.</p><p><b>(d)</b> Dividing eliminates the constant gain.</p><span class=\"fl-display\">\\frac{F_m(4)}{F_m(2)}=2^{-\\delta},\\qquad</span><span class=\"fl-display\">\\delta=-\\frac{\\ln[F_m(4)/F_m(2)]}{\\ln2}.</span><p>Agreement of the two ratios within their joint uncertainty supports <span class=\"fl-inline\">\\delta=0</span> over that range. Repeat with other <span class=\"fl-inline\">s</span> and bound residual systematics before quoting a tolerance.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Align spheres, integrate normal fields and monitor source stability.</li><li><b>(b)</b> Give the ratio model, choose both log axes and identify slope and intercept.</li><li><b>(c)</b> Predict the gain reversal, remove it and explain the area bias.</li><li><b>(d)</b> Cancel the gain, solve for the exponent and interpret the null within uncertainty.</li></ul><p><b>Alternative approach.</b> Measure the slope using all radius pairs and repeat with the channels swapped. A consistent slope with opposite intercepts tests the constant-gain model.</p><p><b>Common errors.</b> A multiplicative gain gives an additive offset in a logarithm. A constant voltage background generally requires subtraction before taking logarithms.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\hat{\\mathbf n}</span> point from the conductor into the vacuum. The tangential field is zero at a static conducting surface. A pillbox with its lower face in the field-free metal gives <span class=\"fl-inline\">\\mathbf E_{\\rm out}=(\\sigma/\\epsilon_0)\\hat{\\mathbf n}</span>.</p><p><b>(b)</b> Treat the patch as locally flat. Its own field immediately outside is <span class=\"fl-inline\">+\\sigma\\hat{\\mathbf n}/(2\\epsilon_0)</span>, and immediately inside it is the opposite. The field of the other charges is smooth through the patch. Subtracting the outer self-field, or averaging the two limiting total fields, gives</p><span class=\"fl-display\">\\mathbf E_{\\rm other}=\\frac{\\sigma}{2\\epsilon_0}\\hat{\\mathbf n}.</span><p>The force on area <span class=\"fl-inline\">A</span> is <span class=\"fl-inline\">\\sigma A\\mathbf E_{\\rm other}</span>, directed outward.</p><p><b>(c)</b> The outward pressure is</p><span class=\"fl-display\">p=\\frac{\\sigma^2}{2\\epsilon_0}=\\frac{\\epsilon_0E_{\\rm out}^2}{2}.</span><p>A field ratio of three gives a pressure ratio of nine. Equal potential on both patches permits different normal gradients and hence different forces per area.</p><p><b>(d)</b> Reversing all source charges reverses both the patch charge and the field acting on it, so the pressure remains outward. Near a tip the patch must be small compared with the local curvature radius and variation scale. Measure or calculate the local field. Curvature alone does not determine it.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient the normal, give the interior field and apply the exterior boundary law.</li><li><b>(b)</b> Identify the self-field, subtract or average and multiply by the patch charge.</li><li><b>(c)</b> Give both pressure forms, compute the ratio and explain equal potentials.</li><li><b>(d)</b> Check charge reversal, state the patch limit and distinguish geometry from the field value.</li></ul><p><b>Alternative approach.</b> In a vacuum the normal Maxwell stress just outside a perfect conductor with purely normal field is <span class=\"fl-inline\">\\epsilon_0 E_n^2/2</span>. The stress inside the field-free metal vanishes.</p><p><b>Common errors.</b> Multiplying the patch charge by the entire exterior field doubles the pressure. The force law excludes the patch's own field.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> Use small patches with known areas and normals on exposed, differently curved portions of the same conductor. Measure the normal force difference with the electrode charged and discharged, subtracting the support load. Determine the local field independently from potential differences along the normal.</p><p><b>(b)</b> Plot the corrected pressure <span class=\"fl-inline\">F_n/A</span> in pascals against the squared normal field in <span class=\"fl-inline\">(\\mathrm{V/m})^2</span>. The model predicts a line through zero of slope <span class=\"fl-inline\">\\epsilon_0/2</span>. In SI units the slope has units <span class=\"fl-inline\">\\mathrm{F/m}</span>. Repeat at several voltages while keeping the shape fixed.</p><p><b>(c)</b> A residual mechanical force <span class=\"fl-inline\">F_0</span> shifts the intercept by <span class=\"fl-inline\">F_0/A</span>. Test it at zero field. Keeping the self-field gives <span class=\"fl-inline\">p_{\\rm wrong}=\\sigma E_n=\\epsilon_0 E_n^2</span>, a slope twice the correct value. A zero-field offset subtraction cannot fix this slope error.</p><p><b>(d)</b> At the common potential the tip can have a steeper exterior gradient. The pressure ratio is</p><span class=\"fl-display\">\\frac{p_{\\rm tip}}{p_{\\rm flat}}=\\left(\\frac{E_{\\rm tip}}{E_{\\rm flat}}\\right)^2=4.</span><p>Reversing the entire applied field changes neither pressure. A polarity-dependent difference suggests a residual field or another force. Check the footprint against the size of the tip.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Measure a normal force, calibrate area and field independently and take a mechanical baseline.</li><li><b>(b)</b> Label the squared-field axes, give slope and units and give the intercept.</li><li><b>(c)</b> Quantify a constant offset, show the factor of two and distinguish intercept and slope.</li><li><b>(d)</b> Use the two fields, give the pressure ratio and test polarity.</li></ul><p><b>Alternative approach.</b> Plot force against <span class=\"fl-inline\">A E_n^2</span> for patches with sufficiently uniform field. The slope is again <span class=\"fl-inline\">\\epsilon_0/2</span>.</p><p><b>Common errors.</b> An average field over a broad patch need not give the correct pressure. The force depends on the area average of the squared normal field.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">V_c</span> be the potential of the connected conducting wall. At equilibrium the field vanishes in the metal, so the wall has a single potential. The empty cavity contains no charge. Its potential obeys</p><span class=\"fl-display\">\\nabla^2\\phi=0,\\qquad \\phi|_{\\rm wall}=V_c.</span><p><b>(b)</b> The constant function <span class=\"fl-inline\">\\phi=V_c</span> satisfies both requirements. Its difference from any other admissible solution is harmonic and zero on the entire boundary. By uniqueness this difference vanishes. Thus <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi=\\mathbf0</span> throughout, whatever the cavity shape.</p><p><b>(c)</b> Moving an exterior charge redistributes the outer surface charge. The isolated conductor's potential can shift relative to infinity, carrying the entire cavity potential with it. The cavity still has zero field and zero inner surface charge. The total metal charge stays <span class=\"fl-inline\">Q</span>.</p><p><b>(d)</b> Draw a closed Gaussian surface in the metal enclosing the cavity. Its flux vanishes because the metal has zero field. Thus</p><span class=\"fl-display\">q+Q_{\\rm in}=0,\\qquad Q_{\\rm in}=-q.</span><p>Charge conservation for the isolated metal gives <span class=\"fl-inline\">Q_{\\rm out}=Q-Q_{\\rm in}=Q+q</span>. The internal source invalidates the homogeneous Laplace equation throughout the cavity. Its field need not vanish there.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Establish equipotentiality, use the empty region and set the complete boundary value.</li><li><b>(b)</b> Construct a constant solution, apply uniqueness and infer the zero field.</li><li><b>(c)</b> Explain outer redistribution, distinguish a common potential shift and identify the unchanged interior.</li><li><b>(d)</b> Use a Gaussian surface in metal, conserve the metal charge and identify the failed source condition.</li></ul><p><b>Alternative approach.</b> Integrate <span class=\"fl-inline\">|\\nabla(\\phi-V_c)|^2</span> over the empty cavity and use the zero boundary difference to show the integral vanishes.</p><p><b>Common errors.</b> A floating conductor need not be at zero potential. An exterior Gaussian surface surrounds both the metal and the suspended charge.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Prepare a closed empty cavity with no internal driven electrodes. Vary external plate voltages in steps and wait for electrostatic equilibrium. Record the voltage difference between two fixed interior points with a minimally perturbing sensor and measure an exterior field as a positive control. Avoid an unshielded lead passing through an opening.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">\\phi_B-\\phi_A</span> in volts against the measured external field in <span class=\"fl-inline\">\\mathrm{V/m}</span>. The ideal trace is zero for every settled setting. The slope and intercept vanish. Both interior potentials relative to ground may shift together because the metal is isolated.</p><p><b>(c)</b> A gap in the wall can admit a field concentrated near the gap. Close it and repeat at several locations. A transient from switching the electrodes can also produce a signal. Increase the waiting time and compare settled readings with the initial peaks. A residual instrument offset can be checked by exchanging input leads.</p><p><b>(d)</b> The added charge <span class=\"fl-inline\">q</span> requires total <span class=\"fl-inline\">-q</span> on the inner surface and <span class=\"fl-inline\">+q</span> on the outer surface of the neutral metal. A field can now exist in the cavity. Measure the potential difference along the metal after settling. It should remain zero. A flux measurement over a surface lying fully in the metal also has the null prediction</p><span class=\"fl-display\">\\oint\\mathbf E\\cdot d\\mathbf a=\\frac{q-q}{\\epsilon_0}=0.</span>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Keep the wall closed, vary the exterior source and obtain an independent exterior reading.</li><li><b>(b)</b> Label the differential plot, give the ideal null and explain a common potential shift.</li><li><b>(c)</b> Identify spatial leakage, distinguish transients and provide controls for each.</li><li><b>(d)</b> Obtain the inner charge, obtain the outer charge and test the metal field.</li></ul><p><b>Alternative approach.</b> Compare cable-free differential measurements inside with exterior readings before and after moving a charge. Repeat with grounded metal to check the common potential independently.</p><p><b>Common errors.</b> A wire to ground can change the isolated conductor's net charge. Zero field in metal also does not guarantee zero field in a cavity containing a source.</p>"
 }
});
