Feynman.add('2-30', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>Once a lattice point is chosen as the origin, any other one can be reached by whole steps along the three independent primitive vectors. Allowing arbitrary real step counts would fill the space continuously.</p><span class=\"fl-display\">\\mathbf R=n_1\\mathbf a_1+n_2\\mathbf a_2+n_3\\mathbf a_3,\\quad n_i\\in\\mathbb Z</span>",
  "other": {
   "B": "<p>Three independent vectors with arbitrary real coefficients span every point in space, including the gaps between lattice sites.</p>",
   "C": "<p>Repeated rotation about a fixed axis preserves distance to that axis. It cannot generate the unbounded translations of a three-dimensional lattice.</p>",
   "D": "<p>A motif describes what is placed at a lattice point. Without translation vectors it cannot specify the other lattice points.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>The lattice specifies equivalent origins. At each origin place an identical motif of atoms with specified species and relative positions. Translating the whole motif by any lattice vector then reproduces the crystal.</p>",
  "other": {
   "A": "<p>A cell boundary defines a repeating volume. Different species and arrangements can occupy that same cell.</p>",
   "B": "<p>A single bond gives one local relation. It cannot identify which pattern repeats at all equivalent sites.</p>",
   "D": "<p>Positions unrelated by the lattice translations do not reproduce the same basis throughout the solid.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Two vectors span a base of area <span class=\"fl-inline\">|\\mathbf a_2\\times\\mathbf a_3|</span>. Dotting the cross product with the first vector supplies the perpendicular height and a sign for orientation. The absolute value gives volume, with units of length cubed.</p>",
  "other": {
   "B": "<p>The vector sum is a body diagonal, and its magnitude has dimensions of length.</p>",
   "C": "<p>A dot product of two primitive vectors has dimensions of area. It contains no information about the third direction.</p>",
   "D": "<p>This product gives the correct volume for orthogonal axes. Tilting one of them at fixed length changes the perpendicular height.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>A stationary pair has <span class=\"fl-inline\">F=-U'(r_0)=0</span>. For a displacement <span class=\"fl-inline\">x</span>, the leading force is <span class=\"fl-inline\">-U''(r_0)x</span>. Positive curvature pulls both signs of <span class=\"fl-inline\">x</span> back toward equilibrium. A flat minimum can require higher terms, so the curvature test assumes a nonzero quadratic term.</p>",
  "other": {
   "A": "<p>A positive slope gives a nonzero force toward smaller separation. An unconstrained equilibrium requires zero force.</p>",
   "B": "<p>Constant energy gives no restoring force or stiffness for any displacement.</p>",
   "C": "<p>At a stationary point with negative curvature, a small displacement produces a force in the same direction as that displacement.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>Overlap of occupied bonding orbitals depends on the directions in which their lobes point. Bending the angle between neighbors can raise the energy even at fixed bond lengths. This can favor open structures with specific bond angles.</p>",
  "other": {
   "B": "<p>A hard-sphere exclusion specifies a minimum distance. It supplies no preference among allowed bond angles at the same separation.</p>",
   "C": "<p>Electrostatic interactions remain present. The angular dependence follows from the spatial distribution of the bonding electrons.</p>",
   "D": "<p>Changing temperature affects fluctuations around a structure. It does not explain why different bond angles have different energies at fixed temperature.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>Close packing ranks arrangements by geometry alone. It even gives the same density for two different ideal stackings. The energies of occupied electron states and vibration spectra can still differ. A lower free energy can favor a less densely packed lattice.</p>",
  "other": {
   "A": "<p>A hard-sphere packing fraction can be computed for a candidate geometry. Knowing that number alone does not rank all its energy contributions.</p>",
   "C": "<p>A smaller nearest-neighbor spacing can increase repulsion or change electronic energies. It need not minimize the free energy.</p>",
   "D": "<p>Face-centered cubic and hexagonal close packing have equal ideal filling fractions with different stacking sequences and symmetries.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>Thermal motion samples many landing sites. An atom making several favorable bonds is less likely to escape promptly. When the environment favors crystallization, this difference in lifetimes helps correctly registered atoms accumulate. Heat release also changes the entropy of the surroundings.</p>",
  "other": {
   "A": "<p>Attachment occurs through local interactions with neighbors. An atom can settle into an ordered site without sensing the final macroscopic shape.</p>",
   "B": "<p>Irreversible sticking at every encounter would freeze many misaligned atoms in place. Detachment permits unsuitable placements to be corrected.</p>",
   "C": "<p>The solid can become more ordered while releasing heat to the surroundings. Neither the solid nor its surroundings need have zero entropy.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 6,
  "why": "<p>At a kink an incoming atom can make bonds to the terrace and to neighbors along the step. More satisfied bonds usually lower its energy and raise the barrier to leaving. The atom is more likely to stay long enough for another to join it.</p>",
  "other": {
   "A": "<p>An isolated terrace attachment has fewer satisfied bonds. In this model less energy is required for it to leave.</p>",
   "B": "<p>At large separation the atom loses the attraction of the surface. It has no neighboring bonds there.</p>",
   "C": "<p>The unit-cell origin and center depend on how the cell is chosen. Actual neighboring bonds determine the binding.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>A corner belongs to eight adjoining cells. The eight corners together contribute one lattice point. The body center belongs entirely to this cell. Therefore a conventional body-centered cubic cell contains <span class=\"fl-inline\">8/8+1=2</span> points.</p>",
  "other": {
   "A": "<p>The corners contribute one point in total. The interior body center adds one more.</p>",
   "C": "<p>Four points belong to the conventional face-centered cell. The body-centered cell has no extra face sites.</p>",
   "D": "<p>Neighboring cubes share each corner eight ways. Counting it in full in every cube would overcount the lattice.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>The second triangular layer occupies one set of hollows above A. The third chooses sites above the remaining hollows rather than directly above A. Repeating these three offsets produces the cubic close-packed sequence along a body diagonal.</p>",
  "other": {
   "B": "<p>Repeating after two layers gives hexagonal close packing. The third layer lies directly over the first.</p>",
   "C": "<p>Stacking directly above each previous layer leaves the triangular hollows empty. The separation must be greater to avoid overlap.</p>",
   "D": "<p>An irregular stack can preserve close local packing. The FCC lattice requires a definite three-layer period.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>Each layer has the same area per sphere. The height between successive close-packed layers also stays fixed because every sphere sits in a triangular hollow. Changing which hollows are occupied beyond the second layer leaves the volume per sphere unchanged.</p>",
  "other": {
   "A": "<p>A larger number of spheres in one chosen cell also changes the volume of that cell. The volume fraction depends on their ratio.</p>",
   "B": "<p>Hexagonal layers contain touching spheres at finite number density. The space occupied by those spheres is positive.</p>",
   "D": "<p>Both fractions are defined as the total occupied sphere volume divided by a representative cell volume. They are comparable even for different cell shapes.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>Four spheres of radius <span class=\"fl-inline\">r</span> belong to one conventional cell. Nearest neighbors touch along a face diagonal, so <span class=\"fl-inline\">\\sqrt2\\,a=4r</span>. Dividing the sphere volume by <span class=\"fl-inline\">a^3</span> yields</p><span class=\"fl-display\">\\eta=\\frac{4(4\\pi r^3/3)}{(2\\sqrt2\\,r)^3}=\\frac{\\pi}{3\\sqrt2}.</span>",
  "other": {
   "A": "<p>A fraction exceeding one would require overlapping spheres. The FCC face-contact geometry leaves some open volume.</p>",
   "B": "<p>One eighth counts the share of <b>one</b> corner sphere in a cell. The six faces also contribute shared spheres.</p>",
   "D": "<p>The sphere volume contains a factor of <span class=\"fl-inline\">\\pi</span> in the numerator. The cubic edge fixed by contact has no factor of <span class=\"fl-inline\">\\pi</span>.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>In a primitive lattice basis the matrix for a rotation symmetry has integer entries, since the images of both primitive vectors are lattice vectors. Its trace <span class=\"fl-inline\">2\\cos\\theta</span> must be an integer between <span class=\"fl-inline\">-2</span> and <span class=\"fl-inline\">2</span>. These five possibilities permit orders <span class=\"fl-inline\">1,2,3,4,6</span>.</p>",
  "other": {
   "A": "<p>A regular pentagon or heptagon can have this local symmetry, but neither rotation has the integer trace required by a periodic lattice basis.</p>",
   "B": "<p>Rotating the plane is always possible. Preserving all lattice points is more restrictive, since the rotated primitive vectors need integer coordinates in the original basis.</p>",
   "C": "<p>A square lattice admits a quarter turn and a triangular lattice admits a sixth turn. Both supply counterexamples.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>Reflection flips one coordinate. Translation along the mirror then slides the reflected motif to its partner. For a mirror along <span class=\"fl-inline\">x</span>, a glide by <span class=\"fl-inline\">d</span> takes <span class=\"fl-inline\">(x,y)</span> to <span class=\"fl-inline\">(x+d,-y)</span>.</p>",
  "other": {
   "A": "<p>A rotation preserves the handedness of a motif. A glide reverses it.</p>",
   "C": "<p>A translation alone preserves orientation. The glide combines a reflection with a shift along its mirror line.</p>",
   "D": "<p>A glide acts on spatial coordinates in a single static pattern. It leaves the time coordinate alone.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 10,
  "why": "<p>In the plane, subtract the chosen center first. The map <span class=\"fl-inline\">(x,y)\\mapsto(-x,-y)</span> is exactly the matrix of a rotation by <span class=\"fl-inline\">\\pi</span>. Both basis directions reverse and the planar orientation is preserved.</p>",
  "other": {
   "B": "<p>A quarter turn sends the first basis vector to a perpendicular one. Inversion sends it to its negative.</p>",
   "C": "<p>A reflection in a line through the center leaves the direction along that line fixed. Point inversion reverses it.</p>",
   "D": "<p>Every point away from the center moves to a different point on the opposite side at the same distance.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>A wallpaper group records the translations, rotations, reflections and glides of a complete repeating pattern. The permitted combinations and relative positions of these operations give 17 types. The five plane Bravais types classify translation grids alone.</p>",
  "other": {
   "B": "<p>Seven is the number of crystal systems in three dimensions. A wallpaper group classifies the full symmetry of a pattern in the plane.</p>",
   "C": "<p>Fourteen counts three-dimensional Bravais lattice types. The possible mirrors and glides of a decorated planar pattern require another classification.</p>",
   "D": "<p>This is the number of three-dimensional space groups. A wallpaper pattern repeats in two independent directions.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 11,
  "why": "<p>A Bravais lattice classifies a translation array, with equivalent choices of primitive vectors identified. The compatible lattice symmetries and centerings give fourteen three-dimensional types. A motif can reduce the symmetry of the fully decorated structure.</p>",
  "other": {
   "A": "<p>Seventeen counts full wallpaper symmetry groups for patterns periodic in two dimensions.</p>",
   "B": "<p>Space groups include operations acting on the decorated structure, including screw axes and glide planes. A Bravais classification concerns the translation lattice.</p>",
   "D": "<p>Three is the number of independent primitive directions in each spatial lattice. Different lengths, angles and centerings produce several lattice types.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 11,
  "why": "<p>For a linear relation <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi\\mathbf E</span>, rotating every vector gives <span class=\"fl-inline\">R\\mathbf P=\\epsilon_0R\\chi R^T(R\\mathbf E)</span>. If the crystal is unchanged by <span class=\"fl-inline\">R</span>, this response must equal the original law for every applied field. Thus <span class=\"fl-inline\">R\\chi R^T=\\chi</span>.</p>",
  "other": {
   "A": "<p>Since <span class=\"fl-inline\">R</span> is invertible, this would force <span class=\"fl-inline\">\\chi=0</span> even for a crystal with a nonzero isotropic response.</p>",
   "C": "<p>A scalar multiple of the identity is unchanged by every orthogonal transformation. It supplies a simple counterexample.</p>",
   "D": "<p>A transformed field and polarization in a symmetry-related orientation must still satisfy the same constitutive law. This restricts the allowed entries.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 12,
  "why": "<p>Strain is unchanged under spatial inversion while polarization reverses. If the crystal is unchanged as well, the same strain would have to produce both <span class=\"fl-inline\">\\mathbf P</span> and <span class=\"fl-inline\">-\\mathbf P</span>. Its bulk linear piezoelectric response must vanish.</p>",
  "other": {
   "A": "<p>Inversion leaves mass and the magnitude of the volume element unchanged. Their ratio is even under inversion.</p>",
   "B": "<p>Energy and temperature are scalars under inversion, so an energy change per temperature change can be nonzero.</p>",
   "C": "<p>Both stress and strain are even under inversion. Their linear relation is compatible with a centrosymmetric crystal.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>Coherent shear requires many bonds across an entire plane to pass through unfavorable configurations together. A moving dislocation advances the slipped region in steps. Only a narrow core makes the most costly rearrangement at any instant.</p>",
  "other": {
   "B": "<p>Strong bonds can persist throughout most of the crystal while a small group of neighbors changes near a moving defect.</p>",
   "C": "<p>Yield stress and coherent shear strength are both forces per area. The difference persists when both are expressed in the same units.</p>",
   "D": "<p>Simultaneous motion of a whole plane is the high-barrier process assumed in the ideal estimate. A real slip front can advance locally.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 13,
  "why": "<p>Follow a circuit of lattice steps and compare it with the same steps in a perfect reference lattice. The vector required to account for the closure mismatch is the Burgers vector. Its sign depends on the chosen line sense and circuit convention.</p>",
  "other": {
   "A": "<p>The line direction tells where a defect runs. An edge dislocation can have a Burgers vector perpendicular to that line.</p>",
   "B": "<p>The spacing of parallel planes is a scalar. A circuit mismatch carries both a length and a direction.</p>",
   "C": "<p>A grain misorientation describes a relative rotation. A Burgers circuit detects a translation mismatch.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>Solute atoms can distort the lattice, and precipitates interrupt easy glide. The stress fields interact with the passing dislocation. Extra applied shear is needed to cut through, detach from or bow around these obstacles.</p>",
  "other": {
   "A": "<p>Adding a solute can introduce local lattice distortions. These defects can make slip more difficult.</p>",
   "B": "<p>A vanishing shear modulus would eliminate a restoring stress. Obstacles can raise the yield stress while the elastic modulus changes little.</p>",
   "C": "<p>Solutes can hinder glide within a grain of fixed size. Changing grain size is not required for that mechanism.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 14,
  "why": "<p>Plastic strain generates additional dislocations. Intersections, tangles and the associated stress fields restrict further motion, so more applied stress is needed for the next increment of plastic deformation.</p>",
  "other": {
   "A": "<p>Melting removes the ordered lattice. Work hardening occurs as a solid is plastically deformed.</p>",
   "B": "<p>Plastic strain commonly generates more dislocations. Their interactions then restrict further glide.</p>",
   "D": "<p>A purely elastic strain disappears on unloading. Work hardening changes the stress needed for subsequent plastic flow.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>Following an atomic plane once around a screw dislocation changes height by a Burgers-vector step. Where the line meets the surface this creates a ledge. As atoms attach, the ledge winds around the core and provides new attachment sites.</p>",
  "other": {
   "B": "<p>The emergence of the defect creates a height discontinuity. The resulting ledge supplies favorable positions for further growth.</p>",
   "C": "<p>Numerous attachment sites can exist along the spiral step. Its advance continually renews those sites.</p>",
   "D": "<p>Atoms can still diffuse across a terrace to reach the step. The defect supplies a destination for their motion.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Individual bubbles are large enough to follow. One can identify ordered regions, follow a row ending at an edge dislocation and watch a small sequence of neighbor changes advance a slip step. This makes the microscopic mechanism of deformation visible.</p>",
  "other": {
   "B": "<p>Bubble interactions illustrate collective rearrangements. They do not include electronic wave functions or atomic energy levels.</p>",
   "C": "<p>A similar pattern of neighbors and defects can arise from different microscopic interactions. The analogy concerns geometry and motion.</p>",
   "D": "<p>The raft is a two-dimensional mechanical system with its own forces. It cannot directly specify the numerical elastic tensor of a three-dimensional material.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 15,
  "why": "<p>Each new vector is an integer combination of the old ones and vice versa. The change-of-basis matrix and its inverse therefore have integer determinants. Their product is one, so each determinant is <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span>. This preserves the absolute cell volume and all lattice points.</p>",
  "other": {
   "A": "<p>Replacing <span class=\"fl-inline\">\\mathbf a_1</span> by <span class=\"fl-inline\">\\mathbf a_1+\\mathbf a_2</span> can change both length and angle. Subtracting <span class=\"fl-inline\">\\mathbf a_2</span> recovers the old vector, so all original sites remain reachable.</p>",
   "B": "<p>Interchanging two primitive vectors reverses the determinant sign without changing a single lattice point.</p>",
   "C": "<p>A conventional cell is chosen to display symmetry. A primitive cell can be oblique even when the conventional cell is cubic.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 16,
  "why": "<p>If a motif has A at <span class=\"fl-inline\">\\mathbf r_A</span> and B at <span class=\"fl-inline\">\\mathbf r_B</span>, a translation <span class=\"fl-inline\">\\mathbf R</span> takes A to A and B to B in the next motif. Adding a second species need not enlarge the translation cell.</p>",
  "other": {
   "A": "<p>The number of atoms associated with each origin can change while the distance between translation-equivalent origins stays fixed.</p>",
   "B": "<p>A translation of a decorated crystal must carry atoms to equivalent sites of the same species. Taking A to B fails this test.</p>",
   "D": "<p>Both species repeat under the same translations when the pair of positions is copied together.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 16,
  "why": "<p>The vector perpendicular to the base is orthogonal to every vector in its plane. The triple product vanishes, even with three nonzero lengths. Their integer combinations remain inside that plane.</p>",
  "other": {
   "A": "<p>The product of lengths gives the volume for perpendicular edges. Here the third vector has zero projection on a normal to the base.</p>",
   "B": "<p>Swapping labels changes the sign of a nonzero determinant. A zero determinant remains zero under every permutation.</p>",
   "C": "<p>No integer combination escapes the common plane. These vectors cannot define a finite three-dimensional primitive volume.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 17,
  "why": "<p>Near the minimum <span class=\"fl-inline\">U\\simeq U_0+\\tfrac12 U''(r_0)x^2</span>. Comparing with a spring identifies <span class=\"fl-inline\">k=U''(r_0)</span>. With reduced mass <span class=\"fl-inline\">\\mu</span>, the small radial vibration has <span class=\"fl-inline\">\\omega=\\sqrt{k/\\mu}</span>.</p>",
  "other": {
   "B": "<p>Adding a constant to <span class=\"fl-inline\">U</span> changes every energy value without changing the curvature or any force.</p>",
   "C": "<p>Translating a quadratic well to another equilibrium separation leaves its curvature unchanged. The minimum's location is independent information.</p>",
   "D": "<p>Separation energy compares the well bottom with the distant potential. The shape near the minimum alone cannot fix the far tail.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 18,
  "why": "<p>Strain along different crystal axes stretches and bends different sets of bonds. Similarly, a crack cutting a plane with fewer strong bonds per unit area can require less energy. Crystal symmetry determines which directions are equivalent.</p>",
  "other": {
   "A": "<p>A plane cutting few strong bonds can have a lower cleavage energy than one cutting many. Only symmetry-equivalent planes are required to agree.</p>",
   "B": "<p>Rotation preserves the mass and volume of the specimen. Density is a scalar even in an anisotropic solid.</p>",
   "C": "<p>Directional bonds resist changes of angle and can give substantial resistance to shear. The magnitude can depend on direction.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 18,
  "why": "<p>At fixed pressure equilibrium favors the smaller Gibbs free energy <span class=\"fl-inline\">G=H-TS</span>. Different vibrational or electronic entropies give the two phases different slopes of <span class=\"fl-inline\">G</span> versus <span class=\"fl-inline\">T</span>. A crossing can change which phase is stable.</p>",
  "other": {
   "A": "<p>The geometric packing order of the ideal lattices does not reverse as the temperature passes through the transition. Another contribution must affect the equilibrium.</p>",
   "B": "<p>Changing lattice structure changes the organization of the same atoms. It does not change nuclear charge.</p>",
   "C": "<p>A larger entropy can offset a higher enthalpy through the term <span class=\"fl-inline\">-TS</span>, especially at higher temperature.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>The average crystal size stays fixed at coexistence. Atoms continue to exchange, but the mean rate of addition equals the mean rate of loss. A persistent imbalance would cause growth or dissolution.</p>",
  "other": {
   "B": "<p>Fluctuations and atom exchange can persist in equilibrium. Constancy of mean size requires equal rates, not vanishing rates.</p>",
   "C": "<p>Bond formation can release energy, but the surrounding thermal motion can still detach atoms. Dominant attachment would mean continued growth.</p>",
   "D": "<p>Entropy favors many available configurations, while bonding can favor the crystal. At coexistence the two effects balance on average.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>The last step disappears when the layer closes. A lone atom landing on the new terrace has few neighbors. Small islands pay an edge-energy cost, so there can be a long wait for a cluster large enough to grow.</p>",
  "other": {
   "A": "<p>A freshly adsorbed atom lacks neighbors above it and along the empty terrace. Its coordination is lower than in the bulk.</p>",
   "C": "<p>The surroundings can remain supersaturated after the layer closes. A kinetic obstacle can slow growth even with a thermodynamic driving force.</p>",
   "D": "<p>Nucleation concerns the edge of a new surface island. The bulk lattice spacing can stay unchanged.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>Eight shared corners contribute one. Each of the six face centers is shared by two cells, giving three more. The result <span class=\"fl-inline\">8(1/8)+6(1/2)=4</span> counts lattice points. A multi-atom basis multiplies the atom count.</p>",
  "other": {
   "A": "<p>One point at the body center describes the body-centered cell. The extra points in FCC lie at face centers.</p>",
   "C": "<p>Each face center belongs to two cells. Counting each one in full also leaves out the corner contribution.</p>",
   "D": "<p>Fourteen marks are visible on the boundary, but all are shared. The corner and face weights are different.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 21,
  "why": "<p>In HCP the next layer lies directly above the first. The two-layer repeat <span class=\"fl-inline\">ABAB</span> differs from the three-layer repeat of FCC even though each sphere touches six in its own plane and three on either adjacent plane.</p>",
  "other": {
   "A": "<p>The third layer in this sequence occupies a third offset. That three-layer repeat gives cubic close packing.</p>",
   "B": "<p>Vertically aligned layers place spheres over other spheres. Close packing requires the second layer to sit in triangular hollows.</p>",
   "D": "<p>The third layer here is C. In hexagonal close packing every second layer returns to its original offset.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 21,
  "why": "<p>Scattered waves add with phases set by the atomic positions. The two- and three-layer stacking repeats give different interplanar spacings and interference conditions. Equal density fixes only an average and does not fix those phases.</p>",
  "other": {
   "A": "<p>Packing fraction gives a volume average. Diffraction depends on the phases associated with many different relative positions.</p>",
   "B": "<p>The coordination number counts only the nearest shell. More distant neighbors can be arranged differently even at identical contact distances.</p>",
   "D": "<p>Each ideal close-packed sphere touches twelve neighbors in either structure. A different local count cannot explain the difference.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 22,
  "why": "<p>The numerator is the volume occupied in the cell, counting each sphere share once. It cannot exceed the cell volume for nonoverlapping spheres. The FCC value is about <span class=\"fl-inline\">0.7405</span>, leaving about <span class=\"fl-inline\">26\\%</span> of the volume empty.</p>",
  "other": {
   "A": "<p>Sharing distributes one sphere's volume among cells. Counting each piece exactly once keeps the occupied volume within the cell.</p>",
   "C": "<p>An integer number of spheres times one sphere's volume need not be an integer fraction of the cell volume.</p>",
   "D": "<p>A void fraction below one half is possible. FCC spheres leave about <span class=\"fl-inline\">26\\%</span> empty and occupy about <span class=\"fl-inline\">74\\%</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 22,
  "why": "<p>Fivefold rotation would give a noninteger trace <span class=\"fl-inline\">2\\cos72^\\circ</span> for a two-dimensional translation lattice. A quasicrystal can have long-range order without a two-vector repeating cell, so the integer-matrix argument does not apply.</p>",
  "other": {
   "B": "<p>A true repeat after five spacings would still be an ordinary translation. Choosing a longer repeat does not remove the restriction.</p>",
   "C": "<p>The trace of a fixed rotation is invariant under a change of basis. A larger periodic cell cannot turn <span class=\"fl-inline\">2\\cos72^\\circ</span> into an integer.</p>",
   "D": "<p>Quasicrystalline diffraction peaks reflect order over large distances. Lack of translational periodicity does not imply random placement.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The second reflection restores the transverse coordinate. Both translations point along the mirror, so the longitudinal shifts add. The net map <span class=\"fl-inline\">(x,y)\\mapsto(x+2d,y)</span> is a translation by twice the glide distance.</p>",
  "other": {
   "A": "<p>Two successive reflections in the same line restore the perpendicular coordinate. No reflection remains in the composed map.</p>",
   "B": "<p>A half-turn reverses both directions. The glide squared keeps all displacement directions unchanged.</p>",
   "D": "<p>Both shifts lie along the mirror, so the reflection leaves the second shift pointing the same way as the first.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 24,
  "why": "<p>The inversion matrix <span class=\"fl-inline\">-I_3</span> has determinant <span class=\"fl-inline\">(-1)^3=-1</span> and reverses handedness. Every proper rotation has determinant <span class=\"fl-inline\">+1</span> and preserves handedness. A half-turn about <span class=\"fl-inline\">z</span>, for example, leaves <span class=\"fl-inline\">z</span> unchanged.</p>",
  "other": {
   "B": "<p>Flipping two coordinates is a half-turn about the remaining axis. Inversion also flips the third coordinate.</p>",
   "C": "<p>A right-handed triad becomes left-handed under three sign flips. A proper rotation preserves the handedness of the triad.</p>",
   "D": "<p>Orthogonal inversion preserves <span class=\"fl-inline\">x^2+y^2+z^2</span>. It changes orientation while keeping distances intact.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 24,
  "why": "<p>The conventional three-dimensional classification gives 230 types. A single Bravais lattice can support many different arrangements of rotations, reflections and fractional translations, so counting only the 14 translation lattices misses most of the possibilities.</p>",
  "other": {
   "A": "<p>Fourteen counts the three-dimensional Bravais lattice types before the additional symmetry operations of the decorated structure are distinguished.</p>",
   "C": "<p>Thirty-two counts crystallographic point groups in three dimensions. Those omit the translational distinctions that separate space groups.</p>",
   "D": "<p>Seventeen counts plane-periodic wallpaper groups. The present classification includes three-dimensional operations such as screw axes.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>The seven are triclinic, monoclinic, orthorhombic, tetragonal, trigonal, hexagonal and cubic. A crystal system can accommodate more than one choice of lattice centering. Cubic structures alone can be primitive, body-centered or face-centered.</p>",
  "other": {
   "A": "<p>Five refers to the Bravais lattice types in two dimensions. Three dimensions allow a different set of point symmetries.</p>",
   "B": "<p>Fourteen distinguishes three-dimensional Bravais lattices, separating choices of centering that can belong to the same crystal system.</p>",
   "C": "<p>Thirty-two counts the individual crystallographic point groups. Several such groups can fall within one crystal system.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 25,
  "why": "<p>Half-turns about the coordinate axes change the sign of the mixed entries, forcing those entries to vanish. The rotations that exchange axes equate all three diagonal entries. The result is <span class=\"fl-inline\">\\chi_{ij}=\\chi_0\\delta_{ij}</span>.</p>",
  "other": {
   "A": "<p>Cubic rotations carry symmetry-equivalent directions into one another. Independent component values would generally distinguish those directions.</p>",
   "C": "<p>The half-turns of a cube actually eliminate the mixed components. A scalar diagonal response remains allowed.</p>",
   "D": "<p>A unique preferred axis would distinguish one of the three equivalent cubic directions. The zero-bias second-rank response cannot select one.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 26,
  "why": "<p>The symmetry test that forced a polar response to an inversion-even input to vanish is gone. This can permit a piezoelectric coupling. Other symmetry operations still constrain the tensor, and a symmetry-allowed coupling can also be small.</p>",
  "other": {
   "A": "<p>Inversion leaves mass density unchanged, so a centrosymmetric phase already permits a finite density.</p>",
   "C": "<p>A linear relation between electric field and polarization respects inversion because both vectors reverse. Losing inversion does not require that relation to vanish.</p>",
   "D": "<p>Other symmetry operations can still rule out a permanent polar vector. Even a permitted response can have a zero coefficient.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 27,
  "why": "<p>A sample with few active sources may have to nucleate a dislocation before it can slip. This requires more stress than moving an existing one. Surface imperfections can still initiate failure, so an ideal value is not guaranteed.</p>",
  "other": {
   "A": "<p>A shortage of mobile defects removes easy slip mechanisms. It can take considerable stress to create a new one.</p>",
   "B": "<p>A common chemical composition does not imply equal densities of mobile dislocations. A bulk specimen can begin to slip sooner.</p>",
   "D": "<p>A surface flaw can concentrate stress and initiate a defect or crack before the ideal strength is reached.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 27,
  "why": "<p>Opposite steps cancel in the reference lattice. Without a defect inside, the path can be shrunk to zero without encountering a mismatch. Its net Burgers vector is zero. Several enclosed dislocations with cancelling vectors can give the same result.</p>",
  "other": {
   "A": "<p>A primitive-sized closure failure would indicate a nonzero Burgers vector. No dislocation contributes one here.</p>",
   "B": "<p>Increasing the enclosed area in a perfect lattice only adds steps that cancel in pairs.</p>",
   "D": "<p>Reversing the traversal reverses a preexisting closure mismatch. It cannot turn a zero vector into a screw component.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 28,
  "why": "<p>Thermal mobility lets dislocations rearrange into lower-energy configurations or annihilate with partners of opposite sign. Recrystallization can replace strained regions with grains having fewer tangles. Subsequent glide then faces less resistance.</p>",
  "other": {
   "A": "<p>Additional intersections would normally obstruct glide. Recovery can reduce stored defect energy by rearrangement and annihilation.</p>",
   "C": "<p>A solid can soften through changes in the dislocation network while interatomic bonding remains intact.</p>",
   "D": "<p>More obstacles to glide would tend to preserve or increase the hardening. Suitable heat treatment lets dislocations move and reorganize.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 28,
  "why": "<p>When additional slip is harder, a sample often accommodates less further plastic strain before necking or fracture. A tensile test can show an increased yield stress alongside a smaller elongation to failure.</p>",
  "other": {
   "A": "<p>The initial elastic slope and the strain attainable before failure describe different processes. Making glide harder does not require an increase in either one.</p>",
   "B": "<p>The additional dislocation interactions from cold work generally raise the stress needed to restart plastic flow.</p>",
   "D": "<p>Work-hardened metal can still deform reversibly at sufficiently low stress. It is the available further plastic strain that often falls.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 29,
  "why": "<p>A fluctuation can build a sufficiently large island on a terrace. Once it exceeds its critical size its perimeter acts as a growing step. At sufficiently high driving force many such islands can form, or the interface can become rough.</p>",
  "other": {
   "A": "<p>A terrace island has a closed step around its edge. Such a step can advance without a dislocation at its center.</p>",
   "C": "<p>Exact balance would give zero net growth. To advance on average the surface must gain more atoms than it loses.</p>",
   "D": "<p>An atom landing beside a growing island can bind to its edge as well as the terrace underneath.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>A single floating layer has surface forces, drag and planar neighbor geometry. It illustrates defect motion and packing well. Quantitative electronic bonding energies, three-dimensional slip systems and metal elastic constants require other information.</p>",
  "other": {
   "A": "<p>The ability to observe individual rearrangements is a benefit of using bubbles. Their scale makes defect motion accessible.</p>",
   "C": "<p>Bubble interactions arise from surface and fluid forces. Similar geometry does not imply identical microscopic energy laws.</p>",
   "D": "<p>A planar layer lacks a third direction for the full variety of curved dislocation lines and slip planes present in a bulk metal.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> Choose any A site as the origin. Repeating steps along the primitive translations in either direction gives every lattice point once.</p><span class=\"fl-display\">\\mathbf R=\\sum_{i=1}^3 n_i\\mathbf a_i,\\qquad n_i\\in\\mathbb Z</span><p><b>(b)</b> The complete structure is the union of the A positions <span class=\"fl-inline\">\\mathbf R</span> and the B positions <span class=\"fl-inline\">\\mathbf R+\\boldsymbol\\tau</span>. The species and their relative offsets form the basis attached to each lattice point.</p><p><b>(c)</b> A translation symmetry must reproduce the labeled structure. A step taking A to a distinct B atom fails this test. The offset between different species belongs to the basis even if the sites look geometrically similar.</p><p><b>(d)</b> Write <span class=\"fl-inline\">\\mathbf b_1=\\mathbf a_1+\\mathbf a_2</span>. Every new translation was already an old one. Conversely <span class=\"fl-inline\">\\mathbf a_1=\\mathbf b_1-\\mathbf a_2</span>, so every old translation is also generated. The extra term in the triple product is <span class=\"fl-inline\">\\mathbf a_2\\cdot(\\mathbf a_2\\times\\mathbf a_3)=0</span>. The integer basis change has determinant one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Take the first two translations for the base. Their cross product is <span class=\"fl-inline\">(0,0,6)\\,\\text{Å}^2</span>. Its length is the base area <span class=\"fl-inline\">6\\,\\text{Å}^2</span> and its direction is <span class=\"fl-inline\">+z</span>.</p><p><b>(b)</b> Dot the area vector with the third translation. The <span class=\"fl-inline\">y</span> component of <span class=\"fl-inline\">\\mathbf a_3</span> merely shears the cell and the perpendicular height is <span class=\"fl-inline\">4\\,\\text{Å}</span>.</p><span class=\"fl-display\">V=|(\\mathbf a_1\\times\\mathbf a_2)\\cdot\\mathbf a_3|=24\\,\\text{Å}^3</span><p><b>(c)</b> This is the volume per lattice point because the given vectors are primitive. Swapping the first two reverses the normal, so the signed triple product becomes <span class=\"fl-inline\">-24\\,\\text{Å}^3</span>. Its magnitude is unchanged.</p><p><b>(d)</b> Doubling one column multiplies the determinant by two. The <span class=\"fl-inline\">48\\,\\text{Å}^3</span> cell contains two original lattice points after boundary sharing. The new translations alone reach only even first indices. Add the offset <span class=\"fl-inline\">\\mathbf a_1</span> to include the odd ones.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> With outward force positive, differentiate the energy and change sign.</p><span class=\"fl-display\">F(r)=-\\frac{A}{r^2}+\\frac{nB}{r^{n+1}}</span><p>The first term attracts. The faster-growing second term repels at short distances.</p><p><b>(b)</b> At a stationary separation the force vanishes. Multiplication by <span class=\"fl-inline\">r_0^{n+1}</span> gives <span class=\"fl-inline\">Ar_0^{n-1}=nB</span>, so</p><span class=\"fl-display\">r_0=\\left(\\frac{nB}{A}\\right)^{1/(n-1)}.</span><p><b>(c)</b> Differentiate the energy twice and substitute the equilibrium relation.</p><span class=\"fl-display\">U''(r_0)=\\frac{-2A}{r_0^3}+\\frac{n(n+1)B}{r_0^{n+2}}=\\frac{(n-1)A}{r_0^3}&gt;0</span><p>A small displacement sees a restoring force. Stronger repulsion increases <span class=\"fl-inline\">r_0</span> as <span class=\"fl-inline\">B^{1/(n-1)}</span> at fixed <span class=\"fl-inline\">A,n</span>.</p><p><b>(d)</b> An angular energy involves at least two bonds at a site. Two structures can place neighbors at the same <span class=\"fl-inline\">r_0</span> with different bond angles and coordination. An energy favoring tetrahedral angles, for instance, can stabilize an open structure over a close-packed one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Thermal motion carries particles to many sites. A particle at a kink can form several bonds with the ledge and the terrace. A larger escape barrier makes thermally activated departure less probable in a given time.</p><p><b>(b)</b> The incoming and outgoing counts refer to the same surface patch, so subtract their rates before multiplying by time.</p><span class=\"fl-display\">\\Delta N=(120-90)\\,\\mathrm{s^{-1}}\\,(10\\,\\mathrm s)=300</span><p>This is an expected net gain. Individual intervals fluctuate.</p><p><b>(c)</b> At coexistence the average number added equals the average number lost over a representative interface. The net rate is zero even if both individual rates are large. Persistent net growth signals a driving force away from coexistence.</p><p><b>(d)</b> At high supersaturation arriving particles can bury a misplaced atom before it can diffuse or detach. The competition is between the time to cover a layer and the time a defect needs to relax. Faster deposition can shorten the first more than the second.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The solid has lower bulk free energy, giving a gain proportional to volume. Creating the solid–liquid interface costs energy proportional to area. Thus <span class=\"fl-inline\">a</span> has units of energy per volume and <span class=\"fl-inline\">b</span> of energy per area. Geometric factors are included in both.</p><p><b>(b)</b> Factor the derivative as <span class=\"fl-inline\">d\\Delta G/dR=R(2b-3aR)</span>. The positive root is <span class=\"fl-inline\">R_*=2b/(3a)</span>. There the second derivative <span class=\"fl-inline\">2b-6aR_*</span> equals <span class=\"fl-inline\">-2b</span>, a maximum.</p><p><b>(c)</b> At the maximum <span class=\"fl-inline\">aR_*=2b/3</span>. Inserting this into the energy gives</p><span class=\"fl-display\">\\Delta G_*=R_*^2(b-aR_*)=\\frac{4b^3}{27a^2}.</span><p>Below <span class=\"fl-inline\">R_*</span> a smaller radius lowers the energy and embryos tend to dissolve. Above it growth lowers the energy. Thermal fluctuations can carry an embryo over the barrier.</p><p><b>(d)</b> In this effective model <span class=\"fl-inline\">R_*</span> halves and the barrier drops to one eighth of its value. A favorable substrate can make nucleation much more likely. For an actual spherical cap the substrate also changes the geometry, so the numerical factors are specific to the assumed model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> A corner belongs to two cells along each of three directions, so it contributes <span class=\"fl-inline\">1/8</span>. A face center belongs to the two cells on opposite sides of that face and contributes <span class=\"fl-inline\">1/2</span>. A body center is entirely inside one cell.</p><p><b>(b)</b> Both cubic cells have eight corners. Add one body center for BCC or six shared face centers for FCC.</p><span class=\"fl-display\">N_{\\rm BCC}=8/8+1=2,\\quad N_{\\rm FCC}=8/8+6/2=4</span><p><b>(c)</b> Divide the mass assigned to each cell by <span class=\"fl-inline\">a^3</span>. The densities are <span class=\"fl-inline\">2m/a^3</span> and <span class=\"fl-inline\">4m/a^3</span>. Their ratio is two for equal <span class=\"fl-inline\">m</span> and equal edge length. Real forms of the same element can have different edge lengths.</p><p><b>(d)</b> The translation counts remain two and four. Each now carries two atoms, giving four atoms in BCC and eight in FCC. In each density formula replace <span class=\"fl-inline\">m</span> by <span class=\"fl-inline\">m_A+m_B</span> for the mass of the motif.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> A face diagonal passes from a corner through a face center to the opposite corner. Its length spans two nearest-neighbor separations, each <span class=\"fl-inline\">2r</span>. Thus <span class=\"fl-inline\">\\sqrt2\\,a=4r</span> and <span class=\"fl-inline\">a/r=2\\sqrt2</span>.</p><p><b>(b)</b> A conventional FCC cell contains one sphere from the eight shared corners and three from the six shared faces. Divide the combined volume of four spheres by the cube volume.</p><span class=\"fl-display\">\\eta_{\\rm FCC}=\\frac{4(4\\pi r^3/3)}{(2\\sqrt2\\,r)^3}=\\frac{\\pi}{3\\sqrt2}</span><p><b>(c)</b> The value is about <span class=\"fl-inline\">0.7405</span>. Ideal HCP stacks triangular layers with the same area per sphere and the same vertical spacing. Changing the third-layer offset changes the repeat period while preserving the occupied fraction.</p><p><b>(d)</b> For BCC the contact line runs across a body diagonal through the center sphere. Here <span class=\"fl-inline\">\\sqrt3\\,a=4r</span> and there are two spheres per conventional cell.</p><span class=\"fl-display\">\\eta_{\\rm BCC}=\\frac{2(4\\pi r^3/3)}{(4r/\\sqrt3)^3}=\\frac{\\pi\\sqrt3}{8}\\simeq0.6802</span><p>This is smaller, consistent with eight nearest neighbors in BCC compared with twelve in FCC.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> The first layer has two sets of triangular hollows. The second layer fills one set. Above the second layer, one family of hollows is aligned with the A sites below and the other with the remaining registration C.</p><p><b>(b)</b> Returning above A and repeating gives ABAB, the hexagonal close-packed sequence. Choosing C and continuing the same cyclic shifts gives ABCABC, the face-centered cubic sequence viewed along a body diagonal.</p><p><b>(c)</b> Each sphere touches six neighbors in its layer, three above and three below, a total of twelve. Diffraction compares phases over many layers. A two-layer repeat and a three-layer repeat generally reinforce different scattering directions even with the same local coordination.</p><p><b>(d)</b> After ABCAB the expected FCC layer is C. The observed A instead produces a local ABA sequence characteristic of hexagonal stacking. The following BC resumes the cyclic order with a shifted registry. This local interruption is a stacking fault.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Subtract two lattice-point positions before rotating. The difference is a translation vector, and its rotated image must also be a translation vector regardless of where the rotation center lies. Thus each image of a primitive vector has integer coordinates in the original primitive basis.</p><p><b>(b)</b> The trace is independent of basis. In Cartesian coordinates a rotation has two diagonal entries <span class=\"fl-inline\">\\cos\\theta</span>, so</p><span class=\"fl-display\">2\\cos\\theta\\in\\{-2,-1,0,1,2\\}.</span><p>Up to reversal these are angles <span class=\"fl-inline\">180^\\circ,120^\\circ,90^\\circ,60^\\circ,0^\\circ</span>, hence orders <span class=\"fl-inline\">2,3,4,6,1</span> respectively.</p><p><b>(c)</b> For <span class=\"fl-inline\">72^\\circ</span> the trace is <span class=\"fl-inline\">(\\sqrt5-1)/2\\simeq0.618</span>. This cannot be the trace of an integer matrix. A fivefold motif may sit inside a periodic cell, but rotating the entire lattice by this angle fails the symmetry test.</p><p><b>(d)</b> A quasicrystal has long-range correlations that can generate sharp diffraction peaks. Its whole pattern lacks the two independent repeating translations used in the proof. The integer trace restriction derived for that basis therefore does not exclude fivefold diffraction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> A mirror alone sends <span class=\"fl-inline\">(na,h)</span> to <span class=\"fl-inline\">(na,-h)</span>, where no lower motif sits. A translation alone sends it to <span class=\"fl-inline\">(na+a/2,h)</span>, where no upper motif sits. Each operation separately fails on the centers.</p><p><b>(b)</b> Combine them as <span class=\"fl-inline\">g(x,y)=(x+a/2,-y)</span>. The upper motif goes exactly to its reflected partner. Applying <span class=\"fl-inline\">g</span> to the lower partner puts it at <span class=\"fl-inline\">((n+1)a,h)</span> with its handedness restored. Both rows map correctly.</p><p><b>(c)</b> The longitudinal shifts add and the transverse signs cancel.</p><span class=\"fl-display\">g^2(x,y)=g(x+a/2,-y)=(x+a,y)</span><p>The square of this glide is one full lattice translation.</p><p><b>(d)</b> The center set is unchanged and still passes the glide test. A reflected upper motif now has the wrong handedness for its lower partner, so the decorated pattern loses the glide. Translation by <span class=\"fl-inline\">a</span> remains a symmetry of both rows.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> In either pattern, moving one grid spacing horizontally or vertically reproduces the decoration. These translations generate the same square array. A symmetry of a decorated pattern must also reproduce each motif's orientation.</p><p><b>(b)</b> The quarter-turn through a center sends a horizontal arrow to a vertical one. A mirror along the arrow preserves its direction, while a perpendicular mirror reverses it. Circular dots pass all three tests. The arrows pass only the parallel mirror test.</p><p><b>(c)</b> Translation changes position without reversing an arrow. No glide built from the perpendicular mirror can fix its orientation. The dots have the square wallpaper group <span class=\"fl-inline\">p4mm</span> and the parallel arrows have <span class=\"fl-inline\">pm</span> with a square choice of translation lengths. Equal periods alone do not impose fourfold motif symmetry.</p><p><b>(d)</b> Circular dots restore the fourfold rotations, the perpendicular mirrors and the diagonal mirrors. The point set is the same throughout. The change in the group comes from removing the directional information.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> The matrix <span class=\"fl-inline\">-I_3</span> has determinant <span class=\"fl-inline\">(-1)^3=-1</span>. A proper rotation has determinant <span class=\"fl-inline\">+1</span>, so no sequence of proper rotations equals this inversion. In the plane <span class=\"fl-inline\">-I_2</span> has determinant <span class=\"fl-inline\">+1</span> and is a half-turn.</p><p><b>(b)</b> A polar vector such as electric displacement changes sign. All three vectors of a triad reverse, so the scalar triple product changes sign. A right-handed arrangement becomes left-handed.</p><p><b>(c)</b> For a uniform strain <span class=\"fl-inline\">u_{jk}</span> the two index factors each change sign and cancel. A linear piezoelectric term would have to satisfy</p><span class=\"fl-display\">P_i=d_{ijk}u_{jk},\\qquad -P_i=d_{ijk}u_{jk}</span><p>The same crystal under the same strain must give the same result. Thus the bulk contribution vanishes for every strain, forcing the corresponding coefficients to zero.</p><p><b>(d)</b> A single surface distinguishes the material side from the vacuum side. Inversion interchanges them, so it usually fails as a symmetry of that interface. Surface contributions can therefore survive even when the bulk response vanishes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Rotate both fields with an orthogonal symmetry <span class=\"fl-inline\">R</span>. Then <span class=\"fl-inline\">\\mathbf P'=R\\mathbf P</span> and <span class=\"fl-inline\">\\mathbf E=R^T\\mathbf E'</span>. Substitution and comparison with the unchanged constitutive law give</p><span class=\"fl-display\">\\mathbf P'=\\epsilon_0R\\chi R^T\\mathbf E',\\qquad R\\chi R^T=\\chi .</span><p><b>(b)</b> A half-turn about <span class=\"fl-inline\">x</span> has signs <span class=\"fl-inline\">(+,-,-)</span>. The entries <span class=\"fl-inline\">xy,yx,xz,zx</span> each acquire one minus sign and must vanish. A half-turn about <span class=\"fl-inline\">y</span> removes <span class=\"fl-inline\">yz</span> and <span class=\"fl-inline\">zy</span> by the same test.</p><p><b>(c)</b> A quarter-turn about <span class=\"fl-inline\">z</span> swaps <span class=\"fl-inline\">\\chi_{xx}</span> and <span class=\"fl-inline\">\\chi_{yy}</span>. A turn about <span class=\"fl-inline\">x</span> swaps <span class=\"fl-inline\">\\chi_{yy}</span> and <span class=\"fl-inline\">\\chi_{zz}</span>. All are equal to one scalar <span class=\"fl-inline\">\\chi_0</span>.</p><span class=\"fl-display\">\\chi_{ij}=\\chi_0\\delta_{ij},\\quad \\mathbf P=\\epsilon_0\\chi_0\\mathbf E</span><p>The induced polarization has no component perpendicular to the applied field.</p><p><b>(d)</b> Four indices allow more inequivalent patterns. Cubic elasticity can retain independent <span class=\"fl-inline\">C_{11}</span>, <span class=\"fl-inline\">C_{12}</span> and <span class=\"fl-inline\">C_{44}</span>. Full isotropy would additionally demand <span class=\"fl-inline\">2C_{44}=C_{11}-C_{12}</span>. Cubic rotations alone do not impose this relation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> In <span class=\"fl-inline\">R\\chi R^T</span>, a half-turn about <span class=\"fl-inline\">x</span> supplies signs <span class=\"fl-inline\">(+,-,-)</span> to rows and columns. Each entry with exactly one <span class=\"fl-inline\">x</span> index changes sign, hence vanishes. A half-turn about <span class=\"fl-inline\">y</span> removes the remaining <span class=\"fl-inline\">yz</span> and <span class=\"fl-inline\">zy</span> entries.</p><p><b>(b)</b> A quarter-turn exchanges the two transverse axes, so the transverse diagonal entries coincide. It leaves <span class=\"fl-inline\">z</span> in place and imposes no equality with the other two.</p><span class=\"fl-display\">\\chi=\\operatorname{diag}(\\chi_\\perp,\\chi_\\perp,\\chi_\\parallel)</span><p><b>(c)</b> For <span class=\"fl-inline\">\\mathbf E=E_0(\\hat{\\mathbf x}+\\hat{\\mathbf z})</span>, the response is</p><span class=\"fl-display\">\\mathbf P=\\epsilon_0E_0(\\chi_\\perp\\hat{\\mathbf x}+\\chi_\\parallel\\hat{\\mathbf z}).</span><p>If the two susceptibilities differ, the polarization need not point along the applied field. Equality is possible by coincidence.</p><p><b>(d)</b> The half-turns still force a diagonal tensor. Without the quarter-turn there is no longer an operation exchanging <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span>. Three independent diagonal values are now allowed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> If a plane of area <span class=\"fl-inline\">S</span> moves by <span class=\"fl-inline\">du</span>, the work is <span class=\"fl-inline\">\\tau S\\,du=S\\,dW</span>. The required applied shear stress is <span class=\"fl-inline\">dW/du</span>. The lattice reaction is opposite and has magnitude</p><span class=\"fl-display\">|\\tau|=\\frac{2\\pi W_0}{b}\\left|\\sin\\frac{2\\pi u}{b}\\right|.</span><p><b>(b)</b> The stress magnitude peaks at <span class=\"fl-inline\">u=b/4</span> and <span class=\"fl-inline\">3b/4</span>, giving <span class=\"fl-inline\">2\\pi W_0/b</span>. The energy peaks between them at <span class=\"fl-inline\">b/2</span>. At that displacement the total barrier is <span class=\"fl-inline\">2SW_0</span> because every patch crosses the barrier together.</p><p><b>(c)</b> A dislocation separates regions that have slipped by <span class=\"fl-inline\">b</span> from regions yet to slip. As its core advances, only the near-core bonds pass through the unfavorable geometry at once. After it crosses the plane the same total offset has been achieved sequentially. Yield can then occur far below the coherent estimate.</p><p><b>(d)</b> A small crystal may contain few dislocations or easy sources. The stress required to create the first mobile defect can be much larger than the stress needed to move an existing one. Residual surface flaws and fracture still limit the strength.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Fix a line sense and traversal direction. Count the lattice steps along the closed path in the defective crystal, then reproduce the same steps in a perfect one. Here the Burgers vector is the extra vector needed to close the reference path.</p><p><b>(b)</b> The required final step is <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">+x</span>.</p><span class=\"fl-display\">\\mathbf b=\\mathbf r_{\\rm start}-\\mathbf r_{\\rm end}=a\\hat{\\mathbf x}</span><p>This is perpendicular to the line along <span class=\"fl-inline\">z</span>, as expected for a pure edge dislocation. Reversing just the circuit reverses the sign convention.</p><p><b>(c)</b> The strip between two such paths can be broken into elementary defect-free loops. Each closes in the reference lattice. Internal edges cancel in pairs, so the large paths have the same mismatch. Crossing a second dislocation can add its Burgers vector.</p><p><b>(d)</b> For a pure screw dislocation the closure failure is parallel or antiparallel to <span class=\"fl-inline\">z</span>. A turn around the line advances the lattice along the line by one Burgers-vector step. Mixed dislocations can have both perpendicular and parallel components.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> The line has to detach from particles, cut through them or move around them. If the ends remain pinned, the middle can advance only by bowing out. The increased line length costs energy.</p><p><b>(b)</b> On an arc subtending <span class=\"fl-inline\">d\\phi</span> the endpoint tensions have a net inward component <span class=\"fl-inline\">2T\\sin(d\\phi/2)\\simeq T\\,d\\phi</span>. The stress force is <span class=\"fl-inline\">\\tau bR\\,d\\phi</span>. Equating these gives</p><span class=\"fl-display\">\\tau b=\\frac{T}{R}.</span><p><b>(c)</b> A semicircle has diameter <span class=\"fl-inline\">L</span>, so the critical curvature in the simple pinned-arc model is <span class=\"fl-inline\">2/L</span>. It requires <span class=\"fl-inline\">\\tau_c\\simeq2T/(bL)</span>. Since <span class=\"fl-inline\">T</span> is energy per length, or force, dividing by <span class=\"fl-inline\">bL</span> gives force per area.</p><p><b>(d)</b> At fixed <span class=\"fl-inline\">T,b</span> doubling the separation halves this stress. Widely spaced coarse particles can be less effective obstacles. Very small coherent particles may instead be cut by a moving dislocation, so an optimum strengthening size can occur between mechanisms.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Plastic deformation creates and moves dislocations. As their density grows, intersecting lines and their stress fields obstruct further glide. The typical distance between obstacles decreases, so more applied stress is needed for continued motion.</p><p><b>(b)</b> At fixed shear modulus <span class=\"fl-inline\">G</span>, Burgers magnitude <span class=\"fl-inline\">b</span> and dimensionless coefficient <span class=\"fl-inline\">\\alpha</span>, the extra stress grows by <span class=\"fl-inline\">\\sqrt9=3</span>. The units also check. Since <span class=\"fl-inline\">\\rho_d</span> has dimensions of inverse area, <span class=\"fl-inline\">b\\sqrt{\\rho_d}</span> is dimensionless. Only the dislocation contribution is predicted to triple.</p><p><b>(c)</b> During recovery dislocations rearrange and opposite segments can annihilate. Recrystallization creates and grows new grains with much lower defect density. Both processes can reduce flow stress and restore ductility, with a large softening often accompanying recrystallization.</p><p><b>(d)</b> Continued annealing can coarsen the grains as boundaries migrate. Compare hardness with grain size and the density of defects in microscopy at successive times. Grain growth can change strength and toughness even after the initial dislocation population has fallen.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> A plane joined across a screw dislocation is like a helical ramp. Walking around the line takes you onto the next connected level. Where the ramp meets the exposed face there is a step ending at the core.</p><p><b>(b)</b> Take a difference of heights on the same continuous sheet.</p><span class=\"fl-display\">h(\\phi+\\Delta\\phi)-h(\\phi)=\\frac{b\\Delta\\phi}{2\\pi}</span><p>A quarter-turn gives <span class=\"fl-inline\">b/4</span> in this continuum description. A full turn gives <span class=\"fl-inline\">b</span>. The full-turn mismatch is fixed by the lattice even though atomic terraces are discrete.</p><p><b>(c)</b> Atoms attaching at the ledge can form several bonds. As the step moves out it winds around its anchored end. There is still a ledge available for the next layer, avoiding the barrier to making a fresh island each time a flat layer completes.</p><p><b>(d)</b> At larger supersaturation many independent islands can nucleate and contribute to growth. Reversing <span class=\"fl-inline\">b</span> reverses the height change for the same traversal and the handedness of the ramp. The magnitude of its full-turn step stays the same.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> Bubble centers stand for particle positions. Effective attraction and short-range resistance to overlap produce an equilibrium separation. Regular patches with different orientations resemble grains. In a triangular raft an adjacent fivefold and sevenfold coordinated pair can mark an edge dislocation.</p><p><b>(b)</b> Track the neighbors of each bubble frame by frame. Coherent slip would change many neighbors across a row at once. A moving dislocation produces a localized sequence of neighbor exchanges that travels across the raft and leaves a relative offset behind.</p><p><b>(c)</b> The raft supports the geometry of a Burgers circuit and the possibility of localized slip. Surface forces and fluid drag set its energies and times. A single planar layer lacks the electronic bonding and three-dimensional line geometry needed to predict a metal's elastic constants or yield stress.</p><p><b>(d)</b> Three-dimensional particle tracking can reveal out-of-plane motion, line curvature and interactions inaccessible to a single raft. Colloids can also show thermal fluctuations directly. Their solvent damping, length scales and interparticle forces still differ from those of atoms in a metal.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent primitive cells, coordinate origins, Miller-style plane descriptions, Burgers-circuit conventions, or tensor bases are acceptable when they describe the same lattice and preserve handedness and boundary choices. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include counting boundary atoms as wholly inside one conventional cell, confusing a Bravais lattice with its basis, treating visual motif symmetry as translation symmetry, assuming all close packing is cubic, or claiming that more defects always make a material softer. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
