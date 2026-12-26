Feynman.add('2-17', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 5,
  "why": "<p>Along an oriented circuit, add the tangential driving force per unit charge times each line element.</p><span class=\"fl-display\">\\mathcal E=\\oint_C\\frac{\\mathbf F_{\\rm drive}}{q}\\cdot d\\boldsymbol\\ell.</span><p>The result measures work per charge in volts. In electromagnetic induction the electric and motional contributions are supplied by the Lorentz force law.</p>",
  "other": {
   "A": "<p>A stationary closed loop in a steady magnetic field can enclose a large flux and still have zero induced emf. Flux has units of weber, whereas emf has units of volt.</p>",
   "C": "<p>Opposite parts of a loop can have canceling vector forces. The emf instead sums projections along successive path elements, even for a neutral conductor.</p>",
   "D": "<p>That difference must vanish. A changing flux can produce nonzero electric circulation around a closed path.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 5,
  "why": "<p>The charge velocity is the sum of wire velocity and drift along the thin wire. The drift cross field contribution is perpendicular to that wire and drops out of the tangential projection. Thus the electromagnetic emf is</p><span class=\"fl-display\">\\mathcal E=\\oint_C(\\mathbf E+\\mathbf v_{\\rm wire}\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span>",
  "other": {
   "A": "<p>In a steady magnetic field a moving crossbar can have a longitudinal force on its charges from <span class=\"fl-inline\">\\mathbf v_{\\rm wire}\\times\\mathbf B</span>. The electric term alone would miss this contribution.</p>",
   "B": "<p>Reversing the magnetic cross product changes which end of the moving wire is driven positive. The velocity is the first factor in the Lorentz force.</p>",
   "C": "<p>With drift along the wire the second term is perpendicular to <span class=\"fl-inline\">d\\boldsymbol\\ell</span>. It omits the motion of the wire itself.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 6,
  "why": "<p>The moving rod sweeps area <span class=\"fl-inline\">wv\\,dt</span> in time <span class=\"fl-inline\">dt</span>. Multiplying by the uniform normal field gives the flux change in magnitude. Equivalently, integrate the motional force per charge <span class=\"fl-inline\">vB</span> along the rod.</p><span class=\"fl-display\">|\\mathcal E|=B\\frac{dA}{dt}=Bwv</span><p>Here <span class=\"fl-inline\">dA/dt</span> denotes the positive swept area per second.</p>",
  "other": {
   "B": "<p>A factor of one half appears for a bar rotating about one end when <span class=\"fl-inline\">v</span> is its tip speed. In translation every element of this bar moves at the same speed.</p>",
   "C": "<p>Both moving endpoints belong to the same segment. Integrating the uniform motional term along it uses the length once.</p>",
   "D": "<p>Time-independent <span class=\"fl-inline\">B</span> makes the fixed-loop electric circulation vanish. The bar moves, so its magnetic force per charge can still have a component along its length.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>The contour follows the stationary rails and the moving crossbar. The contacts change which rail points belong to the contour, but the added rail lengths are along the rails. A tangential contour motion contributes nothing to <span class=\"fl-inline\">(\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell</span>. The moving bar supplies the entire swept area rate <span class=\"fl-inline\">wv</span> and the same signed emf as the flux calculation.</p>",
  "other": {
   "A": "<p>A fixed rail has zero material velocity. Shifting the point where the contact meets the rail changes the contour length but contributes no tangential motional term on the rail.</p>",
   "C": "<p>The bar contacts different rail particles as it moves. Here the difference in the contour velocity along the rails is tangential and drops out of the magnetic line integral.</p>",
   "D": "<p>The field is fixed, but the area within the rails changes. The resulting magnitude <span class=\"fl-inline\">Bwv</span> agrees with the motional integral over the bar.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 7,
  "why": "<p>Apply Stokes' theorem to the electric circulation around a fixed contour. The result for arbitrary small surfaces is</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\frac{\\partial\\mathbf B}{\\partial t}.</span><p>This Maxwell–Faraday equation connects local circulation to the field change at fixed position.</p>",
  "other": {
   "A": "<p>Choose the boundary orientation by the right-hand rule about the surface normal. An increasing positive flux induces circulation opposite that orientation.</p>",
   "B": "<p>This describes the magnetic curl in a current-free region. The circulation here is that of the electric field, and the magnetic field is differentiated in time.</p>",
   "D": "<p>This is the curl condition in electrostatics. It cannot produce a nonzero electric circulation when the magnetic flux through a fixed surface changes.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 8,
  "why": "<p>Maxwell–Faraday induction applies to any fixed imaginary contour, including one in vacuum. If the flux through the contour changes, <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell</span> is nonzero. Inserting a wire gives mobile charges a path along which to respond.</p>",
  "other": {
   "B": "<p>The electric circulation depends on the rate of change of magnetic flux. An induced current would require mobile charges, while the field exists without them.</p>",
   "C": "<p>The normal electric flux through a closed surface measures enclosed charge. The changing magnetic flux through this disk fixes a tangential line integral along its rim.</p>",
   "D": "<p>Resistance can help convert an emf into a circuit current under appropriate conditions. Maxwell–Faraday induction already gives the circulation in volts.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 8,
  "why": "<p>The circulation of a static potential field <span class=\"fl-inline\">-\\nabla\\phi</span> is zero because the potential returns to its starting value. For a fixed loop with changing magnetic flux, <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell=-d\\Phi_B/dt</span> can be nonzero. An induced field therefore need not have a single-valued scalar potential.</p>",
  "other": {
   "B": "<p>The gap between stationary charged plates can have a uniform electrostatic field without any charge in the gap itself.</p>",
   "C": "<p>A static field also exerts <span class=\"fl-inline\">q\\mathbf E</span>. To distinguish the cases by work, measure the work per charge all the way around the closed path.</p>",
   "D": "<p>An ordinary electrostatic field can have a potential drop between different points. The integral must vanish when the circuit returns to its starting point.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 9,
  "why": "<p>A changing field through a stationary loop produces electric circulation. A wire moving through a steady field can instead have a motional contribution. For a thin material loop these combine as</p><span class=\"fl-display\">\\oint_C(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}.</span><p>The compact right-hand side gives the total without separately displaying the two mechanisms.</p>",
  "other": {
   "A": "<p>For an evolving material loop with the stated orientation, the negative flux derivative gives its total electromagnetic emf directly.</p>",
   "C": "<p>Reversing the loop reverses the associated surface normal and the oriented integral. Both descriptions change sign consistently.</p>",
   "D": "<p>Equal signed flux rates already fix equal total emf magnitudes in the material-loop setting. Different local mechanisms can yield the same sum.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 9,
  "why": "<p>On a thin closed material loop, the velocity used to transport the boundary is the velocity of the conductor itself. The flux derivative then includes both motion and field change. With sliding contacts one must check that the chosen contour accounts for the actual motional contributions.</p>",
  "other": {
   "A": "<p>Resistance helps determine the current that responds to an emf. It does not determine whether a drawn boundary travels with the conductor.</p>",
   "B": "<p>A rotating conducting disk in a uniform axial field can have moving metal all along a fixed spatial radius. Uniformity does not resolve the contact motion.</p>",
   "C": "<p>A time derivative requires a sequence of contours. Knowing one instantaneous area says nothing about how its boundary will move or which conductor elements it follows.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 10,
  "why": "<p>At radius <span class=\"fl-inline\">r</span> the metal moves at speed <span class=\"fl-inline\">\\omega r</span>. If the angular velocity and field point along the same axis, the magnetic force per unit charge is radially outward. A fixed spatial path has zero total electric circulation, but the metal on its radial segment is moving.</p><span class=\"fl-display\">\\mathcal E_{\\rm mot}=\\int_0^a \\omega rB\\,dr=\\frac{B\\omega a^2}2</span><p>Here <span class=\"fl-inline\">a</span> is the disk radius. The return wire is stationary. A flux calculation based only on the fixed outline omits the rotating metal's contribution.</p>",
  "other": {
   "A": "<p>A marked radius rotates away from the brushes. Its swept sector does not coincide with the fixed spatial outline through the contacts.</p>",
   "B": "<p>The fixed-path circulation of <span class=\"fl-inline\">\\mathbf E</span> equals the negative time derivative of flux through that path. For a steady magnetic field the electric circulation is zero.</p>",
   "C": "<p>The brushes permit relative motion. The stationary return lead has no <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> contribution even as the disk slides past its contact.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 10,
  "why": "<p>For parallel angular velocity and magnetic field, <span class=\"fl-inline\">\\mathbf v=\\omega r\\hat{\\boldsymbol\\varphi}</span> gives an outward force per charge <span class=\"fl-inline\">\\omega rB</span>. The full center-to-rim integral provides a reference.</p><span class=\"fl-display\">\\mathcal E_{\\rm center\\to rim}=\\int_0^a B\\omega r\\,dr=\\tfrac12 B\\omega a^2.</span><p>Subtract the inner segment, which ends at <span class=\"fl-inline\">a/2</span>.</p><span class=\"fl-display\">\\begin{aligned}|\\mathcal E|&amp;=\\frac{B\\omega}{2}\\left(a^2-\\frac{a^2}{4}\\right)\\\\&amp;=\\frac38B\\omega a^2.\\end{aligned}</span><p>Thus three quarters of the full motional emf comes from the outer half. Reversing the magnetic field or the rotation reverses the signed result.</p>",
  "other": {
   "A": "<p>The full center-to-rim result includes the segment from the axis to <span class=\"fl-inline\">a/2</span>. That segment is excluded by the inner brush.</p>",
   "B": "<p>Halving the radial length retains more than half the emf. The remaining outer half moves faster, and its mean speed is <span class=\"fl-inline\">3\\omega a/4</span>.</p>",
   "C": "<p>This would be the emf from the center to the inner brush. The outer half of the radius contributes three times as much.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 11,
  "why": "<p>A rocking contact can transfer the electrical path from one part of a plate to another. The geometric area assigned to a circuit can then change greatly while the plate elements move only slightly. In a steady field the small actual material velocities keep the motional emf small.</p>",
  "other": {
   "B": "<p>A succession of neighboring patches can touch the other conductor in turn. The contact location can travel rapidly even when each patch moves only slightly.</p>",
   "C": "<p>The mismatch already occurs in a steady imposed field. It comes from tracking the wrong moving boundary for the material forces.</p>",
   "D": "<p>A resistance can suppress current for a given emf. Here the motional force integral itself can be small because the active metal moves slowly.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 12,
  "why": "<p>Divide the actual current path into stationary and moving portions. Use the material velocity appropriate to each portion before adding the contributions.</p><span class=\"fl-display\">\\mathcal E=\\sum_j\\int_{C_j}(\\mathbf E+\\mathbf v_j\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>For a stationary return lead <span class=\"fl-inline\">\\mathbf v_j=0</span> even when the conducting disk or bar at its contact moves.</p>",
  "other": {
   "B": "<p>This gives zero in the steady-field disk experiment and omits the force on charges moving with the metal.</p>",
   "C": "<p>A brush can stay fixed while the conducting surface slides under it. The two materials at the same location can have very different velocities.</p>",
   "D": "<p>The voltage is determined by forces along the actual circuit. A larger auxiliary area can change without any corresponding displacement of charge-carrying material.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 12,
  "why": "<p>Orient a fixed circular path positively about the axis. By symmetry the tangential electric field is the same at every point on the circle. Faraday's law gives</p><span class=\"fl-display\">2\\pi rE_\\theta=-\\frac{d}{dt}(\\pi r^2B_{\\rm av}),</span><span class=\"fl-display\">E_\\theta=-\\frac r2\\frac{dB_{\\rm av}}{dt}.</span><p>Here <span class=\"fl-inline\">B_{\\rm av}</span> is the signed area average over the whole enclosed disk.</p>",
  "other": {
   "B": "<p>The circumference is <span class=\"fl-inline\">2\\pi r</span> and the area is <span class=\"fl-inline\">\\pi r^2</span>. Dividing the flux rate by the circumference puts the factor of two in the denominator.</p>",
   "C": "<p>This replacement works for a spatially uniform changing field. In general, changing the field inside the circle changes the enclosed flux even at fixed rim field.</p>",
   "D": "<p>The outward normal and positive circulation are related by the right-hand rule. Faraday's minus sign makes a growing positive axial flux drive negative electric circulation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 13,
  "why": "<p>The particle's energy changes at the rate <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span> because the magnetic force is perpendicular to its velocity. In a betatron the induced <span class=\"fl-inline\">E_\\theta</span> supplies a tangential force, while the local axial magnetic field bends the orbit.</p>",
  "other": {
   "A": "<p>A radial force is perpendicular to the tangential velocity in a circle. It can bend the trajectory without increasing the kinetic energy.</p>",
   "B": "<p>The force <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span> contributes zero to <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf v</span> even as the guiding field changes. Evaluate the electric work to find the energy gain.</p>",
   "D": "<p>A single-valued static scalar potential gives zero net work around a closed orbit. The time-varying flux supplies the required electric circulation.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 13,
  "why": "<p>For a circular orbit of fixed radius, write <span class=\"fl-inline\">p_\\theta</span> for the signed kinetic momentum component along increasing angle. Its rate of change is <span class=\"fl-inline\">qE_\\theta</span>. Integrate the induced field over time.</p><span class=\"fl-display\">\\Delta p_\\theta=q\\int E_\\theta\\,dt=-\\frac{qr}{2}\\Delta B_{\\rm av}.</span><p>Using a signed component keeps the charge and field orientations explicit.</p>",
  "other": {
   "B": "<p>With the stated positive angular direction a positive flux change induces a negative electric circulation. Keep the minus sign before inserting the signed particle charge.</p>",
   "C": "<p>This misses the ratio of the enclosed area to the circumference. Their quotient is <span class=\"fl-inline\">r/2</span>, even though the magnetic bending law uses the full radius.</p>",
   "D": "<p>The accelerating field depends on the change in the entire enclosed flux. The rim field can change by only half the change of the average in a fixed-radius betatron.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 14,
  "why": "<p>The momentum direction turns at rate <span class=\"fl-inline\">v/r</span>. Its transverse rate of change is therefore <span class=\"fl-inline\">pv/r</span>, even when the momentum magnitude is relativistic. Equating it to the magnetic bending force gives</p><span class=\"fl-display\">\\frac{pv}{r}=|q|vB_{\\rm orbit},\\qquad p=|q|rB_{\\rm orbit}.</span><p>Here <span class=\"fl-inline\">p=\\gamma mv</span> and <span class=\"fl-inline\">B_{\\rm orbit}</span> is the local field magnitude.</p>",
  "other": {
   "A": "<p>This gives <span class=\"fl-inline\">mv</span> after substituting the orbit condition. The kinetic momentum whose direction rotates is <span class=\"fl-inline\">\\gamma mv</span>.</p>",
   "B": "<p>The factor <span class=\"fl-inline\">\\gamma</span> already enters the relation between momentum and speed. The transverse rate of change <span class=\"fl-inline\">pv/r</span> uses the full relativistic momentum.</p>",
   "C": "<p>The half belongs to the tangential electric acceleration from changing flux. Bending uses the local force <span class=\"fl-inline\">|q|vB_{\\rm orbit}</span> with no area average.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 14,
  "why": "<p>At fixed radius the bending law gives the change of the momentum magnitude. The induced tangential electric field must give the same increment. In the accelerating orientation,</p><span class=\"fl-display\">|q|r\\,\\Delta B_{\\rm orbit}=\\frac{|q|r}{2}\\Delta B_{\\rm av}.</span><p>Cancel the common <span class=\"fl-inline\">|q|r</span>. The required changes obey</p><span class=\"fl-display\">\\Delta B_{\\rm av}=2\\Delta B_{\\rm orbit}=0.160\\,\\mathrm T.</span><p>This condition compares field changes. It fixes the absolute two-to-one ratio only if the initial fields have the corresponding relation. Radiation losses would require additional accelerating work.</p>",
  "other": {
   "A": "<p>This reverses the two-to-one condition. The orbit momentum change would then be four times what the induced tangential electric field can supply.</p>",
   "B": "<p>Equal changes would induce only half the momentum increase needed at the specified bending radius.</p>",
   "C": "<p>Doubling the required average change would give twice the needed momentum gain. The induced momentum increment is linear in the flux change.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 15,
  "why": "<p>Even at constant speed the electron changes direction, so it accelerates and radiates. At fixed bending radius the radiated power rises rapidly with energy. When radiation losses per turn approach the electrical work supplied per turn, the net energy gain approaches zero.</p>",
  "other": {
   "A": "<p>Even at fixed speed the momentum changes direction around the orbit. The transverse acceleration is <span class=\"fl-inline\">v^2/r</span> and remains nonzero.</p>",
   "C": "<p>At fixed radius the transverse acceleration can approach a constant, but the relativistic radiation factor still increases with energy. Loss per turn can catch up with the work supplied each turn.</p>",
   "D": "<p>The magnetic Lorentz force remains perpendicular to the velocity at every speed. Energy radiated away must be included separately in the work balance.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 16,
  "why": "<p>Initially stationary matter can coexist with nonzero electromagnetic momentum density <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>. In the charged-disk geometry this density can circulate around the axis. Its moment gives</p><span class=\"fl-display\">\\mathbf L_{\\rm field}=\\int\\mathbf r\\times\\mathbf g\\,dV.</span><p>Ignoring that initial contribution leaves the subsequent mechanical rotation unexplained.</p>",
  "other": {
   "B": "<p>The visible disk is initially at rest. The crossed electric and magnetic fields can carry angular momentum without any initial rotation of that disk.</p>",
   "C": "<p>An axial impulse changes linear momentum but supplies no torque about that same axis. Here an azimuthal distribution of momentum is relevant.</p>",
   "D": "<p>Magnetic storage is scalar and proportional to the square of current. Reversing the current keeps that energy but reverses the field angular momentum in this geometry.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 16,
  "why": "<p>In vacuum the field momentum per volume is the Poynting vector divided by <span class=\"fl-inline\">c^2</span>. Using <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span> gives</p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0\\mathbf E\\times\\mathbf B.</span><p>The vector points in the direction of energy flow.</p>",
  "other": {
   "A": "<p>Reversing the cross product reverses the circulating momentum and the sign of its moment about the axis.</p>",
   "C": "<p>This is the energy flux, which has to be divided by <span class=\"fl-inline\">c^2</span> before multiplying by the lever arm and integrating over volume.</p>",
   "D": "<p>Dividing energy flux by a single speed gives energy-density units. Momentum per volume requires a second inverse power of speed.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 17,
  "why": "<p>On a circle of radius <span class=\"fl-inline\">R</span>, Faraday's law gives <span class=\"fl-inline\">2\\pi R E_\\varphi=-d\\Phi_B/dt</span>. The rotational effect on the charged ring is</p><span class=\"fl-display\">\\tau_z=QR E_\\varphi=-\\frac{Q}{2\\pi}\\frac{d\\Phi_B}{dt}.</span><p>Integrate the torque from the start to the end of the decay.</p><span class=\"fl-display\">\\Delta L_z=-\\frac{Q}{2\\pi}(0-\\Phi_0)=\\frac{Q\\Phi_0}{2\\pi}.</span><p>For the same endpoints a slower decay gives a smaller torque for longer. The mechanical angular momentum gained by matter is balanced by changes in field angular momentum and any transfer to sources and supports.</p>",
  "other": {
   "A": "<p>The torque has a minus sign in front of the flux derivative. The derivative is negative during the decay, so the impulse on positive charge is positive.</p>",
   "B": "<p>The force vectors on opposite parts of the ring cancel in translation. Their torques about the center add because the position vectors reverse too.</p>",
   "C": "<p>The electric circulation is <span class=\"fl-inline\">2\\pi R E_\\varphi</span>. The torque uses <span class=\"fl-inline\">R E_\\varphi</span>, so the circumference leaves a divisor of <span class=\"fl-inline\">2\\pi</span>.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 17,
  "why": "<p>If the decay time approaches the time for light to traverse the apparatus, the field cannot adjust everywhere instantaneously. For a volume with no external torque the accounting becomes</p><span class=\"fl-display\">\\Delta\\mathbf L_{\\rm matter}+\\Delta\\mathbf L_{\\rm field}+\\mathbf L_{\\rm out}=0.</span><p>Outgoing radiation can carry part of the original angular momentum across the boundary.</p>",
  "other": {
   "A": "<p>A given flux drop in less time can produce a larger electric circulation. The time integral of that circulation remains tied to the flux change through the path.</p>",
   "B": "<p>During a rapid change, near and far parts of the apparatus can sample substantially different parts of the source history. The quasistatic construction needs a timescale check.</p>",
   "D": "<p>The initial crossed fields determine their initial momentum. Changing the subsequent switch-off changes how that momentum is distributed or exported.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 18,
  "why": "<p>In uniform rotation with sinusoidal linkage <span class=\"fl-inline\">\\lambda=\\lambda_0\\cos\\omega t</span>, the induced emf is <span class=\"fl-inline\">\\mathcal E=\\omega\\lambda_0\\sin\\omega t</span>. Flux crosses zero where the magnitude of its slope is largest, so those are the instants of peak emf.</p>",
  "other": {
   "A": "<p>The linkage has a horizontal tangent at its maximum. The induced emf, which measures its negative slope, vanishes there.</p>",
   "B": "<p>That crossing gives a positive extremum of the emf. The opposite crossing gives an equally large negative extremum.</p>",
   "C": "<p>At a negative minimum the flux momentarily stops changing. The largest magnitude of a derivative occurs between these extrema in a sinusoid.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 18,
  "why": "<p>Use the projected area of one turn, <span class=\"fl-inline\">S\\cos\\omega t</span>, for a coil starting with its normal along the field. With <span class=\"fl-inline\">N</span> linked turns,</p><span class=\"fl-display\">\\mathcal E=-\\frac d{dt}(NBS\\cos\\omega t)</span><span class=\"fl-display\">=NBS\\omega\\sin\\omega t.</span><p>The peak magnitude is <span class=\"fl-inline\">NBS\\omega</span> and does not depend on a load current.</p>",
  "other": {
   "A": "<p>This has units of energy and gives the peak magnetic torque magnitude in a specified current. An open rotating coil can have an emf even when <span class=\"fl-inline\">I=0</span>.</p>",
   "B": "<p>A faster rotation changes the same flux in less time. Differentiating <span class=\"fl-inline\">\\cos\\omega t</span> multiplies by <span class=\"fl-inline\">\\omega</span> and converts webers to volts.</p>",
   "D": "<p>This gives the rms value for the sinusoidal emf. The peak occurs where the sine reaches unit magnitude.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 19,
  "why": "<p>In the rotating conductor the magnetic force on moving charges separates them. Surface charges on the stationary leads establish the electric field and terminal potentials sensed by a high-impedance meter. This explanation assumes a compact quasistatic circuit and leads that link negligible additional changing flux.</p>",
  "other": {
   "A": "<p>The meter responds to its terminal voltage. Electric fields established by charges on the leads can convey the terminal difference to a location outside the active magnetic field.</p>",
   "B": "<p>The measuring leads are arranged to minimize additional pickup. Motional charge separation in the rotating winding supplies the terminal voltage.</p>",
   "D": "<p>Open-circuit charge separation can produce a finite terminal voltage. Large input resistance keeps the measuring current small and reduces loading of the generator.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 19,
  "why": "<p>In periodic steady operation there is no net change in stored energy over one cycle. For an ideal lossless generator,</p><span class=\"fl-display\">\\langle P_{\\rm shaft}\\rangle=\\frac1T\\int_0^T\\mathcal E(t)I(t)\\,dt.</span><p>Average the product. A sinusoidal voltage and current can each have zero mean while their product has positive mean.</p>",
  "other": {
   "A": "<p>For a sinusoidal resistive load both individual means are zero. The product <span class=\"fl-inline\">\\mathcal E(t)I(t)</span> is nevertheless positive during most of the cycle.</p>",
   "C": "<p>For a sinusoidal current lagging the voltage by <span class=\"fl-inline\">\\phi</span>, the mean has an additional factor <span class=\"fl-inline\">\\cos\\phi</span>. Reactive current need not transfer net energy over a cycle.</p>",
   "D": "<p>An ideal lossless generator has zero winding loss. The external load can still absorb real power supplied through the shaft.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 20,
  "why": "<p>In periodic operation the drive keeps the rotor speed constant by balancing the opposing electromagnetic torque. With an ideal lossless generator and a resistive load,</p><span class=\"fl-display\">\\langle\\tau_{\\rm drive}\\rangle=\\frac{\\langle P_{\\rm mech}\\rangle}{\\omega}=\\frac{V_{\\rm rms}I_{\\rm rms}}{\\omega}.</span><p>Both voltage and speed are fixed. The doubled current therefore calls for twice the mean driving torque. The rotor need not speed up for its mechanical input to rise.</p>",
  "other": {
   "A": "<p>Constant speed means that the external torque balances the reaction torque. Both can change together while leaving the rotor acceleration at zero.</p>",
   "B": "<p>At fixed voltage, reducing <span class=\"fl-inline\">R</span> to <span class=\"fl-inline\">R/2</span> doubles <span class=\"fl-inline\">V_{\\rm rms}^2/R</span>. A greater mechanical power is required at the same speed.</p>",
   "D": "<p>At fixed terminal voltage the resistance also changes. Doubling the current requires half the resistance, so the factor of four from current is reduced to two.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 21,
  "why": "<p>For instantaneous conversion choose positive input shaft torque to balance the electromagnetic reaction. In the sinusoidal coil model this gives</p><span class=\"fl-display\">\\tau_{\\rm drive}\\omega=NI BS\\omega\\sin\\theta=\\mathcal E I.</span><p>The equality describes conversion between mechanical and electrical power. Energy storage or losses would require additional terms in a terminal power balance.</p>",
  "other": {
   "B": "<p>The torque exerted by the field on the rotor opposes the drive. The input here uses the balancing torque applied to the shaft, so input and delivered power have matching signs.</p>",
   "C": "<p>The factor of one half can appear when averaging products of sinusoidal peak values. Mechanical power at a given instant is torque times angular speed.</p>",
   "D": "<p>Rms quantities describe a cycle. Even a resistor drawing sinusoidal current receives zero instantaneous power at a voltage zero and peak power at a crest.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 21,
  "why": "<p>For positive speed choose the current convention giving <span class=\"fl-inline\">\\mathcal E=Bwv</span>. With signed velocity <span class=\"fl-inline\">v</span> and negligible inductance the current is <span class=\"fl-inline\">I=Bwv/R</span>. The bar experiences the opposing magnetic reaction</p><span class=\"fl-display\">F=-BIw=-\\frac{B^2w^2}{R}v .</span><p>Multiplication by the velocity gives <span class=\"fl-inline\">Fv=-I^2R</span>. Reversing the motion reverses the current and force while the resistive energy loss remains positive for nonzero speed.</p>",
  "other": {
   "A": "<p>A force along the motion would deliver mechanical power to the bar as the resistor also absorbs energy. With no other source the induced force must oppose motion.</p>",
   "B": "<p>Heating scales as <span class=\"fl-inline\">v^2</span>. Dividing the power by the speed, for nonzero <span class=\"fl-inline\">v</span>, removes one factor of speed in the force.</p>",
   "C": "<p>As <span class=\"fl-inline\">v</span> goes to zero, the motional emf and current go to zero. The magnetic force on that induced current must then vanish.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>The current magnitude is <span class=\"fl-inline\">I=Bwv/R</span>. In the perpendicular geometry, integrate the magnetic force along the bar to obtain</p><span class=\"fl-display\">|F|=BIw=\\frac{B^2w^2v}{R}.</span><p>One field factor sets the induced current. The second converts that current into force. The power check gives <span class=\"fl-inline\">|F|v=I^2R</span>.</p>",
  "other": {
   "A": "<p>Every part of the sliding bar has the same speed. A factor of one half from averaging a varying speed along a rotating radius does not apply.</p>",
   "C": "<p>This is the induced current in amperes. Multiplying by the product of field and bar length converts that current to force.</p>",
   "D": "<p>This gives the resistive loss in watts, equal to the power an external drive must provide to maintain the speed. Force times speed gives that power.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>In a calibrated induction meter the cycle-averaged driving torque tracks real power. A speed-dependent braking torque balances it, so disk speed tracks power under steady conditions. The revolution count accumulates that speed and therefore measures</p><span class=\"fl-display\">W=\\int_{t_1}^{t_2}P(t)\\,dt.</span><p>A constant load of <span class=\"fl-inline\">500\\,\\mathrm W</span> for two hours registers <span class=\"fl-inline\">1\\,\\mathrm{kWh}</span>.</p>",
  "other": {
   "A": "<p>For a steady load the rotation rate tracks power. The accumulated number of revolutions also depends on how long the disk spins.</p>",
   "B": "<p>A half-kilowatt load would use this energy in one hour. The meter turns for two hours in the stated run.</p>",
   "D": "<p>This would require an average real power of <span class=\"fl-inline\">1.0\\,\\mathrm{kW}</span> for two hours, double the stated value.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 23,
  "why": "<p>The first long solenoid gives an approximately uniform interior field <span class=\"fl-inline\">B_1=\\mu_0 n_1I_1</span>. Each of the <span class=\"fl-inline\">n_2\\ell</span> overlapping turns of the second links flux <span class=\"fl-inline\">B_1A</span>. Divide the total linkage by <span class=\"fl-inline\">I_1</span>.</p><span class=\"fl-display\">|M|=\\frac{n_2\\ell B_1A}{I_1}=\\mu_0 n_1n_2A\\ell.</span><p>Interchanging the two windings leaves the magnitude unchanged.</p>",
  "other": {
   "A": "<p>This is the approximate self-inductance of the overlapping length of the first solenoid. The receiving winding contributes its own turn density <span class=\"fl-inline\">n_2</span> to the mutual linkage.</p>",
   "C": "<p>The first coil generates the applied field, so its turns per meter must also enter the response. This expression would give a finite coupling even as <span class=\"fl-inline\">n_1</span> tends to zero.</p>",
   "D": "<p>Computing the reciprocal linkage by interchanging coils gives the same mutual inductance a second way. These are two evaluations of the same coefficient.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>Inductance is flux linkage per current. Equivalently, <span class=\"fl-inline\">|\\mathcal E|=L|dI/dt|</span> shows that a change of one ampere per second through one henry induces one volt in magnitude.</p><span class=\"fl-display\">1\\,\\mathrm H=1\\,\\mathrm{Wb/A}=1\\,\\mathrm{V\\,s/A}.</span>",
  "other": {
   "A": "<p>A tesla is magnetic flux per area. To obtain an inductance, integrate the field over the linked area, sum the turns and divide by current.</p>",
   "B": "<p>A weber per second is a volt. Dividing voltage by a rate of change of current gives <span class=\"fl-inline\">\\mathrm{V\\,s/A}</span>, the inductance unit.</p>",
   "C": "<p>A weber measures flux. The defining relation <span class=\"fl-inline\">\\lambda=LI</span> also requires division by amperes to recover <span class=\"fl-inline\">L</span>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 24,
  "why": "<p>In vacuum, let <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span> be the separation of two oriented wire elements. For distinct loops the mutual coefficient is</p><span class=\"fl-display\">M=\\frac{\\mu_0}{4\\pi}\\oint_{C_1}\\oint_{C_2}\\frac{d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2}{r_{12}}.</span><p>The distance and the dot product are symmetric when the loop labels are exchanged. Hence <span class=\"fl-inline\">M_{12}=M_{21}</span> for consistent orientations.</p>",
  "other": {
   "A": "<p>Different self-inductances can arise from unequal turns or wire geometry. The mutual integral contains one element from each winding and stays symmetric when their roles reverse.</p>",
   "C": "<p>Adding a turn to either winding contributes a new set of coupled pairs to both mutual measurements. The symmetry applies to each pair separately.</p>",
   "D": "<p>Interchanging source and receiver leaves the dot product in the mutual integral fixed. Reversing the reference on one winding changes the signs of both reciprocal coefficients together.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 25,
  "why": "<p>In a lossless linear system at fixed geometry, magnetic coenergy <span class=\"fl-inline\">W'</span> equals stored magnetic energy. Its current derivatives give the flux linkages <span class=\"fl-inline\">\\lambda_i=\\partial W'/\\partial I_i</span>. Equality of mixed derivatives therefore implies</p><span class=\"fl-display\">\\frac{\\partial\\lambda_1}{\\partial I_2}=\\frac{\\partial\\lambda_2}{\\partial I_1}.</span><p>These derivatives are the mutual coefficients.</p>",
  "other": {
   "A": "<p>Linkages include different self terms. Reciprocity compares the derivative of one winding's linkage with respect to the other winding's current.</p>",
   "B": "<p>Self-inductances are the diagonal second derivatives of coenergy. A symmetric Hessian can have unequal diagonal entries.</p>",
   "D": "<p>The term <span class=\"fl-inline\">MI_1I_2</span> has mixed derivative <span class=\"fl-inline\">M</span>. Differentiating in either order gives that same nonzero coefficient for coupled coils.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 25,
  "why": "<p>Isolate the linkage produced by the winding's own current. For fixed geometry and a linear magnetic response it is proportional to that current.</p><span class=\"fl-display\">\\lambda_{\\rm self}=LI,\\qquad L=\\frac{d\\lambda_{\\rm self}}{dI}.</span><p>The derivative gives the same constant even at <span class=\"fl-inline\">I=0</span>, where the ratio would be undefined.</p>",
  "other": {
   "A": "<p>This gives amperes per weber. Inductance measures how much linkage is produced by a given current, with units of webers per ampere.</p>",
   "B": "<p>The linkage rate sets the induced emf up to its sign. Dividing that rate by the current rate when it is nonzero gives the self-inductance.</p>",
   "D": "<p>The right side has energy units and is unchanged by current reversal. Linkage in a linear coil reverses with the current.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 26,
  "why": "<p>Write the two flux linkages as <span class=\"fl-inline\">\\Lambda_1=L_1I_1+MI_2</span> and <span class=\"fl-inline\">\\Lambda_2=MI_1+L_2I_2</span>. For fixed coils the coefficients stay constant. Faraday’s law gives <span class=\"fl-inline\">\\mathcal E_i=-d\\Lambda_i/dt</span>, so each coil responds to its own current change and the other coil’s current change.</p><span class=\"fl-display\">\\mathcal E_1=-L_1\\dot I_1-M\\dot I_2,\\qquad\\mathcal E_2=-M\\dot I_1-L_2\\dot I_2.</span><p>For example, if only the first current ramps up, the second coil develops <span class=\"fl-inline\">-M\\dot I_1</span> even when its own current stays fixed.</p>",
  "other": {
   "A": "<p>These are the self terms alone. With coil 1 open, a changing current in coil 2 can still induce the emf <span class=\"fl-inline\">-M\\dot I_2</span> in coil 1.</p>",
   "B": "<p>The same signed <span class=\"fl-inline\">M</span> appears in both linkages by reciprocity. The minus sign of Faraday's law acts on both mutual terms, so flipping just one violates the stated convention.</p>",
   "D": "<p>Those expressions give the flux linkages. A constant current pair can maintain finite linkage indefinitely while the induced emfs are zero.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 26,
  "why": "<p>Compare the ideal inductor relation with Newton's law for a constant mass,</p><span class=\"fl-display\">V=L\\,\\frac{dI}{dt},\\qquad F=m\\,\\frac{dv}{dt}.</span><p>With voltage corresponding to force, current corresponds to velocity. The integrated current, charge, then plays the role of position.</p>",
  "other": {
   "A": "<p>A drag coefficient multiplies velocity to produce a dissipative force, just as resistance multiplies current to produce a voltage drop. The current is the evolving variable.</p>",
   "C": "<p>The time derivative of the current corresponds to the time derivative of velocity. The applied voltage controls that derivative through <span class=\"fl-inline\">L</span>.</p>",
   "D": "<p>Position is the time integral of velocity. Its electrical counterpart is transported charge, <span class=\"fl-inline\">\\int I\\,dt</span>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 27,
  "why": "<p>In the force–voltage analogy the same applied voltage produces a smaller current slope when <span class=\"fl-inline\">L</span> is larger, just as the same force produces smaller acceleration for larger mass. The energy comparison confirms the mapping,</p><span class=\"fl-display\">\\tfrac12 LI^2\\ \\longleftrightarrow\\ \\tfrac12 mv^2.</span>",
  "other": {
   "A": "<p>A resistance converts power <span class=\"fl-inline\">I^2R</span> to heat. The analogous element is a damping coefficient, whereas an ideal mass stores kinetic energy.</p>",
   "B": "<p>Current is the quantity whose rate of change is controlled by the applied voltage. Its mechanical partner is velocity, leaving a separate coefficient to represent inertia.</p>",
   "D": "<p>For a capacitor the voltage is <span class=\"fl-inline\">Q/C</span>. With charge corresponding to displacement, <span class=\"fl-inline\">1/C</span> plays the role of a spring constant.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 27,
  "why": "<p>Integrating the voltage law for constant inductance gives <span class=\"fl-inline\">\\Delta(LI)=\\int V\\,dt</span>. It resembles the impulse relation <span class=\"fl-inline\">\\Delta(mv)=\\int F\\,dt</span>. The units distinguish the quantities,</p><span class=\"fl-display\">[LI]=\\mathrm{V\\,s}=\\mathrm{Wb},\\qquad [mv]=\\mathrm{kg\\,m/s}.</span><p>Flux linkage is a useful circuit analog of momentum.</p>",
  "other": {
   "B": "<p>The coefficient <span class=\"fl-inline\">L</span> has units <span class=\"fl-inline\">\\mathrm{V\\,s/A}</span>. The product <span class=\"fl-inline\">LI</span> is a weber and cannot be identified with a momentum in <span class=\"fl-inline\">\\mathrm{kg\\,m/s}</span> by a change of unit prefix.</p>",
   "C": "<p>Stored energy is quadratic in current and is unchanged by reversal. The linkage <span class=\"fl-inline\">LI</span> changes sign with current.</p>",
   "D": "<p>With constant <span class=\"fl-inline\">L</span> the change in <span class=\"fl-inline\">LI</span> integrates the voltage. The integral of current is the transferred charge, corresponding to displacement.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 28,
  "why": "<p>The passive input power is <span class=\"fl-inline\">P=iV=iL\\,di/dt</span> for an ideal linear inductor. Integrate from zero to the final current.</p><span class=\"fl-display\">U=\\int_0^I Li\\,di=\\tfrac12 LI^2.</span><p>The factor of one half accounts for building up the current from zero. Reversing the final current leaves the stored energy unchanged.</p>",
  "other": {
   "A": "<p>Multiplying the final current by the final linkage treats the entire transfer as if it occurred at the final current. The mean current over the linkage change is <span class=\"fl-inline\">I/2</span>.</p>",
   "B": "<p>Substituting the mean current <span class=\"fl-inline\">I/2</span> into <span class=\"fl-inline\">Li^2</span> averages both factors. Only the current multiplying the linkage increment needs averaging.</p>",
   "C": "<p>The induced emf opposes the increase. The external source does positive work against that emf to build the field.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 29,
  "why": "<p>For a localized steady current distribution in vacuum, the circuit energy equals the integral of magnetic field energy,</p><span class=\"fl-display\">\\tfrac12 LI^2=\\int_{\\rm space}\\frac{B^2}{2\\mu_0}\\,dV.</span><p>In a long air-core solenoid most of this energy occupies the bore, even though charge flows mainly in the winding.</p>",
  "other": {
   "A": "<p>The current produces a strong field throughout the bore. The field energy density there can be large even where the current density vanishes.</p>",
   "B": "<p>The external return flux spreads over a wide area. Its weak field contributes little because the energy density varies as <span class=\"fl-inline\">B^2</span>.</p>",
   "C": "<p>The density depends on the field magnitude squared. A strong uniform field stores energy along almost the entire length.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 29,
  "why": "<p>Each linkage includes the current in the other loop. Substitute <span class=\"fl-inline\">\\lambda_1=L_1I_1+MI_2</span> and <span class=\"fl-inline\">\\lambda_2=MI_1+L_2I_2</span> into the linear energy formula.</p><span class=\"fl-display\">U=\\tfrac12(I_1\\lambda_1+I_2\\lambda_2)</span><span class=\"fl-display\">=\\tfrac12L_1I_1^2+\\tfrac12L_2I_2^2+MI_1I_2.</span><p>The two half-weighted mutual contributions combine into one signed cross term.</p>",
  "other": {
   "A": "<p>Each coil contributes a term of this size to the mutual energy. Leaving out the second linkage halves the interaction.</p>",
   "B": "<p>Summing both mutual linkages gives the factor two before multiplication by the common energy factor <span class=\"fl-inline\">1/2</span>.</p>",
   "D": "<p>Reversing one current reverses the overlap of the fields. An absolute value erases the difference between assisting and opposing fields.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 30,
  "why": "<p>The overlap term is proportional to <span class=\"fl-inline\">\\int\\mathbf B_1\\cdot\\mathbf B_2\\,dV</span> in vacuum. Opposing fields reduce the sum of the self-energies. For two identical perfectly coupled windings with equal opposing currents, the cross term can cancel both self terms exactly, giving zero total energy.</p>",
  "other": {
   "B": "<p>Even in a cancellation region the density is <span class=\"fl-inline\">|\\mathbf B_1+\\mathbf B_2|^2/(2\\mu_0)\\ge0</span> in vacuum. The change relative to the two separate contributions can be negative.</p>",
   "C": "<p>The self-energy contains the square of each current. Reversal changes the sign of the mutual term only.</p>",
   "D": "<p>In a reciprocal medium the signed mutual inductances are equal for consistent coil references. Both terms contribute with the same sign.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>For fixed currents the appropriate force follows from the positive coordinate derivative of magnetic coenergy. With both self-inductances constant, only the interaction term depends on <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">F_x=\\left(\\frac{\\partial W'}{\\partial x}\\right)_{I_1,I_2}=I_1I_2\\frac{dM}{dx}.</span><p>The force reverses if just one current reverses.</p>",
  "other": {
   "B": "<p>The sources maintain the currents and exchange work with the coils. The fixed-current force uses the positive derivative of coenergy.</p>",
   "C": "<p>The mutual energy contains two equal half-contributions, one from each circuit. Both depend on position.</p>",
   "D": "<p>The mutual flux linkage changes with position even at fixed current. The resulting source work can drive mechanical motion.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 31,
  "why": "<p>For a single linear winding with current held constant, <span class=\"fl-inline\">d\\lambda=I\\,dL</span>. The source delivers <span class=\"fl-inline\">I\\,d\\lambda=I^2dL</span> and the field stores only <span class=\"fl-inline\">\\tfrac12 I^2dL</span>. The difference is mechanical work,</p><span class=\"fl-display\">F_x\\,dx=I\\,d\\lambda-dU_B=\\tfrac12 I^2dL.</span><p>Taking the negative derivative of stored field energy alone would give the wrong sign.</p>",
  "other": {
   "A": "<p>The source supplies <span class=\"fl-inline\">I^2dL</span>. Only half of it is stored as magnetic energy, leaving the other half available for motion.</p>",
   "C": "<p>The changing inductance changes <span class=\"fl-inline\">\\lambda=LI</span> by <span class=\"fl-inline\">I\\,dL</span>. Holding both quantities fixed would require <span class=\"fl-inline\">dL=0</span> for nonzero current.</p>",
   "D": "<p>At fixed nonzero <span class=\"fl-inline\">I</span> the field energy rises by <span class=\"fl-inline\">\\tfrac12 I^2dL</span>. The mechanical work comes from the current source.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 31,
  "why": "<p>Nonnegative energy is required for every current pair. With <span class=\"fl-inline\">L_1&gt;0</span>, choose <span class=\"fl-inline\">I_1=-MI_2/L_1</span> to minimize the energy for fixed <span class=\"fl-inline\">I_2</span>. Then</p><span class=\"fl-display\">U_{\\min}=\\tfrac12\\left(L_2-\\frac{M^2}{L_1}\\right)I_2^2.</span><p>The coefficient must be nonnegative, giving <span class=\"fl-inline\">M^2\\le L_1L_2</span>. This is the determinant condition on the inductance matrix.</p>",
  "other": {
   "A": "<p>The arithmetic mean may be too large. For <span class=\"fl-inline\">L_1=1</span> and <span class=\"fl-inline\">L_2=9</span> in the same units, this permits <span class=\"fl-inline\">|M|=5</span>, while the determinant already vanishes at <span class=\"fl-inline\">3</span>.</p>",
   "C": "<p>Reversing one winding changes the sign of <span class=\"fl-inline\">M</span> without changing passivity. Large negative values must also be excluded.</p>",
   "D": "<p>Nonnegative energy requires a nonnegative determinant <span class=\"fl-inline\">L_1L_2-M^2</span>. Strict inequality in the proposed direction permits negative energy.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 32,
  "why": "<p>Divide <span class=\"fl-inline\">M^2\\le L_1L_2</span> by the positive product of self-inductances. This gives <span class=\"fl-inline\">k^2\\le1</span>. Both signs of <span class=\"fl-inline\">k</span> are possible. For complete coupling the bound is reached.</p><span class=\"fl-display\">|M|_{\\max}=\\sqrt{4\\cdot9}\\,\\mathrm{mH}=6\\,\\mathrm{mH}.</span><p>A pair of ideal windings sharing all their flux in a turns ratio of <span class=\"fl-inline\">2:3</span> would attain this limit.</p>",
  "other": {
   "B": "<p>Taking the smaller self-inductance gives an allowed value. Unequal turns permit the mutual inductance to exceed this value under stronger coupling.</p>",
   "C": "<p>The arithmetic mean gives <span class=\"fl-inline\">M^2=42.25\\,\\mathrm{mH}^2</span>, above the product <span class=\"fl-inline\">36\\,\\mathrm{mH}^2</span>. The resulting energy can be negative.</p>",
   "D": "<p>Normalizing by the larger self-inductance hides the excessive coupling. The geometric mean here is <span class=\"fl-inline\">6\\,\\mathrm{mH}</span>, so this <span class=\"fl-inline\">M</span> would give <span class=\"fl-inline\">|k|=1.5</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 33,
  "why": "<p>Begin with the actual path and material velocity at each contact. Compare the integral of <span class=\"fl-inline\">\\mathbf E+\\mathbf v_{\\rm material}\\times\\mathbf B</span> with a flux derivative only after checking the moving boundary. Then account for source work, field energy, reaction forces and any angular momentum carried by the fields.</p>",
  "other": {
   "A": "<p>A fixed outline may enclose constant flux as conducting material moves through the field. A motional contribution can survive.</p>",
   "B": "<p>The leads and brushes have their own velocities. Assigning the rotor velocity to them can introduce spurious motional terms.</p>",
   "C": "<p>The magnetic force redirects the charge motion. The conductor and its drive can transfer mechanical energy to the circuit through this coupling.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">+x</span> point right, <span class=\"fl-inline\">+y</span> up the page and <span class=\"fl-inline\">+z</span> out of it. The moving bar is the right side of the circuit. A counterclockwise traversal goes upward along it, and <span class=\"fl-inline\">\\mathbf B=-B\\hat{\\mathbf z}</span> gives</p><span class=\"fl-display\">\\mathbf v\\times\\mathbf B=vB\\hat{\\mathbf y}.</span><p>Only the bar moves and the steady applied field produces no transformer circulation. Neglect self-induction, so the emf is</p><span class=\"fl-display\">\\mathcal E=\\int_{\\rm bar}vB\\,dy=Bwv.</span><p><b>(b)</b> With the out-of-page normal and a fixed return wire at <span class=\"fl-inline\">x=0</span>, the flux through the rectangle is</p><span class=\"fl-display\">\\Phi_B=-Bwx,\\qquad-\\dot\\Phi_B=Bw\\dot x=Bwv.</span><p>The moving contacts change which points of the rails belong to the loop. That change is tangential to the rails and adds no swept area or motional emf. The bar accounts for the whole flux change, agreeing with part (a).</p><p><b>(c)</b> The conventional current <span class=\"fl-inline\">I=Bwv/R</span> travels upward through the bar. The magnetic force is</p><span class=\"fl-display\">\\mathbf F=Iw\\hat{\\mathbf y}\\times(-B\\hat{\\mathbf z})</span><span class=\"fl-display\">=-\\frac{B^2w^2}{R}v\\hat{\\mathbf x}.</span><p>The drag points to the left. Reversing the field alone reverses the current as well, preserving the physical drag. Reversing the motion reverses the drag.</p><p><b>(d)</b> At constant speed the pull cancels the drag. Its mechanical power becomes heat,</p><span class=\"fl-display\">P_{\\rm pull}=\\frac{B^2w^2v^2}{R}=\\left(\\frac{Bwv}{R}\\right)^2R=I^2R.</span><p>For a carrier with full velocity <span class=\"fl-inline\">\\mathbf u</span>, the magnetic power <span class=\"fl-inline\">q\\mathbf u\\cdot(\\mathbf u\\times\\mathbf B)</span> vanishes. The external agent does work on the moving lattice, and the constraints and electric fields couple that motion to the current.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a traversal and normal. Find the force per unit charge along the bar. Integrate over the moving length.</li><li><b>Part (b), 3 points.</b> Use the signed flux. Differentiate the changing area. Reconcile the two results with the sliding contacts.</li><li><b>Part (c), 3 points.</b> Determine the current. Compute the force magnitude. Establish its direction.</li><li><b>Part (d), 3 points.</b> Compute pull power. Match it to resistive heating. Explain the point-charge identity and source of energy.</li></ul><h4>Alternative approach</h4><p>A clockwise traversal reverses the chosen normal, signed flux, emf and current coordinate. It also reverses the directed length used in the force calculation, so the predicted physical current and drag are unchanged. A field-energy treatment can give the same result.</p><h4>Common errors</h4><p>A flux sign requires an orientation. Treating the rails as a permanently fixed set of circuit elements misses how the sliding contacts change the path. A force must be multiplied by speed before comparison with power.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">B(t)</span> be positive along the chosen normal and use its right-hand circulation direction. On a stationary circle inside the field region, symmetry makes <span class=\"fl-inline\">E_\\theta</span> constant along the path. Thus</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\frac d{dt}[\\pi r^2B(t)],</span><span class=\"fl-display\">E_\\theta(r)=-\\frac r2\\frac{dB}{dt}\\qquad(r&lt;a).</span><p>The field goes smoothly to zero on the axis.</p><p><b>(b)</b> For an exterior circle only the disk of radius <span class=\"fl-inline\">a</span> contributes changing flux. The circumference still grows with <span class=\"fl-inline\">r</span>, giving</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\pi a^2\\frac{dB}{dt},\\qquad</span><span class=\"fl-display\">E_\\theta(r)=-\\frac{a^2}{2r}\\frac{dB}{dt}\\qquad(r&gt;a).</span><p>Both expressions meet at <span class=\"fl-inline\">r=a</span>. The exterior field can be nonzero even when the local time derivative of <span class=\"fl-inline\">\\mathbf B</span> vanishes there.</p><p><b>(c)</b> Maxwell–Faraday's law applies to a fixed curve in empty space. A wire supplies charges that respond to the field. During a flux ramp the circulation is nonzero, whereas any single-valued electrostatic potential gives</p><span class=\"fl-display\">\\oint_C(-\\nabla\\phi)\\cdot d\\boldsymbol\\ell=0.</span><p>Thus a single such potential cannot describe the complete induced field.</p><p><b>(d)</b> An exterior wire loop of resistance <span class=\"fl-inline\">R</span> has induced emf and, in the resistive limit, current</p><span class=\"fl-display\">\\mathcal E=-\\pi a^2\\dot B,\\qquad I=\\frac{\\mathcal E}{R}.</span><p>The emf is independent of the outer radius, though the wire resistance need not be. Joule heat <span class=\"fl-inline\">I^2R</span> is supplied by the driving apparatus or released field energy. If loop inductance matters, solve <span class=\"fl-inline\">L\\dot I+RI=\\mathcal E</span> instead.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a positive normal and traversal. Evaluate the interior flux derivative. Find the signed azimuthal field.</li><li><b>Part (b), 3 points.</b> Use the correct flux area. Divide by the actual circumference. Explain the inverse-radius or matching check.</li><li><b>Part (c), 3 points.</b> Explain why no conductor is required. State the nonzero circulation condition. Compare with a single-valued potential.</li><li><b>Part (d), 3 points.</b> Calculate the emf. Use a stated circuit approximation. Account for the heat through external work or stored energy.</li></ul><h4>Alternative approach</h4><p>Integrating the actual field over the disk works for a nonuniform profile as well. Cylindrical symmetry still permits <span class=\"fl-inline\">2\\pi r E_\\theta</span> on the circulation side.</p><h4>Common errors</h4><p>Using the field at the outer wire to estimate the enclosed flux can predict zero even when the inner flux is changing. A closed circulation uses the whole spanning surface.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> For a thin conducting path choose its instantaneous positive orientation. In the wire model carrier drift is tangential to the conductor, so its magnetic force has zero projection along the wire. The electromagnetic emf is</p><span class=\"fl-display\">\\mathcal E=\\oint_C(\\mathbf E+\\mathbf v_{\\rm mat}\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>The electric part can include induction from a changing field. The other term uses the actual material velocity of the conductor.</p><p><b>(b)</b> For a closed curve moving with velocity <span class=\"fl-inline\">\\mathbf u</span>, the flux change contains the explicit field change and a strip swept by the boundary. With compatible orientations and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>,</p><span class=\"fl-display\">\\frac{d\\Phi_B}{dt}=\\int_{S(t)}\\partial_t\\mathbf B\\cdot d\\mathbf a</span><span class=\"fl-display\">{}-\\oint_{C(t)}(\\mathbf u\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>Maxwell–Faraday turns the first integral into <span class=\"fl-inline\">-\\oint\\mathbf E\\cdot d\\boldsymbol\\ell</span>. For a material loop <span class=\"fl-inline\">\\mathbf u=\\mathbf v_{\\rm mat}</span>, so <span class=\"fl-inline\">\\mathcal E=-d\\Phi_B/dt</span>.</p><p><b>(c)</b> Contacts can move the drawn path between different pieces of metal. The correction left by using a geometrically chosen <span class=\"fl-inline\">\\mathbf u</span> is</p><span class=\"fl-display\">\\mathcal E+\\dot\\Phi_B</span><span class=\"fl-display\">=\\oint[(\\mathbf v_{\\rm mat}-\\mathbf u)\\times\\mathbf B]\\cdot d\\boldsymbol\\ell.</span><p>A purely tangential difference contributes zero on a rail. A rotating disk can move across a fixed radial path, giving a finite correction even with constant geometric flux. A rocking contact can instead cause a large geometric change for little material motion.</p><p><b>(d)</b> Draw the conductors, contacts and actual current path. Label local material velocity and choose the traversal and normal. Compute electric circulation and each motional contribution. Use a flux derivative for the total only after checking the boundary motion. Solve the circuit for current, then compare mechanical and source work with heating and changes of stored energy. Check forces, angular momentum and a limiting case where relevant.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the oriented integral. Interpret the electric part. Distinguish conductor motion from carrier drift.</li><li><b>Part (b), 3 points.</b> Identify the explicit field change. Include the oriented boundary motion. Use material motion and Maxwell–Faraday to recover the rule.</li><li><b>Part (c), 3 points.</b> Identify the two velocities. Explain why the mismatch can affect emf. Give a concrete example.</li><li><b>Part (d), 3 points.</b> Trace and orient the conducting path. Determine the emf and circuit response. Apply an independent conservation check.</li></ul><h4>Alternative approach</h4><p>A direct calculation piece by piece is equivalent to evaluating the transport correction. One can also derive the surface change using a moving-surface transport theorem.</p><h4>Common errors</h4><p>An arbitrary fixed contour gives the electric circulation by Maxwell–Faraday. It need not give the physical emf of a moving conductor that passes through the contour.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> At radius <span class=\"fl-inline\">r</span>, the disk material moves at <span class=\"fl-inline\">\\omega r\\hat{\\boldsymbol\\varphi}</span>. For a field <span class=\"fl-inline\">B\\hat{\\mathbf z}</span> the magnetic force per unit charge is <span class=\"fl-inline\">B\\omega r\\hat{\\mathbf r}</span>. Its radial component grows with distance from the axis.</p><span class=\"fl-display\">\\mathcal E_{\\rm center\\to rim}=\\int_0^a B\\omega r\\,dr</span><span class=\"fl-display\">=\\frac12 B\\omega a^2.</span><p>The average tangential speed along a radius is half the rim speed.</p><p><b>(b)</b> With both axial vectors upward, positive charge is driven outward. At open circuit the induced charge separation creates an inward electric field that balances this force per charge. Thus</p><span class=\"fl-display\">V_{\\rm rim}-V_{\\rm axle}=-\\int_0^a E_r\\,dr</span><span class=\"fl-display\">=\\tfrac12 B\\omega a^2&gt;0.</span><p>Electrons shift inward. Reversing one of field or rotation interchanges the polarity. Reversing both leaves it unchanged.</p><p><b>(c)</b> The spatial outline through the stationary brushes and a radial line can remain fixed. Maxwell–Faraday correctly gives <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell=0</span> for this steady flux. The disk material moves across the radius, so the magnetic part <span class=\"fl-inline\">\\mathbf v_{\\rm mat}\\times\\mathbf B</span> still drives current. The fixed-contour electric circulation omits that contribution.</p><p><b>(d)</b> With negligible disk and contact resistance the load draws <span class=\"fl-inline\">I=B\\omega a^2/(2R)</span>. A radial current element has tangential magnetic force of magnitude <span class=\"fl-inline\">IB\\,dr</span>. Taking its moment about the axis gives the total opposing torque magnitude</p><span class=\"fl-display\">|\\tau|=\\int_0^a rIB\\,dr=\\frac{IBa^2}{2}</span><span class=\"fl-display\">=\\frac{B^2\\omega a^4}{4R}.</span><p>The drive must supply <span class=\"fl-inline\">|\\tau|\\omega=I\\mathcal E=I^2R</span> to maintain speed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Obtain the local rotation velocity. Find the radial force per charge. Integrate over the radius.</li><li><b>Part (b), 3 points.</b> Determine the radial magnetic force direction. Relate charge separation to the opposing electric field. Identify the higher-potential terminal.</li><li><b>Part (c), 3 points.</b> State what the fixed flux measures. Identify the motion through the contact path. Recover the missing term without changing Maxwell–Faraday.</li><li><b>Part (d), 3 points.</b> Determine the load current. Obtain the braking torque and direction. Check mechanical power against electrical heating.</li></ul><h4>Alternative approach</h4><p>A direct radial force integration for the torque is acceptable. Sign conventions based on a downward common direction also earn full credit if the stated polarity follows the cross product.</p><h4>Common errors</h4><p>Using the rim speed at every radius doubles the emf. In a steady loaded disk the radial current and induced magnetic force exert a reaction torque even though the fixed geometric flux stays constant.</p>"
 },
 "FRQ-05": {
  "page": 39,
  "why": "<p><b>(a)</b> As the plates rock, the points where they touch can migrate across the surfaces. The electrical path can transfer between parts of the plates separated by a large distance. The area enclosed by an outline through successive contacts can therefore change substantially while any given point of metal moves only a short distance.</p><p><b>(b)</b> In a steady applied field the electric circulation around a fixed instantaneous contour vanishes if induced self-fields and contact sources are negligible. Let <span class=\"fl-inline\">v_{\\max}</span> bound the actual material speeds and <span class=\"fl-inline\">\\ell</span> bound the length of the moving path. Then</p><span class=\"fl-display\">|\\mathcal E_{\\rm mot}|\\le\\int|\\mathbf v_{\\rm mat}\\times\\mathbf B|\\,d\\ell</span><span class=\"fl-display\">\\le Bv_{\\max}\\ell.</span><p>The motional emf must approach zero with the material speed. A large change of geometric area alone does not determine its rate.</p><p><b>(c)</b> Using a geometric flux derivative for the total emf assumes that its boundary motion gives the same motional integral as the material motion. A persistent thin circuit satisfies this automatically. Here the contact path uses different metal at successive instants. The velocity of the drawn line can have a transverse component unrelated to that of the conductor, so equality must be checked.</p><p><b>(d)</b> Track material markers and contact locations separately over the same stroke at several rocking speeds. Compare the voltage measured with a high-impedance meter and controlled stationary leads against two predictions, <span class=\"fl-inline\">-B\\,dA_{\\rm drawn}/dt</span> with signed normal field and the material-velocity integral. Check both magnitude and polarity. Both estimates might shrink as rocking slows, so compare their coefficients at matched positions or integrate over a stroke. Reverse the field and measure zero-motion contact offsets to isolate the magnetic signal.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Describe migration of the contact. Distinguish the locus of contact from the metal. Explain the apparent area change.</li><li><b>Part (b), 3 points.</b> Exclude explicit magnetic-field change. Estimate the actual motional integral. Take the small-speed limit with bounded geometry.</li><li><b>Part (c), 3 points.</b> State the condition for equality. Identify the failed assumption at the contact. Explain which local laws still apply.</li><li><b>Part (d), 3 points.</b> Measure contact motion and material motion independently. Compare quantitative predictions with voltage. Include field reversal or offset controls.</li></ul><h4>Alternative approach</h4><p>Any contact-switching apparatus with a documented material-path analysis is acceptable. A finite-element or piecewise line-integral proposal can replace the laboratory design.</p><h4>Common errors</h4><p>A large change of area need not be rapid. Merely observing the voltage vanish in the slow limit may not distinguish the two predictions. Compare them for the same time history.</p>"
 },
 "FRQ-06": {
  "page": 40,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> for the magnetic axis and positive circulation by the right-hand rule. For a fixed circular orbit let <span class=\"fl-inline\">B_{\\rm av}</span> be the signed average axial field over the enclosed disk. Axial symmetry and Faraday's law give</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\frac d{dt}(\\pi r^2B_{\\rm av}),</span><span class=\"fl-display\">E_\\theta=-\\frac r2\\dot B_{\\rm av}.</span><p>The electron charge enters when the field acts on the particle.</p><p><b>(b)</b> For an electron moving in the positive azimuthal direction while <span class=\"fl-inline\">B_{\\rm av}</span> grows along <span class=\"fl-inline\">+z</span>, the tangential electric force is forward because <span class=\"fl-inline\">q=-e</span>. At fixed radius with negligible radiation losses,</p><span class=\"fl-display\">\\dot p_\\theta=qE_\\theta,\\qquad</span><span class=\"fl-display\">\\Delta p_\\theta=-\\frac{qr}{2}\\Delta B_{\\rm av}</span><span class=\"fl-display\">=\\frac{er}{2}\\Delta B_{\\rm av}.</span><p>The electric force increases kinetic energy. The magnetic force acts perpendicular to the trajectory.</p><p><b>(c)</b> The momentum direction turns at angular rate <span class=\"fl-inline\">v/r</span>. The magnetic force on an electron moving along <span class=\"fl-inline\">+\\hat{\\boldsymbol\\theta}</span> in a positive axial field points inward. With <span class=\"fl-inline\">p</span> the momentum magnitude,</p><span class=\"fl-display\">\\frac{pv}{r}=evB_{\\rm orbit},\\qquad p=erB_{\\rm orbit}.</span><p>This uses the field at the orbit and remains valid for <span class=\"fl-inline\">p=\\gamma m_ev</span>.</p><p><b>(d)</b> For fixed radius the change of bending momentum is <span class=\"fl-inline\">er\\,\\Delta B_{\\rm orbit}</span>. Equating it to the tangential gain and canceling <span class=\"fl-inline\">er</span> yields</p><span class=\"fl-display\">\\Delta B_{\\rm av}=2\\Delta B_{\\rm orbit}.</span><p>The induced electric circulation samples the entire enclosed flux. Bending samples the field at the electron. A radially shaped field can satisfy the condition during a ramp, while a spatially uniform nonzero change cannot. The initial orbit must separately satisfy the bending relation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the average field through flux. Use symmetry and oriented circulation. Derive the tangential field.</li><li><b>Part (b), 3 points.</b> Use the signed charge. Integrate at fixed radius. Identify which force changes the energy.</li><li><b>Part (c), 3 points.</b> Calculate the transverse momentum rate. Use the local magnetic force. Obtain the relativistically valid momentum relation.</li><li><b>Part (d), 3 points.</b> Equate the two changes. Obtain the two-to-one condition. Explain why the two magnetic-field measures differ.</li></ul><h4>Alternative approach</h4><p>A fully signed derivation for electrons or positrons is acceptable when the direction conventions are explicit. Using flux rather than average field throughout also earns full credit.</p><h4>Common errors</h4><p>The condition constrains changes in the fields. An arbitrary initial offset cannot be inferred from this equality, and the magnetic part of the Lorentz force supplies no longitudinal work.</p>"
 },
 "FRQ-07": {
  "page": 41,
  "why": "<p><b>(a)</b> Divide the rate of flux change through the orbit by its circumference. With an increasing positive axial field,</p><span class=\"fl-display\">E_\\theta=-\\frac r2\\dot B_{\\rm av},</span><span class=\"fl-display\">|E_\\theta|=\\frac{0.40\\,\\mathrm m}{2}(24\\,\\mathrm{T/s})</span><span class=\"fl-display\">=4.8\\,\\mathrm{V/m}.</span><p>The electric field points opposite to positive circulation. The electron charge reverses the force direction.</p><p><b>(b)</b> Over one turn the induced electric field is tangential. For the stated constant ramp,</p><span class=\"fl-display\">|\\mathcal E|=2\\pi r|E_\\theta|=2\\pi(0.40)(4.8)\\,\\mathrm V</span><span class=\"fl-display\">\\simeq12.1\\,\\mathrm V.</span><p>One electron traveling in the accelerating sense gains <span class=\"fl-inline\">e|\\mathcal E|\\simeq12.1\\,\\mathrm{eV}</span>. The orbit closes in space, but the changing flux makes the field nonconservative.</p><p><b>(c)</b> The fixed-radius condition is <span class=\"fl-inline\">\\dot B_{\\rm av}=2\\dot B_{\\rm orbit}</span>. The required local field ramp at <span class=\"fl-inline\">r=0.40\\,\\mathrm m</span> is</p><span class=\"fl-display\">\\dot B_{\\rm orbit}=\\tfrac12(24\\,\\mathrm{T/s})=12\\,\\mathrm{T/s}.</span><p>Using the full <span class=\"fl-inline\">24\\,\\mathrm{T/s}</span> at the orbit would increase bending too rapidly for the momentum gain.</p><p><b>(d)</b> Synchrotron radiation removes energy from the accelerated charge. The ideal gain becomes <span class=\"fl-inline\">e|\\mathcal E|-W_{\\rm rad}</span> per turn and can fall to zero. A distorted radial field profile changes focusing or the ratio of the average to the orbit field. The particle may then leave the intended aperture. Collisions, space charge, ramp limits and hysteresis can also modify the orbit or energy gain.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply the area-to-circumference ratio. Substitute the orbit radius and ramp rate. Give the magnitude with field units.</li><li><b>Part (b), 3 points.</b> Integrate around the orbit. Evaluate the emf in volts. Convert to electron energy per turn.</li><li><b>Part (c), 3 points.</b> Use the two-to-one relation. Obtain the local rate. Explain the role of the local field.</li><li><b>Part (d), 3 points.</b> Identify a loss and its effect on net gain. Give a second independent limitation. Explain its effect on the orbit or drive.</li></ul><h4>Alternative approach</h4><p>Equivalent significant figures are acceptable. A direction diagram can replace verbal direction if charge sign, field ramp, and orbit direction are clearly marked.</p><h4>Common errors</h4><p>A field in volts per meter must be integrated over distance to obtain volts. Multiplying that emf by the magnitude of the electron charge gives energy.</p>"
 },
 "FRQ-08": {
  "page": 43,
  "why": "<p><b>(a)</b> Initially the charged disc and solenoid may be mechanically at rest. When solenoid current and magnetic flux decay, Faraday induction creates an azimuthal electric field. That field exerts tangential force on the disc charge, and the disc begins to rotate. A matter-only inventory seems to create angular momentum from nothing. The mistaken premise is that initially resting matter implies zero total angular momentum.</p><p><b>(b)</b> In vacuum the field momentum per volume and its angular momentum about the chosen origin are</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B,\\qquad</span><span class=\"fl-display\">\\mathbf L_{\\rm field}=\\int_V\\mathbf r\\times\\mathbf g\\,dV.</span><p>The initial charge field and the solenoid field can overlap. Their momentum density can circulate about the axis even for time-independent sources. Its moment about the axis need not vanish.</p><p><b>(c)</b> Take an annulus of charge <span class=\"fl-inline\">dQ</span> at radius <span class=\"fl-inline\">r</span>, with positive azimuth defined by the chosen flux normal. Faraday's law gives <span class=\"fl-inline\">2\\pi rE_\\varphi=-\\dot\\Phi_B(r,t)</span>. The torque and angular impulse on that annulus are</p><span class=\"fl-display\">d\\tau_z=rE_\\varphi\\,dQ,</span><span class=\"fl-display\">d(\\Delta L_z)=-\\frac{\\Delta\\Phi_B(r)}{2\\pi}\\,dQ.</span><p>Sum over the charge distribution. A decaying positive flux gives positive angular impulse to a positive charge. Field angular momentum and any reaction on the solenoid and supports complete the balance.</p><p><b>(d)</b> Include the disk, solenoid, power source, leads, supports and fields inside a fixed boundary. With no external torque,</p><span class=\"fl-display\">\\Delta\\mathbf L_{\\rm matter}+\\Delta\\mathbf L_{\\rm field}+\\mathbf L_{\\rm out}=0.</span><p>A rapid decay can radiate angular momentum through the boundary. A moving mount can take part of the mechanical impulse. If the mount is outside the boundary, include its torque as an external exchange.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the initial mechanical state. Connect flux decay to disk rotation. Identify the missing contribution to initial angular momentum.</li><li><b>Part (b), 3 points.</b> Give the vector momentum density. Form and integrate its moment. Explain why a static configuration can contribute.</li><li><b>Part (c), 3 points.</b> Derive the tangential drive. Relate it to signed torque or angular impulse. Explain the compensating field and matter changes.</li><li><b>Part (d), 3 points.</b> Specify the system and boundary. Account for outgoing angular momentum. Include the possible mechanical reaction.</li></ul><h4>Alternative approach</h4><p>A derivation using the Maxwell stress tensor or angular-momentum flux is acceptable. The qualitative solution earns full credit if it explicitly includes the initial crossed-field reservoir and transfer torque.</p><h4>Common errors</h4><p>Different radii need not enclose the same flux. Replacing every annular flux by the full solenoid flux requires that the relevant charge lie outside the flux region.</p>"
 },
 "FRQ-09": {
  "page": 44,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">t=0</span> when the area normal points along <span class=\"fl-inline\">\\mathbf B</span> and assume rotation about an in-plane axis perpendicular to the field. Each turn presents projected area <span class=\"fl-inline\">S\\cos\\omega t</span>. For <span class=\"fl-inline\">N</span> turns,</p><span class=\"fl-display\">\\lambda=NBS\\cos\\omega t,\\qquad</span><span class=\"fl-display\">\\mathcal E=-\\frac{d\\lambda}{dt}=NBS\\omega\\sin\\omega t.</span><p>Slip rings preserve this alternating output at stationary terminals.</p><p><b>(b)</b> At <span class=\"fl-inline\">\\omega t=0,\\pi</span> the flux has its positive and negative extrema respectively, and the emf vanishes. At <span class=\"fl-inline\">\\pi/2,3\\pi/2</span> the flux crosses zero and the emf reaches its positive and negative extrema. The positive emf peak follows the positive flux peak by one quarter period in this convention.</p><p><b>(c)</b> The mean square of a sinusoid is half its squared peak. Use <span class=\"fl-inline\">\\omega=2\\pi f</span> and <span class=\"fl-inline\">S=3.0\\times10^{-3}\\,\\mathrm{m^2}</span>.</p><span class=\"fl-display\">\\mathcal E_0=NBS(2\\pi f)</span><span class=\"fl-display\">=(200)(0.50)(0.0030)(2\\pi\\cdot60)\\,\\mathrm V</span><span class=\"fl-display\">\\simeq113.1\\,\\mathrm V,\\qquad \\mathcal E_{\\rm rms}=\\frac{\\mathcal E_0}{\\sqrt2}</span><span class=\"fl-display\">\\simeq80.0\\,\\mathrm V.</span><p>The units are webers per second, equivalent to volts.</p><p><b>(d)</b> For an ideal resistive load <span class=\"fl-inline\">I(t)=\\mathcal E(t)/R</span> is in phase with the emf. At constant speed the extra driving torque opposes the generator's magnetic reaction. The ideal conversion obeys</p><span class=\"fl-display\">\\tau_{\\rm drive}\\omega=\\mathcal E I,\\qquad</span><span class=\"fl-display\">\\langle P_{\\rm load}\\rangle=\\frac{\\mathcal E_{\\rm rms}^2}{R}.</span><p>The prime mover must supply this average power plus winding, bearing, core and aerodynamic losses in a real machine.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the time reference and geometry. Calculate total linkage. Differentiate with the correct sign.</li><li><b>Part (b), 3 points.</b> Locate the flux extrema and emf zeros. Locate the flux zeros and emf extrema. Explain their relative phase.</li><li><b>Part (c), 3 points.</b> Convert frequency to angular speed. Calculate the peak. Use the rms factor and give the voltage.</li><li><b>Part (d), 3 points.</b> Relate load current to emf. Explain the opposing torque. Express average power and account for losses.</li></ul><h4>Alternative approach</h4><p>A phase-shifted but equivalent sinusoidal expression earns full credit. Numerical answers within reasonable rounding are accepted.</p><h4>Common errors</h4><p>Peak emf requires the factor <span class=\"fl-inline\">\\omega</span>. Using its peak value directly in <span class=\"fl-inline\">P=V^2/R</span> would overestimate the average heating by a factor of two.</p>"
 },
 "FRQ-10": {
  "page": 45,
  "why": "<p><b>(a)</b> A purely resistive load draws current in phase with the ideal generated emf. Ohm's law and instantaneous power give</p><span class=\"fl-display\">I(t)=\\frac{\\mathcal E_0}{R}\\sin\\omega t,\\qquad</span><span class=\"fl-display\">P(t)=\\mathcal E(t)I(t)=\\frac{\\mathcal E_0^2}{R}\\sin^2\\omega t.</span><p>The power is nonnegative and pulses twice per electrical cycle because <span class=\"fl-inline\">\\sin^2\\omega t=(1-\\cos2\\omega t)/2</span>.</p><p><b>(b)</b> The cycle average of <span class=\"fl-inline\">\\sin^2</span> is <span class=\"fl-inline\">1/2</span>. With one pole pair the mechanical and electrical angular speeds coincide. At constant speed in the ideal lossless generator,</p><span class=\"fl-display\">\\bar P=\\frac{\\mathcal E_0^2}{2R}=\\frac{\\mathcal E_{\\rm rms}^2}{R},</span><span class=\"fl-display\">\\bar\\tau_{\\rm drive}=\\frac{\\bar P}{\\omega}=\\frac{\\mathcal E_0^2}{2R\\omega}.</span><p>The magnetic reaction torque has the same magnitude and opposite sign.</p><p><b>(c)</b> With series resistance <span class=\"fl-inline\">r</span>, the rms current is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}/(R+r)</span>. The heat in each element is the mean square current times its resistance.</p><span class=\"fl-display\">P_R=\\frac{\\mathcal E_{\\rm rms}^2R}{(R+r)^2},\\qquad</span><span class=\"fl-display\">P_r=\\frac{\\mathcal E_{\\rm rms}^2r}{(R+r)^2}.</span><p>The sum is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}^2/(R+r)</span>, the electromagnetic conversion power for this resistive circuit.</p><p><b>(d)</b> At open circuit the current is negligible. Terminal voltage approaches the generated emf and there is no substantial load torque. Under load the terminal rms voltage is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}R/(R+r)</span>, smaller for <span class=\"fl-inline\">r&gt;0</span>. Magnetic forces on the current oppose the shaft drive. The prime mover supplies both electrical terms above and any additional mechanical or core losses.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Determine the signed current. Form the instantaneous power. Interpret its sign or frequency.</li><li><b>Part (b), 3 points.</b> Average over a cycle. Obtain the mean power. Calculate and orient the mean driving torque.</li><li><b>Part (c), 3 points.</b> Use the total series resistance. Find the load power. Find the winding loss.</li><li><b>Part (d), 3 points.</b> Compare terminal voltage with and without current. Explain the opposing torque. Balance the shaft power against useful output and losses.</li></ul><h4>Alternative approach</h4><p>One may average <span class=\"fl-inline\">\\mathcal E(t)I(t)</span> by integration or use the rms values after finding the waveforms. Armature reactance would require the appropriate impedance and phase.</p><h4>Common errors</h4><p>Averaging the sine gives zero, while averaging its square gives one half. A generator with several pole pairs requires the actual mechanical angular speed in the torque calculation.</p>"
 },
 "FRQ-11": {
  "page": 46,
  "why": "<p><b>(a)</b> In the resistive limit, motional emf <span class=\"fl-inline\">Bwv</span> drives current <span class=\"fl-inline\">I=Bwv/R</span>. The bar experiences a magnetic force of magnitude <span class=\"fl-inline\">Bw|I|</span> opposite its motion.</p><span class=\"fl-display\">F_B=-\\frac{B^2w^2}{R}v=-\\gamma v,\\qquad</span><span class=\"fl-display\">\\gamma=\\frac{B^2w^2}{R}.</span><p>Both induction and magnetic force supply a factor of <span class=\"fl-inline\">Bw</span>. Increasing resistance reduces the current and hence the drag.</p><p><b>(b)</b> With no applied force or friction, <span class=\"fl-inline\">m\\dot v=-\\gamma v</span>. Integrating at fixed positive <span class=\"fl-inline\">\\gamma</span> gives</p><span class=\"fl-display\">v(t)=v_0 e^{-t/\\tau},\\qquad\\tau=\\frac m\\gamma=\\frac{mR}{B^2w^2}.</span><p>The velocity keeps its initial sign and tends asymptotically to zero.</p><p><b>(c)</b> Integrate the speed to obtain the total distance. For <span class=\"fl-inline\">v_0&gt;0</span> this is also the signed displacement.</p><span class=\"fl-display\">d=\\int_0^\\infty |v(t)|\\,dt=|v_0|\\tau.</span><p>The heating rate is <span class=\"fl-inline\">I^2R=\\gamma v^2</span>, so</p><span class=\"fl-display\">Q=\\gamma v_0^2\\int_0^\\infty e^{-2t/\\tau}dt</span><span class=\"fl-display\">=\\frac{\\gamma\\tau v_0^2}{2}=\\frac{mv_0^2}{2}.</span><p>All initial kinetic energy becomes heat in this ideal rail model.</p><p><b>(d)</b> With a constant drive <span class=\"fl-inline\">m\\dot v=F_0-\\gamma v</span>. The steady velocity is <span class=\"fl-inline\">v_\\infty=F_0/\\gamma</span>. Subtract that solution to recover the original decay equation for the difference.</p><span class=\"fl-display\">v(t)=v_\\infty+(v_0-v_\\infty)e^{-t/\\tau}.</span><p>Starting from rest, the speed rises with time constant <span class=\"fl-inline\">\\tau</span>. Initially some drive work increases kinetic energy. At terminal speed <span class=\"fl-inline\">F_0v_\\infty=\\gamma v_\\infty^2</span> balances the heating rate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the motional emf to calculate current. Determine the reaction force sign. Identify the drag coefficient.</li><li><b>Part (b), 3 points.</b> Write Newton's law. Solve with the initial condition. Determine the decay time.</li><li><b>Part (c), 3 points.</b> Integrate the speed. Express Joule power in terms of velocity. Evaluate total heat and compare with initial energy.</li><li><b>Part (d), 3 points.</b> Write the driven equation. Find terminal speed. Describe the transient and steady work balance.</li></ul><h4>Alternative approach</h4><p>A solution using a signed coordinate in the opposite direction receives full credit. Including rail inductance produces a higher-order transient and is a valid extension.</p><h4>Common errors</h4><p>A finite travel distance can coexist with an infinite time to reach exact rest. Doubling the speed doubles the force but quadruples instantaneous heating.</p>"
 },
 "FRQ-12": {
  "page": 48,
  "why": "<p><b>(a)</b> Arrange the current-coil flux approximately in phase with load current and the voltage-coil flux approximately a quarter cycle behind voltage. If the current lags voltage by <span class=\"fl-inline\">\\varphi</span>, the two fluxes differ in phase by <span class=\"fl-inline\">\\pi/2-\\varphi</span>. Interaction with the disk's induced currents gives a mean torque proportional to the sine of that phase difference. In the calibrated sinusoidal regime,</p><span class=\"fl-display\">\\tau_{\\rm drive}=kVI\\cos\\varphi=kP,</span><p>where <span class=\"fl-inline\">V,I</span> are rms values. This selects real power.</p><p><b>(b)</b> A braking magnet induces further eddy currents as the disk rotates. At low speed the opposing torque is <span class=\"fl-inline\">-c\\omega_d</span>. For steady rotation,</p><span class=\"fl-display\">kP-c\\omega_d=0,\\qquad\\omega_d=\\frac kc P.</span><p>The brake sets a stable rotation rate rather than allowing indefinite acceleration.</p><p><b>(c)</b> There are <span class=\"fl-inline\">2\\pi</span> radians per revolution. When the disk tracks the changing load adequately,</p><span class=\"fl-display\">\\frac{dN}{dt}=\\frac{k}{2\\pi c}P(t),\\qquad</span><span class=\"fl-display\">\\Delta N=\\frac{k}{2\\pi c}\\int_{t_1}^{t_2}P(t)\\,dt.</span><p>The integral is electrical energy. Half the power for twice the time produces the same count.</p><p><b>(d)</b> Bearing friction creates a starting threshold. Phase error in the voltage coil biases readings under reactive loads. Magnet drift or disk heating can change the braking coefficient. Compare the revolution count with a reference energy <span class=\"fl-inline\">VI\\Delta t</span> under resistive loads at several powers. A no-load test detects creep, and controlled power factors test phase calibration. Supply harmonics and stray fields can also affect accuracy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the two flux drives. Explain how their phase and eddy currents produce torque. Connect the result to real power.</li><li><b>Part (b), 3 points.</b> Give the speed-dependent brake law. Balance torque. Obtain speed proportional to power.</li><li><b>Part (c), 3 points.</b> Convert angular speed to revolutions per time. Integrate for a varying load. Interpret the register reading.</li><li><b>Part (d), 3 points.</b> Name three distinct nonideal effects. Propose a controlled calibration test. Specify what the measurement should be compared against.</li></ul><h4>Alternative approach</h4><p>A modern electronic energy-meter comparison is acceptable if the answer still explains the electromechanical induction principle requested. Any three plausible nonidealities with causal effects receive credit.</p><h4>Common errors</h4><p>Angular speed measures the rate of registering energy. The accumulated revolutions measure energy over the full interval.</p>"
 },
 "FRQ-13": {
  "page": 49,
  "why": "<p><b>(a)</b> Choose winding orientations for positive coupling. Neglect end fields and leakage in the common region. A long air-core primary gives <span class=\"fl-inline\">B_1\\simeq\\mu_0 n_1I_1</span>. Each linked secondary turn encloses flux <span class=\"fl-inline\">B_1A</span> and the overlap contains <span class=\"fl-inline\">n_2\\ell</span> such turns. Therefore</p><span class=\"fl-display\">\\lambda_{21}\\simeq(n_2\\ell)B_1A</span><span class=\"fl-display\">=\\mu_0n_1n_2 A\\ell I_1.</span><p><b>(b)</b> Divide the primary contribution to the linkage by <span class=\"fl-inline\">I_1</span> and apply Faraday's law for fixed geometry.</p><span class=\"fl-display\">M\\simeq\\mu_0 n_1n_2 A\\ell,\\qquad</span><span class=\"fl-display\">\\mathcal E_2=-\\dot\\lambda_{21}=-M\\dot I_1.</span><p>The unit of <span class=\"fl-inline\">M</span> is a weber per ampere, or henry. Reversing one winding reference reverses the signed mutual coefficient.</p><p><b>(c)</b> If coil 2 supplies current instead, its field is <span class=\"fl-inline\">B_2\\simeq\\mu_0 n_2I_2</span> and <span class=\"fl-inline\">n_1\\ell</span> turns now receive the flux.</p><span class=\"fl-display\">\\lambda_{12}\\simeq(n_1\\ell)A\\mu_0n_2I_2.</span><p>Dividing by <span class=\"fl-inline\">I_2</span> recovers the same product, so <span class=\"fl-inline\">M_{12}=M_{21}</span>. More generally the coupling integral of two fixed loops in vacuum is symmetric under exchanging source and receiver.</p><p><b>(d)</b> Less overlap reduces the linked length. Leakage means some primary flux misses the secondary and limits the coupling coefficient. A linear core can enhance the field through its permeability, subject to gaps and geometry. With nonlinear material, incremental coupling <span class=\"fl-inline\">\\partial\\lambda_{21}/\\partial I_1</span> depends on operating point. With hysteresis it can also depend on history.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compute the primary field. Count the linked secondary turns. Form the total oriented linkage.</li><li><b>Part (b), 3 points.</b> Extract the mutual inductance. Differentiate the flux linkage. State the polarity convention and units.</li><li><b>Part (c), 3 points.</b> Reverse the source and receiver. Recover the same geometric product. Explain reciprocity with consistent orientations.</li><li><b>Part (d), 3 points.</b> Describe the overlap and leakage effects. Explain what a linear core changes. Identify a limitation of constant mutual inductance.</li></ul><h4>Alternative approach</h4><p>A derivation in terms of total turns rather than turn densities is equivalent. A magnetic-circuit approximation is acceptable if its leakage and long-solenoid assumptions are declared.</p><h4>Common errors</h4><p>Counting the secondary flux only once misses the factor <span class=\"fl-inline\">n_2\\ell</span>. Using the full length of a partially overlapping winding can overestimate its linked flux.</p>"
 },
 "FRQ-14": {
  "page": 50,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">C_1,C_2</span> be distinct oriented thin loops and let <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span> be the separation of two elements. The vacuum Neumann expression is</p><span class=\"fl-display\">M=\\frac{\\mu_0}{4\\pi}\\oint_{C_1}\\oint_{C_2}\\frac{d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2}{r_{12}}.</span><p>It weights each pair by alignment and inverse distance. For fixed loops the shapes, separation and winding orientations determine the coefficient independently of current magnitude.</p><p><b>(b)</b> Exchanging the labels leaves <span class=\"fl-inline\">r_{12}=r_{21}</span> unchanged. The dot product satisfies <span class=\"fl-inline\">d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2=d\\boldsymbol\\ell_2\\cdot d\\boldsymbol\\ell_1</span>. Interchanging the order of integration over separated loops therefore yields <span class=\"fl-inline\">M_{12}=M_{21}</span>. Reversing one traversal is a different operation and changes both signed coefficients.</p><p><b>(c)</b> At fixed geometry a conservative linear system has a smooth magnetic coenergy <span class=\"fl-inline\">W'</span> equal in value to its stored energy. Its differential is <span class=\"fl-inline\">dW'=\\lambda_1dI_1+\\lambda_2dI_2</span>. The two current derivatives commute, giving</p><span class=\"fl-display\">\\frac{\\partial\\lambda_1}{\\partial I_2}</span><span class=\"fl-display\">=\\frac{\\partial^2W'}{\\partial I_2\\partial I_1}</span><span class=\"fl-display\">=\\frac{\\partial\\lambda_2}{\\partial I_1}.</span><p>These are the mutual coefficients. A mismatch would give a nonzero coenergy change around a closed rectangle in current space.</p><p><b>(d)</b> The elementary statement assumes fixed geometry, quasistatic fields, linear response, consistent definitions, and reciprocal media. Motion introduces motional terms and mechanical work. Hysteresis prevents a single-valued energy function. Nonlinear media require differential coefficients at an operating point. Deliberately nonreciprocal biased media, active circuits, radiation, or distributed retardation can require a more general network description. Ordinary resistance does not by itself make the magnetic geometric coefficient asymmetric.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the double contour integral. Include its normalization and distance. Explain its geometric and orientation dependence.</li><li><b>Part (b), 3 points.</b> Use symmetry of the distance. Use the dot product and integration domains. Distinguish exchanging labels from reversing a winding.</li><li><b>Part (c), 3 points.</b> Identify a suitable state function. Relate current derivatives to linkages. Apply equality of mixed derivatives.</li><li><b>Part (d), 3 points.</b> Give the standard regime. Explain a modification due to motion or time dependence. Identify a material or network limitation.</li></ul><h4>Alternative approach</h4><p>A vector-potential derivation is equivalent. Students may state the geometric formula up to a consistent orientation sign and still receive full credit for the symmetry argument.</p><h4>Common errors</h4><p>Geometric reciprocity does not require equal self-inductances, wire resistances or turn counts. The orientations used for currents and their linked fluxes must agree.</p>"
 },
 "FRQ-15": {
  "page": 52,
  "why": "<p><b>(a)</b> For a fixed linear winding the total signed self-linkage is <span class=\"fl-inline\">\\lambda=LI</span>. It counts the flux through all turns. The induced emf and passive terminal voltage of the ideal inductor have opposite signs,</p><span class=\"fl-display\">\\mathcal E_{\\rm ind}=-L\\frac{dI}{dt},\\qquad v_L=L\\frac{dI}{dt}.</span><p>The induced emf opposes the change. The applied voltage sustains it.</p><p><b>(b)</b> With <span class=\"fl-inline\">v_L=V</span> constant, integrate <span class=\"fl-inline\">dI/dt=V/L</span> from zero current.</p><span class=\"fl-display\">I(t)=\\frac{Vt}{L},\\qquad I(T)=\\frac{VT}{L},</span><span class=\"fl-display\">\\lambda(T)=LI(T)=VT.</span><p>A volt second is a weber. A real winding's resistance, saturation and source limits can restrict the ideal ramp.</p><p><b>(c)</b> Use the current at each instant to evaluate source work.</p><span class=\"fl-display\">W=\\int_0^T V I(t)\\,dt=\\frac{V^2T^2}{2L}</span><span class=\"fl-display\">=\\frac12 L[I(T)]^2.</span><p>The average current in this linear ramp is <span class=\"fl-inline\">I(T)/2</span>. Using the final current for the whole time would overestimate the work by a factor of two. The ideal winding stores that work in its magnetic field.</p><p><b>(d)</b> With series resistance, <span class=\"fl-inline\">L\\dot I+RI=V</span>. The deviation from <span class=\"fl-inline\">V/R</span> decays exponentially, giving</p><span class=\"fl-display\">I(t)=\\frac VR(1-e^{-t/\\tau}),\\qquad \\tau=\\frac LR.</span><p>At long times <span class=\"fl-inline\">v_L\\to0</span> and the field energy tends to <span class=\"fl-inline\">L(V/R)^2/2</span>. The continuing source power <span class=\"fl-inline\">V^2/R</span> is then dissipated as heat.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define self-linkage. Apply the induction sign. Distinguish passive terminal voltage.</li><li><b>Part (b), 3 points.</b> Obtain the slope. Use the initial condition. Calculate the final linkage.</li><li><b>Part (c), 3 points.</b> Integrate instantaneous power. Express the result using the final current. Explain the one-half factor.</li><li><b>Part (d), 3 points.</b> Solve the resistive rise. Identify the time constant. Explain steady heating and stored energy.</li></ul><h4>Alternative approach</h4><p>A solution using induced-emf sign rather than passive terminal sign is acceptable if clearly distinguished. An explicit integration in time instead of current earns equal credit.</p><h4>Common errors</h4><p>Linkage has units of volt seconds. The induced voltage tracks its rate of change. A constant final current can retain field energy without consuming power in an ideal inductance.</p>"
 },
 "FRQ-16": {
  "page": 53,
  "why": "<p><b>(a)</b> Choose both current references into the dotted ends. Superpose each coil's own linkage and its linkage from the other coil. For fixed linear reciprocal coils,</p><span class=\"fl-display\">\\lambda_1=L_1 I_1+MI_2,</span><span class=\"fl-display\">\\lambda_2=MI_1+L_2 I_2.</span><p>The same <span class=\"fl-inline\">M</span> appears twice. Reversing one coil's current and linkage references reverses both mutual signs and leaves the self coefficients unchanged.</p><p><b>(b)</b> Faraday's law gives the emf along each positive current traversal. The coefficients are constant, so</p><span class=\"fl-display\">\\mathcal E_1=-L_1\\dot I_1-M\\dot I_2,</span><span class=\"fl-display\">\\mathcal E_2=-M\\dot I_1-L_2\\dot I_2.</span><p>The passive terminal voltages are <span class=\"fl-inline\">v_j=-\\mathcal E_j</span>. For <span class=\"fl-inline\">M&gt;0</span>, increasing current into the first dot makes the open second coil's dotted terminal positive.</p><p><b>(c)</b> The open winding has <span class=\"fl-inline\">I_2=\\dot I_2=0</span> even during the pulse. Substituting <span class=\"fl-inline\">\\dot I_1=\\alpha</span> gives</p><span class=\"fl-display\">\\mathcal E_1=-L_1\\alpha,\\qquad \\mathcal E_2=-M\\alpha.</span><p>The magnitudes are <span class=\"fl-inline\">L_1|\\alpha|</span> and <span class=\"fl-inline\">|M\\alpha|</span>. Once both currents are constant, the emfs vanish even if flux remains.</p><p><b>(d)</b> Attach a load <span class=\"fl-inline\">R</span> to the otherwise ideal secondary. Its terminal voltage is now <span class=\"fl-inline\">-RI_2</span>, hence</p><span class=\"fl-display\">L_2\\dot I_2+RI_2=-M\\dot I_1.</span><p>For <span class=\"fl-inline\">M\\alpha&gt;0</span>, the current starts negative from rest. Its field opposes the rising primary flux. The primary source voltage <span class=\"fl-inline\">v_1=L_1\\dot I_1+M\\dot I_2</span> therefore starts <b>below</b> the open-secondary value for a fixed current ramp. As <span class=\"fl-inline\">I_2</span> settles, that difference tends to zero.</p><p>Multiply the two voltage equations by their currents and add. The result is</p><span class=\"fl-display\">v_1 I_1=\\frac{dU_B}{dt}+RI_2^2,</span><p>where <span class=\"fl-inline\">U_B</span> includes both self energies and <span class=\"fl-inline\">MI_1I_2</span>. The source supplies the net change of field energy and the heat. Leakage and winding resistance affect the transient.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify current references. Write the primary linkage. Write the reciprocal secondary linkage.</li><li><b>Part (b), 3 points.</b> Differentiate each linkage. Obtain the opposing signs. Interpret the dots in terms of terminal voltage.</li><li><b>Part (c), 3 points.</b> Use zero secondary current throughout. Evaluate the self emf. Evaluate the mutual emf.</li><li><b>Part (d), 3 points.</b> Relate the load voltage to the induced current. Identify the sign and primary reaction. Account for stored energy and heat.</li></ul><h4>Alternative approach</h4><p>Any standard dot convention is accepted if every sign is internally consistent. A transformer-equivalent-circuit description is valid for part (d).</p><h4>Common errors</h4><p>A loaded secondary need not raise the initial voltage required for a fixed primary current slope. Check the sign of <span class=\"fl-inline\">\\dot I_2</span> and distinguish the induced emf from a passive voltage drop.</p>"
 },
 "FRQ-17": {
  "page": 54,
  "why": "<p><b>(a)</b> Compare the ideal equations for fixed <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">m</span>,</p><span class=\"fl-display\">V=L\\frac{dI}{dt},\\qquad F=m\\frac{dv}{dt}.</span><p>Voltage corresponds to force, current to velocity and inductance to mass. Initial current plays the role of initial velocity. Both elements store energy and can give it back.</p><p><b>(b)</b> With linear losses the two equations become</p><span class=\"fl-display\">L\\dot I+RI=V,\\qquad m\\dot v+bv=F.</span><p>For constant drives, subtract the steady values. Each remaining deviation decays at a rate set by the loss coefficient divided by the inertia coefficient.</p><span class=\"fl-display\">I-\\frac VR=\\left(I_0-\\frac VR\\right)e^{-Rt/L},</span><span class=\"fl-display\">v-\\frac Fb=\\left(v_0-\\frac Fb\\right)e^{-bt/m}.</span><p>Thus <span class=\"fl-inline\">R</span> corresponds to <span class=\"fl-inline\">b</span> and the time constants are <span class=\"fl-inline\">L/R</span> and <span class=\"fl-inline\">m/b</span>. The powers <span class=\"fl-inline\">RI^2</span> and <span class=\"fl-inline\">bv^2</span> both become heat.</p><p><b>(c)</b> Integrating the reversible powers <span class=\"fl-inline\">LI\\dot I</span> and <span class=\"fl-inline\">mv\\dot v</span> from rest gives</p><span class=\"fl-display\">U_B=\\tfrac12 LI^2,\\qquad K=\\tfrac12 mv^2.</span><p>Taking transported charge <span class=\"fl-inline\">q</span> as the circuit coordinate gives <span class=\"fl-inline\">I=\\dot q</span>. Differentiating the quadratic energies with respect to their rate variables yields flux linkage <span class=\"fl-inline\">\\lambda=LI</span> and momentum <span class=\"fl-inline\">p=mv</span>. A finite jump in either requires an impulse of voltage or force.</p><p><b>(d)</b> The dimensions and physical carriers differ: <i>LI</i> is weber-turn linkage, not kilogram-meter-per-second momentum of matter. The electromagnetic circuit may radiate, couple to other circuits, and have distributed fields, whereas a single lumped mass is spatially simpler. Inductance can depend on current and geometry, and induced electric fields are not mechanical contact forces. The analogy guides equations but does not identify physical substances or guarantee every mechanical intuition transfers.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write both equations. Pair the driving and rate variables. Identify the inertia coefficients.</li><li><b>Part (b), 3 points.</b> Pair the loss coefficients. Determine both steady values. Derive the two decay times.</li><li><b>Part (c), 3 points.</b> Obtain both quadratic energies. Identify the charge coordinate. Relate linkage to mechanical momentum.</li><li><b>Part (d), 3 points.</b> Compare the physical units. Give a limitation from distributed fields or coupling. Explain another failure of the fixed linear model.</li></ul><h4>Alternative approach</h4><p>A rotational analogy using torque, angular speed, moment of inertia, and rotational damping is equally acceptable. A generalized-coordinate formulation also earns full credit.</p><h4>Common errors</h4><p>Current is the rate of charge transport, so position corresponds to charge. Treating resistance as mass would predict energy storage in the very element that dissipates it.</p>"
 },
 "FRQ-18": {
  "page": 55,
  "why": "<p><b>(a)</b> Raise <span class=\"fl-inline\">I_1</span> with <span class=\"fl-inline\">I_2=0</span>. The first source supplies <span class=\"fl-inline\">\\int_0^{I_1} L_1i\\,di=L_1 I_1^2/2</span>. Now hold <span class=\"fl-inline\">I_1</span> fixed and raise the second current. During that ramp the two sources supply <span class=\"fl-inline\">MI_1\\,di</span> and <span class=\"fl-inline\">L_2i\\,di</span>. Adding their work yields</p><span class=\"fl-display\">U=\\tfrac12L_1I_1^2+\\tfrac12L_2I_2^2+MI_1I_2.</span><p>Reciprocity gives the same cross term if the order is reversed.</p><p><b>(b)</b> For example, take <span class=\"fl-inline\">L_1=L_2=2\\,\\mathrm H</span>, <span class=\"fl-inline\">M=1\\,\\mathrm H</span> and currents <span class=\"fl-inline\">1\\,\\mathrm A</span> and <span class=\"fl-inline\">-1\\,\\mathrm A</span>. The two self energies contribute one joule each. Partial field cancellation subtracts one joule in the mutual term, leaving <span class=\"fl-inline\">U=1\\,\\mathrm J</span>. Passivity concerns the total for every current pair.</p><p><b>(c)</b> For <span class=\"fl-inline\">L_1&gt;0</span>, complete the square in <span class=\"fl-inline\">I_1</span>.</p><span class=\"fl-display\">2U=L_1\\left(I_1+\\frac{M}{L_1}I_2\\right)^2</span><span class=\"fl-display\">\\quad+\\left(L_2-\\frac{M^2}{L_1}\\right)I_2^2.</span><p>Choose <span class=\"fl-inline\">I_1=-MI_2/L_1</span> to remove the first term. The remaining coefficient must be nonnegative. Conversely, with that condition both terms are nonnegative, giving</p><span class=\"fl-display\">M^2\\le L_1L_2.</span><p><b>(d)</b> The magnitude of <span class=\"fl-inline\">k=M/\\sqrt{L_1L_2}</span> measures the coupling, with unity for perfect coupling. Its sign tracks orientation. Here the largest possible magnitude of <span class=\"fl-inline\">M</span> is <span class=\"fl-inline\">6\\,\\mathrm H</span> but the proposed value gives <span class=\"fl-inline\">k=7/6</span>. At <span class=\"fl-inline\">I_2=1\\,\\mathrm A</span> and <span class=\"fl-inline\">I_1=-7/4\\,\\mathrm A</span> it predicts <span class=\"fl-inline\">U=-13/8\\,\\mathrm J</span>. The measurements or the passive linear model must be reconsidered.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Integrate the first ramp. Include both sources on the second ramp. Obtain the reciprocal cross term once.</li><li><b>Part (b), 3 points.</b> Choose opposite contributions. Compute the negative mutual energy. Check that the total stays positive.</li><li><b>Part (c), 3 points.</b> Complete the square. Choose the minimizing current. Obtain the necessary and sufficient bound.</li><li><b>Part (d), 3 points.</b> Interpret the normalized coupling. Test the numerical bound. Explain the physical inconsistency.</li></ul><h4>Alternative approach</h4><p>A matrix-eigenvalue, discriminant, or Cauchy-Schwarz proof is acceptable. Building both currents simultaneously also earns full credit if the cross term and one-half factors are correct.</p><h4>Common errors</h4><p>Counting the mutual term twice changes the bound. A negative interaction energy by itself is compatible with passive coupled coils.</p>"
 },
 "FRQ-19": {
  "page": 57,
  "why": "<p><b>(a)</b> Allow the self-inductances to vary with <span class=\"fl-inline\">x</span> initially. For linear coils the stored field energy is</p><span class=\"fl-display\">U=\\frac12L_1(x)I_1^2+\\frac12L_2(x)I_2^2</span><span class=\"fl-display\">\\quad+M(x)I_1I_2.</span><p>If moving the windings changes only their overlap, the last term carries all the position dependence.</p><p><b>(b)</b> For reversible motion, electrical work supplies field energy and mechanical work. Introduce co-energy <span class=\"fl-inline\">W'=\\sum_j I_j\\lambda_j-U</span>. Differentiating and using <span class=\"fl-inline\">dU=\\sum_j I_j\\,d\\lambda_j-F_x\\,dx</span> gives</p><span class=\"fl-display\">dW'=\\sum_j\\lambda_j\\,dI_j+F_x\\,dx.</span><p>For linear coils <span class=\"fl-inline\">W'=U</span> in value. At fixed currents the force is the positive position derivative of <span class=\"fl-inline\">W'</span>, hence</p><span class=\"fl-display\">F_x=\\tfrac12 I_1^2L_1'+\\tfrac12 I_2^2L_2'+I_1I_2M',</span><p>where primes on inductances denote derivatives with respect to <span class=\"fl-inline\">x</span>.</p><p><b>(c)</b> With only <span class=\"fl-inline\">M</span> changing, the source work and field energy change are</p><span class=\"fl-display\">\\delta W_{\\rm src}=2I_1I_2\\,dM,</span><span class=\"fl-display\">dU=I_1I_2\\,dM.</span><p>Both linkages change even though both currents are fixed. Their difference gives mechanical work <span class=\"fl-inline\">I_1I_2\\,dM</span>. Taking <span class=\"fl-inline\">-dU</span> at fixed currents would reverse the force. Assigning all source work to motion doubles it.</p><p><b>(d)</b> Here <span class=\"fl-inline\">F_x=I_1I_2 M'&lt;0</span>. The coils attract. Drive them with regulated currents and record force at successive separations. Measure <span class=\"fl-inline\">M(x)</span> independently with a small alternating drive and take a centered difference for <span class=\"fl-inline\">M'</span>. Check that reversing one current reverses the measured force, after allowing for lead forces and current drift.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include both self energies. Identify the position-dependent cross term. State when it alone varies.</li><li><b>Part (b), 3 points.</b> Include electrical work. Differentiate co-energy at fixed currents. Obtain the force including self terms.</li><li><b>Part (c), 3 points.</b> Count both linkage changes. Subtract field storage. Explain the sign and factor errors.</li><li><b>Part (d), 3 points.</b> Infer attraction from the sign. Measure force and the slope of mutual inductance independently. Specify a control.</li></ul><h4>Alternative approach</h4><p>An energy balance explicitly including source work is equivalent to the co-energy method. Opposite current or coordinate conventions earn full credit if stated consistently.</p><h4>Common errors</h4><p>A constant current can exchange energy with its source whenever linkage changes. Check which electrical variables are held fixed before differentiating.</p>"
 },
 "FRQ-20": {
  "page": 58,
  "why": "<p><b>(a)</b> Draw the shaft, windings, sliding contacts, return paths, load, field region and sources inside or outside a stated boundary. Choose voltage, loop and rotation signs. Distinguish each segment's material velocity <span class=\"fl-inline\">\\mathbf v</span> from the carrier velocity <span class=\"fl-inline\">\\mathbf u</span>. Begin with</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf u\\times\\mathbf B),</span><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B.</span><p>Record each source's controlled variable, the mechanical equations and the relations between <span class=\"fl-inline\">I_1,I_2</span> and the two linkages, including <span class=\"fl-inline\">M</span>.</p><p><b>(b)</b> Compute emf piece by piece along the instantaneous conductive path <span class=\"fl-inline\">C</span>,</p><span class=\"fl-display\">\\mathcal E=\\oint_C(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>A fixed winding gives the transformer term. For a moving contour of velocity <span class=\"fl-inline\">\\mathbf w</span>, the shortcut <span class=\"fl-inline\">-d\\Phi_B/dt</span> works if the circulation of <span class=\"fl-inline\">(\\mathbf v-\\mathbf w)\\times\\mathbf B</span> vanishes. A material loop satisfies this directly. A sliding bar can also qualify because the velocity difference has no relevant projection along the rails. Check a rotating disk separately, even if the drawn path stays fixed in space.</p><p><b>(c)</b> Take shaft power positive outward. With dissipated heat and outgoing radiation counted separately, a useful balance is</p><span class=\"fl-display\">P_{\\rm elec,in}-\\tau\\omega-P_{\\rm loss}-P_{\\rm rad}</span><span class=\"fl-display\">=\\frac{d}{dt}(K+U_{\\rm field}).</span><p>Include the mutual energy once. In vacuum the field momentum and angular momentum densities about the chosen origin are</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B,\\qquad \\mathbf r\\times\\mathbf g.</span><p>Add their volume integrals to matter momentum and angular momentum. Balance each rate plus outward transport against the external forces or torques, including reactions at the supports. Count each boundary transfer once.</p><p><b>(d)</b> First measure open-circuit emf versus rotation with field held steady to isolate motional effects. Second hold conductors fixed and ramp field to isolate transformer circulation. Third measure both mutual directions to test reciprocity and obtain <i>M</i>. Fourth load the device and record torque, speed, voltage, current, phase, and heat to close power balance. Repeat at zero speed, zero ramp, reversed field, reversed winding, and slowly moving contacts. Compare measured scaling with <i>v</i>, <i>dB/dt</i>, current product, and <i>dM/dx</i>, with uncertainties.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Mark boundaries and return paths. Specify velocities and local laws. Identify controls and coupled variables.</li><li><b>Part (b), 3 points.</b> Use local material speeds. Test the geometric contour against the conductors. Distinguish a sliding bar from a rotating disk.</li><li><b>Part (c), 3 points.</b> Balance electrical and mechanical power. Include field storage and both field momenta. Account for reactions and flux across the boundary.</li><li><b>Part (d), 3 points.</b> Separate steady-field rotation from a stationary field ramp. Test reciprocity and loaded power. Use reversals or zero settings and quantify uncertainty.</li></ul><h4>Alternative approach</h4><p>A block-diagram audit or a table of system boundaries is acceptable. Any validation plan receives full credit if it independently separates motional, transformer, mutual, and mechanical effects.</p><h4>Common errors</h4><p>An unchanged geometric flux can coexist with motional emf. Omitting the shaft reaction, the field angular momentum or the work of a regulated source can also spoil the balance.</p>"
 }
});
