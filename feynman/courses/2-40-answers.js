Feynman.add('2-40', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A stationary fluid cannot maintain a shear traction in its interior. If the normal stress differed along two principal axes, cutting an element on an inclined plane would produce a tangential component. The stress tensor must therefore be <span class=\"fl-inline\">-pI</span>.</p>",
  "other": {
   "A": "<p>A sustained shear traction would keep deforming an ordinary fluid. In a stationary region no such viscous shear persists.</p>",
   "B": "<p>A purely tangential traction has no pressure component. Even a stationary liquid pushes normally on an immersed surface.</p>",
   "D": "<p>The fluid can transmit a normal force across a cut while adjacent parcels remain at rest. A pressure difference can balance their weight.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Take a box of length <span class=\"fl-inline\">dx</span> and face area <span class=\"fl-inline\">A</span>. The pressure forces on its two ends yield <span class=\"fl-inline\">A[p(x)-p(x+dx)]</span>. Divide by <span class=\"fl-inline\">A\\,dx</span> to obtain <span class=\"fl-inline\">-\\partial_xp</span>. Combining all three directions gives the negative gradient.</p>",
  "other": {
   "A": "<p>Pressure is larger on the high-pressure face, whose inward force points toward lower pressure. The gradient itself points toward higher pressure.</p>",
   "B": "<p>Dividing the pressure force density by mass density gives acceleration. The question asks for force per volume.</p>",
   "C": "<p>Pressure times velocity represents an energy flux scale. A stationary liquid can have a nonzero pressure force density even where velocity is zero.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>At rest, upward pressure force balances downward weight. With <span class=\"fl-inline\">z</span> increasing upward the vertical equation is <span class=\"fl-inline\">dp/dz=-\\rho g</span>. For constant density its integral is <span class=\"fl-inline\">p+\\rho gz=\\mathrm{constant}</span> within a connected fluid.</p>",
  "other": {
   "B": "<p>Hydrostatic pressure decreases with height. Subtracting the gravitational term doubles the negative derivative instead of cancelling it.</p>",
   "C": "<p>This accounts for only half the pressure drop per metre. The full weight of each fluid layer must be supported.</p>",
   "D": "<p>The derivative of this expression with height is <span class=\"fl-inline\">-3\\rho g</span>. It cannot be spatially constant in an ordinary gravitational field.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>Hydrostatics requires <span class=\"fl-inline\">\\nabla p=-\\rho\\nabla\\phi</span>. Taking the curl makes the pressure term zero. The product rule then requires <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla\\phi=0</span>. In uniform gravity this excludes sustained horizontal density differences in a freely communicating fluid at rest.</p>",
  "other": {
   "B": "<p>A horizontal density gradient in uniform vertical gravity would require incompatible mixed pressure derivatives. The density map cannot be arbitrary.</p>",
   "C": "<p>The condition involves pressure gradients. Adding a spatially constant pressure leaves the equilibrium unchanged.</p>",
   "D": "<p>The body force is already conservative. Its curl vanishes, while multiplying it by a position-dependent density introduces a new curl term.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>A fixed volume gains mass only through net inward flux when no mass is created. The outward flux per unit area is <span class=\"fl-inline\">\\rho\\mathbf v\\cdot\\mathbf n</span>. The divergence theorem turns that surface term into a volume integral, giving the local continuity equation.</p>",
  "other": {
   "A": "<p>This sets the material density derivative to zero. Compression of a parcel can raise density even with no mass source.</p>",
   "B": "<p>A positive outward flux divergence means mass is leaving a small fixed region. Its density must decrease.</p>",
   "D": "<p>The product rule for the mass flux also contains <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla\\rho</span>. This omitted transport can matter even for a divergence-free flow.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>Along a particle path <span class=\"fl-inline\">\\mathbf x(t)</span>, evaluate <span class=\"fl-inline\">\\mathbf v(\\mathbf x(t),t)</span>. The chain rule differentiates both the explicit time dependence and the changing point of evaluation. Since <span class=\"fl-inline\">\\dot{\\mathbf x}=\\mathbf v</span>, the latter gives <span class=\"fl-inline\">(\\mathbf v\\cdot\\nabla)\\mathbf v</span>.</p>",
  "other": {
   "A": "<p>A steady flow can accelerate along a narrowing channel. The velocity seen at any fixed point can be constant while a parcel speeds up.</p>",
   "B": "<p>A spatially uniform velocity that grows in time accelerates every parcel even though all spatial derivatives vanish.</p>",
   "D": "<p>A particle moves along the velocity field. Its position changes by <span class=\"fl-inline\">+\\mathbf v\\,dt</span>, giving the positive convective term.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>Apply Newton's second law to a moving volume element. Pressure provides force density <span class=\"fl-inline\">-\\nabla p</span> and a potential per unit mass gives <span class=\"fl-inline\">-\\rho\\nabla\\phi</span>. With viscosity neglected these add to <span class=\"fl-inline\">\\rho D\\mathbf v/Dt</span>, the material acceleration times density.</p>",
  "other": {
   "A": "<p>A positive pressure derivative pushes a parcel toward smaller coordinates on that axis. This expression reverses that force.</p>",
   "C": "<p>A steady turning flow can have centripetal acceleration even when the partial time derivative is zero. The momentum balance follows moving matter.</p>",
   "D": "<p>Potential energy per mass decreases in the direction of the body force. For <span class=\"fl-inline\">\\phi=gz</span> the proposed sign would give upward gravity.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>A small material volume changes at fractional rate <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v</span>. A zero rate still permits extension in one direction balanced by contraction in others. It also permits a changing velocity direction and a varying speed.</p>",
  "other": {
   "A": "<p>A stream of fixed volume flow rate can pass through different areas. Its mean speed varies inversely with area.</p>",
   "B": "<p>A rotating fluid can preserve the volumes of all parcels. The curl diagnoses local rotation, independently of the divergence constraint.</p>",
   "D": "<p>A constant-density liquid at rest in gravity can be incompressible and have a pressure increasing with depth.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>Vorticity measures local circulation per oriented area. Stokes' theorem identifies it with the curl of velocity. The divergence instead measures the fractional rate of volume change.</p>",
  "other": {
   "A": "<p>Divergence is a scalar that measures local expansion. Rigid rotation has zero divergence and nonzero vorticity.</p>",
   "C": "<p>A pressure gradient has force per volume units. Vorticity has units of inverse time and follows from spatial velocity derivatives.</p>",
   "D": "<p>A steadily rotating velocity field is time independent. Its circulation around a small loop can still be nonzero.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>In components, <span class=\"fl-inline\">[\\mathbf v\\times\\boldsymbol\\omega]_i</span> equals <span class=\"fl-inline\">v_j\\partial_i v_j-v_j\\partial_j v_i</span>. Its first term is <span class=\"fl-inline\">\\partial_i(v^2/2)</span>. Moving the cross product to the other side reverses its sign, giving</p><span class=\"fl-display\">(\\mathbf v\\cdot\\nabla)\\mathbf v=\\nabla(v^2/2)+\\boldsymbol\\omega\\times\\mathbf v.</span>",
  "other": {
   "B": "<p>Reversing the two vectors in a cross product reverses its sign. In rigid rotation this choice would give an outward acceleration.</p>",
   "C": "<p>Differentiating <span class=\"fl-inline\">v_jv_j</span> produces two equal terms. The factor of one half is needed to recover a single <span class=\"fl-inline\">v_j\\partial_i v_j</span>.</p>",
   "D": "<p>An irrotational flow can accelerate along a streamline. The speed-gradient contribution survives even when the vorticity vanishes.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>A probe fixed at one location sees time-independent velocity, density and pressure. A parcel passing the probe can still encounter different conditions downstream. Steadiness sets local time derivatives to zero.</p>",
  "other": {
   "A": "<p>A fixed probe can report a constant nonzero velocity while many parcels pass by it. Rest is just a special steady state.</p>",
   "B": "<p>A parcel in time-independent circular motion has centripetal acceleration as its velocity changes direction along the path.</p>",
   "D": "<p>A steady pressure field can vary in space. In a rotating liquid a radial pressure gradient supplies the inward force.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>Dot the steady Euler equation with the velocity. The vorticity cross product drops out, leaving <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla B=0</span> for the Bernoulli function <span class=\"fl-inline\">B</span>. Its derivative along the flow vanishes. The same argument does not constrain derivatives between streamlines.</p>",
  "other": {
   "A": "<p>In a steady rotating fluid the Bernoulli function can vary with radius. Steadiness alone cannot equate values on different streamlines.</p>",
   "C": "<p>The hypotheses describe smooth flow. A shock would require separate jump conditions, outside the differential argument.</p>",
   "D": "<p>The component of the steady Euler equation parallel to the velocity is an exact derivative along a streamline. Vorticity need not vanish for that projection.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 9,
  "why": "<p>Divide pressure by density to obtain energy per mass. Add kinetic energy per mass <span class=\"fl-inline\">v^2/2</span> and potential per mass <span class=\"fl-inline\">\\phi</span>. Each term has dimensions of speed squared. The sum is conserved along a streamline under the stated assumptions.</p>",
  "other": {
   "A": "<p>Pressure is an energy per volume. Multiplying by mass per volume cannot give the specific energy needed for the other terms.</p>",
   "C": "<p>The work required per mass to accelerate from rest is <span class=\"fl-inline\">\\int_0^v u\\,du=v^2/2</span>. The full square doubles it.</p>",
   "D": "<p>A higher kinetic energy can be obtained at the expense of pressure energy. Their positive sum is conserved along the streamline.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>The surface and jet are at the same ambient pressure. Neglecting free-surface speed, the available gravitational energy per mass <span class=\"fl-inline\">gh</span> becomes exit kinetic energy per mass <span class=\"fl-inline\">v^2/2</span>. Thus <span class=\"fl-inline\">v=\\sqrt{2gh}</span>.</p>",
  "other": {
   "A": "<p>The product <span class=\"fl-inline\">gh</span> has units of speed squared. An exit speed requires taking a square root after the kinetic-energy factor is included.</p>",
   "B": "<p>Density appears on both sides if the balance is written per volume. It cancels for this uniform liquid.</p>",
   "D": "<p>Substitution gives <span class=\"fl-inline\">v^2/2=gh/4</span>. Only a quarter of the available gravitational energy would appear in the jet.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>Conservation of mass requires <span class=\"fl-inline\">A\\bar v</span> to stay fixed. In a smaller section the mean speed increases. A decrease in pressure along the converging part supplies the net forward force. Bernoulli's equation quantifies that decrease in an ideal horizontal tube.</p>",
  "other": {
   "A": "<p>The mass flow through successive cross sections is the same. Reducing the area requires an increase in speed at constant density.</p>",
   "C": "<p>The two locations have equal height. Their gravitational potential energies per mass cancel from the pressure balance.</p>",
   "D": "<p>A spatially varying steady pressure can accelerate a moving parcel. Without a pressure gradient here there would be no axial force to increase its speed.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>Split an oriented closed curve into short segments. On each segment the tangential velocity contributes its component times the segment length. Summing in the limit gives the line integral of velocity and has units <span class=\"fl-inline\">\\mathrm{m^2/s}</span>.</p>",
  "other": {
   "B": "<p>This integral gives the volume flow across an oriented surface. Circulation follows the tangential motion along its edge.</p>",
   "C": "<p>Speed is nonnegative and ignores the direction of the tangent. A uniform velocity has zero circulation around any closed path even though this integral is positive for nonzero speed.</p>",
   "D": "<p>Pressure times area has force units. The tangential component of velocity is absent from this expression.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Stokes' theorem converts circulation to the vorticity flux through a spanning surface. For zero vorticity that flux vanishes if the whole surface lies in the region where the field is smooth. In a simply connected region, a smooth loop can be contracted without crossing a hole.</p>",
  "other": {
   "B": "<p>A loop linking an excluded core need not bound a surface in the fluid. Vorticity outside that core cannot determine the circulation around it.</p>",
   "C": "<p>A finite velocity along a curve says nothing about whether the field extends smoothly across its interior. A vortex can have finite speed everywhere on the loop.</p>",
   "D": "<p>A surface across a loop can be curved. Stokes’ theorem works with an oriented smooth spanning surface even when a convenient planar disk is unavailable.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>On the circle of radius <span class=\"fl-inline\">r</span>, the velocity is tangent and constant in magnitude along the path. In the positive angular orientation the signed integral is <span class=\"fl-inline\">2\\pi r</span> times <span class=\"fl-inline\">v_\\theta</span>, giving <span class=\"fl-inline\">\\Gamma</span> at every positive radius.</p>",
  "other": {
   "A": "<p>The tangential speed varies inversely with radius, but the circumference contributes an equal power of radius in the numerator.</p>",
   "B": "<p>The velocity has zero curl off the core. A concentric circle surrounds the excluded axis, so a spanning disk would leave the smooth domain.</p>",
   "C": "<p>The factor <span class=\"fl-inline\">2\\pi r</span> multiplies the tangential velocity, which is <span class=\"fl-inline\">\\Gamma/(2\\pi r)</span>. Using <span class=\"fl-inline\">\\Gamma</span> itself as that velocity gives incorrect units.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>If each velocity is divergence-free and curl-free then a linear combination is as well. Equivalently the velocity potential obeys Laplace's equation. Boundary data must be combined consistently, and pressure must be recomputed from the final velocity.</p>",
  "other": {
   "A": "<p>The convective acceleration is quadratic in the velocity. Adding velocity solutions creates cross terms in the momentum equation.</p>",
   "C": "<p>Bernoulli’s kinetic term for the combined field includes a dot product of the two velocities. It generally changes the pressure.</p>",
   "D": "<p>In a smooth potential flow the vorticity vanishes at every point of the shared domain. Singular cores are excluded from that region.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>In symmetric, noncirculating potential flow the speed and hence pressure match at corresponding front and rear positions. Streamwise pressure forces cancel in pairs and there is no viscous shear. The resulting zero drag is d'Alembert's paradox.</p>",
  "other": {
   "A": "<p>The front stagnation point supplies only one pressure value. Drag requires integration over the entire surface with its changing normal.</p>",
   "C": "<p>A smooth potential solution recovers pressure downstream. Omitting the rear contribution introduces a pressure asymmetry absent from the model.</p>",
   "D": "<p>The inviscid calculation fixes normal velocity at the body but permits tangential slip. There is no viscous shear traction to integrate.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>Follow a closed loop made of the same particles. The time rate of change of circulation is the closed integral of the material acceleration. For a barotropic fluid, the pressure force per mass is a gradient, as is the conservative body force. Their closed integrals vanish.</p>",
  "other": {
   "B": "<p>A fixed contour can be crossed by a moving vortex. Kelvin’s contour travels with the same fluid particles throughout.</p>",
   "C": "<p>A pressure gradient can accelerate the fluid even while its integral per mass around the material loop vanishes.</p>",
   "D": "<p>Stretching can lengthen a material vortex segment and intensify the vorticity. Conservation of circulation does not fix the segment length.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>Divergence of a smooth curl is identically zero. A closed surface therefore has zero net vorticity flux. If the sides of a tube follow vortex lines, no flux crosses them, so the incoming and outgoing sections must carry equal flux.</p>",
  "other": {
   "A": "<p>Vorticity is a curl, but taking a second curl need not give zero. A shear velocity quadratic in the transverse coordinate gives a counterexample.</p>",
   "B": "<p>A constant pressure is unnecessary for the vorticity flux identity. In steady rigid rotation the pressure varies with radius.</p>",
   "C": "<p>Incompressibility makes the velocity divergence vanish. Vorticity flux is divergence-free even when the flow is compressible.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>Curl removes the pressure gradient divided by a constant density and the conservative body force. Expanding <span class=\"fl-inline\">\\nabla\\times(\\mathbf v\\times\\boldsymbol\\omega)</span> and using zero divergence of both fields leaves advection on the left and a velocity gradient along vorticity on the right.</p>",
  "other": {
   "A": "<p>A three-dimensional vortex segment can stretch or tilt when velocity varies along it. Material vorticity need not stay fixed.</p>",
   "B": "<p>This derivative transports the vorticity pattern with the velocity. It is already included in the material derivative on the left.</p>",
   "C": "<p>The pressure force per mass is a gradient at constant density. Taking its curl removes it from the vorticity equation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>In a two-dimensional flow <span class=\"fl-inline\">\\mathbf v=(u,v,0)</span> independent of <span class=\"fl-inline\">z</span>, vorticity can have only a <span class=\"fl-inline\">z</span> component. Thus <span class=\"fl-inline\">(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v=\\omega_z\\partial_z\\mathbf v=0</span>. There is no velocity difference along a vortex segment normal to the plane.</p>",
  "other": {
   "B": "<p>A rotating disk of fluid has nonzero normal vorticity even in a purely planar flow. The derivative along that direction is what vanishes.</p>",
   "C": "<p>A constant positive density is compatible with planar flow. The stretching term vanishes because of the velocity geometry.</p>",
   "D": "<p>A contour in the plane still has a well-defined velocity line integral. Its circulation can measure a nonzero flux of normal vorticity.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 15,
  "why": "<p>A no-slip wall supports large velocity gradients that diffuse through a viscous fluid. Separately, nonparallel density and pressure gradients give a nonzero curl of the pressure force per mass. Either mechanism can contribute vorticity even from an initially irrotational bulk.</p>",
  "other": {
   "A": "<p>A smooth potential gradient has identically zero curl. At constant density the pressure term is also curl-free.</p>",
   "B": "<p>A spatially uniform added velocity has zero gradient. It changes the drift of an existing pattern without supplying local rotation.</p>",
   "D": "<p>A scalar value fixed throughout space has zero gradient. It provides no rotational forcing or viscous transport.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>The force per area is <span class=\"fl-inline\">-p\\mathbf n</span> for an outward unit normal <span class=\"fl-inline\">\\mathbf n</span>. Rotating the plane changes the direction of this vector, but its magnitude remains the scalar pressure at the point.</p>",
  "other": {
   "A": "<p>A cosine enters when projecting the force onto a fixed axis. Rotating the normal does not change the full pressure force per unit area.</p>",
   "C": "<p>A vertical wall experiences horizontal pressure forces. The absence of a vertical component leaves the magnitude unchanged.</p>",
   "D": "<p>A pressure gradient distinguishes nearby positions. Rotating the test plane at the specified point leaves its local pressure unchanged.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 16,
  "why": "<p>The higher pressure on the right end pushes left more strongly than the lower pressure on the left pushes right. Equivalently, <span class=\"fl-inline\">\\partial_xp&gt;0</span> makes the force density component <span class=\"fl-inline\">-\\partial_xp</span> negative.</p>",
  "other": {
   "A": "<p>The pressure gradient points toward positive <span class=\"fl-inline\">x</span>. The pressure force is its negative because pressure pushes inward on each face.</p>",
   "B": "<p>Opposite transverse faces feel equal pressures. Their contributions cancel, leaving only an axial component.</p>",
   "C": "<p>A constant pressure would cancel on a closed element. Here the forces on its two end faces have different magnitudes.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 16,
  "why": "<p>Integrate <span class=\"fl-inline\">dp=-\\rho g\\,dz</span> between the two heights. The difference is <span class=\"fl-inline\">-\\rho gh</span>. Moving down by the same distance would reverse the sign.</p>",
  "other": {
   "A": "<p>This increase corresponds to moving down into a deeper column. Moving upward leaves less fluid weight per area overhead.</p>",
   "B": "<p>Static balance requires a pressure gradient in gravity. Without that gradient the material would accelerate downward.</p>",
   "D": "<p>The product <span class=\"fl-inline\">gh</span> is an energy per mass. Multiplication by density converts it to pressure units.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The curl of the pressure acceleration <span class=\"fl-inline\">-\\nabla p/\\rho</span> contains <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla p/\\rho^2</span>. It is nonzero in this case, while gravity has zero curl. The fluid can begin to rotate and rearrange. This is baroclinic generation of vorticity.</p>",
  "other": {
   "A": "<p>A spatially uniform acceleration has zero curl. The pressure acceleration in this setup has a nonzero curl.</p>",
   "B": "<p>Hydrostatic balance under gravity requires <span class=\"fl-inline\">\\nabla p=\\rho\\mathbf g</span>. The curl condition would then force alignment or antialignment of the two gradients wherever both are nonzero.</p>",
   "C": "<p>Although the pressure gradient is curl-free, its coefficient <span class=\"fl-inline\">1/\\rho</span> varies. Differentiating that factor gives the rotational term.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>The time derivative and spatial gradient of density vanish. The remaining equation is <span class=\"fl-inline\">\\rho\\nabla\\cdot\\mathbf v=0</span>. Divide by the nonzero density to get a divergence-free velocity.</p>",
  "other": {
   "A": "<p>Rigid rotation of a constant-density fluid preserves parcel volumes while giving nonzero curl.</p>",
   "C": "<p>A spatially uniform flow can speed up with time at unchanged density. Spatial divergence can vanish while the time derivative is nonzero.</p>",
   "D": "<p>A steady current of equal inflow and outflow through a fixed volume preserves its mass at nonzero speed.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 18,
  "why": "<p>A particle can move through a sequence of locations with different velocities. For instance, in steady circular motion the direction turns continuously. The local time derivative is zero but the convective term supplies the inward acceleration.</p>",
  "other": {
   "A": "<p>The time derivative at a fixed location vanishes. A moving particle also samples the spatial variation of the velocity.</p>",
   "B": "<p>A constant-density flow around a bend has normal acceleration. No density change is required for a change of direction.</p>",
   "D": "<p>Different fixed probes can register different velocities that each stay constant in time. Spatial uniformity is a stronger restriction.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>An inviscid model omits shear forces due to viscosity. Pressure, inertial acceleration and gravity remain possible. For a real incompressible Newtonian fluid of constant viscosity the extra force per volume would be <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span>.</p>",
  "other": {
   "B": "<p>Pressure forces survive the inviscid limit. They can accelerate fluid through a nozzle.</p>",
   "C": "<p>Convective acceleration follows from tracking a moving particle. It persists even when neighboring layers experience no viscous shear.</p>",
   "D": "<p>Gravity is an external body force per mass. Its effect on a falling jet persists as viscosity is reduced.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 19,
  "why": "<p>For a filled stream tube the flux <span class=\"fl-inline\">A\\bar v</span> is constant, with <span class=\"fl-inline\">\\bar v</span> the mean normal speed. When the area halves the mean speed doubles. Neighboring streamlines converge while parcels lengthen along the flow.</p>",
  "other": {
   "B": "<p>A parcel’s volume can stay fixed while its length and speed change. Convergence of its sides accompanies stretching along the nozzle.</p>",
   "C": "<p>With impermeable walls the inlet and outlet volume fluxes already agree when speed rises in inverse proportion to area.</p>",
   "D": "<p>Constant density is consistent with increased speed. The fixed product of area and mean normal speed is sufficient here.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>For rotation about <span class=\"fl-inline\">z</span> with rate <span class=\"fl-inline\">\\Omega</span>, the components are <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. The curl has <span class=\"fl-inline\">z</span> component <span class=\"fl-inline\">\\Omega-(-\\Omega)=2\\Omega</span>. The marker therefore spins at half the vorticity.</p>",
  "other": {
   "A": "<p>The two perpendicular velocity gradients each contribute one copy of the angular speed to the curl. Identifying the curl itself with the spin counts both.</p>",
   "C": "<p>The curl is already twice the rotation vector. Doubling the curl would give four times the marker’s angular velocity.</p>",
   "D": "<p>Rigid rotation preserves every distance while changing the direction of a material line. Two marks on the fluid can rotate together at fixed separation.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 20,
  "why": "<p>Zero vorticity eliminates the cross product. A spatial change in speed still gives the gradient of kinetic energy per mass, <span class=\"fl-inline\">\\nabla(v^2/2)</span>. Irrotational flow can accelerate through a constriction.</p>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">v_x=ax</span> the convective acceleration is <span class=\"fl-inline\">a^2x</span> in the axial direction. Reversing the gradient would predict the opposite sign.</p>",
   "B": "<p>The derivative of a square produces a factor of two. The dot product of velocity with a component derivative needs only one copy.</p>",
   "D": "<p>A vanishing curl removes the rotational term but leaves the gradient of kinetic energy. In a potential flow this gradient can be large.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 21,
  "why": "<p>A streamline is tangent everywhere to the instantaneous velocity field. A particle moving with that field has just this tangent. Since the field stays fixed, the particle follows the streamline passing through its initial position.</p>",
  "other": {
   "B": "<p>Both curves have the local velocity as their tangent. A perpendicular crossing would require a different velocity for the particle.</p>",
   "C": "<p>A parcel can change speed along a curved or converging streamline. Only the direction at each point fixes the path geometry.</p>",
   "D": "<p>Streamlines are constructed from the velocity field at a given instant. In a steady field their shapes and locations are fixed.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 22,
  "why": "<p>Euler's equation gives <span class=\"fl-inline\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega</span>. If <span class=\"fl-inline\">\\boldsymbol\\omega=0</span>, all components of this gradient vanish. Irrotationality is sufficient, although special vortical flows can also have uniform <span class=\"fl-inline\">B</span>.</p>",
  "other": {
   "A": "<p>A cross section constrains flux within one tube. It gives no relation between the Bernoulli values on separate tubes.</p>",
   "B": "<p>Steady rotation gives closed circular streamlines with different pressure and speed at different radii.</p>",
   "C": "<p>A parallel shear flow <span class=\"fl-inline\">v_x=ay</span> at constant height can have uniform pressure yet different kinetic energies on different streamlines.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 22,
  "why": "<p>The potential term cancels in the difference. Bernoulli's equation gives <span class=\"fl-inline\">p_2-p_1=\\rho(v_1^2-v_2^2)/2</span>. The right side is negative for a speed increase, so the downstream pressure is smaller.</p>",
  "other": {
   "A": "<p>Increasing the static pressure as well as the kinetic energy would increase the total mechanical energy per mass at the same height.</p>",
   "B": "<p>Equal elevations remove the gravitational difference. The pressure difference must still balance the change of kinetic energy.</p>",
   "C": "<p>The change is fixed by the two speeds, but the starting pressure has not been supplied. A finite drop need not exhaust it.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The stream converges near the edge so the narrowest jet can have area below the geometric hole area. Viscous dissipation can also reduce speed. Both effects enter a discharge coefficient <span class=\"fl-inline\">C_d</span> in <span class=\"fl-inline\">Q=C_d A\\sqrt{2gh}</span>.</p>",
  "other": {
   "A": "<p>A free jet in air has pressure near the surrounding atmospheric value. An absolute vacuum is unnecessary for a contraction.</p>",
   "B": "<p>For an approximately incompressible liquid the density stays essentially unchanged. The jet area and speed can differ from the ideal estimate.</p>",
   "D": "<p>Continuity requires the same nonzero flow through successive sections of the jet during steady discharge. It permits an area smaller than the opening.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 23,
  "why": "<p>The kinetic and gravitational terms are equal at the two stations. A positive loss per mass <span class=\"fl-inline\">h_{\\rm loss}</span> therefore gives <span class=\"fl-inline\">p_{\\rm out}=p_{\\rm in}-\\rho h_{\\rm loss}</span>. Both static and stagnation pressures are lower downstream.</p>",
  "other": {
   "A": "<p>Equal speeds cancel the kinetic-energy difference. A positive loss term remains to be supplied by a pressure decrease.</p>",
   "C": "<p>Conservation of mass constrains flow rates. It does not prevent the conversion of organized mechanical energy into heat.</p>",
   "D": "<p>Widening can recover some pressure relative to the throat. With dissipation and no pump the recovery falls short of the inlet value.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>Each oriented line element changes sign, while the velocity sampled at each point is the same. The integrand therefore changes sign with the reversed traversal, giving <span class=\"fl-inline\">-\\Gamma</span>.</p>",
  "other": {
   "A": "<p>The contour length and speed field are unchanged. Each contribution has the same magnitude as before.</p>",
   "B": "<p>The directed line element reverses even though the velocity does not. Their dot product therefore changes sign.</p>",
   "C": "<p>The two opposite traversals would cancel if added together. Traversing the loop just once in reverse gives the negative of the original integral.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 25,
  "why": "<p>A spanning disk would cross the excluded core, so one cannot set the integral of vorticity over that disk to zero using exterior data. For example, speed proportional to <span class=\"fl-inline\">1/r</span> around the core gives a finite radius-independent circulation.</p>",
  "other": {
   "A": "<p>Stokes’ theorem requires knowledge of the curl over a spanning surface. Values on the boundary alone cannot justify a zero surface integral.</p>",
   "C": "<p>An azimuthal velocity proportional to <span class=\"fl-inline\">1/r</span> can have both zero divergence and zero curl in the exterior while retaining circulation.</p>",
   "D": "<p>A closed integral vanishes for the gradient of a single-valued potential. A winding path in the punctured region need not admit that description.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 25,
  "why": "<p>The axial curl is <span class=\"fl-inline\">(1/r)\\,d(rv_\\theta)/dr</span>. Here <span class=\"fl-inline\">rv_\\theta=\\Gamma/(2\\pi)</span> is constant, so its derivative is zero. The other curl components vanish by symmetry. This calculation excludes the singular axis.</p>",
  "other": {
   "A": "<p>This divides the circulation by the area of an entire disk enclosing the singular core. It cannot be interpreted as local vorticity at a point outside that core.</p>",
   "B": "<p>This is the tangential velocity itself. Vorticity has inverse-time units and a different direction for a purely azimuthal field.</p>",
   "C": "<p>Differentiating <span class=\"fl-inline\">v_\\theta</span> alone misses the cylindrical contribution <span class=\"fl-inline\">v_\\theta/r</span>. Here it exactly cancels the radial derivative.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>Expanding the convective acceleration for <span class=\"fl-inline\">\\mathbf v_1+\\mathbf v_2</span> gives two extra terms such as <span class=\"fl-inline\">(\\mathbf v_1\\cdot\\nabla)\\mathbf v_2</span>. The original equations impose no general cancellation of those terms. The sum of the two pressures supplies no new force to balance them.</p>",
  "other": {
   "B": "<p>Removing viscosity still leaves the product of velocity and its gradient. A quadratic inertial term generally changes under addition of solutions.</p>",
   "C": "<p>A common density allows the same coefficient for both pressure forces, but leaves the mixed velocity derivatives in place.</p>",
   "D": "<p>Linearity of the divergence and curl preserves some kinematic constraints. It does not guarantee the full momentum equation for the proposed sum.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 26,
  "why": "<p>Even small viscosity matters near a solid surface. There can be a direct shear force, and the boundary layer can separate. A wake with incomplete pressure recovery then produces additional pressure drag. A lossless symmetric velocity field misses these effects.</p>",
  "other": {
   "A": "<p>A wake with a momentum deficit carries the record of the force exchanged with the body. Conservation of momentum can be used to infer that force.</p>",
   "B": "<p>Constant pressure on a closed surface integrates to zero resultant because the oriented surface normals sum to zero.</p>",
   "C": "<p>Potential flow includes a front stagnation pressure. Its prediction of zero drag relies on an equal balancing force farther back.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>Viscous force per mass need not be a potential gradient. Shear near a boundary can generate vorticity and diffuse it into the bulk. Circulation may change, even though some special loops still have a constant value.</p>",
  "other": {
   "B": "<p>Constant density can eliminate a pressure source of vorticity while leaving a viscous contribution to the material circulation balance.</p>",
   "C": "<p>Even with zero fluid speed at the wall, the velocity gradient just outside can produce tangential stress.</p>",
   "D": "<p>Diffusion changes the vorticity over a finite time scale. Failure of an ideal conservation law does not impose zero circulation.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>A tube can turn back on itself or pass through the boundary of the region, including toward infinity in an unbounded flow. The key restriction concerns the flux. A single integral curve can approach a zero of the field without making a source or sink.</p>",
  "other": {
   "A": "<p>A finite outgoing flux from an interior endpoint would violate the zero divergence of a smooth curl.</p>",
   "B": "<p>Bending can change the orientation of the cross-sectional normal together with the tube. No vortex flux leaks through a side made of vortex lines.</p>",
   "D": "<p>Crossing an imagined plane supplies no new flux. Multiple intersections must be counted with their own orientations.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 28,
  "why": "<p>Compare velocities at the ends of a short segment aligned with vorticity. Their difference can pull the ends apart or turn the segment. The parallel component changes vorticity magnitude and the perpendicular component changes its direction.</p>",
  "other": {
   "B": "<p>Transport past the observer is represented by <span class=\"fl-inline\">(\\mathbf v\\cdot\\nabla)\\boldsymbol\\omega</span>. The two vector fields have exchanged roles in the given expression.</p>",
   "C": "<p>Viscous diffusion would involve viscosity and second derivatives of vorticity. The given term uses a first derivative of velocity.</p>",
   "D": "<p>A conservative body force has zero curl. This term depends on vorticity already present and vanishes when that vorticity is zero.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 29,
  "why": "<p>With stretching absent, the material equation is <span class=\"fl-inline\">D\\omega_z/Dt=0</span>. A moving parcel carries its original vorticity. At a fixed station the measured value can vary as parcels with different vorticities pass.</p>",
  "other": {
   "A": "<p>A two-dimensional velocity field can have finite vorticity perpendicular to its plane. Independence of the normal coordinate eliminates stretching.</p>",
   "B": "<p>The material derivative can vanish with a nonzero local time derivative if the advective term cancels it.</p>",
   "C": "<p>Transport requires only the motion of the fluid. The value on each moving parcel can stay fixed throughout.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 29,
  "why": "<p>The theorem concerns the circulation of a material loop subject to particular force laws. Startup near a solid surface develops a viscous layer whose vorticity can be shed into the wake. Also, observing a fixed loop is different from following the same particles.</p>",
  "other": {
   "A": "<p>A contour encircling a vortex can have a nonzero integral of the tangential velocity. The issue is how that circulation developed.</p>",
   "C": "<p>Smooth unsteady ideal motion is covered by the theorem when its force and material-loop conditions hold.</p>",
   "D": "<p>Fluid particles can pass through a stationary contour. Following the same particles will generally move and deform the loop.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> For a slice of area <span class=\"fl-inline\">A</span> and thickness <span class=\"fl-inline\">dz</span>, the upward pressure force is <span class=\"fl-inline\">[p(z)-p(z+dz)]A</span>. Its weight is <span class=\"fl-inline\">\\rho gA\\,dz</span>. Setting these equal and taking the thin-slice limit gives <span class=\"fl-inline\">dp/dz=-\\rho g</span>.</p><p><b>(b)</b> The point at depth <span class=\"fl-inline\">h</span> has <span class=\"fl-inline\">z=-h</span>. Hence</p><span class=\"fl-display\">p(-h)-p_0=\\int_0^{-h}(-\\rho g)\\,dz=\\rho gh.</span><p><b>(c)</b> Absolute pressure there is <span class=\"fl-inline\">p_0+\\rho gh</span> if <span class=\"fl-inline\">p_0</span> is absolute. A gauge referenced to the surface reads only <span class=\"fl-inline\">\\rho gh</span>. The differential equation fixes pressure differences. The value at the surface fixes the additive constant.</p><p><b>(d)</b> When density varies, separate the variables as <span class=\"fl-inline\">dp/\\rho(p)=-g\\,dz</span>. The depth now determines pressure implicitly through</p><span class=\"fl-display\">\\int_{p_0}^{p(-h)}\\frac{dp'}{\\rho(p')}=gh.</span><p>For constant density the integral is the pressure difference divided by <span class=\"fl-inline\">\\rho</span>, recovering the first result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Pressure and weight must cancel on each volume element. Therefore <span class=\"fl-inline\">\\nabla p=\\rho\\mathbf g</span>. In Cartesian components both horizontal pressure derivatives vanish and <span class=\"fl-inline\">\\partial_zp=-\\rho g</span>.</p><p><b>(b)</b> A gradient has zero curl. Since <span class=\"fl-inline\">\\mathbf g</span> is constant, taking the curl gives <span class=\"fl-inline\">\\nabla\\rho\\times\\mathbf g=0</span>. Thus density may vary with height, but a smooth horizontal variation in the connected column is incompatible with static equilibrium.</p><p><b>(c)</b> The pressure force per mass is <span class=\"fl-inline\">-\\nabla p/\\rho</span>. Its curl is <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla p/\\rho^2</span>. Misalignment supplies a rotational acceleration that gravity cannot cancel. Fluid may rearrange until the fields admit balance. Even an admissible profile needs a separate stability test.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">p=c^2\\rho</span> with constant <span class=\"fl-inline\">c&gt;0</span>. Then <span class=\"fl-inline\">dp/dz=-gp/c^2</span>. With <span class=\"fl-inline\">p(0)=p_0</span>, separation gives <span class=\"fl-inline\">p(z)=p_0 e^{-gz/c^2}</span> and <span class=\"fl-inline\">\\rho(z)=p(z)/c^2</span>. Both gradients are vertical and the pressure stays positive.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> The frame exerts a fictitious force per mass <span class=\"fl-inline\">-a\\hat{\\mathbf x}</span>. With gravity the effective field is <span class=\"fl-inline\">\\mathbf g_{\\rm eff}=-a\\hat{\\mathbf x}-g\\hat{\\mathbf z}</span>. It points down and toward the rear.</p><p><b>(b)</b> Static balance gives <span class=\"fl-inline\">\\nabla p=\\rho\\mathbf g_{\\rm eff}</span>. Therefore <span class=\"fl-inline\">dp=-\\rho(a\\,dx+g\\,dz)</span>. On the surface atmospheric pressure is uniform, so this differential vanishes along a tangent.</p><p><b>(c)</b> Setting <span class=\"fl-inline\">dp=0</span> yields <span class=\"fl-inline\">dz/dx=-a/g</span>. The liquid rises at the rear. A surface normal is parallel to effective gravity, with the outward normal pointing opposite to it.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">g</span> in the slope by <span class=\"fl-inline\">g+a_z</span> when this is nonzero. If <span class=\"fl-inline\">a_z=-g</span> but <span class=\"fl-inline\">a\\ne0</span>, the effective field is horizontal and the constant-pressure surfaces are vertical. The entire apparent weight vanishes only if both <span class=\"fl-inline\">a=0</span> and <span class=\"fl-inline\">a_z=-g</span>. Then gravity supplies no relative leveling force.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> At a given time the mass is <span class=\"fl-inline\">\\int_V\\rho\\,dV</span>. The outward velocity component is <span class=\"fl-inline\">\\mathbf v\\cdot\\mathbf n</span>. Multiplying by density and area gives the signed outward mass rate through each element of the surface.</p><p><b>(b)</b> A positive net outward rate reduces stored mass. For the fixed volume,</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\rho\\,dV=-\\oint_{\\partial V}\\rho\\mathbf v\\cdot\\mathbf n\\,dA.</span><p>The time derivative acts inside the volume integral and the surface flux becomes the integral of <span class=\"fl-inline\">\\nabla\\cdot(\\rho\\mathbf v)</span>.</p><p><b>(c)</b> Since the balance holds for every small fixed volume, the integrand vanishes wherever the fields are smooth. The product rule gives two equivalent forms.</p><span class=\"fl-display\">\\begin{aligned}\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)&amp;=0,\\\\D\\rho/Dt+\\rho\\nabla\\cdot\\mathbf v&amp;=0.\\end{aligned}</span><p><b>(d)</b> Each incompressible parcel keeps its density, so <span class=\"fl-inline\">D\\rho/Dt=0</span>. At positive density this gives <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>. A material element can change shape while retaining its volume.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The parcel moves with the local velocity, so <span class=\"fl-inline\">\\dot{\\mathbf x}(t)=\\mathbf v(\\mathbf x(t),t)</span>. Its initial position selects the path to follow.</p><p><b>(b)</b> For component <span class=\"fl-inline\">i</span>, differentiate both the explicit time dependence and each position argument. Substitution of <span class=\"fl-inline\">\\dot x_j=v_j</span> yields</p><span class=\"fl-display\">\\frac{Dv_i}{Dt}=\\partial_t v_i+\\sum_j v_j\\partial_j v_i.</span><p>The second term is the convective acceleration.</p><p><b>(c)</b> On the straight centerline only the axial velocity is nonzero. Although <span class=\"fl-inline\">\\partial_t u=0</span>, the gradient is <span class=\"fl-inline\">du/dx=U/L</span>. At <span class=\"fl-inline\">x=0</span> the product <span class=\"fl-inline\">u\\,du/dx</span> is <span class=\"fl-inline\">U^2/L</span> along the axis. Its units are acceleration.</p><p><b>(d)</b> A scalar follows the same chain rule. At the specified point <span class=\"fl-inline\">DT/Dt=\\partial_tT+u\\partial_xT=c+Ub</span>. A fixed thermometer there reads a rate <span class=\"fl-inline\">c</span>, while the moving parcel also samples the spatial gradient.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> Pressure traction on an outward-facing element is <span class=\"fl-inline\">-p\\mathbf n</span>. Integrating it and applying the divergence theorem component by component gives <span class=\"fl-inline\">-\\int_V\\nabla p\\,dV</span>. Thus the local pressure force per volume is <span class=\"fl-inline\">-\\nabla p</span>.</p><p><b>(b)</b> A small volume <span class=\"fl-inline\">dV</span> has mass <span class=\"fl-inline\">\\rho\\,dV</span> and experiences body force <span class=\"fl-inline\">-\\rho\\nabla\\phi\\,dV</span>. Add pressure force and divide Newton's equation by the volume.</p><span class=\"fl-display\">\\rho\\frac{D\\mathbf v}{Dt}=-\\nabla p-\\rho\\nabla\\phi.</span><p>The derivative follows the moving fluid.</p><p><b>(c)</b> For constant density, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span> must remain true as the fluid accelerates. Taking the divergence of the velocity equation therefore constrains the pressure field, together with its boundary conditions. Pressure gradients supply the forces needed for that motion.</p><p><b>(d)</b> A general viscous force density adds <span class=\"fl-inline\">+\\mathbf f_{\\rm visc}</span> to the right side. In the stated Newtonian case it is <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span> for dynamic viscosity <span class=\"fl-inline\">\\eta</span>. This relaxes the inviscid assumption and permits momentum transfer through shear.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> In a steady filled tube the same mass per time crosses both sections. Cancel the common density in <span class=\"fl-inline\">\\rho A_1v_1=\\rho A_2v_2</span> to get <span class=\"fl-inline\">v_2=2v_1=4.0\\,\\mathrm{m/s}</span>.</p><p><b>(b)</b> Along the horizontal streamline, <span class=\"fl-inline\">v\\,dv/ds=-(1/\\rho)\\,dp/ds</span>. Multiply by <span class=\"fl-inline\">ds</span> and integrate to obtain</p><span class=\"fl-display\">p_1-p_2=\\tfrac12\\rho(v_2^2-v_1^2).</span><p>The decreasing pressure drives the acceleration.</p><p><b>(c)</b> The speed squares are <span class=\"fl-inline\">16</span> and <span class=\"fl-inline\">4</span> in <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span>. Thus the ideal drop is <span class=\"fl-inline\">1000(16-4)/2=6000\\,\\mathrm{Pa}</span>, or <span class=\"fl-inline\">6.0\\,\\mathrm{kPa}</span>.</p><p><b>(d)</b> At the final section the speed returns to <span class=\"fl-inline\">2.0\\,\\mathrm{m/s}</span>. The kinetic and gravitational terms cancel between inlet and outlet. The net pressure difference is density times loss per mass, <span class=\"fl-inline\">1000(1.5)=1500\\,\\mathrm{Pa}</span>. Recovery is incomplete.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> Divide the momentum equation by density. At steady state the left side is <span class=\"fl-inline\">(\\mathbf v\\cdot\\nabla)\\mathbf v</span>, and the right side is <span class=\"fl-inline\">-\\nabla(p/\\rho+\\phi)</span>. Write <span class=\"fl-inline\">\\boldsymbol\\omega=\\nabla\\times\\mathbf v</span>. The kinematic identity is</p><span class=\"fl-display\">(\\mathbf v\\cdot\\nabla)\\mathbf v=\\nabla(v^2/2)+\\boldsymbol\\omega\\times\\mathbf v.</span><p><b>(b)</b> Move the gradients to one side. Defining <span class=\"fl-inline\">B=p/\\rho+v^2/2+\\phi</span> gives <span class=\"fl-inline\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega</span>. The order of the cross product comes from moving the vorticity term across the equation.</p><p><b>(c)</b> Dot with <span class=\"fl-inline\">\\mathbf v</span>. The cross product is perpendicular to <span class=\"fl-inline\">\\mathbf v</span>, so <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla B=0</span>. The flow is tangent to the streamline. Its derivative of <span class=\"fl-inline\">B</span> is zero and the constant may in general depend on the streamline.</p><p><b>(d)</b> If <span class=\"fl-inline\">\\boldsymbol\\omega=0</span> the full gradient of <span class=\"fl-inline\">B</span> vanishes. Integrating along any path in the connected flow region gives zero difference in <span class=\"fl-inline\">B</span>. Now the constant is common to all its streamlines.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> During <span class=\"fl-inline\">dt</span> a volume <span class=\"fl-inline\">dV=A_1v_1dt=A_2v_2dt</span> enters and leaves. The inlet pressure does work <span class=\"fl-inline\">p_1dV</span> on the fluid and the outlet pressure does work <span class=\"fl-inline\">-p_2dV</span>. No fluid crosses the fixed side streamlines and their pressure does no work.</p><p><b>(b)</b> The mass moved through each section is <span class=\"fl-inline\">\\rho\\,dV</span>. The net work per mass is <span class=\"fl-inline\">(p_1-p_2)/\\rho</span>. It equals the increase in <span class=\"fl-inline\">v^2/2+\\phi</span>, with <span class=\"fl-inline\">\\phi=gz</span> for uniform gravity.</p><p><b>(c)</b> Collecting the inlet and outlet terms gives a common value at the two sections,</p><span class=\"fl-display\">B=\\frac p\\rho+\\frac{v^2}2+\\phi.</span><p>Pressure appears because neighboring fluid pushes mass into and out of the control volume. The units of every term are joules per kilogram.</p><p><b>(d)</b> If <span class=\"fl-inline\">\\rho=\\rho(p)</span>, equal mass flux need no longer mean equal volume flux. The streamwise pressure contribution is <span class=\"fl-inline\">dp/\\rho(p)</span>, which integrates to <span class=\"fl-inline\">H(p)=\\int_{p_*}^{p}dp'/\\rho(p')</span>. Replace <span class=\"fl-inline\">p/\\rho</span> by <span class=\"fl-inline\">H(p)</span>, up to an additive reference constant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> At both endpoints the pressure is atmospheric. The reservoir area is much larger than the opening, so its surface speed is negligible. The drop in potential energy per mass <span class=\"fl-inline\">gh</span> supplies the kinetic energy <span class=\"fl-inline\">v^2/2</span>.</p><p><b>(b)</b> The ideal speed is <span class=\"fl-inline\">\\sqrt{2gh}=\\sqrt{24.5}\\,\\mathrm{m/s}\\simeq4.95\\,\\mathrm{m/s}</span>. The opening area is <span class=\"fl-inline\">2.0\\times10^{-4}\\,\\mathrm{m^2}</span>. Multiplying gives <span class=\"fl-inline\">Q_{\\rm ideal}=9.90\\times10^{-4}\\,\\mathrm{m^3/s}</span>, or <span class=\"fl-inline\">0.990\\,\\mathrm{L/s}</span>.</p><p><b>(c)</b> The jet contracts after leaving a sharp edge. Its cross section at the narrowest point can be smaller than the hole. Mechanical losses can also lower the mean speed there. The volume rate depends on both actual area and actual speed.</p><p><b>(d)</b> By definition <span class=\"fl-inline\">Q=C_d A\\sqrt{2gh}</span>. With <span class=\"fl-inline\">C_d=0.62</span>, the result is <span class=\"fl-inline\">0.62(0.990)\\simeq0.614\\,\\mathrm{L/s}</span>. The coefficient scales the rate and by itself does not tell us the speed reduction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Follow the streamline from undisturbed fluid of speed <span class=\"fl-inline\">v</span> and static pressure <span class=\"fl-inline\">p</span> to the stagnation point with speed zero and pressure <span class=\"fl-inline\">p_0</span>. The static port estimates <span class=\"fl-inline\">p</span>. Neglect viscous losses and assume constant density.</p><p><b>(b)</b> At equal elevation the potential terms cancel. Equating <span class=\"fl-inline\">p/\\rho+v^2/2</span> to <span class=\"fl-inline\">p_0/\\rho</span> gives</p><span class=\"fl-display\">p_0-p=\\tfrac12\\rho v^2.</span><p><b>(c)</b> The positive speed is <span class=\"fl-inline\">\\sqrt{2(240)/1.20}=20\\,\\mathrm{m/s}</span>. Pressure divided by density has dimensions <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span>. The pressure measurement alone does not determine the direction of motion.</p><p><b>(d)</b> At higher speed the gas compresses substantially as it stops. The pressure term must account for changing density through <span class=\"fl-inline\">\\int dp/\\rho</span>. An isentropic gas relation can be used for smooth adiabatic deceleration. Any shock in front of a supersonic probe additionally changes the stagnation pressure.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> The axial component of curl is <span class=\"fl-inline\">\\omega_z=(1/r)\\,d(rv_\\theta)/dr</span>. Here <span class=\"fl-inline\">rv_\\theta=C</span> is constant, so <span class=\"fl-inline\">\\omega_z=0</span> outside the core. The other components vanish since the flow has no axial velocity or axial variation.</p><p><b>(b)</b> On a circle of radius <span class=\"fl-inline\">R&gt;a</span>, use <span class=\"fl-inline\">d\\boldsymbol\\ell=R\\,d\\theta\\,\\hat{\\boldsymbol\\theta}</span>. Then</p><span class=\"fl-display\">\\Gamma=\\int_0^{2\\pi}\\frac C R R\\,d\\theta=2\\pi C.</span><p>The longer circumference at larger <span class=\"fl-inline\">R</span> exactly offsets the smaller speed.</p><p><b>(c)</b> Stokes' theorem equates circulation to vorticity flux only across a surface where the field is defined and smooth. A disk spanning this circle crosses the hole in the flow domain. Applying the theorem to an annulus instead shows that the two circular integrals are equal when taken in the same direction.</p><p><b>(d)</b> For example, choose a small circle of radius <span class=\"fl-inline\">a/2</span> centered a distance <span class=\"fl-inline\">2a</span> from the axis. Its entire disk is in the smooth curl-free region. The vorticity flux through it and hence its circulation are both zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\mathbf v=\\nabla\\Phi</span>. Incompressibility then gives <span class=\"fl-inline\">\\nabla^2\\Phi=0</span> for <span class=\"fl-inline\">r&gt;a</span>. The wall is impermeable, so <span class=\"fl-inline\">\\partial_r\\Phi=0</span> at <span class=\"fl-inline\">r=a</span>. Far away <span class=\"fl-inline\">\\Phi</span> must approach <span class=\"fl-inline\">Ur\\cos\\theta</span> up to a constant.</p><p><b>(b)</b> Both <span class=\"fl-inline\">r\\cos\\theta</span> and <span class=\"fl-inline\">\\cos\\theta/r</span> are harmonic outside the axis. Put <span class=\"fl-inline\">\\Phi=(Ur+B/r)\\cos\\theta</span>. Its radial derivative vanishes at the wall for <span class=\"fl-inline\">B=Ua^2</span>. The surface tangential velocity follows from the angular derivative.</p><span class=\"fl-display\">v_\\theta(a)=\\frac1a\\partial_\\theta\\Phi=-2U\\sin\\theta.</span><p><b>(c)</b> Compare the surface with infinity using Bernoulli at equal height. The surface pressure is</p><span class=\"fl-display\">p=p_\\infty+\\tfrac12\\rho U^2(1-4\\sin^2\\theta).</span><p>The drag per span is <span class=\"fl-inline\">-a\\int_0^{2\\pi}p\\cos\\theta\\,d\\theta</span>. At angles <span class=\"fl-inline\">\\theta</span> and <span class=\"fl-inline\">\\pi-\\theta</span> the pressure is equal but the horizontal normal reverses. Contributions cancel and the drag is zero.</p><p><b>(d)</b> In a real flow the no-slip condition generates a layer of strong shear. When that layer separates, the wake leaves a lower rear pressure. The cancellation then fails and the body also feels viscous shear. The zero-drag result depends on the ideal flow field.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> The noncirculating solution gives <span class=\"fl-inline\">-2U\\sin\\theta</span> at the surface. The vortex contributes <span class=\"fl-inline\">q=\\Gamma/(2\\pi a)</span> in the positive angular direction. Neither contributes normal velocity there. Adding gives <span class=\"fl-inline\">v_\\theta=q-2U\\sin\\theta</span>.</p><p><b>(b)</b> At the top the velocity is <span class=\"fl-inline\">q-2U</span> and at the bottom it is <span class=\"fl-inline\">q+2U</span>. The speed squared is larger at the bottom by <span class=\"fl-inline\">8Uq</span> when <span class=\"fl-inline\">q&gt;0</span>. Bernoulli therefore gives a lower pressure on the bottom, so the net force is downward.</p><p><b>(c)</b> The upward force is <span class=\"fl-inline\">L'=-a\\int_0^{2\\pi}p\\sin\\theta\\,d\\theta</span>. Use <span class=\"fl-inline\">p=p_\\infty+\\rho(U^2-v_\\theta^2)/2</span>. Only the cross term of the speed squared survives since the integrals of <span class=\"fl-inline\">\\sin\\theta</span> and <span class=\"fl-inline\">\\sin^3\\theta</span> vanish.</p><span class=\"fl-display\">\\begin{aligned}L'&amp;=-2\\rho aUq\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta\\\\&amp;=-2\\pi\\rho aUq=-\\rho U\\Gamma.\\end{aligned}</span><p><b>(d)</b> At the wall the speed vanishes where <span class=\"fl-inline\">\\sin\\theta=\\Gamma/(4\\pi aU)</span>. Under the stated bound there are two such points. Reversing <span class=\"fl-inline\">\\Gamma</span> reflects both across the horizontal axis and reverses the lift. Its magnitude stays <span class=\"fl-inline\">\\rho U|\\Gamma|</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> The liquid moves at <span class=\"fl-inline\">v_\\theta=\\Omega r</span> with inward acceleration <span class=\"fl-inline\">-\\Omega^2 r\\,\\hat{\\mathbf r}</span>. Radial Euler balance gives <span class=\"fl-inline\">\\partial_rp=\\rho\\Omega^2r</span>. Pressure increases outward to provide the inward force.</p><p><b>(b)</b> Taking the curl gives <span class=\"fl-inline\">\\omega_z=(1/r)\\,d(\\Omega r^2)/dr=2\\Omega</span>. Including <span class=\"fl-inline\">\\partial_zp=-\\rho g</span> and choosing <span class=\"fl-inline\">p_c</span> at the origin yields</p><span class=\"fl-display\">p(r,z)=p_c+\\tfrac12\\rho\\Omega^2r^2-\\rho gz.</span><p><b>(c)</b> Pressure equals the atmospheric value all along the surface. Subtract the pressure at the center of the surface and solve for the height difference.</p><span class=\"fl-display\">z(r)-z(0)=\\frac{\\Omega^2r^2}{2g}.</span><p>The surface is a paraboloid, rising toward the rim.</p><p><b>(d)</b> In rigid rotation <span class=\"fl-inline\">\\Gamma=2\\pi r(\\Omega r)=2\\pi\\Omega r^2</span>, proportional to the disk area as expected for uniform vorticity. In the free vortex <span class=\"fl-inline\">v_\\theta=C/r</span>, circulation about the core is <span class=\"fl-inline\">2\\pi C</span> for every radius outside it and the local curl there is zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Let a periodic label <span class=\"fl-inline\">s</span> identify each particle on the loop <span class=\"fl-inline\">\\mathbf x(s,t)</span>, so <span class=\"fl-inline\">\\partial_t\\mathbf x=\\mathbf v</span>. In <span class=\"fl-inline\">\\Gamma=\\oint\\mathbf v\\cdot\\partial_s\\mathbf x\\,ds</span> both factors vary. Differentiating at fixed labels gives</p><span class=\"fl-display\">\\frac{d\\Gamma}{dt}=\\oint\\frac{D\\mathbf v}{Dt}\\cdot d\\boldsymbol\\ell+\\oint\\mathbf v\\cdot d\\mathbf v.</span><p><b>(b)</b> The second integral comes from <span class=\"fl-inline\">\\partial_t\\partial_s\\mathbf x=\\partial_s\\mathbf v</span>. It is the integral of <span class=\"fl-inline\">d(v^2/2)</span> around a closed curve and therefore vanishes for a single-valued velocity.</p><p><b>(c)</b> Define <span class=\"fl-inline\">H</span> by <span class=\"fl-inline\">dH=dp/\\rho(p)</span>. Euler's equation says <span class=\"fl-inline\">D\\mathbf v/Dt=-\\nabla(H+\\phi)</span>. Integrating this gradient around the closed loop gives zero, so <span class=\"fl-inline\">d\\Gamma/dt=0</span>. A curve held fixed in the laboratory does not generally satisfy this derivation.</p><p><b>(d)</b> Viscosity adds <span class=\"fl-inline\">\\oint(\\mathbf f_{\\rm visc}/\\rho)\\cdot d\\boldsymbol\\ell</span> to the result. This acceleration need not be a gradient. Vorticity can diffuse across a material boundary and circulation need no longer be conserved.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Rewrite the convective acceleration as <span class=\"fl-inline\">\\nabla(v^2/2)-\\mathbf v\\times\\boldsymbol\\omega</span>. Its gradient term, the pressure acceleration and the potential force all have zero curl. The remaining equation is</p><span class=\"fl-display\">\\partial_t\\boldsymbol\\omega=\\nabla\\times(\\mathbf v\\times\\boldsymbol\\omega).</span><p><b>(b)</b> Expanding the product gives terms proportional to <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v</span> and <span class=\"fl-inline\">\\nabla\\cdot\\boldsymbol\\omega</span>, both zero. Move <span class=\"fl-inline\">-(\\mathbf v\\cdot\\nabla)\\boldsymbol\\omega</span> to the left to combine it with the time derivative.</p><span class=\"fl-display\">\\frac{D\\boldsymbol\\omega}{Dt}=(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v.</span><p><b>(c)</b> The derivative on the left follows a parcel. The right side compares velocities along a segment parallel to vorticity. A difference parallel to that segment stretches or shortens it. A perpendicular difference tilts it, changing the direction of vorticity.</p><p><b>(d)</b> In the <span class=\"fl-inline\">xy</span> plane with <span class=\"fl-inline\">v_z=0</span> and no <span class=\"fl-inline\">z</span> dependence, the only vorticity component is <span class=\"fl-inline\">\\omega_z</span>. Then <span class=\"fl-inline\">\\omega_z\\partial_z\\mathbf v=0</span>, so <span class=\"fl-inline\">D\\omega_z/Dt=0</span>. Each parcel transports its value even if a fixed observer sees it change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> With length <span class=\"fl-inline\">L</span> and area <span class=\"fl-inline\">A</span>, a short straight portion has volume <span class=\"fl-inline\">AL</span>. Incompressibility conserves that material volume. Kelvin's theorem conserves circulation of a material loop surrounding the tube. Stokes' theorem then equates this to conserved vorticity flux, approximately <span class=\"fl-inline\">\\omega A</span>.</p><p><b>(b)</b> Conservation of volume gives <span class=\"fl-inline\">A_f L_f=A_i L_i</span>. For <span class=\"fl-inline\">L_f=3L_i</span> the final area is <span class=\"fl-inline\">A_f=A_i/3</span>. For a circular section the radius changes by a factor <span class=\"fl-inline\">1/\\sqrt3</span>.</p><p><b>(c)</b> From <span class=\"fl-inline\">\\omega_f A_f=\\omega_i A_i</span> the vorticity triples. In a nearly rigid spinning core <span class=\"fl-inline\">\\omega=2\\Omega</span>. As the mass moves inward, the moment of inertia about the axis decreases proportional to the radius squared. Tripling the angular speed is consistent with fixed axial angular momentum in that simple picture.</p><p><b>(d)</b> Viscosity transfers momentum and allows vorticity to spread across the material loop. A material volume can still be conserved in incompressible flow while its vorticity flux changes. The exact factor of three then need not hold.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> If density were a smooth function of pressure alone, its gradient would be proportional to <span class=\"fl-inline\">\\nabla p</span>. The stated misalignment rules this out, so the pressure acceleration cannot everywhere be represented as the gradient of the barotropic pressure integral.</p><p><b>(b)</b> For a scalar <span class=\"fl-inline\">f</span>, <span class=\"fl-inline\">\\nabla\\times(f\\nabla p)=\\nabla f\\times\\nabla p</span>. With <span class=\"fl-inline\">f=-1/\\rho</span>, the two minus signs from differentiating cancel. Thus</p><span class=\"fl-display\">\\nabla\\times\\left(-\\frac{\\nabla p}{\\rho}\\right)=\\frac{\\nabla\\rho\\times\\nabla p}{\\rho^2}.</span><p><b>(c)</b> The initial vorticity and the terms proportional to it vanish. The pressure source points along <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=\\hat{\\mathbf z}</span>. Its magnitude is <span class=\"fl-inline\">|\\nabla\\rho|\\,|\\nabla p|/\\rho^2</span> for perpendicular gradients. It has units of inverse time squared.</p><p><b>(d)</b> Across a horizontal temperature contrast in the atmosphere, air density can vary laterally while pressure varies mainly vertically. The same vertical pressure gradient produces different accelerations per mass on the two sides. This can initiate rotation about a horizontal axis.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Ideal flow has zero normal velocity at the fixed solid but may slip tangentially. With no slip, the real fluid's tangential velocity at the wall must also vanish. Even when outer viscosity effects are small, this difference can produce strong gradients in a thin boundary layer.</p><p><b>(b)</b> The cylinder excludes its interior, so zero local curl outside permits circulation around the hole. The specified solution sets that circulation to zero separately. For the steady, lossless outer solution the Bernoulli constant is uniform. Symmetric front and rear pressure distributions predict zero drag.</p><p><b>(c)</b> Measured pressure can agree reasonably well upstream where the layer is thin and attached. A boundary layer that loses momentum can separate on the rear side, producing a wake and a pressure deficit. Viscous shear and incomplete pressure recovery then yield drag. Potential flow alone cannot predict the separation location.</p><p><b>(d)</b> Place pressure taps at matched angles on front and rear, recording the mean and fluctuations at a known upstream speed. Compare the resulting pressure coefficient with <span class=\"fl-inline\">1-4\\sin^2\\theta</span>. Measure a cross-stream velocity profile behind the body and its mean drag on a balance. A downstream momentum deficit tests the wake contribution independently.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
