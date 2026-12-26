Feynman.add('2-04', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A single-valued potential gives <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. Taking its curl gives zero wherever the potential is smooth. Conversely, in a simply connected region this curl condition makes the integral around every closed loop vanish. A nonzero divergence is allowed where charge is present.</p>",
  "other": {
   "A": "<p>A smooth region containing a nonzero charge density can have a well-defined potential with <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0\\ne0</span>.</p>",
   "B": "<p>A potential that varies linearly in <span class=\"fl-inline\">x</span> produces a nonzero uniform field and still has one value at each point.</p>",
   "D": "<p>Supports can keep source charges at rest. The mathematical test concerns the field along closed paths, independent of how the charges are held.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>Divergence measures sources. A source-free field can circulate. For this field, the two derivatives entering the divergence vanish. The curl in the <span class=\"fl-inline\">z</span> direction is <span class=\"fl-inline\">\\partial_xE_y-\\partial_yE_x=2a</span>. A rectangular loop in the plane therefore has nonzero circulation, excluding a static scalar potential.</p>",
  "other": {
   "B": "<p>The diagonal derivatives vanish, but <span class=\"fl-inline\">\\partial_xE_y=a</span> and <span class=\"fl-inline\">\\partial_yE_x=-a</span> enter the curl with opposite signs.</p>",
   "C": "<p>This uses cross derivatives for the divergence. Its terms are <span class=\"fl-inline\">\\partial_x E_x</span> and <span class=\"fl-inline\">\\partial_y E_y</span>, both zero here.</p>",
   "D": "<p>At positive <span class=\"fl-inline\">x</span> on the <span class=\"fl-inline\">x</span> axis the field points toward <span class=\"fl-inline\">+y</span>, consistent with positive circulation about <span class=\"fl-inline\">z</span>. There is no radial contraction.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>The field is defined by the sources. For a sufficiently small probe the sources stay fixed, so changing the sign of the probe changes the force <span class=\"fl-inline\">\\mathbf F=q\\mathbf E</span> without changing the field. A negative charge is pushed toward increasing potential.</p>",
  "other": {
   "A": "<p>For fixed sources the electric field keeps its direction. The test charge determines the direction of the resulting force relative to that field.</p>",
   "B": "<p>Dividing the force by the known negative probe charge recovers the same source field as a positive probe would give.</p>",
   "C": "<p>Since <span class=\"fl-inline\">U=q\\phi</span>, a negative charge lowers its potential energy by moving toward higher electric potential.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Divide the original force by the positive charge to recover the field.</p><span class=\"fl-display\">E_x=\\frac{6.0\\times10^{-6}\\,\\mathrm N}{2.0\\times10^{-9}\\,\\mathrm C}</span><span class=\"fl-display\">=3.0\\times10^3\\,\\mathrm{N/C}.</span><p>The replacement probe feels <span class=\"fl-inline\">F_x=(-1.0\\times10^{-9})E_x=-3.0\\,\\mu\\mathrm N</span>. Reversing the field as well as the probe charge would predict the wrong force direction.</p>",
  "other": {
   "A": "<p>The original positive probe feels a force to the right, fixing the source field to the right. A negative probe feels the opposite force.</p>",
   "C": "<p>The charge magnitude is halved. In the unchanged field the force magnitude must also halve to <span class=\"fl-inline\">3.0\\,\\mu\\mathrm N</span>.</p>",
   "D": "<p>This reverses the known field and retains the old force magnitude despite halving the charge magnitude.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>Define <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span> from source to observation point. The unit vector <span class=\"fl-inline\">\\hat{\\mathbf R}=\\mathbf R/R</span> supplies direction. Multiplication by <span class=\"fl-inline\">1/R^2</span> gives <span class=\"fl-inline\">\\mathbf R/R^3</span> with inverse-square magnitude. The charge sign enters separately through <span class=\"fl-inline\">kq</span>.</p>",
  "other": {
   "A": "<p>The numerator points from observation to source. Its length cancels one power of distance, so the magnitude also decays too slowly.</p>",
   "C": "<p>A sum of positions depends on the choice of origin. Translating the entire source and observation point leaves their separation unchanged.</p>",
   "D": "<p>This is just the unit vector along the displacement. It lacks the inverse-square dependence of the magnitude.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 6,
  "why": "<p>The observation point lies to the right of a positive source, so the field is positive along <span class=\"fl-inline\">x</span>. The separation is <span class=\"fl-inline\">3a</span> and the field falls as its inverse square. Using the reversed displacement over the squared distance would give both the wrong direction and the wrong units.</p>",
  "other": {
   "B": "<p>With positive <span class=\"fl-inline\">q</span> and <span class=\"fl-inline\">4a&gt;a</span>, the field points to the right. The magnitude is correct but the sign is reversed.</p>",
   "C": "<p>This uses the observation coordinate as the distance. The source is at <span class=\"fl-inline\">a</span>, leaving a separation of <span class=\"fl-inline\">3a</span>.</p>",
   "D": "<p>The field points toward increasing <span class=\"fl-inline\">x</span>, and the entire separation <span class=\"fl-inline\">3a</span> must be squared in the denominator.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>Evaluate every source field at the same observation point. Add the signed <span class=\"fl-inline\">x</span>, <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> components separately, then take the magnitude if needed. For example, two opposite contributions of equal magnitude give zero even though their individual magnitudes are positive.</p>",
  "other": {
   "A": "<p>Equal fields pointing in opposite directions should cancel. Summing positive magnitudes would turn cancellation into reinforcement.</p>",
   "B": "<p>Dividing by the number of sources would give a mean contribution. Each source supplies its full field in the superposition.</p>",
   "D": "<p>Pair forces describe interactions of the source particles with one another. The required quantity is force per test charge at the specified observation point.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 7,
  "why": "<p>The eastward components leave <span class=\"fl-inline\">8-5=3\\,\\mathrm{N/C}</span>. The northward component is <span class=\"fl-inline\">4\\,\\mathrm{N/C}</span>. These components are perpendicular, giving magnitude <span class=\"fl-inline\">\\sqrt{3^2+4^2}=5\\,\\mathrm{N/C}</span>. Summing positive magnitudes would miss both cancellation and direction.</p>",
  "other": {
   "A": "<p>This adds all three magnitudes, including the westward component that opposes the eastward one.</p>",
   "B": "<p>This adds the remaining eastward and northward components as if they pointed along the same line.</p>",
   "C": "<p>The eastward component is indeed <span class=\"fl-inline\">3\\,\\mathrm{N/C}</span>, but the northward component also contributes to the magnitude.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>Reflection through the perpendicular bisector exchanges the two equal sources. Their components along the source axis have opposite signs, and the components toward the observation point along the bisector have equal signs. At the midpoint all components vanish, so that special point is excluded here.</p>",
  "other": {
   "B": "<p>Complete cancellation requires two equal and opposite fields. Away from the midpoint both fields point to the same side of the line through the charges.</p>",
   "C": "<p>This is the component pattern for opposite charges of equal magnitude. Here both perpendicular projections have the same sign.</p>",
   "D": "<p>Positive charges give outward fields from two different centers. Their projections along the line joining those centers have opposite signs.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 8,
  "why": "<p>At <span class=\"fl-inline\">(0,a)</span> each charge is a distance <span class=\"fl-inline\">\\sqrt2 a</span> away. The field from each has magnitude <span class=\"fl-inline\">kq/(2a^2)</span>, and its upward projection is that magnitude divided by <span class=\"fl-inline\">\\sqrt2</span>. Add the two upward projections. Only the horizontal components cancel.</p>",
  "other": {
   "A": "<p>Both charges lie below the observation point and give positive <span class=\"fl-inline\">y</span> components. Reflection symmetry cancels only the <span class=\"fl-inline\">x</span> components.</p>",
   "B": "<p>The two charges are related by reflection across the <span class=\"fl-inline\">y</span> axis, so neither horizontal direction is preferred.</p>",
   "D": "<p>Each charge is at distance <span class=\"fl-inline\">\\sqrt2a</span> and each field is tilted by <span class=\"fl-inline\">45^\\circ</span> to the vertical. Both the squared distance and the projection matter.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 9,
  "why": "<p>Moving a test charge from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span>, the field does work <span class=\"fl-inline\">q\\int_A^B\\mathbf E\\cdot d\\boldsymbol\\ell</span>. The potential energy change is the negative of that work. Divide by <span class=\"fl-inline\">q</span> to get the potential change. The dot product accounts for whether a step is along, across or against the field.</p>",
  "other": {
   "A": "<p>The positive line integral gives the work done by the field per unit charge. The potential change has the opposite sign.</p>",
   "C": "<p>Multiplying by <span class=\"fl-inline\">q</span> gives work in joules. A potential difference has units of joules per coulomb and is independent of the probe charge.</p>",
   "D": "<p>Field magnitude would count even a perpendicular step along an equipotential. The signed projection on the path is essential.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 9,
  "why": "<p>The segment parallel to the field contributes <span class=\"fl-inline\">(200)(0.030)=6.0\\,\\mathrm V</span> to the line integral. The transverse segment contributes zero because its tangent is perpendicular to the field. The potential change is the negative of that integral.</p>",
  "other": {
   "A": "<p>This gives the work per unit charge done by the electric field. Potential decreases in the direction of the field.</p>",
   "B": "<p>The straight-line distance is <span class=\"fl-inline\">5.0\\,\\mathrm{cm}</span>, but only its <span class=\"fl-inline\">3.0\\,\\mathrm{cm}</span> projection onto the field enters the dot product.</p>",
   "C": "<p>This multiplies the full path length of <span class=\"fl-inline\">7.0\\,\\mathrm{cm}</span> by the field and also omits the negative sign for the potential change.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 10,
  "why": "<p>Write the new potential as <span class=\"fl-inline\">\\phi'=\\phi+C</span>. The derivative of a constant is zero, so <span class=\"fl-inline\">\\mathbf E'=-\\nabla\\phi'=\\mathbf E</span>. The two copies of <span class=\"fl-inline\">C</span> also cancel in <span class=\"fl-inline\">\\phi'_B-\\phi'_A</span>. A fixed charge's assigned potential energy changes by the same amount <span class=\"fl-inline\">qC</span> at every point.</p>",
  "other": {
   "A": "<p>Adding a uniform field would require a potential term linear in position. A constant shift has zero gradient.</p>",
   "B": "<p>The energy of a given charge shifts by <span class=\"fl-inline\">qC</span> everywhere. A spatially constant energy shift gives no extra force.</p>",
   "D": "<p>The electric flux is unchanged since the field is unchanged. The charge inferred from Gauss's law therefore stays the same.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 10,
  "why": "<p>Differentiating <span class=\"fl-inline\">bx</span> gives <span class=\"fl-inline\">b</span>, so <span class=\"fl-inline\">E_x=-b</span> both before and after the change. To add a uniform field along <span class=\"fl-inline\">x</span> one would have to change the slope of the potential. A vertical shift of its graph changes only the reference.</p>",
  "other": {
   "B": "<p>This is the slope of the potential. The electric field is its negative.</p>",
   "C": "<p>Only the derivative of <span class=\"fl-inline\">C</span> is zero. The original <span class=\"fl-inline\">bx</span> term still contributes its nonzero slope.</p>",
   "D": "<p>This would require a second linear term with slope <span class=\"fl-inline\">b</span>. Adding the constant shifts the intercept alone.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>The potential difference is the change in energy per unit charge. With the corresponding zero of energy, <span class=\"fl-inline\">U=q\\phi</span>. The units check is <span class=\"fl-inline\">\\mathrm{C}\\cdot\\mathrm{V}=\\mathrm J</span>. Dividing by charge again would give the wrong units, and multiplying field by charge gives force.</p>",
  "other": {
   "A": "<p>The potential is already energy per charge. Dividing by charge again gives units of joules per coulomb squared.</p>",
   "C": "<p>Charge times electric field gives force. A displacement and an integration are needed to obtain an energy change from a force.</p>",
   "D": "<p>The minus sign appears when taking the negative gradient to obtain force. With <span class=\"fl-inline\">U=q\\phi</span> this gives <span class=\"fl-inline\">\\mathbf F=q\\mathbf E</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 12,
  "why": "<p>Use <span class=\"fl-inline\">\\Delta U=q\\Delta\\phi</span>. Multiplication by a negative charge reverses the sign of the potential change.</p><span class=\"fl-display\">\\Delta U=(-2.0\\times10^{-6}\\,\\mathrm C)(3.0\\,\\mathrm V)</span><span class=\"fl-display\">=-6.0\\,\\mu\\mathrm J.</span><p>The field does positive work in this displacement. A negative particle can lose potential energy while moving to higher electric potential.</p>",
  "other": {
   "A": "<p>This uses the magnitude of the charge. For a negative charge, a positive potential change lowers the potential energy.</p>",
   "B": "<p>The direction is correct, but the number <span class=\"fl-inline\">1.5</span> comes from division. Multiply coulombs by volts to obtain joules.</p>",
   "C": "<p>Dividing potential by charge gives neither the energy units nor the correct magnitude. The negative charge also reverses the sign of the change.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 12,
  "why": "<p>The gradient points along the direction of steepest increase. The electrostatic field is <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, so at this point it points toward decreasing <span class=\"fl-inline\">x</span>. A positive probe released there initially accelerates down the potential slope.</p>",
  "other": {
   "B": "<p>This is the direction of <span class=\"fl-inline\">\\nabla\\phi</span>. The electric field points in the direction of steepest potential decrease.</p>",
   "C": "<p>Adding a constant can make the potential positive without changing the field. The given nonzero slope already excludes a zero field.</p>",
   "D": "<p>The first derivatives determine the field direction. Its divergence would require information about second derivatives of the potential.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 13,
  "why": "<p>As <span class=\"fl-inline\">x</span> increases, the potential rises. A centered difference gives the exact slope for this linear map.</p><span class=\"fl-display\">E_x=-\\frac{16-10}{0.030}\\,\\mathrm{V/m}=-200\\,\\mathrm{V/m}.</span><p>Leaving out the minus sign reverses the field. Leaving the separation in centimeters would change its numerical value by a factor of a hundred.</p>",
  "other": {
   "A": "<p>The rate of increase is <span class=\"fl-inline\">+200\\,\\mathrm{V/m}</span>. Negating that slope gives the field.</p>",
   "B": "<p>Dividing six volts by three centimetres gives <span class=\"fl-inline\">2\\,\\mathrm{V/cm}</span>. Converting to metres and taking the negative of the slope are both necessary.</p>",
   "D": "<p>The sign is correct. The size is <span class=\"fl-inline\">2.0\\,\\mathrm{V/cm}</span>, or one hundred times that numerical value in volts per metre.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 13,
  "why": "<p>The value of a function at a point does not give its slope. Both <span class=\"fl-inline\">\\phi=0</span> everywhere and <span class=\"fl-inline\">\\phi=bx</span> vanish at the origin, yet their fields are <span class=\"fl-inline\">\\mathbf0</span> and <span class=\"fl-inline\">-b\\hat{\\mathbf x}</span>. To determine the charge density one needs the divergence of the field, not the local potential value.</p>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">\\phi=bx</span> with <span class=\"fl-inline\">b\\ne0</span>, the potential vanishes at <span class=\"fl-inline\">x=0</span> while the field is the nonzero constant <span class=\"fl-inline\">-b\\hat{\\mathbf x}</span>.</p>",
   "B": "<p>A value of zero leaves the curvature undetermined. For example, <span class=\"fl-inline\">\\phi=ax^2</span> vanishes at the origin but gives <span class=\"fl-inline\">\\rho=-2\\epsilon_0a</span>.</p>",
   "D": "<p>A test charge is in electrostatic equilibrium only where its net electric force vanishes. A zero choice of potential reference cannot ensure that.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 14,
  "why": "<p>At the midpoint each charge lies a distance <span class=\"fl-inline\">a</span> away. The two scalar potentials are <span class=\"fl-inline\">kq/a</span> and <span class=\"fl-inline\">-kq/a</span>, so they cancel. Both fields point from the positive charge toward the negative one. Each contributes <span class=\"fl-inline\">kq/a^2</span> along <span class=\"fl-inline\">+x</span>.</p>",
  "other": {
   "A": "<p>The potential contributions cancel, but the positive source pushes a positive probe right and the negative source attracts it right.</p>",
   "C": "<p>This would describe two positive sources at those positions. The right-hand source has a negative potential contribution.</p>",
   "D": "<p>Each field points from the positive charge toward the negative charge at this midpoint, which is toward increasing <span class=\"fl-inline\">x</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 14,
  "why": "<p>An infinitesimal step tangent to an equipotential has <span class=\"fl-inline\">d\\phi=0</span>. Since <span class=\"fl-inline\">d\\phi=-\\mathbf E\\cdot d\\boldsymbol\\ell</span>, every such step is perpendicular to a nonzero field. A step along the field gives a negative potential change.</p>",
  "other": {
   "A": "<p>A tangent step stays at constant potential to first order. It cannot point along a nonzero rate of potential increase.</p>",
   "B": "<p>At <span class=\"fl-inline\">45^\\circ</span> the field would have a nonzero component in the tangent plane and the potential would vary within that plane.</p>",
   "C": "<p>The force on a probe depends on its sign. The field and its relation to the source equipotentials are independent of that probe.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 15,
  "why": "<p>The neighboring equipotential has a lower value to the left, so the field points left. The potential rises by <span class=\"fl-inline\">2.0\\,\\mathrm V</span> over <span class=\"fl-inline\">0.010\\,\\mathrm m</span> toward the right. The field is normal to the vertical lines and has magnitude <span class=\"fl-inline\">2.0/0.010=200\\,\\mathrm{V/m}</span>.</p>",
  "other": {
   "B": "<p>Moving right raises the potential by two volts per centimetre. This is the positive gradient direction and the field points the other way.</p>",
   "C": "<p>An upward step stays on a single contour. The vertical component of the electric field is therefore zero.</p>",
   "D": "<p>The potential is unchanged on a downward step too. The nonzero potential difference is between neighboring vertical lines.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 16,
  "why": "<p>The quantity that crosses a small oriented patch is proportional to the normal projection <span class=\"fl-inline\">E_n</span>. The signed contribution is <span class=\"fl-inline\">E_n\\,dA</span>, and summing these patches gives the flux. Reversing the normal reverses this number. A drawing can use any convenient number of lines.</p>",
  "other": {
   "A": "<p>This integral counts the full magnitude even where the field runs along the surface. It also loses the sign under reversal of the normal.</p>",
   "C": "<p>A different drawing can use twice as many lines for the same physical flux. Only a calibrated convention relates the two.</p>",
   "D": "<p>An open patch in empty space can intercept flux from distant charges while carrying no local charge.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 16,
  "why": "<p>Only the projection on the chosen normal contributes. Since the angle exceeds <span class=\"fl-inline\">90^\\circ</span>, the field crosses opposite to the positive orientation.</p><span class=\"fl-display\">\\Phi_E=EA\\cos120^\\circ=-\\tfrac12 EA.</span><p>Using the magnitude of the field alone would lose both the projection and its sign.</p>",
  "other": {
   "A": "<p>This requires the field and the chosen normal to be parallel, giving <span class=\"fl-inline\">\\cos\\theta=1</span>.</p>",
   "B": "<p>The magnitude is right, but at an obtuse angle the projection on the chosen normal is negative.</p>",
   "D": "<p>A flux of <span class=\"fl-inline\">-EA</span> requires <span class=\"fl-inline\">\\theta=180^\\circ</span>. At <span class=\"fl-inline\">120^\\circ</span> the field has only half its magnitude along the negative normal.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 17,
  "why": "<p>The outward normals on each pair of opposite faces are negatives of each other. The field and areas are equal on the two faces, so their dot products sum to zero for each pair. This cancellation agrees with Gauss's law for zero enclosed charge.</p>",
  "other": {
   "A": "<p>A nonzero field can enter through one face and leave through the opposite face. The signed sum then vanishes.</p>",
   "B": "<p>Opposite normals produce opposite signs and equal magnitudes in a uniform field. There is no net excess of inward flux.</p>",
   "C": "<p>Multiplying by all six areas ignores both the direction of the field and the different outward normals.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 17,
  "why": "<p>Each face contributes its area times the component along its outward normal. The two <span class=\"fl-inline\">x</span> faces therefore give <span class=\"fl-inline\">3E_0a^2</span> and <span class=\"fl-inline\">-3E_0a^2</span>. The <span class=\"fl-inline\">y</span> faces also cancel and the <span class=\"fl-inline\">z</span> faces have no flux. A large field on one face is compatible with zero total flux.</p>",
  "other": {
   "A": "<p>The magnitude is <span class=\"fl-inline\">5E_0</span>, but only the <span class=\"fl-inline\">x</span> component crosses the <span class=\"fl-inline\">+x</span> face.</p>",
   "C": "<p>This counts just the positive faces. The <span class=\"fl-inline\">-x</span> and <span class=\"fl-inline\">-y</span> faces contribute the exact opposite sum.</p>",
   "D": "<p>This is the result for the <span class=\"fl-inline\">-x</span> face followed by the whole cube. The specified face has normal <span class=\"fl-inline\">+\\hat{\\mathbf x}</span>.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 18,
  "why": "<p>A small surface patch subtending signed solid angle <span class=\"fl-inline\">d\\Omega</span> receives flux <span class=\"fl-inline\">q\\,d\\Omega/(4\\pi\\epsilon_0)</span>. Integrate over the closed surface. For a charge strictly inside, the total signed solid angle is <span class=\"fl-inline\">4\\pi</span>, canceling the <span class=\"fl-inline\">4\\pi</span> in Coulomb's law.</p>",
  "other": {
   "B": "<p>This is the flux per unit solid angle. A closed surface surrounding the point covers a net solid angle of <span class=\"fl-inline\">4\\pi</span> steradians.</p>",
   "C": "<p>The vacuum permittivity divides the charge in the flux formula. Moving it to the numerator produces the wrong units.</p>",
   "D": "<p>Changing the shape redistributes flux among patches. The signed solid angle around a strictly enclosed point remains <span class=\"fl-inline\">4\\pi</span>.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 19,
  "why": "<p>The factor <span class=\"fl-inline\">q/(4\\pi\\epsilon_0)</span> gives the flux per steradian for a point charge. Multiply by the cap's solid angle <span class=\"fl-inline\">\\pi</span>. The cap covers one quarter of the full sphere and receives one quarter of the total flux.</p>",
  "other": {
   "A": "<p>The given cap covers <span class=\"fl-inline\">\\pi</span> steradians. The flux per steradian must be multiplied by that angular measure.</p>",
   "B": "<p>This would be the whole sphere's flux, corresponding to <span class=\"fl-inline\">4\\pi</span> steradians.</p>",
   "C": "<p>A hemisphere subtends <span class=\"fl-inline\">2\\pi</span> steradians. The stated cap occupies half as much solid angle as a hemisphere.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 19,
  "why": "<p>Apply Gauss's law to the field of the exterior charge alone. Its enclosed charge is zero. An individual patch can still have nonzero normal field. The signed flux entering through some patches is exactly balanced by that leaving through the rest.</p>",
  "other": {
   "A": "<p>This is the net flux from a charge enclosed by the surface. The specified charge is outside.</p>",
   "B": "<p>The inward flux has the opposite sign to the outward flux. Adding them as positive amounts loses the cancellation.</p>",
   "D": "<p>The charge lies away from the boundary, so its field can be integrated over a nonspherical surface as well.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 20,
  "why": "<p>Superpose the two fields before integrating. The inner charge contributes <span class=\"fl-inline\">q/\\epsilon_0</span> and the outer one contributes zero net flux. Moving that outer charge closer can change the field on every patch without changing the flux total, provided it stays outside.</p>",
  "other": {
   "B": "<p>This adds the outside charge <span class=\"fl-inline\">-2q</span> to the enclosed charge. Its field contributes zero net flux to this surface.</p>",
   "C": "<p>Both magnitudes have been counted, including the one outside. Only the signed charge inside enters the closed flux.</p>",
   "D": "<p>The surface contains a nonzero charge <span class=\"fl-inline\">+q</span>. The external field can redistribute the flux but cannot cancel its integral.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>Integrating <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0</span> over the enclosed volume converts the divergence into outward flux. Integrating <span class=\"fl-inline\">\\rho</span> over that same volume counts all enclosed charges with their signs. Exterior charges can affect the local field but contribute no net flux.</p>",
  "other": {
   "A": "<p>Distant external charges contribute to the field on each patch but have balanced entry and exit contributions to the total flux.</p>",
   "C": "<p>Enclosing an electron contributes negative outward flux. Ignoring negative charges would give the wrong result even for a neutral pair.</p>",
   "D": "<p>Enlarging the surface without enclosing another charge leaves the flux fixed. An extra area factor would change it.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 21,
  "why": "<p>Add only the signed enclosed charges. The two internal charges sum to <span class=\"fl-inline\">-2q</span>, while the external charge gives zero net flux. The negative total means more field enters the surface than leaves it.</p>",
  "other": {
   "A": "<p>Including the external <span class=\"fl-inline\">+4q</span> would turn <span class=\"fl-inline\">-2q</span> into <span class=\"fl-inline\">+2q</span>. That charge contributes zero to the integral.</p>",
   "B": "<p>This adds <span class=\"fl-inline\">3q</span> and <span class=\"fl-inline\">5q</span> as magnitudes, losing the sign of the larger enclosed charge.</p>",
   "D": "<p>The enclosed <span class=\"fl-inline\">-5q</span> also contributes. Keeping only <span class=\"fl-inline\">+3q</span> misses the dominant inward flux.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 22,
  "why": "<p>For a shrinking volume around a regular point, divide the net outward flux by the volume. Its limit is <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E</span>. The enclosed charge divided by the volume tends to <span class=\"fl-inline\">\\rho</span>, giving the local form of Gauss's law. Both sides are scalars.</p>",
  "other": {
   "B": "<p>Curl is a vector measuring local circulation. The charge density on the right is a scalar source of electric flux.</p>",
   "C": "<p>Zero divergence applies at a regular point with zero charge density. A nonzero density produces a net flux from a small enclosing volume.</p>",
   "D": "<p>The gradient of potential is the vector <span class=\"fl-inline\">-\\mathbf E</span>. Taking its divergence introduces a second derivative and the sign needed for Poisson's equation.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 22,
  "why": "<p>Each diagonal derivative contributes <span class=\"fl-inline\">a</span> and all mixed derivatives vanish. Thus <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=3a</span> and <span class=\"fl-inline\">\\nabla\\times\\mathbf E=\\mathbf0</span>. Use <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span>. A curl-free field can have nonzero charge density.</p>",
  "other": {
   "A": "<p>The curl vanishes here, but the field points outward and grows with distance from the origin. A surrounding sphere has positive net flux.</p>",
   "B": "<p>This keeps only one diagonal derivative. The other two coordinates supply equal contributions.</p>",
   "C": "<p>The derivative of each component with respect to its own coordinate is positive. The negative sign used in <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span> is already accounted for when the field is given.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 23,
  "why": "<p>The flux integral fixes one number for a whole surface. To extract a local field magnitude, choose a surface on which symmetry makes the normal component either zero or a known multiple of one constant magnitude. A concentric sphere around a point charge works. An arbitrary closed surface usually leaves the integrand unknown.</p>",
  "other": {
   "A": "<p>A closed surface always gives a flux equation. With an unknown field varying over it, this single integral cannot recover every local value.</p>",
   "C": "<p>An enclosed point charge at the center of a sphere gives a direct field calculation for any charge magnitude.</p>",
   "D": "<p>Symmetry is also available for ideal insulating distributions, such as a uniformly charged solid sphere.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 23,
  "why": "<p>The sphere encloses <span class=\"fl-inline\">q</span>, so its flux remains <span class=\"fl-inline\">q/\\epsilon_0</span>. Displacing the charge changes the distance and the angle to the normal from patch to patch. Dividing the flux by the area gives the mean normal field, which need not equal any specified local value.</p>",
  "other": {
   "A": "<p>The field is radial about the charge. Away from the line through the two centers that direction differs from the sphere's normal.</p>",
   "B": "<p>For displacement <span class=\"fl-inline\">d</span>, the nearest and farthest points are at distances <span class=\"fl-inline\">R-d</span> and <span class=\"fl-inline\">R+d</span> from the charge. Their inverse-square fields differ.</p>",
   "C": "<p>Moving an enclosed source closer to one side concentrates flux there. The same net charge remains inside.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 24,
  "why": "<p>For <span class=\"fl-inline\">r&gt;0</span>, spherical symmetry gives a simple derivative.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=\\frac{1}{r^2}\\frac{d}{dr}(r^2E_r).</span><p>The quantity <span class=\"fl-inline\">r^2E_r</span> is constant for the inverse-square field, so the derivative is zero. This calculation excludes the origin, where a point charge is a singular source.</p>",
  "other": {
   "A": "<p>The expression <span class=\"fl-inline\">q/\\epsilon_0</span> is the total flux through an enclosing surface. Divergence measures local flux per unit volume.</p>",
   "B": "<p>Only the source point is singular. At each nonzero radius the field components and their first derivatives are finite.</p>",
   "D": "<p>A point away from the source can have a nonzero field and zero divergence. The two also have different units.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 25,
  "why": "<p>A tiny ball away from the charge has zero net flux. A ball centered on it has outward flux <span class=\"fl-inline\">q/\\epsilon_0</span> for every positive radius because the growing field on a smaller sphere exactly compensates for its shrinking area. This is how a singular source can coexist with zero ordinary divergence elsewhere.</p>",
  "other": {
   "B": "<p>The first ball contains no charge even though the source field crosses its boundary. Entry and exit contributions cancel.</p>",
   "C": "<p>The centered ball encloses the charge for any positive radius. Its shrinking area is compensated by the growing field.</p>",
   "D": "<p>This assigns the charge to the wrong ball. Only the second volume contains the source.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 25,
  "why": "<p>A concentric Gaussian surface of radius <span class=\"fl-inline\">r&lt;R</span> encloses charge <span class=\"fl-inline\">\\rho\\,4\\pi r^3/3</span>. Divide the enclosed charge by <span class=\"fl-inline\">\\epsilon_0</span> and by the area <span class=\"fl-inline\">4\\pi r^2</span> to find the signed radial field.</p><span class=\"fl-display\">E_r=\\frac{\\rho r}{3\\epsilon_0}.</span><p>The field goes smoothly to zero at the center. Replacing the enclosed charge by the total sphere charge would incorrectly continue the exterior law into the interior.</p>",
  "other": {
   "A": "<p>This keeps the total charge in the numerator as the radius decreases. In the interior the enclosed charge decreases as <span class=\"fl-inline\">r^3</span>.</p>",
   "B": "<p>A constant field magnitude would make flux scale with <span class=\"fl-inline\">r^2</span> rather than the enclosed volume.</p>",
   "C": "<p>An outer shell contributes zero at interior points, but shells at smaller radii enclose charge that contributes to the field at the observation radius.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 26,
  "why": "<p>At half the radius the enclosed volume contains one eighth of the total charge. The Gaussian surface has one quarter of the outer area. Their ratio gives <span class=\"fl-inline\">(1/8)/(1/4)=1/2</span>. The exterior inverse-square rule would give four only if all the charge remained enclosed.</p>",
  "other": {
   "A": "<p>This applies a fixed-charge inverse-square formula inside a region where the enclosed charge decreases.</p>",
   "C": "<p>The fraction <span class=\"fl-inline\">1/8</span> describes the charge inside the smaller sphere. The flux is spread over only one quarter of the original area.</p>",
   "D": "<p>This is the surface-area ratio. The field ratio is the charge ratio divided by that area ratio, <span class=\"fl-inline\">(1/8)/(1/4)</span>.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 26,
  "why": "<p>A sphere outside the entire distribution encloses all its charge <span class=\"fl-inline\">Q</span>. Rotational symmetry fixes the field to be radial and constant in magnitude over that sphere.</p><span class=\"fl-display\">4\\pi r^2 E_r=\\frac{Q}{\\epsilon_0}.</span><p>Solving gives the same exterior field as a point charge <span class=\"fl-inline\">Q</span> at the center. It depends on the sum of all shells, including their signs.</p>",
  "other": {
   "A": "<p>Every charged layer lies inside a sufficiently large Gaussian sphere. Gauss's law counts all of their signed contributions.</p>",
   "B": "<p>For nonzero total charge the same flux spreads over increasingly large spheres. The radial field then falls as <span class=\"fl-inline\">1/r^2</span>.</p>",
   "D": "<p>A uniform shell's field cancels at points inside that shell. At an external point it acts like its charge at the center.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 27,
  "why": "<p>A point outside both shells sees their combined charge <span class=\"fl-inline\">4q-q=3q</span>. Divide <span class=\"fl-inline\">k(3q)</span> by <span class=\"fl-inline\">(2R)^2</span> to obtain the outward field. Keeping only the outer shell would predict the wrong sign as well as the wrong magnitude.</p>",
  "other": {
   "A": "<p>This counts just the outer negative shell. The positive inner shell also contributes at <span class=\"fl-inline\">2R</span>.</p>",
   "B": "<p>The total charge is correct. Evaluating at <span class=\"fl-inline\">2R</span> requires dividing by <span class=\"fl-inline\">(2R)^2</span> instead of <span class=\"fl-inline\">R^2</span>.</p>",
   "C": "<p>Adding the magnitudes gives <span class=\"fl-inline\">5q</span>. Outside the shells the field from the negative one points inward, so the signed sum is <span class=\"fl-inline\">3q</span>.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 28,
  "why": "<p>Shrink the height of a Gaussian pillbox straddling the boundary. The flux through the rim vanishes, and any bounded volume density contributes charge proportional to the height. With no sheet charge left, the two flat faces must have equal and opposite fluxes, so <span class=\"fl-inline\">E_{\\rm out,n}=E_{\\rm in,n}</span> using one common normal.</p>",
  "other": {
   "B": "<p>Total charge divided by total area is an average with units of surface charge density. A jump in normal field would require an actual sheet of charge at the boundary and a factor <span class=\"fl-inline\">1/\\epsilon_0</span>.</p>",
   "C": "<p>Crossing the geometric boundary does not flip the electric field. Compare the two sides using the same normal direction.</p>",
   "D": "<p>A uniformly charged solid sphere has a finite nonzero field at its surface. Continuity equates the two limiting values without forcing zero.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 28,
  "why": "<p>The normal jump obeys <span class=\"fl-inline\">E_{\\rm out,n}-E_{\\rm in,n}=\\sigma/\\epsilon_0</span> with the normal directed outward. The thin uniform shell carries <span class=\"fl-inline\">\\sigma=Q/(4\\pi R^2)</span>. The solid sphere has no sheet charge, so its jump is zero. Both still have the same field outside.</p>",
  "other": {
   "A": "<p>The two objects have the same exterior field, but a jump is the exterior value minus the interior limit. The solid has matching limits.</p>",
   "B": "<p>Zero jump holds for the solid. The shell carries surface density <span class=\"fl-inline\">Q/(4\\pi R^2)</span> and contributes a discontinuity.</p>",
   "D": "<p>The singular charge layer is on the shell. Reversing the two objects puts the jump on the wrong one.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 29,
  "why": "<p>At each point where the field is smooth and nonzero, its direction fixes the tangent to the field line. A crossing with two distinct tangents would assign two directions to one vector. At a field zero, the unit tangent rule itself is undefined.</p>",
  "other": {
   "A": "<p>The drawn curves represent directions of a field. Only physical charges exert Coulomb forces on one another in this picture.</p>",
   "C": "<p>Gauss's law constrains flux, allowing curved field lines such as those around a dipole.</p>",
   "D": "<p>An additive shift in potential changes where zero is assigned while leaving the entire field-line drawing unchanged.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 29,
  "why": "<p>Draw the vector sum first. At the midpoint the equal and opposite contributions give <span class=\"fl-inline\">\\mathbf E=\\mathbf0</span>. The direction <span class=\"fl-inline\">\\mathbf E/|\\mathbf E|</span> is undefined there. No mechanical force between drawn curves is needed to explain the pattern.</p>",
  "other": {
   "B": "<p>Coulomb forces act on charges. The lines are drawn after the two source contributions have been added.</p>",
   "C": "<p>With zero potential at infinity, the two positive potentials add at the midpoint. The field vanishes because the slopes cancel.</p>",
   "D": "<p>The two source fields are individually defined, but a field line uses their vector sum. That sum has no direction at this point.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 30,
  "why": "<p>In a drawing where each line represents the same flux, compare line counts per area perpendicular to the field. More lines through a fixed normal area represent a larger field magnitude. The absolute number depends on the drawing scale and does not count physical filaments.</p>",
  "other": {
   "A": "<p>Redrawing a field with more lines leaves the physical field unchanged. The number of lines is a plotting choice.</p>",
   "B": "<p>A field map can be drawn before introducing any probe, so its spacing cannot encode the probe charge.</p>",
   "C": "<p>A constant offset in potential does not change line density. Strength is determined by the spatial slope of the potential.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 31,
  "why": "<p>Flux per line depends on the chosen convention. Doubling every line count and halving the represented flux per line keeps the flux through each patch fixed. The field strength inferred from the map is unchanged.</p>",
  "other": {
   "A": "<p>Doubling both line count and flux per line would quadruple the flux represented by the drawing.</p>",
   "C": "<p>With the old weighting and twice the line count, the diagram would indicate twice the original flux.</p>",
   "D": "<p>The arrows and the surface orientation are unchanged. There is no reason to reverse the flux sign.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>The force on a positive charge points along <span class=\"fl-inline\">\\mathbf E</span> and determines its acceleration. The velocity also depends on earlier motion. Even when a particle starts from rest, it can leave a curved field line because its acquired velocity need not follow the changing field direction.</p>",
  "other": {
   "A": "<p>An initial velocity across a uniform field persists as a transverse component while the field accelerates the charge along its own axis.</p>",
   "B": "<p>A step along a nonzero electric field gives <span class=\"fl-inline\">d\\phi=-|\\mathbf E|\\,ds</span> and lowers the potential. A constant-potential curve is perpendicular to the field there.</p>",
   "D": "<p>Electric force is <span class=\"fl-inline\">q\\mathbf E</span>. It determines the rate of change of momentum, leaving the present velocity dependent on earlier motion.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 32,
  "why": "<p>The field accelerates the particle along <span class=\"fl-inline\">y</span> while its initial horizontal speed stays constant. In the nonrelativistic limit,</p><span class=\"fl-display\">x=v_0t,\\qquad y=\\frac{qE}{2m}t^2.</span><p>Eliminating time gives <span class=\"fl-inline\">y=qEx^2/(2mv_0^2)</span>. The field lines are straight but the trajectory is a parabola.</p>",
  "other": {
   "B": "<p>The particle retains its initial positive <span class=\"fl-inline\">x</span> velocity because there is no force along <span class=\"fl-inline\">x</span>.</p>",
   "C": "<p>The electric force gives a positive <span class=\"fl-inline\">y</span> acceleration from the start, so the path departs from the <span class=\"fl-inline\">x</span> axis.</p>",
   "D": "<p>A steady circular orbit needs an acceleration that continually turns. Here acceleration stays parallel to <span class=\"fl-inline\">+y</span> and the speed increases.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">C_1</span> and <span class=\"fl-inline\">C_2</span> both go from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span>. Close the loop by taking <span class=\"fl-inline\">C_1</span> forward and <span class=\"fl-inline\">C_2</span> backward. Choose the surface normal by the right-hand rule around that loop. In this settled electrostatic region <span class=\"fl-inline\">\\nabla\\times\\mathbf E=\\mathbf0</span>.</p><p><b>(b)</b> Let <span class=\"fl-inline\">I_i</span> be the field integral from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span> along <span class=\"fl-inline\">C_i</span>. Reversing the second route changes the sign of its integral. Stokes' theorem gives</p><span class=\"fl-display\">I_1-I_2=\\oint\\mathbf E\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\int_S(\\nabla\\times\\mathbf E)\\cdot d\\mathbf a=0.</span><p>Thus <span class=\"fl-inline\">I_1=I_2</span>. The potential difference <span class=\"fl-inline\">\\phi_B-\\phi_A=-I_i</span> depends only on the endpoints.</p><p><b>(c)</b> The work done by the field is <span class=\"fl-inline\">qI_i</span>. Dividing the given work by the charge gives <span class=\"fl-inline\">I_i=4.0\\,\\mathrm V</span>. Therefore <span class=\"fl-inline\">\\phi_B-\\phi_A=-4.0\\,\\mathrm V</span>. On either return route the field does <span class=\"fl-inline\">-12\\,\\mu\\mathrm J</span> of work.</p><p><b>(d)</b> The two works add to zero in electrostatics. For a fixed loop in a changing field, Faraday's law gives</p><span class=\"fl-display\">I_1-I_2=-\\frac{d\\Phi_B}{dt}.</span><p>The two integrals here refer to the same instant. Nonzero circulation prevents representing the entire field by a single-valued scalar potential.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient both paths, identify the matching normal and state the curl law.</li><li><b>(b)</b> Reverse the second integral, apply Stokes' theorem and deduce equality.</li><li><b>(c)</b> Relate work to charge, give the signed voltage and calculate the return work.</li><li><b>(d)</b> Check the round trip, state Faraday's law and identify the failure of path independence.</li></ul><p><b>Alternative approach.</b> A conservative-work argument also gives identical endpoint differences. Show how the zero-curl surface integral justifies it.</p><p><b>Common errors.</b> Adding two forward integrals fails to close the loop. The field work and change of potential energy have opposite signs.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Sketch both routes with arrows toward <span class=\"fl-inline\">B</span>. Keep the source geometry fixed and let each setting settle. Use a high-impedance voltmeter with its positive terminal at <span class=\"fl-inline\">A</span>. Sample the tangent component of the field on each route with a calibrated probe. Approximate each signed integral by a sum of <span class=\"fl-inline\">E_\\parallel\\Delta\\ell</span>.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">Y_i=\\sum_j E_{\\parallel,j}\\Delta\\ell_j</span> in volts against <span class=\"fl-inline\">X</span> in volts. Both series should satisfy</p><span class=\"fl-display\">Y_1=Y_2=X.</span><p>The slope is one and the intercept zero. At <span class=\"fl-inline\">X=0</span> both signed integrals vanish even if individual readings are nonzero.</p><p><b>(c)</b> A reversed probe axis gives the opposite sign at every point and hence a negative slope. Check the orientation in a known field. A constant sensor offset <span class=\"fl-inline\">b</span> in the tangential readings adds <span class=\"fl-inline\">bL_i</span> volts for a route of length <span class=\"fl-inline\">L_i</span>. Check the zero reading and vary the path length to see whether the intercept scales with it.</p><p><b>(d)</b> Subtract the second forward integral to traverse it backward. Bow one route outward while keeping sources and endpoints fixed. Recompute <span class=\"fl-inline\">Y_1-Y_2</span> with progressively finer sampling. In static conditions with no changing magnetic flux this difference should approach zero within uncertainty for every detour.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Keep sources fixed, orient the probe and form a signed sum.</li><li><b>(b)</b> Label axes with units, predict both slopes and give the zero limit.</li><li><b>(c)</b> Explain the negative slope, explain a nonzero intercept and give separate controls.</li><li><b>(d)</b> Form the closed integral, vary the geometry and test convergence to zero.</li></ul><p><b>Alternative approach.</b> Plot the two probe integrals directly against each other. Use the meter separately to detect identical polarity errors on both routes.</p><p><b>Common errors.</b> Adding field magnitudes can give a positive result for a return to the starting potential. Compare signed components and retain the uncertainty in the loop residual.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">x</span> along the source axis and <span class=\"fl-inline\">y</span> along the perpendicular bisector. For a source at <span class=\"fl-inline\">\\mathbf r_i</span>, the displacement to the observation point is <span class=\"fl-inline\">\\mathbf R_i=\\mathbf r-\\mathbf r_i</span>. Multiply <span class=\"fl-inline\">kq_i/R_i^2</span> by the unit vector <span class=\"fl-inline\">\\mathbf R_i/R_i</span> to get <span class=\"fl-inline\">kq_i\\mathbf R_i/R_i^3</span>, including the sign of the charge.</p><p><b>(b)</b> The two displacements are <span class=\"fl-inline\">(a,y)</span> and <span class=\"fl-inline\">(-a,y)</span> and both have length <span class=\"fl-inline\">s=\\sqrt{a^2+y^2}</span>. Add the projections.</p><span class=\"fl-display\">E_x=\\frac{ka(q_L-q_R)}{s^3},\\qquad</span><span class=\"fl-display\">E_y=\\frac{ky(q_L+q_R)}{s^3}.</span><p>For unequal charge magnitudes neither component has to cancel.</p><p><b>(c)</b> For two equal positive charges <span class=\"fl-inline\">E_x=0</span> and <span class=\"fl-inline\">E_y=2kqy/s^3&gt;0</span>. For the opposite pair <span class=\"fl-inline\">E_y=0</span> and <span class=\"fl-inline\">E_x=2kqa/s^3&gt;0</span>. This last field points from the positive side toward the negative side.</p><p><b>(d)</b> For <span class=\"fl-inline\">y\\gg a</span>, <span class=\"fl-inline\">s\\simeq y</span>. The equal pair looks like charge <span class=\"fl-inline\">2q</span> and gives <span class=\"fl-inline\">E_y\\simeq2kq/y^2</span>. The neutral pair has no net-charge term and gives a dipole field <span class=\"fl-inline\">E_x\\simeq2kqa/y^3</span>. Near an extended source with nonuniform charge, resolve its distribution instead of replacing it by one point.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose axes, form the source-to-probe displacements and derive the inverse-square vector.</li><li><b>(b)</b> Obtain the common distance, add the horizontal projections and add the vertical projections.</li><li><b>(c)</b> Identify each canceled component, compute the equal-pair field and give the signed opposite-pair field.</li><li><b>(d)</b> Recover the net-charge limit, recover the dipole limit and explain the finite-size restriction.</li></ul><p><b>Alternative approach.</b> Differentiate the full two-dimensional Coulomb potential before setting <span class=\"fl-inline\">x=0</span>. This preserves the transverse derivative even when the potential vanishes along the bisector.</p><p><b>Common errors.</b> Equal distances alone do not ensure cancellation. Differentiating only along the bisector loses <span class=\"fl-inline\">E_x</span>.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> Mark the source positions and midpoint with an independent length scale. Scan a calibrated vector probe along <span class=\"fl-inline\">x=0</span> at several positive <span class=\"fl-inline\">y</span>. Record both signed components. Compare the two runs at the same positions, charge magnitudes and probe settings.</p><p><b>(b)</b> In run I the horizontal projections cancel. In run II the vertical ones cancel. With <span class=\"fl-inline\">q&gt;0</span> the common magnitude,</p><span class=\"fl-display\">E_y^{\\rm I}=\\frac{2kqy}{(a^2+y^2)^{3/2}},\\qquad</span><span class=\"fl-display\">E_x^{\\rm II}=\\frac{2kqa}{(a^2+y^2)^{3/2}}.</span><p>Plot each positive component in <span class=\"fl-inline\">\\mathrm{N/C}</span> against <span class=\"fl-inline\">y</span> in meters on logarithmic axes. At <span class=\"fl-inline\">y\\gg a</span> the slopes tend to <span class=\"fl-inline\">-2</span> and <span class=\"fl-inline\">-3</span>, respectively.</p><p><b>(c)</b> A sideways probe displacement makes the two distances unequal. Scan across the independently measured axis. For matched sources in run I the residual horizontal field reverses across the true axis. With unequal source magnitudes a residual remains on the axis. Interchange the two positive sources. A strength mismatch reverses its contribution while a fixed centering error remains.</p><p><b>(d)</b> At <span class=\"fl-inline\">2y</span> relative to <span class=\"fl-inline\">y</span> the ratios tend to <span class=\"fl-inline\">1/4</span> in run I and <span class=\"fl-inline\">1/8</span> in run II. The equal pair has net charge. In the opposite pair the net term cancels, leaving the extra inverse distance of a dipole. Compare readings above the noise floor.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Mark the midpoint, record signed components and control charge and distance.</li><li><b>(b)</b> Predict the cancellations, give the signed curves and label the graph with both limiting slopes.</li><li><b>(c)</b> Explain a centering residual, explain a strength residual and give a discriminating scan or swap.</li><li><b>(d)</b> Predict both ratios, identify the net charge and explain dipole cancellation.</li></ul><p><b>Alternative approach.</b> Graph <span class=\"fl-inline\">y^2 E_y^{\\rm I}</span> and <span class=\"fl-inline\">y^3 E_x^{\\rm II}</span> against <span class=\"fl-inline\">y</span>. Far from the sources these quantities approach <span class=\"fl-inline\">2kq</span> and <span class=\"fl-inline\">2kqa</span>, respectively.</p><p><b>Common errors.</b> At <span class=\"fl-inline\">y</span> comparable with <span class=\"fl-inline\">a</span> the far-field ratios are inexact. A magnitude-only probe also hides the residual sign needed for the symmetry test.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> Take the bead as the moving particle in a static external potential. Include its interaction with the sources through <span class=\"fl-inline\">U=q\\phi</span>. Set <span class=\"fl-inline\">U=0</span> where the specified potential is zero and define changes as final minus initial. The positive bead starts on the higher potential, so <span class=\"fl-inline\">\\Delta\\phi=-60\\,\\mathrm V</span>.</p><p><b>(b)</b> The electric force is <span class=\"fl-inline\">q\\mathbf E</span>. With no other work, the work–energy theorem gives</p><span class=\"fl-display\">\\Delta K=q\\int_A^B\\mathbf E\\cdot d\\boldsymbol\\ell=-q\\Delta\\phi.</span><p>The sign also follows from conservation of <span class=\"fl-inline\">K+q\\phi</span>. Shifting the potential reference changes neither difference.</p><p><b>(c)</b> The field supplies <span class=\"fl-inline\">-(4.0\\times10^{-9})(-60)=2.4\\times10^{-7}\\,\\mathrm J</span>. Convert <span class=\"fl-inline\">2.0\\,\\mathrm{mg}</span> to <span class=\"fl-inline\">2.0\\times10^{-6}\\,\\mathrm{kg}</span> and solve for the final speed.</p><span class=\"fl-display\">v_B^2=v_A^2+\\frac{2\\Delta K}{m}</span><span class=\"fl-display\">=(0.64+0.24)\\,\\mathrm{m^2/s^2}.</span><p>Thus <span class=\"fl-inline\">v_B\\simeq0.94\\,\\mathrm{m/s}</span>.</p><p><b>(d)</b> The acceleration <span class=\"fl-inline\">q\\mathbf E/m</span> reverses. The initial kinetic energy is <span class=\"fl-inline\">6.4\\times10^{-7}\\,\\mathrm J</span>, greater than the required <span class=\"fl-inline\">2.4\\times10^{-7}\\,\\mathrm J</span>. The remaining kinetic energy at <span class=\"fl-inline\">B</span> would be <span class=\"fl-inline\">4.0\\times10^{-7}\\,\\mathrm J</span>, giving <span class=\"fl-inline\">v_B\\simeq0.63\\,\\mathrm{m/s}</span>. This checks energetic access to the endpoint. An intervening barrier or deflection could still prevent arrival.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Identify fixed sources, define the reference and compute the signed drop.</li><li><b>(b)</b> Write the force work, use the potential integral and equate work to the kinetic change.</li><li><b>(c)</b> Compute the energy gain, convert the mass and calculate the final speed.</li><li><b>(d)</b> Reverse acceleration, compare available and required energy and evaluate the remaining motion.</li></ul><p><b>Alternative approach.</b> Start from <span class=\"fl-inline\">K_A+q\\phi_A=K_B+q\\phi_B</span> and justify the conserved quantity by integrating the conservative force.</p><p><b>Common errors.</b> A milligram is <span class=\"fl-inline\">10^{-6}\\,\\mathrm{kg}</span>. The kinetic-energy change reverses with the charge, while the imposed voltage does not.</p>"
 },
 "FRQ-06": {
  "page": 36,
  "why": "<p><b>(a)</b> Mark the two equipotential crossings and measure their potentials with a high-impedance probe. Use optical gates to measure <span class=\"fl-inline\">v_A,v_B</span>. Keep mass, charge magnitude, launch speed and path geometry fixed. Vary the source voltage after allowing the apparatus to settle.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">Y=v_B^2-v_A^2</span> in <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span> against <span class=\"fl-inline\">X</span> in volts. For either signed charge <span class=\"fl-inline\">q_b</span>,</p><span class=\"fl-display\">\\frac m2Y=q_bX,\\qquad Y=\\frac{2q_b}{m}X.</span><p>The slopes are <span class=\"fl-inline\">+2q/m</span> and <span class=\"fl-inline\">-2q/m</span>. At zero potential difference, the kinetic energies agree and both graphs pass through the origin.</p><p><b>(c)</b> A fixed loss <span class=\"fl-inline\">W_{\\rm loss}&gt;0</span> shifts each graph down by <span class=\"fl-inline\">2W_{\\rm loss}/m</span>. Reversing the voltmeter leads changes the slope sign while preserving the zero intercept in an ideal experiment. Check the lead polarity with a known source and run a zero-field trial.</p><p><b>(d)</b> Use a common guided path with negligible guide work and a monotonic potential. Choose <span class=\"fl-inline\">mv_A^2/2&gt;q|X|</span> for the ideal runs. At the same <span class=\"fl-inline\">X</span> the two changes in squared speed must be equal and opposite. The acceleration due to the electric force reverses at each point. A common negative residual suggests losses.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Locate the endpoints, measure speeds independently and control launch and source conditions.</li><li><b>(b)</b> Label both axes, obtain the signed slopes and predict the intercept.</li><li><b>(c)</b> Quantify the loss shift, identify polarity reversal and give separate controls.</li><li><b>(d)</b> Match paths and launch speeds, check the retarding barrier and predict the reversed response.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">\\Delta K</span> against <span class=\"fl-inline\">X</span> to read the signed bead charge as the slope. Use the same calibrated mass in both runs.</p><p><b>Common errors.</b> Plotting <span class=\"fl-inline\">v_B-v_A</span> against voltage gives a nonlinear relation in general. A bead stopped before the second gate yields no final speed reading.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> Use the same potential reference throughout the map. At fixed time in electrostatics a small displacement changes the potential by <span class=\"fl-inline\">d\\phi=-\\mathbf E\\cdot d\\boldsymbol\\ell</span>. In Cartesian coordinates this is <span class=\"fl-inline\">-E_x\\,dx-E_y\\,dy</span>.</p><p><b>(b)</b> An arbitrary smooth map has <span class=\"fl-inline\">d\\phi=\\partial_x\\phi\\,dx+\\partial_y\\phi\\,dy</span>. Matching the independent displacements gives</p><span class=\"fl-display\">E_x=-\\partial_x\\phi=-2ax,\\qquad E_y=-\\partial_y\\phi=b.</span><p>The constant <span class=\"fl-inline\">V_0</span> drops out.</p><p><b>(c)</b> The field is <span class=\"fl-inline\">(-6,8)\\,\\mathrm{V/m}</span> with magnitude <span class=\"fl-inline\">10\\,\\mathrm{V/m}</span>. A contour tangent obeys <span class=\"fl-inline\">2ax\\,dx=b\\,dy</span>, so a direction along it is <span class=\"fl-inline\">(4,3)</span>. Its dot product with the field is <span class=\"fl-inline\">-24+24=0</span>. A displacement along the field lowers the potential.</p><p><b>(d)</b> At fixed <span class=\"fl-inline\">y</span> a forward estimate gives</p><span class=\"fl-display\">-\\frac{\\phi(x+h,y)-\\phi(x,y)}{h}=-2ax-ah.</span><p>The bias <span class=\"fl-inline\">-ah</span> tends to zero as <span class=\"fl-inline\">h</span> shrinks. This limit assumes a differentiable undisturbed potential. Noise in a measured voltage difference is divided by <span class=\"fl-inline\">h</span>, so ever smaller spacing need not improve an experiment.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Define a common reference, orient the displacement and give the signed differential.</li><li><b>(b)</b> Match independent increments, compute the horizontal derivative and compute the vertical derivative.</li><li><b>(c)</b> Give the signed field, find its magnitude and prove contour orthogonality.</li><li><b>(d)</b> Derive the forward estimate, give its limit and explain one experimental restriction.</li></ul><p><b>Alternative approach.</b> One may find the contour slope directly from the explicit level curve and compare the field slope with its negative reciprocal.</p><p><b>Common errors.</b> Equal voltage along a contour only eliminates the tangential field. A horizontal difference must hold the vertical coordinate fixed.</p>"
 },
 "FRQ-08": {
  "page": 38,
  "why": "<p><b>(a)</b> Mark the center and points a distance <span class=\"fl-inline\">h</span> on both sides along each axis. Use a high-impedance probe with one fixed reference, avoiding changes in source positions. Estimate the horizontal field with</p><span class=\"fl-display\">D_x(h)=-\\frac{\\phi(x+h,y)-\\phi(x-h,y)}{2h}.</span><p>Use the same construction at <span class=\"fl-inline\">y+h</span> and <span class=\"fl-inline\">y-h</span> for <span class=\"fl-inline\">D_y</span>. A separate calibrated field probe can test the estimates.</p><p><b>(b)</b> The constant cancels. The voltage difference is <span class=\"fl-inline\">2bh+2ch^3</span>. Hence</p><span class=\"fl-display\">D_x(h)=-b-ch^2.</span><p>Plot <span class=\"fl-inline\">D_x</span> in <span class=\"fl-inline\">\\mathrm{V/m}</span> against <span class=\"fl-inline\">h^2</span> in <span class=\"fl-inline\">\\mathrm{m^2}</span>. The slope is <span class=\"fl-inline\">-c</span> and the intercept <span class=\"fl-inline\">-b</span> is the true central field component.</p><p><b>(c)</b> Exchanging the two readings negates both slope and intercept. Using <span class=\"fl-inline\">h</span> as the denominator doubles both. Check polarity with a linear potential of known slope and verify the probe separation from the grid marks.</p><p><b>(d)</b> Halving <span class=\"fl-inline\">h</span> reduces the cubic contribution to one quarter. Repeated voltage readings at each separation estimate the noise, which can dominate the small difference. Compare the extrapolated vector with the normal to a smooth equipotential and repeat with a less invasive probe to test loading.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose symmetric points, fix the reference and give both component estimates.</li><li><b>(b)</b> Compute the difference, derive the line in squared spacing and identify axes and intercept.</li><li><b>(c)</b> Predict a sign reversal, predict the factor of two and give a calibration test.</li><li><b>(d)</b> Predict the fourfold bias reduction, discuss voltage noise and propose an independent check.</li></ul><p><b>Alternative approach.</b> Use two spacings to eliminate the <span class=\"fl-inline\">h^2</span> term algebraically. The combination <span class=\"fl-inline\">[4D_x(h/2)-D_x(h)]/3</span> equals <span class=\"fl-inline\">-b</span> for this cubic.</p><p><b>Common errors.</b> Treating the grid spacing as the full separation doubles the result. Fitting a straight line in <span class=\"fl-inline\">h</span> instead of <span class=\"fl-inline\">h^2</span> obscures the stated bias law.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Choose a normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to the marked face. Write <span class=\"fl-inline\">d\\mathbf a=\\hat{\\mathbf n}\\,dA</span> and measure <span class=\"fl-inline\">\\theta</span> from <span class=\"fl-inline\">\\mathbf E</span> to that normal. Flux is positive where the field points through the marked face.</p><p><b>(b)</b> Only the component along the normal crosses the patch. Its value <span class=\"fl-inline\">E\\cos\\theta</span> is constant over a plane in a uniform field, so</p><span class=\"fl-display\">\\Phi_E=\\int_S\\mathbf E\\cdot\\hat{\\mathbf n}\\,dA=EA\\cos\\theta.</span><p><b>(c)</b> The area is <span class=\"fl-inline\">20(10^{-2})^2=2.0\\times10^{-3}\\,\\mathrm{m^2}</span>. Thus <span class=\"fl-inline\">EA=0.60\\,\\mathrm{N\\,m^2/C}</span>. In the order requested, the fluxes are <span class=\"fl-inline\">0.60</span>, <span class=\"fl-inline\">0.30</span> and <span class=\"fl-inline\">0</span> in those units. At <span class=\"fl-inline\">90^\\circ</span> the field lies in the plane.</p><p><b>(d)</b> Reversing the normal changes the sign of the dot product and preserves its magnitude. For a nonuniform field measure <span class=\"fl-inline\">E_n</span> on small patches and sum <span class=\"fl-inline\">E_n\\Delta A</span>. The sign reversal still holds if the surface and field are unchanged. A single center reading need not represent the area average.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Mark the normal, form the area vector and define positive flux.</li><li><b>(b)</b> Write the surface integral, project the field and justify taking the projection outside.</li><li><b>(c)</b> Convert area, calculate the first two values and explain the tangent case.</li><li><b>(d)</b> Reverse the sign, preserve the magnitude and give a patchwise method.</li></ul><p><b>Alternative approach.</b> Project the sensor onto a plane normal to the field. Its signed projected area is <span class=\"fl-inline\">A\\cos\\theta</span>.</p><p><b>Common errors.</b> An angle given relative to the plane is complementary to the normal angle. Converting square centimeters requires squaring the length conversion.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Rotate the planar sensor about an axis in its plane while keeping its center fixed. Mark one normal and measure the signed angle from the field direction to it. Keep the field strength and patch area fixed. Record the signed response at paired settings <span class=\"fl-inline\">\\theta</span> and <span class=\"fl-inline\">\\theta+180^\\circ</span>.</p><p><b>(b)</b> Plot flux in <span class=\"fl-inline\">\\mathrm{N\\,m^2/C}</span> against <span class=\"fl-inline\">\\cos\\theta</span>. The line has slope <span class=\"fl-inline\">EA</span> and zero intercept. Parallel and antiparallel normals give <span class=\"fl-inline\">+EA</span> and <span class=\"fl-inline\">-EA</span>, with zero at a right angle.</p><p><b>(c)</b> Model the reading as <span class=\"fl-inline\">F(\\theta)=EA\\cos(\\theta+\\delta)+b</span>. The cosine changes sign under a half turn. Thus</p><span class=\"fl-display\">\\frac{F(\\theta)+F(\\theta+\\pi)}{2}=b.</span><p>After removing <span class=\"fl-inline\">b</span>, a reading at <span class=\"fl-inline\">\\pi/2</span> is <span class=\"fl-inline\">-EA\\sin\\delta\\simeq-EA\\delta</span> for small <span class=\"fl-inline\">\\delta</span> in radians. This residual changes sign on reversal, while a constant offset does not.</p><p><b>(d)</b> After correcting the angle zero, take the difference of the reversed pair.</p><span class=\"fl-display\">E=\\frac{F(\\theta)-F(\\theta+\\pi)}{2A\\cos\\theta}.</span><p>The common offset cancels. Near a right angle the denominator is small and noise is strongly amplified. Use a large normal projection and check that the rotated patch remains in a uniform region.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Mark the normal, control the area and field and collect opposite pairs.</li><li><b>(b)</b> Label axes, predict slope and intercept and give the limiting readings.</li><li><b>(c)</b> Model the offset, derive the pair average and predict the angular residual.</li><li><b>(d)</b> Take a signed difference, divide by the correct projection and identify an uncertainty limit.</li></ul><p><b>Alternative approach.</b> Fit the complete scan to cosine, sine and constant terms. The sine coefficient diagnoses a shifted angular reference, while the constant is the offset.</p><p><b>Common errors.</b> Absolute flux loses the reversal sign. A single nonzero reading near a right angle cannot distinguish a zero offset from misalignment.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> Take the balloon as a closed mathematical surface with outward normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. The boundary contains no charge. Internal and external charges can both contribute to <span class=\"fl-inline\">\\mathbf E</span> at any patch. The net outward flux is</p><span class=\"fl-display\">\\Phi_E=\\oint_S\\mathbf E\\cdot\\hat{\\mathbf n}\\,dA.</span><p><b>(b)</b> The field superposes linearly, so the surface integral of the sum is the sum of the integrals. Gauss's law gives <span class=\"fl-inline\">q_i/\\epsilon_0</span> for a source enclosed by <span class=\"fl-inline\">S</span> and zero for an exterior source. For an exterior source any entering flux is balanced by outgoing flux.</p><p><b>(c)</b> The enclosed charge and total flux are</p><span class=\"fl-display\">Q_{\\rm enc}=3q-2q+q=2q,\\qquad</span><span class=\"fl-display\">\\Phi_E=\\frac{2q}{\\epsilon_0}.</span><p>The flux is positive. The lack of symmetry prevents assigning the same normal field to all patches. Dividing by the area gives only the mean normal component.</p><p><b>(d)</b> Moving the outside charge may change individual readings strongly, yet the total stays <span class=\"fl-inline\">2q/\\epsilon_0</span> while it remains outside. Once fully inside, the net charge is <span class=\"fl-inline\">-3q</span> and the flux is <span class=\"fl-inline\">-3q/\\epsilon_0</span>. At contact the ideal point field is singular on the surface. Specify a limiting prescription or move the surface before applying the usual inside-or-outside rule.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient the surface, write signed flux and include all sources in the local field.</li><li><b>(b)</b> Use linearity, give the enclosed contribution and justify a zero exterior contribution.</li><li><b>(c)</b> Sum signed charges, give the flux and distinguish mean from local field.</li><li><b>(d)</b> Predict the exterior limit, give the new enclosed flux and identify the singular crossing.</li></ul><p><b>Alternative approach.</b> Integrate the signed solid angle of the surface from each source. It totals <span class=\"fl-inline\">4\\pi</span> for an interior source and zero for an exterior one.</p><p><b>Common errors.</b> Counting absolute charge gives the wrong net flux. Excluding exterior sources from the local field calculation also gives incorrect patch readings.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> Divide the fixed balloon into small patches. Estimate each area <span class=\"fl-inline\">A_j</span> and outward normal <span class=\"fl-inline\">\\hat{\\mathbf n}_j</span>. At a representative point measure the field vector and compute its normal component. Sum the signed contributions and repeat with a finer partition.</p><span class=\"fl-display\">\\widehat\\Phi=\\sum_j A_j\\,\\mathbf E_j\\cdot\\hat{\\mathbf n}_j.</span><p><b>(b)</b> Move the exterior charge along the outward normal of a convex patch, avoiding all other parts of the surface. Plot the total in <span class=\"fl-inline\">\\mathrm{N\\,m^2/C}</span> against separation <span class=\"fl-inline\">d</span> in meters. It should be horizontal at <span class=\"fl-inline\">Q/\\epsilon_0</span>. For outside charge <span class=\"fl-inline\">q_e</span> the selected normal field in <span class=\"fl-inline\">\\mathrm{N/C}</span> is</p><span class=\"fl-display\">E_n(d)=E_{n,\\rm fixed}-\\frac{kq_e}{d^2}.</span><p>For <span class=\"fl-inline\">q_e&gt;0</span> the field due to the approaching charge points inward. At distance <span class=\"fl-inline\">2d</span> its magnitude is one quarter of the value at <span class=\"fl-inline\">d</span>. As <span class=\"fl-inline\">d\\to\\infty</span> the reading approaches <span class=\"fl-inline\">E_{n,\\rm fixed}</span>. At an ideal point probe it decreases without bound as <span class=\"fl-inline\">d\\to0^+</span>, before the charge reaches the surface. A finite probe averages over a patch and will not resolve that point limit.</p><p>Gauss's law applies to the integral over the entire closed surface. The normal field from the outside charge has both signs over the balloon, so its signed flux cancels even while one patch changes sharply.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-2-04-12.svg\" width=\"720\" height=\"594\" alt=\"The upper graph is horizontal at Q over epsilon zero. The lower graph shows the outward normal field at one patch rising from negative values toward the fixed-source limit as the distance to a positive exterior charge increases.\"></button><figcaption>Illustrative positive <span class=\"fl-inline\">Q</span> and <span class=\"fl-inline\">q_e</span>. The horizontal scale uses <span class=\"fl-inline\">d_0</span> chosen so <span class=\"fl-inline\">kq_e/d_0^2</span> equals half the positive fixed-source field. The local field changes while the total flux stays constant.</figcaption></figure><p><b>(c)</b> Reversing a normal replaces <span class=\"fl-inline\">A_jE_{n,j}</span> by its negative, changing the total by <span class=\"fl-inline\">-2A_jE_{n,j}</span>. A coarse patch can miss rapid changes at small <span class=\"fl-inline\">d</span> and give an apparent distance dependence. Compare the measured orientation with a geometry map and refine the sampling locally.</p><p><b>(d)</b> Bulge part of the surface outward without crossing a source. Remap areas and normals and repeat the integral. The same net enclosed charge requires equal totals within uncertainty. Keep the sources fixed and avoid placing a point source on either surface.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Divide into oriented patches, sum weighted projections and refine the grid.</li><li><b>(b)</b> Label both plots, predict constant flux and give the signed distance trend and limit.</li><li><b>(c)</b> Compute the normal error, describe missed variation and propose checks.</li><li><b>(d)</b> Deform the surface, preserve enclosure and compare recomputed totals.</li></ul><p><b>Alternative approach.</b> Subtract the original map from the displaced-source map patch by patch. The integrated change must vanish if the enclosed charge stays fixed.</p><p><b>Common errors.</b> Reusing the original patch areas after inflation biases the sum. An unweighted average also fails for unequal patch areas.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Center a cube of side <span class=\"fl-inline\">h</span> on the origin with faces normal to the coordinate axes. Each face has area <span class=\"fl-inline\">h^2</span> and the volume is <span class=\"fl-inline\">h^3</span>. The outward normals on the <span class=\"fl-inline\">x</span> faces are <span class=\"fl-inline\">+\\hat{\\mathbf x}</span> and <span class=\"fl-inline\">-\\hat{\\mathbf x}</span>. Use the same convention for the other two pairs.</p><p><b>(b)</b> At <span class=\"fl-inline\">x=h/2</span> the normal component is <span class=\"fl-inline\">ah/2</span>. At <span class=\"fl-inline\">x=-h/2</span> both the field component and the normal reverse, so the outward contribution has the same sign. The pair gives <span class=\"fl-inline\">ah^3</span>. Adding all three pairs gives</p><span class=\"fl-display\">\\Phi=(a+b+c)h^3,\\qquad</span><span class=\"fl-display\">\\rho=\\frac{\\epsilon_0\\Phi}{h^3}=\\epsilon_0(a+b+c).</span><p><b>(c)</b> The divergence theorem equates the flux to the integral of <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E</span>. Gauss's law equates it to <span class=\"fl-inline\">Q_{\\rm enc}/\\epsilon_0</span>. Dividing by volume gives two averages.</p><span class=\"fl-display\">\\frac{\\Phi}{V}=\\frac1V\\int_V\\nabla\\cdot\\mathbf E\\,dV</span><span class=\"fl-display\">=\\frac{1}{\\epsilon_0V}\\int_V\\rho\\,dV.</span><p>For continuous integrands these tend to <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E(0)</span> and <span class=\"fl-inline\">\\rho(0)/\\epsilon_0</span>, respectively.</p><p><b>(d)</b> A point charge at the center contributes <span class=\"fl-inline\">q/\\epsilon_0</span> for every <span class=\"fl-inline\">h&gt;0</span>. The flux per volume therefore diverges as <span class=\"fl-inline\">h^{-3}</span>. Away from the charge a sufficiently small cube excludes it and gets zero net flux. The source is described by <span class=\"fl-inline\">\\rho=q\\delta^3(\\mathbf r)</span>, outside the smooth-limit argument.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Center and align the cube, specify outward normals and give its area and volume scales.</li><li><b>(b)</b> Compute one pair, sum all three and infer the density.</li><li><b>(c)</b> Apply the divergence theorem, form the charge average and state the continuity limit.</li><li><b>(d)</b> Give the centered scaling, compare an excluded source and explain singular density.</li></ul><p><b>Alternative approach.</b> Direct differentiation gives <span class=\"fl-inline\">a+b+c</span>. Use the six faces as an independent verification of the signs and the factor of volume.</p><p><b>Common errors.</b> Subtracting signed normal projections twice cancels a real flux. Dividing by area gives a mean normal field instead of a divergence.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> Measure the same Cartesian component on each opposite pair of faces. Map several points to estimate a face average. Multiply the difference between positive-face and negative-face means by <span class=\"fl-inline\">h^2</span> and sum over axes. Check polarity and offsets in a uniform reference field, where the paired readings should agree.</p><p><b>(b)</b> For a continuous density, <span class=\"fl-inline\">Q_{\\rm enc}\\simeq\\rho(0)h^3</span> at small <span class=\"fl-inline\">h</span>. Plot signed flux in <span class=\"fl-inline\">\\mathrm{N\\,m^2/C}</span> against <span class=\"fl-inline\">h^3</span> in <span class=\"fl-inline\">\\mathrm{m^3}</span>. The limiting tangent passes through the origin with slope <span class=\"fl-inline\">\\rho(0)/\\epsilon_0</span> in <span class=\"fl-inline\">\\mathrm{N/(C\\,m)}</span>. Multiplication by <span class=\"fl-inline\">\\epsilon_0</span> converts the slope to charge density.</p><p><b>(c)</b> Reversing one normal turns the intended subtraction of two Cartesian readings into addition. A uniform component <span class=\"fl-inline\">E_0</span> then gives a spurious flux of magnitude <span class=\"fl-inline\">2|E_0|h^2</span>. A difference <span class=\"fl-inline\">b</span> between the probe offsets adds <span class=\"fl-inline\">bh^2</span>. Dividing by <span class=\"fl-inline\">h^3</span> amplifies both effects. Reverse the reference field. The normal error reverses sign while the electronic offset stays fixed.</p><p><b>(d)</b> A point charge at the center gives a horizontal line at <span class=\"fl-inline\">q/\\epsilon_0</span> for all positive <span class=\"fl-inline\">h</span>. The inferred mean density scales as <span class=\"fl-inline\">q/h^3</span>. At a displaced center the flux drops to zero once the cube excludes the point. Keep the charge off the mathematical boundary. A finite smooth density instead gives a finite small-cube slope through the origin.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use paired axes, estimate face averages and check a uniform field.</li><li><b>(b)</b> Label the volume and flux axes, obtain the limiting slope and give its units.</li><li><b>(c)</b> Predict both area-dependent errors, identify the amplification and distinguish them by field reversal.</li><li><b>(d)</b> Predict the centered graph, infer the singular scaling and check the displaced cube.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">\\epsilon_0\\Phi/h^3</span> against inverse volume. A lone enclosed point gives a straight line of slope <span class=\"fl-inline\">q</span> while a smooth density approaches a finite value.</p><p><b>Common errors.</b> A probe at a face center can miss large variations across that face. Refine the face map before interpreting changes with cube size.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> Use concentric Gaussian spheres in vacuum with the radial unit vector pointing outward. Rotating the uniform source about its center changes nothing. The field is therefore radial with the same signed component <span class=\"fl-inline\">E_r</span> everywhere on a given sphere, so its outward flux is <span class=\"fl-inline\">4\\pi r^2E_r</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">r&lt;R</span> the enclosed charge is <span class=\"fl-inline\">4\\pi\\rho r^3/3</span>. Substitute in Gauss's law and divide by the Gaussian area.</p><span class=\"fl-display\">4\\pi r^2E_r=\\frac{4\\pi\\rho r^3}{3\\epsilon_0},</span><span class=\"fl-display\">E_r=\\frac{\\rho r}{3\\epsilon_0}.</span><p><b>(c)</b> For <span class=\"fl-inline\">r&gt;R</span> the full charge <span class=\"fl-inline\">Q=4\\pi\\rho R^3/3</span> is enclosed. Thus</p><span class=\"fl-display\">E_r=\\frac{Q}{4\\pi\\epsilon_0r^2}=\\frac{\\rho R^3}{3\\epsilon_0 r^2}.</span><p>The field rises linearly inside and falls as <span class=\"fl-inline\">r^{-2}</span> outside. The maximum occurs at <span class=\"fl-inline\">R</span>.</p><p><b>(d)</b> The central field is zero by symmetry and the interior limit. Both branches approach <span class=\"fl-inline\">E_s=\\rho R/(3\\epsilon_0)</span> at the surface. A conducting sphere at equilibrium carries the excess charge on its surface. The field is zero in the metal and jumps to <span class=\"fl-inline\">E_s</span> just outside. The exterior field is unchanged.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use a concentric sphere, justify radial direction and write the flux.</li><li><b>(b)</b> Compute enclosed charge, apply Gauss's law and solve for the interior field.</li><li><b>(c)</b> Use the total charge, derive the exterior law and locate the maximum.</li><li><b>(d)</b> Check the center, verify continuity and contrast the conductor.</li></ul><p><b>Alternative approach.</b> Sum uniform spherical shells. Those outside the observation radius contribute no interior field, and the inner ones act as a point charge at the center.</p><p><b>Common errors.</b> The fixed volume charge is not free to migrate. Using the full <span class=\"fl-inline\">Q</span> for every radius creates a false central singularity.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Locate the center independently and mark a diameter. In a model with nonperturbing access, scan the signed field component <span class=\"fl-inline\">E_x</span> along that line, including points near the center and just inside and outside <span class=\"fl-inline\">R</span>. Keep the charge and radius fixed and repeat on a perpendicular diameter to test spherical symmetry.</p><p><b>(b)</b> Set <span class=\"fl-inline\">u=r/R</span>. Uniform density means the fraction of charge inside radius <span class=\"fl-inline\">r\\le R</span> is the volume fraction <span class=\"fl-inline\">u^3</span>. For <span class=\"fl-inline\">r\\ge R</span> the enclosed charge is <span class=\"fl-inline\">Q</span>. Spherical symmetry lets us divide the flux by the area <span class=\"fl-inline\">4\\pi r^2</span>.</p><span class=\"fl-display\">\\frac{E_r}{E_s}=\\frac{Q_{\\rm enc}}{Q}\\frac{R^2}{r^2}</span><span class=\"fl-display\">=\\begin{cases}u,&amp;0\\le u\\le1,\\\\u^{-2},&amp;u\\ge1.\\end{cases}</span><p>Use the continuous limit at the center. The two curves join at <span class=\"fl-inline\">(1,1)</span>. At <span class=\"fl-inline\">R/2</span>, <span class=\"fl-inline\">R</span> and <span class=\"fl-inline\">2R</span> the values are, in order,</p><span class=\"fl-display\">\\frac12,\\quad 1,\\quad\\frac14.</span><p>On the negative side of a diameter the Cartesian component changes sign even though the outward radial component remains positive.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-2-04-16.svg\" width=\"720\" height=\"467\" alt=\"The field rises in a straight line from zero at the center to the surface value at one radius. It then falls as the inverse square of radius. At half a radius it is one half, and at two radii it is one quarter, of the surface field.\"></button><figcaption>The slope changes at <span class=\"fl-inline\">r=R</span>, but the radial field is continuous there. A conductor would have zero field in its interior and the same exterior curve.</figcaption></figure><p><b>(c)</b> A wrong center shifts the entire graph horizontally, moving the zero crossing and the inferred boundary positions. A constant probe offset shifts it vertically. Locate the geometric center from the two edges and check the probe at zero source charge. In the interior alone both errors can look like an intercept shift.</p><p><b>(d)</b> Both models have identical exterior readings. The insulator rises continuously from zero to <span class=\"fl-inline\">E_s</span>. In the conductor the interior field remains zero up to the surface, then jumps to <span class=\"fl-inline\">E_s</span>. Comparing points near <span class=\"fl-inline\">R/2</span> and on both sides of <span class=\"fl-inline\">R</span> distinguishes the profiles.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Specify a signed scan, control geometry and charge and test symmetry.</li><li><b>(b)</b> Label normalized axes, give both branches and calculate three ratios.</li><li><b>(c)</b> Diagnose the center shift, diagnose probe bias and provide independent checks.</li><li><b>(d)</b> Match the exterior, contrast the interior and compare the boundary limits.</li></ul><p><b>Alternative approach.</b> Plot the inferred enclosed charge <span class=\"fl-inline\">4\\pi\\epsilon_0 r^2 E_r</span> against <span class=\"fl-inline\">r^3</span>. A linear interior trend tests uniform density directly.</p><p><b>Common errors.</b> Exterior measurements alone cannot locate the charge within a spherically symmetric source. Do not read a jump in slope as a jump in the field.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">\\phi(\\infty)=0</span>. The field is radial, with <span class=\"fl-inline\">E_r=kQ/r^2</span> outside the sphere and <span class=\"fl-inline\">E_r=kQr/R^3</span> inside by Gauss's law. Therefore</p><span class=\"fl-display\">\\phi(r)=-\\int_\\infty^r E_r(s)\\,ds.</span><p><b>(b)</b> Outside, integration gives <span class=\"fl-inline\">\\phi(r)=kQ/r</span>. For an interior point, first move from infinity to <span class=\"fl-inline\">R</span>, then from <span class=\"fl-inline\">R</span> to <span class=\"fl-inline\">r</span>.</p><span class=\"fl-display\">\\phi(r)=\\frac{kQ}{R}-\\int_R^r\\frac{kQs}{R^3}\\,ds</span><span class=\"fl-display\">=\\frac{kQ}{2R}\\left(3-\\frac{r^2}{R^2}\\right).</span><p><b>(c)</b> Both formulas give <span class=\"fl-inline\">\\phi(R)=kQ/R</span>. At the center <span class=\"fl-inline\">\\phi(0)=3kQ/(2R)</span>, a finite maximum. The potential decreases outward although its slope is zero at the center.</p><p><b>(d)</b> Taking <span class=\"fl-inline\">-d\\phi/dr</span> gives <span class=\"fl-inline\">kQr/R^3</span> inside and <span class=\"fl-inline\">kQ/r^2</span> outside. Both approach <span class=\"fl-inline\">kQ/R^2</span> at the boundary. No sheet charge is present to make the normal field jump, and no ideal dipole layer is present to cause a potential step.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose the reference, state the field branches and orient the integral.</li><li><b>(b)</b> Integrate outside, carry the surface value into the interior and integrate inside.</li><li><b>(c)</b> Give both special values, explain finiteness and classify the extremum.</li><li><b>(d)</b> Differentiate each branch, match the limits and state the surface assumptions.</li></ul><p><b>Alternative approach.</b> Integrate the interior derivative with an unknown constant and fix the constant by continuity at the known exterior potential.</p><p><b>Common errors.</b> Continuing <span class=\"fl-inline\">kQ/r</span> into the sphere predicts a false divergence. Starting the inner integral at <span class=\"fl-inline\">R</span> without adding <span class=\"fl-inline\">\\phi(R)</span> loses the reference.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Use the same remote reference for all potential readings and verify the far-field offset. Locate the center and radius independently. Sample along a radius at spacing <span class=\"fl-inline\">h</span> and repeat at <span class=\"fl-inline\">h/2</span>. Keep the total charge fixed and check that the probe does not redistribute it.</p><p><b>(b)</b> Write <span class=\"fl-inline\">u=r/R</span>. The normalized potential starts at <span class=\"fl-inline\">3/2</span> with zero slope, follows <span class=\"fl-inline\">(3-u^2)/2</span> down to one at the surface, then follows <span class=\"fl-inline\">1/u</span> toward zero. A remote reference a finite distance <span class=\"fl-inline\">r_0</span> away subtracts <span class=\"fl-inline\">kQ/r_0</span> from each ideal reading. Add that constant back or fit the offset from distant data.</p><p><b>(c)</b> A constant offset translates the potential curve vertically and cancels from every voltage difference. A reversal of the derivative sign changes an outward field to an inward one. Verify the slope direction against the decrease of voltage with radius and compare the far-field sign with the known positive charge.</p><p><b>(d)</b> Use interior samples for an interior derivative and exterior samples for an exterior derivative.</p><span class=\"fl-display\">E_r(r)\\simeq-\\frac{\\phi(r+h)-\\phi(r-h)}{2h}.</span><p>For the quadratic interior this is exact in ideal data. Outside it gives <span class=\"fl-inline\">kQ/(r^2-h^2)</span>, tending to <span class=\"fl-inline\">kQ/r^2</span>. Extrapolate each side separately to <span class=\"fl-inline\">R</span> as <span class=\"fl-inline\">h</span> shrinks. Both limits should equal <span class=\"fl-inline\">\\phi_s/R</span> within uncertainty. A difference spanning the surface could obscure a real jump.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Fix the reference, calibrate positions and control the source.</li><li><b>(b)</b> Label the normalized axes, give the interior curve and state the exterior limit.</li><li><b>(c)</b> Explain the offset, show cancellation and diagnose reversed field sign.</li><li><b>(d)</b> Use a signed centered difference, recover both field branches and compare one-sided limits.</li></ul><p><b>Alternative approach.</b> Fit a quadratic inside and a reciprocal outside, then compare the fitted slopes at the surface. Include a common reference offset if needed.</p><p><b>Common errors.</b> At a finite reference radius the potential of the sphere is still nonzero. A constant correction cannot repair a field pointing in the wrong direction.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Work in a region away from the sources and any point where the field vanishes. A field line is an oriented curve whose unit tangent is the local field direction. For arc length <span class=\"fl-inline\">s</span>,</p><span class=\"fl-display\">\\frac{d\\mathbf r}{ds}=\\frac{\\mathbf E}{|\\mathbf E|}.</span><p><b>(b)</b> Along a field line, use <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span> to evaluate the directional derivative.</p><span class=\"fl-display\">\\frac{d\\phi}{ds}=\\nabla\\phi\\cdot\\frac{d\\mathbf r}{ds}=-|\\mathbf E|.</span><p>Potential decreases in the arrow direction. Along a contour <span class=\"fl-inline\">d\\phi=0</span>, so its tangent is perpendicular to <span class=\"fl-inline\">\\mathbf E</span>.</p><p><b>(c)</b> A unique nonzero vector cannot specify two distinct tangents. Correct the crossing. For closely spaced contours the normal separation <span class=\"fl-inline\">\\Delta n</span> gives <span class=\"fl-inline\">|\\mathbf E|\\simeq|\\Delta\\phi|/\\Delta n</span>. Closer contours correspond to stronger fields. A field-line drawing with constant flux per line should also use more lines per normal area in stronger regions.</p><p><b>(d)</b> The initial accelerations are <span class=\"fl-inline\">\\pm q\\mathbf E/m</span> at the same point. After release the velocity depends on the earlier accelerations. Even a probe starting at rest need not stay tangent to a curved field line. Neglect source motion and disturbance by the probes.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Specify the curve, orient the tangent and exclude singularities and zeros.</li><li><b>(b)</b> Apply the chain rule, prove the potential decreases and prove orthogonality.</li><li><b>(c)</b> Reject crossing, connect contour spacing to gradient and specify a line-density convention.</li><li><b>(d)</b> Compute both accelerations, identify inertia and state the probe approximation.</li></ul><p><b>Alternative approach.</b> Parameterize by a variable with <span class=\"fl-inline\">d\\mathbf r/dt=\\mathbf E</span>. The derivative of the potential is then <span class=\"fl-inline\">-|\\mathbf E|^2</span>. Here the parameter need not be the time of a physical particle.</p><p><b>Common errors.</b> The number of curves is a drawing convention. Velocity follows the history of the force, so a field arrow cannot determine a general particle trajectory.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Map a grid of potentials at one reference and record the signed field vector independently with a calibrated probe. Keep all sources fixed. At each regular point choose a short line normal to the contour, with coordinate <span class=\"fl-inline\">n</span> increasing toward the higher voltage.</p><p><b>(b)</b> Estimate <span class=\"fl-inline\">X=[\\phi(n+h)-\\phi(n-h)]/(2h)</span> and plot <span class=\"fl-inline\">Y=E_n</span> against it, both in <span class=\"fl-inline\">\\mathrm{V/m}</span>. The ideal relation is</p><span class=\"fl-display\">Y=-X,\\qquad E_{\\rm tangent}=0.</span><p>The slope is <span class=\"fl-inline\">-1</span> with zero intercept. In the limit of a small nonzero gradient the normal component also approaches zero.</p><p><b>(c)</b> Swapping the two voltage readings can give slope <span class=\"fl-inline\">+1</span>. Verify polarity in a known uniform field. A misaligned probe leaks part of <span class=\"fl-inline\">E_n</span> into the tangential channel. Rotate through the predicted normal and look for a zero of the transverse component. Refine the contour map to check its tangent direction as well.</p><p><b>(d)</b> Measure the initial displacement <span class=\"fl-inline\">\\Delta\\mathbf r</span> over progressively shorter times <span class=\"fl-inline\">\\Delta t</span>. From rest, the initial acceleration is the limit of <span class=\"fl-inline\">2\\Delta\\mathbf r/(\\Delta t)^2</span>. The two accelerations should be equal and opposite with magnitude <span class=\"fl-inline\">q|\\mathbf E|/m</span>. The positive one points toward lower potential. Using the initial motion limits errors from later bends in the path.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Map voltages with a shared reference, measure the vector independently and orient the normal.</li><li><b>(b)</b> Label signed axes, predict slope and intercept and check the tangent component.</li><li><b>(c)</b> Diagnose reversed readings, diagnose angular error and test both independently.</li><li><b>(d)</b> Match initial conditions, extract acceleration and predict the two signed responses.</li></ul><p><b>Alternative approach.</b> Measure the initial force on held probes instead. Taking half the force difference removes a common charge-independent force such as weight.</p><p><b>Common errors.</b> A measured speed is unsigned. A long displacement also samples new field directions and cannot directly test the local arrow.</p>"
 }
});
