Feynman.add('2-41', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>For a macroscopic fluid adhering to a solid, the tangential velocity at contact matches the wall. An impermeable wall also prevents normal relative motion. Together these conditions fix the whole fluid velocity at the surface.</p>",
  "other": {
   "A": "<p>Matching only the normal component enforces impermeability. It still allows sliding along the surface, and a moving wall can have nonzero normal speed.</p>",
   "C": "<p>Even a stationary wall can support pressure. The no-slip condition constrains motion at contact.</p>",
   "D": "<p>A velocity profile that reaches zero at a fixed wall can still have a large normal derivative there. That shear can give finite vorticity.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>In a parallel shear flow <span class=\"fl-inline\">v_x=u(y)</span> the tangential force per unit area on a plane normal to <span class=\"fl-inline\">y</span> is <span class=\"fl-inline\">\\tau_{xy}=\\eta\\,du/dy</span>. Equal translation of all layers leaves the derivative and hence the stress unchanged.</p>",
  "other": {
   "B": "<p>A relation between pressure and density describes compression. A liquid can sustain viscous shear at uniform density.</p>",
   "C": "<p>Two neighboring layers can move together rapidly with zero relative motion. Uniform translation produces no shear stress.</p>",
   "D": "<p>A constant shear gradient gives a finite stress even when its spatial derivative is zero. A second derivative enters the force per volume.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Shear stress is measured in pascals. The derivative of speed with respect to distance has units of inverse seconds. Dividing stress by this rate gives <span class=\"fl-inline\">\\mathrm{Pa\\,s}</span>, equivalently <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span>.</p>",
  "other": {
   "A": "<p>Area per time is the unit of momentum diffusivity. It results when dynamic viscosity is divided by density.</p>",
   "B": "<p>Mass per volume is the density. A shear relation requires a force per area divided by a rate.</p>",
   "D": "<p>Force times length has dimensions of energy. Viscosity multiplies a rate of deformation to give force per area.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Divide the viscous force per volume <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span> by density to get acceleration. The multiplier of the velocity Laplacian becomes <span class=\"fl-inline\">\\eta/\\rho</span>. This kinematic viscosity controls momentum diffusion.</p>",
  "other": {
   "A": "<p>Multiplying by density retains two powers of mass. A diffusion coefficient has dimensions of length squared per time.</p>",
   "B": "<p>This gives time per area. Momentum diffusion over a distance <span class=\"fl-inline\">L</span> takes a time of order <span class=\"fl-inline\">L^2/\\nu</span>.</p>",
   "C": "<p>The equation per unit mass requires dividing the viscous force density by mass density once. A second division would leave inverse mass units.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>A Newtonian fluid resists the rate at which neighboring elements deform. The symmetric velocity gradient measures that deformation. The antisymmetric part describes local rigid rotation. For incompressible flow the symmetric part is traceless and its viscous stress is <span class=\"fl-inline\">2\\eta D</span>.</p>",
  "other": {
   "A": "<p>A rigid spin turns a small volume without distorting it. Such a motion can have vorticity and zero viscous stress.</p>",
   "B": "<p>Adding the same speed to every layer changes the velocity in a chosen frame while leaving deformation rates unchanged.</p>",
   "D": "<p>A moving plate can maintain a shear stress in a fluid with no imposed pressure gradient. Relative motion of the layers suffices.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>The viscous stress is <span class=\"fl-inline\">\\tau_{ij}=\\eta(\\partial_jv_i+\\partial_iv_j)</span>. Taking its divergence gives a Laplacian and a gradient of divergence. Constant <span class=\"fl-inline\">\\eta</span> permits it to be taken outside the derivatives and incompressibility removes the second term.</p>",
  "other": {
   "B": "<p>A spatially uniform flow would then experience a viscous force everywhere. The velocity derivatives of that flow actually vanish.</p>",
   "C": "<p>Incompressibility makes this entire expression zero. A curved velocity profile can still have nonzero viscous momentum transport.</p>",
   "D": "<p>This is the viscous acceleration. Multiplying by density converts it to the requested force per volume.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>The force balance includes pressure, body force and the divergence of viscous stress. The acceleration on the left is <span class=\"fl-inline\">\\partial_t\\mathbf v+(\\mathbf v\\cdot\\nabla)\\mathbf v</span>. With constant viscosity and zero divergence the full momentum equation is</p><span class=\"fl-display\">\\rho\\frac{D\\mathbf v}{Dt}=-\\nabla p-\\rho\\nabla\\phi+\\eta\\nabla^2\\mathbf v.</span>",
  "other": {
   "A": "<p>For a sinusoidal velocity perturbation the Laplacian contributes a negative squared wavenumber. The proposed minus sign would amplify it through viscosity.</p>",
   "B": "<p>A potential per mass gives acceleration down its gradient. For <span class=\"fl-inline\">\\phi=gz</span> this option would accelerate the fluid upward.</p>",
   "C": "<p>A uniform translation cannot produce internal viscous forces. The last term lacks the spatial derivatives needed for a shear-stress divergence.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>In a straight pipe, a uniform axial pressure gradient drives the flow. Viscous stress balances this force and the shear rate grows linearly with radius. Integrating and imposing no slip gives <span class=\"fl-inline\">u(r)=u_{\\max}(1-r^2/R^2)</span>.</p>",
  "other": {
   "B": "<p>A nonzero uniform velocity right up to the stationary wall would require slip or a discontinuity in the velocity.</p>",
   "C": "<p>A simple radial exponential has a nonzero centerline slope. Symmetry requires zero slope there, and pressure balance gives a linear radial shear rate.</p>",
   "D": "<p>A linear radial profile has a cusp at the center when viewed across a diameter. Its constant radial derivative also fails the pressure balance.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>At fixed pressure drop, length and viscosity the center speed is proportional to <span class=\"fl-inline\">R^2</span>. Integrating over a cross section supplies a second factor of <span class=\"fl-inline\">R^2</span>. Poiseuille's law is</p><span class=\"fl-display\">Q=\\frac{\\pi R^4\\Delta p}{8\\eta L}.</span>",
  "other": {
   "A": "<p>A factor proportional to radius alone misses both the growing flow area and the rising speed scale at fixed pressure gradient.</p>",
   "C": "<p>Area scales this way. The mean speed also grows with the square of the pipe radius for the stated operating conditions.</p>",
   "D": "<p>The pressure drop needed for a fixed flow rate scales as this inverse power. At fixed pressure drop the flow increases with radius.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 7,
  "why": "<p>Weight the speed by the area <span class=\"fl-inline\">2\\pi r\\,dr</span> of each annulus. The mean of the parabolic profile is</p><span class=\"fl-display\">\\frac{\\bar u}{u_{\\max}}=\\frac2{R^2}\\int_0^R(1-r^2/R^2)r\\,dr.</span><p>The integral equals <span class=\"fl-inline\">R^2/2-R^2/4=R^2/4</span>, giving a ratio of one half. A uniform average over radii would give too much weight to the fast central region.</p>",
  "other": {
   "A": "<p>The centerline speed is the largest value. Every annulus at positive radius has a smaller velocity, so the area mean must be lower.</p>",
   "C": "<p>A weighted mean with positive area weights cannot exceed the largest sampled speed. Twice the mean gives the centerline value.</p>",
   "D": "<p>Only the wall is stationary. Every interior annulus contributes positive volume flow in the direction of the pressure drop.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 7,
  "why": "<p>Scale a typical advective acceleration by <span class=\"fl-inline\">V^2/L</span>. The inertial force density has order <span class=\"fl-inline\">\\rho V^2/L</span> while the viscous term has order <span class=\"fl-inline\">\\eta V/L^2</span>. Dividing the first scale by the second yields <span class=\"fl-inline\">\\mathrm{Re}=\\rho VL/\\eta</span>.</p>",
  "other": {
   "A": "<p>Inertial and surface tension forces compete at a free interface. Their ratio uses surface tension, which is absent from the Reynolds number.</p>",
   "B": "<p>A gravity-to-capillary comparison involves gravity and surface tension. The Reynolds number can characterize a completely filled pipe without either effect.</p>",
   "C": "<p>Dividing mass by volume gives a dimensional density. The Reynolds number also needs a speed, a length and a viscosity to become dimensionless.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>The Reynolds number is proportional to <span class=\"fl-inline\">\\rho</span>, <span class=\"fl-inline\">V</span> and <span class=\"fl-inline\">L</span> and inversely proportional to <span class=\"fl-inline\">\\eta</span>. For the same fluid at fixed conditions, either a greater characteristic speed or a larger body raises this ratio of inertial to viscous scales.</p>",
  "other": {
   "A": "<p>Higher dynamic viscosity increases the viscous force for a given velocity profile. The ratio of inertia to viscosity decreases.</p>",
   "B": "<p>Reducing density at fixed dynamic viscosity, speed and length reduces the inertia scale.</p>",
   "D": "<p>With zero characteristic speed the Reynolds number based on that speed is zero for finite positive viscosity.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 8,
  "why": "<p>Use <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">V</span> to scale distance and velocity and <span class=\"fl-inline\">\\rho V^2</span> to scale pressure differences. In the absence of additional force scales, viscosity enters through <span class=\"fl-inline\">1/\\mathrm{Re}</span>. Matching the equations and data supports dynamic similarity. Forces in physical units still depend on density, speed and size.</p>",
  "other": {
   "B": "<p>The same force coefficient can correspond to different forces when the reference scale <span class=\"fl-inline\">\\rho V^2 L^2</span> changes.</p>",
   "C": "<p>Near sound speed compressibility introduces another independent ratio. The question restricts the similarity argument to incompressible flows.</p>",
   "D": "<p>Specifying one ratio cannot prescribe the same response to arbitrarily different perturbations. Matching the initial and boundary data matters.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 9,
  "why": "<p>For steady flow, scaling the momentum equation by <span class=\"fl-inline\">\\eta V/L^2</span> leaves the advective term multiplied by <span class=\"fl-inline\">\\mathrm{Re}</span>. When this is small the leading balance is between pressure, viscous forces and any body forces. Rapidly oscillating flow needs a separate check of local inertia.</p>",
  "other": {
   "B": "<p>Viscous stresses dominate the advective term as this ratio decreases. Removing them would eliminate a leading part of the balance.</p>",
   "C": "<p>The slow-flow solution still has to satisfy the wall velocities and far-field or pressure conditions. Small inertia does not fix those data.</p>",
   "D": "<p>A pressure gradient can balance viscous stress even when acceleration is negligible. Force balance remains central to the approximation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 9,
  "why": "<p>In creeping flow the stress scale is <span class=\"fl-inline\">\\eta V/a</span>. Multiplying by an area of order <span class=\"fl-inline\">a^2</span> gives the scale <span class=\"fl-inline\">\\eta a V</span>. The no-slip sphere solution fixes the factor <span class=\"fl-inline\">6\\pi</span>. The force points opposite to the relative motion.</p>",
  "other": {
   "A": "<p>This expression scales quadratically with speed. Creeping-flow equations are linear in the imposed velocity, so doubling that speed doubles drag.</p>",
   "B": "<p>This has force per volume units. It estimates a viscous force density before any integration over a volume.</p>",
   "D": "<p>An impermeable sphere with no slip generates stress gradients. The integrated drag is finite whenever there is a nonzero relative velocity.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>The reference force is dynamic pressure <span class=\"fl-inline\">\\rho V^2/2</span> times the projected frontal area. A cylinder broadside to the flow projects a rectangle of width <span class=\"fl-inline\">D</span> and span <span class=\"fl-inline\">\\ell</span>. Dividing the measured drag by that force gives a dimensionless coefficient.</p>",
  "other": {
   "A": "<p>The projected area is correct, but dynamic pressure is one half of <span class=\"fl-inline\">\\rho V^2</span>. This expression would give half the stated coefficient.</p>",
   "C": "<p>The circumference times span gives the curved wetted area. The projection along the flow is only <span class=\"fl-inline\">D\\ell</span>.</p>",
   "D": "<p>The circular area is the projection for flow parallel to the cylinder axis. Here the span is perpendicular to the incoming velocity.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 10,
  "why": "<p>No slip fixes the surface velocity to that of the cylinder. Away from the surface the outer fluid moves. A large derivative of tangential speed in the normal direction contributes to the curl, giving intense vorticity in the near-wall layer.</p>",
  "other": {
   "A": "<p>For uniform density, a smooth pressure force per mass has zero curl in the interior. To explain the sharp near-wall shear one must include the boundary condition.</p>",
   "B": "<p>Adding a uniform translation leaves the velocity derivatives unchanged. The rapid spatial variation occurs where the fluid meets the wall.</p>",
   "D": "<p>The inviscid slip condition permits a nonzero tangential speed at the surface. A viscous no-slip layer connects the stationary wall to the moving stream.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>Shear layers from opposite sides of a bluff body can roll up and detach alternately. The vortices have opposite senses of rotation, forming two staggered rows carried downstream. This recurring arrangement is a Kármán street.</p>",
  "other": {
   "A": "<p>A steady pair of attached eddies can occur behind a cylinder before periodic shedding begins. Such a pair stays near the body.</p>",
   "B": "<p>A symmetric potential solution has no separated wake. The street consists of rotating structures transported downstream.</p>",
   "C": "<p>Adjacent shed vortices from opposing sides carry opposite signs of vorticity. A single row with one rotation sense misses the alternation.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 11,
  "why": "<p>Turbulent mixing can carry momentum from the faster outer stream toward the wall. The near-wall flow can then withstand an adverse pressure gradient longer before separating. A narrower wake improves rear pressure recovery, sometimes more than compensating for higher skin friction.</p>",
  "other": {
   "A": "<p>Tangential fluid velocity still matches a stationary wall. It is the momentum transport through the rest of the layer that changes.</p>",
   "B": "<p>Turbulent transport often increases wall friction. A net benefit is possible when the reduction of pressure drag is larger.</p>",
   "C": "<p>Even after transition a cylinder can have a separated wake and a front-to-rear pressure difference. The pressure contribution can be reduced without vanishing.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 12,
  "why": "<p>The viscous term involves a second spatial derivative. In a layer of thickness <span class=\"fl-inline\">\\delta</span>, it can be of order <span class=\"fl-inline\">\\eta V/\\delta^2</span>. Even as <span class=\"fl-inline\">\\eta</span> becomes small, the layer may thin enough to keep the term comparable with inertia.</p>",
  "other": {
   "A": "<p>Bounded, fixed derivatives would make the viscous term uniformly small. The change between the wall and outer velocities can instead occupy an ever smaller distance.</p>",
   "B": "<p>Pressure is needed even in an ideal flow to turn or accelerate a stream. It need not approach zero with viscosity.</p>",
   "D": "<p>Eliminating the velocity Laplacian lowers the spatial order of the momentum equation. An inviscid solution generally cannot meet the full viscous wall condition.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a laminar layer over a flat plate, compare <span class=\"fl-inline\">V^2/L</span> with <span class=\"fl-inline\">\\nu V/\\delta^2</span>. Balancing these accelerations gives <span class=\"fl-inline\">\\delta^2\\sim\\nu L/V</span>. Dividing by <span class=\"fl-inline\">L^2</span> and taking a square root gives the inverse square root of Reynolds number.</p>",
  "other": {
   "A": "<p>This relation predicts a layer thicker than the plate length at high Reynolds number. It is inconsistent with the assumed thin-layer balance.</p>",
   "C": "<p>The square root belongs in the denominator. Faster advection leaves less time for momentum to diffuse outward over a fixed length.</p>",
   "D": "<p>The distance reached by diffusion depends on viscosity and residence time. Both are included in the Reynolds number.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 13,
  "why": "<p>In a steady purely azimuthal flow depending only on <span class=\"fl-inline\">r</span>, the tangential viscous equation is <span class=\"fl-inline\">v_\\theta''+v_\\theta'/r-v_\\theta/r^2=0</span>. Trying <span class=\"fl-inline\">r^n</span> gives <span class=\"fl-inline\">n^2=1</span>. The two independent radial powers yield <span class=\"fl-inline\">Ar+B/r</span>, with constants set by the walls.</p>",
  "other": {
   "B": "<p>A logarithm solves the scalar radial Laplace equation. For azimuthal velocity the vector Laplacian has an additional term <span class=\"fl-inline\">-v_\\theta/r^2</span>.</p>",
   "C": "<p>A constant velocity offset does not solve the cylindrical equation. A linear profile can approximate a sufficiently narrow gap but misses the general curvature.</p>",
   "D": "<p>Substitution of either cubic power into the radial operator gives a coefficient <span class=\"fl-inline\">n^2-1=8</span>. The residual fails to vanish.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 13,
  "why": "<p>Neighboring rings deform when their angular speeds differ. For an azimuthal velocity, the shear rate is <span class=\"fl-inline\">r\\,d(v_\\theta/r)/dr</span>, which expands to <span class=\"fl-inline\">dv_\\theta/dr-v_\\theta/r</span>. The geometric term removes rigid rotation.</p>",
  "other": {
   "A": "<p>For rigid rotation <span class=\"fl-inline\">v_\\theta=\\Omega r</span> this derivative gives <span class=\"fl-inline\">\\eta\\Omega</span> even though neighboring rings have the same angular speed and no relative shear.</p>",
   "B": "<p>This expression measures viscosity times the angular speed. Equal nonzero angular speeds at all radii should produce zero shear.</p>",
   "C": "<p>The plus sign gives twice the rigid rotation rate times viscosity. Subtracting the geometric term removes rigid spin.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 14,
  "why": "<p>An outwardly displaced ring tends to retain its specific angular momentum <span class=\"fl-inline\">r v_\\theta</span>. If its squared value decreases outward, the ring has excess centrifugal acceleration at its new radius and can move farther out. Viscosity can suppress this tendency at low speeds.</p>",
  "other": {
   "A": "<p>The same difference in wall angular speeds can produce opposite trends in squared angular momentum. Absolute rotation affects centrifugal stability.</p>",
   "B": "<p>Both walls can satisfy no slip for either driving arrangement. The angular momentum profile in the gap changes when the moving wall is exchanged.</p>",
   "D": "<p>The same fluid can become unstable as speed increases with unchanged positive viscosity. The driving mechanism is the radial momentum imbalance.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>The Navier–Stokes equations support different solutions under different driving conditions. As rotation increases, a steady state can become unstable to perturbations. The new solution can have additional spatial structure or time dependence even with steady motor speeds.</p>",
  "other": {
   "A": "<p>Loss of stability of a solution can lead to a different solution of the same governing equations. New patterns need no new conservation law.</p>",
   "B": "<p>A dimensionless radius ratio and the relative rotation of the walls still enter the boundary data after scaling.</p>",
   "C": "<p>Laminar base flow can satisfy the equations exactly while a small perturbation grows. Its existence alone gives no guarantee of stability.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>In the wall frame the solid has zero velocity. Impermeability sets the normal component to zero, and no slip sets both tangential components to zero. Fluid even a short distance away can move and sustain a shear stress.</p>",
  "other": {
   "B": "<p>Upstream fluid can move relative to the solid. The boundary layer connects that motion to the speed of the wall itself.</p>",
   "C": "<p>This describes an impermeable slip wall. Adherence to a stationary surface also fixes both components parallel to the wall.</p>",
   "D": "<p>A thin layer can have a large gradient. The velocities on its two sides can both remain finite.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>The relation <span class=\"fl-inline\">\\tau=\\eta\\,du/dy</span> is linear at fixed viscosity. Replacing the gradient by twice its value produces twice the stress. The local heating rate per volume, which contains another factor of the gradient, would quadruple.</p>",
  "other": {
   "A": "<p>Stress at fixed viscosity is proportional to the gradient. Halving the gradient would be needed for half the stress.</p>",
   "C": "<p>The quadratic dependence applies to power dissipated per volume, since that power is the product of stress and shear rate.</p>",
   "D": "<p>Viscosity determines the slope of the stress versus shear-rate graph. Moving to a different rate changes the stress even on the same straight line.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 16,
  "why": "<p>Kinematic viscosity is <span class=\"fl-inline\">\\eta/\\rho</span>. Dividing <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span> by <span class=\"fl-inline\">\\mathrm{kg/m^3}</span> gives <span class=\"fl-inline\">\\mathrm{m^2/s}</span>. These are the units of a diffusivity, consistent with the spread of velocity changes by viscosity.</p>",
  "other": {
   "B": "<p>Dynamic viscosity has units of pascal seconds. A density division converts it to a momentum diffusivity.</p>",
   "C": "<p>Shear stress is a tangential force per area, measured in pascals.</p>",
   "D": "<p>Density measures mass per volume and contains no time unit. A diffusivity involves a length squared and a time.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 17,
  "why": "<p>Substitute <span class=\"fl-inline\">2\\rho</span> into <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> without changing the numerator. The ratio is <span class=\"fl-inline\">1/2</span>. The same viscous force per volume now accelerates twice as much mass per volume.</p>",
  "other": {
   "A": "<p>A denser fluid has more inertia for the same stress gradient. The velocity change diffuses more slowly at fixed dynamic viscosity.</p>",
   "C": "<p>The relation involves one inverse power of density. There is no squaring of the density ratio in that conversion.</p>",
   "D": "<p>Equal dynamic viscosities ensure equal shear stresses at the same velocity gradient. The accelerations produced by a given force density can still differ.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>For rotation about <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. The two cross derivatives cancel in the symmetric gradient and the diagonal derivatives vanish. The vorticity is nonzero, but neighboring particles retain their separation.</p>",
  "other": {
   "A": "<p>Twice the angular velocity is the vorticity. A rigid spin creates no symmetric rate of deformation for the viscosity to act on.</p>",
   "C": "<p>The tangential speed grows with radius. The angular speed, which measures the relative turning of neighboring rings, remains uniform.</p>",
   "D": "<p>The radial pressure gradient supplies centripetal acceleration. It belongs to the normal pressure part of the stress tensor.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 18,
  "why": "<p>If velocity changes by order <span class=\"fl-inline\">U</span> over a distance <span class=\"fl-inline\">\\delta</span>, the second derivative can be of order <span class=\"fl-inline\">U/\\delta^2</span>. The small thickness of a boundary layer can compensate the small factor <span class=\"fl-inline\">\\eta</span>. A uniform gradient alone would produce constant stress with zero divergence.</p>",
  "other": {
   "B": "<p>Spatial uniformity makes the entire velocity gradient vanish. No local shear-stress divergence can arise from that profile.</p>",
   "C": "<p>A common translation of all fluid particles leaves the spatial derivatives unchanged. Large absolute speed alone gives no internal viscous force.</p>",
   "D": "<p>Increasing pressure by an arbitrary constant can leave every velocity derivative unchanged in the constant-property model.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>Dropping the viscous stress leaves <span class=\"fl-inline\">\\rho D\\mathbf v/Dt=-\\nabla p-\\rho\\nabla\\phi</span>. This is Euler's equation. The convective acceleration remains, and incompressibility must still be imposed.</p>",
  "other": {
   "A": "<p>Hydrostatics also requires zero fluid acceleration. Removing viscosity still allows acceleration under the pressure and body forces.</p>",
   "B": "<p>The Stokes approximation neglects inertia while retaining viscous stress. Here the viscous stress is the term being removed.</p>",
   "C": "<p>The remaining equation describes vector momentum and includes pressure and advection. Removing the viscosity eliminates the momentum diffusion term.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>Symmetry gives zero slope at <span class=\"fl-inline\">r=0</span> and no slip gives zero speed at <span class=\"fl-inline\">r=R</span>. Between them the speed decreases quadratically with distance from the axis. The centerline therefore has the greatest speed.</p>",
  "other": {
   "A": "<p>No slip at a stationary wall sets the local speed there to zero.</p>",
   "C": "<p>Inserting <span class=\"fl-inline\">r=R/2</span> into the parabolic profile yields three quarters of the center speed. The speed continues to increase inward.</p>",
   "D": "<p>A uniform moving profile would violate no slip. A uniform stationary profile could not carry the pressure-driven flux.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 20,
  "why": "<p>The speed profile at a given fraction of the radius scales up by four, and the cross-sectional area also increases by four. The product is <span class=\"fl-inline\">2^4=16</span> times the initial rate.</p>",
  "other": {
   "A": "<p>A doubling describes the change of radius. Both mean speed and flow area grow faster than that.</p>",
   "B": "<p>This accounts for the fourfold increase in area while holding mean speed fixed. The given pressure drop also drives a faster flow.</p>",
   "C": "<p>A factor of eight would require the mean speed to double as area quadruples. Here the parabolic profile sets a fourfold speed increase.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 20,
  "why": "<p>For this profile the mean is half the maximum. The maximum is the centerline value, so the area-weighted mean is <span class=\"fl-inline\">4/2=2\\,\\mathrm{m/s}</span>. Multiplying this mean by pipe area gives the volume rate.</p>",
  "other": {
   "B": "<p>This is the largest speed. Slower annuli away from the center occupy most of the pipe area.</p>",
   "C": "<p>Averaging uniformly over the radius gives this value. The area average gives a larger weight to outer rings because their circumference is larger.</p>",
   "D": "<p>The radial integral gives <span class=\"fl-inline\">R^2/4</span> before the normalization. The annulus area supplies a factor of <span class=\"fl-inline\">2\\pi</span> and the pipe area a divisor of <span class=\"fl-inline\">\\pi R^2</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 21,
  "why": "<p>Start with <span class=\"fl-inline\">\\mathrm{Re}=\\rho VL/\\eta</span>. Substitute <span class=\"fl-inline\">\\eta=\\rho\\nu</span> and cancel density. The product of speed and length has the same units as kinematic viscosity, so their ratio is dimensionless.</p>",
  "other": {
   "A": "<p>This is dimensionless, but it measures viscous effects relative to advection. Increasing the speed at fixed scales should raise the Reynolds number.</p>",
   "B": "<p>The dimensions reduce to length squared per time squared. A Reynolds number is dimensionless.</p>",
   "C": "<p>Dividing diffusivity by speed gives length. Multiplying by a second length then gives an area.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 22,
  "why": "<p>Dividing <span class=\"fl-inline\">\\rho VL</span> by <span class=\"fl-inline\">2\\eta</span> instead of <span class=\"fl-inline\">\\eta</span> cuts the Reynolds number in half. The viscous term becomes relatively more important at the specified scale.</p>",
  "other": {
   "A": "<p>Doubling the viscosity increases the viscous term in the denominator of the force ratio. The Reynolds number falls.</p>",
   "B": "<p>The dynamic viscosity enters to the inverse first power, so there is neither a square nor an increase.</p>",
   "D": "<p>The speed sets only one scale in the ratio. Momentum diffusion becomes faster even at unchanged speed and density.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 22,
  "why": "<p>The Mach number is <span class=\"fl-inline\">M=V/c</span>. A pressure change of order <span class=\"fl-inline\">\\rho V^2</span> can produce a fractional density change of order <span class=\"fl-inline\">V^2/c^2</span>. Equal Reynolds numbers alone leave this compressibility effect unconstrained.</p>",
  "other": {
   "A": "<p>This compares flow speed with a gravity-wave scale such as <span class=\"fl-inline\">\\sqrt{gL}</span>. It matters when free-surface gravity effects are relevant.</p>",
   "C": "<p>This compares inertia with surface tension. A sound speed does not enter its definition.</p>",
   "D": "<p>This is kinematic viscosity, which has units of area per time. Comparing two speeds gives a pure number.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 23,
  "why": "<p>The creeping-flow equations and their no-slip velocity data scale linearly with the imposed speed. Doubling the speed doubles velocity gradients, pressure differences and hence the drag. This holds while the flow remains in the same regime.</p>",
  "other": {
   "B": "<p>A force proportional to speed squared with a constant drag coefficient would give four times the force at twice the speed. The creeping-flow coefficient varies with Reynolds number.</p>",
   "C": "<p>Inverse-speed scaling applies to the drag coefficient for a creeping sphere at fixed fluid properties. Combining it with dynamic pressure gives a force linear in speed.</p>",
   "D": "<p>With zero relative translation the creeping-flow drag vanishes. The linear velocity boundary data set its size.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 23,
  "why": "<p>The force magnitude <span class=\"fl-inline\">6\\pi\\eta aV</span> is proportional to dynamic viscosity. With the same radius and speed, the ratio of the two drags is the viscosity ratio, or two.</p>",
  "other": {
   "A": "<p>The inverse relation describes terminal speed at fixed force. Here the towing speed is prescribed, so greater viscosity demands more force.</p>",
   "C": "<p>Viscosity enters the linear drag law only once. Squaring its ratio overcounts the increase.</p>",
   "D": "<p>Even at the same velocity gradient the second fluid transmits twice the shear stress. The viscous force scale increases.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 24,
  "why": "<p>Nondimensionalizing the force removes its reference units. It does not eliminate the dependence of separation, wall shear and the wake on the ratio of inertia to viscosity. For example, separation can shift abruptly as a boundary layer changes state.</p>",
  "other": {
   "A": "<p>A dimensionless coefficient can be a function of another dimensionless ratio. Freedom from units does not imply a fixed value.</p>",
   "B": "<p>The reference area scales the force. It cannot predict the front-to-rear pressure imbalance or wall shear that creates the force.</p>",
   "D": "<p>A rigid cylinder can experience a change in separation point as speed changes. Its wake can change while its shape stays fixed.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 25,
  "why": "<p>Viscosity diffuses momentum away from the surface. Advection also transports vorticity along the cylinder, and separated layers can carry it into the wake. The two sides of the body typically supply opposite signs.</p>",
  "other": {
   "B": "<p>The no-slip condition fixes velocity at the wall. A viscous layer still exchanges momentum with neighboring fluid away from the wall.</p>",
   "C": "<p>Sound transports pressure disturbances. Diffusion and motion of fluid parcels can spread vorticity even in the incompressible model.</p>",
   "D": "<p>A separated shear layer can keep its velocity gradient as it moves into the wake. Separation does not cancel the associated vorticity.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 25,
  "why": "<p>Each side takes a turn at low pressure, producing an alternating transverse force. Drag can also fluctuate. In idealized symmetric shedding the lift changes sign every half cycle while drag repeats, giving a prominent drag frequency twice the lift frequency.</p>",
  "other": {
   "A": "<p>Symmetry can give zero time-averaged lift. Instantaneous lift can still change sign as shedding switches sides.</p>",
   "B": "<p>A reflection of the wake reverses the transverse force while leaving the streamwise direction unchanged. Their fluctuations need not reverse together.</p>",
   "D": "<p>The alternating low-pressure regions can generate transverse forces even when their time average vanishes. Drag can fluctuate about a nonzero average.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>Transition before separation can shift the separation point downstream. The rapid change in pressure drag over a narrow range of Reynolds numbers is called the drag crisis. Its location depends on surface roughness and incoming disturbances.</p>",
  "other": {
   "A": "<p>Creeping flow occurs at very small Reynolds number where viscous effects dominate. The abrupt reduction here involves a change of boundary-layer state in moving fluid.</p>",
   "B": "<p>The first appearance of a periodic wake and the shift of separation caused by transition in the wall layer are distinct events.</p>",
   "C": "<p>The surface fluid still matches the speed of the solid. What changes is the transport of momentum through the layer and the separation location.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 26,
  "why": "<p>Removing the Laplacian lowers the spatial differential order. For the ideal outer problem the normal velocity is fixed by impermeability. Imposing a prescribed tangential velocity as well can overconstrain that problem. A thin viscous layer can supply the missing adjustment in a real fluid.</p>",
  "other": {
   "A": "<p>Setting the coefficient of the viscous Laplacian to zero removes that differential term from the equation being solved.</p>",
   "C": "<p>The ideal fluid can move tangentially along the surface. The normal component alone excludes penetration of a stationary wall.</p>",
   "D": "<p>Even an inviscid flow needs pressure gradients to accelerate around a curved boundary. They survive removal of the viscous stress.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 27,
  "why": "<p>The ratio of new to old relative thickness is <span class=\"fl-inline\">4^{-1/2}=1/2</span>. If the length used to form Reynolds number changes, the dimensional thickness can change differently.</p>",
  "other": {
   "A": "<p>Doubling can describe the absolute thickness at four times the downstream distance with fixed speed and fluid. The question asks for thickness relative to that distance.</p>",
   "B": "<p>The inverse first power applies to the square of the relative thickness. Taking its square root gives a smaller reduction.</p>",
   "D": "<p>Higher Reynolds number gives less time for transverse momentum diffusion relative to transport along the plate. The relative thickness decreases.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>Rigid rotation requires one angular speed <span class=\"fl-inline\">v_\\theta/r</span> everywhere. In the general solution that speed is <span class=\"fl-inline\">A+B/r^2</span>. Therefore <span class=\"fl-inline\">B=0</span> and <span class=\"fl-inline\">A=\\Omega</span> satisfy both walls when their angular speeds are equal.</p>",
  "other": {
   "A": "<p>Pure <span class=\"fl-inline\">B/r</span> gives angular speed <span class=\"fl-inline\">B/r^2</span>. Rings at different radii rotate at different rates.</p>",
   "B": "<p>Rigid rotation requires a common angular speed. A constant tangential speed would make the angular speed fall in inverse proportion to radius.</p>",
   "D": "<p>The term <span class=\"fl-inline\">B/r^2</span> would shift different rings by different angular speeds. Both boundary values cannot then equal <span class=\"fl-inline\">\\Omega</span>.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 28,
  "why": "<p>The radial slope is <span class=\"fl-inline\">\\Omega</span> and <span class=\"fl-inline\">v_\\theta/r=\\Omega</span>. The difference is zero. Distances between particles do not change in this motion, even though linear speed grows with radius.</p>",
  "other": {
   "A": "<p>Using the radial gradient alone retains the change of tangential speed due to radius. Rigid rotation must be removed from the deformation rate.</p>",
   "B": "<p>This would add the two terms of equal magnitude. The shear rate takes their difference, while the axial curl uses their sum.</p>",
   "C": "<p>Taking only the negative geometric contribution omits an equal and opposite radial derivative of tangential velocity.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>Radial and axial motion can develop into stacked, counter-rotating toroidal cells around the inner cylinder. Each axisymmetric cell transports angular momentum between radii. These are Taylor vortices.</p>",
  "other": {
   "B": "<p>An axial throughflow alone provides no radial recirculation. Taylor cells contain both axial and radial motion and need no net axial discharge.</p>",
   "C": "<p>The cylinders bound an annular flow. There is no imposed transverse stream passing a bluff body to form a downstream wake.</p>",
   "D": "<p>For unequal wall speeds a single angular speed cannot satisfy no slip at both radii. The centrifugal instability permits new motions beyond the purely azimuthal state.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 29,
  "why": "<p>Further instabilities can make the cells wavy, then introduce additional time scales and irregular fluctuations. Turbulence is possible. The precise sequence depends on both rotation rates, the gap and the end conditions.</p>",
  "other": {
   "A": "<p>Continued rotation maintains a velocity difference across the gap. A stationary fluid cannot satisfy both moving and fixed wall data.</p>",
   "C": "<p>A rigid rotation gives matching angular speeds everywhere. Unequal boundary angular speeds require relative motion.</p>",
   "D": "<p>A new instability can add a second frequency or produce aperiodic motion. Regular initial cells cannot guarantee a single time scale at larger drive.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf v=u(y)\\hat{\\mathbf x}</span>, a particle sees no change along its path. Only the transverse viscous derivative remains in the axial equation, giving <span class=\"fl-inline\">\\eta u''=0</span>. No slip sets <span class=\"fl-inline\">u(0)=0</span> and <span class=\"fl-inline\">u(h)=U</span>.</p><p><b>(b)</b> Two integrations give <span class=\"fl-inline\">u=c_1y+c_2</span>. The lower plate sets <span class=\"fl-inline\">c_2=0</span> and the upper gives <span class=\"fl-inline\">c_1=U/h</span>. Hence <span class=\"fl-inline\">u(y)=Uy/h</span> and the shear stress is uniform, <span class=\"fl-inline\">\\tau_{xy}=\\eta U/h</span>.</p><p><b>(c)</b> The liquid resists the motion of the top plate. An equal forward force <span class=\"fl-inline\">F=\\eta AU/h</span> maintains its speed. Solving for viscosity gives <span class=\"fl-inline\">\\eta=Fh/(AU)</span>, assuming edge forces and bearing friction have been removed from the reading.</p><p><b>(d)</b> With <span class=\"fl-inline\">u(0)=u(h)=U</span> the linear solution is constant. Its derivative and the fluid shear both vanish. The stress measures differential motion between neighboring layers.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> In the plane the only nonzero gradient entries are <span class=\"fl-inline\">A_{xy}=s-\\Omega</span> and <span class=\"fl-inline\">A_{yx}=\\Omega</span>. The symmetric part has <span class=\"fl-inline\">D_{xy}=D_{yx}=s/2</span>. The antisymmetric part has <span class=\"fl-inline\">W_{xy}=-W_{yx}=s/2-\\Omega</span>.</p><p><b>(b)</b> Incompressibility gives zero trace. The deviatoric stress is <span class=\"fl-inline\">\\tau=2\\eta D</span>. Its shear entries are <span class=\"fl-inline\">\\tau_{xy}=\\tau_{yx}=\\eta s</span> and its normal components vanish.</p><p><b>(c)</b> The power dissipated per unit volume is <span class=\"fl-inline\">\\tau_{ij}\\partial_jv_i</span>. A symmetric stress contracted with an antisymmetric gradient gives zero, so only the symmetric part contributes.</p><span class=\"fl-display\">2\\eta D_{ij}D_{ij}=2\\eta[2(s/2)^2]=\\eta s^2.</span><p>This is nonnegative for positive viscosity.</p><p><b>(d)</b> The vorticity <span class=\"fl-inline\">2\\Omega-s</span> along <span class=\"fl-inline\">z</span> changes with <span class=\"fl-inline\">\\Omega</span>. The strain rate, viscous stress and heating remain unchanged because rigid rotation preserves separations. A pressure field required to maintain the motion can still change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Dynamic viscosity <span class=\"fl-inline\">\\eta</span> is the ratio of shear stress to shear rate in simple Newtonian shear. Kinematic viscosity <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> measures momentum diffusion relative to the fluid's inertia.</p><p><b>(b)</b> Dividing the stress by the rate gives <span class=\"fl-inline\">\\eta=0.60/30=0.020\\,\\mathrm{Pa\\,s}</span>. Dividing this by <span class=\"fl-inline\">800\\,\\mathrm{kg/m^3}</span> gives <span class=\"fl-inline\">\\nu=2.5\\times10^{-5}\\,\\mathrm{m^2/s}</span>.</p><p><b>(c)</b> A pascal is <span class=\"fl-inline\">\\mathrm{kg/(m\\,s^2)}</span>. Dividing by <span class=\"fl-inline\">\\mathrm{s^{-1}}</span> leaves <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span> for dynamic viscosity. Dividing once more by density cancels the mass and gives area per time, as expected for a diffusivity.</p><p><b>(d)</b> Temperature can change both the stress at a given shear rate and the density. Measure the new stress–rate slope and density at the new temperature, or use calibrated temperature-dependent values. Then recompute their ratio.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> The viscous stress is <span class=\"fl-inline\">\\tau_{ij}=2\\eta D_{ij}</span>. Opposing tractions on a small box combine to give the force per volume <span class=\"fl-inline\">f_i=\\partial_j\\tau_{ij}</span>. This leaves the pressure term separate.</p><p><b>(b)</b> Take <span class=\"fl-inline\">\\eta</span> outside the derivatives and commute mixed derivatives for smooth fields. With repeated <span class=\"fl-inline\">j</span> summed,</p><span class=\"fl-display\">\\begin{aligned}f_i&amp;=\\eta\\,\\partial_j(\\partial_jv_i+\\partial_i v_j)\\\\&amp;=\\eta\\nabla^2v_i+\\eta\\,\\partial_i(\\partial_jv_j).\\end{aligned}</span><p><b>(c)</b> The last term vanishes because <span class=\"fl-inline\">\\partial_jv_j=0</span>. Hence <span class=\"fl-inline\">\\mathbf f=\\eta\\nabla^2\\mathbf v</span>. Multiplying <span class=\"fl-inline\">\\mathrm{Pa\\,s}</span> by the units of a velocity curvature gives <span class=\"fl-inline\">\\mathrm{Pa/m}=\\mathrm{N/m^3}</span>.</p><p><b>(d)</b> A compressible Newtonian law can distinguish the traceless part <span class=\"fl-inline\">D'</span> from the expansion rate <span class=\"fl-inline\">\\theta=\\nabla\\cdot\\mathbf v</span>. Its viscous stress may be written <span class=\"fl-inline\">2\\eta D'+\\zeta\\theta I</span>. The bulk viscosity <span class=\"fl-inline\">\\zeta</span> controls resistance to dilation. Uniform dilation can produce this stress even when its divergence is zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> With only axial velocity independent of <span class=\"fl-inline\">z</span>, the convective term is zero. The axial pressure gradient is <span class=\"fl-inline\">-\\Delta p/L</span>. The remaining equation and boundary conditions are</p><span class=\"fl-display\">\\frac{\\eta}{r}\\frac{d}{dr}(ru')=-\\frac{\\Delta p}{L},\\qquad u(R)=0.</span><p>The velocity must be finite and smooth at <span class=\"fl-inline\">r=0</span>.</p><p><b>(b)</b> Multiply by <span class=\"fl-inline\">r/\\eta</span> and integrate to find <span class=\"fl-inline\">ru'=-\\Delta p\\,r^2/(2\\eta L)+C</span>. A nonzero <span class=\"fl-inline\">C</span> gives a singular <span class=\"fl-inline\">C/r</span> contribution to the derivative. Thus <span class=\"fl-inline\">C=0</span> and <span class=\"fl-inline\">u'=-\\Delta p\\,r/(2\\eta L)</span>.</p><p><b>(c)</b> Integrate once more, choosing the constant to set the wall velocity to zero.</p><span class=\"fl-display\">u(r)=\\frac{\\Delta p}{4\\eta L}(R^2-r^2).</span><p>The center is the maximum and the slope at the axis vanishes.</p><p><b>(d)</b> The pressure drop still fixes the slope. Slip adds the constant <span class=\"fl-inline\">b\\Delta p R/(2\\eta L)</span> to every velocity. Multiplying that offset by <span class=\"fl-inline\">\\pi R^2</span> gives the extra flow. The rate is <span class=\"fl-inline\">1+4b/R</span> times the no-slip value.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> A ring of radius <span class=\"fl-inline\">r</span> and width <span class=\"fl-inline\">dr</span> has area <span class=\"fl-inline\">2\\pi r\\,dr</span>. Its volume contribution per time is <span class=\"fl-inline\">u(r)2\\pi r\\,dr</span>. Add these contributions from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">R</span>.</p><p><b>(b)</b> Pull out the constant factor and integrate the two powers separately.</p><span class=\"fl-display\">\\begin{aligned}Q&amp;=\\frac{\\pi\\Delta p}{2\\eta L}\\int_0^R(R^2r-r^3)\\,dr\\\\&amp;=\\frac{\\pi\\Delta p}{2\\eta L}\\left(\\frac{R^4}2-\\frac{R^4}4\\right)\\\\&amp;=\\frac{\\pi R^4\\Delta p}{8\\eta L}.\\end{aligned}</span><p><b>(c)</b> Dividing by <span class=\"fl-inline\">\\pi R^2</span> gives <span class=\"fl-inline\">\\bar u=\\Delta p R^2/(8\\eta L)</span>, half the center speed. At fixed pressure drop a factor <span class=\"fl-inline\">R^2</span> comes from the area and another from the velocity scale.</p><p><b>(d)</b> Solve for <span class=\"fl-inline\">\\Delta p=8\\eta LQ/(\\pi R^4)</span>. Substituting <span class=\"fl-inline\">R/2</span> multiplies the required pressure difference by <span class=\"fl-inline\">2^4=16</span>. The mean speed also increases fourfold at fixed <span class=\"fl-inline\">Q</span>, so the laminar assumption needs checking.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> The convective acceleration vanishes because the velocity has only an <span class=\"fl-inline\">x</span> component and no <span class=\"fl-inline\">x</span> dependence. The equation becomes <span class=\"fl-inline\">\\eta u''=-G</span>, with <span class=\"fl-inline\">u(0)=0</span> and <span class=\"fl-inline\">u(h)=U</span>.</p><p><b>(b)</b> The homogeneous solution matching the walls is linear. Add a particular parabolic solution vanishing on both walls. In this reduced equation superposition works because the differential operator is linear.</p><span class=\"fl-display\">u(y)=\\frac{Uy}{h}+\\frac{G}{2\\eta}y(h-y).</span><p><b>(c)</b> Near the lower wall the initial slope is <span class=\"fl-inline\">U/h+Gh/(2\\eta)</span>, negative for <span class=\"fl-inline\">G&lt;-2\\eta U/h^2</span>. Integrating across the gap gives the flux per unit width <span class=\"fl-inline\">q=Uh/2+Gh^3/(12\\eta)</span>. It is still positive if <span class=\"fl-inline\">G&gt;-6\\eta U/h^2</span>. Both conditions hold between these two bounds.</p><p><b>(d)</b> Setting <span class=\"fl-inline\">q=0</span> gives <span class=\"fl-inline\">G=-6\\eta U/h^2</span>. With the given sign convention the required pressure gradient is <span class=\"fl-inline\">dp/dx=+6\\eta U/h^2</span>. The pressure rises in the direction of plate motion. Opposing layers transport equal volumes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> Take the time scale as <span class=\"fl-inline\">L/V</span> and each spatial derivative as order <span class=\"fl-inline\">1/L</span>. The inertial terms have scale <span class=\"fl-inline\">\\rho V^2/L</span>. Two derivatives in the viscous force give scale <span class=\"fl-inline\">\\eta V/L^2</span>.</p><p><b>(b)</b> Their ratio is</p><span class=\"fl-display\">\\mathrm{Re}=\\frac{\\rho V^2/L}{\\eta V/L^2}=\\frac{\\rho VL}{\\eta}.</span><p>The numerator <span class=\"fl-inline\">\\rho VL</span> has units <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span>, equal to those of dynamic viscosity.</p><p><b>(c)</b> Scale pressure differences by <span class=\"fl-inline\">\\rho V^2</span> and divide by the inertial scale. With stars for dimensionless variables,</p><span class=\"fl-display\">\\frac{D\\mathbf v^*}{Dt^*}=-\\nabla^* p^*+\\frac1{\\mathrm{Re}}\\nabla^{*2}\\mathbf v^*.</span><p>Large Reynolds number means a small viscous coefficient. Large gradients near a wall can still give a significant viscous term.</p><p><b>(d)</b> With the same choice of speed, <span class=\"fl-inline\">\\mathrm{Re}_D=2\\mathrm{Re}_R</span> because <span class=\"fl-inline\">D=2R</span>. The physical flow is identical. A reported threshold or correlation must be interpreted with the length and speed conventions used to define it.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Use geometrically similar flow regions, the same scaled initial and boundary data, and matched roughness and disturbance conditions. If inertia and viscosity are the relevant scales, match <span class=\"fl-inline\">VL/\\nu</span>. The comparison should be on corresponding flow regimes.</p><p><b>(b)</b> Equate <span class=\"fl-inline\">V_mL_m/\\nu_m=V_pL_p/\\nu_p</span>. Solving,</p><span class=\"fl-display\">V_m=V_p\\frac{L_p}{L_m}\\frac{\\nu_m}{\\nu_p}.</span><p>Thus <span class=\"fl-inline\">V_m=4.0(5)(1/2)=10\\,\\mathrm{m/s}</span>. The smaller length demands a higher speed, partially offset by the smaller kinematic viscosity.</p><p><b>(c)</b> At corresponding positions compare <span class=\"fl-inline\">\\mathbf v/V</span> and <span class=\"fl-inline\">(p-p_{\\rm ref})/(\\rho V^2)</span>, using each system's own scales. Their dimensionless values can agree even when the measured velocities and pressure differences differ.</p><p><b>(d)</b> Match Mach number <span class=\"fl-inline\">V/c</span> when compression is important. For a gravity-controlled free surface compare Froude number <span class=\"fl-inline\">V/\\sqrt{gL}</span>. A single adjustable speed may be insufficient to meet all the required conditions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> At terminal speed the acceleration is zero. Weight acts downward. Buoyancy equals the weight of displaced fluid and acts upward, as does the drag. Their difference before drag is the volume times <span class=\"fl-inline\">(\\rho_s-\\rho_f)g</span>.</p><p><b>(b)</b> For relative speed <span class=\"fl-inline\">V_t</span> the Stokes drag is <span class=\"fl-inline\">6\\pi\\eta aV_t</span>. Thus</p><span class=\"fl-display\">\\frac{4\\pi a^3}{3}(\\rho_s-\\rho_f)g=6\\pi\\eta a V_t.</span><p><b>(c)</b> Dividing by the speed coefficient gives</p><span class=\"fl-display\">V_t=\\frac{2a^2(\\rho_s-\\rho_f)g}{9\\eta}.</span><p>The driving force scales as <span class=\"fl-inline\">a^3</span> while drag at a fixed speed scales as <span class=\"fl-inline\">a</span>. Their balance explains the remaining square of the radius.</p><p><b>(d)</b> Doubling <span class=\"fl-inline\">a</span> predicts four times the speed. The diameter-based Reynolds number <span class=\"fl-inline\">2a\\rho_f V_t/\\eta</span> would increase by a factor of eight. The prediction is consistent only if this new Reynolds number is still much smaller than one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\mathrm{Re}_D=VD/\\nu</span> and <span class=\"fl-inline\">C_D=2F_D/(\\rho V^2D\\ell)</span> for span <span class=\"fl-inline\">\\ell</span>. No slip holds the wall fluid at rest. The velocity change between the surface and outer stream creates strong spatial gradients and vorticity.</p><p><b>(b)</b> At very low speeds viscosity dominates and the flow is steady without a conspicuous separated wake. With rising Reynolds number a steady recirculating pair can develop behind the cylinder. Alternating vortex shedding then appears. At higher speeds the wake develops three-dimensional and irregular motion.</p><p><b>(c)</b> The drag coefficient is large at very low Reynolds number and falls as inertia becomes more important. Alternating shedding gives a periodic lift component even for small mean lift. At much higher Reynolds number, transition of the surface layer can delay separation, raise rear pressure and produce a sharp drop in <span class=\"fl-inline\">C_D</span>. A falling coefficient need not imply a falling dimensional force.</p><p><b>(d)</b> Surface roughness and incoming fluctuations can trigger earlier transition. Tunnel blockage changes local speed and pressure recovery. Finite span and end walls alter wake structure. Compare apparatus geometry and the speed used in <span class=\"fl-inline\">\\mathrm{Re}_D</span> before assigning universal thresholds.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Vortices detach from alternating sides. Their pressure and velocity disturbances deflect the local flow one way and then the other. The cable therefore experiences a time-dependent transverse force even when the upstream speed is steady.</p><p><b>(b)</b> Define <span class=\"fl-inline\">\\mathrm{St}=f_sD/V</span>. With the measured value,</p><span class=\"fl-display\">f_s=\\mathrm{St}\\,\\frac VD=0.20\\,\\frac{5.0}{0.10}=10\\,\\mathrm{Hz}.</span><p>The value of <span class=\"fl-inline\">\\mathrm{St}</span> must be checked if the Reynolds number or body geometry changes.</p><p><b>(c)</b> The shedding frequency matches the stated mode. Excitation with the right spatial pattern can transfer energy on successive cycles and lead to a large amplitude. Damping, mode shape and any coupling of cable motion back to the flow determine the actual response.</p><p><b>(d)</b> For a tension-dominated cable of fixed length and mass per length, modal frequencies scale as the square root of tension. A shift of the response peak with tension supports the resonance explanation. A helical strake can reduce spatial coherence of shedding. Check the force spectrum and vibration amplitude before and after the change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> A previously laminar layer can become turbulent before reaching the usual separation location. This transition can strongly alter rear-surface pressures while the wake itself remains irregular. The observed drop is known as the drag crisis.</p><p><b>(b)</b> Over the rear part of the cylinder pressure rises in the flow direction. Slow near-wall fluid is especially vulnerable to being stopped or reversed. Turbulent transport brings higher streamwise momentum toward the wall, allowing attached flow to continue farther downstream.</p><p><b>(c)</b> Delayed separation narrows the region of low pressure behind the cylinder and usually increases base pressure. The rear fluid then pushes forward more effectively. The reduction of pressure drag can exceed the increase in wall shear, reducing total <span class=\"fl-inline\">C_D</span>.</p><p><b>(d)</b> Roughness can trigger transition at a lower Reynolds number, though heavy roughness can also increase drag. Compare force and surface pressure measurements for cylinders of the same diameter with controlled roughness, keeping blockage and upstream disturbances fixed. Track separation location as well as the drop in <span class=\"fl-inline\">C_D</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> The streamwise speed varies on length <span class=\"fl-inline\">L</span> along the plate and on thickness <span class=\"fl-inline\">\\delta</span> across it. Advection has scale <span class=\"fl-inline\">V^2/L</span>. For <span class=\"fl-inline\">\\delta\\ll L</span> the larger viscous derivative is transverse and gives acceleration of order <span class=\"fl-inline\">\\nu V/\\delta^2</span>.</p><p><b>(b)</b> Equating these scales gives <span class=\"fl-inline\">\\delta^2\\sim\\nu L/V</span>. This also follows by letting momentum diffuse for the travel time <span class=\"fl-inline\">L/V</span>. Thus the layer thickens downstream even though the velocity outside is fixed.</p><p><b>(c)</b> Set <span class=\"fl-inline\">\\mathrm{Re}_L=VL/\\nu</span>. Then</p><span class=\"fl-display\">\\frac{\\delta}{L}\\sim\\mathrm{Re}_L^{-1/2},\\qquad |\\tau_w|\\sim\\frac{\\eta V}{\\delta}.</span><p>Substitution gives <span class=\"fl-inline\">|\\tau_w|\\sim\\rho V^2/\\sqrt{\\mathrm{Re}_L}</span>. These order estimates do not fix numerical prefactors.</p><p><b>(d)</b> Turbulent fluctuations supply additional momentum transport. An adverse pressure gradient near separation can reduce the wall gradient to zero or reverse it. Those effects are absent from the simple attached laminar balance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> For constant viscosity the term <span class=\"fl-inline\">\\nu\\nabla^2\\mathbf v</span> contains the highest spatial derivatives of velocity in the momentum equation. Removing it reduces the order. The ideal rigid-wall problem retains impermeability but generally cannot enforce no slip as well.</p><p><b>(b)</b> The second derivative across a layer of width <span class=\"fl-inline\">\\delta</span> is of order <span class=\"fl-inline\">V/\\delta^2</span>. Substitution gives</p><span class=\"fl-display\">\\frac{\\nu V}{\\delta^2}\\sim\\frac{\\nu V}{\\nu L/V}=\\frac{V^2}{L}.</span><p>The viscous acceleration can remain comparable to inertia as <span class=\"fl-inline\">\\nu</span> becomes small.</p><p><b>(c)</b> With positive viscosity the tangential speed goes from zero at the wall to the outer value across a shrinking layer. Exact Euler flow can have finite tangential speed at the wall. Even if pointwise agreement improves far from the wall, there is no uniform convergence across it.</p><p><b>(d)</b> For decreasing viscosity refine the near-wall mesh to keep many points across the estimated layer. Compare outer velocities at fixed <span class=\"fl-inline\">y/L</span> and inner profiles of <span class=\"fl-inline\">u/V</span> versus <span class=\"fl-inline\">y/\\delta</span>. In an attached region the inner profile should approach the outer velocity at its edge. Check grid convergence and wall shear separately.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Pressure and body-force gradients drop out of the curl. Constant <span class=\"fl-inline\">\\nu</span> permits the curl to commute with the Laplacian. With <span class=\"fl-inline\">\\boldsymbol\\omega=\\nabla\\times\\mathbf v</span>,</p><span class=\"fl-display\">\\frac{D\\boldsymbol\\omega}{Dt}=(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v+\\nu\\nabla^2\\boldsymbol\\omega.</span><p><b>(b)</b> Diffusion spreads a disturbance a distance of order <span class=\"fl-inline\">\\sqrt{\\nu t}</span>, which is <span class=\"fl-inline\">10^{-3}\\,\\mathrm m</span> or <span class=\"fl-inline\">1\\,\\mathrm{mm}</span> here. A uniform carrying flow moves it a distance <span class=\"fl-inline\">Vt=0.10\\,\\mathrm m</span>. The spread and the translation describe different effects.</p><p><b>(c)</b> An initially sharp change gives a large second derivative of vorticity. The Laplacian can compensate the small coefficient and smooth the layer rapidly on short scales. A small spread compared with the distance traveled can still dominate the structure near the wall.</p><p><b>(d)</b> Set <span class=\"fl-inline\">\\sqrt{\\nu t}\\sim h</span> for gap <span class=\"fl-inline\">h</span>. Then <span class=\"fl-inline\">t\\sim h^2/\\nu=(2\\times10^{-3})^2/10^{-6}=4\\,\\mathrm s</span>. This is a characteristic time. Boundary conditions and a chosen criterion for equilibration determine the exact numerical factor.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> At the two surfaces <span class=\"fl-inline\">u(a)=a\\Omega_i</span> and <span class=\"fl-inline\">u(b)=b\\Omega_o</span>. With no radial transport of fluid and no applied volume torque, the torque transmitted through each concentric surface is the same. Per unit length that torque is <span class=\"fl-inline\">2\\pi r^2\\tau_{r\\theta}</span>.</p><p><b>(b)</b> The stress is <span class=\"fl-inline\">\\eta r\\,d(u/r)/dr</span>. Constancy of torque makes <span class=\"fl-inline\">d(u/r)/dr</span> proportional to <span class=\"fl-inline\">r^{-3}</span>. Integration gives <span class=\"fl-inline\">u=Ar+B/r</span>. Solving <span class=\"fl-inline\">A+B/a^2=\\Omega_i</span> and <span class=\"fl-inline\">A+B/b^2=\\Omega_o</span> yields</p><span class=\"fl-display\">\\begin{aligned}A&amp;=\\frac{b^2\\Omega_o-a^2\\Omega_i}{b^2-a^2},\\\\B&amp;=\\frac{a^2b^2(\\Omega_i-\\Omega_o)}{b^2-a^2}.\\end{aligned}</span><p><b>(c)</b> The <span class=\"fl-inline\">Ar</span> term is rigid rotation and produces no shear. The <span class=\"fl-inline\">B/r</span> term gives <span class=\"fl-inline\">\\tau_{r\\theta}=-2\\eta B/r^2</span> and a transmitted torque magnitude per length <span class=\"fl-inline\">4\\pi\\eta|B|</span>. Co-rotation gives <span class=\"fl-inline\">B=0</span>, a useful limiting check.</p><p><b>(d)</b> Let <span class=\"fl-inline\">h=b-a\\ll a</span> and <span class=\"fl-inline\">y=r-a</span>. Expanding <span class=\"fl-inline\">1/(a+y)</span> across this thin gap gives to leading order the straight line joining the wall velocities,</p><span class=\"fl-display\">u\\simeq a\\Omega_i+(b\\Omega_o-a\\Omega_i)y/h.</span><p>The curvature correction decreases with <span class=\"fl-inline\">h/a</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Angular velocity is <span class=\"fl-inline\">v_\\theta/r=A+B/r^2</span>. The Newtonian stress follows by differentiating it and multiplying by <span class=\"fl-inline\">\\eta r</span>, giving <span class=\"fl-inline\">\\tau_{r\\theta}=-2\\eta B/r^2</span>.</p><p><b>(b)</b> The cylindrical area is <span class=\"fl-inline\">2\\pi rL</span> and lever arm <span class=\"fl-inline\">r</span>, so <span class=\"fl-inline\">M=4\\pi\\eta L|B|</span>, independent of radius. The wall angular speeds give <span class=\"fl-inline\">\\Omega_i-\\Omega_o=B(1/a^2-1/b^2)</span>. Therefore</p><span class=\"fl-display\">M=4\\pi\\eta L\\frac{a^2b^2}{b^2-a^2}|\\Omega_i-\\Omega_o|.</span><p><b>(c)</b> Inverting the result,</p><span class=\"fl-display\">\\eta=\\frac{M(b^2-a^2)}{4\\pi L a^2b^2|\\Omega_i-\\Omega_o|}.</span><p>Torque has units <span class=\"fl-inline\">\\mathrm{N\\,m}</span>. After cancellation of length factors and division by angular frequency the units are <span class=\"fl-inline\">\\mathrm{N\\,s/m^2}=\\mathrm{Pa\\,s}</span>.</p><p><b>(d)</b> A close end plate adds shear and can drive secondary circulation. Treating extra resisting torque as cylindrical drag would overestimate viscosity. A guard section or a fit of torque versus immersed length at fixed speed can help isolate the side contribution from an approximately length-independent end correction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> For azimuthal speed <span class=\"fl-inline\">u(r)</span> the axial angular momentum per mass is <span class=\"fl-inline\">j(r)=ru(r)</span>. In the base motion, radial pressure balance gives <span class=\"fl-inline\">(1/\\rho)dp/dr=u^2/r=j^2/r^3</span>.</p><p><b>(b)</b> A ring displaced from <span class=\"fl-inline\">r</span> to <span class=\"fl-inline\">r+\\xi</span> with negligible torque keeps <span class=\"fl-inline\">j(r)</span>. At the new position the surroundings supply pressure support for <span class=\"fl-inline\">j(r+\\xi)</span>. The excess outward acceleration to first order is</p><span class=\"fl-display\">a_r\\simeq-\\frac{\\xi}{r^3}\\frac{d(j^2)}{dr}.</span><p>A positive derivative restores the ring. A negative derivative drives the displacement farther.</p><p><b>(c)</b> For the inner-driven base flow, <span class=\"fl-inline\">j=Ar^2+B</span> decreases in magnitude toward zero at the fixed outer wall. The inviscid tendency is destabilizing. At low speed viscosity damps disturbances. Above a threshold depending on geometry and viscosity, stacked axisymmetric Taylor vortex cells can develop.</p><p><b>(d)</b> With further driving the cells may become wavy, acquire additional time dependence and eventually become turbulent. This is a possible sequence, and the observed thresholds and order of transitions depend on cylinder speeds, aspect ratio and end boundaries.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> In the laminar solution <span class=\"fl-inline\">v_\\theta=Ar+B/r</span>, the coefficient <span class=\"fl-inline\">B</span> is proportional to <span class=\"fl-inline\">\\Omega_i-\\Omega_o</span>. Swapping the fixed and moving wall reverses its sign. At any given radius the magnitude <span class=\"fl-inline\">2\\eta|B|/r^2</span> of shear stress is therefore the same in the two base states.</p><p><b>(b)</b> From <span class=\"fl-inline\">j=r v_\\theta=Ar^2+B</span> and the two wall values, the inner-driven and outer-driven results are respectively</p><span class=\"fl-display\">\\begin{aligned}j_i(r)&amp;=\\frac{\\Omega a^2(b^2-r^2)}{b^2-a^2},\\\\j_o(r)&amp;=\\frac{\\Omega b^2(r^2-a^2)}{b^2-a^2}.\\end{aligned}</span><p><b>(c)</b> For inner driving <span class=\"fl-inline\">j_i^2</span> decreases outward. A ring displaced outward tends to have excess angular momentum and can be driven farther away. In outer driving <span class=\"fl-inline\">j_o^2</span> increases outward and the inviscid response is restoring. At suitable speeds the inner-driven fluid develops Taylor cells while the outer-driven flow remains laminar.</p><p><b>(d)</b> Specifying a difference of angular speeds leaves the overall rotation undetermined. For gap <span class=\"fl-inline\">h=b-a</span>, use two signed driving parameters such as <span class=\"fl-inline\">a\\Omega_i h/\\nu</span> and <span class=\"fl-inline\">b\\Omega_o h/\\nu</span>, together with the geometry. They retain which wall drives each direction and where angular momentum can change sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
