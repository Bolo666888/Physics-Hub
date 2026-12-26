Feynman.add('2-03', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>Break the curve into short directed displacements. Each displacement is approximately <span class=\"fl-inline\">\\mathbf r'(u)\\,\\Delta u</span>, so the limiting sum is</p><span class=\"fl-display\">\\int_C\\mathbf A\\cdot d\\mathbf r=\\int_a^b\\mathbf A(\\mathbf r(u))\\cdot\\mathbf r'(u)\\,du.</span><p>A faster parameterization gives a proportionally larger derivative over a smaller parameter interval. The directed displacement, and hence the work, stays the same.</p>",
  "other": {
   "B": "<p>A magnitude integral assigns positive work even when the force is perpendicular to the path. The work needs the signed tangent projection.</p>",
   "C": "<p>The position vector depends on the origin. The incremental displacement along the curve is <span class=\"fl-inline\">\\mathbf r'(u)\\,du</span>, not <span class=\"fl-inline\">\\mathbf r(u)\\,du</span>.</p>",
   "D": "<p>The tangent component is the work per unit distance traveled. Changing from arc length to <span class=\"fl-inline\">u</span> requires <span class=\"fl-inline\">ds=|\\mathbf r'(u)|\\,du</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 4,
  "why": "<p>Integrating magnitude would assign positive work even to a force perpendicular to every displacement. Instead take the projection along the tangent. Traversing the same curve twice as fast doubles the instantaneous power <span class=\"fl-inline\">\\mathbf A\\cdot\\mathbf v</span> at corresponding points but halves the time spent on each segment. Their product is unchanged.</p>",
  "other": {
   "A": "<p>The second trip has the same displacements at the same positions. Doubling the speed changes the power, but the trip takes half as long.</p>",
   "B": "<p>Integrating a force component over time gives units of impulse. Work requires a displacement factor.</p>",
   "C": "<p>The normal component is perpendicular to each step. It contributes zero work even when the tangential force does work.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>Along any allowed route the chain rule gives <span class=\"fl-inline\">d\\psi=\\nabla\\psi\\cdot d\\mathbf r</span>. Summing the increments cancels each intermediate value with the next segment’s starting value.</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P).</span><p>Reversing the route swaps the endpoints and changes the sign.</p>",
  "other": {
   "A": "<p>This is the result for traversal from <span class=\"fl-inline\">Q</span> to <span class=\"fl-inline\">P</span> or for integrating <span class=\"fl-inline\">-\\nabla\\psi</span> from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span>.</p>",
   "B": "<p>Adding a constant to <span class=\"fl-inline\">\\psi</span> leaves its gradient unchanged but would change this proposed sum.</p>",
   "D": "<p>A length times a mean magnitude loses the direction of travel. The true integral reverses sign when the endpoints are exchanged.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>For a gradient field the integral along each path is the same endpoint difference. In a general field, following one route out and the other back can give nonzero circulation. For example, <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span> is tangent to a circle about the origin in the <span class=\"fl-inline\">xy</span> plane and does positive work all the way around it counterclockwise.</p>",
  "other": {
   "A": "<p>Arc length labels points on any smooth regular route. It does not ensure that the tangential force has the same integral along different routes.</p>",
   "C": "<p>The smooth field <span class=\"fl-inline\">(-y,x)</span> circulates around the origin. Its line integral around the unit circle is <span class=\"fl-inline\">2\\pi</span> even though the field is continuous everywhere.</p>",
   "D": "<p>Along two semicircles with the same endpoints the field <span class=\"fl-inline\">(-y,x)</span> can point along one route and opposite the other, giving different signed integrals.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>Write the conservative force as <span class=\"fl-inline\">\\mathbf F=-\\nabla U</span>. The work on a trip from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span> is <span class=\"fl-inline\">U(P)-U(Q)</span>. For a loop, <span class=\"fl-inline\">Q=P</span> and the work is zero. Some segments may still contribute positive work and others negative work.</p>",
  "other": {
   "A": "<p>A nonzero uniform gravitational force gives zero total work on a closed excursion because the height returns to its initial value.</p>",
   "C": "<p>Work can be positive on one part of a conservative orbit and negative on another. Only the total over the closed path must vanish.</p>",
   "D": "<p>A triangle closes without retracing any side. The potential differences still telescope to zero.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 7,
  "why": "<p>Consider <span class=\"fl-inline\">\\psi=x</span>. Its gradient is the same nonzero unit vector everywhere. Around any closed loop, no matter how small, every positive change in <span class=\"fl-inline\">x</span> is balanced by a negative change. Thus <span class=\"fl-inline\">\\oint dx=0</span> even as the local gradient remains fixed.</p>",
  "other": {
   "A": "<p>With <span class=\"fl-inline\">\\psi=x</span>, the gradient points along <span class=\"fl-inline\">+x</span> everywhere. The loop integral is zero because the total change of <span class=\"fl-inline\">x</span> is zero.</p>",
   "B": "<p>Shortening a path reduces its displacements. It need not change the field magnitude at the point around which the path shrinks.</p>",
   "D": "<p>A constant gradient has a fixed direction. The tangent of a circular loop turns through a full revolution.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 7,
  "why": "<p>Choose any two paths <span class=\"fl-inline\">C_1</span> and <span class=\"fl-inline\">C_2</span> from the same starting point to the same endpoint. Following <span class=\"fl-inline\">C_1</span> forward and <span class=\"fl-inline\">C_2</span> backward makes a closed path <span class=\"fl-inline\">C</span>. Reversal changes the sign of the second integral, so</p><span class=\"fl-display\">\\oint_C\\mathbf A\\cdot d\\mathbf r=\\int_{C_1}\\mathbf A\\cdot d\\mathbf r-\\int_{C_2}\\mathbf A\\cdot d\\mathbf r.</span><p>A gradient gives the same potential difference on every route. Conversely, if every such loop gives zero, all route integrals between those endpoints agree.</p>",
  "other": {
   "B": "<p>An out-and-back path gives zero for any field because the contributions cancel exactly.</p>",
   "C": "<p>With endpoints fixed, deformation changes the route while leaving a potential difference unchanged.</p>",
   "D": "<p>A field can have zero curl in part of the region, or even everywhere in a region with a hole, without being a global gradient.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 8,
  "why": "<p>One closed loop tests just one pair of routes. For instance, tracing a path out and immediately back produces zero circulation for any continuous field. A single nonzero loop disproves path independence, while establishing it requires a general argument covering all allowed loops.</p>",
  "other": {
   "A": "<p>The chosen routes could enclose a region with zero net curl while other routes enclose a nonzero flux.</p>",
   "B": "<p>Equal work on two paths is compatible with a gradient field whose curl is zero.</p>",
   "D": "<p>One counterexample is enough to disprove a universal path-independence claim.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 9,
  "why": "<p>Fix one unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. The signed contribution from a small patch is <span class=\"fl-inline\">\\mathbf A\\cdot\\hat{\\mathbf n}\\,dS</span>. Choosing <span class=\"fl-inline\">-\\hat{\\mathbf n}</span> negates every contribution. Reversing this convention changes neither the field nor the magnitude of the resulting flux.</p>",
  "other": {
   "B": "<p>The area stays fixed but every normal projection changes sign. Only an original flux of zero would keep the same value.</p>",
   "C": "<p>Absolute flux discards the distinction between crossing the disk along the chosen normal and crossing against it.</p>",
   "D": "<p>A uniform field perpendicular to the open disk gives a nonzero flux of magnitude <span class=\"fl-inline\">FS</span> for disk area <span class=\"fl-inline\">S</span>.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 10,
  "why": "<p>The tangent vectors span a small parallelogram. Its oriented area vector is</p><span class=\"fl-display\">d\\mathbf a=(\\partial_u\\mathbf r\\times\\partial_v\\mathbf r)\\,du\\,dv.</span><p>The cross product supplies both the local normal and the area scale. Swapping the two vectors reverses the orientation. An open patch needs a stated choice of side before its flux has a definite sign.</p>",
  "other": {
   "B": "<p>The magnitude gives the scalar area factor and contains no indication of which side is positive.</p>",
   "C": "<p>The sum of the two tangent vectors is tangent to the patch. The area vector must be normal to both.</p>",
   "D": "<p>The position vector can point in an arbitrary direction relative to a patch. Moving the coordinate origin would even change this proposed area.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 10,
  "why": "<p>A unit change in <span class=\"fl-inline\">u</span> moves three units along <span class=\"fl-inline\">x</span>, while a unit change in <span class=\"fl-inline\">v</span> moves four along <span class=\"fl-inline\">y</span>. The two displacements are perpendicular. Their cross product points up and has magnitude <span class=\"fl-inline\">3\\times4=12</span>. A unit normal alone would lose the area factor.</p><span class=\"fl-display\">(3,0,0)\\times(0,4,0)=(0,0,12).</span>",
  "other": {
   "A": "<p>The unit normal has the correct direction but omits the stretching by factors of three and four.</p>",
   "B": "<p>This is the cross product in the order <span class=\"fl-inline\">(v,u)</span>. Using <span class=\"fl-inline\">(u,v)</span> points along <span class=\"fl-inline\">+z</span>.</p>",
   "D": "<p>This is the sum of the two tangent vectors, which lies in the surface and cannot give the required normal.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 11,
  "why": "<p>The dot product measures the cosine of the angle times the lengths. It would give zero area for a rectangle. The cross product uses the sine and encodes orientation. Interchanging the tangent vectors multiplies that product by <span class=\"fl-inline\">-1</span> without altering its magnitude.</p>",
  "other": {
   "A": "<p>The area vector comes from a cross product. Interchanging its factors reverses its sign, even though a dot product would stay fixed.</p>",
   "C": "<p>Interchanging factors preserves the parallelogram area <span class=\"fl-inline\">|\\mathbf r_u|\\,|\\mathbf r_v|\\sin\\theta</span>. Neither tangent length is inverted.</p>",
   "D": "<p>Both orders give vectors perpendicular to the same tangent plane. The orientation changes between its two normals.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 11,
  "why": "<p>Resolve the field into components perpendicular and parallel to the plane. Only <span class=\"fl-inline\">F\\cos\\theta</span> crosses it, giving <span class=\"fl-inline\">\\Phi=FS\\cos\\theta</span> for the entire patch. At <span class=\"fl-inline\">90^\\circ</span> the field lies in the plane and the flux vanishes. Beyond <span class=\"fl-inline\">90^\\circ</span> it crosses against the normal.</p>",
  "other": {
   "B": "<p>Since the angle is measured from the normal, this sine picks out the magnitude of the field lying in the surface.</p>",
   "C": "<p>This turns inward crossings into positive contributions and cannot give a signed flux for obtuse angles.</p>",
   "D": "<p>Full field times area applies when the field is parallel to the positive normal. A tangent field gives zero instead.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 12,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf r=(x,y,f(x,y))</span>. The upward vector area is <span class=\"fl-inline\">(-f_x,-f_y,1)\\,dx\\,dy</span>. Its vertical component is exactly the projected area, so</p><span class=\"fl-display\">(0,0,F)\\cdot d\\mathbf a=F\\,dx\\,dy.</span><p>The increase in actual area on a steeper patch compensates for the smaller normal component of the field.</p>",
  "other": {
   "A": "<p>The area <span class=\"fl-inline\">dS</span> is measured along the tilted surface. Its normal projection factor is needed unless the patch is horizontal.</p>",
   "C": "<p>For a horizontal graph both derivatives vanish. This expression would give zero just where the field is normal to the surface.</p>",
   "D": "<p>The negative sign would describe the downward orientation. The upward vector area has positive <span class=\"fl-inline\">z</span> component.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 13,
  "why": "<p>A normal points out of the box at every face. On the right face the contribution is <span class=\"fl-inline\">F_x\\,\\Delta y\\,\\Delta z</span>, while the left face contributes its negative. The other two pairs cancel in the same way. A constant field can carry flux through individual faces with zero net outflow.</p>",
  "other": {
   "A": "<p>A vector pointing out of one face of a box points into its opposite face. A single fixed vector cannot orient every face outward.</p>",
   "B": "<p>Taking absolute values makes inward flux positive and counts through-flow twice.</p>",
   "C": "<p>Ignoring the entry faces turns total through-flow into an apparent source. The problem asks for the net outward flux.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>Start just inside the material and step out of it. At the outer surface this step increases <span class=\"fl-inline\">r</span>. At the inner surface it steps into the empty cavity and decreases <span class=\"fl-inline\">r</span>. For a radial field the signed flux from the material is therefore</p><span class=\"fl-display\">4\\pi b^2 F_r(b)-4\\pi a^2 F_r(a).</span>",
  "other": {
   "A": "<p>At the inner face increasing <span class=\"fl-inline\">r</span> takes you from the cavity into the material. Outward from the material points the other way there.</p>",
   "B": "<p>Both of these normals point into the shell. They would reverse the sign of its entire boundary flux.</p>",
   "D": "<p>The inner normal is correct, but leaving the outer surface of the material requires increasing <span class=\"fl-inline\">r</span>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 14,
  "why": "<p>Add the small outflows from all the cells filling <span class=\"fl-inline\">V</span>. Internal faces cancel, leaving the flux through the outer boundary. For a smooth field the divergence theorem gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V\\nabla\\cdot\\mathbf A\\,dV.</span><p>This fixes a single total. Adding a uniform field changes the flux density on some faces while leaving the total unchanged.</p>",
  "other": {
   "A": "<p>Adding a constant field leaves the divergence unchanged but can alter the flux through a chosen open face.</p>",
   "C": "<p>A uniform field can be added without changing the divergence. Its normal component at a given boundary point can be nonzero.</p>",
   "D": "<p>The field <span class=\"fl-inline\">(-y,x,0)</span> has zero divergence and nonzero circulation around a circle centered on the <span class=\"fl-inline\">z</span>-axis. Adding such a field changes this measurement.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 15,
  "why": "<p>A volume integral gives the flux of the complete closed surface. If the cap and original surface are both oriented outward, their fluxes add. Subtract the known cap contribution, retaining its sign.</p><span class=\"fl-display\">\\Phi_S=\\int_V\\nabla\\cdot\\mathbf A\\,dV-\\Phi_{\\rm cap}.</span><p>A negative cap flux increases the inferred outward flux through <span class=\"fl-inline\">S</span>.</p>",
  "other": {
   "A": "<p>The volume integral accounts for both the open surface and the closing cap. This would work only for zero cap flux.</p>",
   "B": "<p>Subtracting the total from the cap gives the negative of the outward flux through <span class=\"fl-inline\">S</span>, as if its normal were reversed.</p>",
   "C": "<p>The cap's outward contribution is already in <span class=\"fl-inline\">Q</span>. Adding it again counts it twice.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 15,
  "why": "<p>The outward normals on the two faces point in opposite directions. For small edges, the difference in <span class=\"fl-inline\">A_x</span> is approximately <span class=\"fl-inline\">(\\partial_x A_x)\\Delta x</span>. Multiplying by the face area gives</p><span class=\"fl-display\">\\Delta\\Phi_x\\simeq(\\partial_x A_x)\\Delta V.</span><p>The other two pairs supply the other terms of the divergence. The argument works for unequal edge lengths.</p>",
  "other": {
   "A": "<p>Opposite faces have opposite outward normals, so equal field values contribute with opposite signs. The change between faces is what survives.</p>",
   "B": "<p>These two faces are separated along <span class=\"fl-inline\">x</span>. Variation along <span class=\"fl-inline\">y</span> runs across each face and does not measure the difference between them.</p>",
   "C": "<p>The normal on either face points along the <span class=\"fl-inline\">x</span> axis. The tangential component <span class=\"fl-inline\">A_y</span> makes no contribution to its flux.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 16,
  "why": "<p>One cell’s outward normal on the interface is the negative of the other’s. At each point the two flux densities are <span class=\"fl-inline\">\\mathbf A\\cdot\\hat{\\mathbf n}</span> and <span class=\"fl-inline\">-\\mathbf A\\cdot\\hat{\\mathbf n}</span>. The pair cancels even if the field varies across that face. Only faces on the external boundary survive the full sum.</p>",
  "other": {
   "A": "<p>The same field points out of one cell and into the other at each point on the interface.</p>",
   "B": "<p>Both cells integrate over the same shared area regardless of their volumes. Neither contribution has priority.</p>",
   "D": "<p>Cancellation occurs point by point because the two normals are opposite. The field can vary across the face.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 17,
  "why": "<p>The transfer is outward from the first cell, so it counts as <span class=\"fl-inline\">+6\\,\\mathrm W</span> there. It enters the second cell, contributing <span class=\"fl-inline\">-6\\,\\mathrm W</span> to that cell’s outward flux. Their combined outward power from this interface is zero, even though the two cells can change temperature.</p>",
  "other": {
   "A": "<p>This adds two unsigned magnitudes. It would count the same transfer as an outward loss from both cells.</p>",
   "B": "<p>This is the outward contribution of the sending cell alone. It omits the neighbor's gain of <span class=\"fl-inline\">6\\,\\mathrm W</span>.</p>",
   "D": "<p>This counts only the receiving cell. The sending cell supplies an equal positive contribution to the outward sum.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 17,
  "why": "<p>Each new internal face appears twice with opposite normals. On the exterior, the new boundary patches simply subdivide the original surface. Their integrals add to the old value. Numerical approximations may change with mesh size, even though this exact identity holds for every subdivision.</p>",
  "other": {
   "A": "<p>Each small cell spans only part of the original volume. Dividing the region does not replicate the total source strength eight times.</p>",
   "B": "<p>New shared faces occur with opposite normals, so adding signed fluxes gives zero on each internal interface.</p>",
   "C": "<p>Only the internal faces are paired. The outer parts still cover the unpaired original boundary.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 18,
  "why": "<p>Heat flowing out reduces the thermal energy <span class=\"fl-inline\">U</span>. A volume source adds power. With heat-flux density <span class=\"fl-inline\">\\mathbf h</span>, outward area element <span class=\"fl-inline\">d\\mathbf a</span> and source power per volume <span class=\"fl-inline\">s</span>, the balance is</p><span class=\"fl-display\">\\frac{dU}{dt}=\\int_V s\\,dV-\\oint_{\\partial V}\\mathbf h\\cdot d\\mathbf a.</span><p>Both terms have units of watts. The temperature can vary within the volume.</p>",
  "other": {
   "A": "<p>This gives the negative of the storage rate. It predicts a loss when a heater supplies energy to a perfectly insulated region.</p>",
   "C": "<p>A positive <span class=\"fl-inline\">H</span> carries energy out of the region. Adding it to <span class=\"fl-inline\">P</span> would treat heat loss as a second input.</p>",
   "D": "<p>This assigns the source a negative sign. With the boundary insulated, positive <span class=\"fl-inline\">P</span> must increase <span class=\"fl-inline\">U</span>.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 19,
  "why": "<p>Every second the heater supplies <span class=\"fl-inline\">80\\,\\mathrm J</span> and the boundary lets <span class=\"fl-inline\">95\\,\\mathrm J</span> escape. The stored energy changes by <span class=\"fl-inline\">80-95=-15\\,\\mathrm J</span> each second. The heater slows the loss, but its power is too low to hold the total energy fixed.</p>",
  "other": {
   "A": "<p>The two transfers run in opposite directions, so their magnitudes must enter the balance with different signs.</p>",
   "C": "<p>The magnitude of the difference is correct, but the outgoing power exceeds the input. The stored energy must decrease.</p>",
   "D": "<p>This accounts only for the boundary loss. The heater replenishes <span class=\"fl-inline\">80\\,\\mathrm J</span> of energy each second.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 19,
  "why": "<p>Use the divergence theorem to turn outward surface flow into a volume integral. Source-free energy balance then reads</p><span class=\"fl-display\">\\int_V(c_V\\partial_t T+\\nabla\\cdot\\mathbf h)\\,dV=0.</span><p>If the continuous integrand were positive or negative at a point, it would have that sign in a sufficiently small neighborhood. The balance would fail for that neighborhood. Thus the integrand must vanish pointwise.</p>",
  "other": {
   "A": "<p>This relation specifies the material response. Energy conservation supplies a balance before any relation between flux and temperature is chosen.</p>",
   "C": "<p>With positive divergence, energy is leaving faster than it enters. This sign would make a source-free solid warm as it loses heat.</p>",
   "D": "<p>Vanishing divergence would follow in a steady source-free state. During cooling or heating the local energy can change.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 20,
  "why": "<p>The divergence theorem applies to any smooth flux field. It tells us how to express its net outflow locally. A separate material law relates the flux to the temperature gradient. For an isotropic conductor, substitution of Fourier’s law gives</p><span class=\"fl-display\">c_V\\partial_t T=\\nabla\\cdot(\\kappa\\nabla T).</span><p>Only for spatially uniform conductivity can <span class=\"fl-inline\">\\kappa</span> be taken outside the divergence in general.</p>",
  "other": {
   "B": "<p>The conversion from boundary flux to volume divergence works for many shapes. A choice of shape cannot fix the conductivity.</p>",
   "C": "<p>A temperature gradient can drive heat through a shared face. The two cells count that transfer with opposite signs, with no requirement that it vanish.</p>",
   "D": "<p>Heat can cross a region's boundary in either direction. The sign follows from the temperature distribution and the chosen normal.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 21,
  "why": "<p>On each edge the directed element <span class=\"fl-inline\">d\\boldsymbol\\ell</span> reverses, while the field at that position stays fixed. Each dot product changes sign. Reversing the order of the edges does nothing further to their sum.</p><span class=\"fl-display\">\\Gamma_{-C}=-\\Gamma_C.</span>",
  "other": {
   "A": "<p>Closing a polygon makes its directed steps sum to zero. The velocity sampled at each step can vary, so circulation need not vanish.</p>",
   "B": "<p>Each edge now contributes the negative of its earlier dot product, even though the velocity field itself is steady.</p>",
   "D": "<p>The new trip retraces the boundary once. It has the same magnitude of circulation as the original trip.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 21,
  "why": "<p>A directed element is <span class=\"fl-inline\">d\\boldsymbol\\ell=\\hat{\\mathbf t}\\,ds</span>, where <span class=\"fl-inline\">\\hat{\\mathbf t}</span> points along the walk. Only the component along that tangent contributes. For example, a purely vertical field has zero circulation around a horizontal loop even if it carries substantial flux through the enclosed area.</p>",
  "other": {
   "A": "<p>This gives the field's flux through the disk. For an area calculation of circulation one needs the flux of the <b>curl</b>.</p>",
   "B": "<p>The radial direction at the rim is perpendicular to the direction of walking. It contributes nothing to the tangential dot product.</p>",
   "C": "<p>The magnitude would assign positive contributions even where the field points directly against the chosen traversal.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 22,
  "why": "<p>Divide the rectangle into four directed segments. Choose one traversal and on each side integrate the field component along that side. Each corner occupies zero length, so a bounded field gives no separate contribution there. The returning sides generally have decreasing coordinates.</p>",
  "other": {
   "B": "<p>The outward normal selects flux across a side. Circulation selects motion along it.</p>",
   "C": "<p>The two vertical sides have constant <span class=\"fl-inline\">x</span>, and one horizontal side must be traversed toward decreasing <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>A rounded corner contributes at most the maximum field magnitude times its arc length, which tends to zero.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 23,
  "why": "<p>With <span class=\"fl-inline\">C_j</span> following one another around the boundary, the line integral is additive.</p><span class=\"fl-display\">\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=\\sum_{j=1}^{4}\\int_{C_j}\\mathbf A\\cdot d\\boldsymbol\\ell.</span><p>An outward normal is used to measure flux. Circulation uses the tangent, with its sign fixed by traversal. As a check, on opposite sides of a rectangle in a constant field the contributions cancel in pairs.</p>",
  "other": {
   "A": "<p>This would compute a different quantity and cannot even parameterize the two vertical sides by increasing <span class=\"fl-inline\">x</span>.</p>",
   "B": "<p>A bounded field integrated over a point contributes zero. The new tangent belongs to the next segment.</p>",
   "C": "<p>Additivity gives exactly the full line integral when the four pieces cover the path once in order.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 23,
  "why": "<p>Orient the surface and follow its boundary by the right-hand rule. Stokes’ theorem sums local rotations over that surface, leaving only the line integral on its rim.</p><span class=\"fl-display\">\\oint_{\\partial S}\\mathbf A\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf a.</span><p>A different spanning surface gives the same result if it is also in the smooth domain and induces the same direction around the rim.</p>",
  "other": {
   "A": "<p>The field itself can pass normally through the disk and have no tangential component around the boundary. Its flux need not equal circulation.</p>",
   "B": "<p>The magnitude would count an oppositely directed curl positively and a tangent curl at full size. Both conflict with the signed projection.</p>",
   "C": "<p>Divergence gives local net outflow per volume. Its area integral has no general equality to the circulation on the rim.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 24,
  "why": "<p>The divergence theorem connects a volume to its closed surface. An open surface has a boundary curve instead. Stokes’ theorem connects curl flux on the surface to circulation around that curve. Here the result is <span class=\"fl-inline\">2\\times3=6\\,\\mathrm{m^2/s}</span>, positive for the specified traversal.</p>",
  "other": {
   "A": "<p>Every point contributes a positive normal curl component for the specified orientation. These contributions cannot cancel.</p>",
   "C": "<p>This is the circulation for a clockwise traversal as viewed from above.</p>",
   "D": "<p>There is no closed surface bounding a volume in this calculation. Stokes' theorem relates the open patch directly to its rim.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 25,
  "why": "<p>Walk counterclockwise from above. The right and left edges together give approximately <span class=\"fl-inline\">(\\partial_x A_y)h^2</span>. The lower and upper edges contribute <span class=\"fl-inline\">-(\\partial_y A_x)h^2</span> because the upper edge runs toward decreasing <span class=\"fl-inline\">x</span>. Dividing by the square’s area and shrinking it gives</p><span class=\"fl-display\">(\\nabla\\times\\mathbf A)_z=\\partial_x A_y-\\partial_y A_x.</span>",
  "other": {
   "B": "<p>The derivative order gives the negative of the <span class=\"fl-inline\">z</span> component of curl. It corresponds to the clockwise circulation.</p>",
   "C": "<p>These diagonal derivatives form the planar divergence and measure net outward flow across the square's edges.</p>",
   "D": "<p>The change in field between opposite edges supplies one factor of <span class=\"fl-inline\">h</span>, and the length of the edges supplies another.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 25,
  "why": "<p>Neighboring patches traverse their common edge in opposite directions. When all the little circulations are added, only the original boundary remains. Each small contribution is the normal curl component times patch area to leading order. Dividing by a volume would also give the wrong dimensions.</p>",
  "other": {
   "A": "<p>Divergence measures expansion in a volume. The cancellation of interior edge traversals instead leaves a surface integral of curl.</p>",
   "B": "<p>A small-loop circulation is proportional to area. Curl magnitude also discards its orientation relative to the patch.</p>",
   "C": "<p>An open surface can have a rim without enclosing any volume. Its patches supply oriented areas.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 26,
  "why": "<p>Point the right thumb along the upward normal. The fingers curl counterclockwise as viewed from above. At the point on the positive <span class=\"fl-inline\">x</span> axis they point along <span class=\"fl-inline\">+y</span>, a useful way to check the orientation without relying on a sketch.</p>",
  "other": {
   "B": "<p>At the rightmost point, downward motion in the drawing follows the clockwise sense for a viewer on <span class=\"fl-inline\">+z</span>.</p>",
   "C": "<p>This is the outward radius at that point. The positive tangent must be perpendicular to it.</p>",
   "D": "<p>This points toward the center along the diameter. A tangent step stays on the rim to first order.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 27,
  "why": "<p>Reversing the normal reverses the sign of the curl flux. To keep Stokes’ theorem consistent, the boundary traversal must reverse too. With the thumb pointing down, the fingers appear clockwise to an observer above the disk. A viewer below sees the opposite sense.</p>",
  "other": {
   "A": "<p>With the right thumb pointing upward, the fingers trace a counterclockwise path as seen from above.</p>",
   "B": "<p>The orientation is set by the normal before the field is evaluated. Curl affects the numerical sign of the integral for that choice.</p>",
   "D": "<p>Changing the normal reverses the corresponding positive direction even on a perfectly circular boundary.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 27,
  "why": "<p>Give the two surfaces normals that induce the same boundary direction. For a smooth field Stokes’s theorem equates the flux of its curl through either surface to the same line integral. The two areas can be different because the normal component of the curl can vary across them.</p>",
  "other": {
   "A": "<p>The integrand is a signed projection that need not stay constant during a deformation.</p>",
   "B": "<p>A singularity on a proposed surface can invalidate Stokes’s theorem there.</p>",
   "D": "<p>A smooth nonzero field with a constant curl also gives equal fluxes through surfaces with a common oriented boundary.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 28,
  "why": "<p>Call the disk <span class=\"fl-inline\">S_1</span> and the membrane <span class=\"fl-inline\">S_2</span>. If the field is smooth on the relevant surfaces and their orientations both give the same traversal of <span class=\"fl-inline\">C</span>, then</p><span class=\"fl-display\">\\begin{aligned}\\int_{S_1}(\\nabla\\times\\mathbf A)\\cdot d\\mathbf S&amp;=\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell\\\\&amp;=\\int_{S_2}(\\nabla\\times\\mathbf A)\\cdot d\\mathbf S.\\end{aligned}</span><p>A larger membrane can have a smaller normal component. Before applying this equality, check that neither surface crosses a singularity of the field.</p>",
  "other": {
   "A": "<p>A larger area does not by itself give a larger integral of a signed normal component.</p>",
   "C": "<p>Stokes’s theorem requires appropriate smoothness on the surfaces. It permits nonzero fields and nonzero curl.</p>",
   "D": "<p>The common boundary integral determines both fluxes without measuring the new area.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 29,
  "why": "<p>A closed curve can be contracted within this region. Zero curl then gives zero circulation around every such loop. The integral from a fixed reference point to <span class=\"fl-inline\">P</span> has the same value on all allowed paths, so it defines a single-valued <span class=\"fl-inline\">\\psi(P)</span> with <span class=\"fl-inline\">\\mathbf A=\\nabla\\psi</span>. The reference value fixes the additive constant.</p>",
  "other": {
   "A": "<p>The gradient of <span class=\"fl-inline\">x</span> is a constant nonzero vector with zero curl everywhere.</p>",
   "B": "<p>The gradient of <span class=\"fl-inline\">x^2</span> has zero curl but divergence <span class=\"fl-inline\">2</span>. These operations test different derivatives.</p>",
   "D": "<p>A uniform field normal to a flat disk gives nonzero flux through it even though all field derivatives vanish.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 29,
  "why": "<p>Take the nonzero uniform field <span class=\"fl-inline\">\\mathbf A=\\hat{\\mathbf x}</span>. This is <span class=\"fl-inline\">\\nabla x</span>, so its line integral is <span class=\"fl-inline\">x_{\\rm end}-x_{\\rm start}</span>. That difference vanishes on every loop even though the field never vanishes. For a general curl-free field, contractible loops in the smooth region likewise have zero circulation.</p>",
  "other": {
   "A": "<p>Each sufficiently small circle bounds a disk within the smooth region. Stokes' theorem then gives zero circulation if curl vanishes.</p>",
   "C": "<p>An exact retracing negates each step of the original integral for any fixed field. The sum is always zero.</p>",
   "D": "<p>If the curl vector is zero, every projection onto a disk normal must also be zero.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 30,
  "why": "<p>For any volume contained in the smooth region, the divergence theorem gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V 0\\,dV=0.</span><p>Outflow balances inflow. A uniform stream, for example, enters one face of a box and leaves the opposite one. Locally a smooth divergence-free field can be written as the curl of a vector potential.</p>",
  "other": {
   "B": "<p>Uniform flow across the box gives nonzero entry and exit fluxes on two faces without a local source.</p>",
   "C": "<p>Straight streamlines of a constant field can enter through one face and leave through the opposite face.</p>",
   "D": "<p>Rigid rotation <span class=\"fl-inline\">(-y,x,0)</span> has zero divergence and nonzero curl. Such a field cannot be a gradient.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 31,
  "why": "<p>The top face has outward normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>, so its flux is <span class=\"fl-inline\">BS</span>. The bottom contributes <span class=\"fl-inline\">-BS</span>, and the vertical sides contribute zero. This accounts for zero net flux without imposing zero flux on the open top face.</p>",
  "other": {
   "A": "<p>The top has upward normal parallel to the field. It contributes <span class=\"fl-inline\">BS</span> even though the sum over the box vanishes.</p>",
   "C": "<p>This adds the absolute top and bottom contributions. The bottom normal points down, so its signed contribution is <span class=\"fl-inline\">-BS</span>.</p>",
   "D": "<p>The field crosses the top in the outward direction, and an equal amount enters through the opposite face. The total drops to zero.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 31,
  "why": "<p>On the circle the field is tangent and has magnitude <span class=\"fl-inline\">1/R</span>. Its direction follows the positive traversal. The factor of <span class=\"fl-inline\">R</span> in arc length cancels the radial dependence.</p><span class=\"fl-display\">\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=\\int_0^{2\\pi}\\frac1R R\\,d\\phi=2\\pi.</span><p>The curl vanishes off the axis, but the disk bounded by this loop crosses the excluded axis.</p>",
  "other": {
   "A": "<p>The plane disk contains an excluded point. Local zero curl away from the axis does not make the integral around this loop vanish.</p>",
   "B": "<p>This is just the circumference. The field strength on that circle is <span class=\"fl-inline\">1/R</span>.</p>",
   "C": "<p>This keeps the field factor <span class=\"fl-inline\">1/R</span> and integrates over angle alone. The arc element is <span class=\"fl-inline\">R\\,d\\phi</span>.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 32,
  "why": "<p>A loop winding once around the excluded axis cannot bound a surface lying wholly in the smooth domain. Cut a small hole in the disk instead. The annulus has an inner boundary with the opposite traversal. Its circulation cancels the outer one, consistent with zero curl on the annulus.</p>",
  "other": {
   "A": "<p>Stokes' theorem also permits curved surfaces and nonplanar boundary loops. The field must be regular on the spanning surface.</p>",
   "B": "<p>Circulation integrates the tangential component. A purely azimuthal vortex has zero radial field and can still give a finite circulation.</p>",
   "C": "<p>Reversing traversal sends a nonzero circulation to its negative, preserving the magnitude.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 33,
  "why": "<p>A sphere of radius <span class=\"fl-inline\">R</span> has area <span class=\"fl-inline\">4\\pi R^2</span> and normal field <span class=\"fl-inline\">C/R^2</span>. The factors of <span class=\"fl-inline\">R</span> cancel, giving <span class=\"fl-inline\">4\\pi C</span>. The zero ordinary divergence at positive radius implies equal fluxes on concentric spheres. It does not tell us the flux through a sphere enclosing the undefined origin is zero.</p>",
  "other": {
   "A": "<p>The singularity at the center prevents using zero ordinary divergence throughout the ball. The outward normal component is positive over the entire sphere.</p>",
   "C": "<p>The missing area factor <span class=\"fl-inline\">R^2</span> cancels the radial falloff when the field is integrated over the sphere.</p>",
   "D": "<p>Multiplying by the sphere area alone treats the normal field as <span class=\"fl-inline\">C</span> at every radius. It actually falls as <span class=\"fl-inline\">C/R^2</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 33,
  "why": "<p>Excise a smaller sphere of radius <span class=\"fl-inline\">a</span>. For the remaining material the inner normal is <span class=\"fl-inline\">-\\hat{\\mathbf r}</span>, so the inner contribution is <span class=\"fl-inline\">-(C/a^2)4\\pi a^2=-4\\pi C</span>. This cancels the outer flux. It stays finite as <span class=\"fl-inline\">a</span> shrinks because the field diverges just fast enough to offset the shrinking area.</p>",
  "other": {
   "B": "<p>This is the outward flux for the removed ball. The shell's normal on that same interface points in the opposite direction.</p>",
   "C": "<p>Shrinking the hole decreases its area as <span class=\"fl-inline\">a^2</span>, but the field grows as <span class=\"fl-inline\">1/a^2</span>. The product stays finite and nonzero.</p>",
   "D": "<p>The local field diverges near the origin, while its integral over the shrinking spherical area remains bounded.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 34,
  "why": "<p>The gradient theorem measures the change of a scalar between endpoints. Stokes’ theorem relates circulation on a rim to curl flux over a surface. Gauss’s theorem relates flux on a closed surface to the integral of divergence in its volume. In each case the boundary has one fewer dimension than the region.</p>",
  "other": {
   "B": "<p>The gradient is correctly placed. Stokes' theorem uses curl at the surface step, while divergence relates a volume to its enclosing surface.</p>",
   "C": "<p>The middle operator is right. At the ends of a path we compare scalar values, and through a closed surface we measure net flux.</p>",
   "D": "<p>Curl belongs with a loop bounding an oriented surface. A path with two endpoints calls for the gradient of a scalar.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 35,
  "why": "<p>The measurement runs along a closed curve, so the boundary is a line. For a smooth field on a spanning surface, Stokes’ theorem gives that line integral from the surface integral of the normal component of curl. Gauss’s theorem would require the outward flux on a closed surface.</p>",
  "other": {
   "A": "<p>The divergence integrated over a volume would measure a net flux across a closed boundary. The bowl is open.</p>",
   "B": "<p>Integrating the normal field gives the flux through the bowl. Circulation around the rim requires the normal component after taking a curl.</p>",
   "D": "<p>An unsigned magnitude cannot change sign when the boundary traversal reverses. It also does not isolate local rotation.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 36,
  "why": "<p>Rotational symmetry makes the radial component constant on a sphere of radius <span class=\"fl-inline\">R</span>. It can therefore be pulled outside the flux integral, giving <span class=\"fl-inline\">\\Phi=4\\pi R^2 F_r(R)</span>. Without that symmetry, division by area would give only the mean normal component.</p>",
  "other": {
   "B": "<p>The divergence theorem constrains one integral. A change of field on one part of a nonsymmetric boundary can be compensated elsewhere.</p>",
   "C": "<p>A field such as <span class=\"fl-inline\">\\mathbf A=\\mathbf r</span> has positive outward flux on any centered sphere of positive radius.</p>",
   "D": "<p>The interior may contain sources. Only the common radial value on the chosen sphere is needed to write <span class=\"fl-inline\">\\Phi=4\\pi R^2 A_r(R)</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 36,
  "why": "<p>The divergence theorem evaluates the total as <span class=\"fl-inline\">qV</span> even on a complicated boundary. To see why more information is needed for the local field, add a constant vector to any solution. Its divergence is zero, so the total stays fixed while individual normal components can change.</p>",
  "other": {
   "A": "<p>Adding any constant vector leaves the divergence fixed and can change the field direction on the boundary.</p>",
   "B": "<p>Adding a rigid rotation keeps the same divergence while changing circulation around loops normal to the rotation axis.</p>",
   "C": "<p>A uniform added field can increase flux through one half and reduce it by the same amount through the other. The total stays fixed.</p>"
  }
 },
 "FRQ-01": {
  "page": 37,
  "why": "<p><b>(a)</b> Differentiate both coordinates with respect to <span class=\"fl-inline\">t</span>. The tangent is <span class=\"fl-inline\">(1,2t)</span>, so <span class=\"fl-inline\">d\\mathbf r=(1,2t)\\,dt</span>.</p><p><b>(b)</b> Along the curve <span class=\"fl-inline\">x=t</span> and <span class=\"fl-inline\">y=t^2</span>. The field uses these coordinates in the opposite order, giving <span class=\"fl-inline\">\\mathbf A(\\mathbf r(t))=(t^2,t)</span>.</p><p><b>(c)</b> Form the dot product before integrating. The horizontal motion contributes <span class=\"fl-inline\">t^2\\,dt</span> and the vertical motion contributes <span class=\"fl-inline\">2t^2\\,dt</span>.</p><span class=\"fl-display\">\\int_C\\mathbf A\\cdot d\\mathbf r=\\int_0^2 3t^2\\,dt=[t^3]_0^2=8.</span><p><b>(d)</b> The product rule gives <span class=\"fl-inline\">d(xy)=y\\,dx+x\\,dy</span>. Thus <span class=\"fl-inline\">\\psi=xy</span> has the required gradient. Its endpoint change is <span class=\"fl-inline\">\\psi(2,4)-\\psi(0,0)=8</span>, in agreement with the integral.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate both coordinates and form the directed element.</li><li><b>(b)</b> Substitute both coordinates in the correct component order.</li><li><b>(c)</b> Form the dot product, integrate with the given limits and evaluate.</li><li><b>(d)</b> Find a potential, check its gradient and subtract the endpoint values.</li></ul><p><b>Alternative approach.</b> Use <span class=\"fl-inline\">x</span> as the parameter, so <span class=\"fl-inline\">y=x^2</span> and <span class=\"fl-inline\">dy=2x\\,dx</span> along the curve.</p><p><b>Common errors.</b> Multiplying field magnitude by arc length would count a transverse force as work. Keep the direction of each displacement.</p>"
 },
 "FRQ-02": {
  "page": 38,
  "why": "<p><b>(a)</b> The product <span class=\"fl-inline\">xy</span> contributes to both partial derivatives. The gradient is <span class=\"fl-inline\">(2x+y,x+2y)</span>.</p><p><b>(b)</b> This smooth polynomial is single-valued throughout the plane. The gradient theorem therefore gives</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P)=1+2+4=7.</span><p><b>(c)</b> On the first leg <span class=\"fl-inline\">y=0</span> and only the <span class=\"fl-inline\">x</span> component contributes. On the second <span class=\"fl-inline\">x=1</span> and the displacement is vertical.</p><span class=\"fl-display\">\\begin{aligned}I_1&amp;=\\int_0^1 2x\\,dx=1,\\\\I_2&amp;=\\int_0^2(1+2y)\\,dy=[y+y^2]_0^2=6.\\end{aligned}</span><p>Adding gives <span class=\"fl-inline\">7</span>, exactly the endpoint result.</p><p><b>(d)</b> Exchanging the endpoints gives <span class=\"fl-inline\">\\psi(P)-\\psi(Q)=-7</span>. The return route need not retrace the outward trip.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate the two squares and include both contributions from the mixed term.</li><li><b>(b)</b> State the endpoint difference and evaluate both endpoints.</li><li><b>(c)</b> Compute the horizontal and vertical integrals and add them.</li><li><b>(d)</b> Swap endpoints, obtain the return sign and state the value.</li></ul><p><b>Alternative approach.</b> An extra check along <span class=\"fl-inline\">(t,2t)</span> gives <span class=\"fl-inline\">\\int_0^1 14t\\,dt=7</span>.</p><p><b>Common errors.</b> On the vertical leg the field must be evaluated at <span class=\"fl-inline\">x=1</span>. Dropping that term loses two units of the integral.</p>"
 },
 "FRQ-03": {
  "page": 39,
  "why": "<p><b>(a)</b> Check the transverse derivatives as functions over the whole plane.</p><span class=\"fl-display\">\\partial_y A_x=2x+1=\\partial_x A_y.</span><p>The field is smooth on a simply connected domain, so this equality is sufficient for a global potential.</p><p><b>(b)</b> Integrate <span class=\"fl-inline\">A_x</span> at fixed <span class=\"fl-inline\">y</span>. The integration constant may depend on <span class=\"fl-inline\">y</span>, giving <span class=\"fl-inline\">\\psi=x^2y+xy+g(y)</span>. Now <span class=\"fl-inline\">\\partial_y\\psi=x^2+x+g'(y)</span> must equal <span class=\"fl-inline\">A_y</span>, so <span class=\"fl-inline\">g'(y)=3y^2</span>. Hence</p><span class=\"fl-display\">\\psi=x^2y+xy+y^3+C.</span><p><b>(c)</b> The integral is <span class=\"fl-inline\">\\psi(1,1)-\\psi(0,0)=3</span>. The arbitrary constant cancels.</p><p><b>(d)</b> Every closed path returns to the same scalar value. Its circulation is zero even when the field is large along parts of the path.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Evaluate both transverse derivatives and apply the domain condition.</li><li><b>(b)</b> Integrate one component, match the other and recover the potential.</li><li><b>(c)</b> Use the endpoint theorem, cancel the constant and evaluate.</li><li><b>(d)</b> Identify the closed endpoints, use single-valuedness and state the circulation.</li></ul><p><b>Alternative approach.</b> Integrating <span class=\"fl-inline\">A_y</span> first gives <span class=\"fl-inline\">x^2y+xy+y^3+h(x)</span>. The <span class=\"fl-inline\">x</span> component then forces <span class=\"fl-inline\">h'(x)=0</span>.</p><p><b>Common errors.</b> Treating the first integration constant as a number loses the entire <span class=\"fl-inline\">y^3</span> contribution.</p>"
 },
 "FRQ-04": {
  "page": 40,
  "why": "<p><b>(a)</b> The physical area is <span class=\"fl-inline\">S=\\pi(0.30\\,\\mathrm m)^2=0.09\\pi\\,\\mathrm{m^2}</span>. Tilting the disk does not change its area.</p><p><b>(b)</b> The normal already has unit length because <span class=\"fl-inline\">3^2+4^2=5^2</span>. Only its vertical component contributes, so <span class=\"fl-inline\">\\mathbf A\\cdot\\hat{\\mathbf n}=10(4/5)=8</span> in field units.</p><p><b>(c)</b> The field and normal are constant. The flux in field units times square meters is</p><span class=\"fl-display\">\\Phi=(\\mathbf A\\cdot\\hat{\\mathbf n})S=8(0.09\\pi)=0.72\\pi\\approx2.26.</span><p><b>(d)</b> Reversing the normal negates the dot product, giving <span class=\"fl-inline\">-0.72\\pi</span> in the same units. The disk and the field have stayed fixed.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use the radius, square it and give the area with units.</li><li><b>(b)</b> Check the normal, form the dot product and evaluate.</li><li><b>(c)</b> Use uniformity, multiply by area and report the signed flux.</li><li><b>(d)</b> Reverse the normal, retain the magnitude and give the new signed flux.</li></ul><p><b>Alternative approach.</b> The horizontal projection has area <span class=\"fl-inline\">4S/5</span>. Multiply by the full field magnitude to recover the same positive flux.</p><p><b>Common errors.</b> Project either the field or the area once. Projecting both introduces a second, spurious cosine.</p>"
 },
 "FRQ-05": {
  "page": 41,
  "why": "<p><b>(a)</b> Hold the other parameter fixed in each derivative. The tangents are <span class=\"fl-inline\">\\mathbf r_u=(1,0,v)</span> and <span class=\"fl-inline\">\\mathbf r_v=(0,1,u)</span>.</p><p><b>(b)</b> Their cross product has positive vertical component, as required.</p><span class=\"fl-display\">d\\mathbf a=(\\mathbf r_u\\times\\mathbf r_v)\\,du\\,dv=(-v,-u,1)\\,du\\,dv.</span><p><b>(c)</b> Dotting with <span class=\"fl-inline\">\\hat{\\mathbf z}</span> picks out the last component. Thus</p><span class=\"fl-display\">\\Phi=\\int_0^1\\int_0^1 1\\,du\\,dv=1.</span><p><b>(d)</b> The projection of the patch onto the horizontal plane covers the unit square once. Wherever the surface tilts, its extra area is exactly compensated by a smaller vertical component of its unit normal.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate in each parameter and retain the two different slopes.</li><li><b>(b)</b> Form the cross product, check its sign and include both differentials.</li><li><b>(c)</b> Project the field, use the unit-square limits and integrate.</li><li><b>(d)</b> Identify the projected plane, give the projected area and explain the slope cancellation.</li></ul><p><b>Alternative approach.</b> For the graph <span class=\"fl-inline\">z=xy</span>, use the upward area element <span class=\"fl-inline\">(-\\partial_x z,-\\partial_y z,1)\\,dx\\,dy</span>.</p><p><b>Common errors.</b> The magnitude of the cross product gives actual area. Flux still needs the projection of the field onto the normal.</p>"
 },
 "FRQ-06": {
  "page": 43,
  "why": "<p><b>(a)</b> In Cartesian form each component is <span class=\"fl-inline\">k</span> times its own coordinate. Thus <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=k+k+k=3k</span>, including at the center.</p><p><b>(b)</b> Gauss’s theorem converts the boundary integral to a constant times the ball’s volume.</p><span class=\"fl-display\">\\Phi=\\int_V3k\\,dV=3k\\frac{4\\pi R^3}{3}=4\\pi kR^3.</span><p><b>(c)</b> On the sphere <span class=\"fl-inline\">\\hat{\\mathbf n}=\\hat{\\mathbf r}</span> and <span class=\"fl-inline\">\\mathbf A\\cdot\\hat{\\mathbf n}=kR</span>. Multiplying by the surface area <span class=\"fl-inline\">4\\pi R^2</span> reproduces <span class=\"fl-inline\">4\\pi kR^3</span>.</p><p><b>(d)</b> Doubling the radius doubles the normal component and quadruples the area. The flux grows by a factor of eight, just as the volume containing a uniform source density does.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate each component along its axis.</li><li><b>(b)</b> Apply Gauss’s theorem, insert the ball volume and simplify.</li><li><b>(c)</b> Use the radial normal, take the normal component and multiply by area.</li><li><b>(d)</b> Identify the linear field factor, the quadratic area factor and the cubic total.</li></ul><p><b>Alternative approach.</b> Compare the flux difference between neighboring radii with the volume of their thin shell. The ratio tends to <span class=\"fl-inline\">3k</span>.</p><p><b>Common errors.</b> A radial component growing as <span class=\"fl-inline\">kr</span> gives a constant divergence. The flux uses the field at the boundary, while Gauss’s volume integral uses the divergence.</p>"
 },
 "FRQ-07": {
  "page": 44,
  "why": "<p><b>(a)</b> Differentiate the components along their own axes. The divergence is <span class=\"fl-inline\">2x+2y+2z</span>.</p><p><b>(b)</b> For the <span class=\"fl-inline\">2x</span> term, integrating over the transverse square contributes a factor of <span class=\"fl-inline\">a^2</span>. The other two terms give the same result by symmetry.</p><span class=\"fl-display\">\\int_V 2x\\,dV=a^2\\int_0^a 2x\\,dx=a^4.</span><p>Hence the integral of the divergence is <span class=\"fl-inline\">3a^4</span>.</p><p><b>(c)</b> At <span class=\"fl-inline\">x=a</span> the outward normal is <span class=\"fl-inline\">\\hat{\\mathbf x}</span> and the normal component is <span class=\"fl-inline\">a^2</span>. Over area <span class=\"fl-inline\">a^2</span> this gives flux <span class=\"fl-inline\">a^4</span>. The same argument applies at <span class=\"fl-inline\">y=a</span> and <span class=\"fl-inline\">z=a</span>.</p><p><b>(d)</b> At <span class=\"fl-inline\">x=0</span>, <span class=\"fl-inline\">y=0</span> and <span class=\"fl-inline\">z=0</span> the respective normal components vanish. A tangential field on those faces adds nothing. The six-face sum is <span class=\"fl-inline\">3a^4</span>, matching the volume calculation.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate all three components.</li><li><b>(b)</b> Integrate one term, include the transverse area and sum all three.</li><li><b>(c)</b> Project on the outer faces, include their area and sum contributions.</li><li><b>(d)</b> Identify the three zero faces, explain their vanishing projection and compare totals.</li></ul><p><b>Alternative approach.</b> The mean of each coordinate over the cube is <span class=\"fl-inline\">a/2</span>. The mean divergence is therefore <span class=\"fl-inline\">3a</span> and the volume is <span class=\"fl-inline\">a^3</span>.</p><p><b>Common errors.</b> Even on a face with zero normal component the field itself may be nonzero. Use its projection when evaluating flux.</p>"
 },
 "FRQ-08": {
  "page": 45,
  "why": "<p><b>(a)</b> Outward means leaving the shell material. At <span class=\"fl-inline\">r=b</span> the normal is <span class=\"fl-inline\">+\\hat{\\mathbf r}</span>. At <span class=\"fl-inline\">r=a</span> it is <span class=\"fl-inline\">-\\hat{\\mathbf r}</span>, toward the center.</p><p><b>(b)</b> Only the shell volume belongs in the divergence integral. Subtract the cavity volume to find</p><span class=\"fl-display\">\\Phi_{\\rm shell}=\\int_V s\\,dV=\\frac{4\\pi s}{3}(b^3-a^3).</span><p><b>(c)</b> Let <span class=\"fl-inline\">\\Phi_a</span> and <span class=\"fl-inline\">\\Phi_b</span> both use the increasing-radius normal. The shell convention reverses only the inner contribution, giving <span class=\"fl-inline\">\\Phi_{\\rm shell}=\\Phi_b-\\Phi_a</span>.</p><p><b>(d)</b> For <span class=\"fl-inline\">s=0</span>, <span class=\"fl-inline\">\\Phi_b=\\Phi_a</span>. Either flux can be nonzero. A source inside the cavity can send the same flux across both spheres without creating any in the shell.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Define outward from material and state the two normals.</li><li><b>(b)</b> Apply Gauss’s theorem, remove the cavity volume and include the source density.</li><li><b>(c)</b> Define the radial fluxes, reverse the inner sign and give the relation.</li><li><b>(d)</b> Set the total to zero, equate the two sphere fluxes and interpret the result.</li></ul><p><b>Alternative approach.</b> Sketch the inner and outer normals first, then compute the difference in radial flux as the integral of <span class=\"fl-inline\">4\\pi r^2s</span> from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span>.</p><p><b>Common errors.</b> Applying Gauss’s theorem separately to the two solid balls would require information about the excluded interior.</p>"
 },
 "FRQ-09": {
  "page": 46,
  "why": "<p><b>(a)</b> Choose a fixed reference temperature <span class=\"fl-inline\">T_*</span> and add the thermal energy of the volume elements.</p><span class=\"fl-display\">U=\\int_V c_V(T-T_*)\\,dV.</span><p><b>(b)</b> The heater adds power throughout the volume. Positive outward flux carries energy away.</p><span class=\"fl-display\">\\frac{dU}{dt}=\\int_V s\\,dV-\\oint_{\\partial V}\\mathbf h\\cdot d\\mathbf a.</span><p><b>(c)</b> By the divergence theorem the outward flux equals <span class=\"fl-inline\">\\int_V\\nabla\\cdot\\mathbf h\\,dV</span>. Differentiate the stored energy in the fixed region and collect all terms.</p><span class=\"fl-display\">\\int_V(c_V\\partial_t T+\\nabla\\cdot\\mathbf h-s)\\,dV=0.</span><p><b>(d)</b> If the continuous integrand differed from zero somewhere, a sufficiently small region around that point would give a nonzero integral. Since the balance holds for every such region,</p><span class=\"fl-display\">c_V\\partial_t T=s-\\nabla\\cdot\\mathbf h.</span><p>Each term is power per volume.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose the reference, form the energy density and integrate.</li><li><b>(b)</b> Use a storage rate, add source power and subtract outward flux.</li><li><b>(c)</b> Apply Gauss’s theorem, retain the sign and combine the volume terms.</li><li><b>(d)</b> Use arbitrary subvolumes, invoke smoothness and give the local equation.</li></ul><p><b>Alternative approach.</b> Start with the energy balance on a small rectangular box, divide by its volume and let each side shrink.</p><p><b>Common errors.</b> One global balance allows errors in different places to cancel. Obtaining a local law requires balances for arbitrarily small regions.</p>"
 },
 "FRQ-10": {
  "page": 47,
  "why": "<p><b>(a)</b> The region is fixed, so differentiation in time can pass through the integral. The diffusivity is uniform.</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V T\\,dV=D\\int_V\\nabla^2T\\,dV.</span><p><b>(b)</b> Write the Laplacian as <span class=\"fl-inline\">\\nabla\\cdot(\\nabla T)</span>. Gauss’s theorem turns the right-hand side into</p><span class=\"fl-display\">D\\oint_{\\partial V}\\nabla T\\cdot\\hat{\\mathbf n}\\,dS=0,</span><p>since the normal derivative vanishes on every patch.</p><p><b>(c)</b> Divide the conserved integral by the constant volume. The mean <span class=\"fl-inline\">\\bar T=V^{-1}\\int_V T\\,dV</span> remains equal to its initial value.</p><p><b>(d)</b> Local temperature can still change because heat crosses internal surfaces. For example, in an insulated rod an initially warm left half can cool while the right half warms. The deviations from the mean decay while their signed integral stays zero.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Integrate both sides, move the derivative and use uniform diffusivity.</li><li><b>(b)</b> Identify the divergence, convert to a surface integral and apply the boundary condition.</li><li><b>(c)</b> Define the volume mean, use fixed volume and infer its time dependence.</li><li><b>(d)</b> Allow interior flux, describe smoothing and reconcile changes with the mean.</li></ul><p><b>Alternative approach.</b> For uniform constant <span class=\"fl-inline\">c_V</span>, conservation of total thermal energy gives the same result after dividing by <span class=\"fl-inline\">c_V V</span>.</p><p><b>Common errors.</b> Insulation fixes a derivative at the surface. Neither the boundary temperature nor the temperature at every interior point is thereby fixed.</p>"
 },
 "FRQ-11": {
  "page": 48,
  "why": "<p><b>(a)</b> Start at the origin. Along the bottom, <span class=\"fl-inline\">y=0</span> and <span class=\"fl-inline\">dy=0</span>, so the integral of <span class=\"fl-inline\">-y\\,dx+x\\,dy</span> vanishes. On the right <span class=\"fl-inline\">x=a</span>, giving <span class=\"fl-inline\">\\int_0^b a\\,dy=ab</span>.</p><p><b>(b)</b> The top runs leftward at <span class=\"fl-inline\">y=b</span>. Both the horizontal field component and the displacement point left.</p><span class=\"fl-display\">\\int_a^0(-b)\\,dx=ab.</span><p>The left side has <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">dx=0</span>, so it contributes zero.</p><p><b>(c)</b> Sum the four signed contributions to get <span class=\"fl-inline\">\\Gamma=0+ab+ab+0=2ab</span>.</p><p><b>(d)</b> The chosen traversal corresponds to an upward normal. The normal curl is <span class=\"fl-inline\">\\partial_x x-\\partial_y(-y)=2</span>. Stokes’ theorem therefore gives <span class=\"fl-inline\">\\Gamma=2\\,\\mathrm{area}=2ab</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use the tangent element and evaluate the bottom and right integrals.</li><li><b>(b)</b> Reverse the top limits and evaluate the top and left integrals.</li><li><b>(c)</b> Retain all four signs, add the contributions and simplify.</li><li><b>(d)</b> Choose the upward normal, compute the curl and integrate it over the area.</li></ul><p><b>Alternative approach.</b> On the top edge use <span class=\"fl-inline\">x=a-t</span> with <span class=\"fl-inline\">0\\le t\\le a</span>. Then <span class=\"fl-inline\">dx=-dt</span> gives the same positive term.</p><p><b>Common errors.</b> Integrating the top edge from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">a</span> with <span class=\"fl-inline\">dx&gt;0</span> would traverse that edge in the wrong direction.</p>"
 },
 "FRQ-12": {
  "page": 49,
  "why": "<p><b>(a)</b> The axial component is <span class=\"fl-inline\">\\partial_x(x/2)-\\partial_y(-y/2)=1</span>. Neither planar component depends on <span class=\"fl-inline\">z</span> and <span class=\"fl-inline\">A_z=0</span>, so <span class=\"fl-inline\">\\nabla\\times\\mathbf A=\\hat{\\mathbf z}</span>.</p><p><b>(b)</b> Choose the upward normal to match the traversal. The normal curl is one throughout the disk. Its integral is the disk area <span class=\"fl-inline\">\\pi R^2</span>.</p><p><b>(c)</b> Write <span class=\"fl-inline\">\\mathbf r=R(\\cos\\phi,\\sin\\phi,0)</span>. Substitution gives <span class=\"fl-inline\">\\mathbf A=(R/2)\\hat{\\boldsymbol\\phi}</span>, parallel to <span class=\"fl-inline\">d\\boldsymbol\\ell=R\\hat{\\boldsymbol\\phi}\\,d\\phi</span>. Then</p><span class=\"fl-display\">\\Gamma=\\int_0^{2\\pi}\\frac{R^2}{2}\\,d\\phi=\\pi R^2.</span><p><b>(d)</b> Going clockwise reverses each line element and gives <span class=\"fl-inline\">-\\pi R^2</span>. Using a downward normal in Stokes’ theorem gives the same sign.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Evaluate the two transverse slopes, take their difference and give the curl vector.</li><li><b>(b)</b> Select the normal, use the normal component and integrate.</li><li><b>(c)</b> Parameterize the circle, find the tangent projection and evaluate the line integral.</li><li><b>(d)</b> Reverse the direction, account for the sign and give the signed result.</li></ul><p><b>Alternative approach.</b> The field is tangent with constant magnitude <span class=\"fl-inline\">R/2</span>, so its circulation equals <span class=\"fl-inline\">(R/2)(2\\pi R)</span>.</p><p><b>Common errors.</b> The circumference alone gives distance. Multiply by the tangential component to get circulation.</p>"
 },
 "FRQ-13": {
  "page": 50,
  "why": "<p><b>(a)</b> Fix one direction around <span class=\"fl-inline\">C</span> and orient both surfaces to induce it. If <span class=\"fl-inline\">\\Phi_i</span> denotes the flux of <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span> through <span class=\"fl-inline\">S_i</span>, then <span class=\"fl-inline\">\\Phi_1=\\Phi_2</span>.</p><p><b>(b)</b> Apply Stokes’ theorem to each surface separately.</p><span class=\"fl-display\">\\Phi_1=\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell=\\Phi_2.</span><p>The cap’s greater area changes the local projection and weighting, while the boundary integral is fixed.</p><p><b>(c)</b> Reverse one surface to close the volume. Choose the overall sign so the resulting normals point outward. Up to that common sign, Gauss’s theorem gives</p><span class=\"fl-display\">\\Phi_2-\\Phi_1=\\int_V\\nabla\\cdot(\\nabla\\times\\mathbf A)\\,dV=0</span><p>when the cap points outward. The mixed derivatives cancel throughout the smooth volume.</p><p><b>(d)</b> A singularity strictly between the surfaces can invalidate this volume proof. If the field remains smooth on and near each surface, both Stokes calculations still work and the fluxes agree. A singularity on a surface requires treating that surface separately, for example by excising a patch and accounting for the extra rim.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Choose a common traversal, orient both surfaces accordingly and compare fluxes.</li><li><b>(b)</b> Apply Stokes to each surface and identify the shared integral.</li><li><b>(c)</b> Reverse one normal, apply Gauss to the curl and use the divergence identity.</li><li><b>(d)</b> Distinguish an interior defect from a surface defect, identify the affected proof and explain how to handle a new boundary.</li></ul><p><b>Alternative approach.</b> Decompose the cap into oriented patches. Interior edges cancel and the sum reduces to the rim integral shared with the disk.</p><p><b>Common errors.</b> Orienting each surface outward from the enclosed volume induces opposite traversals of their common edge. Change one sign before comparing fluxes with a common traversal.</p>"
 },
 "FRQ-14": {
  "page": 51,
  "why": "<p><b>(a)</b> In polar coordinates <span class=\"fl-inline\">(-y,x)=r(-\\sin\\phi,\\cos\\phi)=r\\hat{\\boldsymbol\\phi}</span>. Divide by <span class=\"fl-inline\">r^2</span> to obtain <span class=\"fl-inline\">\\mathbf A=\\hat{\\boldsymbol\\phi}/r</span>.</p><p><b>(b)</b> The radial component is zero and <span class=\"fl-inline\">rA_\\phi=1</span>. The perpendicular curl at positive radius is therefore</p><span class=\"fl-display\">(\\nabla\\times\\mathbf A)_z=\\frac1r\\frac{d}{dr}(rA_\\phi)=0.</span><p><b>(c)</b> On a counterclockwise circle <span class=\"fl-inline\">d\\boldsymbol\\ell=r\\hat{\\boldsymbol\\phi}\\,d\\phi</span>. Thus <span class=\"fl-inline\">\\mathbf A\\cdot d\\boldsymbol\\ell=d\\phi</span>, and integrating from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">2\\pi</span> gives <span class=\"fl-inline\">2\\pi</span> for every radius.</p><p><b>(d)</b> The disk includes the missing point. Remove a small disk around the origin and apply Stokes’ theorem on the annulus. Its inner rim runs clockwise and contributes <span class=\"fl-inline\">-2\\pi</span>. Together the rims give zero, as required by the curl on the annulus.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Rewrite the numerator, denominator and resulting azimuthal field.</li><li><b>(b)</b> Use the radial dependence, differentiate and specify the domain.</li><li><b>(c)</b> Orient the tangent, form the dot product and integrate.</li><li><b>(d)</b> Identify the excluded point, account for the inner boundary and reconcile the signed sum.</li></ul><p><b>Alternative approach.</b> The field is locally the gradient of the angle. Following the angle continuously around one positive winding increases it by <span class=\"fl-inline\">2\\pi</span>.</p><p><b>Common errors.</b> The angle fails to be a single-valued real potential on the whole punctured plane. Its local gradient alone cannot establish path independence.</p>"
 },
 "FRQ-15": {
  "page": 52,
  "why": "<p><b>(a)</b> Close the tube segment with the two cross sections. Velocity is tangent to the connecting wall, so <span class=\"fl-inline\">\\mathbf v\\cdot\\hat{\\mathbf n}=0</span> there.</p><p><b>(b)</b> For incompressible flow <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>. The divergence theorem gives zero total outward flux. The inlet contributes negatively and the outlet positively.</p><p><b>(c)</b> With <span class=\"fl-inline\">v_1</span> and <span class=\"fl-inline\">v_2</span> denoting positive mean normal speeds, this gives</p><span class=\"fl-display\">-v_1A_1+v_2A_2=0,\\qquad v_2=v_1\\frac{A_1}{A_2}.</span><p>Both products have units of volume per time.</p><p><b>(d)</b> If <span class=\"fl-inline\">A_2=A_1/2</span>, the outlet speed doubles. The same volume must pass each section in a given time, so fluid travels twice as far there.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Include both ends, include the connecting wall and show zero side flux.</li><li><b>(b)</b> Use incompressibility, state the divergence integral and infer zero net flux.</li><li><b>(c)</b> Sign the inlet, sign the outlet and relate the rates.</li><li><b>(d)</b> Substitute the new area, find the speed ratio and explain it physically.</li></ul><p><b>Alternative approach.</b> Use conservation of mass with a constant density. The common density divides out of the two mass flow rates.</p><p><b>Common errors.</b> Both speeds are positive magnitudes, but one outward projection is negative. For a nonuniform profile use the cross-sectional mean of the normal speed.</p>"
 },
 "FRQ-16": {
  "page": 53,
  "why": "<p><b>(a)</b> The field has components <span class=\"fl-inline\">(0,0,B_0)</span> with <span class=\"fl-inline\">B_0</span> constant. Hence <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=\\partial_z B_0=0</span>.</p><p><b>(b)</b> A potential circulating around the axis has the form <span class=\"fl-inline\">\\mathbf C=\\alpha(-y,x,0)</span>. Because the two transverse derivatives add in the curl, try <span class=\"fl-inline\">\\alpha=B_0/2</span>.</p><p><b>(c)</b> The first two curl components vanish. The axial component gives</p><span class=\"fl-display\">\\partial_x C_y-\\partial_y C_x=\\frac{B_0}{2}-\\left(-\\frac{B_0}{2}\\right)=B_0.</span><p>Thus <span class=\"fl-inline\">\\nabla\\times\\mathbf C=B_0\\hat{\\mathbf z}</span> as required.</p><p><b>(d)</b> For any smooth scalar <span class=\"fl-inline\">\\chi</span>, replacing <span class=\"fl-inline\">\\mathbf C</span> by <span class=\"fl-inline\">\\mathbf C+\\nabla\\chi</span> leaves the curl unchanged because mixed derivatives commute. For instance, choosing <span class=\"fl-inline\">\\chi=B_0xy/2</span> gives the equally valid potential <span class=\"fl-inline\">(0,B_0x,0)</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Identify the constant components, take matching derivatives and sum.</li><li><b>(b)</b> Use the azimuthal form, account for the two contributions and propose the coefficient.</li><li><b>(c)</b> Evaluate the transverse components, subtract the axial derivatives and recover the field.</li><li><b>(d)</b> Describe a gradient addition, show its curl vanishes and give a second potential.</li></ul><p><b>Alternative approach.</b> Start with <span class=\"fl-inline\">\\mathbf C=(0,B_0x,0)</span> and subtract the gradient of <span class=\"fl-inline\">B_0xy/2</span> to obtain the symmetric form.</p><p><b>Common errors.</b> Both transverse derivatives contribute to the curl of the symmetric potential. Omitting one makes the field too small by a factor of two.</p>"
 },
 "FRQ-17": {
  "page": 54,
  "why": "<p><b>(a)</b> On a sphere of radius <span class=\"fl-inline\">r</span> the normal component is <span class=\"fl-inline\">C/r^2</span>. Its product with <span class=\"fl-inline\">4\\pi r^2</span> is <span class=\"fl-inline\">4\\pi C</span> for either radius, with its sign set by <span class=\"fl-inline\">C</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">r&gt;0</span> the spherical divergence is</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\frac{1}{r^2}\\frac{d}{dr}(r^2 A_r)=\\frac{1}{r^2}\\frac{dC}{dr}=0.</span><p><b>(c)</b> The outer surface uses the radial normal, but the inner normal out of the shell points inward toward the origin. Gauss’s theorem gives</p><span class=\"fl-display\">\\int_{a&lt;r&lt;b}\\nabla\\cdot\\mathbf A\\,dV=\\Phi_b-\\Phi_a=0.</span><p><b>(d)</b> The volume used in this proof never touches the singularity. The same signed flux crosses both spheres, so none originates within the shell. Shrinking the inner radius leaves its flux unchanged. Setting it to zero would discard the contribution from the singular source.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Project onto the radial normal, multiply by area and compare the two fluxes.</li><li><b>(b)</b> Include the radial area factor, differentiate and restrict the domain.</li><li><b>(c)</b> Orient the two surfaces, subtract their fluxes and compare with the volume integral.</li><li><b>(d)</b> Identify the excluded source, explain flux balance and account for the small-radius limit.</li></ul><p><b>Alternative approach.</b> Compare two thin shells first. The flux difference vanishes at every step from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span>.</p><p><b>Common errors.</b> An outward normal to the material at the cavity is the negative of a sphere’s own outward normal.</p>"
 },
 "FRQ-18": {
  "page": 56,
  "why": "<p><b>(a)</b> The gradient theorem sums changes of a smooth single-valued scalar along a path from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">\\int_P^Q\\nabla\\psi\\cdot d\\mathbf r=\\psi(Q)-\\psi(P).</span><p><b>(b)</b> The divergence theorem, also called Gauss’s theorem, sums source density throughout the enclosed volume.</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V\\nabla\\cdot\\mathbf A\\,dV.</span><p><b>(c)</b> Stokes’ theorem sums the normal component of curl across a spanning surface.</p><span class=\"fl-display\">\\oint_{\\partial S}\\mathbf A\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\mathbf A)\\cdot d\\mathbf a.</span><p><b>(d)</b> Fix the region’s orientation before assigning the boundary direction. For a volume take outward normals. For an oriented surface curl the right fingers around the rim with the thumb along the chosen normal. Reversing the latter normal also reverses the compatible traversal.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Identify the gradient theorem, integrate along the path and subtract in endpoint order.</li><li><b>(b)</b> Identify Gauss’s theorem, give the closed flux and integrate divergence over volume.</li><li><b>(c)</b> Identify Stokes’ theorem, use boundary circulation and integrate normal curl.</li><li><b>(d)</b> State the consistency rule, identify the outward normal and pair a normal with a boundary direction.</li></ul><p><b>Alternative approach.</b> Use <span class=\"fl-inline\">d\\mathbf a=\\hat{\\mathbf n}\\,dS</span> and <span class=\"fl-inline\">d\\boldsymbol\\ell=\\hat{\\mathbf t}\\,ds</span> to spell out each projection explicitly.</p><p><b>Common errors.</b> Net flux across a closed boundary and circulation around a closed curve use different projections and different integration elements.</p>"
 },
 "FRQ-19": {
  "page": 57,
  "why": "<p><b>(a)</b> The three matching derivatives are each <span class=\"fl-inline\">3</span>. The divergence is <span class=\"fl-inline\">3+3+3=9</span> throughout the region.</p><p><b>(b)</b> Use the divergence theorem with the outward normal.</p><span class=\"fl-display\">\\Phi=\\int_V 9\\,dV=9V_0.</span><p><b>(c)</b> Every volume element contributes the same amount per unit volume. Rearranging the volume without changing its size leaves the integral unchanged.</p><p><b>(d)</b> The theorem gives one number. The local normal component is <span class=\"fl-inline\">3(x n_x+y n_y+z n_z)</span>, which requires both a boundary point and the local normal. For example, on a cube in the positive octant with one corner at the origin, three faces have zero flux while the opposite three carry the total.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Take the three matching derivatives.</li><li><b>(b)</b> Choose Gauss’s theorem, insert the constant and obtain the total.</li><li><b>(c)</b> Identify uniform source density, explain the contribution of each element and relate it to the volume.</li><li><b>(d)</b> Distinguish a total from local values, give the projection and identify the missing geometry.</li></ul><p><b>Alternative approach.</b> Use the identity <span class=\"fl-inline\">\\oint_{\\partial V}\\mathbf r\\cdot d\\mathbf a=3V_0</span>, obtained by applying Gauss’s theorem to the position vector.</p><p><b>Common errors.</b> Dividing the net flux by surface area would give a mean normal component. It says nothing by itself about uniformity.</p>"
 },
 "FRQ-20": {
  "page": 58,
  "why": "<p><b>(a)</b> For every volume <span class=\"fl-inline\">V</span> lying entirely in the region, including its boundary, Gauss’s theorem gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=\\int_V 0\\,dV=0.</span><p>The enclosed volume matters. A surface alone can lie inside a three-dimensional region while surrounding a missing point.</p><p><b>(b)</b> Simple connectivity lets every loop contract in the region. Since the field has zero curl, every closed circulation vanishes. Integrals between a pair of points are path independent.</p><p><b>(c)</b> Fix <span class=\"fl-inline\">P</span> and set <span class=\"fl-inline\">\\psi(Q)=\\int_P^Q\\mathbf A\\cdot d\\mathbf r</span>. Differentiating with respect to the endpoint gives <span class=\"fl-inline\">\\nabla\\psi=\\mathbf A</span>. Taking the divergence shows</p><span class=\"fl-display\">\\nabla^2\\psi=\\nabla\\cdot\\mathbf A=0.</span><p>Thus the potential is harmonic.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">\\psi=x</span>. Then <span class=\"fl-inline\">\\mathbf A=\\hat{\\mathbf x}</span> is nonzero everywhere and satisfies both conditions. To force the field to vanish one could, for example, prescribe the same constant potential on the entire boundary of a bounded connected region.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Require the full volume, use Gauss’s theorem and conclude zero net flux.</li><li><b>(b)</b> Use simple connectivity, apply the zero-curl condition and give the circulation.</li><li><b>(c)</b> Define a path-independent integral, identify the gradient and show harmonicity.</li><li><b>(d)</b> Give a nonzero field and verify its divergence and curl.</li></ul><p><b>Alternative approach.</b> Another example is <span class=\"fl-inline\">\\psi=x^2-y^2</span>. Its gradient <span class=\"fl-inline\">(2x,-2y,0)</span> varies in space and has zero divergence and curl.</p><p><b>Common errors.</b> Removing a single point from three-dimensional space leaves a simply connected region. The radial inverse-square field there has zero ordinary divergence and curl but has nonzero flux through a sphere enclosing the missing point.</p>"
 }
});
