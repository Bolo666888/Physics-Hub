Feynman.add('2-14', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 4,
  "why": "<p>Magnetic flux density is the curl of the vector potential. Locally, each component of <span class=\"fl-inline\">\\mathbf B</span> measures the circulation of <span class=\"fl-inline\">\\mathbf A</span> per unit area in a plane with that normal. A spatially varying potential can therefore generate a magnetic field.</p>",
  "other": {
   "A": "<p>Divergence gives a scalar. A component of the magnetic field instead measures circulation in the plane perpendicular to that component.</p>",
   "B": "<p>In a common magnetostatic gauge the negative vector Laplacian is proportional to current density. It involves one derivative too many for the field.</p>",
   "D": "<p>The time derivative contributes to the electric field. A time-independent vector potential can already have a nonzero magnetic field.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 4,
  "why": "<p>Form the magnetic field by taking the curl of the potential. Now take the divergence.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf B=\\nabla\\cdot(\\nabla\\times\\mathbf A).</span><p>For example, <span class=\"fl-inline\">+\\partial_x\\partial_y A_z</span> cancels <span class=\"fl-inline\">-\\partial_y\\partial_x A_z</span> because the mixed derivatives commute. The other two pairs cancel in the same way. The result is zero for every such potential.</p>",
  "other": {
   "A": "<p>This is a possible gauge choice. Taking a curl leaves freedom to change the divergence of the potential.</p>",
   "B": "<p>A double curl can be nonzero. For example, a steady current density can give magnetic circulation.</p>",
   "C": "<p>Even in the Coulomb gauge the magnetostatic Laplacian need not vanish inside a current distribution.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>Replace <span class=\"fl-inline\">\\mathbf A</span> by <span class=\"fl-inline\">\\mathbf A+\\nabla\\psi</span>. The additional curl vanishes because the second mixed derivatives of smooth <span class=\"fl-inline\">\\psi</span> commute. The magnetic field and the magnetic force on a test charge at given velocity stay the same.</p>",
  "other": {
   "A": "<p>The curl is linear. Doubling the potential doubles a nonzero magnetic field.</p>",
   "B": "<p>Rotating a gradient generally gives it a curl. For <span class=\"fl-inline\">\\psi</span> proportional to <span class=\"fl-inline\">x^2</span>, the added vector points along <span class=\"fl-inline\">y</span> and varies with <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>Keeping only one component of a gradient can destroy the mixed-derivative cancellation. For <span class=\"fl-inline\">\\psi</span> proportional to <span class=\"fl-inline\">xz</span>, the added <span class=\"fl-inline\">z</span> component varies with <span class=\"fl-inline\">x</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>The change on any path is the integral of the added gradient. The fundamental theorem for line integrals gives</p><span class=\"fl-display\">\\int_P^Q(\\mathbf A'-\\mathbf A)\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\psi(Q)-\\psi(P)=3\\,\\mu\\mathrm{Wb}.</span><p>For a closed path the endpoint difference vanishes. Individual open segments can change while their sum around the loop stays fixed.</p>",
  "other": {
   "A": "<p>Gauge invariance of the magnetic field does not force an open-path integral to stay fixed. Its change is the endpoint difference.</p>",
   "B": "<p>For the specified plus-gradient change, subtract the initial value from the final one. The negative value belongs to the reversed path.</p>",
   "C": "<p>A closed loop has coincident endpoints. A single-valued gauge function returns to the original value there.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>The freedom to add a gradient allows us to choose a vector potential with <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>. Starting from another potential, solve <span class=\"fl-inline\">\\nabla^2\\psi=-\\nabla\\cdot\\mathbf A</span> with suitable boundary conditions. This is the Coulomb gauge.</p>",
  "other": {
   "A": "<p>This would remove the magnetic field itself. A gauge choice cannot erase a physical nonzero field.</p>",
   "C": "<p>A vanishing Laplacian would conflict with the Coulomb-gauge source equation wherever the current is nonzero.</p>",
   "D": "<p>A static potential can still have spatially varying divergence. Removing its time dependence does not impose the needed spatial condition.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 7,
  "why": "<p>Expanding the double curl gives two terms.</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf A)</span><span class=\"fl-display\">=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A.</span><p>The Coulomb gauge sets the divergence to zero, so its gradient vanishes too. The result is <span class=\"fl-inline\">-\\nabla^2\\mathbf A</span>. In magnetostatics this gives <span class=\"fl-inline\">\\nabla^2\\mathbf A=-\\mu_0\\mathbf j</span>.</p>",
  "other": {
   "A": "<p>A zero divergence removes one term of the double curl. The vector Laplacian may still be nonzero.</p>",
   "B": "<p>The identity subtracts the vector Laplacian from the gradient of the divergence. Setting the latter to zero leaves a minus sign.</p>",
   "C": "<p>This is the term that vanishes in the stated gauge. It omits the remaining second derivatives.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Align the uniform field with <span class=\"fl-inline\">z</span>. The potential <span class=\"fl-inline\">\\mathbf A=\\tfrac12\\mathbf B_0\\times\\mathbf r</span> then has <span class=\"fl-inline\">A_x=-B_0y/2</span> and <span class=\"fl-inline\">A_y=B_0x/2</span>. The difference <span class=\"fl-inline\">\\partial_x A_y-\\partial_y A_x</span> adds two halves of <span class=\"fl-inline\">B_0</span>, giving the required axial field.</p>",
  "other": {
   "A": "<p>Here <span class=\"fl-inline\">\\partial_x A_y=-B_0/2</span> and <span class=\"fl-inline\">\\partial_y A_x=B_0/2</span>. Their difference gives <span class=\"fl-inline\">-B_0</span>.</p>",
   "B": "<p>Both derivatives contribute a full <span class=\"fl-inline\">B_0</span> to the axial curl. The result is twice the requested field.</p>",
   "C": "<p>This radial potential is proportional to the gradient of <span class=\"fl-inline\">x^2+y^2</span>. Its curl vanishes.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>Resolve the position into its transverse and longitudinal parts. The transverse distance from the <span class=\"fl-inline\">z</span> axis is <span class=\"fl-inline\">s=\\sqrt{(3a)^2+(4a)^2}=5a</span>. Hence</p><span class=\"fl-display\">|\\mathbf A|=\\frac{B_0s}{2}=\\frac52 B_0a.</span><p>Moving along the axis direction at fixed <span class=\"fl-inline\">x,y</span> changes neither this value nor the azimuthal direction in this gauge.</p>",
  "other": {
   "B": "<p>This uses the distance to the origin. The displacement parallel to the field contributes no cross product.</p>",
   "C": "<p>The transverse distance is correct, but the symmetric potential includes a factor of one half.</p>",
   "D": "<p>The <span class=\"fl-inline\">z</span> component is parallel to the field. It is the one part removed by the cross product.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Stokes’s theorem converts circulation of <span class=\"fl-inline\">\\mathbf A</span> into the surface integral of <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span>. Since the curl is <span class=\"fl-inline\">\\mathbf B</span>, the integral is the magnetic flux through a spanning surface with the corresponding orientation.</p>",
  "other": {
   "B": "<p>Circulation of the magnetic field uses <span class=\"fl-inline\">\\mathbf B</span> in the line integral. Here <span class=\"fl-inline\">\\mathbf B</span> appears as the curl in the surface integral.</p>",
   "C": "<p>The surface must have <span class=\"fl-inline\">C</span> as its boundary. A closed surface has no boundary and has zero net magnetic flux.</p>",
   "D": "<p>An integral of a scalar gradient reduces to an endpoint difference. A vector potential can have nonzero curl and nonzero closed circulation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>Stokes's theorem relates the circulation to the flux through the full disk. The ideal field is <span class=\"fl-inline\">B_0</span> only out to <span class=\"fl-inline\">a</span> and vanishes in the outer annulus. Thus</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\int_0^a B_0\\,2\\pi r\\,dr=\\pi a^2B_0.</span><p>The field is zero at every point of the path even though the circulation is finite.</p>",
  "other": {
   "A": "<p>The surface spanned by the path still crosses the interior field. The field on the rim alone cannot determine that flux.</p>",
   "B": "<p>This assumes a uniform field all the way out to the path. The region between radii <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">2a</span> adds no magnetic flux.</p>",
   "D": "<p>Doubling the loop radius doubles its circumference, but the average tangential potential falls inversely with radius.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> in the steady curl law and expand the double curl. In the Coulomb gauge <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>, so the only remaining term on the left is <span class=\"fl-inline\">-\\nabla^2\\mathbf A</span>. This fixes the source sign.</p>",
  "other": {
   "A": "<p>The curl law gives <span class=\"fl-inline\">-\\nabla^2\\mathbf A=\\mu_0\\mathbf j</span> after the divergence term vanishes. Isolating the Laplacian introduces a minus sign.</p>",
   "C": "<p>This is the source-free equation. Where steady current flows, each nonzero current component supplies its own source.</p>",
   "D": "<p>The first curl gives the field. Ampère's law acts on that field, so the source emerges after a second curl.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>In fixed Cartesian axes the unit vectors are constant. The <span class=\"fl-inline\">x</span> component obeys</p><span class=\"fl-display\">\\nabla^2 A_x=-\\mu_0 j_x=0.</span><p>The harmonic function regular throughout space and vanishing at infinity is zero. The other two components have their own source equations. Nonzero boundary data on a finite region would change the uniqueness argument.</p>",
  "other": {
   "A": "<p>A nonzero constant would violate the specified behavior at infinity even though it has zero Laplacian.</p>",
   "C": "<p>The divergence condition constrains a sum of derivatives. It is not an algebraic relation among the component values.</p>",
   "D": "<p>The Cartesian Poisson equation pairs like indices. A cross-component derivative occurs later when forming the curl.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 11,
  "why": "<p>In free space the solution kernel for a three-dimensional Poisson equation is <span class=\"fl-inline\">1/(4\\pi R)</span>, where <span class=\"fl-inline\">R=|\\mathbf r-\\mathbf r'|</span>. Multiply each source element by <span class=\"fl-inline\">\\mu_0\\mathbf j(\\mathbf r')\\,dV'</span> and add the vector contributions, with the potential vanishing at infinity.</p>",
  "other": {
   "A": "<p>The Laplacian of <span class=\"fl-inline\">1/R</span> has a negative point source. The potential integral therefore needs a positive coefficient to produce <span class=\"fl-inline\">-\\mu_0\\mathbf j</span>.</p>",
   "B": "<p>The inverse-square weighting appears after differentiating <span class=\"fl-inline\">1/R</span> to find the field. The potential uses the undifferentiated Poisson kernel.</p>",
   "C": "<p>Taking the magnitude gives a scalar integral and prevents cancellation of oppositely directed current elements.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 11,
  "why": "<p>Each contribution follows the local current and scales as <span class=\"fl-inline\">dV'/R</span>. Let <span class=\"fl-inline\">A_1</span> be the nearer contribution's magnitude. Doubling the distance halves the second contribution, and reversing the current changes its sign.</p><span class=\"fl-display\">\\mathbf A_1+\\mathbf A_2</span><span class=\"fl-display\">=A_1\\hat{\\mathbf x}-\\tfrac12 A_1\\hat{\\mathbf x}=\\tfrac12 A_1\\hat{\\mathbf x}.</span><p>These are contributions from parts of the full steady circuit. Its other elements must be included to obtain the total potential.</p>",
  "other": {
   "A": "<p>The current densities cancel as vectors before weighting, but the two elements are at different distances.</p>",
   "B": "<p>This applies an inverse-square weight to the farther element. The vector potential has an inverse-distance kernel.</p>",
   "C": "<p>This adds magnitudes. The farther current points toward negative <span class=\"fl-inline\">x</span>, so its vector contribution subtracts.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>In a Cartesian basis the Laplacian passes through each constant unit vector. This reduces the magnetic vector equation to three scalar Poisson equations with sources proportional to <span class=\"fl-inline\">j_x</span>, <span class=\"fl-inline\">j_y</span> and <span class=\"fl-inline\">j_z</span>. Each component can be found by electrostatic methods.</p>",
  "other": {
   "B": "<p>The correspondence equates differential equations after rescaling sources. A current density and a charge density have different physical units.</p>",
   "C": "<p>The potential sums the directed current elements. A straight axial current can have axial potential even at a point displaced radially.</p>",
   "D": "<p>The field uses the curl of the full potential. Solving the component equations is an intermediate step.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>Write <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}=(-\\sin\\phi,\\cos\\phi,0)</span> in fixed axes. Every Cartesian component is independent of <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">z</span>, so only the angular second derivative survives.</p><span class=\"fl-display\">\\nabla^2\\mathbf A=\\frac{A_0}{r^2}\\,\\partial_\\phi^2\\hat{\\boldsymbol\\phi}</span><span class=\"fl-display\">=-\\frac{A_0}{r^2}\\hat{\\boldsymbol\\phi}.</span><p>This example illustrates why the changing cylindrical basis must be differentiated as well as its coefficient.</p>",
  "other": {
   "A": "<p>The basis vector changes with azimuth. Differentiating just its coefficient loses the contribution from that rotation.</p>",
   "B": "<p>A second derivative with respect to the azimuth reverses the unit vector, producing a minus sign.</p>",
   "D": "<p>The first angular derivative of the azimuthal unit vector points inward. A second angular derivative points opposite the original azimuthal vector.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 13,
  "why": "<p>Steady charge density implies <span class=\"fl-inline\">\\nabla'\\cdot\\mathbf j=0</span> by continuity. Taking the divergence of the source integral converts its kernel derivative to a negative source derivative. Integration by parts leaves this zero current divergence and a boundary term that vanishes for localized currents.</p>",
  "other": {
   "A": "<p>Charge continuity fixes the divergence of the current. A circulating steady current may have nonzero curl.</p>",
   "B": "<p>The divergence measures a rate of charge loss per volume. Equating it to the density itself also misses a time derivative.</p>",
   "D": "<p>Neutral conductors can carry substantial current. The local condition balances charge entering and leaving each element.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 14,
  "why": "<p>A steady current cannot simply stop at the end of a wire. Enclosing the end would give a net inflow that changes the charge there. A complete steady circuit includes return paths, so every such local current balance closes.</p>",
  "other": {
   "A": "<p>One can calculate the contribution of a segment as part of a full circuit. The missing current path is the issue for a steady source.</p>",
   "C": "<p>A statement about potential direction cannot remove the current arriving at the end. The inconsistency appears directly in charge balance.</p>",
   "D": "<p>Initial neutrality places no such condition on the direction of the current. Persistent net inflow changes the endpoint charge.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 14,
  "why": "<p>For uniform axial current, every equal patch of cross-section carries the same current per area. Since the disk area is <span class=\"fl-inline\">\\pi a^2</span> and the total is <span class=\"fl-inline\">I</span>, division gives <span class=\"fl-inline\">j_z=I/(\\pi a^2)</span> with the chosen current direction positive.</p>",
  "other": {
   "B": "<p>This divides by the circumference. It has sheet-current units, suitable for a surface current spread around the rim.</p>",
   "C": "<p>The current crosses a disk normal to the axis. The area of a sphere overcounts the conducting section by a factor of four.</p>",
   "D": "<p>Integrating this uniform density over the disk gives <span class=\"fl-inline\">2I</span>. The prescribed current already includes the entire section.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 15,
  "why": "<p>Uniform current density means that the enclosed fraction equals the disk area fraction. At radius <span class=\"fl-inline\">r\\le a</span>,</p><span class=\"fl-display\">I_{\\rm enc}=I\\frac{\\pi r^2}{\\pi a^2}.</span><p>With <span class=\"fl-inline\">r=a/2</span> this is <span class=\"fl-inline\">8.0\\,\\mathrm A/4=2.0\\,\\mathrm A</span>. Taking <span class=\"fl-inline\">r=a</span> recovers the entire current.</p>",
  "other": {
   "A": "<p>The radius is halved, but the current is weighted by area. Halving both transverse dimensions leaves one quarter of the area.</p>",
   "C": "<p>The disk lies inside the wire and omits the outer annulus. Only a disk reaching the surface encloses the full current.</p>",
   "D": "<p>This is the current through the omitted outer annulus of area <span class=\"fl-inline\">3\\pi a^2/4</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 16,
  "why": "<p>For an axial potential depending only on <span class=\"fl-inline\">r</span>, the curl gives <span class=\"fl-inline\">B_\\phi=-dA_z/dr</span>. The exterior field is <span class=\"fl-inline\">\\mu_0 I/(2\\pi r)</span>. Integrate from a finite reference radius <span class=\"fl-inline\">r_0</span> to find the change in potential.</p><span class=\"fl-display\">A_z(r)-A_z(r_0)=-\\frac{\\mu_0 I}{2\\pi}\\ln\\frac{r}{r_0}.</span>",
  "other": {
   "A": "<p>This sign gives <span class=\"fl-inline\">B_\\phi=-K/r</span>, opposite the right-hand direction for a positive axial current.</p>",
   "B": "<p>Differentiating this expression produces a field proportional to <span class=\"fl-inline\">1/r^2</span>. The field of a long straight wire falls as <span class=\"fl-inline\">1/r</span>.</p>",
   "C": "<p>A linear potential produces a constant azimuthal field. It matches the required value at only one radius.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 16,
  "why": "<p>Expand the logarithm with its new denominator.</p><span class=\"fl-display\">-K\\ln\\frac{r}{2r_0}=-K\\ln\\frac{r}{r_0}+K\\ln2.</span><p>The added term has no radial derivative. Hence <span class=\"fl-inline\">B_\\phi=-dA_z/dr=K/r</span> for both choices.</p>",
  "other": {
   "B": "<p>The new logarithm is the old one minus <span class=\"fl-inline\">\\ln 2</span>. The prefactor <span class=\"fl-inline\">-K</span> changes the sign of this difference.</p>",
   "C": "<p>A reference radius changes the additive constant in the logarithm. It does not rescale the physical current.</p>",
   "D": "<p>The old potential no longer vanishes at the new reference radius. Its derivative, which fixes the field, is independent of the reference.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 17,
  "why": "<p>A circle centered on a very long wire has constant tangential field by symmetry. The circulation <span class=\"fl-inline\">2\\pi r B_\\phi</span> equals <span class=\"fl-inline\">\\mu_0 I</span> outside the wire, giving the stated result. The sign is measured against the chosen azimuthal direction.</p>",
  "other": {
   "A": "<p>The right-hand rule gives increasing <span class=\"fl-inline\">\\phi</span> for a positive axial current. This sign belongs to the reversed current.</p>",
   "B": "<p>Using this magnitude in a circular line integral gives <span class=\"fl-inline\">\\mu_0 I/2</span>. The path encloses the whole wire current.</p>",
   "D": "<p>The circulation divides by the circumference after the enclosed current is found. The disk area enters when computing an enclosed current from its density.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 18,
  "why": "<p>Keep the integration direction fixed. Replacing <span class=\"fl-inline\">I</span> by <span class=\"fl-inline\">-I</span> reverses the sign of every azimuthal field component and of the loop integral. The magnitude at a given radius stays the same.</p>",
  "other": {
   "A": "<p>With the path fixed, reversing every tangential field component reverses every contribution to the circulation.</p>",
   "B": "<p>The line elements are fixed. The integral can reverse here only because the field reverses.</p>",
   "D": "<p>Reversing an axial current reverses the sense around the axis. It preserves the cylindrical symmetry of the field.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 18,
  "why": "<p>Cut across the windings along an axial length <span class=\"fl-inline\">L</span>. That cut crosses <span class=\"fl-inline\">nL</span> turns, each carrying current <span class=\"fl-inline\">I</span> around the cylinder. The crossing current per unit cut length is <span class=\"fl-inline\">(nL)I/L=nI</span>, the equivalent azimuthal sheet current.</p>",
  "other": {
   "A": "<p>This multiplies the current by a turn spacing. A sheet current counts current crossing a cut per unit length of the cut.</p>",
   "C": "<p>Multiplying by the circumference would give a current. The cut that counts turns runs along the cylinder axis.</p>",
   "D": "<p>Dividing the sheet current by a further length produces a volume-current scale. The winding is being replaced by a surface layer.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 19,
  "why": "<p>The cut intersects <span class=\"fl-inline\">120</span> currents of <span class=\"fl-inline\">0.40\\,\\mathrm A</span> each. The sheet current per unit axial length is</p><span class=\"fl-display\">K_s=\\frac{NI}{L}=\\frac{120(0.40\\,\\mathrm A)}{0.060\\,\\mathrm m}</span><span class=\"fl-display\">=800\\,\\mathrm{A/m}.</span><p>Multiplying by the original cut length recovers <span class=\"fl-inline\">48\\,\\mathrm A</span> of cumulative crossing current. Only <span class=\"fl-inline\">0.40\\,\\mathrm A</span> flows in the series winding.</p>",
  "other": {
   "A": "<p>The <span class=\"fl-inline\">120</span> turns carry a combined <span class=\"fl-inline\">48\\,\\mathrm A</span> across a cut of length <span class=\"fl-inline\">0.060\\,\\mathrm m</span>. Divide by this length.</p>",
   "B": "<p>This is the current per centimetre of cut, expressed with the wrong length unit. A metre contains one hundred centimetres.</p>",
   "C": "<p>This is the number of turns per metre. Each turn contributes only <span class=\"fl-inline\">0.40\\,\\mathrm A</span>.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 19,
  "why": "<p>A circular loop outside the solenoid links the entire interior flux. In a symmetric gauge <span class=\"fl-inline\">\\mathbf A</span> is tangential and constant in magnitude on that loop. Stokes’s theorem gives <span class=\"fl-inline\">2\\pi r A_\\phi=\\Phi_B</span>, so the potential falls as <span class=\"fl-inline\">1/r</span>.</p>",
  "other": {
   "B": "<p>This would give the axial magnetic field inside. An azimuthal potential has units of flux per length.</p>",
   "C": "<p>This is the interior branch, where enclosed flux grows with the disk area. Outside, the flux stops growing.</p>",
   "D": "<p>The exterior curl vanishes, yet a loop linking the interior has nonzero circulation when <span class=\"fl-inline\">\\Phi_B\\ne0</span>.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 20,
  "why": "<p>Cylindrical symmetry gives two distinct operations on the same product,</p><span class=\"fl-display\">B_z=\\frac1r\\frac{d(rA_\\phi)}{dr}=\\frac1r\\frac{dK}{dr}=0,</span><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=2\\pi r A_\\phi=2\\pi K.</span><p>The disk spanning the path passes through the interior field. Its flux accounts for the circulation.</p>",
  "other": {
   "A": "<p>A linked loop cannot be filled with a disk lying entirely in the field-free exterior. Its potential circulation can be finite.</p>",
   "C": "<p>The axial curl contains the derivative of <span class=\"fl-inline\">rA_\\phi</span> divided by <span class=\"fl-inline\">r</span>. Differentiating <span class=\"fl-inline\">A_\\phi</span> alone misses the geometry.</p>",
   "D": "<p>The constant product <span class=\"fl-inline\">rA_\\phi</span> makes the local axial curl zero and gives a nonzero integral around the full circle.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 21,
  "why": "<p>Inside the winding, a circle of radius <span class=\"fl-inline\">r</span> links only the flux <span class=\"fl-inline\">B\\pi r^2</span>. Equate this to the circulation <span class=\"fl-inline\">2\\pi r A_\\phi</span> in the symmetric gauge. Dividing gives <span class=\"fl-inline\">A_\\phi=Br/2</span>, regular on the axis.</p>",
  "other": {
   "B": "<p>Taking the axial curl of this expression gives <span class=\"fl-inline\">(1/r)d(Br^2)/dr=2B</span>, twice the desired field.</p>",
   "C": "<p>This is the exterior solution for fixed linked flux. It is singular at the axis and its local curl vanishes.</p>",
   "D": "<p>This value belongs at the surface. At smaller radii the linked flux falls as <span class=\"fl-inline\">r^2</span> and the potential must decrease linearly.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 21,
  "why": "<p>Evaluate both branches at the winding. They each give <span class=\"fl-inline\">Ba/2</span>. Their one-sided slopes are</p><span class=\"fl-display\">A_\\phi'(a^-) = B/2,</span><span class=\"fl-display\">A_\\phi'(a^+)=-\\frac{Ba^2}{2a^2}=-B/2.</span><p>The potential is continuous. The jump in its derivative is consistent with the ideal sheet current and the change in axial magnetic field.</p>",
  "other": {
   "A": "<p>The exterior magnetic field is zero, but the exterior potential approaches <span class=\"fl-inline\">Ba/2</span> at the surface.</p>",
   "B": "<p>Differentiating the exterior inverse radius gives <span class=\"fl-inline\">-B/2</span> at the surface, while the interior slope is <span class=\"fl-inline\">+B/2</span>.</p>",
   "D": "<p>Both branches have the sign of <span class=\"fl-inline\">B</span> at the surface. The slopes are the quantities with opposite signs.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>A point on the cylinder moves at tangential speed <span class=\"fl-inline\">a\\omega</span>. Each second a strip of surface of that width crosses a unit length of an axial cut. Multiplying by the signed surface charge density gives azimuthal current per length <span class=\"fl-inline\">\\sigma a\\omega</span>.</p>",
  "other": {
   "A": "<p>The angular speed needs a factor of radius to give the linear speed at the surface.</p>",
   "C": "<p>The circumference per revolution is <span class=\"fl-inline\">2\\pi a</span>, but the number of revolutions per second is <span class=\"fl-inline\">\\omega/(2\\pi)</span>. The factors cancel.</p>",
   "D": "<p>This multiplies charge density by the centripetal acceleration magnitude. Current is charge crossing a line per time and uses tangential velocity.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>The rotating charge produces a circulating sheet current just like the effective winding of a long solenoid. Replacing <span class=\"fl-inline\">nI</span> by <span class=\"fl-inline\">\\sigma a\\omega</span> gives the approximate interior axial field <span class=\"fl-inline\">B_z=\\mu_0\\sigma a\\omega</span> for a signed angular velocity and negligible end effects.</p>",
  "other": {
   "A": "<p>The surface current circulates azimuthally. A radial field would be incompatible with the axial solenoid geometry.</p>",
   "B": "<p>Positive charge rotating about <span class=\"fl-inline\">+z</span> carries positive azimuthal current. The right-hand rule directs the interior field toward <span class=\"fl-inline\">+z</span>.</p>",
   "D": "<p>A time-independent charge density can support a steady current. Rotation transports charge across each axial cut.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 23,
  "why": "<p>Points on the cylinder have centripetal acceleration and different velocity directions at the same instant. A single inertial frame changes its origin by uniform straight-line motion. It cannot follow all the rotating points at once.</p>",
  "other": {
   "A": "<p>This removes translational motion of the center. Points on the rim continue to circle the axis.</p>",
   "B": "<p>Speed alone does not specify a boost. Points around the rim move in different directions.</p>",
   "D": "<p>Constant angular velocity still gives changing linear velocities and nonzero centripetal acceleration at the rim.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 24,
  "why": "<p>A boost can match the first element's instantaneous velocity. For the opposite element the collinear velocity formula gives</p><span class=\"fl-display\">v'_2=\\frac{-v-v}{1+v^2/c^2}=-\\frac{2v}{1+v^2/c^2}.</span><p>It is still moving. For <span class=\"fl-inline\">v=0.60c</span> its transformed velocity is about <span class=\"fl-inline\">-0.882c</span>. A rotating coordinate description must account for both the variation in velocity across the rim and its change with time.</p>",
  "other": {
   "B": "<p>A boost cancels one velocity vector. The opposite element has a negative velocity component along the boost.</p>",
   "C": "<p>The relativistic velocity denominator is <span class=\"fl-inline\">1+v^2/c^2</span>. The simple difference is a low-speed approximation.</p>",
   "D": "<p>The first element immediately changes velocity direction. An inertial frame cannot follow it around the circular path.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 24,
  "why": "<p>Far from a localized loop the leading term in the inverse source distance is a common <span class=\"fl-inline\">1/R</span> for every wire element. Its coefficient is proportional to the sum of the directed length elements. That sum vanishes when the loop closes.</p>",
  "other": {
   "A": "<p>The source element is a directed displacement along the current. Replacing it by a positive length prevents the required vector cancellation.</p>",
   "C": "<p>The source here is a steady current. A total charge would enter the electric scalar potential.</p>",
   "D": "<p>The dipole contribution comes from the first variation of inverse distance across the loop. It falls as <span class=\"fl-inline\">1/R^2</span> at a fixed nonaxial angle.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 25,
  "why": "<p>Writing the element as <span class=\"fl-inline\">d\\boldsymbol\\ell'=d\\mathbf r'</span> makes the cancellation explicit. The integral equals the final position minus the initial one, which is zero. The first surviving term for an ordinary loop is the magnetic dipole potential.</p>",
  "other": {
   "B": "<p>This is the perimeter. The vector potential integral retains the tangent on each side, so returning toward the start changes signs.</p>",
   "C": "<p>The closing segment contributes <span class=\"fl-inline\">\\mathbf P-\\mathbf R</span>. Reversing this last segment incorrectly makes the first two displacements add a second time.</p>",
   "D": "<p>The area appears in the next term, which weights each element by its source position. Here the weight is constant.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 25,
  "why": "<p>The area vector <span class=\"fl-inline\">\\mathbf S</span> is perpendicular to the loop and has magnitude equal to the enclosed area. The loop moment is <span class=\"fl-inline\">\\boldsymbol\\mu=I\\mathbf S</span>. Its units are <span class=\"fl-inline\">\\mathrm{A\\,m^2}</span>, consistent with torque <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf B</span>.</p>",
  "other": {
   "B": "<p>Magnetic moment has units of current times area. The square root supplies only a length.</p>",
   "C": "<p>A tangent depends on the point selected. The area vector fixes a direction for the whole loop.</p>",
   "D": "<p>Counting both sides of a loop as separate enclosed surfaces would double its moment. The circuit makes one turn.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 26,
  "why": "<p>The right-hand normal is initially <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>. After reversal it is <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>. Multiply the unchanged area by the current magnitude and the new normal.</p><span class=\"fl-display\">\\boldsymbol\\mu'=-(3.0)(0.020)\\hat{\\mathbf z}\\,\\mathrm{A\\,m^2}</span><span class=\"fl-display\">=-0.060\\,\\hat{\\mathbf z}\\,\\mathrm{A\\,m^2}.</span><p>In a fixed external field the torque <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf B</span> reverses with the moment.</p>",
  "other": {
   "A": "<p>This is the original moment. The current is now clockwise as seen from <span class=\"fl-inline\">+z</span>.</p>",
   "B": "<p>This is the change in moment from <span class=\"fl-inline\">+0.060</span> to <span class=\"fl-inline\">-0.060</span> in SI units. The question asks for the final value.</p>",
   "C": "<p>The initial and final moments belong to different steady states. They do not coexist and cancel.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 27,
  "why": "<p>In the expansion of the free-space loop integral, the common <span class=\"fl-inline\">1/R</span> term vanishes because the path closes. The next term retains the loop's oriented area through <span class=\"fl-inline\">\\boldsymbol\\mu=I\\mathbf S</span>. It gives</p><span class=\"fl-display\">\\mathbf A_{\\rm dip}=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\hat{\\mathbf R}}{R^2}.</span><p>Writing <span class=\"fl-inline\">\\hat{\\mathbf R}=\\mathbf R/R</span> gives the requested form and fixes its orientation relative to the current.</p>",
  "other": {
   "B": "<p>The observation vector points away from the source. With that orientation, swapping the factors reverses the required azimuthal direction.</p>",
   "C": "<p>This has the right distance scale but points along the moment. The potential in the stated gauge is azimuthal and vanishes on the dipole axis.</p>",
   "D": "<p>Using a unit vector in the numerator removes one power of length. The denominator must then be <span class=\"fl-inline\">R^2</span> for a dipole potential.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 27,
  "why": "<p>The numerator <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf R</span> has magnitude <span class=\"fl-inline\">\\mu R\\sin\\theta</span>. Its factor of <span class=\"fl-inline\">R</span> cancels one power in the denominator, giving <span class=\"fl-inline\">A\\propto\\sin\\theta/R^2</span>. Thus</p><span class=\"fl-display\">\\frac{A'}{A_0}=\\frac{\\sin30^\\circ}{\\sin90^\\circ}\\left(\\frac R{2R}\\right)^2</span><span class=\"fl-display\">=\\frac12\\frac14=\\frac18.</span>",
  "other": {
   "A": "<p>This accounts for the new sine factor only. The observation point is also twice as far away.</p>",
   "B": "<p>The inverse-square change alone gives this factor. The angle has changed from <span class=\"fl-inline\">90^\\circ</span> to <span class=\"fl-inline\">30^\\circ</span>.</p>",
   "C": "<p>This uses an inverse-cube radial dependence before applying the angle factor. The vector potential uses inverse square.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 28,
  "why": "<p>The static dipole potential scales as <span class=\"fl-inline\">R^{-2}</span>. Its curl gives a field proportional to <span class=\"fl-inline\">R^{-3}</span> times an angular factor. At a fixed angle that factor is unchanged, so <span class=\"fl-inline\">B(3R)/B(R)=3^{-3}=1/27</span>.</p>",
  "other": {
   "A": "<p>This is the change in the dipole vector potential at a fixed nonaxial angle. Taking its curl introduces another inverse length.</p>",
   "C": "<p>A <span class=\"fl-inline\">1/R</span> law would describe a different source, such as an ideal infinite wire. The finite closed loop has no such leading magnetic field.</p>",
   "D": "<p>That would apply four inverse powers of distance. The vector potential has two and the curl adds one.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 28,
  "why": "<p>Use the dipole angular factor <span class=\"fl-inline\">3(\\boldsymbol\\mu\\cdot\\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu</span>. On the axis it reduces to <span class=\"fl-inline\">2\\boldsymbol\\mu</span>. On the equator it is <span class=\"fl-inline\">-\\boldsymbol\\mu</span>. The radial factor is common at equal distances, giving a two-to-one magnitude ratio.</p>",
  "other": {
   "A": "<p>In the equatorial plane the projection of the moment on the radius vanishes. The remaining field term points against the moment.</p>",
   "C": "<p>It is the symmetric dipole potential that vanishes on axis. Its spatial derivatives produce a finite axial field there.</p>",
   "D": "<p>The axial angular factor is <span class=\"fl-inline\">3-1=2</span> in magnitude and the equatorial factor is <span class=\"fl-inline\">1</span>. The stated ordering is reversed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 29,
  "why": "<p>Both static fields contain the same direction factor <span class=\"fl-inline\">3(\\mathbf m\\cdot\\hat{\\mathbf R})\\hat{\\mathbf R}-\\mathbf m</span> divided by <span class=\"fl-inline\">R^3</span>, with the appropriate moment and physical constant. Both have twice the axial magnitude at the same radius as on the equator.</p>",
  "other": {
   "A": "<p>A dipole field has a polar component away from the axis. In the equatorial plane the field is perpendicular to the radius.</p>",
   "B": "<p>Both angular factors give magnitude <span class=\"fl-inline\">2</span> on the axis and <span class=\"fl-inline\">1</span> on the equator at a common radius after normalization.</p>",
   "D": "<p>The inverse-square dependence is that of the dipole vector potential. Its curl gives the magnetic field an extra inverse distance.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 30,
  "why": "<p>An electric dipole can consist of two opposite charges separated by a displacement. An ordinary magnetic dipole can be a closed current loop with an oriented area. Matching external angular patterns does not determine the internal sources uniquely.</p>",
  "other": {
   "A": "<p>These sources give a radial inverse-square electric field and a circular inverse-distance magnetic field. Neither is the stated dipole pattern.</p>",
   "C": "<p>The two like charges have a leading net-charge field, and the specified ring has no magnetic moment source.</p>",
   "D": "<p>Those ideal interiors have uniform fields. Their geometry removes the localized far-field regime used in the comparison.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a thin wire, current density is nearly tangent to the circuit and the distance kernel changes little across the cross-section. Integrating the tangential current density over the section gives <span class=\"fl-inline\">I</span>. The remaining vector element is <span class=\"fl-inline\">I\\,d\\boldsymbol\\ell'</span>.</p>",
  "other": {
   "A": "<p>This would drop the local tangent. Oppositely directed segments could then contribute with the same sign even when their vectors cancel.</p>",
   "B": "<p>The observation direction enters the distance and later the field derivative. The source vector itself follows the current.</p>",
   "C": "<p>The cross-sectional integral of current density already equals <span class=\"fl-inline\">I</span>. Dividing by the area again restores an unwanted inverse area.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 31,
  "why": "<p>Write <span class=\"fl-inline\">dV'=dA'\\,d\\ell'</span> and perform the cross-sectional integral first. For a single steady circuit the result is <span class=\"fl-inline\">\\mathbf A=(\\mu_0 I/4\\pi)\\oint d\\boldsymbol\\ell'/R</span>. Each element keeps the tangent direction of the current.</p>",
  "other": {
   "A": "<p>This adds the contributions as positive scalar lengths. A vector potential must retain the different directions of the wire elements.</p>",
   "B": "<p>This is the magnetic field after taking the curl of the potential. It includes a derivative of the distance kernel.</p>",
   "D": "<p>The Poisson solution weights a source element by inverse distance. Multiplication by distance instead gives distant segments more weight.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 31,
  "why": "<p>For <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span> from source to observer, the gradient of <span class=\"fl-inline\">1/R</span> with respect to the observation point is <span class=\"fl-inline\">-\\hat{\\mathbf R}/R^2</span>. In the curl this vector crosses <span class=\"fl-inline\">d\\boldsymbol\\ell'</span>. Swapping the order absorbs the minus sign and gives the stated direction.</p>",
  "other": {
   "B": "<p>The gradient of inverse distance has a minus sign. Keeping the radial vector first requires that minus sign too.</p>",
   "C": "<p>A radial direction would be parallel to the source-to-observer separation. The magnetic contribution is perpendicular to that separation.</p>",
   "D": "<p>The current sets the source direction, but the cross product makes its field perpendicular to the current.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 32,
  "why": "<p>The cross product has magnitude <span class=\"fl-inline\">d\\ell'\\sin\\theta</span>. A parallel or antiparallel source element has <span class=\"fl-inline\">\\sin\\theta=0</span> and gives no field at that observation point. Other elements of the same circuit can still contribute.</p>",
  "other": {
   "A": "<p>At fixed distance the cross product is largest when the element is perpendicular to the direction of observation.</p>",
   "C": "<p>The line integral for the potential contains <span class=\"fl-inline\">d\\boldsymbol\\ell'/R</span> with no sine factor. Its axial contribution can be nonzero.</p>",
   "D": "<p>The collinearity argument applies only to the specified segment. Return wires can have nonparallel separation vectors.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 33,
  "why": "<p>Take the curl of the vector potential integral with respect to the observation coordinate. The current element is independent of that coordinate. Differentiating just the inverse distance produces the cross product and inverse-square factor of the Biot–Savart law.</p>",
  "other": {
   "A": "<p>Divergence produces a scalar constraint on the potential. The magnetic field requires a vector curl.</p>",
   "B": "<p>Differentiating the kernel changes both the radial power and the vector structure. The resulting field is transverse to the current element.</p>",
   "C": "<p>Both the source and its separation depend on source position. The observation-point curl can hold the prescribed current fixed.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 33,
  "why": "<p>On the axis of a circular loop the transverse Biot–Savart contributions cancel in pairs, leaving a simple field integral. For a solenoid with known confined flux the circulation of the potential may be easier. Both methods predict the same magnetic field with compatible boundary data.</p>",
  "other": {
   "B": "<p>The potential can vanish all along that axis in the usual gauge while transverse derivatives give a nonzero magnetic field.</p>",
   "C": "<p>The axial field is perpendicular to the circular tangent. The circulation cannot isolate that axial component.</p>",
   "D": "<p>The integral of the potential measures the flux through a spanning surface. This surface cuts the nonzero interior field.</p>"
  }
 },
 "FRQ-01": {
  "page": 34,
  "why": "<p><b>(a)</b> A smooth curl has zero divergence because its mixed partial derivatives cancel in pairs. Thus <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> automatically satisfies <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>. Conversely, in a sufficiently small ordinary region a smooth divergence-free field admits such a potential.</p><p><b>(b)</b> For a smooth scalar <span class=\"fl-inline\">\\psi</span>, define <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\psi</span>. Then</p><span class=\"fl-display\">\\nabla\\times\\mathbf A'=\\nabla\\times\\mathbf A+\\nabla\\times\\nabla\\psi=\\mathbf B.</span><p>The second curl vanishes because the gradient has path-independent line integrals.</p><p><b>(c)</b> A gauge choice such as <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span> selects convenient representatives. All representatives predict the same magnetic flux and force. The chosen divergence cannot be inferred by measuring those observables.</p><p><b>(d)</b> Specify regularity, the behavior on any boundary and the falloff at infinity where appropriate. If a region has a hole, account for the linked flux and require allowed gauge changes to preserve the circulation around it.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Divergence constraint, curl identity and local representation.</li><li><b>(b)</b> Added gradient, curl calculation and unchanged field.</li><li><b>(c)</b> Gauge choice, equivalent potentials and physical observables.</li><li><b>(d)</b> Regularity, boundary or infinity condition and allowed circulation.</li></ul><p><b>Check your reasoning.</b> A divergence-free magnetic field does not force the potential itself to have zero divergence.</p><p><b>Alternative approach.</b> Test the freedom allowed by the Coulomb gauge. Taking <span class=\"fl-inline\">\\psi=ax</span> adds a constant vector <span class=\"fl-inline\">a\\hat{\\mathbf x}</span> to the potential. Both its curl and divergence vanish. Requiring the potential to vanish at infinity, where appropriate, would exclude this particular additional term.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">\\mathbf A_1=xB_0\\hat{\\mathbf y}</span> only <span class=\"fl-inline\">A_y</span> varies, and only in <span class=\"fl-inline\">x</span>. Thus <span class=\"fl-inline\">(\\nabla\\times\\mathbf A_1)_z=\\partial_x A_y=B_0</span>. The other components vanish.</p><p><b>(b)</b> For <span class=\"fl-inline\">\\mathbf A_2=-yB_0\\hat{\\mathbf x}</span> the same component is <span class=\"fl-inline\">-\\partial_y A_x=B_0</span>. Subtracting gives</p><span class=\"fl-display\">\\mathbf A_1-\\mathbf A_2=B_0(y\\hat{\\mathbf x}+x\\hat{\\mathbf y})=\\nabla(B_0xy).</span><p><b>(c)</b> The average of the two potentials treats both transverse coordinates symmetrically. With <span class=\"fl-inline\">r</span> the cylindrical radius,</p><span class=\"fl-display\">\\mathbf A_s=\\frac{\\mathbf A_1+\\mathbf A_2}{2}=\\frac{B_0r}{2}\\hat{\\boldsymbol\\phi}.</span><p>The magnitude is <span class=\"fl-inline\">|B_0|r/2</span>.</p><p><b>(d)</b> Each difference is a gradient of a smooth single-valued function, with zero curl and zero closed circulation. All three potentials therefore give the same uniform field and the same flux through any fixed loop.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Nonzero component, curl derivative and field direction.</li><li><b>(b)</b> Second curl, difference and scalar gauge function.</li><li><b>(c)</b> Symmetric combination, azimuthal direction and magnitude.</li><li><b>(d)</b> Common curl, unchanged flux and gauge interpretation.</li></ul><p><b>Check your reasoning.</b> Different component plots can represent exactly the same magnetic field.</p><p><b>Alternative approach.</b> Integrate each potential around a counterclockwise rectangle in the <span class=\"fl-inline\">xy</span> plane. For <span class=\"fl-inline\">\\mathbf A_1</span> only the vertical edges contribute, giving <span class=\"fl-inline\">B_0(x_2-x_1)(y_2-y_1)</span>. For <span class=\"fl-inline\">\\mathbf A_2</span> the horizontal edges give the same flux. Their average must do so as well.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> Pick an oriented surface <span class=\"fl-inline\">S</span> with boundary <span class=\"fl-inline\">\\Gamma</span>. Stokes’s theorem relates circulation of the potential to flux of its curl.</p><span class=\"fl-display\">\\begin{aligned}\\oint_\\Gamma\\mathbf A\\cdot d\\boldsymbol\\ell&amp;=\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf A\\\\&amp;=\\int_S\\mathbf B\\cdot d\\mathbf A=\\Phi_B.\\end{aligned}</span><p><b>(b)</b> A disk of radius <span class=\"fl-inline\">r</span> normal to a uniform axial field links <span class=\"fl-inline\">B\\pi r^2</span> of flux. In the cylindrically symmetric gauge the tangential potential is constant around the circle. Thus <span class=\"fl-inline\">2\\pi r A_\\phi=B\\pi r^2</span> and <span class=\"fl-inline\">A_\\phi=Br/2</span>. The circulation itself is gauge independent.</p><p><b>(c)</b> Adding a gradient adds <span class=\"fl-inline\">\\oint\\nabla\\psi\\cdot d\\boldsymbol\\ell</span>. This equals the change of <span class=\"fl-inline\">\\psi</span> between the endpoints, zero for a closed path and smooth single-valued <span class=\"fl-inline\">\\psi</span>.</p><p><b>(d)</b> The circulation of <span class=\"fl-inline\">\\mathbf A</span> measures flux of <span class=\"fl-inline\">\\mathbf B</span>. The circulation of <span class=\"fl-inline\">\\mathbf B</span> instead integrates its own curl and equals <span class=\"fl-inline\">\\mu_0 I_{\\rm through}</span> for steady currents.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Oriented surface, Stokes’s theorem and magnetic flux.</li><li><b>(b)</b> Circle area, circulation and symmetric potential.</li><li><b>(c)</b> Gradient integral, endpoint condition and zero change.</li><li><b>(d)</b> Integrand distinction, linked current and steady limit.</li></ul><p><b>Check your reasoning.</b> Do not replace magnetic flux by current in the circulation integral of the potential.</p><p><b>Alternative approach.</b> Use <span class=\"fl-inline\">\\mathbf A=Bx\\hat{\\mathbf y}</span> on the circle instead. With <span class=\"fl-inline\">x=r\\cos\\phi</span> and <span class=\"fl-inline\">dy=r\\cos\\phi\\,d\\phi</span>, the integral of <span class=\"fl-inline\">Bx\\,dy</span> gives <span class=\"fl-inline\">Br^2\\int_0^{2\\pi}\\cos^2\\phi\\,d\\phi=B\\pi r^2</span>. This gauge has a varying tangential component.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> Substitute the definition <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> in the magnetostatic equation <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j</span>. This gives a double curl.</p><p><b>(b)</b> Expanding that curl before choosing a gauge gives</p><span class=\"fl-display\">\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A=\\mu_0\\mathbf j.</span><p>The divergence of <span class=\"fl-inline\">\\mathbf B</span> vanishes automatically. This alone says nothing about the divergence of <span class=\"fl-inline\">\\mathbf A</span>.</p><p><b>(c)</b> Choose the Coulomb gauge <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span>. Moving the minus sign gives <span class=\"fl-inline\">\\nabla^2\\mathbf A=-\\mu_0\\mathbf j</span>, or <span class=\"fl-inline\">\\nabla^2 A_i=-\\mu_0j_i</span> for each fixed Cartesian component.</p><p><b>(d)</b> Each fixed Cartesian component obeys a scalar Poisson equation. To give the analogy the usual electrostatic units, multiply by <span class=\"fl-inline\">c</span> and use <span class=\"fl-inline\">\\mu_0=1/(\\epsilon_0 c^2)</span>. Then</p><span class=\"fl-display\">\\nabla^2(cA_i)=-\\frac{j_i/c}{\\epsilon_0}.</span><p>Here <span class=\"fl-inline\">cA_i</span> has units of volts and <span class=\"fl-inline\">j_i/c</span> has units of charge density. The fictitious source reproduces the scalar calculation. For a position-dependent basis, differentiating the unit vectors produces additional terms.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Magnetic curl law, potential definition and substitution.</li><li><b>(b)</b> Double curl, divergence term and Laplacian sign.</li><li><b>(c)</b> Gauge condition, simplification and component equation.</li><li><b>(d)</b> Scalar source mapping, Cartesian restriction and variable-basis correction.</li></ul><p><b>Check your reasoning.</b> Dropping the gradient of the divergence requires a stated condition.</p><p><b>Alternative approach.</b> Take the divergence of the proposed Poisson equation. In Coulomb gauge the left side is <span class=\"fl-inline\">\\nabla^2(\\nabla\\cdot\\mathbf A)=0</span>, so it requires <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span>. This tests compatibility with steady continuity before solving for the components.</p>"
 },
 "FRQ-05": {
  "page": 38,
  "why": "<p><b>(a)</b> For a steady localized current choose the Coulomb gauge and a potential vanishing at infinity. The free-space solution is</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,dV'.</span><p><b>(b)</b> The integration variable <span class=\"fl-inline\">\\mathbf r'</span> sweeps through the source. Hold the observation position <span class=\"fl-inline\">\\mathbf r</span> fixed in the integration. The vector <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span> points from source to observer and has length <span class=\"fl-inline\">R</span>.</p><p><b>(c)</b> Current density times volume divided by distance has units of amperes. Multiplying by <span class=\"fl-inline\">\\mu_0</span> gives tesla meters. Doubling all prescribed currents doubles both the potential and its curl.</p><p><b>(d)</b> For the divergence, <span class=\"fl-inline\">\\nabla(1/R)=-\\nabla'(1/R)</span>. Integrating by parts in the source coordinates gives</p><span class=\"fl-display\">\\frac{4\\pi}{\\mu_0}\\nabla\\cdot\\mathbf A=\\int\\frac{\\nabla'\\cdot\\mathbf j}{R}\\,dV'-\\oint\\frac{\\mathbf j\\cdot d\\mathbf S'}{R}.</span><p>The first term vanishes by steady continuity, the second because the chosen outer surface lies beyond the currents.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Inverse-distance kernel, source factor and free-space boundary.</li><li><b>(b)</b> Source variable, fixed observer and displacement direction.</li><li><b>(c)</b> Units, current scaling and curl scaling.</li><li><b>(d)</b> Opposite gradients, integration by parts and vanishing source and boundary terms.</li></ul><p><b>Check your reasoning.</b> Differentiation with respect to the source and observer gives opposite signs for the same separation kernel.</p><p><b>Alternative approach.</b> Apply the observation-point Laplacian to the integral. The identity <span class=\"fl-inline\">\\nabla^2(1/R)=-4\\pi\\delta^{(3)}(\\mathbf r-\\mathbf r')</span> selects the local source and cancels <span class=\"fl-inline\">4\\pi</span>. The result <span class=\"fl-inline\">\\nabla^2\\mathbf A=-\\mu_0\\mathbf j</span> checks both the sign and the normalization.</p>"
 },
 "FRQ-06": {
  "page": 39,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">j_x=j_y=0</span> the transverse equations are homogeneous. The stated boundaries allow us to set <span class=\"fl-inline\">A_x=A_y=0</span>. The remaining component is independent of <span class=\"fl-inline\">z</span> and obeys</p><span class=\"fl-display\">(\\partial_x^2+\\partial_y^2)A_z=-\\mu_0j_z.</span><p><b>(b)</b> Formally the source multiplying <span class=\"fl-inline\">-1/\\epsilon_0</span> in this equation is <span class=\"fl-inline\">j_z/c^2</span>. To work with actual electric-potential units, define <span class=\"fl-inline\">\\phi_*=cA_z</span> and <span class=\"fl-inline\">\\rho_*=j_z/c</span>. The scaled problem is</p><span class=\"fl-display\">\\nabla^2\\phi_*=-\\rho_*/\\epsilon_0,\\qquad</span><span class=\"fl-display\">A_z=\\phi_*/c.</span><p>Solve with the corresponding boundary data. No real charge distribution has been inferred.</p><p><b>(c)</b> A radial unit vector points in different Cartesian directions at different points. When differentiating a radial vector one must also differentiate the basis. For instance, the radial component of the vector Laplacian for a cylindrical field <span class=\"fl-inline\">A_r(r)\\hat{\\mathbf r}</span> is <span class=\"fl-inline\">\\nabla^2 A_r-A_r/r^2</span>.</p><p><b>(d)</b> Check <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=\\partial_z A_z=0</span>. Then compute the field and test circulation on a contour enclosing known current.</p><span class=\"fl-display\">\\mathbf B=(\\partial_y A_z,-\\partial_x A_z,0).</span><p>A sign error in the curl reverses the circulation even when the gauge check passes.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Axial source, compatible boundary conditions and remaining potential component.</li><li><b>(b)</b> Scalar Poisson form, conversion constant and equivalent source.</li><li><b>(c)</b> Rotating basis, derivative terms and limit of analogy.</li><li><b>(d)</b> Two independent checks, correct field or boundary and interpretation of failure.</li></ul><p><b>Check your reasoning.</b> The effective scalar source is a calculation device. It does not mean the conductor carries that electric charge.</p><p><b>Alternative approach.</b> For a uniform source <span class=\"fl-inline\">j_z=J</span> inside a cylinder, try <span class=\"fl-inline\">A_z=C-\\mu_0 J(x^2+y^2)/4</span>. The second derivatives add to <span class=\"fl-inline\">-\\mu_0J</span> and the resulting azimuthal field <span class=\"fl-inline\">\\mu_0 Jr/2</span> agrees with the current enclosed by a circle.</p>"
 },
 "FRQ-07": {
  "page": 40,
  "why": "<p><b>(a)</b> Uniform axial current means <span class=\"fl-inline\">j_z=I/(\\pi a^2)</span> inside the wire and zero outside. Multiplying by the wire’s cross-sectional area recovers <span class=\"fl-inline\">I</span>.</p><p><b>(b)</b> For an axially directed potential depending only on <span class=\"fl-inline\">r</span>, the exterior Poisson equation gives <span class=\"fl-inline\">d(r\\,dA_z/dr)/dr=0</span>. Hence <span class=\"fl-inline\">dA_z/dr</span> is proportional to <span class=\"fl-inline\">1/r</span>. Fix the coefficient by the circulation <span class=\"fl-inline\">\\mu_0 I</span> and set <span class=\"fl-inline\">A_z(r_0)=0</span> at a finite exterior radius.</p><span class=\"fl-display\">A_z(r)=-\\frac{\\mu_0 I}{2\\pi}\\ln\\frac{r}{r_0}.</span><p><b>(c)</b> The cylindrical curl gives <span class=\"fl-inline\">B_\\phi=-dA_z/dr=\\mu_0 I/(2\\pi r)</span>. A positive axial current gives the positive azimuthal direction in right-handed coordinates.</p><p><b>(d)</b> A different <span class=\"fl-inline\">r_0</span> adds only a constant, and an infinite wire has no finite logarithmic reference at infinity. For <span class=\"fl-inline\">r&lt;a</span> only the fraction <span class=\"fl-inline\">r^2/a^2</span> of the current is enclosed. Thus <span class=\"fl-inline\">B_\\phi=\\mu_0 Ir/(2\\pi a^2)</span> inside, regular at the axis.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Uniform area, axial current density and exterior source.</li><li><b>(b)</b> Logarithm, coefficient and reference radius.</li><li><b>(c)</b> Cylindrical curl, field magnitude and current direction.</li><li><b>(d)</b> Reference freedom, failure of the point-wire limit and interior scaling.</li></ul><p><b>Check your reasoning.</b> The sign in front of the logarithm matters because the azimuthal curl contains a negative radial derivative.</p><p><b>Alternative approach.</b> Continue the interior field inward from the surface. Integrating <span class=\"fl-inline\">-dA_z/dr=\\mu_0Ir/(2\\pi a^2)</span> gives <span class=\"fl-inline\">A_z(r)=A_z(a)+\\mu_0I(1-r^2/a^2)/(4\\pi)</span> inside. This branch has zero slope at the axis and matches the exterior slope at <span class=\"fl-inline\">r=a</span>.</p>"
 },
 "FRQ-08": {
  "page": 40,
  "why": "<p><b>(a)</b> A cut along length <span class=\"fl-inline\">L</span> crosses <span class=\"fl-inline\">nL</span> turns. The azimuthal sheet current is therefore <span class=\"fl-inline\">K_s=nI</span> and the ideal interior field is <span class=\"fl-inline\">B=\\mu_0nI</span>. The exterior field vanishes in the infinite-length limit.</p><p><b>(b)</b> An interior circle has circulation <span class=\"fl-inline\">2\\pi rA_\\phi</span> and encloses flux <span class=\"fl-inline\">B\\pi r^2</span>. Equating these gives</p><span class=\"fl-display\">A_\\phi=\\frac{Br}{2}\\qquad (r&lt;a).</span><p>A term proportional to <span class=\"fl-inline\">1/r</span> would give nonzero circulation as the loop shrinks to zero and would be singular on the axis.</p><p><b>(c)</b> Outside, the linked flux is fixed at <span class=\"fl-inline\">B\\pi a^2</span>. Dividing each flux by its circumference gives</p><span class=\"fl-display\">A_\\phi(r)=\\begin{cases}Br/2,&amp;r\\le a,\\\\Ba^2/(2r),&amp;r\\ge a.\\end{cases}</span><p>Both values are <span class=\"fl-inline\">Ba/2</span> at the surface.</p><p><b>(d)</b> Outside the cylinder <span class=\"fl-inline\">r A_\\phi</span> is constant, so the local axial curl <span class=\"fl-inline\">(1/r)d(r A_\\phi)/dr</span> is zero. Yet the loop links flux through the interior. A surface spanning that loop cannot stay entirely within the field-free exterior.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Turns per length, azimuthal sheet and field assumption.</li><li><b>(b)</b> Partial flux, circumference and inner branch.</li><li><b>(c)</b> Full flux, outer branch and matching at surface.</li><li><b>(d)</b> Vanishing exterior curl, nonzero circulation and linked interior.</li></ul><p><b>Check your reasoning.</b> The area contributing flux stops growing at the wall while the loop circumference continues to increase.</p><p><b>Alternative approach.</b> Solve <span class=\"fl-inline\">d(rA_\\phi)/dr=rB_z</span> separately in the two regions. Regularity fixes the integration constant inside, and continuity of <span class=\"fl-inline\">rA_\\phi</span> fixes it outside. The exterior solution has <span class=\"fl-inline\">rA_\\phi=Ba^2/2</span>.</p>"
 },
 "FRQ-09": {
  "page": 41,
  "why": "<p><b>(a)</b> In a symmetric gauge <span class=\"fl-inline\">A_\\phi=\\Phi_B/(2\\pi r)</span>. The tangential component is constant on each individual circle, so</p><span class=\"fl-display\">\\oint\\mathbf A\\cdot d\\boldsymbol\\ell=2\\pi rA_\\phi=\\Phi_B.</span><p><b>(b)</b> The two exterior circles bound an annulus. The difference of their circulations equals the flux through this annulus, which vanishes because the magnetic field is zero there.</p><p><b>(c)</b> No. Adding <span class=\"fl-inline\">\\nabla\\psi</span> changes a closed integral by the final value of <span class=\"fl-inline\">\\psi</span> minus its initial value. For a single-valued function this is zero. A vanishing potential everywhere outside would force the nonzero circulation to vanish.</p><p><b>(d)</b> A finite solenoid has fringe and return fields. Two exterior loops may enclose different fluxes, with their difference set by the field through the intervening annulus.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Tangential potential, path length and linked flux.</li><li><b>(b)</b> Radius change, field-free annulus and constant flux.</li><li><b>(c)</b> Single-valued gauge, unchanged integral and contradiction for nonzero flux.</li><li><b>(d)</b> Return flux, loss of exact exterior cancellation and limits of ideal geometry.</li></ul><p><b>Check your reasoning.</b> A loop linking the solenoid cannot be contracted to a point while remaining in the ideal exterior.</p><p><b>Alternative approach.</b> Try <span class=\"fl-inline\">\\psi=-\\Phi_B\\phi/(2\\pi)</span> to cancel the exterior potential locally. One turn increases the angle by <span class=\"fl-inline\">2\\pi</span>, changing <span class=\"fl-inline\">\\psi</span> by <span class=\"fl-inline\">-\\Phi_B</span>. This identifies precisely why that local cancellation fails as a single-valued global choice.</p>"
 },
 "FRQ-10": {
  "page": 42,
  "why": "<p><b>(a)</b> In the laboratory take a long positively charged cylinder rotating about <span class=\"fl-inline\">+z</span> with angular speed <span class=\"fl-inline\">\\omega</span>. Its surface speed is <span class=\"fl-inline\">a\\omega</span>. The charge crossing an axial cut per second per unit length is <span class=\"fl-inline\">\\sigma a\\omega</span>. By the ideal solenoid result,</p><span class=\"fl-display\">K_\\phi=\\sigma a\\omega,\\qquad B_z=\\mu_0\\sigma a\\omega.</span><p><b>(b)</b> At radius <span class=\"fl-inline\">r</span> in the wire, <span class=\"fl-inline\">\\mathbf v=\\omega r\\hat{\\boldsymbol\\phi}</span>. Since <span class=\"fl-inline\">\\hat{\\boldsymbol\\phi}\\times\\hat{\\mathbf z}=\\hat{\\mathbf r}</span>, the magnetic force on positive charge is <b>outward</b>. Its magnitude is <span class=\"fl-inline\">q\\omega rB_z</span> for these signs.</p><p><b>(c)</b> In the ideal mobile-charge approximation the outer end becomes positive relative to the inner end. The resulting inward field cancels the magnetic drive along the wire. With <span class=\"fl-inline\">E_r=-\\omega rB_z</span> the potential rises toward the rim.</p><span class=\"fl-display\">V(a)-V(0)=-\\int_0^a E_r\\,dr=\\frac{\\omega B_z a^2}{2}.</span><p>This calculation neglects the inertia of the carriers and contact effects.</p><p><b>(d)</b> A rotating frame is accelerated. Different points have different instantaneous velocities, so no single inertial boost can set the whole apparatus at rest. A consistent description using local frames or rotating coordinates must account for those differences.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Surface speed, sheet current and interior field.</li><li><b>(b)</b> Rotation convention, ordered cross product and radial sign.</li><li><b>(c)</b> Charge displacement, opposing electric field and end polarity.</li><li><b>(d)</b> Acceleration, distinct local velocities and absence of a global boost.</li></ul><p><b>Check your reasoning.</b> For positive surface charge the azimuthal velocity crossed with the axial field points outward.</p><p><b>Alternative approach.</b> Reverse the rotation of both parts while keeping <span class=\"fl-inline\">\\sigma</span> fixed. The sheet current and <span class=\"fl-inline\">B_z</span> reverse, as does the wire velocity. The radial magnetic force is unchanged. Substitution gives a rim voltage <span class=\"fl-inline\">\\mu_0\\sigma\\omega^2a^3/2</span> even in the signed angular speed.</p>"
 },
 "FRQ-11": {
  "page": 43,
  "why": "<p><b>(a)</b> For a steady current <span class=\"fl-inline\">I</span> in a small closed circuit, take an origin near the loop. Let <span class=\"fl-inline\">\\mathbf R</span> locate the observer and <span class=\"fl-inline\">\\mathbf r'</span> the source element.</p><span class=\"fl-display\">\\mathbf A(\\mathbf R)=\\frac{\\mu_0 I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'}{|\\mathbf R-\\mathbf r'|}.</span><p><b>(b)</b> At large <span class=\"fl-inline\">R</span> the first two terms of the inverse distance are</p><span class=\"fl-display\">\\frac{1}{|\\mathbf R-\\mathbf r'|}\\simeq\\frac1R+\\frac{\\mathbf R\\cdot\\mathbf r'}{R^3}.</span><p>The first is constant around the loop. It multiplies <span class=\"fl-inline\">\\oint d\\boldsymbol\\ell'=\\mathbf0</span>, so there is no <span class=\"fl-inline\">1/R</span> term.</p><p><b>(c)</b> Define the oriented area <span class=\"fl-inline\">\\mathbf S=\\tfrac12\\oint\\mathbf r'\\times d\\boldsymbol\\ell'</span>. Integrating the derivative of <span class=\"fl-inline\">(\\mathbf R\\cdot\\mathbf r')\\mathbf r'</span> around the closed loop gives zero. Using this identity in the triple product yields</p><span class=\"fl-display\">\\oint(\\mathbf R\\cdot\\mathbf r')\\,d\\boldsymbol\\ell'=\\mathbf S\\times\\mathbf R.</span><p>The source thus enters through the magnetic moment <span class=\"fl-inline\">\\boldsymbol\\mu=I\\mathbf S</span>.</p><p><b>(d)</b> The numerator is linear in <span class=\"fl-inline\">R</span>, so a nonzero dipole term of the potential falls as <span class=\"fl-inline\">1/R^2</span>. Its curl falls as <span class=\"fl-inline\">1/R^3</span>. These leading terms apply for <span class=\"fl-inline\">R</span> much greater than every loop dimension.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Closed path, observation displacement and source weighting.</li><li><b>(b)</b> Common far term, directed integral and cancellation.</li><li><b>(c)</b> First correction, oriented area and magnetic moment.</li><li><b>(d)</b> Potential decay, field decay and large-distance condition.</li></ul><p><b>Check your reasoning.</b> The leading cancellation uses the vector displacement around the loop. Its perimeter is positive.</p><p><b>Alternative approach.</b> Shift the origin by <span class=\"fl-inline\">\\mathbf d</span> in the area integral. The extra term is <span class=\"fl-inline\">-\\mathbf d\\times\\oint d\\boldsymbol\\ell'/2=0</span>. The moment of a closed current loop therefore does not depend on which nearby point was chosen for the expansion.</p>"
 },
 "FRQ-12": {
  "page": 44,
  "why": "<p><b>(a)</b> Curl the fingers of the right hand with the current. The thumb gives the oriented surface normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. For enclosed area <span class=\"fl-inline\">S</span> the vector moment is <span class=\"fl-inline\">\\boldsymbol\\mu=IS\\hat{\\mathbf n}</span>.</p><p><b>(b)</b> The rectangle and disk have areas <span class=\"fl-inline\">ab</span> and <span class=\"fl-inline\">\\pi a^2</span>, respectively. Their moment magnitudes are</p><span class=\"fl-display\">\\mu_{\\rm rect}=Iab,\\qquad\\mu_{\\rm circ}=I\\pi a^2.</span><p>Both have units <span class=\"fl-inline\">\\mathrm{A\\,m^2}</span>.</p><p><b>(c)</b> Current reversal flips the vector. For unchanged orientation and current, doubling the area doubles its magnitude. Doubling every length changes both dimensions of the enclosed region, multiplying the moment by four.</p><p><b>(d)</b> Current times perimeter would have units of ampere meters. In a narrow rectangle, the opposing long sides almost coincide and their distant fields nearly cancel even when the perimeter remains large. The vanishing area captures that cancellation.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Current factor, oriented area and direction convention.</li><li><b>(b)</b> Rectangle, circle and units.</li><li><b>(c)</b> Current reversal, area doubling and linear-size doubling.</li><li><b>(d)</b> Dimensional check, area dependence and cancellation of segments.</li></ul><p><b>Check your reasoning.</b> Doubling a loop’s linear size quadruples its area.</p><p><b>Alternative approach.</b> Keep perimeter <span class=\"fl-inline\">P</span> fixed. A square encloses <span class=\"fl-inline\">P^2/16</span> and a circle encloses <span class=\"fl-inline\">P^2/(4\\pi)</span>. At the same current the circle has <span class=\"fl-inline\">4/\\pi</span> times the moment of the square, despite using the same length of wire.</p>"
 },
 "FRQ-13": {
  "page": 45,
  "why": "<p><b>(a)</b> For a moment <span class=\"fl-inline\">\\boldsymbol\\mu</span> at the origin the dipole term in the usual free-space potential is</p><span class=\"fl-display\">\\mathbf A=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\mathbf R}{R^3}.</span><p><b>(b)</b> With the moment along positive <span class=\"fl-inline\">z</span> the potential points in the azimuthal direction. The angle between moment and position is <span class=\"fl-inline\">\\theta</span>, so <span class=\"fl-inline\">A_\\phi=\\mu_0\\mu\\sin\\theta/(4\\pi R^2)</span>.</p><p><b>(c)</b> On the axis this potential vanishes in the chosen gauge. At small cylindrical radius <span class=\"fl-inline\">s</span> near a fixed nonzero <span class=\"fl-inline\">z</span>, it grows as <span class=\"fl-inline\">A_\\phi\\simeq Cs</span> with <span class=\"fl-inline\">C=\\mu_0\\mu/(4\\pi|z|^3)</span>. Thus <span class=\"fl-inline\">(1/s)d(sA_\\phi)/ds</span> tends to <span class=\"fl-inline\">2C</span>. The axial magnetic field is finite and nonzero.</p><p><b>(d)</b> At fixed angle the potential scales as <span class=\"fl-inline\">R^{-2}</span> and taking a curl introduces another inverse length, giving a field proportional to <span class=\"fl-inline\">R^{-3}</span>. Both reverse under current reversal.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Moment, cross-product order and distance power.</li><li><b>(b)</b> Azimuthal direction, angle factor and magnitude.</li><li><b>(c)</b> Vanishing axial potential, nearby variation and nonzero curl.</li><li><b>(d)</b> Potential scaling, field scaling and reversal check.</li></ul><p><b>Check your reasoning.</b> A derivative can be nonzero where the original function is zero.</p><p><b>Alternative approach.</b> Take a small circle of radius <span class=\"fl-inline\">s</span> around the axis at fixed <span class=\"fl-inline\">z\\ne0</span> in the far zone. Divide its circulation <span class=\"fl-inline\">2\\pi s A_\\phi</span> by <span class=\"fl-inline\">\\pi s^2</span>. As <span class=\"fl-inline\">s\\to0</span> this average axial field tends to <span class=\"fl-inline\">\\mu_0\\mu/(2\\pi|z|^3)</span>.</p>"
 },
 "FRQ-14": {
  "page": 46,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\mathbf F=\\mathbf R/R^3</span>. Away from the origin, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf F=0</span>. With constant moment, the curl of <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf F</span> is <span class=\"fl-inline\">-(\\boldsymbol\\mu\\cdot\\nabla)\\mathbf F</span>. Differentiate the numerator and <span class=\"fl-inline\">R^{-3}</span> separately to get</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0}{4\\pi R^3}\\big[3(\\boldsymbol\\mu\\cdot\\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu\\big].</span><p><b>(b)</b> On the positive moment axis the projection term gives <span class=\"fl-inline\">3\\boldsymbol\\mu</span>. Subtracting one moment leaves two, so <span class=\"fl-inline\">\\mathbf B=\\mu_0\\boldsymbol\\mu/(2\\pi R^3)</span>.</p><p><b>(c)</b> In the equatorial plane the projection is zero. The field is <span class=\"fl-inline\">-\\mu_0\\boldsymbol\\mu/(4\\pi R^3)</span>, opposite the moment and half the axial magnitude at the same distance.</p><p><b>(d)</b> Near a real loop the observation distance is comparable to the source size, so higher terms matter. The ideal expression also excludes <span class=\"fl-inline\">R=0</span> and cannot supply the internal field of an extended magnet.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Curl step, dipole tensor or vector form and source exclusion.</li><li><b>(b)</b> Axis projection, sign and coefficient.</li><li><b>(c)</b> Equatorial projection, direction and magnitude ratio.</li><li><b>(d)</b> Finite size, omitted multipoles and source-point restriction.</li></ul><p><b>Check your reasoning.</b> Keep the two observation radii equal when comparing axial and equatorial magnitudes.</p><p><b>Alternative approach.</b> For a moment along <span class=\"fl-inline\">z</span>, resolve the field into spherical components. In units of <span class=\"fl-inline\">\\mu_0\\mu/(4\\pi R^3)</span> they are <span class=\"fl-inline\">B_r=2\\cos\\theta</span> and <span class=\"fl-inline\">B_\\theta=\\sin\\theta</span>. At the equator the positive <span class=\"fl-inline\">\\hat{\\boldsymbol\\theta}</span> direction points toward <span class=\"fl-inline\">-z</span>, confirming the reversed field there.</p>"
 },
 "FRQ-15": {
  "page": 47,
  "why": "<p><b>(a)</b> In the source-free exterior the static electric and magnetic dipole fields both have zero divergence and zero curl. Their dipole symmetry and boundary condition at infinity select the same leading angular pattern and inverse-cube radial behavior.</p><p><b>(b)</b> An electric dipole moment comes from separated opposite charges. A magnetic loop moment comes from electric current circulating around an oriented area.</p><p><b>(c)</b> Magnetic poles label regions where the field leaves or enters a magnet. The return flux through the magnet still completes a divergence-free field. Cutting a bar produces smaller dipolar magnets.</p><p><b>(d)</b> Measure a circular loop’s axial field at several distances <span class=\"fl-inline\">z</span> starting well beyond its radius <span class=\"fl-inline\">a</span>. A pure dipole has constant <span class=\"fl-inline\">z^3B_z</span> on the positive axis. For an actual loop that product contains the factor <span class=\"fl-inline\">(1+a^2/z^2)^{-3/2}</span>. At <span class=\"fl-inline\">z=a</span> it is only about 35 percent of its far value, a clear test of the approximation.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Exterior equations, symmetry and radial dependence.</li><li><b>(b)</b> Separated charge, current loop and moment distinction.</li><li><b>(c)</b> Pole interpretation, return flux and absence of isolated magnetic sources.</li><li><b>(d)</b> Measurable profile, controllable distance and distinguishing prediction.</li></ul><p><b>Check your reasoning.</b> Agreement far away does not imply agreement near the circuit.</p><p><b>Alternative approach.</b> Compare axial readings at <span class=\"fl-inline\">z=a</span> and <span class=\"fl-inline\">z=2a</span> for a circular loop of radius <span class=\"fl-inline\">a</span>. A point dipole predicts a ratio of 8. The finite loop predicts <span class=\"fl-inline\">(5/2)^{3/2}\\simeq3.95</span>. Taking the ratio removes the current and any common multiplicative calibration error.</p>"
 },
 "FRQ-16": {
  "page": 48,
  "why": "<p><b>(a)</b> Let a narrow wire have tangent <span class=\"fl-inline\">\\hat{\\mathbf t}</span> and local cross-section <span class=\"fl-inline\">S</span>. Write <span class=\"fl-inline\">dV'=dS\\,d\\ell'</span> and integrate the tangent current density over that section. With <span class=\"fl-inline\">I=\\int_S j_\\parallel\\,dS</span>, the vector source per unit length is</p><span class=\"fl-display\">\\int_S\\mathbf j\\,dS=I\\hat{\\mathbf t}.</span><p>Multiplication by <span class=\"fl-inline\">d\\ell'</span> therefore replaces the volume source element by <span class=\"fl-inline\">I\\,d\\boldsymbol\\ell'</span>.</p><p><b>(b)</b> If the inverse-distance factor changes little across the section, evaluate it on the wire axis. A single circuit gives</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0 I}{4\\pi}\\oint_C\\frac{d\\boldsymbol\\ell'}{|\\mathbf r-\\mathbf r'|}.</span><p><b>(c)</b> For branches choose a path orientation on each one and add its line integral with the corresponding signed current. The current entering each junction must equal the current leaving in steady operation.</p><p><b>(d)</b> Near the wire, distances to different parts of the cross-section can differ substantially. A filament may predict a singular self-field. Restore the finite cross-section and its actual current distribution.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Tangent direction, volume element and integrated current.</li><li><b>(b)</b> Path integral, inverse distance and constant prefactor.</li><li><b>(c)</b> Signed orientations, branch sum and continuity.</li><li><b>(d)</b> Distance criterion, filament failure and finite-section correction.</li></ul><p><b>Check your reasoning.</b> Use a signed branch current with a chosen path orientation or orient each path along its current.</p><p><b>Alternative approach.</b> Divide a branch into filaments with currents <span class=\"fl-inline\">I_k</span>. When their tangents and inverse-distance weights agree, their contributions contain the common factor <span class=\"fl-inline\">\\sum_k I_k=I</span>. The approximation fails if the observer resolves the different distances to those filaments.</p>"
 },
 "FRQ-17": {
  "page": 49,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span> point from source to observer. For a smooth source at an exterior observation point the curl can be taken under the integral.</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0}{4\\pi}\\int\\nabla_{\\mathbf r}\\times\\left(\\frac{\\mathbf j(\\mathbf r')}{R}\\right)dV'.</span><p><b>(b)</b> The source distribution depends on <span class=\"fl-inline\">\\mathbf r'</span>. Holding that variable fixed in the observation derivative gives <span class=\"fl-inline\">\\nabla_{\\mathbf r}\\times\\mathbf j(\\mathbf r')=0</span>. The only derivative acts on <span class=\"fl-inline\">1/R</span>.</p><p><b>(c)</b> The product rule gives <span class=\"fl-inline\">\\nabla_{\\mathbf r}(1/R)\\times\\mathbf j</span>. The gradient is <span class=\"fl-inline\">-\\hat{\\mathbf R}/R^2</span>. Interchanging the cross-product factors cancels the minus sign.</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')\\times\\hat{\\mathbf R}}{R^2}\\,dV'.</span><p><b>(d)</b> Integrating over the narrow cross-section puts the directed current element first.</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'\\times\\hat{\\mathbf R}}{R^2}.</span><p>Reversing either the displacement convention or the cross-product order alone would reverse the predicted field.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Potential integral, observation curl and justified interchange.</li><li><b>(b)</b> Fixed source variable, derivative of current and remaining kernel.</li><li><b>(c)</b> Gradient sign, cross-product order and volume expression.</li><li><b>(d)</b> Cross-section integral, wire expression and reversal check.</li></ul><p><b>Check your reasoning.</b> Reversing both the displacement and cross-product order restores the original field.</p><p><b>Alternative approach.</b> Check the signs with one element directed along <span class=\"fl-inline\">+z</span> and an observation point along <span class=\"fl-inline\">+x</span> from it. The kernel gradient points toward <span class=\"fl-inline\">-x</span>. Both <span class=\"fl-inline\">(-\\hat{\\mathbf x})\\times\\hat{\\mathbf z}</span> and <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}</span> point along <span class=\"fl-inline\">+y</span>.</p>"
 },
 "FRQ-18": {
  "page": 50,
  "why": "<p><b>(a)</b> At source coordinate <span class=\"fl-inline\">z'</span> the current element is <span class=\"fl-inline\">d\\boldsymbol\\ell'=dz'\\hat{\\mathbf z}</span>. Subtract the source coordinates from those of the observer. The varying displacement and its length are</p><span class=\"fl-display\">\\mathbf R=s\\hat{\\mathbf x}-z'\\hat{\\mathbf z},\\qquad R=\\sqrt{s^2+z'^2}.</span><p><b>(b)</b> The direction follows from <span class=\"fl-inline\">\\hat{\\mathbf z}\\times(s\\hat{\\mathbf x}-z'\\hat{\\mathbf z})=s\\hat{\\mathbf y}</span>. Each element contributes in the same positive azimuthal direction.</p><p><b>(c)</b> Substitute in the Biot–Savart integral and use the antiderivative shown here.</p><span class=\"fl-display\">\\begin{aligned}B&amp;=\\frac{\\mu_0 I}{4\\pi}\\int_{z_1}^{z_2}\\frac{s\\,dz'}{(s^2+z'^2)^{3/2}}\\\\&amp;=\\frac{\\mu_0 I}{4\\pi s}\\left[\\frac{z'}{\\sqrt{s^2+z'^2}}\\right]_{z_1}^{z_2}.\\end{aligned}</span><p>With signed endpoint angles <span class=\"fl-inline\">\\alpha_i=\\arctan(z_i/s)</span> measured from the perpendicular, the bracket is <span class=\"fl-inline\">\\sin\\alpha_2-\\sin\\alpha_1</span>. When the endpoints straddle the perpendicular, this equals the sum of the sines of the two positive angle magnitudes.</p><p><b>(d)</b> As the endpoints recede in opposite directions, the bracket tends to two and <span class=\"fl-inline\">B=\\mu_0 I/(2\\pi s)</span>. A real steady circuit has a return path. Its contribution can be neglected here only when it is sufficiently remote or otherwise negligible.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Coordinates, perpendicular distance and varying separation.</li><li><b>(b)</b> Current direction, cross product and common azimuth.</li><li><b>(c)</b> Integrand, antiderivative and consistent endpoint angles.</li><li><b>(d)</b> Two endpoint limits, infinite-wire field and return current.</li></ul><p><b>Check your reasoning.</b> Use a difference for signed angles. A sum of positive sines works when the perpendicular falls between the endpoints.</p><p><b>Alternative approach.</b> Substitute <span class=\"fl-inline\">z'=s\\tan\\alpha</span> before integrating. The geometric factor becomes <span class=\"fl-inline\">\\cos\\alpha\\,d\\alpha/s</span>. If both endpoints are on the positive side, the sine terms must be subtracted. Bringing the endpoints together then sends the field to zero.</p>"
 },
 "FRQ-19": {
  "page": 51,
  "why": "<p><b>(a)</b> At the center of a circular loop of radius <span class=\"fl-inline\">a</span>, every current element is perpendicular to the displacement to the center. All contributions point along the same axis. Integrate the total length to get</p><span class=\"fl-display\">B(0)=\\frac{\\mu_0 I}{4\\pi a^2}(2\\pi a)=\\frac{\\mu_0 I}{2a}.</span><p><b>(b)</b> At a point on the axis, elements across a diameter produce opposite transverse components. Their axial components are equal and add.</p><p><b>(c)</b> The distance <span class=\"fl-inline\">R=\\sqrt{a^2+z^2}</span> is constant around the loop, and the axial projection of each field contribution gives a factor <span class=\"fl-inline\">a/R</span>. Therefore</p><span class=\"fl-display\">B_z=\\frac{\\mu_0 I(2\\pi a)}{4\\pi R^2}\\frac aR=\\frac{\\mu_0 Ia^2}{2(a^2+z^2)^{3/2}}.</span><p>Setting <span class=\"fl-inline\">z=0</span> recovers the central field.</p><p><b>(d)</b> For <span class=\"fl-inline\">z\\gg a</span> the denominator approaches <span class=\"fl-inline\">2z^3</span>. With <span class=\"fl-inline\">\\mu=I\\pi a^2</span> the result becomes <span class=\"fl-inline\">\\mu_0\\mu/(2\\pi z^3)</span>, exactly the axial dipole field.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Center geometry, integrated length and center field.</li><li><b>(b)</b> Opposite elements, transverse cancellation and axial addition.</li><li><b>(c)</b> Constant distance, projection factor and center limit.</li><li><b>(d)</b> Large-distance expansion, loop moment and dipole comparison.</li></ul><p><b>Check your reasoning.</b> Each field contribution must be projected onto the axis before the magnitudes are added.</p><p><b>Alternative approach.</b> Normalize the field by its central value. The ratio is <span class=\"fl-inline\">[1+(z/a)^2]^{-3/2}</span>, independent of current. It equals <span class=\"fl-inline\">1/(2\\sqrt2)</span> at one radius and tends to <span class=\"fl-inline\">(a/z)^3</span> at large positive <span class=\"fl-inline\">z</span>.</p>"
 },
 "FRQ-20": {
  "page": 52,
  "why": "<p><b>(a)</b> For uniform <span class=\"fl-inline\">\\mathbf B</span> take <span class=\"fl-inline\">\\mathbf A=\\mathbf B\\times\\mathbf r/2</span> and check its curl. A long isolated straight wire has enough symmetry for Ampère's law. For a loop outside an ideal infinite solenoid, circulation of <span class=\"fl-inline\">\\mathbf A</span> directly gives the linked flux. Far from a small current loop the leading dipole term suffices if its moment is nonzero. At a circular loop's center, the Biot–Savart integrand has constant distance and a common direction.</p><p><b>(b)</b> Comparing the value of <span class=\"fl-inline\">\\mathbf A</span> at a point across gauges cannot test whether two fields agree. Compare curls or closed circulations. In the wire integral, define <span class=\"fl-inline\">\\mathbf R=\\mathbf r-\\mathbf r'</span> from source to observer. Reversing <span class=\"fl-inline\">\\mathbf R</span> alone reverses <span class=\"fl-inline\">d\\boldsymbol\\ell'\\times\\mathbf R</span> and the predicted field.</p><p><b>(c)</b> A loop encircling an ideal infinite solenoid cannot be spanned by a surface wholly in the field-free exterior. Setting the potential to zero everywhere outside would lose its circulation. Near a current loop, higher terms in the far-field expansion can be important. For example, the exact central field <span class=\"fl-inline\">\\mu_0 I/(2a)</span> is finite where a point-dipole formula would diverge.</p><p><b>(d)</b> Identify steady currents, return paths, observation and source coordinates, gauge and boundary conditions. Use only established symmetries. Check the cross-product order and units, <span class=\"fl-inline\">\\mathrm{T\\,m}</span> for potential and <span class=\"fl-inline\">\\mathrm T</span> for field. Reverse the current, examine both distance limits, and compare a curl or circulation with an independent flux or current.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> All five situations, suitable methods and symmetry or scale justification.</li><li><b>(b)</b> Gauge-dependent quantity, displacement definition and sign consequence.</li><li><b>(c)</b> Linked flux, loop size and domain of the dipole limit.</li><li><b>(d)</b> Source assumptions, units and direction and independent limiting test.</li></ul><p><b>Check your reasoning.</b> A valid method can give a misleading result outside its geometric or distance assumptions.</p><p><b>Alternative approach.</b> Check the gauge for the uniform field by integrating around a small rectangle. Each opposite edge pair supplies half the flux. The total is <span class=\"fl-inline\">\\mathbf B\\cdot\\mathbf S</span> for oriented area <span class=\"fl-inline\">\\mathbf S</span>, independent of where the rectangle is placed.</p>"
 }
});
