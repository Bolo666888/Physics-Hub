Feynman.add('1-52', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>Choose a transformation <span class=\"fl-inline\">G</span> and a prediction rule <span class=\"fl-inline\">P</span> on allowed preparations <span class=\"fl-inline\">S</span>. For a spatial rotation the covariance test reads</p><span class=\"fl-display\">P(GS)=G\\,P(S).</span><p>On the left, rotate the whole experiment and then predict. On the right, rotate the prediction of the original experiment. A projectile can land at a different point in the rotated setup and still pass the test if that point is the rotated landing point. Check all allowed preparations in the stated domain.</p>",
  "other": {
   "B": "<p>Individual states may be asymmetric even when the law is symmetric.</p>",
   "C": "<p>Components generally transform; invariant relations are the relevant content.</p>",
   "D": "<p>Translations, reflections, time reversal, phase changes, and internal operations can also be symmetries.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>Start with an arrow along <span class=\"fl-inline\">+x</span>. An active counterclockwise quarter turn sends its components from <span class=\"fl-inline\">(1,0)</span> to <span class=\"fl-inline\">(0,1)</span> on the fixed grid. A passive counterclockwise quarter turn of the grid leaves the arrow in place and gives components <span class=\"fl-inline\">(0,-1)</span> in the new axes. In general the component map for this change of axes is the inverse rotation.</p>",
  "other": {
   "A": "<p>Changing the axes while leaving the arrow fixed is a passive rotation. The inverse rotation of the components accounts for the changed basis.</p>",
   "B": "<p>Even when the arrow moves on the grid, its length is the same. A change of every scalar reading is unnecessary.</p>",
   "D": "<p>The distinction is used throughout classical and quantum physics.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>Differentiate the translated path. A constant vector disappears on the first derivative and introduces no acceleration,</p><span class=\"fl-display\">\\dot{\\mathbf r}'=\\dot{\\mathbf r},\\qquad \\ddot{\\mathbf r}'=\\ddot{\\mathbf r}.</span><p>Thus <span class=\"fl-inline\">m\\ddot{\\mathbf r}'=\\mathbf0</span> whenever the original path is free. Spatial homogeneity lets the starting position change without changing the law.</p>",
  "other": {
   "A": "<p>Mass is unchanged and need not vanish.</p>",
   "B": "<p>The positions differ by <b><i>a</i></b>; it is the allowed-solution set that is invariant.</p>",
   "C": "<p>A constant displacement has no time derivatives and supplies no force.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>For a constant decay rate <span class=\"fl-inline\">\\lambda</span>, a sample prepared at <span class=\"fl-inline\">t_0</span> has expected population</p><span class=\"fl-display\">N(t_0+\\tau)=N_0e^{-\\lambda\\tau}.</span><p>Prepare an identical sample on a different date and compare the populations after the same elapsed time <span class=\"fl-inline\">\\tau</span>. The distributions agree. Following one sample to greater age changes <span class=\"fl-inline\">\\tau</span> and reduces its expected population under the same law.</p>",
  "other": {
   "A": "<p>The decay probability depends on elapsed time even though the law has no preferred calendar date.</p>",
   "C": "<p>That would confuse invariance of the law with stationarity of one observable.</p>",
   "D": "<p>The state changes under a fixed law; no changing law is required.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>A rotation <span class=\"fl-inline\">R</span> obeys <span class=\"fl-inline\">R^{\\mathsf T}R=I</span>, so</p><span class=\"fl-display\">|R\\mathbf r|^2=\\mathbf r^{\\mathsf T}R^{\\mathsf T}R\\mathbf r=|\\mathbf r|^2.</span><p>Every direction at a fixed radius can be reached by a rotation. With no further direction present, a scalar potential invariant under all rotations must be constant on each sphere. It may vary with radius.</p>",
  "other": {
   "A": "<p>Selecting <i>x</i> introduces a preferred direction unless another physical vector is present.</p>",
   "C": "<p>A proper rotation can change that component while preserving the separation magnitude.</p>",
   "D": "<p>A physical scalar cannot depend on arbitrary labels alone.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>Compare two identical closed laboratories in uniform relative motion using their own comoving instruments. Include sources, detectors and any relevant surroundings in each preparation. Their internal relative velocities and experimental conditions match. Lorentz covariance then gives the same internal predictions. Moving only a detector would instead create a new relative velocity, measurable through a Doppler shift.</p>",
  "other": {
   "A": "<p>That changes the relative motion inside the experiment rather than transforming the complete setup.</p>",
   "B": "<p>Rotation is accelerated motion and produces detectable centrifugal and Coriolis effects.</p>",
   "D": "<p>Acceleration is locally detectable and is not the stated constant-velocity symmetry.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 5,
  "why": "<p>Exchanging the labels on a two-particle state in three dimensions gives <span class=\"fl-inline\">\\psi(2,1)=+\\psi(1,2)</span> for bosons and <span class=\"fl-inline\">\\psi(2,1)=-\\psi(1,2)</span> for fermions, with spin included in each label. Either sign gives</p><span class=\"fl-display\">|\\psi(2,1)|^2=|\\psi(1,2)|^2.</span><p>Relabeling alone cannot distinguish the particles. The sign still matters when exchange alternatives interfere.</p>",
  "other": {
   "B": "<p>Identical intrinsic properties do not require identical positions or trajectories.</p>",
   "C": "<p>Identical particles can interact strongly; identity constrains labeling and quantum states, not interaction strength.</p>",
   "D": "<p>Two-particle states contain two quanta even though no permanent intrinsic label distinguishes them.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Write <span class=\"fl-inline\">H=H_0+\\epsilon H_1</span> and suppose <span class=\"fl-inline\">G</span> leaves <span class=\"fl-inline\">H_0</span> invariant. Then</p><span class=\"fl-display\">GHG^{-1}-H=\\epsilon(GH_1G^{-1}-H_1).</span><p>The right side measures the breaking. Setting <span class=\"fl-inline\">\\epsilon=0</span> restores the symmetry. For small corrections on the energy scale of interest, levels that coincide in the symmetric model can form a closely spaced group.</p>",
  "other": {
   "A": "<p>Approximate symmetries are empirical and their deviations can be measured.</p>",
   "B": "<p>The classification concerns the law or model terms, not aesthetic appearance.</p>",
   "C": "<p>Approximate multiplets and selection rules can be highly predictive.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Keep density and gravitational acceleration fixed. Each of three lengths gains a factor <span class=\"fl-inline\">\\lambda</span> in the volume, but only two do in a supporting cross section. Thus</p><span class=\"fl-display\">\\frac{W'}{A'}=\\frac{\\lambda^3W}{\\lambda^2A}=\\lambda\\frac WA.</span><p>Doubling every length multiplies the weight by eight and the area by four, doubling the load per unit area.</p>",
  "other": {
   "B": "<p>An unchanged ratio would require the supporting area to grow at the same rate as the weight.</p>",
   "C": "<p>This is the area factor alone. The ratio requires dividing the weight factor by the area factor.</p>",
   "D": "<p>That is the weight scaling alone, not weight divided by area.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>A frame turning at fixed angular velocity <span class=\"fl-inline\">\\boldsymbol\\Omega</span> has an accelerating grid away from its axis. A free object at position <span class=\"fl-inline\">\\mathbf r</span> moving with rotating-frame velocity <span class=\"fl-inline\">\\mathbf v'</span> has the apparent acceleration terms</p><span class=\"fl-display\">-2\\boldsymbol\\Omega\\times\\mathbf v'</span><span class=\"fl-display\">{}-\\boldsymbol\\Omega\\times(\\boldsymbol\\Omega\\times\\mathbf r).</span><p>For rotation about <span class=\"fl-inline\">+z</span>, a radial release with velocity along <span class=\"fl-inline\">+x</span> deflects toward <span class=\"fl-inline\">-y</span> through the first term. The second points away from the axis even at zero relative velocity.</p>",
  "other": {
   "A": "<p>Rotation can be detected locally with gyroscopes, pendulums, and inertial forces.</p>",
   "B": "<p>A rotation changes direction continuously and is not a translation.</p>",
   "D": "<p>The observed inertial terms do not require changing invariant mass.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Trace the same positions in reverse time by setting <span class=\"fl-inline\">\\mathbf r'(t)=\\mathbf r(-t)</span>. Each differentiation introduces one factor <span class=\"fl-inline\">-1</span> from the chain rule,</p><span class=\"fl-display\">\\mathbf v'(t)=-\\mathbf v(-t),\\qquad \\mathbf a'(t)=\\mathbf a(-t).</span><p>The particle therefore passes each position with reversed velocity and the same acceleration as at the corresponding original event.</p>",
  "other": {
   "A": "<p>Negating position at the same time is a spatial inversion. Differentiating that proposed position would also negate the velocity.</p>",
   "C": "<p>Leaving the entire history unchanged does not reverse its temporal order.</p>",
   "D": "<p>Differentiating <b><i>r</i></b> <i>(-t)</i> produces the missing minus sign.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>For drag alone with <span class=\"fl-inline\">b&gt;0</span>, the kinetic energy changes at the rate</p><span class=\"fl-display\">\\dot K=\\mathbf F\\cdot\\mathbf v=-b|\\mathbf v|^2.</span><p>Reversing the velocity still gives negative power. A reversed movie would show the body gaining energy. To reproduce that movie under reversible microscopic dynamics, one would also need the coordinated incoming sound, molecular motions and other correlations that the drag law leaves out.</p>",
  "other": {
   "A": "<p>Velocity is time-odd under time reversal.</p>",
   "B": "<p>Energy can be conserved in the enlarged closed system.</p>",
   "C": "<p>That sweeping claim is false and does not explain ordinary macroscopic friction.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>For an isolated pair, translating both particles leaves the separation <span class=\"fl-inline\">\\mathbf r_1-\\mathbf r_2</span> and hence their interaction unchanged. Introduce the center of mass <span class=\"fl-inline\">\\mathbf R</span> and total mass <span class=\"fl-inline\">M</span>. The Lagrangian has no dependence on <span class=\"fl-inline\">\\mathbf R</span> itself, so its conjugate momentum obeys</p><span class=\"fl-display\">\\frac{d}{dt}\\left(M\\dot{\\mathbf R}\\right)=\\frac{\\partial L}{\\partial\\mathbf R}=0.</span><p>Here <span class=\"fl-inline\">M\\dot{\\mathbf R}=\\mathbf p_1+\\mathbf p_2</span>. The individual momenta may still change through internal forces.</p>",
  "other": {
   "A": "<p>Charge is associated with an internal phase symmetry, not ordinary spatial translation.</p>",
   "C": "<p>Energy is associated with continuous time translation.</p>",
   "D": "<p>Parity is a discrete orientation label, not the translation generator.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>Write <span class=\"fl-inline\">p_i=\\partial L/\\partial\\dot q_i</span> and <span class=\"fl-inline\">E=\\sum_i p_i\\dot q_i-L</span>. Differentiate. The terms <span class=\"fl-inline\">p_i\\ddot q_i</span> cancel the contributions from differentiating <span class=\"fl-inline\">L</span> with respect to the velocities. The remainder is</p><span class=\"fl-display\">\\dot E=\\sum_i\\left(\\dot p_i-\\frac{\\partial L}{\\partial q_i}\\right)\\dot q_i-\\frac{\\partial L}{\\partial t}.</span><p>The parentheses vanish by the Euler–Lagrange equations. With no explicit time dependence, <span class=\"fl-inline\">\\dot E=0</span>. The coordinates and velocities can still evolve.</p>",
  "other": {
   "B": "<p>Coordinates can evolve even while energy is conserved.</p>",
   "C": "<p>Charge is tied to an internal phase symmetry.</p>",
   "D": "<p>Particle number is not the generic consequence of time translation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 7,
  "why": "<p>An axial rotation adds a constant to the azimuth <span class=\"fl-inline\">\\phi</span>. For a particle in a potential <span class=\"fl-inline\">V(r,z)</span>, the Lagrangian may contain <span class=\"fl-inline\">\\dot\\phi</span> but has no explicit <span class=\"fl-inline\">\\phi</span>. Thus</p><span class=\"fl-display\">\\dot p_\\phi=\\frac{\\partial L}{\\partial\\phi}=0,\\qquad p_\\phi=mr^2\\dot\\phi=L_z.</span><p>A force along the axis can exert torque about the other axes, so no corresponding argument fixes <span class=\"fl-inline\">L_x</span> or <span class=\"fl-inline\">L_y</span>.</p>",
  "other": {
   "A": "<p>That requires full rotational symmetry, not axial symmetry alone.</p>",
   "B": "<p>A coordinate is not the rotational generator and need not be constant.</p>",
   "D": "<p>Parity is a distinct discrete transformation and need not follow from axial rotation symmetry.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>A constant phase <span class=\"fl-inline\">\\alpha</span> leaves the local density unchanged because</p><span class=\"fl-display\">|e^{i\\alpha}\\psi|^2=e^{-i\\alpha}e^{i\\alpha}|\\psi|^2=|\\psi|^2.</span><p>For a continuous global symmetry of the <b>action</b>, Noether's theorem gives a current with <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot\\mathbf j=0</span>. Integrating over space conserves the associated charge when the net boundary flux vanishes. The density check alone would be insufficient to establish invariance of the whole action.</p>",
  "other": {
   "A": "<p>Reflection is a separate discrete operation.</p>",
   "B": "<p>A global phase leaves absolute-square probabilities unchanged.</p>",
   "C": "<p>Phase symmetry does not negate time-translation symmetry.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>The usual Noether construction differentiates a family of symmetries at the identity. In three spatial dimensions the identity has determinant <span class=\"fl-inline\">+1</span> and inversion <span class=\"fl-inline\">-I</span> has determinant <span class=\"fl-inline\">-1</span>. The determinant of a continuous path of orthogonal matrices cannot jump between these values. Parity can still supply discrete quantum labels and selection rules when it is a symmetry.</p>",
  "other": {
   "A": "<p>Parity is a well-defined physical symmetry test even though weak interactions violate it.</p>",
   "B": "<p>It reverses polar vectors and pseudoscalars.</p>",
   "D": "<p>It applies broadly to continuous action symmetries.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>Draw a boundary around the emitter. If it sends out a pulse of energy <span class=\"fl-inline\">E</span> along <span class=\"fl-inline\">+x</span> into vacuum, the radiation carries momentum <span class=\"fl-inline\">E/c</span> in that direction. With no other momentum transfer,</p><span class=\"fl-display\">\\Delta p_{\\rm matter}=-E/c,\\qquad \\Delta p_{\\rm total}=0.</span><p>A boundary that counts only matter misses the outward flux. Including the field restores the closed-system balance.</p>",
  "other": {
   "A": "<p>A subsystem exchange does not test the closed-system symmetry.</p>",
   "C": "<p>Electromagnetic and other fields carry momentum.</p>",
   "D": "<p>Conserved totals allow redistribution among components.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>Reflect the concentration by writing <span class=\"fl-inline\">n'(\\mathbf r,t)=n(-\\mathbf r,t)</span>. Each spatial derivative contributes a minus sign, so the two derivatives in each Laplacian term cancel those signs,</p><span class=\"fl-display\">\\nabla^2n'(\\mathbf r,t)=(\\nabla^2n)(-\\mathbf r,t).</span><p>Time is unchanged under parity. It follows that <span class=\"fl-inline\">\\partial_t n'=D\\nabla^2 n'</span> with the same <span class=\"fl-inline\">D</span>. Reflect the initial profile and any boundaries as well. An asymmetric profile then supplies a distinct solution.</p>",
  "other": {
   "B": "<p>That would require a parity-symmetric initial state, which was not assumed.</p>",
   "C": "<p>The reflected field does satisfy the same invariant equation.</p>",
   "D": "<p>The scalar diffusion constant remains positive and unchanged.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 9,
  "why": "<p>A sample prepared from one enantiomer already singles out a handed arrangement. Mirror the entire apparatus, including the molecules, the direction of propagation and the polarizer settings. With ordinary electromagnetic optical activity, the mirrored sample gives the opposite signed rotation in the corresponding comparison. Both results obey the same law. Comparing experiments that use the same enantiomer on both sides would leave part of the setup unreflected.</p>",
  "other": {
   "A": "<p>Ordinary electromagnetic laws are parity invariant.</p>",
   "B": "<p>An enantiomer is chiral precisely because proper rotations cannot superpose it on its mirror.</p>",
   "C": "<p>A local chiral sample can serve as a standard, but its existence does not alone reveal a parity-violating law.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 9,
  "why": "<p>A polar vector follows the coordinate transformation directly. In three dimensions full inversion is <span class=\"fl-inline\">R=-I</span>, so</p><span class=\"fl-display\">(x,y,z)\\mapsto(-x,-y,-z).</span><p>The length is unchanged since all three squares are unchanged. Applying the operation a second time restores the original vector.</p>",
  "other": {
   "A": "<p>That is the inversion behavior of an axial vector.</p>",
   "B": "<p>Spatial parity does not multiply classical coordinates by the imaginary unit.</p>",
   "C": "<p>This destroys direction rather than applying an invertible transformation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>Position and momentum are polar, so both reverse. Cross-product bilinearity gives</p><span class=\"fl-display\">\\mathbf L'=(-\\mathbf r)\\times(-\\mathbf p)</span><span class=\"fl-display\">=\\mathbf r\\times\\mathbf p=\\mathbf L.</span><p>For instance, reversing both a radius along <span class=\"fl-inline\">+x</span> and a momentum along <span class=\"fl-inline\">+y</span> leaves angular momentum along <span class=\"fl-inline\">+z</span>.</p>",
  "other": {
   "B": "<p>That would treat angular momentum as polar and omit the determinant sign.</p>",
   "C": "<p>An invertible reflection does not erase angular momentum.</p>",
   "D": "<p>Parity transforms the existing quantity; it does not replace the cross product with a sum.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>For an orthogonal matrix <span class=\"fl-inline\">R</span>, the oriented volume of a parallelepiped changes by the factor <span class=\"fl-inline\">\\det R</span>. Taking the dot product with a third transformed vector then gives the cross-product rule</p><span class=\"fl-display\">(R\\mathbf a)\\times(R\\mathbf b)=\\det(R)\\,R(\\mathbf a\\times\\mathbf b).</span><p>The extra determinant equals <span class=\"fl-inline\">+1</span> for a proper rotation and <span class=\"fl-inline\">-1</span> for a reflection. This is the transformation of an axial vector.</p>",
  "other": {
   "A": "<p>A cross product has vector character, not scalar character.</p>",
   "C": "<p>That omits the orientation sign encoded by the cross product.</p>",
   "D": "<p>It is well defined when its axial transformation law is used consistently.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 10,
  "why": "<p>Electric charge is unchanged by spatial inversion, while force and velocity are polar. Substituting their signs into the magnetic force law gives</p><span class=\"fl-display\">-\\mathbf F=q(-\\mathbf v)\\times\\mathbf B'.</span><p>For agreement with the original law for every velocity, <span class=\"fl-inline\">\\mathbf B'=\\mathbf B</span> under full inversion. An axial field has exactly this property.</p>",
  "other": {
   "A": "<p>The magnetic field has directional vector character.</p>",
   "B": "<p>Then the cross product would be axial and could not match the polar force.</p>",
   "D": "<p>An axial vector can change direction under an ordinary rotation. Under a plane reflection it transforms with an extra determinant sign.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 10,
  "why": "<p>Proper rotations preserve the dot product. Under inversion the axial spin is unchanged and polar momentum reverses,</p><span class=\"fl-display\">\\mathbf S\\cdot\\mathbf p\\mapsto\\mathbf S\\cdot(-\\mathbf p)</span><span class=\"fl-display\">=-\\mathbf S\\cdot\\mathbf p.</span><p>A quantity that is rotationally scalar and odd under parity is a pseudoscalar.</p>",
  "other": {
   "B": "<p>That would require both factors to share the same inversion sign.</p>",
   "C": "<p>A dot product has scalar, not vector, transformation under rotations.</p>",
   "D": "<p>An axial vector has three components and is unchanged by inversion. The spin projection here is one signed number.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 10,
  "why": "<p>A force term must reverse under inversion. An even coefficient and axial angular momentum instead give <span class=\"fl-inline\">\\beta'\\mathbf L'=\\beta\\mathbf L</span>. For a nonzero contribution this conflicts with the required sign. A pseudoscalar coefficient would supply the missing minus sign, provided its dimensions also gave force.</p>",
  "other": {
   "A": "<p>Angular momentum has well-defined units; the obstacle here is parity type, in addition to any dimensional coefficient.</p>",
   "B": "<p>Force laws can depend on many quantities; linearity in velocity is not the parity condition.</p>",
   "C": "<p>They reverse direction rather than vanish.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 11,
  "why": "<p>Tell the observer to draw two perpendicular arrows and a third perpendicular to both. There are two choices for the last arrow. A mirror exchanges the choices and preserves every stated length and angle. If every further instruction uses only parity-even tests, both constructions continue to pass. A shared chiral reference or a parity-violating experiment can settle which one is meant.</p>",
  "other": {
   "A": "<p>Angles and perpendicularity can be defined; absolute handedness is the unresolved binary choice.</p>",
   "B": "<p>Number and order conventions can be communicated without resolving spatial chirality.</p>",
   "D": "<p>A mirror preserves size, so even an agreed absolute length would leave the two constructions possible.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 11,
  "why": "<p>Mirror the winding and current together. A current element and the direction toward the detector are polar. Their cross product in the magnetic field is axial. Under inversion <span class=\"fl-inline\">\\mathbf B</span> stays fixed while <span class=\"fl-inline\">\\mathbf v</span> reverses, so <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span> gives exactly the mirrored detector deflection. A description that starts with a named winding sense already assumes the orientation it is supposed to define.</p>",
  "other": {
   "A": "<p>Magnetic forces are measurable but remain parity covariant.</p>",
   "C": "<p>Current density is polar and its direction is central to the mirrored construction.</p>",
   "D": "<p>Pole labels and physical fields occur; they simply do not alone break the mirror ambiguity.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>Send a labeled right glove. The receiver can turn it in space and compare it with the two local candidate gloves. Only one fits by translation and rotation. A reflection would exchange the two, so the physical glove supplies the missing chiral information even if the comparison uses only parity-even forces.</p>",
  "other": {
   "A": "<p>A number contains no spatial orientation.</p>",
   "C": "<p>A sphere is achiral and identical to its mirror.</p>",
   "D": "<p>Temperature supplies a scalar, not handedness.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 12,
  "why": "<p>The charged states had nearly the same mass and lifetime, suggesting one spin-zero parent. Each pion has intrinsic parity <span class=\"fl-inline\">-1</span>. Two spinless pions with total angular momentum zero have orbital angular momentum zero, so their combined parity is <span class=\"fl-inline\">(-1)^2=+1</span>.</p><p>Three spinless pions have two relative orbital angular momenta. To couple to zero they must have equal quantum numbers <span class=\"fl-inline\">\\ell</span>, giving the orbital factor <span class=\"fl-inline\">(-1)^{2\\ell}=+1</span>. Their intrinsic product is <span class=\"fl-inline\">(-1)^3=-1</span>. A single parent of definite parity cannot give both results if the weak decay conserves parity.</p>",
  "other": {
   "A": "<p>The puzzle concerned parity assignments, not a failure of the energy ledger.</p>",
   "B": "<p>The compared charged states had the same relevant charge assignment.</p>",
   "C": "<p>The decay products were observed well enough to create the parity conflict.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>The available symmetry tests in strong and electromagnetic processes did not establish the same result for weak decay. Lee and Yang proposed measuring quantities whose signs reverse under reflection. An example is the correlation of emitted electron momentum with a polarized nuclear spin. A reproducible nonzero average in a suitably controlled experiment distinguishes the two mirror predictions.</p>",
  "other": {
   "B": "<p>Their argument called for new experiments.</p>",
   "C": "<p>They questioned a specific operation in a specific interaction domain.</p>",
   "D": "<p>Energy conservation and parity are independent propositions.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 12,
  "why": "<p>Nuclear spin <span class=\"fl-inline\">\\mathbf J</span> is axial. Electron momentum <span class=\"fl-inline\">\\mathbf p_e</span> is polar. Invert the apparatus and the emission direction,</p><span class=\"fl-display\">\\mathbf J\\cdot\\mathbf p_e\\mapsto\\mathbf J\\cdot(-\\mathbf p_e)</span><span class=\"fl-display\">=-\\mathbf J\\cdot\\mathbf p_e.</span><p>The dot product is still invariant under proper rotations. A nonzero coefficient of this term in the decay rate would favor one of two mirror-related emissions, testing parity independently of rotational symmetry.</p>",
  "other": {
   "A": "<p>Nuclear spin is axial, while electron momentum is polar.</p>",
   "B": "<p>A dot product is invariant under proper rotations.</p>",
   "D": "<p>Momentum is polar and reverses under parity.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 13,
  "why": "<p>Parity reverses the electron momentum but preserves the spin direction. Thus <span class=\"fl-inline\">\\theta\\mapsto\\pi-\\theta</span> and the cosine changes sign. Subtract the mirror rates,</p><span class=\"fl-display\">W(\\theta)-W(\\pi-\\theta)=2W_0 A\\cos\\theta.</span><p>For <span class=\"fl-inline\">W_0&gt;0</span>, equality for every angle requires <span class=\"fl-inline\">A=0</span>. Equality at <span class=\"fl-inline\">90^\\circ</span> alone would give no information since the cosine already vanishes there.</p>",
  "other": {
   "A": "<p>That gives maximal anisotropy rather than parity invariance.</p>",
   "B": "<p>The distribution would vanish at <span class=\"fl-inline\">\\theta=0</span> and reach <span class=\"fl-inline\">2W_0</span> at <span class=\"fl-inline\">\\pi</span>. This is a mirror asymmetry even though the rate is never negative.</p>",
   "D": "<p>The coefficient is dimensionless in this form and is not fixed by normalization.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 13,
  "why": "<p>The two directions have cosines <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>. A negative <span class=\"fl-inline\">A</span> suppresses the forward count and enhances the backward count. The common normalization cancels,</p><span class=\"fl-display\">\\frac{W(0)}{W(\\pi)}=\\frac{1+A}{1-A}</span><span class=\"fl-display\">=\\frac{1-0.50}{1+0.50}=\\frac13.</span><p>As a check, taking <span class=\"fl-inline\">A</span> to zero gives equal rates and a ratio of one.</p>",
  "other": {
   "B": "<p>The factor <span class=\"fl-inline\">3</span> would compare the larger backward count with the smaller forward count. The question asks for the forward count divided by the backward count.</p>",
   "C": "<p>That is the parity-even value for <i>A=0</i>.</p>",
   "D": "<p>A probability ratio is nonnegative; both intensities here are positive.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 13,
  "why": "<p>Under full inversion <span class=\"fl-inline\">\\mathbf S</span> is unchanged, <span class=\"fl-inline\">\\mathbf p</span> reverses and <span class=\"fl-inline\">|\\mathbf p|</span> stays positive for a moving particle. Thus</p><span class=\"fl-display\">h'=\\frac{\\mathbf S\\cdot(-\\mathbf p)}{|\\mathbf p|}=-h.</span><p>A spin parallel to the original momentum is antiparallel to the reflected one. Proper rotations would rotate both factors together and preserve the projection.</p>",
  "other": {
   "A": "<p>Helicity may be positive or negative depending on the state.</p>",
   "B": "<p>Spin is axial and does not reverse under full inversion.</p>",
   "C": "<p>Helicity is a pseudoscalar, not a vector.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 14,
  "why": "<p>Consider a massive particle moving along <span class=\"fl-inline\">+z</span> at <span class=\"fl-inline\">v=0.60c</span> with spin pointing along <span class=\"fl-inline\">+z</span>. An observer moving along the same line at <span class=\"fl-inline\">u=0.80c</span> obtains</p><span class=\"fl-display\">v'=\\frac{v-u}{1-uv/c^2}=\\frac{-0.20c}{0.52}\\simeq-0.385c.</span><p>This collinear boost reverses momentum without rotating the spin axis. The projection onto the direction of travel changes sign. A massless particle moving at <span class=\"fl-inline\">c</span> cannot be overtaken by an inertial observer.</p>",
  "other": {
   "A": "<p>Massive particles can carry intrinsic spin.</p>",
   "C": "<p>A boost along <span class=\"fl-inline\">z</span> gives <span class=\"fl-inline\">p'_z=\\gamma_u(p_z-uE/c^2)</span>. The second term can exceed the first when the observer overtakes a massive particle.</p>",
   "D": "<p>Parity is a discrete spatial inversion and is not a proper Lorentz boost.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 14,
  "why": "<p>Helicity asks whether spin points along or against momentum. Chirality separates a spinor into pieces that transform differently under Lorentz transformations. In Dirac notation the projectors are</p><span class=\"fl-display\">P_L=\\tfrac12(1-\\gamma^5),\\qquad P_R=\\tfrac12(1+\\gamma^5).</span><p>A massive particle of definite helicity generally has both chiral components. For a massless positive-energy particle spinor, the left-chiral component has negative helicity and the right-chiral one positive helicity. Replacing one definition by the other for all masses loses the distinction.</p>",
  "other": {
   "B": "<p>That fails for massive states and ignores their different definitions.</p>",
   "C": "<p>Chirality concerns Lorentz representation and weak coupling structure, not electric charge.</p>",
   "D": "<p>A position coordinate tells where a particle is. Helicity is the projection of spin on the direction of motion, <span class=\"fl-inline\">\\mathbf S\\cdot\\hat{\\mathbf p}</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 14,
  "why": "<p>Consider the electron momentum projected along a polarized nucleus's spin. Rotating the full experiment preserves the projection. Mirroring it reverses the projection. A preference for one sign in weak beta decay therefore violates parity while remaining compatible with rotational symmetry. Ordinary electromagnetic and strong processes obey parity to high accuracy, and energy balance is a separate test.</p>",
  "other": {
   "A": "<p>Many interactions and observables remain parity even.</p>",
   "B": "<p>A law can preserve proper rotations while violating reflection.</p>",
   "D": "<p>Energy conservation is a separate symmetry consequence and remains applicable to the complete decay.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 15,
  "why": "<p>Compare a particle and its antiparticle at rest. Their rest energies agree, while additive internal quantum numbers such as electric charge and baryon number reverse. A neutron has zero electric charge and baryon number <span class=\"fl-inline\">+1</span>. Its antiparticle still has zero charge but has baryon number <span class=\"fl-inline\">-1</span>. Electric charge alone would miss the distinction.</p>",
  "other": {
   "A": "<p>The mass is unchanged. A massive antiparticle has positive rest energy, just like its partner.</p>",
   "B": "<p>That pictorial shorthand is not the operational definition of an antiparticle.</p>",
   "C": "<p>Neutral particles can have distinct antiparticles, so charge alone is insufficient.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 15,
  "why": "<p>Add the baryon numbers of each possible pair,</p><span class=\"fl-display\">B(nn)=1+1=2,\\qquad B(n\\bar n)=1-1=0.</span><p>A neutron and an antineutron can annihilate into mesons of total baryon number zero. A pair of neutrons cannot reach the same all-meson state through baryon-conserving strong interactions, even though both pairs are electrically neutral.</p>",
  "other": {
   "A": "<p>Their masses have the same positive value within CPT expectations.</p>",
   "C": "<p>Both exist in the same spacetime.</p>",
   "D": "<p>Annihilation into mesons is allowed because the two baryon numbers cancel.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 15,
  "why": "<p>Replace the proton in a hydrogen atom by an antiproton and the electron by a positron. The product of their charges remains <span class=\"fl-inline\">(-e)(+e)=-e^2</span>, so the Coulomb interaction is attractive. That establishes the possibility of binding. Experiments have since produced, confined and measured antihydrogen, including its spectral lines.</p>",
  "other": {
   "A": "<p>Oppositely charged antiparticles attract and form corresponding bound states.</p>",
   "B": "<p>Neither conclusion follows from being antimatter.</p>",
   "D": "<p>Charged electrons and protons have familiar antiparticles.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 16,
  "why": "<p>An electron at position <span class=\"fl-inline\">\\mathbf r</span> makes the difference explicit. Charge conjugation gives a positron at the same position. Parity gives an electron at <span class=\"fl-inline\">-\\mathbf r</span>, with its polar momentum reversed. Applying both gives a positron at <span class=\"fl-inline\">-\\mathbf r</span>. These are three distinct comparisons.</p>",
  "other": {
   "A": "<p>That is the role of parity, not charge conjugation.</p>",
   "B": "<p>Charge conjugation is discrete and internal.</p>",
   "C": "<p>It reverses the appropriate charges when mapping particles to antiparticles.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>Start with an electron emitted along <span class=\"fl-inline\">+z</span>. Charge conjugation replaces it with a positron, and spatial inversion reverses the direction to <span class=\"fl-inline\">-z</span>. Apply the same operations to the parent, the other products and the rest of the experiment. The historical CP hypothesis predicted equal probabilities for these corresponding processes, even when P alone failed.</p>",
  "other": {
   "B": "<p>CP does not negate the physical energy of a state.</p>",
   "C": "<p>The proposal explicitly combines two transformations.</p>",
   "D": "<p>Neither is the content of charge-parity transformation.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 16,
  "why": "<p>An exact CP symmetry would require equal probabilities for a process and its fully CP-transformed counterpart. Weak decays of neutral kaons supplied evidence against exact CP symmetry, followed by tests in other systems. This limits the historical proposal to an approximation in suitable settings. It does not remove the independent requirement of energy conservation.</p>",
  "other": {
   "A": "<p>This is contradicted by measured CP-violating decays and oscillations.</p>",
   "C": "<p>CP compares charge-conjugated, spatially reflected processes. Energy conservation instead follows from time-translation symmetry, so a rate asymmetry need not violate energy conservation.</p>",
   "D": "<p>Charge conjugation exchanges particles with their antiparticles and parity reverses spatial directions. Both operations act within the same number of spatial dimensions.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 17,
  "why": "<p>Under the usual CPT assumptions, a particle and its antiparticle have the same rest mass and total decay width <span class=\"fl-inline\">\\Gamma</span>. The proper lifetime of an unstable state is</p><span class=\"fl-display\">\\tau=\\frac{\\hbar}{\\Gamma}.</span><p>Equal total widths therefore give equal lifetimes. Two corresponding partial decay rates may differ through CP violation while their respective totals agree. Invariance of the combined operation does not imply invariance of every factor separately.</p>",
  "other": {
   "B": "<p>CPT can hold even when <i>P</i> is violated.</p>",
   "C": "<p>CP violation is compatible with CPT when time-reversal behavior compensates appropriately.</p>",
   "D": "<p>CPT supports equal positive mass, not opposite-sign mass.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 17,
  "why": "<p>In the isospin limit set the up and down quark masses equal and omit electromagnetic interactions. The strong Hamiltonian then treats proton and neutron as two components of one multiplet. Restoring the quark mass difference and the electric interaction shifts their energies differently. These small splittings measure departures from the symmetric model.</p>",
  "other": {
   "A": "<p>The proton is charged and the neutron is neutral.</p>",
   "B": "<p>Both participate strongly in nuclear interactions.</p>",
   "C": "<p>Isospin multiplets and selection patterns are highly useful predictions.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 17,
  "why": "<p>Hold an applied field <span class=\"fl-inline\">\\mathbf h</span> fixed and rotate the magnetization <span class=\"fl-inline\">\\mathbf M</span>. For a nonzero field, turning <span class=\"fl-inline\">\\mathbf M</span> from parallel to antiparallel changes the field energy from <span class=\"fl-inline\">-hM</span> to <span class=\"fl-inline\">+hM</span>. The term in the energy function itself selects a direction. Rotating the field together with the magnetization would describe a different test.</p>",
  "other": {
   "A": "<p>That is the standard spontaneous-breaking example.</p>",
   "B": "<p>That applies a symmetry rather than breaking it.</p>",
   "D": "<p>A passive relabeling does not add a symmetry-breaking interaction.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 18,
  "why": "<p>The potential is even in <span class=\"fl-inline\">\\phi</span>. Its first two derivatives are</p><span class=\"fl-display\">V'=4\\lambda\\phi(\\phi^2-v^2),</span><span class=\"fl-display\">V''=4\\lambda(3\\phi^2-v^2).</span><p>At zero the curvature is <span class=\"fl-inline\">-4\\lambda v^2&lt;0</span>. At <span class=\"fl-inline\">\\pm v</span> it is <span class=\"fl-inline\">8\\lambda v^2&gt;0</span>. Thus there are two equal minima exchanged by sign reversal. Selecting one as the classical ground state breaks the symmetry of the state while leaving the potential even.</p>",
  "other": {
   "B": "<p>Zero is a maximum when <i>v≠0</i> and <i>λ&gt;0</i>.</p>",
   "C": "<p>No linear term appears in the stated symmetric potential.</p>",
   "D": "<p>Squaring <i>φ</i> makes the potential exactly even.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 18,
  "why": "<p>Use the full spread as the numerator and the typical level energy as the denominator. The units cancel,</p><span class=\"fl-display\">\\delta=\\frac{0.050\\,\\mathrm{MeV}}{20.0\\,\\mathrm{MeV}}=2.5\\times10^{-3}.</span><p>Multiplying by <span class=\"fl-inline\">100</span> gives <span class=\"fl-inline\">0.25\\%</span>. As a check, this fraction of <span class=\"fl-inline\">20.0\\,\\mathrm{MeV}</span> recovers the stated <span class=\"fl-inline\">0.050\\,\\mathrm{MeV}</span> span.</p>",
  "other": {
   "A": "<p>A fraction of <span class=\"fl-inline\">0.40</span> would give a spread of <span class=\"fl-inline\">8.0\\,\\mathrm{MeV}</span>.</p>",
   "C": "<p>The MeV units cancel, but the decimal placement is three orders of magnitude too large.</p>",
   "D": "<p>This is the inverse ratio, <span class=\"fl-inline\">20.0/0.050</span>. It counts how many spreads fit into the reference energy.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 18,
  "why": "<p>First specify the operation, the full system it acts on, the prediction to compare and the domain of the proposed symmetry. For a mirror test of a chiral sample, reflect the sample and the optical apparatus together. If only the detector is moved, a changed reading can reflect the changed preparation. Once the controls match, compare the observed result with the transformed prediction and the expected accuracy of the law.</p>",
  "other": {
   "A": "<p>Visual balance is neither necessary nor sufficient for invariance of a law.</p>",
   "B": "<p>Some discrepancies reveal real broken symmetries and require controlled investigation.</p>",
   "C": "<p>A partial component check can create a false violation.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> Translate the apparatus by <span class=\"fl-inline\">\\mathbf a</span> on a fixed grid. This active change gives <span class=\"fl-inline\">\\mathbf r'(t)=\\mathbf r(t)+\\mathbf a</span>. Instead move the grid origin by <span class=\"fl-inline\">\\mathbf a</span> with the apparatus fixed. The same trajectory now has coordinates <span class=\"fl-inline\">\\mathbf r'(t)=\\mathbf r(t)-\\mathbf a</span>. The signs differ because the transformed objects differ. In either description, a translation symmetry means that the relation between observables has the same form after the transformation.</p><p><b>(b)</b> Since <b><i>a</i></b> is constant,</p><span class=\"fl-display\">\\dot{\\mathbf r}'=\\dot{\\mathbf r},\\quad \\ddot{\\mathbf r}'=\\ddot{\\mathbf r}.</span><p>Thus</p><span class=\"fl-display\">m\\ddot{\\mathbf r}'=m\\ddot{\\mathbf r}=\\mathbf 0.</span><p>The translated trajectory need not occupy the same points as the original. Rather, it belongs to the same set of allowed free-particle solutions.</p><p><b>(c)</b> With <span class=\"fl-inline\">\\mathbf r'=\\mathbf r+\\mathbf b t^2</span>,</p><span class=\"fl-display\">\\dot{\\mathbf r}'=\\dot{\\mathbf r}+2\\mathbf b t,\\quad \\ddot{\\mathbf r}'=\\ddot{\\mathbf r}+2\\mathbf b.</span><p>For an original free solution, <span class=\"fl-inline\">m\\ddot{\\mathbf r}'=2m\\mathbf b</span>, which is nonzero unless <span class=\"fl-inline\">\\mathbf b=\\mathbf 0</span>. Interpreted actively, this new trajectory needs a real force <span class=\"fl-inline\">2m\\mathbf b</span>. Interpreted passively, the same formula for <span class=\"fl-inline\">\\mathbf r'</span> corresponds to a frame whose origin accelerates at <span class=\"fl-inline\">-2\\mathbf b</span>, so an apparent force <span class=\"fl-inline\">+2m\\mathbf b</span> enters. In either interpretation the transformed trajectory fails the original free-particle equation for nonzero <span class=\"fl-inline\">\\mathbf b</span>.</p><p><b>(d)</b> The operation must be a common spatial translation of the complete isolated preparation; the object includes apparatus, source, shielding, standards, and relevant environment; the criterion is equality of corresponding outcomes after translation; and the domain is the law being tested under matched conditions. Moving only the apparatus from one room to another may change temperature, gravity gradients, electromagnetic fields, support stresses, or boundary conditions. A changed result then diagnoses a changed state or environment, not dependence of the law on absolute position.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for identifying the active operation as a change of the physical state, 1 point for identifying the passive operation as relabeling the same state, and 1 point for explaining why their coordinate signs can differ without different physics.</li><li><b>(b), 3 points:</b> 1 point for differentiating the constant translation, 1 point for obtaining unchanged acceleration, and 1 point for interpreting invariance as closure of the solution set rather than pointwise identity.</li><li><b>(c), 3 points:</b> 1 point for <span class=\"fl-inline\">\\dot{\\mathbf r}'=\\dot{\\mathbf r}+2\\mathbf b t</span>, 1 point for <span class=\"fl-inline\">\\ddot{\\mathbf r}'=\\ddot{\\mathbf r}+2\\mathbf b</span>, and 1 point for the correct nonsymmetry conclusion and accelerating-frame interpretation.</li><li><b>(d), 3 points:</b> 1 point for naming the complete transformed object, 1 point for specifying matched criterion and domain, and 1 point for identifying at least two environmental confounders.</li></ul><p><b>Acceptable alternatives:</b> A fully passive-coordinate treatment is acceptable if the sign convention is explicit. Galilean-frame language may replace the accelerating-frame discussion if it correctly distinguishes constant velocity from nonzero frame acceleration.</p><p><b>Common errors:</b> Demanding that a translated path have the same coordinates, differentiating <b><i>b</i></b> <i>t<sup>2</sup></i> only once, or treating a room-dependent temperature change as evidence that the fundamental law knows its absolute location.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> Use a counterclockwise rotation of planar column vectors. Its columns are the rotated images of the two coordinate unit vectors.</p><span class=\"fl-display\">R(\\theta )=\\begin{pmatrix}\\cos \\theta &amp;-\\sin \\theta \\\\\\sin \\theta &amp;\\cos \\theta \\end{pmatrix}.</span><p>For either sign of the angle, <span class=\"fl-inline\">\\det R=\\cos^2\\theta+\\sin^2\\theta=1</span>. Reflection across the <span class=\"fl-inline\">x</span> axis, represented by <span class=\"fl-inline\">M_0</span>, reverses only the <span class=\"fl-inline\">y</span> component and has determinant <span class=\"fl-inline\">-1</span>. Multiplying determinants gives</p><span class=\"fl-display\">\\det M_\\theta=\\det R(\\theta )\\det M_0\\det R(-\\theta )=-1.</span><p>The transformed reflection reverses orientation, as every single line reflection must.</p><p><b>(b)</b> Direct multiplication gives</p><span class=\"fl-display\">M_\\theta=\\begin{pmatrix}\\cos 2\\theta &amp;\\sin 2\\theta \\\\\\sin 2\\theta &amp;-\\cos 2\\theta \\end{pmatrix}.</span><p>Applying <i>M<sub>0</sub></i> first means that the product acting on a column vector is <i>M<sub>θ</sub> M<sub>0</sub></i>:</p><span class=\"fl-display\">M_\\theta M_0=\\begin{pmatrix}\\cos 2\\theta &amp;-\\sin 2\\theta \\\\\\sin 2\\theta &amp;\\cos 2\\theta \\end{pmatrix}=R(2\\theta ).</span><p>Its determinant is <i>+1</i>, consistent with a proper rotation.</p><p><b>(c)</b> For <i>θ=30<sup>°</sup></i>, the net angle is <i>60<sup>°</sup></i>. Therefore</p><span class=\"fl-display\">R(60^\\circ)\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}\\cos 60^\\circ\\\\\\sin 60^\\circ\\end{pmatrix}=\\begin{pmatrix}1/2\\\\\\sqrt3/2\\end{pmatrix}.</span><p>Numerically the vector is approximately <i>(0.500,0.866)</i>.</p><p><b>(d)</b> Each reflection has an inverse equal to itself, and the identity results from reflecting twice in the same line. Two individually orientation-reversing operations compose to an orientation-preserving rotation. The order of distinct reflections fixes the sign of the rotation angle, so composition need not commute. These closure, inverse, identity, and composition properties are precisely the structural ingredients that motivate group language.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the correct rotation matrix, 1 point for using determinant multiplication, and 1 point for the orientation-reversing interpretation.</li><li><b>(b), 3 points:</b> 1 point for the correct <i>M<sub>θ</sub></i>, 1 point for respecting the right-to-left order <i>M<sub>θ</sub> M<sub>0</sub></i>, and 1 point for identifying <i>R(2θ)</i> with determinant <i>+1</i>.</li><li><b>(c), 3 points:</b> 1 point for recognizing the <i>60<sup>°</sup></i> rotation, 1 point for the exact vector, and 1 point for a correct numerical or geometric check.</li><li><b>(d), 3 points:</b> 1 point for identity and inverses, 1 point for orientation under composition, and 1 point for explaining order dependence or noncommutativity.</li></ul><p><b>Acceptable alternatives:</b> A geometric angle-tracing derivation earns full credit without multiplying matrices. A different standard sign convention for <i>R(θ)</i> is acceptable if all products and the final rotation direction are consistent.</p><p><b>Common errors:</b> Multiplying in the wrong order, asserting that determinants add, obtaining a <i>30<sup>°</sup></i> rather than <i>60<sup>°</sup></i> rotation, or calling every symmetry operation commutative.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Only <i>κ</i> changes, so</p><span class=\"fl-display\">\\frac{T'}T=\\sqrt{\\frac{\\kappa}{0.94\\kappa}}=\\frac1{\\sqrt{0.94}}=1.0314.</span><p>The period increases by about <i>3.14%</i>. The direction is sensible: a smaller torsion constant gives weaker restoring torque and a longer period.</p><p><b>(b)</b> Translation invariance compares experiments with corresponding physical conditions. Here the warmer room changed a material parameter in the oscillator itself. The new apparatus-plus-environment state is not the translated image of the old one, so the two periods are not required to agree. Repeating the experiment after restoring the original <i>κ</i>, or transporting temperature control and shielding with the oscillator, would be a cleaner test.</p><p><b>(c)</b> With scale factor <i>λ=4</i>, volume and therefore weight scale as</p><span class=\"fl-display\">\\lambda ^3=4^3=64.</span><p>The load-bearing area scales as</p><span class=\"fl-display\">\\lambda ^2=4^2=16.</span><p>Compressive stress is force divided by area, so</p><span class=\"fl-display\">\\frac{\\sigma'}{\\sigma}=\\frac{64}{16}=4.</span><p>The enlarged column carries four times the stress in its own material.</p><p><b>(d)</b> A symmetry maps an allowed physical situation to another while leaving the tested law or action invariant. Here geometric enlargement multiplies the dimensionless ratio of stress to material strength by four. A column initially at <span class=\"fl-inline\">30\\%</span> of its compressive strength would reach <span class=\"fl-inline\">120\\%</span> in the self-weight model. Geometric similarity alone cannot ensure identical mechanical behavior. The calculation assumes geometric similarity, uniform density, unchanged material strength, the same gravitational acceleration, and self-weight as the relevant load. Changing material, adding internal supports, or changing gravity could alter the conclusion, but those modifications abandon simple scale copying.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the period ratio setup, 1 point for <i>1.0314</i>, and 1 point for the correct percentage and physical trend.</li><li><b>(b), 3 points:</b> 1 point for separating law from environment, 1 point for identifying changed <i>κ</i>, and 1 point for proposing a matched-condition comparison.</li><li><b>(c), 3 points:</b> 1 point for weight factor <i>64</i>, 1 point for area factor <i>16</i>, and 1 point for stress factor <i>4</i>.</li><li><b>(d), 3 points:</b> 1 point for contrasting invariance with visual similarity, 1 point for naming at least three square-cube assumptions, and 1 point for explaining how redesign would change the physical problem.</li></ul><p><b>Acceptable alternatives:</b> A first-order estimate <i>T'/T≈1+½(0.06)=1.03</i> is acceptable in part (a) if identified as an approximation. Stress may be described as weight per cross-sectional area.</p><p><b>Common errors:</b> Using <i>T'/T=0.94</i>, scaling weight as area, overlooking the changed temperature, or claiming that geometric similarity alone guarantees identical dynamics.</p>"
 },
 "FRQ-04": {
  "page": 23,
  "why": "<p><b>(a)</b> For a proper orthogonal rotation, <i>R<sup>T</sup>R=I</i>. Therefore</p><span class=\"fl-display\">(R\\mathbf a)\\cdot (R\\mathbf b)=\\mathbf a^TR^TR\\mathbf b=\\mathbf a\\cdot \\mathbf b.</span><p>In particular, <i>|R</i> <b><i>r</i></b> <i>|<sup>2</sup>=|</i> <b><i>r</i></b> <i>|<sup>2</sup></i>, so <i>r=|</i> <b><i>r</i></b> <i>|</i> is unchanged. A scalar interaction <i>V=F(r)</i> is consequently rotationally invariant. Symmetry constrains the directional dependence but does not determine the function <i>F</i>.</p><p><b>(b)</b> First calculate <i>cΔ t</i>:</p><span class=\"fl-display\">c\\Delta t=(3.00\\times10^8)(5.00\\times10^{-6})=1.50\\times10^3\\,\\mathrm{m}.</span><p>Thus</p><span class=\"fl-display\">c^2\\Delta t^2-\\Delta x^2=(1500)^2-(900)^2=2.25\\times10^6-0.81\\times10^6=1.44\\times10^6\\,\\mathrm{m^2}.</span><p>The positive sign identifies a timelike separation.</p><p><b>(c)</b> For <i>u=0.600c</i>,</p><span class=\"fl-display\">\\gamma =\\frac1{\\sqrt{1-u^2/c^2}}=\\frac1{\\sqrt{1-0.36}}=1.25.</span><p>The Lorentz transformation gives</p><span class=\"fl-display\">\\Delta x'=\\gamma (\\Delta x-u\\Delta t)=1.25[900-(0.600)(3.00\\times10^8)(5.00\\times10^{-6})]=0,</span><p>and</p><span class=\"fl-display\">\\Delta t'=\\gamma \\left(\\Delta t-\\frac{u\\Delta x}{c^2}\\right)=1.25(5.00-1.80)\\,\\mu\\mathrm s=4.00\\,\\mu\\mathrm s.</span><p>The transformed interval is</p><span class=\"fl-display\">c^2\\Delta t'^2-\\Delta x'^2=(3.00\\times10^8)^2(4.00\\times10^{-6})^2=1.44\\times10^6\\,\\mathrm{m^2},</span><p>which agrees with part (b).</p><p><b>(d)</b> A boost changes how a four-vector is decomposed into temporal and spatial components. Energy and momentum mix as components of four-momentum, and electric and magnetic fields mix as components of the electromagnetic field tensor. Covariance requires the transformed quantities to satisfy the transformed law and to predict the same invariant events, not to preserve each component number. Requiring identical components would confuse an invariant relation with a frame-dependent coordinate description.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for using <i>R<sup>T</sup>R=I</i>, 1 point for preserving the dot product or norm, and 1 point for deriving <i>V=F(r)</i> without claiming symmetry fixes <i>F</i>.</li><li><b>(b), 3 points:</b> 1 point for converting <i>cΔ t</i>, 1 point for the subtraction, and 1 point for <i>1.44×10<sup>6</sup> m<sup>2</sup></i> with timelike interpretation.</li><li><b>(c), 3 points:</b> 1 point for <i>γ=1.25</i>, 1 point for <i>Δ x'=0</i> and <i>Δ t'=4.00 μs</i>, and 1 point for explicit interval verification.</li><li><b>(d), 3 points:</b> 1 point for distinguishing components from invariants, 1 point for a correct energy-momentum or field-mixing example, and 1 point for stating the covariance criterion.</li></ul><p><b>Acceptable alternatives:</b> The proper time <i>Δτ=√(1.44×10<sup>6</sup>)/c=4.00 μs</i> is an acceptable invariant check. Matrix notation for four-vectors may replace the component equations.</p><p><b>Common errors:</b> Omitting <i>c</i> in the interval, using Galilean rather than Lorentz transformation, rounding <i>uΔ t</i> incorrectly, or saying that a symmetry makes every observer measure identical vector components.</p>"
 },
 "FRQ-05": {
  "page": 24,
  "why": "<p><b>(a)</b> Define the reversed trajectory by</p><span class=\"fl-display\">\\mathbf r'(t)=\\mathbf r(-t).</span><p>Then</p><span class=\"fl-display\">\\mathbf v'(t)=-\\mathbf v(-t),\\quad  \\mathbf a'(t)=\\mathbf a(-t).</span><p>Position and acceleration are time-even, while velocity is time-odd. Since a conservative force depends only on position,</p><span class=\"fl-display\">m\\mathbf a'(t)=m\\mathbf a(-t)=-\\nabla V[\\mathbf r(-t)]=-\\nabla V[\\mathbf r'(t)].</span><p>The reversed trajectory therefore satisfies the same equation.</p><p><b>(b)</b> Let <b><i>v</i></b> <i>'(t)=-</i> <b><i>v</i></b> <i>(-t)</i>. Differentiation gives <span class=\"fl-inline\">\\dot{\\mathbf v}'(t)=\\dot{\\mathbf v}(-t)</span>. The transformed equation would require</p><span class=\"fl-display\">m\\dot{\\mathbf v}'=-b\\mathbf v'=+b\\mathbf v(-t).</span><p>But the original equation evaluated at <i>-t</i> says <span class=\"fl-inline\">m\\dot{\\mathbf v}(-t)=-b\\mathbf v(-t)</span>. The signs disagree for nonzero velocity. The reduced friction equation is not time-reversal invariant because the bath that receives energy and momentum has been omitted.</p><p><b>(c)</b> Under time reversal, charge is unchanged, <b><i>E</i></b> is even, and both <b><i>v</i></b> and <b><i>B</i></b> are odd. Therefore</p><span class=\"fl-display\">\\mathbf v'\\times \\mathbf B'=(-\\mathbf v)\\times(-\\mathbf B)=\\mathbf v\\times \\mathbf B.</span><p>The Lorentz force is time-even, matching the even acceleration. Currents and the sources that create <b><i>B</i></b> must also be reversed; reversing only the test particle is incomplete.</p><p><b>(d)</b> One control is a nearly isolated elastic-collision experiment in which all measured momenta are reversed and the reconstructed trajectory is compared with the reverse movie. A dissipative version must include the reservoir: molecular velocities, emitted sound, radiation, spins, and correlations would all need reversal. Failure after reversing only the visible body diagnoses incomplete preparation. A genuine fundamental test instead compares transition probabilities for properly time-reversed microscopic processes, controls external fields and polarizations, and uses conjugate channels where required. A reproducible difference after complete transformation, rather than ordinary entropy production from an uncontrolled bath, would be evidence of time-reversal violation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the parity of <b><i>r</i></b> <i>,</i> <b><i>v</i></b> <i>,</i> <b><i>a</i></b> under time reversal, 1 point for differentiating the reversed trajectory correctly, and 1 point for verifying the conservative equation.</li><li><b>(b), 3 points:</b> 1 point for transforming velocity, 1 point for showing the sign mismatch in the damping term, and 1 point for identifying the omitted reservoir rather than claiming energy destruction.</li><li><b>(c), 3 points:</b> 1 point for the field rules, 1 point for <i>(-</i> <b><i>v</i></b> <i>)×(-</i> <b><i>B</i></b> <i>)=</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>, and 1 point for matching force to even acceleration while including field sources.</li><li><b>(d), 3 points:</b> 1 point for a complete-microstate reversal control, 1 point for a properly defined microscopic transition comparison, and 1 point for distinguishing statistical irreversibility from fundamental <i>T</i> violation.</li></ul><p><b>Acceptable alternatives:</b> Hamiltonian phase-space language is acceptable for part (d). A discussion of spin precession or a controlled decay experiment can replace the collision example if every time-odd quantity is transformed.</p><p><b>Common errors:</b> Treating acceleration as time-odd, leaving <b><i>B</i></b> unchanged, reversing only one subsystem, or inferring fundamental time asymmetry from friction without accounting for environmental degrees of freedom.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> Under the common shift,</p><span class=\"fl-display\">(x_1+\\varepsilon)-(x_2+\\varepsilon)-d=x_1-x_2-d,</span><p>so the interaction is unchanged. Since <i>ε</i> is constant, <span class=\"fl-inline\">\\dot x_1</span> and <span class=\"fl-inline\">\\dot x_2</span> are also unchanged. Every term in <i>L</i> is therefore invariant. Translating only one particle would change the spring extension and would not be this symmetry.</p><p><b>(b)</b> The infinitesimal changes are <i>δ x<sub>1</sub>=ε</i> and <i>δ x<sub>2</sub>=ε</i>. The Noether quantity associated with the common translation is</p><span class=\"fl-display\">Q=\\sum_i\\frac{\\partial\\mathcal L}{\\partial\\dot x_i}\\frac{\\delta x_i}{\\varepsilon}=m_1\\dot x_1+m_2\\dot x_2.</span><p>Thus</p><span class=\"fl-display\">P_{\\mathrm{tot}}=m_1\\dot x_1+m_2\\dot x_2</span><p>is constant. Equivalently, the center coordinate <i>X=(m<sub>1</sub>x<sub>1</sub>+m<sub>2</sub>x<sub>2</sub>)/(m<sub>1</sub>+m<sub>2</sub>)</i> is absent from the Lagrangian, so its conjugate momentum is conserved.</p><p><b>(c)</b> The total momentum is</p><span class=\"fl-display\">P_{\\mathrm{tot}}=(2.00)(4.00)+(3.00)(-1.00)=8.00-3.00=5.00\\,\\mathrm{kg\\,m/s},</span><p>The total mass is <i>M=5.00 kg</i>, so</p><span class=\"fl-display\">V_{\\mathrm{cm}}=\\frac{P_{\\mathrm{tot}}}M=\\frac{5.00}{5.00}=1.00\\,\\mathrm{m/s}.</span><p>The opposite sign of the second particle's velocity has been retained in both results.</p><p><b>(d)</b> The spring exerts equal and opposite internal impulses, transferring momentum from one particle to the other. Consequently <i>p<sub>1</sub></i> and <i>p<sub>2</sub></i> can vary while their sum remains fixed. The pair changes its total momentum when there is a net external impulse. An attached wall or emitted radiation could take up that impulse. Include the wall or field in the closed system to recover the conserved total momentum.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for cancellation of the common shift in the separation, 1 point for unchanged velocities, and 1 point for concluding invariance of the full Lagrangian.</li><li><b>(b), 3 points:</b> 1 point for the common infinitesimal displacement or cyclic <i>X</i>, 1 point for deriving <span class=\"fl-inline\">m_1\\dot x_1+m_2\\dot x_2</span>, and 1 point for identifying it as total momentum.</li><li><b>(c), 3 points:</b> 1 point for the signed momentum calculation, 1 point for <i>5.00 kg m s<sup>−1</sup></i>, and 1 point for <i>V<sub>cm</sub>=1.00 m s<sup>−1</sup></i>.</li><li><b>(d), 3 points:</b> 1 point for internal momentum exchange, 1 point for a valid external or field carrier, and 1 point for stating the correct enlarged-system conservation claim.</li></ul><p><b>Acceptable alternatives:</b> Directly adding the Euler-Lagrange equations earns full credit for part (b) if the connection to common translation is stated. Center-of-mass and relative-coordinate diagonalization is also acceptable.</p><p><b>Common errors:</b> Translating only one coordinate, dropping the negative velocity in part (c), calling each individual momentum conserved, or interpreting matter-only momentum change as failure of translation symmetry when a field carries momentum.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> For generalized coordinates <i>q<sub>i</sub></i>, define</p><span class=\"fl-display\">E=\\sum_i\\dot q_i\\frac{\\partial \\mathcal L}{\\partial \\dot q_i}-\\mathcal L</span><p>Differentiate the sum along the motion. The acceleration terms cancel those from the velocity dependence of the Lagrangian, leaving</p><span class=\"fl-display\">\\dot E=\\sum_i\\left(\\dot p_i-\\frac{\\partial\\mathcal L}{\\partial q_i}\\right)\\dot q_i-\\frac{\\partial\\mathcal L}{\\partial t}.</span><p>Here each momentum is the partial derivative of the Lagrangian with respect to the corresponding velocity. The Euler–Lagrange equations make each parenthesis vanish, so</p><span class=\"fl-display\">\\frac{dE}{dt}=-\\frac{\\partial\\mathcal L}{\\partial t}.</span><p>If the Lagrangian has no explicit time dependence, the right side vanishes. The same prepared state is governed by the same action after a common time shift, and the associated Noether quantity is conserved.</p><p><b>(b)</b> Here <span class=\"fl-inline\">p=\\partial L/\\partial\\dot x=m\\dot x</span>, so</p><span class=\"fl-display\">E=\\dot x p-\\mathcal L=m\\dot x^2-\\left(\\frac12 m\\dot x^2-\\frac12 kx^2\\right)=\\frac12 m\\dot x^2+\\frac12 kx^2</span><p>This is the familiar sum of kinetic and oscillator potential energy.</p><p><b>(c)</b> The kinetic term is</p><span class=\"fl-display\">\\frac12  m\\dot x^2=\\frac12 (2.00)(1.20)^2=1.44\\,\\mathrm{J}.</span><p>The potential term is</p><span class=\"fl-display\">\\frac12  kx^2=\\frac12 (8.00)(0.300)^2=0.360\\,\\mathrm{J}.</span><p>Therefore</p><span class=\"fl-display\">E=1.44+0.360=1.80\\,\\mathrm{J}.</span><p>Both terms are nonnegative, and the units reduce to joules.</p><p><b>(d)</b> The canonical momentum remains <span class=\"fl-inline\">p=m\\dot x</span>, while</p><span class=\"fl-display\">E=\\frac12  m\\dot x^2+\\frac12  kx^2-F(t)x.</span><p>In taking the partial time derivative hold position and velocity fixed. Only the prescribed force changes, giving</p><span class=\"fl-display\">\\frac{\\partial\\mathcal L}{\\partial t}=\\dot F(t)x,</span><p>the identity gives</p><span class=\"fl-display\">\\frac{dE}{dt}=-\\dot F(t)x.</span><p>The oscillator-plus-time-dependent interaction is not invariant under a time shift if the prescribed function <i>F(t)</i> is left fixed. The mechanical oscillator energy without the interaction term changes at rate <span class=\"fl-inline\">F(t)\\dot x</span>. There is no conflict: the external actuator supplies or absorbs energy. Modeling its coordinates and stored energy restores an autonomous enlarged system with a closed total ledger.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the Noether energy, 1 point for <i>dE/dt=-∂L/∂ t</i>, and 1 point for connecting no explicit <i>t</i> to time-translation invariance.</li><li><b>(b), 3 points:</b> 1 point for <span class=\"fl-inline\">p=m\\dot x</span>, 1 point for the Legendre combination, and 1 point for the final kinetic-plus-potential form.</li><li><b>(c), 3 points:</b> 1 point for <i>1.44 J</i>, 1 point for <i>0.360 J</i>, and 1 point for <i>1.80 J</i> with units.</li><li><b>(d), 3 points:</b> 1 point for the canonical energy including <i>-F(t)x</i>, 1 point for <span class=\"fl-inline\">dE/dt=-\\dot F x</span>, and 1 point for explaining energy exchange with the included drive.</li></ul><p><b>Acceptable alternatives:</b> In part (a), an equivalent derivation of the general Noether-energy identity from the Euler-Lagrange equations is acceptable. In part (b), direct differentiation of the oscillator energy using the equation of motion is acceptable. In part (d), a different sign convention for the external potential earns credit if the force, canonical energy, and power signs remain consistent.</p><p><b>Common errors:</b> Claiming time reversal rather than time translation causes energy conservation, omitting the interaction term from the canonical energy, confusing <span class=\"fl-inline\">F\\dot x</span> with <span class=\"fl-inline\">-\\dot F x</span> without specifying which energy is being differentiated, or treating an externally driven subsystem as closed.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> In cylindrical coordinates the kinetic term contains</p><span class=\"fl-display\">\\frac12  m\\left(\\dot\\rho^2+\\rho^2\\dot\\phi^2+\\dot z^2\\right).</span><p>An axisymmetric potential depends on <i>ρ</i> and <i>z</i>, not on the azimuth <i>φ</i>. Thus <i>∂L/∂φ=0</i>, and the conjugate momentum is</p><span class=\"fl-display\">p_\\phi=\\frac{\\partial\\mathcal L}{\\partial\\dot\\phi}=m\\rho^2\\dot\\phi=L_z.</span><p>Only rotation about the <i>z</i>-axis is guaranteed, so only <i>L<sub>z</sub></i>, not necessarily the full angular-momentum vector, follows from this symmetry.</p><p><b>(b)</b> For a particle moving about the <span class=\"fl-inline\">z</span> axis, the tangential momentum is <span class=\"fl-inline\">m\\rho\\dot\\phi</span>. Its lever arm is another factor of <span class=\"fl-inline\">\\rho</span>, giving <span class=\"fl-inline\">L_z=m\\rho^2\\dot\\phi</span>.</p><span class=\"fl-display\">L_z=(0.200)(0.400)^2(5.00)=(0.200)(0.160)(5.00)=0.160\\,\\mathrm{kg\\,m^2/s}.</span><p>With zero external torque about <span class=\"fl-inline\">z</span>, the angular momentum stays fixed. Solve this same relation at the reduced radius <span class=\"fl-inline\">\\rho'=0.200\\,\\mathrm m</span>.</p><span class=\"fl-display\">\\dot\\phi'=\\frac{L_z}{m{\\rho'}^2}=\\frac{0.160}{(0.200)(0.200)^2}=20.0\\,\\mathrm{rad/s}.</span><p>Halving the radius reduces <i>mρ<sup>2</sup></i> by four, so angular speed rises by four.</p><p><b>(c)</b> A locally conserved density <i>ρ<sub>c</sub></i> and current <b><i>j</i></b> satisfy</p><span class=\"fl-display\">\\frac{\\partial\\rho_c}{\\partial t}+\\nabla\\cdot \\mathbf j=0.</span><p>Integrating over a fixed volume and applying the divergence theorem gives</p><span class=\"fl-display\">\\frac d{dt}\\int_V\\rho_c\\,dV=-\\int_V\\nabla\\cdot \\mathbf j\\,dV=-\\oint_{\\partial V}\\mathbf j\\cdot  d\\mathbf A.</span><p>Local conservation specifies how the quantity moves; it is stronger than merely declaring a universal total constant.</p><p><b>(d)</b> Positive outward flux is assigned <i>+0.300 C s<sup>−1</sup></i>. Therefore</p><span class=\"fl-display\">\\frac{dQ_{\\mathrm{inside}}}{dt}=-0.300\\,\\mathrm{C/s}.</span><p>The interior loses charge at the rate that the exterior gains it. Conservation applies to the union of inside, outside, and the boundary transport. A subsystem total may change precisely because a conserved current crosses its boundary.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for identifying <i>φ</i> as absent, 1 point for differentiating with respect to <span class=\"fl-inline\">\\dot\\phi</span>, and 1 point for interpreting <i>p<sub>φ</sub>=L<sub>z</sub></i> and the limited axial symmetry.</li><li><b>(b), 3 points:</b> 1 point for <i>0.160 kg m<sup>2</sup> s<sup>−1</sup></i>, 1 point for conserving that value, and 1 point for <i>20.0 rad s<sup>−1</sup></i> with a scaling check.</li><li><b>(c), 3 points:</b> 1 point for the continuity equation, 1 point for integrating over volume, and 1 point for the surface-flux form with correct sign.</li><li><b>(d), 3 points:</b> 1 point for <i>-0.300 C s<sup>−1</sup></i>, 1 point for interpreting the sign, and 1 point for distinguishing subsystem change from closed-total conservation.</li></ul><p><b>Acceptable alternatives:</b> A torque argument may supplement the cyclic-coordinate derivation. Any conserved scalar density may replace electric charge in the continuity discussion if its units and boundary flux are consistent.</p><p><b>Common errors:</b> Assuming all components of angular momentum are conserved in an axisymmetric but nonspherical potential, scaling <span class=\"fl-inline\">\\dot\\phi</span> inversely with <i>ρ</i> instead of <i>ρ<sup>2</sup></i>, or using a positive sign for loss through an outward-oriented surface.</p>"
 },
 "FRQ-09": {
  "page": 31,
  "why": "<p><b>(a)</b> Full parity inversion is</p><span class=\"fl-display\">P\\colon\\mathbf r\\mapsto-\\mathbf r</span><p>It reverses spatial orientation and has determinant <i>-1</i>. A reflection in one plane also has determinant <i>-1</i>. The product of either operation with the other has determinant <i>+1</i>, so they differ by a proper rotation. If the law is already invariant under all proper rotations, testing either improper operation supplies the same additional test of handedness.</p><p><b>(b)</b> Define <span class=\"fl-inline\">n'(\\mathbf r,t)=n(-\\mathbf r,t)</span>. The time derivative is</p><span class=\"fl-display\">\\frac{\\partial n'}{\\partial t}(\\mathbf r,t)=\\frac{\\partial n}{\\partial t}(-\\mathbf r,t).</span><p>Each spatial derivative acquires one minus sign, and each second derivative acquires two, so</p><span class=\"fl-display\">\\nabla^2n'(\\mathbf r,t)=(\\nabla^2n)(-\\mathbf r,t)</span><p>If <i>n</i> satisfies the diffusion equation, then</p><span class=\"fl-display\">\\frac{\\partial n'}{\\partial t}=D\\nabla^2 n'.</span><p>The set of solutions is closed under parity.</p><p><b>(c)</b> Initially the reflected sample occupies the left half of the box. Its concentration on the right is zero, whereas the original sample occupied the right half. Both initial conditions are possible under the same law. Symmetry relates <span class=\"fl-inline\">n'(\\mathbf r,t)</span> to <span class=\"fl-inline\">n(-\\mathbf r,t)</span> without requiring <span class=\"fl-inline\">n(\\mathbf r,t)=n(-\\mathbf r,t)</span>.</p><p><b>(d)</b> Prepare opposite halves of matched boxes with reflected source profiles and boundary conditions. At corresponding times compare the concentrations at <span class=\"fl-inline\">\\mathbf r</span> in the first and <span class=\"fl-inline\">-\\mathbf r</span> in the second. Transform any external fields too. Polar fields reverse under inversion while axial fields retain their sign at corresponding positions.</p><p>Swap the detector electronics without moving the boxes, then repeat with the boxes interchanged. An offset that follows a channel points to detector bias. A difference that follows a wall suggests a boundary effect. A residual after these controls and calibration would merit a test of the assumed dynamics.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for full inversion, 1 point for determinant or orientation reasoning, and 1 point for explaining equivalence up to a proper rotation.</li><li><b>(b), 3 points:</b> 1 point for the reflected field, 1 point for the unchanged Laplacian, and 1 point for writing the transformed diffusion equation.</li><li><b>(c), 3 points:</b> 1 point for the left-half image, 1 point for distinguishing state from law, and 1 point for the correct closure-of-solutions criterion.</li><li><b>(d), 3 points:</b> 1 point for mirroring the complete physical preparation, 1 point for a detector or channel-swap control, and 1 point for a sign-tracking criterion that separates physics from bias.</li></ul><p><b>Acceptable alternatives:</b> A one-dimensional proof using <i>x maps to -x</i> is sufficient. A Monte Carlo detector-efficiency correction may replace one of the physical swaps if its parity response is explicitly validated.</p><p><b>Common errors:</b> Demanding that the initial concentration be symmetric, transforming one coordinate while calling it full inversion without accounting for rotation, forgetting that the Laplacian contains second derivatives, or mirroring the source while leaving a chiral detector fixed.</p>"
 },
 "FRQ-10": {
  "page": 32,
  "why": "<p><b>(a)</b> A chiral object cannot be superposed on its mirror image using proper rotations and translations. Molecular enantiomers are chiral states or structures. Their existence does not prove that the electromagnetic law violates parity: a parity-symmetric law can admit two mirror-related molecular solutions with equal energy. Fundamental parity violation instead means that the mirror-transformed process is not governed with equal probability by the same interaction.</p><p><b>(b)</b> For equal concentrations and equal path lengths, the two rotations add linearly:</p><span class=\"fl-display\">\\alpha _{\\mathrm{mix}}=\\frac12 (+12.0^\\circ)+\\frac12 (-12.0^\\circ)=0.</span><p>Equivalently, a racemic mixture has zero enantiomeric excess and therefore zero net optical rotation in this ideal model. This cancellation does not mean the individual molecules are achiral.</p><p><b>(c)</b> \"Clockwise\" requires a direction from which the beam is viewed, and reversing the viewing direction reverses the verbal sense. A distant observer can mirror the molecular drawing, polarization convention, and apparatus while following every parity-even instruction consistently. Optical activity compares a chiral sample with a chosen orientation convention; without transmitting a physical standard or invoking parity-violating physics, it does not select which member of the mirror pair must receive the word \"right.\"</p><p><b>(d)</b> Prepare one enantiomer, polarizer, propagation direction, analyzer, source, and detector geometry. For the parity-transformed trial, use the opposite enantiomer and mirror every physical orientation, including beam path and detector positions. Parity-conserving electromagnetism predicts the correspondingly mirrored rotation: the signed angle reverses when expressed in the original fixed convention, while the complete relation among mirrored sample, propagation direction, and analyzer is unchanged. Residual rotation that fails this mapping suggests incomplete mirroring, contamination, or bias before it suggests new parity violation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for nonsuperposability by proper motions, 1 point for distinguishing chiral state from law, and 1 point for the correct criterion for fundamental parity violation.</li><li><b>(b), 3 points:</b> 1 point for weighting both rotations, 1 point for <i>0<sup>°</sup></i>, and 1 point for interpreting racemic cancellation.</li><li><b>(c), 3 points:</b> 1 point for the viewing-direction ambiguity, 1 point for the mirrored verbal implementation, and 1 point for identifying the need for a shared physical or parity-violating standard.</li><li><b>(d), 3 points:</b> 1 point for replacing the sample by its enantiomer, 1 point for mirroring the complete optical geometry, and 1 point for stating the correspondingly mirrored predicted result.</li></ul><p><b>Acceptable alternatives:</b> Unequal concentrations may be handled with optical rotation proportional to enantiomeric excess. A physically transmitted crystal or glove may be used to remove the ambiguity in part (c), provided it is recognized as a shared chiral object rather than a verbal definition.</p><p><b>Common errors:</b> Calling a racemic mixture nonchiral molecule by molecule, treating clockwise as observer independent, mirroring only the molecular drawing, or claiming that ordinary optical activity alone demonstrates weak-interaction parity violation.</p>"
 },
 "FRQ-11": {
  "page": 33,
  "why": "<p><b>(a)</b> Under an orthogonal transformation <i>R</i>, a polar vector obeys</p><span class=\"fl-display\">\\mathbf v'=R\\mathbf v,</span><p>whereas an axial vector obeys</p><span class=\"fl-display\">\\mathbf a'=(\\det R)R\\mathbf a</span><p>For full inversion <span class=\"fl-inline\">R=-I</span> and <span class=\"fl-inline\">\\det R=-1</span>. Thus <span class=\"fl-inline\">\\mathbf v'=-\\mathbf v</span> while <span class=\"fl-inline\">\\mathbf a'=\\mathbf a</span>. Under proper rotations the determinant is <span class=\"fl-inline\">+1</span> and both types of vectors follow the same rotation matrix.</p><p><b>(b)</b> Multiply the inversion signs of the factors in each contraction.</p><ul><li><span class=\"fl-inline\">\\mathbf r\\cdot\\mathbf p</span> has two polar factors, giving <span class=\"fl-inline\">(-1)(-1)=+1</span>. It is even.</li><li><span class=\"fl-inline\">\\mathbf S\\cdot\\mathbf p</span> has one axial and one polar factor. It changes sign and is a pseudoscalar.</li><li><span class=\"fl-inline\">\\mathbf L\\cdot\\mathbf B</span> has two axial factors, both unchanged. It is even.</li><li><span class=\"fl-inline\">\\mathbf p\\times\\mathbf E</span> is axial. Its dot product with the polar vector <span class=\"fl-inline\">\\mathbf r</span> changes sign, so this triple product is odd.</li></ul><p>All four are rotational scalars; parity supplies the extra distinction.</p><p><b>(c)</b> The cross-product types are</p><span class=\"fl-display\">\\mathbf p\\times \\mathbf E:\\text{ axial},\\quad  \\mathbf E\\times \\mathbf B:\\text{ polar},\\quad  \\mathbf L\\times \\mathbf S:\\text{ axial}.</span><p>For the second product <span class=\"fl-inline\">(-\\mathbf E)\\times\\mathbf B=-(\\mathbf E\\times\\mathbf B)</span>. For the third, both axial inputs are unchanged under inversion, leaving their cross product unchanged as required for an axial vector.</p><p><b>(d)</b> With even coefficients the transformed expression gives <span class=\"fl-inline\">-\\alpha\\mathbf r+\\beta\\mathbf S</span>. A polar force instead requires <span class=\"fl-inline\">-\\alpha\\mathbf r-\\beta\\mathbf S</span>. Agreement for all spins forces <span class=\"fl-inline\">\\beta=0</span>. If <span class=\"fl-inline\">\\beta</span> is a pseudoscalar, it supplies the missing minus sign. For example, a coefficient proportional to an axial background vector dotted with a polar one could produce a covariant term when both background vectors are transformed.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the polar rule, 1 point for the determinant factor in the axial rule, and 1 point for the correct full-inversion behavior.</li><li><b>(b), 3 points:</b> 1 point for both even dot products, 1 point for <b><i>S</i></b> <i>·</i> <b><i>p</i></b> as odd, and 1 point for the triple product as odd with the intermediate cross-product type.</li><li><b>(c), 3 points:</b> 1 point for polar-cross-polar as axial, 1 point for polar-cross-axial as polar, and 1 point for axial-cross-axial as axial.</li><li><b>(d), 3 points:</b> 1 point for identifying the mixed transformation types, 1 point for the parity-invariance conclusion, and 1 point for explaining how a pseudoscalar <i>β</i> makes the second term polar.</li></ul><p><b>Acceptable alternatives:</b> A table of inversion signs earns full credit. Tensor notation using the Levi-Civita symbol is welcome if its orientation character is treated consistently.</p><p><b>Common errors:</b> Calling every cross product axial without checking its inputs, treating spin as polar, declaring every rotational scalar parity-even, or adding polar and axial terms as though the labels described only notation.</p>"
 },
 "FRQ-12": {
  "page": 34,
  "why": "<p><b>(a)</b> Electric charge <i>q</i> is a parity-even scalar. Velocity, electric field, and force are polar:</p><span class=\"fl-display\">\\mathbf v\\mapsto-\\mathbf v,\\quad  \\mathbf E\\mapsto-\\mathbf E,\\quad  \\mathbf F\\mapsto-\\mathbf F.</span><p>The magnetic field is axial, so <b><i>B</i></b> <i>maps to</i> <b><i>B</i></b>. Consequently</p><span class=\"fl-display\">q(\\mathbf E+\\mathbf v\\times \\mathbf B)\\mapsto q[-\\mathbf E+(-\\mathbf v)\\times \\mathbf B]=-q(\\mathbf E+\\mathbf v\\times \\mathbf B),</span><p>which has the required polar-force transformation.</p><p><b>(b)</b> The magnetic part is</p><span class=\"fl-display\">\\mathbf v\\times \\mathbf B=(3,0,0)\\times(0,0,2)=(0,-6,0).</span><p>Adding the electric field and multiplying by <i>q=1</i> gives</p><span class=\"fl-display\">\\mathbf F=(0,4,0)+(0,-6,0)=(0,-2,0).</span><p>The numerical components are in the force unit implied by the stated consistent unit system.</p><p><b>(c)</b> The parity-transformed data are</p><span class=\"fl-display\">\\mathbf E'=(0,-4,0),\\quad  \\mathbf v'=(-3,0,0),\\quad  \\mathbf B'=(0,0,2).</span><p>Then</p><span class=\"fl-display\">\\mathbf v'\\times \\mathbf B'=(0,6,0)</span><p>and</p><span class=\"fl-display\">\\mathbf F'=(0,-4,0)+(0,6,0)=(0,2,0).</span><p>This is exactly <i>-</i> <b><i>F</i></b>, the parity transform of the original polar force.</p><p><b>(d)</b> For the complete reflected experiment, the current density and the magnetic field satisfy different rules,</p><span class=\"fl-display\">\\mathbf j'(\\mathbf r)=-\\mathbf j(-\\mathbf r),\\qquad</span><span class=\"fl-display\">\\mathbf B'(\\mathbf r)=\\mathbf B(-\\mathbf r).</span><p>The field has the same sign at corresponding points. Its value at a fixed point in a nonuniform field may change. The original sources can stay in place only if they already realize the required transformed configuration. For the data above, keeping the electric field unchanged would give a <span class=\"fl-inline\">y</span> force of <span class=\"fl-inline\">4+6=10</span> instead of <span class=\"fl-inline\">2</span>.</p><p>First map the fields at paired points before comparing trajectories. Then swap detector channels and repeat to separate a channel bias from a reproducible force asymmetry.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for <i>q</i> and the polar quantities, 1 point for axial <b><i>B</i></b>, and 1 point for showing the whole right side transforms as a polar vector.</li><li><b>(b), 3 points:</b> 1 point for the cross product, 1 point for adding <b><i>E</i></b>, and 1 point for <b><i>F</i></b> <i>=(0,-2,0)</i>.</li><li><b>(c), 3 points:</b> 1 point for the transformed inputs, 1 point for the new cross product, and 1 point for <b><i>F</i></b> <i>'=(0,2,0)=-</i> <b><i>F</i></b>.</li><li><b>(d), 3 points:</b> 1 point for identifying the incomplete transformation, 1 point for one full-apparatus reversal, and 1 point for an independent detector or source control.</li></ul><p><b>Acceptable alternatives:</b> SI values with a physically chosen <i>q,</i> <b><i>v</i></b> <i>,</i> <b><i>E</i></b> <i>,</i> <b><i>B</i></b> are acceptable. A single-plane reflection may replace full inversion if followed through with the corresponding orthogonal matrix.</p><p><b>Common errors:</b> Reversing <b><i>B</i></b> under parity, reversing electric charge, leaving <b><i>E</i></b> fixed, evaluating <b><i>B</i></b> <i>×</i> <b><i>v</i></b> instead of <b><i>v</i></b> <i>×</i> <b><i>B</i></b>, or calling a partial trajectory reflection a mirror of the entire experiment.</p>"
 },
 "FRQ-13": {
  "page": 36,
  "why": "<p><b>(a)</b> Parity-even rules relate every permitted construction to an equally permitted mirror construction. Geometry can specify lengths, angles, perpendicular lines, and cyclic sequences, but a remote builder may reflect every diagram and replace every orientation convention consistently. Mechanics and electromagnetism then predict correspondingly mirrored outcomes. Because neither implementation violates the instructions, a verbal algorithm using only those laws cannot select one member of the pair as the absolute \"right.\"</p><p><b>(b)</b> The proposed rule \"wind the coil according to the right-hand rule and call the emerging-field end north\" contains the answer in its premise. A distant builder who uses the left-hand mirror rule and mirrors the north-south labeling obtains a self-consistent electromagnetic apparatus. Current is polar in its spatial direction, while magnetic field is axial; their transformation properties make the complete electromagnetic relation parity-even. A convention chained to another convention cannot create an absolute handedness.</p><p><b>(c)</b> A spoken recipe transmits no chiral physical object, so the mirror ambiguity remains. A transported right-handed glove supplies a shared chiral standard: the receiver can compare objects directly with that sample. Circularly polarized light can also carry handedness physically when both its propagation direction and polarization rotation are specified and received as an actual signal. The latter two do not derive handedness from parity-even words alone; they transmit oriented physical states across the separation.</p><p><b>(d)</b> First agree on the isotope and on an ordinary matter sample. Polarize its nuclei and compare electron counts along and opposite the nuclear spin <span class=\"fl-inline\">\\mathbf J</span>. Under a mirror transformation the spin is axial and the electron momentum <span class=\"fl-inline\">\\mathbf p_e</span> is polar, so</p><span class=\"fl-display\">\\mathbf J\\cdot\\mathbf p_e\\longmapsto-\\mathbf J\\cdot\\mathbf p_e.</span><p>A measured preference for one sign selects one of the two mirror procedures. For example, both observers can use the preferred emission side of the same polarized beta decay to label the sense of a specified coil winding. This transmits a convention through a reproducible asymmetry in the weak interaction. Using antimatter at one end would change the comparison.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the existence of two mirrored implementations, 1 point for explaining why parity-even predictions remain consistent, and 1 point for the impossibility of selecting one by words alone.</li><li><b>(b), 3 points:</b> 1 point for spotting the circular use of the right-hand rule, 1 point for the mirrored pole convention, and 1 point for correct polar-axial electromagnetic reasoning.</li><li><b>(c), 3 points:</b> 1 point for the spoken recipe remaining ambiguous, 1 point for the glove as a shared sample, and 1 point for the physically transmitted light state with propagation direction.</li><li><b>(d), 3 points:</b> 1 point for axial spin and polar momentum, 1 point for the parity-odd correlation, and 1 point for an operational weak-decay procedure.</li></ul><p><b>Acceptable alternatives:</b> A chiral crystal, molecule, or image can replace the glove if it is physically transmitted. Another established parity-violating weak process may replace cobalt beta decay.</p><p><b>Common errors:</b> Treating a map direction or geographic north as universal handedness, omitting the viewing direction of circular polarization, believing a right-hand rule proves itself, or claiming geometry becomes inconsistent in the mirrored implementation.</p>"
 },
 "FRQ-14": {
  "page": 37,
  "why": "<p><b>(a)</b> For zero orbital angular momentum, the orbital parity factor is <i>+1</i>. The product of intrinsic pion parities is therefore</p><span class=\"fl-display\">\\pi _{2\\pi}=(-1)^2=+1,\\quad \\pi _{3\\pi}=(-1)^3=-1.</span><p>The two final states have opposite parity under the assumptions stated in the problem.</p><p><b>(b)</b> Mass and lifetime evidence suggested that the two decay modes came from one parent species. If parity were conserved, a parent in a definite parity state could not decay through the same parity-conserving interaction into both a <i>+1</i> and a <i>-1</i> final state under the stated orbital conditions. Treating the modes as different particles resolved parity but made their near-identical properties mysterious; treating them as one particle required abandoning universal parity conservation in these weak decays.</p><p><b>(c)</b> Lee and Yang separated widespread expectation from direct evidence. Parity had been tested successfully in strong and electromagnetic phenomena, but the weak interaction had not been subjected to comparably decisive mirror tests. The valid conclusion was domain-specific: evidence supported parity where it had been measured, not automatically in every interaction. The next scientific step was a targeted weak-decay experiment rather than another aesthetic argument.</p><p><b>(d)</b> The historical theta and tau modes are decay channels of the same charged kaon. Weak interactions violate parity, so one parent can feed final states of opposite parity. The episode demonstrates that a regularity can look universal when observations cover only a limited domain. Symmetry claims must name the interaction, observable, and experimental reach; anomalies are invitations to test the premise, not merely to multiply unseen entities.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the orbital assumption, 1 point for <i>+1</i> for two pions, and 1 point for <i>-1</i> for three pions.</li><li><b>(b), 3 points:</b> 1 point for the same-parent evidence, 1 point for the parity-conservation contradiction, and 1 point for clearly stating the two historical alternatives.</li><li><b>(c), 3 points:</b> 1 point for the strong/electromagnetic evidence, 1 point for the missing weak test, and 1 point for the domain-limited methodological conclusion.</li><li><b>(d), 3 points:</b> 1 point for charged-kaon identification, 1 point for weak parity violation as the resolution, and 1 point for the general lesson about testing extrapolated symmetries.</li></ul><p><b>Acceptable alternatives:</b> More detailed orbital-parity accounting is acceptable if it reduces to the stated <i>L=0</i> result. Historical particle notation may use <i>θ<sup>+</sup></i>, <i>τ<sup>+</sup></i>, and <i>K<sup>+</sup></i>.</p><p><b>Common errors:</b> Assigning the same parity to two and three pions, forgetting the problem's orbital assumption, saying the strong interaction caused the puzzle, or claiming that equal mass alone logically proves particle identity without the accompanying lifetime and decay evidence.</p>"
 },
 "FRQ-15": {
  "page": 38,
  "why": "<p><b>(a)</b> A proper rotation <span class=\"fl-inline\">R</span> takes both vectors to their rotated values and preserves their dot product since <span class=\"fl-inline\">R^{\\mathsf T}R=I</span>. Under parity the axial spin stays fixed and the polar momentum reverses,</p><span class=\"fl-display\">\\mathbf J\\cdot \\mathbf p_e\\mapsto \\mathbf J\\cdot (-\\mathbf p_e)=-\\mathbf J\\cdot \\mathbf p_e.</span><p>It is therefore a pseudoscalar. With no additional parity-odd factor, parity conservation would require the coefficient <i>A</i> of <i>cosθ</i> to vanish.</p><p><b>(b)</b> At <i>θ=0</i>, <i>cosθ=1</i>; at <i>θ=π</i>, <i>cosθ=-1</i>. Thus</p><span class=\"fl-display\">\\frac{W(0)}{W(\\pi )}=\\frac{1+A}{1-A}=\\frac{1-0.360}{1+0.360}=\\frac{0.640}{1.360}=0.4706.</span><p>Emission along the spin is less than half as likely as emission opposite the spin in this two-direction comparison. The negative <i>A</i> therefore favors momentum antiparallel to <b><i>J</i></b>.</p><p><b>(c)</b> The forward-backward asymmetry is</p><span class=\"fl-display\">\\mathcal A=\\frac{(1+A)-(1-A)}{(1+A)+(1-A)}=\\frac{2A}2=A=-0.360.</span><p>The normalization <i>W<sub>0</sub></i> cancels, which makes the ratio useful experimentally.</p><p><b>(d)</b> Reverse the nuclear polarization with the detectors and electronics in place. In fixed laboratory channels a genuine spin correlation interchanges the high and low rates. A fixed efficiency difference stays with its detector. Next swap detectors at the same polarization and repeat the two orientations. An effect that follows a particular channel indicates a gain or acceptance problem.</p><p>If reversing polarization also changes the magnetic field, charged-particle deflection can mimic the signal. Repeat the field sequence with an unpolarized source and measure the field-dependent change in acceptance. Compare against those control counts before interpreting a residual asymmetry.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for rotational-scalar reasoning, 1 point for the parity sign, and 1 point for the requirement <i>A=0</i> under parity conservation.</li><li><b>(b), 3 points:</b> 1 point for evaluating both directions, 1 point for <i>0.4706</i>, and 1 point for interpreting emission opposite the spin as favored.</li><li><b>(c), 3 points:</b> 1 point for the asymmetry expression, 1 point for cancellation to <i>A</i>, and 1 point for <i>-0.360</i> with correct sign.</li><li><b>(d), 3 points:</b> 1 point for polarization reversal, 1 point for detector exchange or rotation, and 1 point for an unpolarized or magnetic-systematics control.</li></ul><p><b>Acceptable alternatives:</b> Integrated hemisphere asymmetries may replace the two-angle asymmetry if calculated from the stated distribution. A likelihood fit for <i>A</i> is acceptable when the sign behavior under reversals is described.</p><p><b>Common errors:</b> Treating spin as polar, changing both <b><i>J</i></b> and <b><i>p</i></b><i><sub>e</sub></i> under parity, inverting the ratio in part (b), losing the negative sign, or reversing a magnetic field without tracking how it changes particle trajectories and detector acceptance.</p>"
 },
 "FRQ-16": {
  "page": 39,
  "why": "<p><b>(a)</b> Helicity is the spin projection along momentum,</p><span class=\"fl-display\">h=\\frac{\\mathbf S\\cdot \\mathbf p}{|\\mathbf p|}</span><p>Spin is axial and is unchanged under parity, while momentum is polar and changes sign. The numerator therefore reverses and the positive denominator does not:</p><span class=\"fl-display\">h\\mapsto-h.</span><p>Helicity is parity-odd. This statement concerns spatial inversion, not an arbitrary proper rotation of both vectors.</p><p><b>(b)</b> For collinear velocities, the observer measures</p><span class=\"fl-display\">v'=\\frac{v-u}{1-vu/c^2}=\\frac{0.800c-0.900c}{1-(0.800)(0.900)}=\\frac{-0.100c}{0.280}=-0.357c.</span><p>The observer has overtaken the massive particle, so its momentum points along <i>-x</i>. For a collinear boost, the spin projection retains its original <i>+x</i> orientation in this setup. The spin-momentum projection changes sign, and the observer assigns the opposite helicity. This demonstrates that helicity of a massive particle is not invariant under all proper Lorentz boosts.</p><p><b>(c)</b> For an ideal massless particle, <i>v=c</i>. Any subluminal observer has</p><span class=\"fl-display\">v'=\\frac{c-u}{1-u/c}=c.</span><p>No inertial observer can overtake it and reverse its momentum direction. Consequently massless-particle helicity is invariant under proper, orthochronous Lorentz transformations, although parity would still map one helicity to the opposite if the mirror state exists.</p><p><b>(d)</b> Helicity is the spin projection along momentum. Chirality refers to the components of a Dirac field selected by <span class=\"fl-inline\">P_L=(1-\\gamma^5)/2</span> and <span class=\"fl-inline\">P_R=(1+\\gamma^5)/2</span>. For a massive fermion, a boost can change the observed helicity, and a helicity eigenstate generally contains both chiral components.</p><p>The ordinary weak charged current couples to the left-chiral fermion field. In the massless limit this field annihilates negative-helicity particles and creates positive-helicity antiparticles. At energies large compared with the rest energy these helicities dominate, with opposite-helicity contributions suppressed by the mass.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the helicity definition, 1 point for axial spin and polar momentum, and 1 point for <i>h maps to -h</i> under parity.</li><li><b>(b), 3 points:</b> 1 point for the relativistic velocity formula, 1 point for <i>v'=-0.357c</i>, and 1 point for explaining the momentum and helicity reversal.</li><li><b>(c), 3 points:</b> 1 point for the impossibility of a superluminal observer, 1 point for <i>v'=c</i>, and 1 point for the proper-Lorentz helicity conclusion.</li><li><b>(d), 3 points:</b> 1 point for distinguishing projection from field representation, 1 point for the qualified ultrarelativistic relation, and 1 point for the correct chiral weak-interaction statement.</li></ul><p><b>Acceptable alternatives:</b> A rapidity argument may replace velocity addition. More advanced spinor language using <span class=\"fl-inline\">\\gamma^5</span> projectors is acceptable if it preserves the massive-versus-massless qualification.</p><p><b>Common errors:</b> Using Galilean subtraction to get <i>-0.100c</i>, claiming no observer can overtake a massive particle, treating a boost as parity, or saying helicity and chirality are exactly identical for a massive fermion.</p>"
 },
 "FRQ-17": {
  "page": 40,
  "why": "<p><b>(a)</b> An antiparticle has the same mass and spin magnitude as its partner. The relevant additive internal quantum numbers have opposite signs. The neutron has valence quarks <span class=\"fl-inline\">udd</span> and baryon number <span class=\"fl-inline\">+1</span>, while the antineutron has <span class=\"fl-inline\">\\bar u\\bar d\\bar d</span> and baryon number <span class=\"fl-inline\">-1</span>. Both have zero electric charge. A neutron–antineutron pair can annihilate into mesons with zero total baryon number. Two neutrons have baryon number <span class=\"fl-inline\">+2</span> and cannot do this by the strong interaction.</p><p><b>(b)</b> With both particles initially at rest, the available center-of-mass energy is their total rest energy:</p><span class=\"fl-display\">E_{\\mathrm{available}}=2m_p c^2=2(938\\,\\mathrm{MeV})=1876\\,\\mathrm{MeV}=1.876\\,\\mathrm{GeV}.</span><p>Converting to joules,</p><span class=\"fl-display\">E=(1.876\\times10^9\\,\\mathrm{eV})(1.602\\times10^{-19}\\,\\mathrm{J/eV})=3.005\\times10^{-10}\\,\\mathrm{J}.</span><p>To three significant figures, <i>E=3.01×10<sup>−10</sup> J</i>. The energy appears as rest energy and kinetic energy of allowed final particles while momentum and all conserved quantum numbers also balance.</p><p><b>(c)</b> <i>C</i> replaces particles by antiparticles and transforms internal charges and fields. <i>P</i> reverses spatial orientation. <i>CP</i> performs both. <i>CPT</i> additionally reverses time and all time-odd quantities. Weak interactions violate <i>P</i>, and experiments have established that <i>CP</i> is also violated in kaon and other systems. Under the broad assumptions of local Lorentz-invariant quantum field theory with the usual quantum structure, CPT is expected to be exact and is tested stringently; this does not imply that <i>C</i>, <i>P</i>, <i>T</i>, or <i>CP</i> is separately exact.</p><p><b>(d)</b> Antihydrogen atoms have been produced, trapped, and spectroscopically studied, so the historical claim that antiatoms did not yet exist is obsolete. CP violation is relevant to the broad conditions for generating a matter-antimatter asymmetry, but the experimentally known Standard Model CP violation does not by itself give a complete quantitative account of the observed cosmic imbalance. Baryogenesis also requires nonequilibrium dynamics and baryon-number-changing physics in the general Sakharov framework, and the needed mechanism remains an active research problem.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for full internal-quantum-number correspondence, 1 point for the neutral neutron-antineutron example, and 1 point for distinguishing the pair from two neutrons.</li><li><b>(b), 3 points:</b> 1 point for <i>1876 MeV=1.876 GeV</i>, 1 point for the electronvolt-to-joule conversion, and 1 point for <i>3.01×10<sup>−10</sup> J</i> with a conservation interpretation.</li><li><b>(c), 3 points:</b> 1 point for distinguishing the four operations, 1 point for the observed <i>P</i> and <i>CP</i> violations, and 1 point for the qualified CPT statement.</li><li><b>(d), 3 points:</b> 1 point for modern antihydrogen status, 1 point for rejecting a complete CP-only explanation, and 1 point for naming additional baryogenesis conditions or the open-problem status.</li></ul><p><b>Acceptable alternatives:</b> More precise current proton mass data may be used if the rounding is shown. Neutral mesons may replace the neutron example. A careful statement of the CPT theorem's assumptions at a more advanced level earns full credit.</p><p><b>Common errors:</b> Assigning negative mass to antimatter, obtaining <i>938 MeV</i> instead of twice that energy, treating <i>CP</i> as exact, inferring separate <i>T</i> symmetry from CPT without considering <i>CP</i>, or claiming known CP violation automatically solves cosmology.</p>"
 },
 "FRQ-18": {
  "page": 41,
  "why": "<p><b>(a)</b> The full spread is</p><span class=\"fl-display\">\\Delta E_{\\mathrm{spread}}=(8.010-7.992)\\,\\mathrm{MeV}=0.018\\,\\mathrm{MeV}=18\\,\\mathrm{keV}.</span><p>Relative to the symmetric reference scale,</p><span class=\"fl-display\">\\frac{\\Delta E_{\\mathrm{spread}}}{E_0}=\\frac{0.018}{8.000}=2.25\\times10^{-3}=0.225\\%.</span><p>The dominant <i>8 MeV</i> scale is much larger than the multiplet splitting.</p><p><b>(b)</b> The shifts from <i>E<sub>0</sub></i> are</p><span class=\"fl-display\">\\delta E_1=-0.008\\,\\mathrm{MeV}=-8\\,\\mathrm{keV},</span><span class=\"fl-display\">\\delta E_2=+0.004\\,\\mathrm{MeV}=+4\\,\\mathrm{keV},</span><span class=\"fl-display\">\\delta E_3=+0.010\\,\\mathrm{MeV}=+10\\,\\mathrm{keV}.</span><p>The largest absolute fractional shift is</p><span class=\"fl-display\">\\frac{0.010}{8.000}=1.25\\times10^{-3}=0.125\\%.</span><p>These shifts are small relative to the specified reference scale, consistent with an approximate classification. To claim the splitting has been resolved experimentally, compare the differences with measurement uncertainties. The energies alone give no error estimates.</p><p><b>(c)</b> Separate the strong Hamiltonian in the symmetry limit from the interactions that split the group,</p><span class=\"fl-display\">H=H_0+\\varepsilon H_1</span><p>The states of the multiplet have a common eigenvalue of <span class=\"fl-inline\">H_0</span>. First diagonalize <span class=\"fl-inline\">H_1</span> <b>within this degenerate subspace</b>. For each resulting normalized state <span class=\"fl-inline\">|a\\rangle</span> the first-order shift is</p><span class=\"fl-display\">\\delta E_a\\approx\\varepsilon\\langle a|H_1|a\\rangle.</span><p>For example, an off-diagonal coupling <span class=\"fl-inline\">b</span> between two degenerate levels can give shifts <span class=\"fl-inline\">\\pm\\varepsilon|b|</span> even when both original diagonal entries of <span class=\"fl-inline\">H_1</span> are zero. Using the eigenvectors of the perturbation accounts for this splitting. The multiplet remains useful as a group when its energy corrections and mixing with distant levels are small.</p><p><b>(d)</b> Electromagnetic interactions distinguish charged protons from neutral neutrons, and the unequal up- and down-quark masses break isospin even with electromagnetism removed. One strategy compares several members of mirror or isobaric multiplets, models and subtracts Coulomb contributions, and looks for residual systematic splitting. A more fundamental computational comparison can evaluate the same quantities in lattice calculations with electromagnetism switched off and with <i>m<sub>u</sub>=m<sub>d</sub></i>, then restore each breaking source separately.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for <i>0.018 MeV=18 keV</i>, 1 point for <i>2.25×10<sup>−3</sup></i>, and 1 point for <i>0.225%</i> with scale interpretation.</li><li><b>(b), 3 points:</b> 1 point for all three signed shifts, 1 point for the <i>10 keV</i> maximum, and 1 point for <i>0.125%</i> and the approximate-symmetry conclusion.</li><li><b>(c), 3 points:</b> 1 point for symmetric <i>H<sub>0</sub></i>, 1 point for perturbative splitting by <i>ε H<sub>1</sub></i>, and 1 point for explaining why classifications survive and deviations carry information.</li><li><b>(d), 3 points:</b> 1 point for electromagnetic breaking, 1 point for up-down quark-mass breaking, and 1 point for a comparison that can separate their contributions.</li></ul><p><b>Acceptable alternatives:</b> A root-mean-square splitting may supplement the full spread if clearly defined. Experimental mirror-nucleus comparisons or controlled theoretical calculations are both acceptable separation strategies.</p><p><b>Common errors:</b> Dividing by <i>0.018 MeV</i> instead of <i>E<sub>0</sub></i>, confusing the total spread with the largest shift, calling an approximate symmetry exact, or attributing every proton-neutron difference solely to electric charge.</p>"
 },
 "FRQ-19": {
  "page": 43,
  "why": "<p><b>(a)</b> With <i>h=0</i>,</p><span class=\"fl-display\">\\frac{dV}{d\\phi }=4\\lambda \\phi (\\phi ^2-v^2)</span><p>The stationary points are <i>φ=0</i> and <i>φ=± v</i>. The second derivative is</p><span class=\"fl-display\">\\frac{d^2V}{d\\phi ^2}=4\\lambda (3\\phi ^2-v^2)</span><p>At <i>φ=0</i>, it is <i>-4λ v<sup>2</sup>&lt;0</i>, so the origin is a local maximum. At <i>φ=± v</i>, it is <i>8λ v<sup>2</sup>&gt;0</i>, so both are minima.</p><p><b>(b)</b> At <span class=\"fl-inline\">h=0</span> the potential is invariant under <span class=\"fl-inline\">\\phi\\mapsto-\\phi</span>. A state localized at the classical minimum <span class=\"fl-inline\">+v</span> is exchanged with one at <span class=\"fl-inline\">-v</span>. Neither minimum is individually invariant. Since <span class=\"fl-inline\">V(\\pm v)=0</span> and <span class=\"fl-inline\">V(0)=\\lambda v^4</span>, the barrier height is</p><span class=\"fl-display\">\\Delta V_{\\mathrm{barrier}}=\\lambda  v^4=0.800\\,\\mathrm{J}.</span><p>This is spontaneous breaking: the law is symmetric and the state selects a sign.</p><p><b>(c)</b> Evaluating at the unperturbed minima is sufficient to first order in small <i>h</i>:</p><span class=\"fl-display\">V(+v)=-hv,\\quad  V(-v)=+hv.</span><p>Therefore</p><span class=\"fl-display\">V(-v)-V(+v)=2hv.</span><p>For <i>hv=0.0300 J</i>,</p><span class=\"fl-display\">V(-v)-V(+v)=0.0600\\,\\mathrm{J}.</span><p>For <span class=\"fl-inline\">h&gt;0</span> the positive minimum lies lower. To see why evaluating at the original minima works, write <span class=\"fl-inline\">\\phi=\\pm v+\\delta</span>. Linearizing <span class=\"fl-inline\">V'=0</span> gives <span class=\"fl-inline\">8\\lambda v^2\\delta\\simeq h</span>. The displacement is first order in <span class=\"fl-inline\">h</span>, but the untilted energy was stationary there. Its correction begins at order <span class=\"fl-inline\">\\delta^2</span>, and the tilt changes by <span class=\"fl-inline\">-h\\delta</span>, also second order.</p><p><b>(d)</b> The term <i>-hφ</i> is explicitly nonsymmetric under <i>φ maps to -φ</i>, so a prescribed nonzero <i>h</i> is explicit breaking. Choosing one of the degenerate minima when <i>h=0</i> is spontaneous breaking. A residual external field acts like a nonzero <i>h</i> and can bias what might otherwise look spontaneous; it must be measured or extrapolated away. Exact degeneracy of the <i>± v</i> minima is evidence that the underlying <i>h=0</i> law retains the symmetry even though either realized state does not.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the first derivative and all stationary points, 1 point for the second derivative, and 1 point for correctly classifying the maximum and minima.</li><li><b>(b), 3 points:</b> 1 point for the <i>Z<sub>2</sub></i> symmetry, 1 point for law-state distinction and spontaneous selection, and 1 point for the <i>0.800 J</i> barrier.</li><li><b>(c), 3 points:</b> 1 point for the two first-order energies, 1 point for the difference <i>2hv</i>, and 1 point for <i>0.0600 J</i> with the lower minimum identified.</li><li><b>(d), 3 points:</b> 1 point for explicit <i>h</i>, 1 point for spontaneous selection at <i>h=0</i>, and 1 point for correctly interpreting residual fields and exact degeneracy.</li></ul><p><b>Acceptable alternatives:</b> Solving perturbatively for the shifted minima earns full credit if the first-order energy difference is unchanged. A ferromagnet with applied field may be used as an analogy in part (d).</p><p><b>Common errors:</b> Calling <i>φ=0</i> a minimum, forgetting the factor <i>2</i> in the energy splitting, describing the <i>h</i> term as spontaneous, or inferring law-level asymmetry merely because one experimental run selects <i>+v</i>.</p>"
 },
 "FRQ-20": {
  "page": 45,
  "why": "<p><b>(a)</b> Insert <span class=\"fl-inline\">P^\\dagger P=I</span> on both sides of the operator and use <span class=\"fl-inline\">P|i\\rangle=\\pi_i|i\\rangle</span>, <span class=\"fl-inline\">P|f\\rangle=\\pi_f|f\\rangle</span> and <span class=\"fl-inline\">POP^\\dagger=\\pi_O O</span>. The parity eigenvalues are real, so the resulting factors give</p><span class=\"fl-display\">\\langle f|O|i\\rangle\\mapsto\\pi_f\\pi_O\\pi_i\\langle f|O|i\\rangle</span><p>Here</p><span class=\"fl-display\">\\pi _f\\pi _O\\pi _i=(+1)(-1)(+1)=-1.</span><p>Inserting two identities preserves the value of the matrix element. With the product of signs above this implies</p><span class=\"fl-display\">\\langle f|O|i\\rangle=-\\langle f|O|i\\rangle,</span><p>so <span class=\"fl-inline\">\\langle f|O|i\\rangle=0</span>. This selection rule forbids the transition through the odd operator between these two even states. It leaves open a transition through an even operator.</p><p><b>(b)</b> For equal phase space and normalization, rates are proportional to squared amplitude magnitude. Therefore</p><span class=\"fl-display\">\\frac{\\Gamma_{\\mathrm{forbidden}}}{\\Gamma_{\\mathrm{reference}}}=\\left|\\frac{\\mathcal M_{\\mathrm{small}}}{\\mathcal M_{\\mathrm{ref}}}\\right|^2=(0.020)^2=4.0\\times10^{-4}.</span><p>This is <i>0.040%</i>. A small symmetry-breaking amplitude produces an even smaller rate, illustrating why precision measurements are valuable.</p><p><b>(c)</b> First define parity as the operation and transform the complete source, spin preparation, momentum analysis, external fields, and detector geometry. Classify <b><i>S</i></b> as axial and <b><i>p</i></b> as polar, so the claimed average should reverse sign. Check whether magnetic fields, beam polarization, target chirality, or boundaries already supply a pseudoscalar. Calibrate acceptance with unpolarized states, swap opposing detectors, reverse spin without changing electronics, rotate the apparatus by proper rotations, and repeat with interaction channels in which parity violation should be absent. Demonstrate that the sign follows the physical correlation rather than a named channel. Only after these controls should a persistent effect be assigned to the tested interaction's domain.</p><p><b>(d)</b> A continuous symmetry supplies infinitesimal generators and, through Noether's theorem, conservation laws and currents. A discrete symmetry such as parity instead classifies states, constrains correlations, and produces selection rules. An approximate symmetry organizes dominant structure while its small splittings measure weaker terms. Explicit breaking identifies a nonsymmetric term or external source in the governing description. Spontaneous breaking reveals that a symmetric law has multiple equivalent states and the realized state selects one. Together, these cases turn symmetry into both a compression tool and a diagnostic: success predicts relations, while the detailed pattern of failure identifies new interactions, environments, or histories.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the parity-factor product, 1 point for obtaining the minus sign, and 1 point for the zero-matrix-element selection rule.</li><li><b>(b), 3 points:</b> 1 point for rate proportional to amplitude squared, 1 point for <i>4.0×10<sup>−4</sup></i>, and 1 point for <i>0.040%</i> with interpretation.</li><li><b>(c), 3 points:</b> 1 point for transforming the complete object and classifying the pseudoscalar, 1 point for identifying environmental or detector confounders, and 1 point for at least two decisive reversal or null controls tied to interaction domain.</li><li><b>(d), 3 points:</b> 1 point for continuous and discrete roles, 1 point for approximate and explicit breaking, and 1 point for spontaneous breaking plus a coherent statement of what each teaches.</li></ul><p><b>Acceptable alternatives:</b> An amplitude-level commutator proof may replace the parity-eigenvalue argument. A concrete beta-decay, scattering, or molecular experiment may be used for the audit if all requested control categories are addressed.</p><p><b>Common errors:</b> Applying Noether's one-parameter argument directly to parity, forgetting to square the amplitude ratio, declaring every nonzero pseudoscalar fundamental without transforming the apparatus, or using \"broken symmetry\" without distinguishing a breaking term from an asymmetric state.</p>"
 }
});
