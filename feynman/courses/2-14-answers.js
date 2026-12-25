Feynman.add('2-14', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 4,
  "why": "<p>Magnetic flux density is the curl of the vector potential. Locally, each component of <span class=\"fl-inline\">\\mathbf B</span> measures the circulation of <span class=\"fl-inline\">\\mathbf A</span> per unit area in a plane with that normal. A spatially varying potential can therefore generate a magnetic field.</p>",
  "other": {
   "A": "<p>A source and boundary conditions are needed to select a particular potential, with gauge freedom still available.</p>",
   "B": "<p>A potential proportional to <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\mathbf r</span> has a nonzero uniform curl.</p>",
   "D": "<p>The gradient of a vector contains a matrix of derivatives. The curl combines the antisymmetric derivatives into the required vector.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 4,
  "why": "<p>Substitute into the divergence to get <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=\\nabla\\cdot(\\nabla\\times\\mathbf A)</span>. Each mixed second derivative appears twice with opposite signs. For a smooth potential these pairs cancel, giving zero everywhere.</p>",
  "other": {
   "A": "<p>The gradient of a vector contains a matrix of derivatives. The curl combines the antisymmetric derivatives into the required vector.</p>",
   "B": "<p>The divergence identity concerns magnetic flux and places no demand on destruction of electric charge.</p>",
   "C": "<p>The divergence is zero for all smooth curls. The field itself still changes with its sources.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>Replace <span class=\"fl-inline\">\\mathbf A</span> by <span class=\"fl-inline\">\\mathbf A+\\nabla\\psi</span>. The additional curl vanishes because the second mixed derivatives of smooth <span class=\"fl-inline\">\\psi</span> commute. The magnetic field and the magnetic force on a test charge at given velocity stay the same.</p>",
  "other": {
   "A": "<p>The allowed transformation must respect the regularity and boundary conditions of the chosen description.</p>",
   "B": "<p>A gauge change can preserve a nonzero field and a nonzero circulation.</p>",
   "D": "<p>The magnetic force depends on the curl of the potential, which this change preserves.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>The added circulation is the line integral of a gradient. It equals the final value of <span class=\"fl-inline\">\\psi</span> minus its initial value. On a closed loop these coincide for a smooth single-valued function, so the circulation is unchanged.</p>",
  "other": {
   "A": "<p>Adding a gradient changes the mathematical description while leaving the physical current and charges intact.</p>",
   "B": "<p>Gauge invariance leaves the circulation free to depend on the linked flux and hence the source current.</p>",
   "C": "<p>The magnetic force depends on the curl of the potential, which this change preserves.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>The freedom to add a gradient allows us to choose a vector potential with <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>. Starting from another potential, solve <span class=\"fl-inline\">\\nabla^2\\psi=-\\nabla\\cdot\\mathbf A</span> with suitable boundary conditions. This is the Coulomb gauge.</p>",
  "other": {
   "A": "<p>Different gauges give the same magnetic field, so its measurement cannot independently fix this divergence.</p>",
   "C": "<p>The Coulomb gauge sets only the divergence to zero. A potential identically zero throughout a region has zero curl there.</p>",
   "D": "<p>The divergence condition is precisely the gauge choice that removes the first term.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 7,
  "why": "<p>The identity <span class=\"fl-inline\">\\nabla\\times(\\nabla\\times\\mathbf A)=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A</span> has two terms. The first vanishes in this gauge. The steady curl law then reduces to <span class=\"fl-inline\">\\nabla^2\\mathbf A=-\\mu_0\\mathbf j</span>.</p>",
  "other": {
   "A": "<p>The current density remains on the right of the simplified equation and determines the solution with boundary data.</p>",
   "B": "<p>Different gauges give the same magnetic field, so its measurement cannot independently fix this divergence.</p>",
   "C": "<p>This gauge imposes a condition on a potential and leaves every physical source unchanged.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Align the uniform field with <span class=\"fl-inline\">z</span>. The potential <span class=\"fl-inline\">\\mathbf A=\\tfrac12\\mathbf B_0\\times\\mathbf r</span> then has <span class=\"fl-inline\">A_x=-B_0y/2</span> and <span class=\"fl-inline\">A_y=B_0x/2</span>. The difference <span class=\"fl-inline\">\\partial_x A_y-\\partial_y A_x</span> adds two halves of <span class=\"fl-inline\">B_0</span>, giving the required axial field.</p>",
  "other": {
   "A": "<p>The origin and axis specify this particular symmetric choice of potential.</p>",
   "B": "<p>The tangential potential varies with radius, and its curl equals the imposed uniform field.</p>",
   "C": "<p>Only points on the chosen axis have zero potential in this gauge for nonzero field.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>The cross product keeps only the displacement perpendicular to the field axis. At cylindrical distance <span class=\"fl-inline\">s</span> its magnitude is <span class=\"fl-inline\">B_0s</span>. The stated potential therefore has magnitude <span class=\"fl-inline\">B_0s/2</span>, zero on the axis and twice as large at twice the distance.</p>",
  "other": {
   "B": "<p>A static uniform magnetic field can be represented without changing any source charge.</p>",
   "C": "<p>The tangential potential varies with radius, and its curl equals the imposed uniform field.</p>",
   "D": "<p>In the stated gauge the magnitude depends directly on the perpendicular distance from the axis.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Stokes’s theorem converts circulation of <span class=\"fl-inline\">\\mathbf A</span> into the surface integral of <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span>. Since the curl is <span class=\"fl-inline\">\\mathbf B</span>, the integral is the magnetic flux through a spanning surface with the corresponding orientation.</p>",
  "other": {
   "B": "<p>Reversing the loop traversal reverses the paired surface normal and the sign of the flux.</p>",
   "C": "<p>Ampère’s law relates circulation of the magnetic field to current. Here the integrand is the vector potential.</p>",
   "D": "<p>A loop enclosing nonzero magnetic flux has nonzero circulation of the potential.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>A circle outside a long ideal solenoid lies where the magnetic field vanishes. Its spanning disk still crosses the field inside. The circulation of <span class=\"fl-inline\">\\mathbf A</span> around the circle equals that interior flux and can therefore be nonzero.</p>",
  "other": {
   "A": "<p>Steady currents can maintain linked magnetic flux while electric charge is conserved.</p>",
   "B": "<p>Ampère’s law relates circulation of the magnetic field to current. Here the integrand is the vector potential.</p>",
   "D": "<p>The amount of linked flux depends on the source and on which part of the field the loop encloses.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> in the steady curl law and expand the double curl. In the Coulomb gauge <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>, so the only remaining term on the left is <span class=\"fl-inline\">-\\nabla^2\\mathbf A</span>. This fixes the source sign.</p>",
  "other": {
   "A": "<p>A nonzero current density gives a nonzero vector Laplacian in the stated gauge.</p>",
   "C": "<p>Without the gauge choice the gradient of the divergence must be retained.</p>",
   "D": "<p>Charge density sources the electrostatic scalar potential. The magnetic vector potential uses current density.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>In fixed Cartesian axes the unit vectors are constants. For example, the <span class=\"fl-inline\">x</span> equation reads <span class=\"fl-inline\">\\nabla^2 A_x=-\\mu_0 j_x</span>. The same scalar solution method applies separately to <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>, with the gauge and boundary conditions checked for the combined vector.</p>",
  "other": {
   "A": "<p>Charge density sources the electrostatic scalar potential. The magnetic vector potential uses current density.</p>",
   "C": "<p>Each Cartesian source component affects its corresponding potential through the Poisson equation.</p>",
   "D": "<p>Steady divergence-free currents satisfy charge conservation while producing the magnetic potential.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 11,
  "why": "<p>In free space the solution kernel for a three-dimensional Poisson equation is <span class=\"fl-inline\">1/(4\\pi R)</span>, where <span class=\"fl-inline\">R=|\\mathbf r-\\mathbf r'|</span>. Multiply each source element by <span class=\"fl-inline\">\\mu_0\\mathbf j(\\mathbf r')\\,dV'</span> and add the vector contributions, with the potential vanishing at infinity.</p>",
  "other": {
   "A": "<p>Some components can cancel by symmetry, but the potential of a current distribution is generally nonzero.</p>",
   "B": "<p>A spatial derivative of the inverse-distance kernel supplies the inverse-square factor in the field calculation.</p>",
   "C": "<p>This integral assumes localized steady currents, the stated gauge and the free-space boundary condition.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 11,
  "why": "<p>Each current element contributes a vector parallel to its local current density and weighted by <span class=\"fl-inline\">1/R</span>. Two equal elements with opposite currents and equal distances therefore cancel at the observation point. The curl later produces the magnetic field.</p>",
  "other": {
   "A": "<p>Both source strength and distance enter the integrand, and current directions affect cancellation.</p>",
   "B": "<p>A spatial derivative of the inverse-distance kernel supplies the inverse-square factor in the field calculation.</p>",
   "C": "<p>A closed current distribution can generate this potential while maintaining constant charge density.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>In a Cartesian basis the Laplacian passes through each constant unit vector. This reduces the magnetic vector equation to three scalar Poisson equations with sources proportional to <span class=\"fl-inline\">j_x</span>, <span class=\"fl-inline\">j_y</span> and <span class=\"fl-inline\">j_z</span>. Each component can be found by electrostatic methods.</p>",
  "other": {
   "B": "<p>A radial unit vector rotates around the axis, so its angular derivative is nonzero.</p>",
   "C": "<p>The fixed-basis condition justifies using the simple component analogy.</p>",
   "D": "<p>A scalar Poisson problem with a nonzero component source generally has a nonzero solution.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>The cylindrical vectors <span class=\"fl-inline\">\\hat{\\mathbf r}</span> and <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}</span> turn as the azimuth changes. Differentiating a vector field in that basis acts on the basis itself as well as the coefficients. Ignoring this can omit terms even in an axially symmetric problem.</p>",
  "other": {
   "A": "<p>Changing coordinates or splitting a vector equation into components leaves the charge balance intact.</p>",
   "B": "<p>A radial unit vector rotates around the axis, so its angular derivative is nonzero.</p>",
   "D": "<p>The component source functions carry the current magnitude and the spatial geometry into the solution.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 13,
  "why": "<p>Steady charge density implies <span class=\"fl-inline\">\\nabla'\\cdot\\mathbf j=0</span> by continuity. Taking the divergence of the source integral converts its kernel derivative to a negative source derivative. Integration by parts leaves this zero current divergence and a boundary term that vanishes for localized currents.</p>",
  "other": {
   "A": "<p>During capacitor charging, charge accumulates on the plates and the gap electric field changes.</p>",
   "B": "<p>A uniform through-current can have zero divergence while remaining nonzero throughout a wire.</p>",
   "D": "<p>Both steady flow and adequate decay of the current distribution are used to eliminate terms.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 14,
  "why": "<p>A steady current cannot simply stop at the end of a wire. Enclosing the end would give a net inflow that changes the charge there. A complete steady circuit includes return paths, so every such local current balance closes.</p>",
  "other": {
   "A": "<p>A divergence constraint permits many different closed circuits, each with its own potential.</p>",
   "C": "<p>During capacitor charging, charge accumulates on the plates and the gap electric field changes.</p>",
   "D": "<p>The requirement that steady currents have no unbalanced endpoints follows from charge conservation.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 14,
  "why": "<p>For uniform axial current, every equal patch of cross-section carries the same current per area. Since the disk area is <span class=\"fl-inline\">\\pi a^2</span> and the total is <span class=\"fl-inline\">I</span>, division gives <span class=\"fl-inline\">j_z=I/(\\pi a^2)</span> with the chosen current direction positive.</p>",
  "other": {
   "B": "<p>The result uses uniformity, the wire radius and a direction along its axis.</p>",
   "C": "<p>A finite current through a finite cross-section requires nonzero mean current density.</p>",
   "D": "<p>A steady volume current can fill a conducting wire. The stated model explicitly assumes uniform density.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 15,
  "why": "<p>Integrating <span class=\"fl-inline\">j_z</span> over a concentric disk of radius <span class=\"fl-inline\">r\\le a</span> gives <span class=\"fl-inline\">I_{\\rm enc}=I r^2/a^2</span>. At <span class=\"fl-inline\">r=a</span> this recovers the whole current, and at half the radius it gives one quarter.</p>",
  "other": {
   "A": "<p>At fixed total current, doubling the wire radius reduces uniform current density by a factor of four.</p>",
   "C": "<p>The same total current crosses successive complete sections in steady operation, consistent with charge balance.</p>",
   "D": "<p>A steady volume current can fill a conducting wire. The stated model explicitly assumes uniform density.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 16,
  "why": "<p>For an axial potential depending only on <span class=\"fl-inline\">r</span>, the curl gives <span class=\"fl-inline\">B_\\phi=-dA_z/dr</span>. The exterior field is <span class=\"fl-inline\">\\mu_0 I/(2\\pi r)</span>. Integrate from a finite reference radius <span class=\"fl-inline\">r_0</span> to find the change in potential.</p><span class=\"fl-display\">A_z(r)-A_z(r_0)=-\\frac{\\mu_0 I}{2\\pi}\\ln\\frac{r}{r_0}.</span>",
  "other": {
   "A": "<p>An infinite wire requires a reference radius and a specified form of the vector potential.</p>",
   "B": "<p>The logarithm belongs to this potential. The observable exterior field decreases as inverse distance.</p>",
   "C": "<p>Setting the potential to zero at one reference radius cannot remove its nonzero slope elsewhere.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 16,
  "why": "<p>Differentiate the logarithm. Its derivative is <span class=\"fl-inline\">1/r</span>, and the minus sign in the curl cancels the minus sign of the coefficient for positive current. Changing the reference radius adds only a constant to the potential.</p>",
  "other": {
   "B": "<p>The derivative depends linearly on current and falls as the inverse distance from the axis.</p>",
   "C": "<p>The logarithm belongs to this potential. The observable exterior field decreases as inverse distance.</p>",
   "D": "<p>Integrating a steady wire field into a potential changes no charge along the wire.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 17,
  "why": "<p>A circle centered on a very long wire has constant tangential field by symmetry. The circulation <span class=\"fl-inline\">2\\pi r B_\\phi</span> equals <span class=\"fl-inline\">\\mu_0 I</span> outside the wire, giving the stated result. The sign is measured against the chosen azimuthal direction.</p>",
  "other": {
   "A": "<p>The centered circular path is useful because a steady long wire has cylindrical symmetry.</p>",
   "B": "<p>An inverse-square field would make the circulation fall as <span class=\"fl-inline\">1/r</span> for loops enclosing the same current.</p>",
   "D": "<p>Any nonzero current threading the circle produces nonzero circulation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 18,
  "why": "<p>Keep the integration direction fixed. Replacing <span class=\"fl-inline\">I</span> by <span class=\"fl-inline\">-I</span> reverses the sign of every azimuthal field component and of the loop integral. The magnitude at a given radius stays the same.</p>",
  "other": {
   "A": "<p>The experiment can reverse a current in a complete circuit without losing electric charge.</p>",
   "B": "<p>An inverse-square field would make the circulation fall as <span class=\"fl-inline\">1/r</span> for loops enclosing the same current.</p>",
   "D": "<p>The field depends on the signed current and the distance from the wire.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 18,
  "why": "<p>Cut across the windings along an axial length <span class=\"fl-inline\">L</span>. That cut crosses <span class=\"fl-inline\">nL</span> turns, each carrying current <span class=\"fl-inline\">I</span> around the cylinder. The crossing current per unit cut length is <span class=\"fl-inline\">(nL)I/L=nI</span>, the equivalent azimuthal sheet current.</p>",
  "other": {
   "A": "<p>The crossings of the turns add along an axial cut for a winding carrying nonzero current.</p>",
   "C": "<p>Treating the turns as a uniform sheet requires dense winding and a specified winding direction.</p>",
   "D": "<p>Coulombs per meter describes line charge. The sheet current counts charge crossing per time per length.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 19,
  "why": "<p>The number of turns is dimensionless, so <span class=\"fl-inline\">n</span> has units of inverse meters. Multiplying by current gives amperes per meter. Integrating this sheet density over an axial distance gives the total current crossing the cut.</p>",
  "other": {
   "A": "<p>Each turn carries a continuous current around the cylinder, with no destruction of charge.</p>",
   "B": "<p>Coulombs per meter describes line charge. The sheet current counts charge crossing per time per length.</p>",
   "C": "<p>Both turn density and current per turn determine the effective surface current.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 19,
  "why": "<p>A circular loop outside the solenoid links the entire interior flux. In a symmetric gauge <span class=\"fl-inline\">\\mathbf A</span> is tangential and constant in magnitude on that loop. Stokes’s theorem gives <span class=\"fl-inline\">2\\pi r A_\\phi=\\Phi_B</span>, so the potential falls as <span class=\"fl-inline\">1/r</span>.</p>",
  "other": {
   "B": "<p>A nonzero interior flux requires nonzero circulation even in the exterior.</p>",
   "C": "<p>The explicit potential uses a symmetric gauge, an oriented loop and the ideal long-solenoid limit.</p>",
   "D": "<p>A smooth single-valued gauge transformation cannot erase a nonzero closed circulation around linked flux.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 20,
  "why": "<p>Outside the winding <span class=\"fl-inline\">rA_\\phi</span> is constant, so <span class=\"fl-inline\">B_z=(1/r)d(rA_\\phi)/dr=0</span>. Yet the circulation is <span class=\"fl-inline\">\\Phi_B</span>. The disk spanning the circle passes through the interior where the magnetic field is nonzero.</p>",
  "other": {
   "A": "<p>Increasing the linked flux increases the circulation. Changing the radius changes the local potential.</p>",
   "C": "<p>The winding maintains its steady current while the exterior loop samples the linked flux.</p>",
   "D": "<p>A smooth single-valued gauge transformation cannot erase a nonzero closed circulation around linked flux.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 21,
  "why": "<p>Inside the winding, a circle of radius <span class=\"fl-inline\">r</span> links only the flux <span class=\"fl-inline\">B\\pi r^2</span>. Equate this to the circulation <span class=\"fl-inline\">2\\pi r A_\\phi</span> in the symmetric gauge. Dividing gives <span class=\"fl-inline\">A_\\phi=Br/2</span>, regular on the axis.</p>",
  "other": {
   "B": "<p>A circle of nonzero radius inside a nonzero uniform field links nonzero flux.</p>",
   "C": "<p>Regularity at the axis excludes an additional singular term proportional to <span class=\"fl-inline\">1/r</span>.</p>",
   "D": "<p>The inverse-radius branch applies outside where linked flux is constant. Inside it grows with area.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 21,
  "why": "<p>At the surface <span class=\"fl-inline\">r=a</span> the inside formula gives <span class=\"fl-inline\">Ba/2</span>. The exterior potential gives <span class=\"fl-inline\">B\\pi a^2/(2\\pi a)</span>, the same value. The radial derivative can still change abruptly across the ideal surface current.</p>",
  "other": {
   "A": "<p>The inverse-radius branch applies outside where linked flux is constant. Inside it grows with area.</p>",
   "B": "<p>The matching value is proportional to the interior field and to the solenoid radius.</p>",
   "D": "<p>The two branches join without any loss of charge from the steady winding.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>A point on the cylinder moves at tangential speed <span class=\"fl-inline\">a\\omega</span>. Each second a strip of surface of that width crosses a unit length of an axial cut. Multiplying by the signed surface charge density gives azimuthal current per length <span class=\"fl-inline\">\\sigma a\\omega</span>.</p>",
  "other": {
   "A": "<p>The radius, rotation axis, charge sign and orientation of angular velocity fix the current.</p>",
   "C": "<p>For nonzero charge density and angular velocity the moving surface transports charge past any axial cut.</p>",
   "D": "<p>A surface element changes the direction of its velocity continuously and therefore has centripetal acceleration.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>The rotating charge produces a circulating sheet current just like the effective winding of a long solenoid. Replacing <span class=\"fl-inline\">nI</span> by <span class=\"fl-inline\">\\sigma a\\omega</span> gives the approximate interior axial field <span class=\"fl-inline\">B_z=\\mu_0\\sigma a\\omega</span> for a signed angular velocity and negligible end effects.</p>",
  "other": {
   "A": "<p>The same charges circulate repeatedly around the shell without any charge ending its path.</p>",
   "B": "<p>The field depends on surface charge density, radius and angular velocity through the sheet current.</p>",
   "D": "<p>A surface element changes the direction of its velocity continuously and therefore has centripetal acceleration.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 23,
  "why": "<p>Points on the cylinder have centripetal acceleration and different velocity directions at the same instant. A single inertial frame changes its origin by uniform straight-line motion. It cannot follow all the rotating points at once.</p>",
  "other": {
   "A": "<p>Rotation at finite radius gives a nonzero acceleration <span class=\"fl-inline\">a\\omega^2</span> even for constant angular speed.</p>",
   "B": "<p>Points on opposite sides of the cylinder move in opposite directions even when their speeds match.</p>",
   "D": "<p>A frame change must specify both the point of interest and its instantaneous velocity.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 24,
  "why": "<p>A Lorentz boost can momentarily bring one small surface patch to rest. A point diametrically opposite has the opposite velocity and needs a different boost. A full rotating description must account for this position dependence and acceleration.</p>",
  "other": {
   "B": "<p>Points on opposite sides of the cylinder move in opposite directions even when their speeds match.</p>",
   "C": "<p>A careful treatment of rotating observers preserves the electric charge carried by each surface element.</p>",
   "D": "<p>Local velocity depends on radius, so the required instantaneous frame varies across the cylinder.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 24,
  "why": "<p>Far from a localized loop the leading term in the inverse source distance is a common <span class=\"fl-inline\">1/R</span> for every wire element. Its coefficient is proportional to the sum of the directed length elements. That sum vanishes when the loop closes.</p>",
  "other": {
   "A": "<p>Only the common leading term cancels. The next term can give a nonzero potential and field.</p>",
   "C": "<p>An ordinary localized closed current produces no magnetic monopole field. Its leading dipole term comes from the next order.</p>",
   "D": "<p>The proof uses a complete closed path and a distance large compared with the loop size.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 25,
  "why": "<p>Writing the element as <span class=\"fl-inline\">d\\boldsymbol\\ell'=d\\mathbf r'</span> makes the cancellation explicit. The integral equals the final position minus the initial one, which is zero. The first surviving term for an ordinary loop is the magnetic dipole potential.</p>",
  "other": {
   "B": "<p>A dipole term remains for a typical loop and scales with current times loop area.</p>",
   "C": "<p>An ordinary localized closed current produces no magnetic monopole field. Its leading dipole term comes from the next order.</p>",
   "D": "<p>Circuit closure is consistent with conserving charge and is exactly what removes the leading term.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 25,
  "why": "<p>Oriented area gives both scale and direction. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "B": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"Moment equals current times perimeter.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 26,
  "why": "<p>Oriented area gives both scale and direction. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"Moment equals current times perimeter.\" That conflicts with the governing idea: Oriented area gives both scale and direction. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 27,
  "why": "<p>The leading far source property is magnetic moment. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "B": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"It falls as <i>1/R</i> with a nonzero monopole term.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 27,
  "why": "<p>The leading far source property is magnetic moment. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"It falls as <i>1/R</i> with a nonzero monopole term.\" That conflicts with the governing idea: The leading far source property is magnetic moment. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 28,
  "why": "<p>Curl adds an inverse length to dipole vector potential. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"It is zero on the moment axis.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 28,
  "why": "<p>Curl adds an inverse length to dipole vector potential. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"It is zero on the moment axis.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Curl adds an inverse length to dipole vector potential. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 29,
  "why": "<p>Source-free divergence and curl equations allow the same spatial solutions. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The analogy proves magnetic monopoles make an ordinary loop.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 30,
  "why": "<p>Source-free divergence and curl equations allow the same spatial solutions. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The analogy proves magnetic monopoles make an ordinary loop.\" That conflicts with the governing idea: Source-free divergence and curl equations allow the same spatial solutions. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 30,
  "why": "<p>Use <i>dV=S dℓ</i> and <i>I=jS</i>. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"The direction of the wire element can be discarded.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 31,
  "why": "<p>Use <i>dV=S dℓ</i> and <i>I=jS</i>. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The direction of the wire element can be discarded.\" That conflicts with the governing idea: Use <i>dV=S dℓ</i> and <i>I=jS</i>. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 31,
  "why": "<p>Define displacement from source to observation and keep cross-product order. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "B": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The correct order is always <b><i>R</i></b> <i>̂× d</i> <b><i>ℓ</i></b> <i>'</i>.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 32,
  "why": "<p>Define displacement from source to observation and keep cross-product order. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"The correct order is always <b><i>R</i></b> <i>̂× d</i> <b><i>ℓ</i></b> <i>'</i>.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Define displacement from source to observation and keep cross-product order. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 33,
  "why": "<p>Both follow from the same steady-current Maxwell equations. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "A": "<p>This option says \"Biot-Savart makes vector potential physically meaningless.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "B": "<p>This option says \"No gauge, boundary, orientation, or steady-current assumption is ever needed.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"The result is zero for every current and observation point.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 33,
  "why": "<p>Both follow from the same steady-current Maxwell equations. This option preserves the source-observer direction, gauge-invariant relation, and distance scaling required by the stated geometry. It also survives a curl, flux, or limiting-case check.</p>",
  "other": {
   "B": "<p>This option says \"The conclusion requires electric charge to be destroyed.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "C": "<p>This option says \"Biot-Savart makes vector potential physically meaningless.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>",
   "D": "<p>This option says \"The result must be independent of current, distance, and source geometry.\" That conflicts with the governing idea: Both follow from the same steady-current Maxwell equations. It either changes a gauge convention into a physical law, reverses a cross product, confuses current with flux, applies the wrong power of distance, or ignores circuit closure.</p>"
  }
 },
 "FRQ-01": {
  "page": 34,
  "why": "<p><b>(a)</b> The identity ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0</i> guarantees the observed magnetostatic constraint when <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>. Conversely, an ordinary smooth divergence-free field can be represented locally this way.</p><p><b>(b)</b> Taking the curl gives ∇ <i>×</i> <b><i>A</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>+</i> ∇ <i>×</i> ∇ <i>ψ=</i> <b><i>B</i></b>, since a gradient has zero curl.</p><p><b>(c)</b> A condition such as ∇ <i>·</i> <b><i>A</i></b> <i>=0</i> selects convenient mathematics among equivalent descriptions. Magnetic field, flux, and forces are physical; the chosen divergence is not an added empirical law.</p><p><b>(d)</b> One must also specify behavior on boundaries or at infinity, regularity, and in multiply connected regions the allowed single-valuedness and circulation class.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The identity ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0</i> guarantees the observed magnetostatic constraint when <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>. Conversely, an ordinary smooth divergence-free field can be represented locally this way.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Taking the curl gives ∇ <i>×</i> <b><i>A</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>+</i> ∇ <i>×</i> ∇ <i>ψ=</i> <b><i>B</i></b>, since a gradient has zero curl.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: A condition such as ∇ <i>·</i> <b><i>A</i></b> <i>=0</i> selects convenient mathematics among equivalent descriptions. Magnetic field, flux, and forces are physical; the chosen divergence is not an added empirical law.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: One must also specify behavior on boundaries or at infinity, regularity, and in multiply connected regions the allowed single-valuedness and circulation class.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> For <b><i>A</i></b><i><sub>1</sub></i>, only <i>A<sub>y</sub>=xB<sub>0</sub></i> is nonzero. Thus <i>B<sub>z</sub>=∂ A<sub>y</sub>/∂ x-∂ A<sub>x</sub>/∂ y=B<sub>0</sub></i>, while the other curl components vanish.</p><p><b>(b)</b> For <b><i>A</i></b><i><sub>2</sub></i>, <i>B<sub>z</sub>=-∂(-yB<sub>0</sub>)/∂ y=B<sub>0</sub></i>. Their difference is <i>B<sub>0</sub>(y</i> <b><i>x</i></b> <i>̂+x</i> <b><i>y</i></b> <i>̂)=</i> ∇ <i>(B<sub>0</sub>xy)</i>, a pure gradient.</p><p><b>(c)</b> A symmetric choice is <b><i>A</i></b><i><sub>s</sub>=½</i> <b><i>B</i></b><i><sub>0</sub>×</i> <b><i>r</i></b> <i>=½B<sub>0</sub>r</i> <b><i>φ</i></b> <i>̂</i>, so its magnitude is <i>B<sub>0</sub>r/2</i>.</p><p><b>(d)</b> All three curls equal the same uniform field. Component shapes and magnitudes are gauge dependent; a field or loop-flux test gives the same result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For <b><i>A</i></b><i><sub>1</sub></i>, only <i>A<sub>y</sub>=xB<sub>0</sub></i> is nonzero. Thus <i>B<sub>z</sub>=∂ A<sub>y</sub>/∂ x-∂ A<sub>x</sub>/∂ y=B<sub>0</sub></i>, while the other curl components vanish.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For <b><i>A</i></b><i><sub>2</sub></i>, <i>B<sub>z</sub>=-∂(-yB<sub>0</sub>)/∂ y=B<sub>0</sub></i>. Their difference is <i>B<sub>0</sub>(y</i> <b><i>x</i></b> <i>̂+x</i> <b><i>y</i></b> <i>̂)=</i> ∇ <i>(B<sub>0</sub>xy)</i>, a pure gradient.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: A symmetric choice is <b><i>A</i></b><i><sub>s</sub>=½</i> <b><i>B</i></b><i><sub>0</sub>×</i> <b><i>r</i></b> <i>=½B<sub>0</sub>r</i> <b><i>φ</i></b> <i>̂</i>, so its magnitude is <i>B<sub>0</sub>r/2</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: All three curls equal the same uniform field. Component shapes and magnitudes are gauge dependent; a field or loop-flux test gives the same result.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the</p><p>same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> Stokes' theorem gives <i>∮ <sub>Γ</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=∫<sub>S</sub>(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)· d</i> <b><i>a</i></b> <i>=∫<sub>S</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>a</i></b> <i>=Φ<sub>B</sub></i>.</p><p><b>(b)</b> Rotational symmetry makes <i>A<sub>φ</sub></i> constant on the circle, so <i>2π rA<sub>φ</sub>=Bπ r<sup>2</sup></i> and <i>A<sub>φ</sub>=Br/2</i>.</p><p><b>(c)</b> The added circulation is <i>∮</i> ∇ <i>ψ· d</i> <b><i>ℓ</i></b> <i>=0</i> for a smooth single-valued scalar, so the loop integral remains the same.</p><p><b>(d)</b> Vector-potential circulation equals magnetic flux. Magnetic-field circulation <i>∮</i> <b><i>B</i></b> <i>· d</i> <b><i>ℓ</i></b> equals <i>μ<sub>0</sub></i> times linked steady current. They use Stokes' theorem on different curls.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Stokes' theorem gives <i>∮ <sub>Γ</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=∫<sub>S</sub>(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)· d</i> <b><i>a</i></b> <i>=∫<sub>S</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>a</i></b> <i>=Φ<sub>B</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Rotational symmetry makes <i>A<sub>φ</sub></i> constant on the circle, so <i>2π rA<sub>φ</sub>=Bπ r<sup>2</sup></i> and <i>A<sub>φ</sub>=Br/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The added circulation is <i>∮</i> ∇ <i>ψ· d</i> <b><i>ℓ</i></b> <i>=0</i> for a smooth single-valued scalar, so the loop integral remains the same.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Vector-potential circulation equals magnetic flux. Magnetic-field circulation <i>∮</i> <b><i>B</i></b> <i>· d</i> <b><i>ℓ</i></b> equals <i>μ<sub>0</sub></i> times linked steady current. They use Stokes' theorem on different curls.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the</p><p>current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> From ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> and <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>, obtain ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=μ<sub>0</sub></i> <b><i>j</i></b>.</p><p><b>(b)</b> Use ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>. The gradient-divergence term cannot be discarded until a gauge is declared.</p><p><b>(c)</b> With ∇ <i>·</i> <b><i>A</i></b> <i>=0</i>, the result is ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>. Each fixed Cartesian component satisfies ∇ <i><sup>2</sup>A<sub>i</sub>=-μ<sub>0</sub>j<sub>i</sub></i>.</p><p><b>(d)</b> The equation matches ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i> after identifying a fictitious source <i>j<sub>i</sub>/c<sup>2</sup></i>. The shortcut applies directly to fixed components, not blindly to position-dependent radial bases.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: From ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b> and <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>, obtain ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=μ<sub>0</sub></i> <b><i>j</i></b>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Use ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>. The gradient-divergence term cannot be discarded until a gauge is declared.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: With ∇ <i>·</i> <b><i>A</i></b> <i>=0</i>, the result is ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>. Each fixed Cartesian component satisfies ∇ <i><sup>2</sup>A<sub>i</sub>=-μ<sub>0</sub>j<sub>i</sub></i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The equation matches ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i> after identifying a fictitious source <i>j<sub>i</sub>/c<sup>2</sup></i>. The shortcut applies directly to fixed components, not blindly to position-dependent radial bases.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-05": {
  "page": 38,
  "why": "<p><b>(a)</b> The solution is <b><i>A</i></b> <i>(</i> <b><i>r</i></b> <i>)=(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|<sup>−1</sup> dV'</i>, with suitable boundary behavior.</p><p><b>(b)</b> The source point <b><i>r</i></b> <i>'</i> is integrated over; the observation point <b><i>r</i></b> is held fixed. The displacement <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i> points from source to observation.</p><p><b>(c)</b> <i>μ<sub>0</sub></i> times <i>j dV/R</i> has units <i>T m</i>. Doubling prescribed <b><i>j</i></b> doubles <b><i>A</i></b> and its curl.</p><p><b>(d)</b> Differentiating the integral's divergence, converting observation gradients to source gradients, and integrating by parts leaves a term proportional to ∇ <i>'·</i> <b><i>j</i></b> plus a boundary term. Both vanish for localized steady closed current.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The solution is <b><i>A</i></b> <i>(</i> <b><i>r</i></b> <i>)=(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|<sup>−1</sup></i></li></ul><p><i>dV'</i>, with suitable boundary behavior.</p><ul><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The source point <b><i>r</i></b> <i>'</i> is integrated over; the observation point <b><i>r</i></b> is held fixed. The displacement <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i> points from source to observation.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: <i>μ<sub>0</sub></i> times <i>j dV/R</i> has units <i>T m</i>. Doubling prescribed <b><i>j</i></b> doubles <b><i>A</i></b> and its curl.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Differentiating the integral's divergence, converting observation gradients to source gradients, and integrating by parts leaves a term proportional to ∇ <i>'·</i> <b><i>j</i></b> plus a boundary term. Both vanish for localized steady closed current.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-06": {
  "page": 39,
  "why": "<p><b>(a)</b> With <i>j<sub>x</sub>=j<sub>y</sub>=0</i> and compatible symmetry/boundaries, take <i>A<sub>x</sub>=A<sub>y</sub>=0</i> and solve only ∇ <i><sup>2</sup>A<sub>z</sub>=-μ<sub>0</sub>j<sub>z</sub></i>.</p><p><b>(b)</b> Use an electrostatic scalar problem with effective density <i>j<sub>z</sub>/c<sup>2</sup></i>, because <i>μ<sub>0</sub>=1/(ε<sub>0</sub>c<sup>2</sup>)</i>. Multiply the known scalar-potential pattern by the corresponding constant.</p><p><b>(c)</b> A radial basis vector changes direction with position, so differentiating its components generates basis-derivative terms. It is not one fixed scalar component.</p><p><b>(d)</b> Check ∇ <i>·</i> <b><i>A</i></b> <i>=0</i> and compute ∇ <i>×</i> <b><i>A</i></b>. Then verify Ampere circulation or current reversal and the appropriate boundary behavior.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: With <i>j<sub>x</sub>=j<sub>y</sub>=0</i> and compatible symmetry/boundaries, take <i>A<sub>x</sub>=A<sub>y</sub>=0</i> and solve only ∇ <i><sup>2</sup>A<sub>z</sub>=-μ<sub>0</sub>j<sub>z</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Use an electrostatic scalar problem with effective density <i>j<sub>z</sub>/c<sup>2</sup></i>, because <i>μ<sub>0</sub>=1/(ε<sub>0</sub>c<sup>2</sup>)</i>. Multiply the known scalar-potential pattern by the corresponding constant.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: A radial basis vector changes direction with position, so differentiating its components generates basis-derivative terms. It is not one fixed scalar component.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Check ∇ <i>·</i> <b><i>A</i></b> <i>=0</i> and compute ∇ <i>×</i> <b><i>A</i></b>. Then verify Ampere circulation or current reversal and the appropriate boundary behavior.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-07": {
  "page": 40,
  "why": "<p><b>(a)</b> Uniform current density is <i>j<sub>z</sub>=I/(π a<sup>2</sup>)</i> inside and zero outside; integrating over the cross-section gives <i>I</i>.</p><p><b>(b)</b> Outside, <i>A<sub>z</sub>(r)=-(μ<sub>0</sub>I/2π)ln(r/r<sub>0</sub>)</i>. A change in <i>r<sub>0</sub></i> adds a constant and leaves the magnetic field unchanged.</p><p><b>(c)</b> The cylindrical curl gives <i>B<sub>φ</sub>=-dA<sub>z</sub>/dr=μ<sub>0</sub>I/(2π r)</i>. Its azimuthal direction follows the declared current orientation.</p><p><b>(d)</b> An infinite line has no useful zero at infinity, which is why the logarithmic reference is arbitrary. For <i>r&lt;a</i>, the exterior formula fails; uniform enclosed current gives a field linear in <i>r</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Uniform current density is <i>j<sub>z</sub>=I/(π a<sup>2</sup>)</i> inside and zero outside; integrating over the cross-section gives <i>I</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Outside, <i>A<sub>z</sub>(r)=-(μ<sub>0</sub>I/2π)ln(r/r<sub>0</sub>)</i>. A change in <i>r<sub>0</sub></i> adds a constant and leaves the magnetic field unchanged.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The cylindrical curl gives <i>B<sub>φ</sub>=-dA<sub>z</sub>/dr=μ<sub>0</sub>I/(2π r)</i>. Its azimuthal direction follows the declared current orientation.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: An infinite line has no useful zero at infinity, which is why the logarithmic reference is arbitrary. For <i>r&lt;a</i>, the exterior formula fails; uniform enclosed current gives a field linear in <i>r</i>.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-08": {
  "page": 40,
  "why": "<p><b>(a)</b> The tightly wound source is <b><i>K</i></b><i><sub>s</sub>=nI</i> <b><i>φ</i></b> <i>̂</i>, with ideal interior field <i>B=μ<sub>0</sub>nI</i> and negligible exterior field.</p><p><b>(b)</b> An interior circle encloses flux <i>Bπ r<sup>2</sup></i>, so <i>2π rA<sub>φ</sub>=Bπ r<sup>2</sup></i> and <i>A<sub>φ</sub>=Br/2</i>.</p><p><b>(c)</b> An exterior circle encloses fixed flux <i>Bπ a<sup>2</sup></i>, giving <i>A<sub>φ</sub>=Ba<sup>2</sup>/(2r)</i>. Both branches equal <i>Ba/2</i> at <i>r=a</i>.</p><p><b>(d)</b> The exterior <i>1/r</i> circulation has zero local curl for <i>r&gt;a</i> but its loop integral equals the excluded interior flux. Local field and global circulation answer different questions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The tightly wound source is <b><i>K</i></b><i><sub>s</sub>=nI</i> <b><i>φ</i></b> <i>̂</i>, with ideal interior field <i>B=μ<sub>0</sub>nI</i> and negligible exterior field.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: An interior circle encloses flux <i>Bπ r<sup>2</sup></i>, so <i>2π rA<sub>φ</sub>=Bπ r<sup>2</sup></i> and <i>A<sub>φ</sub>=Br/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: An exterior circle encloses fixed flux <i>Bπ a<sup>2</sup></i>, giving <i>A<sub>φ</sub>=Ba<sup>2</sup>/(2r)</i>. Both branches equal <i>Ba/2</i> at <i>r=a</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The exterior <i>1/r</i> circulation has zero local curl for <i>r&gt;a</i> but its loop integral equals the excluded interior flux. Local field and global circulation answer different questions.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-09": {
  "page": 41,
  "why": "<p><b>(a)</b> Using <i>A<sub>φ</sub>=Φ<sub>B</sub>/(2π r)</i>, the circulation is <i>2π rA<sub>φ</sub>=Φ<sub>B</sub></i>.</p><p><b>(b)</b> No additional magnetic field is enclosed as the exterior circle expands, so the linked interior flux and circulation remain fixed.</p><p><b>(c)</b> No. Such a gauge would make every exterior loop integral zero, contradicting nonzero <i>Φ<sub>B</sub></i>. A singular or multivalued transformation would change the allowed global description rather than simply erase the circulation.</p><p><b>(d)</b> A finite solenoid has fringe and return fields outside, so the exterior curl is not exactly zero and the ideal cylindrical formulas become approximations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Using <i>A<sub>φ</sub>=Φ<sub>B</sub>/(2π r)</i>, the circulation is <i>2π rA<sub>φ</sub>=Φ<sub>B</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: No additional magnetic field is enclosed as the exterior circle expands, so the linked interior flux and circulation remain fixed.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: No. Such a gauge would make every exterior loop integral zero, contradicting nonzero <i>Φ<sub>B</sub></i>. A singular or multivalued transformation would change the allowed global description rather than simply erase the circulation.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: A finite solenoid has fringe and return fields outside, so the exterior curl is not exactly zero and the ideal cylindrical formulas become approximations.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-10": {
  "page": 42,
  "why": "<p><b>(a)</b> The surface speed is <i>v=aω</i>, so <i>K<sub>s</sub>=σ aω</i> and the solenoid analogy gives <i>B=μ<sub>0</sub>σ aω</i>, with sign set by charge and rotation directions.</p><p><b>(b)</b> At radius <i>r</i>, <b><i>v</i></b> <i>=</i> <b><i>ω</i></b> <i>×</i> <b><i>r</i></b>. Compute <b><i>v</i></b> <i>×</i> <b><i>B</i></b>; for the declared positive <i>σ</i> and aligned <b><i>ω</i></b> <i>,</i> <b><i>B</i></b>, the force direction is radial according to the cross product.</p><p><b>(c)</b> Mobile charges move until an electrostatic field develops with <b><i>E</i></b> <i>=-</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. The resulting potential and end charge can indicate rotation in principle.</p><p><b>(d)</b> A rigidly rotating frame is accelerated and noninertial; there is no single Lorentz boost comoving with all points. Inertial Maxwell equations cannot be applied unchanged as though the entire apparatus were at rest in one inertial frame.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The surface speed is <i>v=aω</i>, so <i>K<sub>s</sub>=σ aω</i> and the solenoid analogy gives <i>B=μ<sub>0</sub>σ aω</i>, with sign set by charge and rotation directions.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: At radius <i>r</i>, <b><i>v</i></b> <i>=</i> <b><i>ω</i></b> <i>×</i> <b><i>r</i></b>. Compute <b><i>v</i></b> <i>×</i> <b><i>B</i></b>; for the declared positive <i>σ</i> and aligned <b><i>ω</i></b> <i>,</i> <b><i>B</i></b>, the force direction is radial according to the cross product.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Mobile charges move until an electrostatic field develops with <b><i>E</i></b> <i>=-</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. The resulting potential and end charge can indicate rotation in principle.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: A rigidly rotating frame is accelerated and noninertial; there is no single Lorentz boost comoving with all points. Inertial Maxwell equations cannot be applied unchanged as though the entire apparatus were at rest in one inertial frame.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-11": {
  "page": 43,
  "why": "<p><b>(a)</b> Use <b><i>A</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'/|</i> <b><i>R</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i>, with the loop centered near the origin and <i>|</i> <b><i>r</i></b> <i>'|&lt;&lt; R</i>.</p><p><b>(b)</b> Replacing the denominator by <i>R</i> makes the leading term proportional to <i>∮ d</i> <b><i>ℓ</i></b> <i>'=0</i>, because the path closes. There is no current-loop monopole term.</p><p><b>(c)</b> The first correction to the kernel combines with the directed line element to give the oriented area, summarized by <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>.</p><p><b>(d)</b> Far vector potential scales as <i>1/R<sup>2</sup></i>, and its curl scales as <i>1/R<sup>3</sup></i>. The observation distance must greatly exceed every loop dimension.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Use <b><i>A</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'/|</i> <b><i>R</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i>, with the loop centered near the origin and <i>|</i> <b><i>r</i></b> <i>'|&lt;&lt; R</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Replacing the denominator by <i>R</i> makes the leading term proportional to <i>∮ d</i> <b><i>ℓ</i></b> <i>'=0</i>, because the path closes. There is no current-loop monopole term.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The first correction to the kernel combines with the directed line element to give the oriented area, summarized by <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Far vector potential scales as <i>1/R<sup>2</sup></i>, and its curl scales as <i>1/R<sup>3</sup></i>. The observation distance must greatly exceed every loop dimension.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-12": {
  "page": 44,
  "why": "<p><b>(a)</b> The moment is <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>, where <b><i>S</i></b> is the oriented area vector chosen consistently with current circulation.</p><p><b>(b)</b> For rectangle sides <i>a,b</i>, <i>μ=Iab</i>. For a circular loop of radius <i>a</i>, <i>μ=Iπ a<sup>2</sup></i>. Units are <i>A m<sup>2</sup></i>.</p><p><b>(c)</b> Reversing current reverses the vector. Doubling area at fixed current doubles the magnitude; doubling every linear dimension multiplies it by four.</p><p><b>(d)</b> Far-field expansion weights the area enclosed by the closed circuit. Perimeter has the wrong units and does not capture cancellation between opposite current segments.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The moment is <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>, where <b><i>S</i></b> is the oriented area vector chosen consistently with current circulation.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For rectangle sides <i>a,b</i>, <i>μ=Iab</i>. For a circular loop of radius <i>a</i>, <i>μ=Iπ a<sup>2</sup></i>. Units are <i>A m<sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Reversing current reverses the vector. Doubling area at fixed current doubles the magnitude; doubling every linear dimension multiplies it by four.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Far-field expansion weights the area enclosed by the closed circuit. Perimeter has the wrong units and does not capture cancellation between opposite current segments.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-13": {
  "page": 45,
  "why": "<p><b>(a)</b> The far expression is <b><i>A</i></b> <i>=(μ<sub>0</sub>/4π)(</i> <b><i>μ</i></b> <i>×</i> <b><i>R</i></b> <i>/R<sup>3</sup>)</i>.</p><p><b>(b)</b> It is azimuthal around the moment axis, with magnitude <i>A=μ<sub>0</sub>μsinθ/(4π R<sup>2</sup>)</i>.</p><p><b>(c)</b> On the axis <i>sinθ=0</i>, so this gauge has <b><i>A</i></b> <i>=0</i> at the point. The curl uses nearby spatial variation, yielding a nonzero axial <b><i>B</i></b>.</p><p><b>(d)</b> Potential falls as <i>1/R<sup>2</sup></i>; curling adds a derivative, so field falls as <i>1/R<sup>3</sup></i>. Both reverse when the loop current reverses.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The far expression is <b><i>A</i></b> <i>=(μ<sub>0</sub>/4π)(</i> <b><i>μ</i></b> <i>×</i> <b><i>R</i></b> <i>/R<sup>3</sup>)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: It is azimuthal around the moment axis, with magnitude <i>A=μ<sub>0</sub>μsinθ/(4π R<sup>2</sup>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: On the axis <i>sinθ=0</i>, so this gauge has <b><i>A</i></b> <i>=0</i> at the point. The curl uses nearby spatial variation, yielding a nonzero axial <b><i>B</i></b>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Potential falls as <i>1/R<sup>2</sup></i>; curling adds a derivative, so field falls as <i>1/R<sup>3</sup></i>. Both reverse when the loop current reverses.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-14": {
  "page": 46,
  "why": "<p><b>(a)</b> For <i>R≠0</i>, <b><i>B</i></b> <i>=(μ<sub>0</sub>/4π R<sup>3</sup>)[3(</i> <b><i>μ</i></b> <i>·</i> <b><i>R</i></b> <i>̂)</i> <b><i>R</i></b> <i>̂-</i> <b><i>μ</i></b> <i>]</i>.</p><p><b>(b)</b> On the positive axis, the bracket is <i>2</i> <b><i>μ</i></b>, so <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>μ</i></b> <i>/(2π R<sup>3</sup>)</i>.</p><p><b>(c)</b> On the equatorial plane the dot product vanishes, so <b><i>B</i></b> <i>=-μ<sub>0</sub></i> <b><i>μ</i></b> <i>/(4π R<sup>3</sup>)</i>. The axial magnitude is twice the equatorial magnitude at equal radius.</p><p><b>(d)</b> The observation point must be far from the finite loop, and the formula excludes the source point. Higher multipoles matter near the loop, and distributed materials require their moment distribution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For <i>R≠0</i>, <b><i>B</i></b> <i>=(μ<sub>0</sub>/4π R<sup>3</sup>)[3(</i> <b><i>μ</i></b> <i>·</i> <b><i>R</i></b> <i>̂)</i> <b><i>R</i></b> <i>̂-</i> <b><i>μ</i></b> <i>]</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: On the positive axis, the bracket is <i>2</i> <b><i>μ</i></b>, so <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>μ</i></b> <i>/(2π R<sup>3</sup>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: On the equatorial plane the dot product vanishes, so <b><i>B</i></b> <i>=-μ<sub>0</sub></i> <b><i>μ</i></b> <i>/(4π R<sup>3</sup>)</i>. The axial magnitude is twice the equatorial magnitude at equal radius.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The observation point must be far from the finite loop, and the formula excludes the source point. Higher multipoles matter near the loop, and distributed materials require their moment distribution.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-15": {
  "page": 47,
  "why": "<p><b>(a)</b> Away from all sources, both dipole fields solve zero-divergence and zero-curl equations with the same rotational symmetry and leading multipole order, so the spatial solutions have the same form.</p><p><b>(b)</b> The electric dipole is separated positive and negative electric charge. The magnetic dipole here is circulating current summarized by magnetic moment.</p><p><b>(c)</b> Pole language may label the two ends of a field pattern, but it does not introduce isolated magnetic charges into Maxwell's equation ∇ <i>·</i> <b><i>B</i></b> <i>=0</i>.</p><p><b>(d)</b> Measure the field at distances comparable to loop size or sample angular deviations. Finite-loop corrections and higher multipoles then differ from a point-dipole model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Away from all sources, both dipole fields solve zero-divergence and zero-curl equations with the same rotational symmetry and leading multipole order, so the spatial solutions have the same form.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The electric dipole is separated positive and negative electric charge. The magnetic dipole here is circulating current summarized by magnetic moment.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Pole language may label the two ends of a field pattern, but it does not introduce isolated magnetic charges into Maxwell's equation ∇ <i>·</i> <b><i>B</i></b> <i>=0</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Measure the field at distances comparable to loop size or sample angular deviations. Finite-loop corrections and higher multipoles then differ from a point-dipole model.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the</p><p>current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-16": {
  "page": 48,
  "why": "<p><b>(a)</b> With cross-section <i>S</i>, <i>dV=S dℓ</i>, and tangent uniform <b><i>j</i></b>, the vector product is <b><i>j</i></b> <i>dV=jS d</i> <b><i>ℓ</i></b> <i>=I d</i> <b><i>ℓ</i></b>.</p><p><b>(b)</b> Thus <b><i>A</i></b> <i>(</i> <b><i>r</i></b> <i>)=(μ<sub>0</sub>I/4π)∮ <sub>C</sub> d</i> <b><i>ℓ</i></b> <i>'/R</i> for one complete fine-wire circuit.</p><p><b>(c)</b> Split the geometry into branches and sum each line integral with its signed branch current. Junction currents must satisfy steady continuity.</p><p><b>(d)</b> At distances comparable with wire radius, the line model cannot resolve cross-sectional current distribution and can produce apparent singular self-fields. Restore finite geometry.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: With cross-section <i>S</i>, <i>dV=S dℓ</i>, and tangent uniform <b><i>j</i></b>, the vector product is <b><i>j</i></b> <i>dV=jS d</i> <b><i>ℓ</i></b> <i>=I d</i> <b><i>ℓ</i></b>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Thus <b><i>A</i></b> <i>(</i> <b><i>r</i></b> <i>)=(μ<sub>0</sub>I/4π)∮ <sub>C</sub> d</i> <b><i>ℓ</i></b> <i>'/R</i> for one complete fine-wire circuit.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Split the geometry into branches and sum each line integral with its signed branch current. Junction currents must satisfy steady continuity.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: At distances comparable with wire radius, the line model cannot resolve cross-sectional current distribution and can produce apparent singular self-fields. Restore finite geometry.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-17": {
  "page": 49,
  "why": "<p><b>(a)</b> Start with <b><i>B</i></b> <i>=</i> ∇ <i>×[(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')/R dV']</i> and move the observation curl inside under standard smoothness conditions.</p><p><b>(b)</b> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')</i> depends on the integration variable, not observation coordinate <b><i>r</i></b>, so the observation derivative acts only on <i>1/R</i>.</p><p><b>(c)</b> Using ∇ <i>(1/R)=-</i> <b><i>R</i></b> <i>̂/R<sup>2</sup></i> and the product-curl identity yields <b><i>B</i></b> <i>=(μ<sub>0</sub>/4π)∫[</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')×</i> <b><i>R</i></b> <i>̂/R<sup>2</sup>] dV'</i>.</p><p><b>(d)</b> For a fine wire, <b><i>B</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'×</i> <b><i>R</i></b> <i>̂/R<sup>2</sup></i>. Reversing the cross-product order reverses the field.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Start with <b><i>B</i></b> <i>=</i> ∇ <i>×[(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')/R dV']</i> and move the observation curl inside under standard smoothness conditions.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')</i> depends on the integration variable, not observation coordinate <b><i>r</i></b>, so the observation derivative acts only on <i>1/R</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Using ∇ <i>(1/R)=-</i> <b><i>R</i></b> <i>̂/R<sup>2</sup></i> and the product-curl identity yields <b><i>B</i></b> <i>=(μ<sub>0</sub>/4π)∫[</i> <b><i>j</i></b> <i>(</i> <b><i>r</i></b> <i>')×</i> <b><i>R</i></b> <i>̂/R<sup>2</sup>] dV'</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For a fine wire, <b><i>B</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'×</i> <b><i>R</i></b> <i>̂/R<sup>2</sup></i>. Reversing the cross-product order reverses the field.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-18": {
  "page": 50,
  "why": "<p><b>(a)</b> Choose the wire along <i>z</i>, observation point at perpendicular distance <i>s</i>, and source coordinate <i>z'</i>. Then <i>R=√(s<sup>2</sup>+z'<sup>2</sup>)</i> and <i>dℓ'sinθ=s dz'/R</i>.</p><p><b>(b)</b> All element cross products point in the same azimuthal direction about the wire, so only magnitudes need integration after the sign is fixed.</p><p><b>(c)</b> The result is <i>B=μ<sub>0</sub>I(sinα<sub>1</sub>+sinα<sub>2</sub>)/(4π s)</i>, where the endpoint angles are measured from the perpendicular with a consistent geometry.</p><p><b>(d)</b> For endpoints extending to both infinities, each sine tends to one and <i>B=μ<sub>0</sub>I/(2π s)</i>. A physical steady source still includes a return path whose field may be neglected only under a stated local approximation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Choose the wire along <i>z</i>, observation point at perpendicular distance <i>s</i>, and source coordinate <i>z'</i>. Then <i>R=√(s<sup>2</sup>+z'<sup>2</sup>)</i> and <i>dℓ'sinθ=s dz'/R</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: All element cross products point in the same azimuthal direction about the wire, so only magnitudes need integration after the sign is fixed.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: The result is <i>B=μ<sub>0</sub>I(sinα<sub>1</sub>+sinα<sub>2</sub>)/(4π s)</i>, where the endpoint angles are measured from the perpendicular with a consistent geometry.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For endpoints extending to both infinities, each sine tends to one and <i>B=μ<sub>0</sub>I/(2π s)</i>. A physical steady source still includes a return path whose field may be neglected only under a stated local approximation.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-19": {
  "page": 51,
  "why": "<p><b>(a)</b> At the center, <i>R=a</i>, every element is perpendicular to <b><i>R</i></b> <i>̂</i>, and contributions share one axial direction. Thus <i>B=(μ<sub>0</sub>I/4π a<sup>2</sup>)(2π a)=μ<sub>0</sub>I/(2a)</i>.</p><p><b>(b)</b> At an axial point, rotationally related elements have transverse components that cancel pairwise, while axial components add.</p><p><b>(c)</b> Direct integration gives <i>B<sub>z</sub>=μ<sub>0</sub>Ia<sup>2</sup>/[2(a<sup>2</sup>+z<sup>2</sup>)<sup>3/2</sup>]</i>. Setting <i>z=0</i> returns <i>μ<sub>0</sub>I/(2a)</i>.</p><p><b>(d)</b> For <i>z&gt;&gt; a</i>, <i>B<sub>z</sub>≈μ<sub>0</sub>I a<sup>2</sup>/(2z<sup>3</sup>)=μ<sub>0</sub>μ/(2π z<sup>3</sup>)</i> because <i>μ=Iπ a<sup>2</sup></i>, matching the dipole-axis result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: At the center, <i>R=a</i>, every element is perpendicular to <b><i>R</i></b> <i>̂</i>, and contributions share one axial direction. Thus <i>B=(μ<sub>0</sub>I/4π a<sup>2</sup>)(2π a)=μ<sub>0</sub>I/(2a)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: At an axial point, rotationally related elements have transverse components that cancel pairwise, while axial components add.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Direct integration gives <i>B<sub>z</sub>=μ<sub>0</sub>Ia<sup>2</sup>/[2(a<sup>2</sup>+z<sup>2</sup>)<sup>3/2</sup>]</i>. Setting <i>z=0</i> returns <i>μ<sub>0</sub>I/(2a)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: For <i>z&gt;&gt; a</i>, <i>B<sub>z</sub>≈μ<sub>0</sub>I a<sup>2</sup>/(2z<sup>3</sup>)=μ<sub>0</sub>μ/(2π z<sup>3</sup>)</i> because <i>μ=Iπ a<sup>2</sup></i>, matching the dipole-axis result.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 },
 "FRQ-20": {
  "page": 52,
  "why": "<p><b>(a)</b> Use a simple chosen gauge for uniform field; logarithmic vector potential or Ampere symmetry for the long wire; flux-circulation for the solenoid exterior; magnetic-dipole expansion for a distant small loop; and Biot-Savart for the circular-loop center.</p><p><b>(b)</b> Comparing raw <b><i>A</i></b> values across gauges as if observable is invalid. Defining <b><i>R</i></b> from observation to source while retaining the source-to-observation cross-product formula reverses <b><i>B</i></b>.</p><p><b>(c)</b> Setting exterior solenoid potential globally to zero ignores nonzero circulation around excluded flux. Applying dipole formulas at distances comparable to loop size ignores higher multipoles.</p><p><b>(d)</b> Declare steady current and return path; define <b><i>r</i></b> <i>,</i> <b><i>r</i></b> <i>'</i>, and <b><i>R</i></b>; state the gauge; use symmetry before integration; preserve cross-product order; check <i>T m</i> versus <i>T</i>; reverse current; test near/far limits; and verify with curl, flux-circulation, Ampere, or a second method.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Use a simple chosen gauge for uniform field; logarithmic vector potential or Ampere symmetry for the long wire; flux-circulation for the solenoid exterior; magnetic-dipole expansion for a distant small loop; and Biot-Savart for the circular-loop center.</li><li><b>Part (b), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Comparing raw <b><i>A</i></b> values across gauges as if observable is invalid. Defining <b><i>R</i></b> from observation to source while retaining the source-to-observation cross-product formula reverses <b><i>B</i></b>.</li><li><b>Part (c), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Setting exterior solenoid potential globally to zero ignores nonzero circulation around excluded flux. Applying dipole formulas at distances comparable to loop size ignores higher multipoles.</li><li><b>Part (d), 3 points:</b> 1 point for the correct representation and declared gauge or geometry, 1 point for valid development, and 1 point for a checked conclusion. Expected content: Declare steady current and return path; define <b><i>r</i></b> <i>,</i> <b><i>r</i></b> <i>'</i>, and <b><i>R</i></b>; state the gauge; use symmetry before integration; preserve cross-product order; check <i>T m</i> versus <i>T</i>; reverse current; test near/far limits; and verify with curl, flux-circulation, Ampere, or a second method.</li></ul><p><b>Acceptable alternatives.</b> A gauge-related vector potential, opposite but consistently paired loop orientation, Cartesian or cylindrical curl calculation, electrostatic analogy, or direct Biot-Savart derivation receives full credit when it produces the same gauge-invariant magnetic field or flux. Exact expressions may be left in <i>μ<sub>0</sub></i>, and a clearly defined opposite displacement convention is acceptable if the cross-product sign is changed consistently.</p><p><b>Common errors.</b> Typical errors are treating a gauge as an observable, dropping the gradient-of-divergence term before selecting a gauge, differentiating with respect to the source instead of observation coordinate, reversing the current-displacement cross product, using an inverse-square wire field, confusing vector-potential circulation with Ampere circulation, forcing exterior solenoid potential to zero despite linked flux, using perimeter for magnetic moment, applying dipole formulas near a loop, or modeling an isolated current element without a return path.</p>"
 }
});
