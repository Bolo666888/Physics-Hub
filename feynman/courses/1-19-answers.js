Feynman.add('1-19', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>The replacement point must have the same first moment as the original group. Write the total mass <span class=\"fl-inline\">M=\\sum_i m_i</span> and set <span class=\"fl-inline\">M\\mathbf R=\\sum_i m_i\\mathbf r_i</span>. Dividing by <span class=\"fl-inline\">M</span> gives</p><span class=\"fl-display\">\\mathbf R=\\sum_i \\frac{m_i}{M}\\,\\mathbf r_i.</span><p>The weights sum to one. If all the particles sit at one position, the replacement point lies there too.</p>",
  "other": {
   "A": "<p>Equal weights work for equal masses. For two unequal masses at different positions this gives the midpoint, even though the center should be closer to the heavier one.</p>",
   "C": "<p>Particle count is dimensionless. The numerator still has dimensions of mass times length after division by <span class=\"fl-inline\">N</span>.</p>",
   "D": "<p>This multiplies the first moment by a second mass factor. It would make the calculated position scale as the square of a common rescaling of all masses.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The ring's first moment vanishes by symmetry. Its mass still enters the denominator when the bead is included.</p><span class=\"fl-display\">X=\\frac{M(0)+(M/3)R}{M+M/3}=\\frac R4.</span><p>The bead shifts the center toward the rim. The result is in empty space, as is the center of the bare ring.</p>",
  "other": {
   "A": "<p>Opposite pieces of the bare ring balance at zero. The bead supplies a positive first moment with no partner on the other side.</p>",
   "B": "<p>This divides the bead's moment by the mass of the ring alone. The bead also contributes to the combined mass.</p>",
   "C": "<p>The distributed mass still counts in the denominator. Placing the entire mass at the bead would overstate the first moment.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>Group the particles by part <span class=\"fl-inline\">j</span>. Define each part's mass <span class=\"fl-inline\">M_j</span> and center <span class=\"fl-inline\">\\mathbf R_j</span> using the same coordinate system.</p><span class=\"fl-display\">\\sum_{i\\in j}m_i\\mathbf r_i=M_j\\mathbf R_j</span><p>Adding over parts and dividing by the total mass gives</p><span class=\"fl-display\">\\mathbf R=\\frac{\\sum_j M_j\\mathbf R_j}{\\sum_j M_j}.</span><p>Each group contributes exactly its original mass and its vector first moment.</p>",
  "other": {
   "B": "<p>The center of a heavy part must have greater weight than the center of a light one. Equal weights would give an average over parts.</p>",
   "C": "<p>A dense motor near one end can shift the first moment without changing the outer dimensions of its box.</p>",
   "D": "<p>The direction of the displacement matters. Points on opposite ends of a diameter have the same distance and opposite moments.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Both halves have equal area. If the left has mass <span class=\"fl-inline\">m</span>, the right has mass <span class=\"fl-inline\">2m</span>. The half-plate centers are at <span class=\"fl-inline\">-a/2</span> and <span class=\"fl-inline\">+a/2</span>.</p><span class=\"fl-display\">X=\\frac{m(-a/2)+2m(a/2)}{3m}=\\frac a6.</span><p>The shift to the right lies between the dividing line and the center of the heavier half.</p>",
  "other": {
   "A": "<p>The outline is symmetric. The mass distribution fails the reflection test because the two half-plates have different densities.</p>",
   "B": "<p>This is the result of putting the denser half on the left. The heavier side here has positive <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>Each half acts at its own midpoint, a distance <span class=\"fl-inline\">a/2</span> from the dividing line. Using the outer edges as the centers doubles the shift.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>With the same gravitational acceleration <span class=\"fl-inline\">\\mathbf g</span> for every element, the total weight is <span class=\"fl-inline\">M\\mathbf g</span>. Factor the common field out of the moment sum.</p><span class=\"fl-display\">\\sum_i\\mathbf r_i\\times m_i\\mathbf g</span><span class=\"fl-display\">=\\left(\\sum_i m_i\\mathbf r_i\\right)\\times\\mathbf g</span><span class=\"fl-display\">=\\mathbf R_{\\rm CM}\\times M\\mathbf g</span><p>The weight through the mass center therefore reproduces both the force and its moment. A varying field can prevent this factorization.</p>",
  "other": {
   "A": "<p>A spherical shell can enclose an uneven mass distribution. If the field varies across it, its individual weights need different gravitational factors.</p>",
   "B": "<p>A clamp can keep an object stationary even while balancing an extra torque from a varying gravitational field.</p>",
   "D": "<p>Equal masses at different heights can experience different weights in a field with a gradient. Density alone cannot remove that difference.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>Multiply each position by its mass, then divide the sum by the total mass. The mass at the origin contributes to the denominator even though its first moment is zero.</p><span class=\"fl-display\">X=\\frac{m(0)+3m(4a)}{m+3m}=3a.</span><p>The distances to the masses are <span class=\"fl-inline\">3a</span> and <span class=\"fl-inline\">a</span>, so their moments about <span class=\"fl-inline\">X</span> balance.</p>",
  "other": {
   "B": "<p><i>a</i> would place the center closer to the lighter mass.</p>",
   "C": "<p><i>2a</i> is the unweighted midpoint and ignores the <i>3:1</i> mass ratio.</p>",
   "D": "<p>The center approaches but does not equal <i>4a</i> while the left mass remains nonzero.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>Think of replacing the missing piece. The remaining plate and the piece together must have the original zero first moment.</p><span class=\"fl-display\">(M-m)X+ma=0</span><span class=\"fl-display\">X=-\\frac{ma}{M-m}</span><p>The center moves left. Taking <span class=\"fl-inline\">m</span> to zero brings the result continuously back to the original center.</p>",
  "other": {
   "A": "<p>A positive first moment would come from adding material on the right. Cutting it out leaves a negative first moment.</p>",
   "B": "<p>The hole has no mass now, but the removed material supplied a positive moment to the original balanced plate.</p>",
   "C": "<p>This subtracts the correct first moment but still uses the mass of the whole plate to normalize it.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>The support must supply an upward force equal to the weight. Let <span class=\"fl-inline\">x_R</span> be the horizontal coordinate of the support resultant in a cross section. Torque balance requires</p><span class=\"fl-display\">Mg(x_R-X_{\\rm CM})=0.</span><p>The same argument holds for the other horizontal coordinate. Nonnegative contact pressures can place the resultant only in the convex hull of the contacts. Reaching its edge is the tipping threshold.</p>",
  "other": {
   "A": "<p>About the nearest edge the weight would tip the object outward. An upward support force inside the patch cannot oppose that moment.</p>",
   "C": "<p>The pressure can redistribute across the patch. The resultant can move toward an edge before the object tips.</p>",
   "D": "<p>The resultant is located by the first moment of all contact pressures. Its location can differ from the pressure maximum.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>The line density is <span class=\"fl-inline\">M/(2a)</span>. Integrating the first moment gives exactly the moment of the proposed point.</p><span class=\"fl-display\">\\int_0^{2a}x\\frac{M}{2a}\\,dx=Ma.</span><p>In the second moment the integrand is proportional to <span class=\"fl-inline\">x^2</span>. Its average is sensitive to how widely the mass is spread around <span class=\"fl-inline\">a</span>, information that the point has lost.</p>",
  "other": {
   "B": "<p>The point mass then lies on the axis and contributes zero inertia. The original rod has mass at nonzero distances.</p>",
   "C": "<p>The point gives <span class=\"fl-inline\">Ma^2</span>. The full rod gives <span class=\"fl-inline\">M(2a)^2/3</span>, which includes its spread around the midpoint.</p>",
   "D": "<p>The point at the midpoint has zero speed in this rotation. The original rod's ends move and carry kinetic energy.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 5,
  "why": "<p>Accelerations measured on rotating axes include effects from the moving basis. For constant <span class=\"fl-inline\">\\boldsymbol\\Omega</span> about a fixed origin, summing the Coriolis terms gives</p><span class=\"fl-display\">\\mathbf F_{\\rm Cor}=-2M\\boldsymbol\\Omega\\times\\mathbf V'_{\\rm CM}.</span><p>The centrifugal term similarly depends on <span class=\"fl-inline\">\\mathbf R_{\\rm CM}</span>. These additional forces enter the rotating-frame equation even when the physical external force is zero. Their torques can still depend on the individual positions and velocities.</p>",
  "other": {
   "A": "<p>Mass remains defined in noninertial coordinates.</p>",
   "B": "<p>The weighted position definition remains usable.</p>",
   "C": "<p>Gravity does not generally vanish under coordinate rotation.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 5,
  "why": "<p>A slice of length <span class=\"fl-inline\">dx</span> contributes mass <span class=\"fl-inline\">dm=\\lambda(x)\\,dx</span> and moment <span class=\"fl-inline\">x\\,dm</span>. Divide the summed moment by the summed mass.</p><span class=\"fl-display\">X=\\frac{\\int_0^L x\\lambda(x)\\,dx}{\\int_0^L\\lambda(x)\\,dx}</span><p>For example, <span class=\"fl-inline\">\\lambda(x)=\\lambda_0(1+x/L)</span> gives <span class=\"fl-inline\">M=3\\lambda_0 L/2</span> and first moment <span class=\"fl-inline\">5\\lambda_0L^2/6</span>, so <span class=\"fl-inline\">X=5L/9</span>. The denser right end moves the center beyond halfway.</p>",
  "other": {
   "A": "<p>This gives <span class=\"fl-inline\">L/2</span> for any rod. A heavy coating on one end would shift the mass center while leaving this length average fixed.</p>",
   "B": "<p>Mass divided by the first moment has units of inverse length. The coordinate must have units of length.</p>",
   "D": "<p>This weights each mass element by an extra factor of position. Even for a uniform rod it predicts <span class=\"fl-inline\">2L/3</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>With uniform surface density use areas as weights. Let <span class=\"fl-inline\">A_0</span> be the original area, <span class=\"fl-inline\">A_1,A_2</span> the cutouts and <span class=\"fl-inline\">A_c</span> their common part. Apply the same signs to the area and to the first moment.</p><span class=\"fl-display\">A=A_0-A_1-A_2+A_c</span><span class=\"fl-display\">AX=A_0X_0-A_1X_1-A_2X_2+A_cX_c</span><p>Divide by <span class=\"fl-inline\">A</span> and repeat with <span class=\"fl-inline\">Y</span>. The common part has net coefficient <span class=\"fl-inline\">-1-1+1=-1</span>, exactly one removal.</p>",
  "other": {
   "A": "<p>Each subtraction removes the common region. Stopping there would remove that region twice from both the mass and its moment.</p>",
   "C": "<p>The denominator must equal the remaining area, and the overlap requires a correction in the numerator as well.</p>",
   "D": "<p>That corrects the mass but leaves the overlap's first moment subtracted twice unless it happens to vanish.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 6,
  "why": "<p>By similar triangles a horizontal strip has width <span class=\"fl-inline\">b(1-y/H)</span>. Its lateral offset does not affect its height moment. Integrate from the base upward.</p><span class=\"fl-display\">A=\\int_0^H b(1-y/H)\\,dy=\\frac{bH}{2}</span><span class=\"fl-display\">A\\bar y=\\int_0^H yb(1-y/H)\\,dy=\\frac{bH^2}{6}</span><p>Division gives <span class=\"fl-inline\">\\bar y=H/3</span>. This fixes the height of the centroid. For a scalene triangle the centroid generally lies off the altitude line.</p>",
  "other": {
   "A": "<p>That is the vertical drop from the top vertex to the centroid. The question measures upward from the base.</p>",
   "B": "<p>Equal vertical thicknesses do not contain equal areas. The strips near the base are wider.</p>",
   "C": "<p>At height <span class=\"fl-inline\">y</span> the strip length decreases linearly as <span class=\"fl-inline\">1-y/H</span>. A squared taper would give <span class=\"fl-inline\">H/4</span> but describes a different shape.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>An area element <span class=\"fl-inline\">\\mathrm dA</span> at distance <span class=\"fl-inline\">r</span> sweeps out the volume <span class=\"fl-inline\">2\\pi r\\,\\mathrm dA</span>. Since the generating region stays on one side, the contributions can be added without overlap.</p><span class=\"fl-display\">V=2\\pi\\int_A r\\,\\mathrm dA=(2\\pi d)A.</span><p>The centroid distance is the area-weighted mean radius <span class=\"fl-inline\">d=A^{-1}\\int_A r\\,\\mathrm dA</span>. As a check, a rectangle of height <span class=\"fl-inline\">h</span> spanning radii <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span> has centroid distance <span class=\"fl-inline\">(a+b)/2</span>. Multiplying the centroid path by <span class=\"fl-inline\">h(b-a)</span> gives <span class=\"fl-inline\">\\pi h(b^2-a^2)</span>, the volume of the annular cylinder.</p>",
  "other": {
   "B": "<p>A point at radius <span class=\"fl-inline\">d</span> travels <span class=\"fl-inline\">2\\pi d</span> in a full turn. The length <span class=\"fl-inline\">\\pi d</span> covers only half that path.</p>",
   "C": "<p>Different elements travel different distances. Assigning the outer radius to every element overcounts the inner shells.</p>",
   "D": "<p>The swept volume depends linearly on distance. An average of squared distances would be appropriate for a second moment.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 6,
  "why": "<p>An element of length <span class=\"fl-inline\">ds</span> at radius <span class=\"fl-inline\">r</span> sweeps a narrow band of area <span class=\"fl-inline\">2\\pi r\\,ds</span>. Add the bands and identify the length-weighted mean radius <span class=\"fl-inline\">d_s</span>.</p><span class=\"fl-display\">S=2\\pi\\int r\\,ds=2\\pi d_s\\,s</span><p>For a wire of uniform line density this is exactly the distance of the wire's center of mass from the axis.</p>",
  "other": {
   "A": "<p>This weights points by filled area. A surface built from a curve must weight its elements by length.</p>",
   "B": "<p>Both endpoints of a semicircle are on its diameter, yet the arc sweeps a sphere of positive area when turned about that diameter.</p>",
   "D": "<p>A semicircle's halfway point is at distance <span class=\"fl-inline\">R</span> from its diameter. The rest of the wire is closer, so its mean distance is smaller.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 6,
  "why": "<p>Rotate the filled semicircle about its diameter to make a sphere. Pappus's theorem multiplies the area by the distance traveled by its centroid.</p><span class=\"fl-display\">\\frac43\\pi R^3=(2\\pi\\bar y)\\frac{\\pi R^2}{2}.</span><p>Solving gives <span class=\"fl-inline\">\\bar y=4R/(3\\pi)</span>. Using the boundary arc would give a surface area and the centroid of a wire.</p>",
  "other": {
   "B": "<p><i>2R/π</i> is the centroid distance for a semicircular wire.</p>",
   "C": "<p>The area is more concentrated near the diameter than this midpoint guess implies.</p>",
   "D": "<p>This distance would sweep out <span class=\"fl-inline\">\\pi R^3</span>, only three quarters of the sphere's volume.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 7,
  "why": "<p>Revolve the wire about the diameter to form a sphere's surface. Revolve the half-disk to form its volume. The two centroid heights are</p><span class=\"fl-display\">d_s=\\frac{4\\pi R^2}{2\\pi(\\pi R)}=\\frac{2R}{\\pi},</span><span class=\"fl-display\">d_A=\\frac{4\\pi R^3/3}{2\\pi(\\pi R^2/2)}=\\frac{4R}{3\\pi}.</span><p>Their ratio is <span class=\"fl-inline\">3/2</span>. The wire places every element at the outer radius, while the filled half-disk also weights arcs closer to the center.</p>",
  "other": {
   "A": "<p>This puts the wire closer to the diameter. The filled half-disk includes smaller radii with the same range of polar angles.</p>",
   "C": "<p>Their common reflection symmetry places both centers on the same line. It does not fix the height along that line.</p>",
   "D": "<p>Both height formulas contain the same factor <span class=\"fl-inline\">1/\\pi</span>, which cancels in the ratio.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 7,
  "why": "<p>At rest, the weight must have zero moment about the suspension point. If <span class=\"fl-inline\">\\ell</span> is the horizontal offset of the center from the plumb line,</p><span class=\"fl-display\">Mg\\ell=0,\\qquad \\ell=0.</span><p>Each suspension therefore gives a line on the plate. Two nonparallel lines locate a candidate center. A third gives an independent test for sticking or measurement error.</p>",
  "other": {
   "A": "<p>One line fixes a direction through the center. The extent of material along it cannot specify the mass-weighted distance.</p>",
   "B": "<p>Small angular errors can move the intersection a long distance when the lines are nearly parallel.</p>",
   "D": "<p>A joining segment has no necessary relation to gravity. The relevant line is the vertical in each settled orientation.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 7,
  "why": "<p>The signed distances on opposite sides cancel. Replacing them by absolute values would instead count the same sphere twice. Use just one half-disk. Its diameter is a boundary and its centroid is <span class=\"fl-inline\">4R/(3\\pi)</span> from that line.</p><span class=\"fl-display\">V=2\\pi\\left(\\frac{4R}{3\\pi}\\right)\\left(\\frac{\\pi R^2}{2}\\right)=\\frac{4\\pi R^3}{3}</span><p>This is the volume of the union swept out by either half.</p>",
  "other": {
   "A": "<p>The disk's area centroid remains at its geometric center regardless of the choice of rotation axis.</p>",
   "B": "<p>Both halves have equal positive area. It is their signed first moments about the diameter that cancel.</p>",
   "C": "<p>Only points on the diameter have zero radius. Points near the rim can trace large circles.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 7,
  "why": "<p>At fixed <span class=\"fl-inline\">x</span> the strip has area <span class=\"fl-inline\">f(x)\\,dx</span>. Integrate height against the little area <span class=\"fl-inline\">dy\\,dx</span> before dividing by the strip's area.</p><span class=\"fl-display\">dQ_x=dx\\int_0^{f(x)}y\\,dy=\\frac{f(x)^2}{2}\\,dx</span><span class=\"fl-display\">y_{\\rm strip}=\\frac{dQ_x}{dA}=\\frac{f(x)}2</span><p>For the full region add the moments of the strips and divide by total area. Taller strips carry correspondingly greater weight.</p>",
  "other": {
   "B": "<p>This is the strip's top edge. Placing the strip there doubles its first moment.</p>",
   "C": "<p>The bottom edge has zero height but the rest of the strip has positive height and contributes a positive first moment.</p>",
   "D": "<p>This height would follow if the density within the strip grew in proportion to <span class=\"fl-inline\">y</span>. The specified strip is uniform.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 8,
  "why": "<p>Take the opposite side as the base. The centroid is at height <span class=\"fl-inline\">H/3</span> and lies on the median because the midpoints of all strips parallel to the base lie on <span class=\"fl-inline\">AD</span>.</p><span class=\"fl-display\">\\frac{GD}{AD}=\\frac{H/3}{H}=\\frac13</span><p>Thus <span class=\"fl-inline\">AG=2AD/3</span> and <span class=\"fl-inline\">AG:GD=2:1</span>. Comparing the height fractions works even when the median is slanted.</p>",
  "other": {
   "A": "<p>The midpoint of the median lies halfway in height. The wide portion near the base draws the centroid farther down the median.</p>",
   "C": "<p>This would leave only one quarter of the total height above the base. A triangular area has centroid height <span class=\"fl-inline\">H/3</span>.</p>",
   "D": "<p>This is the reverse ratio <span class=\"fl-inline\">GD:AG</span>. Starting from the vertex gives the longer segment first.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 8,
  "why": "<p>The filled semicircle sweeps the sphere once. Divide the generated volume by the generating area to obtain the circumference traced by the centroid.</p><span class=\"fl-display\">2\\pi d=\\frac{4\\pi R^3/3}{\\pi R^2/2}=\\frac{8R}{3}</span><p>The required distance is therefore <span class=\"fl-inline\">d=4R/(3\\pi)</span>, smaller than half the radius.</p>",
  "other": {
   "B": "<p>Both half-disks would sweep the same sphere. Doubling the generating area here halves the inferred centroid distance.</p>",
   "C": "<p>This gives the centroid distance for the curved wire, which differs from the area centroid requested.</p>",
   "D": "<p>This quotient gives the distance traveled by the centroid in a full revolution. Divide by <span class=\"fl-inline\">2\\pi</span> to recover the radius.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 8,
  "why": "<p>Rotate the distribution rigidly at angular speed <span class=\"fl-inline\">\\omega</span>. An element has speed <span class=\"fl-inline\">\\omega r_\\perp</span>, so its kinetic energy is</p><span class=\"fl-display\">dK=\\tfrac12\\omega^2r_\\perp^2\\,dm.</span><p>Adding the energies and comparing with <span class=\"fl-inline\">K=I\\omega^2/2</span> identifies <span class=\"fl-inline\">I=\\int r_\\perp^2\\,dm</span> with units <span class=\"fl-inline\">\\mathrm{kg\\,m^2}</span>.</p>",
  "other": {
   "A": "<p>A single power gives units of mass times length. The energy of a rotating element depends on the square of the distance.</p>",
   "B": "<p>This squares the mean distance. Masses at unequal radii have a larger mean square than the square of their mean.</p>",
   "D": "<p>This integral weights by volume. For a material of density <span class=\"fl-inline\">\\rho</span> each small volume must contribute <span class=\"fl-inline\">\\rho\\,dV</span> of mass.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 8,
  "why": "<p>A point mass contributes <span class=\"fl-inline\">I=mr_\\perp^2</span>, where <span class=\"fl-inline\">r_\\perp</span> is its perpendicular distance to the axis. The mass stays fixed, so doubling the distance gives</p><span class=\"fl-display\">I'=m(2r_\\perp)^2=4I.</span><p>This scaling applies to that mass alone. Other masses left in place keep their original contributions.</p>",
  "other": {
   "A": "<p>At fixed mass the squared distance increases. An inverse dependence would assign the largest inertia to material near the axis.</p>",
   "B": "<p>Doubling distance doubles speed at a fixed spin rate. Squaring the speed for the energy multiplies the contribution by four.</p>",
   "C": "<p>The mass is unchanged, but its location enters the inertia through the squared lever arm.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 9,
  "why": "<p>Measure the distance to the axis, which is constant around this ring. Therefore the factor <span class=\"fl-inline\">R^2</span> can be taken outside the integral.</p><span class=\"fl-display\">I=\\int R^2\\,dm=R^2\\int dm=MR^2</span><p>Even redistributing mass along the same ideal rim would leave this particular moment unchanged.</p>",
  "other": {
   "A": "<p>This is the inertia of a uniform filled disk about its normal axis. It also describes the ring about a diameter, a different axis.</p>",
   "B": "<p>This is the solid sphere coefficient about a diameter. Much of that sphere lies closer to the axis than the rim of the ring.</p>",
   "D": "<p>On a spherical shell the polar regions have a shorter lever arm than the equator. Every element of this circular ring is at radius <span class=\"fl-inline\">R</span>.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 9,
  "why": "<p>Write the surface density as <span class=\"fl-inline\">\\sigma=M/(\\pi R^2)</span>. An annulus of width <span class=\"fl-inline\">dr</span> has area <span class=\"fl-inline\">2\\pi r\\,dr</span> and contributes <span class=\"fl-inline\">r^2</span> times its mass.</p><span class=\"fl-display\">I=2\\pi\\sigma\\int_0^R r^3\\,dr</span><span class=\"fl-display\">=\\frac{\\pi\\sigma R^4}{2}=\\frac{MR^2}{2}</span><p>The factor of <span class=\"fl-inline\">r</span> from the annulus area is essential. A disk of uniform surface density has more mass per unit radius near its rim.</p>",
  "other": {
   "A": "<p>A hoop with all the mass on the rim gives this value. Each interior ring of the disk contributes less per unit mass.</p>",
   "C": "<p>This is the inertia about a diameter in the plane. Here you need the sum for two perpendicular diameters.</p>",
   "D": "<p>This follows from weighting radial intervals equally. Annuli of the same width grow in area in proportion to their radius.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>Use a coordinate measured from the midpoint and line density <span class=\"fl-inline\">M/L</span>. Reflection symmetry lets us integrate one half and double it.</p><span class=\"fl-display\">I=2\\frac ML\\int_0^{L/2}x^2\\,dx</span><span class=\"fl-display\">=2\\frac ML\\frac{(L/2)^3}{3}=\\frac{ML^2}{12}</span><p>The answer is one quarter of the end-axis value, as expected when each half has half the original length.</p>",
  "other": {
   "B": "<p>This would follow by integrating from zero to <span class=\"fl-inline\">L</span> with distance measured from an end, placing the pivot at that end.</p>",
   "C": "<p>This puts all the mass at distance <span class=\"fl-inline\">L/2</span>, the largest distance reached by the ends. The inner segments contribute less.</p>",
   "D": "<p>This is the contribution of one half of the rod. Negative coordinates on the other half give equal positive squared distances.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 9,
  "why": "<p>Take the center as origin and move the axis by <span class=\"fl-inline\">d</span> in the <span class=\"fl-inline\">x</span> direction. The new squared distance is <span class=\"fl-inline\">(x-d)^2+y^2</span>. Integrating term by term gives</p><span class=\"fl-display\">I=I_{\\rm CM}-2d\\int x\\,dm+Md^2.</span><p>The first moment is zero by the definition of the mass center. Only the positive quadratic correction survives.</p>",
  "other": {
   "A": "<p>This would decrease inertia when moving away from the center and could even make it negative for a sufficiently distant axis.</p>",
   "B": "<p>The factor two multiplies the term linear in the offset when a square is expanded. That term averages to zero at the mass center.</p>",
   "C": "<p>The added term would have units of mass times length, while both inertias have units of mass times length squared.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 9,
  "why": "<p>For axes at signed offsets <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">a+d</span> along the same line of shifts from the central axis, apply the parallel-axis theorem to each.</p><span class=\"fl-display\">I_2-I_1=M[(a+d)^2-a^2]</span><span class=\"fl-display\">=2Mad+Md^2</span><p>Starting at <span class=\"fl-inline\">a=0</span> removes the cross term. Merely knowing that two axes are parallel is insufficient.</p>",
  "other": {
   "A": "<p>In a uniform plate two symmetrically placed edge axes can have equal inertia at nonzero separation. Adding <span class=\"fl-inline\">Md^2</span> would contradict that symmetry.</p>",
   "B": "<p>A planar body still has a cross term if the starting axis is displaced from the center. Flatness does not remove that term.</p>",
   "D": "<p>The inequality alone gives no magnitude. Shifts from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">2a</span> from the center add <span class=\"fl-inline\">3Ma^2</span>, even though the separation is only <span class=\"fl-inline\">a</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">d</span> measure the perpendicular displacement from the parallel axis through the center of mass. The difference is a nonnegative square.</p><span class=\"fl-display\">I(d)-I_{\\rm CM}=Md^2\\ge0</span><p>Equality requires <span class=\"fl-inline\">d=0</span>. This minimum is taken with direction fixed. Changing the direction can change even the central inertia.</p>",
  "other": {
   "A": "<p>For a sphere a tangent is one radius from the central parallel axis and adds <span class=\"fl-inline\">MR^2</span> to its moment.</p>",
   "C": "<p>A small dense inclusion can be far from the mass center. The full integral over the body decides the minimum.</p>",
   "D": "<p>A line can stay inside the body while moving away from the center. Even a small perpendicular shift <span class=\"fl-inline\">d</span> adds <span class=\"fl-inline\">Md^2</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 10,
  "why": "<p>For an element at <span class=\"fl-inline\">(x,y,0)</span>, the squared distances to the <span class=\"fl-inline\">x</span>, <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> axes are <span class=\"fl-inline\">y^2</span>, <span class=\"fl-inline\">x^2</span> and <span class=\"fl-inline\">x^2+y^2</span>. Sum over the same mass elements.</p><span class=\"fl-display\">I_z=\\int(x^2+y^2)\\,dm=I_y+I_x</span><p>The origin can be off center. The important geometric fact is that each element has <span class=\"fl-inline\">z=0</span>.</p>",
  "other": {
   "B": "<p>The perpendicular axis is <span class=\"fl-inline\">z</span>. Exchanging it with <span class=\"fl-inline\">x</span> would require all the mass to lie in the <span class=\"fl-inline\">yz</span> plane for the same theorem to apply.</p>",
   "C": "<p>A circular disk centered on the origin has <span class=\"fl-inline\">I_x=I_y</span> and positive <span class=\"fl-inline\">I_z</span>. Subtraction would set its normal inertia to zero.</p>",
   "D": "<p>Each element contributes its squared distances from both in-plane axes to the normal-axis inertia. Taking their average leaves half that contribution.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 10,
  "why": "<p>Work with a single element before integrating. Its squared distances to the three axes give</p><span class=\"fl-display\">(y^2+z^2)+(x^2+z^2)-(x^2+y^2)=2z^2.</span><p>Multiplication by <span class=\"fl-inline\">dm</span> and integration give a positive correction whenever a nonzero amount of mass lies off the plane. The planar theorem follows when this integral vanishes.</p>",
  "other": {
   "A": "<p>For a uniform sphere the three moments are equal and positive. Adding two and subtracting one leaves a positive moment.</p>",
   "B": "<p>The distance from the <span class=\"fl-inline\">x</span> axis and the distance from the <span class=\"fl-inline\">y</span> axis each include <span class=\"fl-inline\">z^2</span>. Both copies must be counted.</p>",
   "C": "<p>Off-plane displacement adds to the distances from the in-plane axes. It leaves the distance from the <span class=\"fl-inline\">z</span> axis unchanged.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 10,
  "why": "<p>Choose two perpendicular diameters as the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> axes. The disk is planar, so summing <span class=\"fl-inline\">x^2+y^2</span> with mass weighting gives <span class=\"fl-inline\">I_z=I_x+I_y</span>. Rotational symmetry then gives</p><span class=\"fl-display\">I_x=I_y=\\frac{I_z}{2}=\\frac{MR^2}{4}.</span>",
  "other": {
   "A": "<p>This would put every mass element a full radius from the chosen line. Points on the diameter have zero distance to it.</p>",
   "B": "<p>This repeats the moment for the normal axis. The two equal diameter moments share that total.</p>",
   "D": "<p>Dividing the normal moment by two already accounts for both equally weighted diameters. This value divides it a second time.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 11,
  "why": "<p>For a hoop every mass element lies at distance <span class=\"fl-inline\">k</span>. Equate its inertia to that of the actual distribution.</p><span class=\"fl-display\">Mk^2=I=\\int r_\\perp^2\\,dm</span><span class=\"fl-display\">k=\\sqrt{\\frac{1}{M}\\int r_\\perp^2\\,dm}</span><p>This is the radius of gyration. It is a root-mean-square distance and depends on the choice of axis.</p>",
  "other": {
   "B": "<p>This is the mean squared distance and has units of <span class=\"fl-inline\">\\mathrm{m^2}</span>. Take its square root to obtain a radius.</p>",
   "C": "<p>This is the mean distance. For half the mass on the axis and half at radius <span class=\"fl-inline\">R</span> it gives <span class=\"fl-inline\">R/2</span>, while the inertia requires <span class=\"fl-inline\">R/\\sqrt2</span>.</p>",
   "D": "<p>This quantity has units of inverse length. Moving the entire mass out to a larger radius would make this expression smaller.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 11,
  "why": "<p>Compute the inertia of the imaginary replacement piece before subtracting it. Its central moment is <span class=\"fl-inline\">\\tfrac12 ma^2</span>. The parallel-axis theorem transfers that to the fixed reference line.</p><span class=\"fl-display\">I_{\\rm hole}=\\tfrac12 ma^2+md^2</span><span class=\"fl-display\">I_{\\rm left}=I_{\\rm full}-I_{\\rm hole}</span><p>If the requested axis were through the remaining material's center, we would also need its location.</p>",
  "other": {
   "A": "<p>This uses the piece's own center. Its displacement from the requested axis adds a parallel-axis contribution.</p>",
   "B": "<p>Collapsing the removed piece to a point preserves its first moment. The finite circle also has inertia about its own center.</p>",
   "D": "<p>The farthest point is at distance <span class=\"fl-inline\">a+d</span>. The removed material is a disk about its displaced center, and its linear cross term integrates to zero.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a thin spherical shell of radius <span class=\"fl-inline\">r</span>, the angular average of the squared distance to a diameter is <span class=\"fl-inline\">2r^2/3</span>. The solid sphere places some of its mass on smaller shells. Its mass-weighted average of <span class=\"fl-inline\">r^2</span> is <span class=\"fl-inline\">3R^2/5</span>, so</p><span class=\"fl-display\">I_{\\rm solid}=\\frac25MR^2&lt;\\frac23MR^2=I_{\\rm shell}.</span>",
  "other": {
   "A": "<p>Equality of outer radii fixes the maximum distance from the axis. The mean square can still differ.</p>",
   "B": "<p>The masses are specified as equal. Filling the center redistributes some mass toward smaller radii.</p>",
   "C": "<p>The inertia integral uses only mass and geometry about the stated axis. Spin rate affects the energy at that inertia.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 11,
  "why": "<p>With constant inertia the model is <span class=\"fl-inline\">\\tau_{\\rm net}=I\\alpha</span>. Compare two trials, for example <span class=\"fl-inline\">(\\alpha,\\tau_{\\rm net})=(2,0.8)</span> and <span class=\"fl-inline\">(5,2.0)</span> in SI units.</p><span class=\"fl-display\">I=\\frac{2.0-0.8}{5-2}\\,\\mathrm{kg\\,m^2}=0.40\\,\\mathrm{kg\\,m^2}</span><p>Multiple trials test linearity. A residual intercept after correction suggests a zero offset or an unaccounted resisting torque.</p>",
  "other": {
   "A": "<p>Reversing the axes yields <span class=\"fl-inline\">\\alpha=\\tau_{\\rm net}/I</span>, with slope <span class=\"fl-inline\">1/I</span>.</p>",
   "C": "<p>At a given angular speed a rotor can be accelerating or coasting. The torque determines the rate of change of speed.</p>",
   "D": "<p>This graph is linear too, but <span class=\"fl-inline\">K=I\\omega^2/2</span> makes its slope <span class=\"fl-inline\">I/2</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 12,
  "why": "<p>With negligible damping, the wire supplies a restoring torque proportional to the twist. In <span class=\"fl-inline\">I\\ddot\\theta=-\\kappa\\theta</span> the coefficient <span class=\"fl-inline\">\\kappa/I</span> is the <b>square</b> of the angular frequency.</p><span class=\"fl-display\">T=\\frac{2\\pi}{\\omega_0}=2\\pi\\sqrt{\\frac I\\kappa}.</span><p>Doubling the period with the same wire requires four times the inertia.</p>",
  "other": {
   "B": "<p>The ratio <span class=\"fl-inline\">\\kappa/I</span> gives angular frequency squared. Increasing <span class=\"fl-inline\">I</span> should make the period longer, while this expression shortens it.</p>",
   "C": "<p>This is the time to travel from one extreme to the other. Returning to the original extreme takes the other half cycle.</p>",
   "D": "<p><span class=\"fl-inline\">I/\\kappa</span> has units of seconds squared. The square root is required to convert the ratio to time.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 12,
  "why": "<p>A mass element a perpendicular distance <span class=\"fl-inline\">r_i</span> from the axis moves at speed <span class=\"fl-inline\">|\\omega|r_i</span>. Sum the kinetic energies with that common angular speed.</p><span class=\"fl-display\">K=\\sum_i\\tfrac12 m_i(\\omega r_i)^2</span><span class=\"fl-display\">=\\tfrac12\\omega^2\\sum_i m_i r_i^2=\\tfrac12 I\\omega^2</span><p>The squared speed makes the energy the same for either sense of rotation.</p>",
  "other": {
   "A": "<p>This is the angular momentum component along the axis for positive signed <span class=\"fl-inline\">\\omega</span>. Energy requires a second factor of angular speed and a factor of one half.</p>",
   "B": "<p>Each mass contributes <span class=\"fl-inline\">\\tfrac12 m_i v_i^2</span>. Omitting the half doubles the sum.</p>",
   "C": "<p>With one power of angular speed this would predict only twice the energy for twice the speed. All speeds double and their squares quadruple.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 12,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf v_i=\\mathbf V+\\mathbf u_i</span> with <span class=\"fl-inline\">\\mathbf u_i</span> measured relative to the mass center. The sum of relative momenta vanishes, so the cross term in the energy is</p><span class=\"fl-display\">\\mathbf V\\cdot\\sum_i m_i\\mathbf u_i=0.</span><p>The common translation contributes <span class=\"fl-inline\">MV^2/2</span>. The remaining sum uses <span class=\"fl-inline\">u_i=|\\omega|r_i</span> about the center and equals <span class=\"fl-inline\">I_{\\rm CM}\\omega^2/2</span>.</p>",
  "other": {
   "A": "<p>Both terms are twice their particle energy sums. Setting <span class=\"fl-inline\">\\omega=0</span> would give <span class=\"fl-inline\">MV^2</span> for pure translation.</p>",
   "B": "<p>The plate can translate while spinning. The center's speed supplies another kinetic energy term even when <span class=\"fl-inline\">\\omega=0</span>.</p>",
   "D": "<p>The edge moment includes an extra parallel-axis contribution. Using it with the unchanged center-of-mass speed would count extra energy.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 12,
  "why": "<p>At the bottom of a clockwise wheel the velocity relative to the center points left. Add the rightward translation and require zero horizontal slip.</p><span class=\"fl-display\">v_{\\rm bottom}=V-\\omega R=0</span><p>Thus <span class=\"fl-inline\">V=\\omega R</span>. Over one turn the elapsed time is <span class=\"fl-inline\">2\\pi/\\omega</span>, giving displacement <span class=\"fl-inline\">2\\pi R</span> as a check.</p>",
  "other": {
   "A": "<p>One turn advances the center by a circumference. At a fixed spin rate a larger wheel covers more ground per second, not less.</p>",
   "C": "<p>The top point moves at twice the center speed. The fixed ground constrains the point at the bottom.</p>",
   "D": "<p>The distance from the center to contact is the full radius. Using half that distance would leave the contact point sliding.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 12,
  "why": "<p>At contact the translational contribution is <span class=\"fl-inline\">+V</span> and the rotational contribution is <span class=\"fl-inline\">-\\omega R=-V</span>. The sum vanishes at this instant.</p><span class=\"fl-display\">v_{\\rm contact}=V-\\omega R=0</span><p>The material point still has an upward acceleration <span class=\"fl-inline\">V^2/R</span> toward the center. It rises after contact as the next part of the rim takes its place.</p>",
  "other": {
   "B": "<p>This is the velocity of the center. The bottom point also moves left relative to that center.</p>",
   "C": "<p>Translation and rotation add at the top of the wheel. They oppose each other at the bottom.</p>",
   "D": "<p>This is the bottom point's velocity in the translating center frame. The ground observer must add the forward translation.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 13,
  "why": "<p>A drop of height <span class=\"fl-inline\">h</span> supplies both translational and rotational energy. Use <span class=\"fl-inline\">\\omega=V/R</span> and write <span class=\"fl-inline\">\\beta=I/(MR^2)</span>.</p><span class=\"fl-display\">Mgh=\\tfrac12MV^2(1+\\beta).</span><p>The hoop has <span class=\"fl-inline\">\\beta=1</span>, giving <span class=\"fl-inline\">V^2=gh</span>. The disk has <span class=\"fl-inline\">\\beta=1/2</span>, giving <span class=\"fl-inline\">V^2=4gh/3</span>. The disk therefore has the greater speed.</p>",
  "other": {
   "A": "<p>The hoop has larger <span class=\"fl-inline\">I/(MR^2)</span>. At the same center speed it needs more rotational energy per unit mass, leaving less speed for the given drop.</p>",
   "B": "<p>Equal available energy per unit mass fixes the sum of two terms. Their division between translation and rotation differs by shape.</p>",
   "D": "<p>The shape factors <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">1/2</span> determine the comparison. The masses and radii cancel from the speed formula.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 13,
  "why": "<p>For rotation about a fixed axis use <span class=\"fl-inline\">L=I\\omega</span> to eliminate angular speed from the kinetic energy.</p><span class=\"fl-display\">K=\\frac12 I\\left(\\frac LI\\right)^2=\\frac{L^2}{2I}.</span><p>At the same angular momentum, doubling the inertia halves this energy.</p>",
  "other": {
   "A": "<p>The product has units of <span class=\"fl-inline\">\\mathrm{kg^2\\,m^4/s}</span>. The energy contains <span class=\"fl-inline\">L</span> times an angular speed.</p>",
   "B": "<p>For nonzero <span class=\"fl-inline\">L</span> this is the exact reciprocal of the kinetic energy. It would diverge as the rotor stops.</p>",
   "C": "<p>Substituting <span class=\"fl-inline\">L=I\\omega</span> gives <span class=\"fl-inline\">I\\omega^2</span>, twice the rotational energy.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 13,
  "why": "<p>Negligible external torque keeps <span class=\"fl-inline\">L=I\\omega</span> constant. At the endpoints of the redistribution there is no relative motion. If the inertia halves, then</p><span class=\"fl-display\">\\omega_f=\\frac{L}{I_i/2}=2\\omega_i,</span><span class=\"fl-display\">K_f=\\frac{L^2}{2(I_i/2)}=2K_i.</span><p>The work of pulling the masses inward supplies the additional rotational kinetic energy.</p>",
  "other": {
   "B": "<p>For positive fixed <span class=\"fl-inline\">L</span>, decreasing the denominator in <span class=\"fl-inline\">\\omega=L/I</span> increases the spin speed. The rotational energy <span class=\"fl-inline\">L\\omega/2</span> grows with it.</p>",
   "C": "<p>Keeping the energy fixed would predict a square-root increase in spin speed. Angular momentum conservation requires an increase proportional to <span class=\"fl-inline\">1/I</span>.</p>",
   "D": "<p>Each mass is weighted by its squared distance from the axis. Moving the masses inward reduces inertia at fixed total mass.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 13,
  "why": "<p>An infinitesimal turn moves the point of application through tangential distance <span class=\"fl-inline\">r\\,d\\theta</span>. The tangential force does work <span class=\"fl-inline\">F_t r\\,d\\theta=\\tau\\,d\\theta</span>, giving</p><span class=\"fl-display\">W=\\int_{\\theta_1}^{\\theta_2}\\tau(\\theta)\\,d\\theta.</span><p>A linear rise from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">6\\,\\mathrm{N\\,m}</span> over <span class=\"fl-inline\">4\\,\\mathrm{rad}</span> makes a triangle of area <span class=\"fl-inline\">\\tfrac12(6)(4)=12\\,\\mathrm J</span>.</p>",
  "other": {
   "A": "<p>Angular impulse uses the time spent under a torque. A torque-angle graph gives angular displacements instead.</p>",
   "C": "<p>For a rotor of constant inertia the instantaneous angular acceleration follows from net torque divided by inertia.</p>",
   "D": "<p>Power is a rate of work and requires information about how fast the rotor moves through the angle.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 14,
  "why": "<p>Divide the work of a small turn by the time it takes. In the instantaneous limit,</p><span class=\"fl-display\">P=\\frac{dW}{dt}=\\tau\\frac{d\\theta}{dt}=\\tau\\omega.</span><p>For instance <span class=\"fl-inline\">\\tau=-3\\,\\mathrm{N\\,m}</span> at <span class=\"fl-inline\">\\omega=+5\\,\\mathrm{rad\\,s^{-1}}</span> gives <span class=\"fl-inline\">-15\\,\\mathrm W</span>. The motor is taking energy out of the rotation.</p>",
  "other": {
   "A": "<p>This would be undefined at rest. A motor can apply finite torque at the instant the wheel starts with zero mechanical power.</p>",
   "B": "<p>This is the work of a constant torque through an angular displacement <span class=\"fl-inline\">\\theta</span>. The power also requires a time derivative.</p>",
   "D": "<p>For a rigid rotor this gives net torque. Power depends on the spin rate and on the particular torque doing work.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 14,
  "why": "<p>Power from the force is its dot product with the velocity of the point where it acts. With no slip on fixed ground,</p><span class=\"fl-display\">P_f=\\mathbf f\\cdot\\mathbf v_{\\rm contact}=0.</span><p>For a freely rolling wheel accelerating downhill, uphill friction contributes <span class=\"fl-inline\">-fV</span> to translational power and <span class=\"fl-inline\">+fR\\omega</span> to rotational power. These cancel because <span class=\"fl-inline\">V=R\\omega</span>.</p>",
  "other": {
   "A": "<p>Coulomb sliding loss requires relative slip. Here the contacting material point is instantaneously at rest on the stationary surface.</p>",
   "B": "<p>The tangential friction force has a lever arm equal to the wheel radius. About the center its torque has magnitude <span class=\"fl-inline\">fR</span>.</p>",
   "C": "<p>Only the material point touching the fixed ground has zero instantaneous velocity. The center and the rest of the rim move.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 14,
  "why": "<p>About the pivot, the gravitational torque is <span class=\"fl-inline\">-Mgd\\sin\\theta</span>, where <span class=\"fl-inline\">d</span> is the distance to the center of mass. For small angles the equation becomes <span class=\"fl-inline\">I_P\\ddot\\theta=-Mgd\\theta</span>. Its period is</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{I_P}{Mgd}}.</span><p>Moving the pivot changes both the inertia about it and the lever arm for gravity.</p>",
  "other": {
   "B": "<p>Two rods of equal mass and different lengths have different moments and lever arms. Their periods differ even at very small angles.</p>",
   "C": "<p>Moving mass symmetrically away from the center can increase inertia without shifting the center. The period then grows at the same lever arm.</p>",
   "D": "<p>Away from vertical the weight exerts a restoring torque about the pivot. The angular momentum changes sign during each swing.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 14,
  "why": "<p>In the inertial frame the mass has tangential speed <span class=\"fl-inline\">\\Omega r</span>. Holding <span class=\"fl-inline\">\\Omega</span> fixed as <span class=\"fl-inline\">r</span> increases requires a torque.</p><span class=\"fl-display\">rF_t=\\frac{d}{dt}(m\\Omega r^2)=2m\\Omega r v_r.</span><p>Divide by <span class=\"fl-inline\">r</span> to get <span class=\"fl-inline\">F_t=2m\\Omega v_r</span> along the rotation. In the rotating frame the guide force balances the opposite Coriolis force.</p>",
  "other": {
   "A": "<p><i>mΩ<sup>2</sup>r</i> is the scale of the centrifugal term for a mass stationary relative to the carousel; it is radial and does not supply the angular-momentum increase caused by radial motion.</p>",
   "C": "<p><i>mv<sub>r</sub><sup>2</sup>/r</i> is not the relevant cross term, and the requested force is tangential rather than radial.</p>",
   "D": "<p>The mass already has tangential speed <i>Ω r</i> in the inertial frame. As <i>r</i> grows, its angular momentum grows, which requires torque.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> The total mass is <span class=\"fl-inline\">M=(2+4+6)\\,\\mathrm{kg}=12\\,\\mathrm{kg}</span>. Use <span class=\"fl-inline\">\\mathbf R=\\sum_i m_i\\mathbf r_i/M</span>. Only the second mass contributes to the horizontal first moment and only the third to the vertical one. The mass at the origin still contributes to the denominator.</p><span class=\"fl-display\">X=\\frac{4(3)}{12}\\,\\mathrm{m}=1.00\\,\\mathrm{m},\\quad  Y=\\frac{6(4)}{12}\\,\\mathrm{m}=2.00\\,\\mathrm{m}</span><p><b>(b)</b> Weigh the first two positions using their own combined mass <span class=\"fl-inline\">M_A=6.0\\,\\mathrm{kg}</span>. Both points are on the horizontal axis, so the subsystem center has zero vertical coordinate.</p><span class=\"fl-display\">\\mathbf R_A=\\frac{2(0,0)+4(3,0)}6\\,\\mathrm{m}=(2.00,0)\\,\\mathrm{m}</span><p><b>(c)</b> The product <span class=\"fl-inline\">M_A\\mathbf R_A</span> equals the original first moment of the pair. Its replacement therefore preserves both the total mass and the numerator in the center formula. The two remaining weights are equal, so the center is their midpoint.</p><span class=\"fl-display\">\\mathbf R=\\frac{6(2,0)+6(0,4)}{12}\\,\\mathrm{m}=(1.00,2.00)\\,\\mathrm{m}</span><p>This agrees with the direct sum in part (a).</p><p><b>(d)</b> A translation of the origin by <span class=\"fl-inline\">\\mathbf a=(1,1)\\,\\mathrm m</span> subtracts the same vector from each position. The mass fractions sum to one, so the center shifts by exactly that vector in the new coordinates.</p><span class=\"fl-display\">\\mathbf R'=\\frac{\\sum_i m_i(\\mathbf r_i-\\mathbf a)}{M}</span><span class=\"fl-display\">=\\mathbf R-\\mathbf a=(0,1)\\,\\mathrm m.</span><p>The physical point stays fixed. It is one meter directly above the new origin.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>total mass; weighted <i>X</i>; weighted <i>Y</i>, units</td></tr><tr><th>(b)</th><td>subsystem mass; first moment; center vector</td></tr><tr><th>(c)</th><td>grouping equation; substitution; reproduced center</td></tr><tr><th>(d)</th><td>shift rule; coordinates; physical interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct component tables are equivalent. <b>Common errors:</b> Unweighted averaging; dividing by particle count; shifting the physical point rather than coordinates.</p>"
 },
 "FRQ-02": {
  "page": 21,
  "why": "<p><b>(a)</b> The uniform rod center is <i>1.50 m</i>. The combined center is</p><span class=\"fl-display\">X=\\frac{6(1.50)+3(3.00)}9\\,\\mathrm{m}=2.00\\,\\mathrm{m}</span><p><b>(b)</b> In uniform gravity, the support must be at <i>x=2.00 m</i> so the total weight has zero lever arm. Force balance alone would not locate it.</p><p><b>(c)</b> With the point at <i>2.00 m</i>,</p><span class=\"fl-display\">X=\\frac{6(1.50)+3(2.00)}9\\,\\mathrm{m}\\approx1.667\\,\\mathrm{m}</span><p><b>(d)</b> Replacing the rod by <i>6.0 kg</i> at <i>1.50 m</i> preserves its mass and first moment, so it is exact for the combined center and uniform-gravity torque. It does not preserve rod shape, stress, or intrinsic moment of inertia about arbitrary axes.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>rod midpoint; grouping expression; <i>2.00 m</i></td></tr><tr><th>(b)</th><td>torque/balance principle; support location; uniform-gravity condition</td></tr><tr><th>(c)</th><td>changed first moment; division; <i>1.667 m</i></td></tr><tr><th>(d)</th><td>preserved mass; preserved first moment; one nonpreserved property</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct integration of the rod earns full credit. <b>Common errors:</b> Treating the rod center as the combined center; assuming point replacement preserves inertia.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> A slice of width <span class=\"fl-inline\">dx</span> carries mass <span class=\"fl-inline\">dm=\\lambda(x)\\,dx</span>. Integrate both the constant and the rising part of the density over the rod.</p><span class=\"fl-display\">M=\\lambda_0\\int_0^L\\left(1+\\frac{2x}L\\right)dx=2\\lambda_0L</span><p><b>(b)</b> Weight the same slice by its signed distance <span class=\"fl-inline\">x</span> from the origin. The extra factor of <span class=\"fl-inline\">x</span> turns the linear term in the density into a quadratic term in the integrand.</p><span class=\"fl-display\">\\int x\\,dm=\\lambda_0\\int_0^L\\left(x+\\frac{2x^2}L\\right)dx=\\frac76\\lambda_0L^2</span><p><b>(c)</b> Divide the first moment by the total mass. The common density scale <span class=\"fl-inline\">\\lambda_0</span> cancels.</p><span class=\"fl-display\">X=\\frac{(7/6)\\lambda_0L^2}{2\\lambda_0L}=\\frac7{12}L</span><p>This exceeds <i>L/2</i>, as required by density increasing to the right.</p><p><b>(d)</b> The distance from the pivot to the slice is <span class=\"fl-inline\">x</span>, so its contribution to inertia is <span class=\"fl-inline\">x^2\\,dm</span>. Integrate with the original, nonuniform density.</p><span class=\"fl-display\">I_0=\\lambda_0\\int_0^L x^2\\left(1+\\frac{2x}L\\right)dx=\\lambda_0L^3\\left(\\frac13+\\frac12\\right)=\\frac56\\lambda_0L^3</span><p>Since <i>M=2λ<sub>0</sub>L</i>, <i>I<sub>0</sub>=5ML<sup>2</sup>/12</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>correct <i>dm</i>; integral; mass</td></tr><tr><th>(b)</th><td>first-moment integral; antiderivative; result</td></tr><tr><th>(c)</th><td>ratio; <i>7L/12</i>; density-direction check</td></tr><tr><th>(d)</th><td>squared distance; integral; equivalent final form</td></tr></table></div><p><b>Acceptable alternatives:</b> Nondimensional variable <i>u=x/L</i> is efficient. <b>Common errors:</b> Canceling density before integration when it varies; using <i>x</i> rather than <i>x<sup>2</sup></i> for inertia.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> Both rectangle and centered-height hole are symmetric across the <i>x</i>-axis, so <i>Y=0</i>.</p><p><b>(b)</b> Rectangle area is <i>32a<sup>2</sup></i>, centered at <i>x=0</i>; hole area is <i>π a<sup>2</sup></i>, centered at <i>2a</i>. Negative area gives</p><span class=\"fl-display\">X=\\frac{32a^2(0)-\\pi a^2(2a)}{32a^2-\\pi a^2}=-\\frac{2\\pi}{32-\\pi}a</span><p><b>(c)</b> The negative sign means left, away from the removed right-side material. As hole area tends to zero, numerator tends to zero and <i>X→0</i>.</p><p><b>(d)</b> The post-cut mass distribution no longer has left-right reflection symmetry, even though the outer rectangle does. The interior void is part of the mass geometry.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>identifies mass symmetry; coordinate; explanation</td></tr><tr><th>(b)</th><td>areas/sign; weighted expression; result</td></tr><tr><th>(c)</th><td>direction; physical reason; limiting check</td></tr><tr><th>(d)</th><td>distinguishes outline and mass distribution; broken symmetry; consequence</td></tr></table></div><p><b>Acceptable alternatives:</b> Explicit subtraction of mass with common density is equivalent. <b>Common errors:</b> Moving the center toward the hole; keeping the original total area denominator.</p>"
 },
 "FRQ-05": {
  "page": 23,
  "why": "<p><b>(a)</b> By similar triangles the width at height <span class=\"fl-inline\">y</span> is <span class=\"fl-inline\">B(1-y/H)</span>. A thin horizontal strip has area <span class=\"fl-inline\">B(1-y/H)\\,dy</span> and first moment <span class=\"fl-inline\">y</span> times that area. Divide the total moment by <span class=\"fl-inline\">BH/2</span>.</p><span class=\"fl-display\">\\bar y=\\frac{B\\int_0^H y(1-y/H)\\,dy}{BH/2}=\\frac H3</span><p><b>(b)</b> Let <span class=\"fl-inline\">A</span> be the opposite vertex and <span class=\"fl-inline\">D</span> the midpoint of the base. All strip midpoints lie on the median <span class=\"fl-inline\">AD</span>, so their weighted center <span class=\"fl-inline\">G</span> lies on it too. The vertical drop from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">G</span> is <span class=\"fl-inline\">H-H/3=2H/3</span>. The height along the straight median changes linearly, so</p><span class=\"fl-display\">\\frac{AG}{AD}=\\frac{2H/3}{H}=\\frac23,\\qquad AG:GD=2:1.</span><p>The sloping length <span class=\"fl-inline\">AG</span> is two thirds of the median. Its vertical projection is two thirds of the altitude.</p><p><b>(c)</b> Rotate the semicircular area about the diameter. The sphere's volume equals the area times the circumference traced by the centroid. Equating those volumes gives</p><span class=\"fl-display\">\\frac43\\pi R^3=(2\\pi\\bar y)\\frac12\\pi R^2</span><p>Solving for the radius of the centroid's orbit gives <span class=\"fl-inline\">\\bar y=4R/(3\\pi)</span>.</p><p><b>(d)</b> The wire weights arc length. Its revolution traces the surface of the sphere, so multiply the arc length <span class=\"fl-inline\">\\pi R</span> by the circumference traced by its centroid.</p><span class=\"fl-display\">4\\pi R^2=(2\\pi\\bar y)(\\pi R)</span><p>This gives <span class=\"fl-inline\">\\bar y=2R/\\pi</span>, which is <span class=\"fl-inline\">3/2</span> times the lamina's centroid distance. The wire has no mass in the lower interior of the half-disk.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>strip width; first-moment integral; <i>H/3</i></td></tr><tr><th>(b)</th><td>identify the reference vertex, show the vertical drop <span class=\"fl-inline\">2H/3</span> and state the median ratio</td></tr><tr><th>(c)</th><td>correct generated volume/area; Pappus equation; result</td></tr><tr><th>(d)</th><td>distribution explanation; surface theorem; <i>2R/π</i></td></tr></table></div><p><b>Acceptable alternatives:</b> Direct double integration for the semicircle is valid. <b>Common errors:</b> Mixing wire and lamina; using Pappus surface data for a volume centroid.</p>"
 },
 "FRQ-06": {
  "page": 24,
  "why": "<p><b>(a)</b> The generating circle and its enclosed area lie in a plane with the axis, and <i>R&gt;a</i> keeps the axis external and nonintersecting. Their curve and area centroids are at the circle center, distance <i>R</i>.</p><p><b>(b)</b> The disk centroid travels a circle of circumference <span class=\"fl-inline\">2\\pi R</span>. Since <span class=\"fl-inline\">R&gt;a</span>, the axis misses the disk and Pappus's theorem multiplies this path length by the disk area.</p><span class=\"fl-display\">V=(2\\pi R)(\\pi a^2)=2\\pi^2Ra^2</span><p><b>(c)</b> The generating curve length is <i>2π a</i>:</p><span class=\"fl-display\">S=(2\\pi R)(2\\pi a)=4\\pi^2Ra</span><p><b>(d)</b> For <i>R&lt;a</i>, the axis cuts the enclosed area and swept volume elements overlap in the spindle geometry. The ordinary nonintersecting-axis theorem cannot be applied as a simple unsigned product without accounting for overlap.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>coplanarity; external-axis condition; centroid distance</td></tr><tr><th>(b)</th><td>volume theorem; substitution; formula</td></tr><tr><th>(c)</th><td>curve length; surface theorem; formula</td></tr><tr><th>(d)</th><td>intersecting axis; overlap; invalid naive use</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct washer and surface integrals are equivalent. <b>Common errors:</b> Swapping area and curve length; omitting the <i>R&gt;a</i> condition.</p>"
 },
 "FRQ-07": {
  "page": 25,
  "why": "<p><b>(a)</b> Suspend the lamina from a small hole, allow it to settle, and draw the plumb-line vertical through the suspension. Repeat from a separated point. The line intersection estimates the center; a third suspension checks it.</p><p><b>(b)</b> At equilibrium, gravitational torque about the suspension point is zero. The weight resultant acts through the center of mass, so its line of action must pass vertically below the pivot.</p><p><b>(c)</b> Random sources include line-reading scatter and air-current motion. Systematic sources include friction preventing full settling and nonuniform thickness or an offset suspension hole. Repeat trials estimate random spread; reversal or alternate supports probe systematics.</p><p><b>(d)</b> Rest the lamina on two calibrated supports with known separation. Force balance gives total weight; torque balance uses support reactions to infer the center's horizontal projection. Disagreement beyond combined uncertainty suggests calibration bias, deformation, or a false thin-uniform-body assumption.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>first suspension; second line/intersection; third-line check</td></tr><tr><th>(b)</th><td>zero pivot torque; gravity line; center conclusion</td></tr><tr><th>(c)</th><td>two random; two systematic; distinction</td></tr><tr><th>(d)</th><td>reaction method; torque inference; disagreement diagnosis</td></tr></table></div><p><b>Acceptable alternatives:</b> Knife-edge balancing from multiple orientations is acceptable. <b>Common errors:</b> Claiming one suspension gives a unique point; labeling all disagreement \"human error.\"</p>"
 },
 "FRQ-08": {
  "page": 26,
  "why": "<p><b>(a)</b> At each corner the squared distance from the normal axis is <span class=\"fl-inline\">x^2+y^2=(0.30^2+0.40^2)\\,\\mathrm{m^2}=0.25\\,\\mathrm{m^2}</span>. Each contribution to <span class=\"fl-inline\">I_z</span> is the point mass times this squared distance.</p><span class=\"fl-display\">I_z=4(0.50)(0.25)\\,\\mathrm{kg\\,m^2}=0.500\\,\\mathrm{kg\\,m^2}</span><p><b>(b)</b> For the <span class=\"fl-inline\">x</span> axis the perpendicular distance is <span class=\"fl-inline\">|y|</span>. For the <span class=\"fl-inline\">y</span> axis use <span class=\"fl-inline\">|x|</span>. Squaring removes the signs of the four coordinates.</p><span class=\"fl-display\">I_x=4(0.50)(0.40^2)\\,\\mathrm{kg\\,m^2}=0.320\\,\\mathrm{kg\\,m^2}</span><span class=\"fl-display\">I_y=4(0.50)(0.30^2)\\,\\mathrm{kg\\,m^2}=0.180\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> The relation holds for each mass separately. In the plane the two squared distances to the coordinate axes add to the squared distance to the normal axis, giving</p><span class=\"fl-display\">I_x+I_y=(0.320+0.180)\\,\\mathrm{kg\\,m^2}</span><span class=\"fl-display\">=0.500\\,\\mathrm{kg\\,m^2}=I_z.</span><p><b>(d)</b> At fixed mass, doubling both coordinates doubles every perpendicular distance. Each term <span class=\"fl-inline\">mr_\\perp^2</span> increases fourfold, so <span class=\"fl-inline\">(I_x,I_y,I_z)</span> becomes <span class=\"fl-inline\">(1.28,0.720,2.00)\\,\\mathrm{kg\\,m^2}</span>. The first two entries still add to the third.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>squared radius; four-mass sum; value</td></tr><tr><th>(b)</th><td>correct perpendicular coordinates; both sums; values</td></tr><tr><th>(c)</th><td>theorem condition; sum; equality</td></tr><tr><th>(d)</th><td>distance scaling; factor four; updated values</td></tr></table></div><p><b>Acceptable alternatives:</b> A table of each mass contribution is valid. <b>Common errors:</b> Using full radius for <i>I<sub>x</sub></i>; scaling inertia only by two.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>(a)</b> Put the origin at the midpoint, with the rod on the <span class=\"fl-inline\">x</span> axis. A slice has mass <span class=\"fl-inline\">dm=(M/L)\\,dx</span> and perpendicular distance <span class=\"fl-inline\">|x|</span> from the rotation axis. Integrate <span class=\"fl-inline\">x^2\\,dm</span> over both halves, using the antiderivative <span class=\"fl-inline\">x^3/3</span>.</p><span class=\"fl-display\">I_\\mathrm{CM}=\\frac ML\\int_{-L/2}^{L/2}x^2\\,dx=\\frac{ML^2}{12}=1.00\\,\\mathrm{kg\\,m^2}</span><p><b>(b)</b> For an axis at <span class=\"fl-inline\">x=d</span>, expand the squared distance under the integral.</p><span class=\"fl-display\">I(d)=\\int (x^2-2dx+d^2)\\,dm.</span><p>Since <span class=\"fl-inline\">\\int x\\,dm=0</span> about the center, only <span class=\"fl-inline\">I_{\\rm CM}+Md^2</span> remains. At one end, <span class=\"fl-inline\">d=L/2=1.00\\,\\mathrm m</span>.</p><span class=\"fl-display\">I_\\mathrm{end}=[1.00+3.0(1.00)^2]\\,\\mathrm{kg\\,m^2}=4.00\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> Measure the full offset from the center. Moving the axis another <span class=\"fl-inline\">0.30\\,\\mathrm m</span> outward puts it at <span class=\"fl-inline\">d=1.30\\,\\mathrm m</span>. Squaring this distance includes the cross term that would be missed by adding <span class=\"fl-inline\">M(0.30\\,\\mathrm m)^2</span> to the end value.</p><span class=\"fl-display\">I=[1.00+3.0(1.30)^2]\\,\\mathrm{kg\\,m^2}=6.07\\,\\mathrm{kg\\,m^2}</span><p><b>(d)</b> The extra inertia <span class=\"fl-inline\">Md^2</span> is positive for every nonzero displacement, whichever end is nearer. Thus the center gives the unique minimum among parallel axes, with <span class=\"fl-inline\">I_{\\rm CM}&lt;I_{\\rm end}&lt;I_{\\rm beyond}</span>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>density/integral; coefficient; numerical value</td></tr><tr><th>(b)</th><td>correct <i>d</i>; theorem; value</td></tr><tr><th>(c)</th><td><i>d=1.30 m</i>; theorem; value</td></tr><tr><th>(d)</th><td>ranking; positive added term; interpretation</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct integrations with shifted coordinates are equivalent. <b>Common errors:</b> Using <i>d=0.30 m</i> in part (c); subtracting <i>Md<sup>2</sup></i>.</p>"
 },
 "FRQ-10": {
  "page": 27,
  "why": "<p><b>(a)</b> Think of the disk as rings of radius <span class=\"fl-inline\">r</span> and mass <span class=\"fl-inline\">dm=2Mr\\,dr/R^2</span>. Integrating <span class=\"fl-inline\">r^2\\,dm</span> from zero to <span class=\"fl-inline\">R</span> gives the factor of one half.</p><span class=\"fl-display\">I_z=\\frac12 MR^2=\\frac12 (5.0)(0.40)^2\\,\\mathrm{kg\\,m^2}=0.400\\,\\mathrm{kg\\,m^2}</span><p><b>(b)</b> The perpendicular-axis theorem gives <span class=\"fl-inline\">I_z=I_x+I_y</span> for two perpendicular diameters. Rotational symmetry makes <span class=\"fl-inline\">I_x=I_y</span>, so</p><span class=\"fl-display\">I_\\mathrm{diam}=I_z/2=0.200\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> The line tangent to the rim in the disk plane is parallel to a central diameter. Their separation is <span class=\"fl-inline\">R</span>, so the parallel-axis theorem adds <span class=\"fl-inline\">MR^2</span> to the diameter result.</p><span class=\"fl-display\">I_{\\mathrm{tan,in}}=[0.200+5.0(0.40)^2]\\,\\mathrm{kg\\,m^2}=1.00\\,\\mathrm{kg\\,m^2}</span><p><b>(d)</b> The normal through a rim point is parallel to the central <span class=\"fl-inline\">z</span> axis. Shift that axis by the same distance <span class=\"fl-inline\">R</span>.</p><span class=\"fl-display\">I_{\\mathrm{tan},\\perp}=(0.400+0.800)\\,\\mathrm{kg\\,m^2}=1.20\\,\\mathrm{kg\\,m^2}</span><p>The shifts each add <span class=\"fl-inline\">0.800\\,\\mathrm{kg\\,m^2}</span>. The difference of <span class=\"fl-inline\">0.200\\,\\mathrm{kg\\,m^2}</span> comes entirely from the two different central inertias.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>disk formula; substitution; value</td></tr><tr><th>(b)</th><td>perpendicular-axis theorem; symmetry; value</td></tr><tr><th>(c)</th><td>correct center diameter; shift; value</td></tr><tr><th>(d)</th><td>correct normal center axis; shift; axis-direction explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct integrals are valid. <b>Common errors:</b> Applying parallel-axis theorem between nonparallel axes; assigning both tangent axes one value.</p>"
 },
 "FRQ-11": {
  "page": 28,
  "why": "<p><b>(a)</b> With uniform area density <i>σ=M/[π(b<sup>2</sup>-a<sup>2</sup>)]</i>, a ring has <i>dm=2πσ r dr</i>:</p><span class=\"fl-display\">I_z=2\\pi\\sigma\\int_a^b r^3\\,dr=\\frac12  M(a^2+b^2)</span><p><b>(b)</b> Insert the two radii in the mean of their squares, then multiply by the mass. This keeps the radial weighting of each ring in the integral.</p><span class=\"fl-display\">I_z=\\frac12 (6.0)(0.20^2+0.50^2)=3(0.29)\\,\\mathrm{kg\\,m^2}=0.870\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> A thin ring with the same mass and inertia would satisfy <span class=\"fl-inline\">Mk^2=I</span>. Take the positive square root to recover its radius.</p><span class=\"fl-display\">k=\\sqrt{I/M}=\\sqrt{0.870/6.0}\\,\\mathrm{m}\\approx0.381\\,\\mathrm{m}</span><p>It lies between the inner and outer radii.</p><p><b>(d)</b> As <i>a→0</i>, <i>I→ Mb<sup>2</sup>/2</i>, the solid-disk value. As <i>a→ b=R</i>, <i>I→ MR<sup>2</sup></i>, the thin-ring value.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>density and <i>dm</i>; integral; derived formula</td></tr><tr><th>(b)</th><td>substitution; sum/square; numerical value</td></tr><tr><th>(c)</th><td>definition; calculation; bounded interpretation</td></tr><tr><th>(d)</th><td>disk limit; ring limit; physical meaning</td></tr></table></div><p><b>Acceptable alternatives:</b> Subtracting two solid disks with density bookkeeping is equivalent. <b>Common errors:</b> Averaging radii before squaring; obtaining <i>k</i> outside the material's radial range.</p>"
 },
 "FRQ-12": {
  "page": 29,
  "why": "<p><b>(a)</b> Uniform surface density makes the fraction of removed mass equal to the fraction of removed area. The small disk has half the radius and hence one quarter of the area.</p><span class=\"fl-display\">M_h=M_0/4,\\quad  M_\\mathrm{rem}=3M_0/4</span><p><b>(b)</b> Treat the missing material temporarily as a disk of mass <span class=\"fl-inline\">M_h</span>. About its own central normal its inertia is <span class=\"fl-inline\">M_h a^2/2</span>. A parallel shift of <span class=\"fl-inline\">a</span> to the requested axis adds <span class=\"fl-inline\">M_h a^2</span>.</p><span class=\"fl-display\">I_h=\\frac18M_0a^2+\\frac14M_0a^2=\\frac38M_0a^2</span><p><b>(c)</b> The full disk has twice the hole radius and its center lies on the requested axis.</p><span class=\"fl-display\">I_0=\\frac12  M_0(2a)^2=2M_0a^2</span><p>The remaining inertia about that axis is <span class=\"fl-inline\">I_0-I_h</span>. In units of <span class=\"fl-inline\">M_0a^2</span> the coefficient is <span class=\"fl-inline\">2-3/8</span>, giving</p><span class=\"fl-display\">I_\\mathrm{rem}=\\frac{13}8 M_0a^2</span><p><b>(d)</b> All three integrals use the same distance from the original axis, so subtraction is valid. As a check, put the hole center at <span class=\"fl-inline\">x=a</span>. The new centroid is at <span class=\"fl-inline\">x=-M_h a/M_{\\rm rem}=-a/3</span>. Only if the requested axis moved to that centroid would we subtract a further <span class=\"fl-inline\">M_{\\rm rem}(a/3)^2</span>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>area ratio; removed mass; remaining mass</td></tr><tr><th>(b)</th><td>hole center inertia; parallel shift; result</td></tr><tr><th>(c)</th><td>full disk inertia; subtraction; result</td></tr><tr><th>(d)</th><td>common-axis principle; linearity; shifted-center qualification</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct negative-density integration is valid. <b>Common errors:</b> Subtracting only <i>M<sub>h</sub> a<sup>2</sup>/2</i>; using the remaining center axis unintentionally.</p>"
 },
 "FRQ-13": {
  "page": 30,
  "why": "<p><b>(a)</b> Multiply shell area by thickness and density to obtain the mass. For a diameter the squared perpendicular distance is <span class=\"fl-inline\">r^2\\sin^2\\theta</span>. The angular average on a spherical shell is <span class=\"fl-inline\">r^2\\int_0^\\pi\\sin^3\\theta\\,d\\theta/2=2r^2/3</span>, hence</p><span class=\"fl-display\">dm=4\\pi\\rho r^2\\,dr,\\quad  dI=\\frac23 r^2\\,dm</span><p><b>(b)</b> The shell mass contributes two powers of radius and the mean squared lever arm contributes two more. Integrate over all shell radii.</p><span class=\"fl-display\">I=\\frac{8\\pi\\rho}3\\int_0^R r^4\\,dr=\\frac{8\\pi\\rho R^5}{15}</span><p>Express the result in terms of the given mass using <span class=\"fl-inline\">M=4\\pi\\rho R^3/3</span>.</p><span class=\"fl-display\">I=\\frac25MR^2</span><p><b>(c)</b> A thin shell at the outer radius has <span class=\"fl-inline\">I_{\\rm shell}=2MR^2/3</span>. Its inertia is <span class=\"fl-inline\">5/3</span> times the solid sphere's because it has no inner shells with smaller mean squared lever arms.</p><p><b>(d)</b> Holding density fixed makes the mass grow by <span class=\"fl-inline\">2^3</span> and the squared distance by <span class=\"fl-inline\">2^2</span> when all lengths double. Together the factors give <span class=\"fl-inline\">2^5=32</span>, consistent with the <span class=\"fl-inline\">R^5</span> in the density formula.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>shell volume/mass; shell coefficient; contribution</td></tr><tr><th>(b)</th><td>integral; density result; conversion to <i>M</i></td></tr><tr><th>(c)</th><td>shell formula; ranking; distribution explanation</td></tr><tr><th>(d)</th><td>mass scaling; distance scaling; factor <i>32</i></td></tr></table></div><p><b>Acceptable alternatives:</b> Disk-slice integration earns full credit if completed correctly. <b>Common errors:</b> Treating every spherical shell element as distance <i>r</i> from the chosen diameter without the <i>2/3</i> shell factor.</p>"
 },
 "FRQ-14": {
  "page": 31,
  "why": "<p><b>(a)</b> At small twist the torque opposes the angular displacement. Apply the equation of motion about the suspension axis.</p><span class=\"fl-display\">I\\ddot\\theta=-\\kappa\\theta</span><p>Comparison with <span class=\"fl-inline\">\\ddot\\theta+\\omega^2\\theta=0</span> gives <span class=\"fl-inline\">\\omega^2=\\kappa/I</span>. A full cycle takes time <span class=\"fl-inline\">2\\pi/\\omega</span>, hence</p><span class=\"fl-display\">T=2\\pi\\sqrt{I/\\kappa}</span><p><b>(b)</b> Each added mass is a distance <span class=\"fl-inline\">r</span> from the axis. Their moments of inertia add even if the two masses are on opposite sides.</p><span class=\"fl-display\">\\Delta I=2mr^2=2(0.150)(0.250)^2\\,\\mathrm{kg\\,m^2}=0.01875\\,\\mathrm{kg\\,m^2}</span><p><b>(c)</b> Squaring the two period formulas makes each proportional to its inertia. Taking the ratio eliminates the common unknown stiffness.</p><span class=\"fl-display\">\\frac{1.80^2}{1.20^2}=2.25=\\frac{I_0+\\Delta I}{I_0}</span><p>Subtract one from the ratio to get <span class=\"fl-inline\">\\Delta I/I_0=1.25</span>, then solve for the empty platform.</p><span class=\"fl-display\">I_0=\\frac{\\Delta I}{2.25-1}=0.0150\\,\\mathrm{kg\\,m^2}</span><p><b>(d)</b> Assume small twists, unchanged linear stiffness, weak damping and two compact masses rigidly fixed at known radii. A plot against <span class=\"fl-inline\">r^2</span> should satisfy</p><span class=\"fl-display\">T^2=T_0^2+\\frac{8\\pi^2m}{\\kappa}r^2.</span><p>With these data the intercept should be <span class=\"fl-inline\">1.44\\,\\mathrm{s^2}</span> and the slope <span class=\"fl-inline\">(3.24-1.44)/0.250^2=28.8\\,\\mathrm{s^2/m^2}</span>. Additional radii test the predicted straight line.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>torque law; oscillator equation; period</td></tr><tr><th>(b)</th><td>two masses; squared radius; value</td></tr><tr><th>(c)</th><td>ratio; algebra; <span class=\"fl-inline\">I_0</span></td></tr><tr><th>(d)</th><td>two assumptions; multi-radius plot; expected linearity</td></tr></table></div><p><b>Acceptable alternatives:</b> Solving simultaneously for <i>κ</i> and <i>I<sub>0</sub></i> is equivalent. <b>Common errors:</b> Using <i>2mr</i>; reversing the period ratio; ignoring fixture inertia.</p>"
 },
 "FRQ-15": {
  "page": 32,
  "why": "<p><b>(a)</b> Choose the motor's rotation as positive. Each constant torque does work <span class=\"fl-inline\">\\tau\\Delta\\theta</span>, so the opposing torque enters with a negative sign.</p><span class=\"fl-display\">W_m=(8.0)(30)\\,\\mathrm{J}=240\\,\\mathrm{J},\\quad  W_f=(-2.0)(30)\\,\\mathrm{J}=-60\\,\\mathrm{J}</span><p>so net work is <i>180 J</i>.</p><p><b>(b)</b> The flywheel starts at rest. Its final kinetic energy equals the work of <b>both</b> torques together. Take the positive angular speed.</p><span class=\"fl-display\">\\frac12  I\\omega_f^2=180\\,\\mathrm{J}\\implies\\omega_f=\\sqrt{\\frac{360}{1.50}}\\,\\mathrm{rad/s}\\approx15.5\\,\\mathrm{rad/s}</span><p><b>(c)</b> Use the motor torque alone for power supplied by the motor. The other torque accounts for the simultaneous frictional loss.</p><span class=\"fl-display\">P_{m,f}=\\tau_m\\omega_f\\approx(8.0)(15.5)\\,\\mathrm{W}=124\\,\\mathrm{W}</span><p>This is instantaneous final power.</p><p><b>(d)</b> Motor energy input <i>240 J</i> equals rotational kinetic-energy gain <i>180 J</i> plus <i>60 J</i> converted by friction. Equivalently, <i>W<sub>m</sub>+W<sub>f</sub>=Δ K=180 J</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>motor work; signed friction work; net</td></tr><tr><th>(b)</th><td>work-energy relation; solve; value/units</td></tr><tr><th>(c)</th><td>power relation; substitution; instantaneous interpretation</td></tr><tr><th>(d)</th><td>input; kinetic gain/loss; equality</td></tr></table></div><p><b>Acceptable alternatives:</b> Constant angular-acceleration kinematics is valid with net torque. <b>Common errors:</b> Making friction work positive; using net torque for motor power.</p>"
 },
 "FRQ-16": {
  "page": 33,
  "why": "<p><b>(a)</b> Pure rolling gives <span class=\"fl-inline\">\\omega=V/R</span>. Static friction acts at the instantaneously stationary contact, so the gravitational energy loss becomes the sum of translation and rotation. Write <span class=\"fl-inline\">I=\\beta MR^2</span>.</p><span class=\"fl-display\">Mgh=\\frac12 MV^2+\\frac12 \\beta MR^2\\frac{V^2}{R^2}</span><p>The two kinetic terms share <span class=\"fl-inline\">MV^2/2</span>. Divide by the common mass and take the positive square root.</p><span class=\"fl-display\">V=\\sqrt{\\frac{2gh}{1+\\beta}}</span><p><b>(b)</b> In every case <span class=\"fl-inline\">V^2/(gh)=2/(1+\\beta)</span>. Substituting <span class=\"fl-inline\">\\beta=1,1/2,2/5</span> gives <span class=\"fl-inline\">1</span> for the hoop, <span class=\"fl-inline\">4/3</span> for the disk and <span class=\"fl-inline\">10/7</span> for the sphere.</p><p><b>(c)</b> For incline length <span class=\"fl-inline\">s</span> and angle <span class=\"fl-inline\">\\theta</span>, the drop is <span class=\"fl-inline\">s\\sin\\theta</span>. Comparing the speed formula with <span class=\"fl-inline\">V^2=2as</span> for constant acceleration gives</p><span class=\"fl-display\">a=\\frac{g\\sin\\theta}{1+\\beta},\\qquad</span><span class=\"fl-display\">t=\\sqrt{\\frac{2s(1+\\beta)}{g\\sin\\theta}}.</span><p>The sphere arrives first, then the disk, then the hoop. Equal drops on different inclines would fix the bottom speeds but would not determine the arrival order.</p><p><b>(d)</b> The total is <span class=\"fl-inline\">Mgh</span> in each case. The translational share is <span class=\"fl-inline\">1/(1+\\beta)</span>, giving <span class=\"fl-inline\">1/2</span>, <span class=\"fl-inline\">2/3</span> and <span class=\"fl-inline\">5/7</span> for hoop, disk and sphere. Rotation accounts for the remaining <span class=\"fl-inline\">1/2</span>, <span class=\"fl-inline\">1/3</span> and <span class=\"fl-inline\">2/7</span>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>energy ledger; rolling constraint; derived speed</td></tr><tr><th>(b)</th><td>three <i>β</i> values; substitutions; ratios</td></tr><tr><th>(c)</th><td>ranking; acceleration link; explanation</td></tr><tr><th>(d)</th><td>equal total energies; translational fractions; rotational complement</td></tr></table></div><p><b>Acceptable alternatives:</b> A force-torque acceleration derivation is equivalent. <b>Common errors:</b> Claiming equal energy gives equal center speed; omitting rotational energy.</p>"
 },
 "FRQ-17": {
  "page": 34,
  "why": "<p><b>(a)</b> Along the slope, gravity <i>Mgsinθ</i> points downhill and static friction <i>f</i> uphill; normal is perpendicular. Thus</p><span class=\"fl-display\">Mg\\sin\\theta-f=Ma,\\quad  fR=I_\\mathrm{CM}\\alpha,\\quad  a=\\alpha R</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-19-17.svg\" width=\"720\" height=\"490\" alt=\"The slope rises to the right. Weight acts downward at the center of the cylinder. The normal passes through the center. Static friction acts uphill at the contact point.\"></button><figcaption>Only the uphill friction has a nonzero moment arm about the center. The normal acts along a radius. The arrows show directions, with lengths chosen for readability.</figcaption></figure><p><b>(b)</b> For a solid cylinder <i>I=MR<sup>2</sup>/2</i>, so <i>f=Ma/2</i>. Substitution gives</p><span class=\"fl-display\">Mg\\sin\\theta-\\frac12 Ma=Ma,\\quad  a=\\frac23g\\sin\\theta</span><p><b>(c)</b> Only the tangential part of the contact force supplies torque about the center. The normal force acts along a radius, so its moment about the center is zero. Combine <span class=\"fl-inline\">fR=I_{\\rm CM}\\alpha</span> with <span class=\"fl-inline\">\\alpha=a/R</span> in magnitude and <span class=\"fl-inline\">I_{\\rm CM}=MR^2/2</span>.</p><span class=\"fl-display\">f=\\frac12 Ma=\\frac13Mg\\sin\\theta</span><p>directed uphill to provide the torque that increases rolling rotation.</p><p><b>(d)</b> Since <i>N=Mgcosθ</i>,</p><span class=\"fl-display\">\\mu_s\\ge\\frac fN=\\frac13\\tan\\theta</span><p>For rolling without slip on a fixed plane, the material point touching the plane has zero instantaneous velocity. Thus the frictional power <span class=\"fl-inline\">\\mathbf f\\cdot\\mathbf v_{\\rm contact}</span> vanishes. As the cylinder rolls, successive material points take turns at the contact.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>complete forces; translation equation; torque/constraint</td></tr><tr><th>(b)</th><td>inertia substitution; algebra; acceleration</td></tr><tr><th>(c)</th><td>magnitude; direction; torque explanation</td></tr><tr><th>(d)</th><td>normal/friction bound; coefficient; no-work explanation</td></tr></table></div><p><b>Acceptable alternatives:</b> Energy plus kinematics finds acceleration, but friction still requires dynamics. <b>Common</b> <b>errors:</b> Taking friction downhill automatically; setting friction to zero because it does no work.</p>"
 },
 "FRQ-18": {
  "page": 35,
  "why": "<p><b>(a)</b> Both particles have the same distance from the axis. Sum <span class=\"fl-inline\">mr^2</span> first, then use <span class=\"fl-inline\">L=I\\omega</span> and <span class=\"fl-inline\">K=\\frac12I\\omega^2</span> at the initial radius.</p><span class=\"fl-display\">I_i=2(2.0)(0.60)^2\\,\\mathrm{kg\\,m^2}=1.44\\,\\mathrm{kg\\,m^2}</span><span class=\"fl-display\">L=I_i\\omega_i=4.32\\,\\mathrm{kg\\,m^2/s},\\quad  K_i=\\frac12  I_i\\omega_i^2=6.48\\,\\mathrm{J}</span><p><b>(b)</b> Final inertia is</p><span class=\"fl-display\">I_f=2(2.0)(0.30)^2\\,\\mathrm{kg\\,m^2}=0.360\\,\\mathrm{kg\\,m^2}</span><p>Conserving <i>L</i>,</p><span class=\"fl-display\">\\omega_f=L/I_f=12.0\\,\\mathrm{rad/s}</span><p><b>(c)</b> At the final radius the masses have no radial speed. Evaluate the rotational energy at the new angular speed and compare it with the starting value.</p><span class=\"fl-display\">K_f=\\frac12 (0.360)(12.0)^2\\,\\mathrm{J}=25.92\\,\\mathrm{J}</span><p>Internal work is <i>K<sub>f</sub>-K<sub>i</sub>=19.44 J</i>. Internal radial forces exert no net external torque on the complete two-mass system, so total <i>L</i> stays fixed. Pulling inward nevertheless requires positive internal work, converting stored energy into rotational kinetic energy; conservation of angular momentum does not imply conservation of mechanical rotational energy.</p><p><b>(d)</b> For the separate constant-speed carousel,</p><span class=\"fl-display\">\\tau_z=\\frac d{dt}(m\\Omega r^2)=2m\\Omega r\\dot r</span><p>Since <i>τ<sub>z</sub>=rF<sub>t</sub></i> and <span class=\"fl-inline\">v_r=\\dot r</span>,</p><span class=\"fl-display\">F_t=2m\\Omega v_r</span><p>For outward motion, the mass needs increasing inertial angular momentum, so the real force exerted by the radial guide points tangentially in the direction of rotation. In the co-rotating description, the corresponding Coriolis pseudo-force on the mass points oppositely:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\Omega\\times\\mathbf v_{\\mathrm{rel}}</span>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>inertia; angular momentum; energy</td></tr><tr><th>(b)</th><td>final inertia; conservation; angular speed</td></tr><tr><th>(c)</th><td>final energy and difference; identifies internal work; separates energy from angular-momentum conservation</td></tr><tr><th>(d)</th><td>differentiates <span class=\"fl-inline\">m\\Omega r^2</span>; obtains <span class=\"fl-inline\">2m\\Omega v_r</span>; states that the real guide force points with the rotation for outward motion (pseudo-force wording earns this point only if it explicitly identifies the opposite real-guide direction)</td></tr></table></div><p><b>Acceptable alternatives:</b> Use <i>K=L<sup>2</sup>/(2I)</i> directly in parts (b)-(c). A correct vector Coriolis derivation is equivalent in part (d). <b>Common errors:</b> Using separation instead of each radius; conserving energy instead of angular momentum; omitting the derivative's factor of two; or confusing the real guide force with the oppositely directed rotating-frame pseudo-force.</p>"
 },
 "FRQ-19": {
  "page": 36,
  "why": "<p><b>(a)</b> The rod's center is halfway along its length. Shift the central transverse inertia <span class=\"fl-inline\">ML^2/12</span> by <span class=\"fl-inline\">L/2</span> to the pivot, adding <span class=\"fl-inline\">M(L/2)^2</span>. This gives</p><span class=\"fl-display\">d=L/2=0.600\\,\\mathrm{m},\\quad  I_P=ML^2/3</span><p><b>(b)</b> Measure <span class=\"fl-inline\">\\theta</span> away from the downward vertical. Gravity acts at the center of mass with lever arm <span class=\"fl-inline\">d\\sin\\theta</span> and produces a restoring torque.</p><span class=\"fl-display\">I_P\\ddot\\theta=-Mgd\\sin\\theta</span><p>For small angles measured in radians, set <span class=\"fl-inline\">\\sin\\theta\\simeq\\theta</span> and divide by <span class=\"fl-inline\">I_P</span>.</p><span class=\"fl-display\">\\ddot\\theta+\\frac{Mgd}{I_P}\\theta=0</span><p><b>(c)</b> The coefficient of <span class=\"fl-inline\">\\theta</span> in the linearized equation is <span class=\"fl-inline\">\\omega_0^2=Mgd/I_P</span>. Insert the pivot inertia and the center distance in <span class=\"fl-inline\">T=2\\pi/\\omega_0</span>.</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{I_P}{Mgd}}=2\\pi\\sqrt{\\frac{2L}{3g}}=2\\pi\\sqrt{\\frac{2.40}{29.4}}\\,\\mathrm{s}\\approx1.80\\,\\mathrm{s}</span><p><b>(d)</b> A point mass at <span class=\"fl-inline\">d=L/2</span> has the same gravity torque at a given angle but smaller pivot inertia <span class=\"fl-inline\">Md^2</span>. Its period is</p><span class=\"fl-display\">T_p=2\\pi\\sqrt{\\frac L{2g}}\\approx1.55\\,\\mathrm{s}</span><p>The extended rod retains its intrinsic center-of-mass inertia. The period ratio <span class=\"fl-inline\">\\sqrt{I_P/(Md^2)}=\\sqrt{4/3}</span> therefore exceeds one.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>center distance; pivot inertia; axis</td></tr><tr><th>(b)</th><td>torque; small-angle approximation; oscillator equation</td></tr><tr><th>(c)</th><td>period formula; substitution; value</td></tr><tr><th>(d)</th><td>point model; comparison; distribution diagnosis</td></tr></table></div><p><b>Acceptable alternatives:</b> Energy expansion near equilibrium yields the same frequency. <b>Common errors:</b> Treating all rod mass at its center for inertia; omitting small-angle qualification.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>(a)</b> Apply several signed torques, measure <i>α</i>, and regress <i>τ<sub>app</sub></i> on <i>α</i>. Slope is <i>I</i>; the one-direction intercept estimates approximately constant friction torque <i>τ<sub>f</sub></i>. Reverse-direction trials test its sign.</p><p><b>(b)</b> Experimental causes include torque/lever-arm calibration bias and speed-dependent bearing drag. Modeling causes include omitted fasteners or shaft mass and incorrect density or geometry. Rotor flexibility can be both a model and measurement issue.</p><p><b>(c)</b> Supply known work, for example by lowering a calibrated mass through height <i>h</i>, and measure final <i>ω</i>. Account for falling-mass translation and friction:</p><span class=\"fl-display\">mgh=\\frac12 mv^2+\\frac12  I\\omega^2+E_\\mathrm{loss}</span><p>Fit <i>I</i> across several drops or use a coast-down loss correction.</p><p><b>(d)</b> Compare the <i>6%</i> difference with combined experimental and CAD uncertainty. Inspect residuals: curvature with speed suggests drag or changing inertia; sign-dependent offsets suggest friction; a constant scale error suggests torque or geometry calibration. Agreement within uncertainty supports compatibility, not proof; structured disagreement should be explained before blaming CAD.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Three-point allocation</b></th></tr><tr><th>(a)</th><td>multi-trial fit; slope; intercept/reversal</td></tr><tr><th>(b)</th><td>two experimental causes; two model causes; relevance</td></tr><tr><th>(c)</th><td>independent energy input; complete ledger; multi-trial/loss treatment</td></tr><tr><th>(d)</th><td>combined uncertainty; residual patterns; qualified conclusion</td></tr></table></div><p><b>Acceptable alternatives:</b> A calibrated torsion-pendulum check is equally strong. <b>Common errors:</b> Comparing percentages without uncertainties; calling every discrepancy random; omitting losses from the energy method.</p>"
 }
});
