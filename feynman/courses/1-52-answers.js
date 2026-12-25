Feynman.add('1-52', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>A symmetry relates transformed states and transformed predictions consistently; it need not leave every coordinate or particular state numerically unchanged.</p><p><b>Reasoning path:</b> Begin with an operation <i>G</i>, not an impression of visual balance. Apply the prediction rule before and after <i>G</i>. If those routes agree for every allowed state in the stated domain, the law is symmetric even when one chosen state is not.</p><p><b>Transfer check:</b> Write the covariance test <i>P(GS)=GP(S)</i>, where <i>P</i> is the prediction rule.</p>",
  "other": {
   "B": "<p>Individual states may be asymmetric even when the law is symmetric.</p>",
   "C": "<p>Components generally transform; invariant relations are the relevant content.</p>",
   "D": "<p>Translations, reflections, time reversal, phase changes, and internal operations can also be symmetries.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>The active picture moves the state or apparatus, whereas a passive rotation relabels one unchanged physical arrangement with new coordinate axes.</p><p><b>Reasoning path:</b> The algebra may look identical in active and passive descriptions, which is why the physical question matters. An active map produces a new arrangement relative to fixed axes; a passive map produces new components for the same arrangement.</p><p><b>Transfer check:</b> Ask whether the apparatus moved relative to the grid or the grid was merely redrawn.</p>",
  "other": {
   "A": "<p>That describes the passive interpretation.</p>",
   "B": "<p>Scalars are invariant under proper rotation even though the state is actively rotated.</p>",
   "D": "<p>The distinction is used throughout classical and quantum physics.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>Translation changes position but not velocity or acceleration, so the equation <span class=\"fl-inline\">m\\ddot{\\mathbf r}=\\mathbf0</span> retains its form.</p><p><b>Reasoning path:</b> Spatial homogeneity says that an absolute origin cannot appear in the free-particle law. The translated path has different positions but identical first and second derivatives, so solution status, rather than pointwise equality, is the invariant.</p><p><b>Transfer check:</b> Differentiate <b><i>r</i></b> <i>+</i> <b><i>a</i></b> twice and verify that no additional acceleration appears.</p>",
  "other": {
   "A": "<p>Mass is unchanged and need not vanish.</p>",
   "B": "<p>The positions differ by <b><i>a</i></b>; it is the allowed-solution set that is invariant.</p>",
   "C": "<p>A constant displacement has no time derivatives and supplies no force.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Time homogeneity concerns the rule applied to equivalent preparations, not equality between a system now and its later evolved state.</p><p><b>Reasoning path:</b> Shift the preparation time of the entire experiment while preserving its age and environment. The survival curve as a function of elapsed time is reproduced. Comparing different ages instead tests evolution, not homogeneity of time.</p><p><b>Transfer check:</b> Compare two identically prepared samples begun on different dates, not one sample at two ages.</p>",
  "other": {
   "A": "<p>The decay probability depends on elapsed time even though the law has no preferred calendar date.</p>",
   "C": "<p>That would confuse invariance of the law with stationarity of one observable.</p>",
   "D": "<p>The state changes under a fixed law; no changing law is required.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>All vectors of equal magnitude are connected by proper rotations, so a scalar interaction may be any function of the magnitude but not of an unreferenced direction.</p><p><b>Reasoning path:</b> A proper rotation can carry any vector of fixed length into any other direction. Therefore an isolated scalar potential cannot distinguish the coordinate components of <b><i>r</i></b>; only rotation-invariant combinations such as <i>|</i> <b><i>r</i></b> <i>|</i> may remain.</p><p><b>Transfer check:</b> Replace <b><i>r</i></b> by <i>R</i> <b><i>r</i></b> and use <i>| R</i> <b><i>r</i></b> <i>|=|</i> <b><i>r</i></b> <i>|</i>.</p>",
  "other": {
   "A": "<p>Selecting <i>x</i> introduces a preferred direction unless another physical vector is present.</p>",
   "C": "<p>A proper rotation can change that component while preserving the separation magnitude.</p>",
   "D": "<p>A physical scalar cannot depend on arbitrary labels alone.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>A uniform inertial change must be applied to the complete experimental situation; the physical laws then retain the same Lorentz-covariant form.</p><p><b>Reasoning path:</b> Feynman's qualification about moving all relevant surroundings is essential. Relative motion inside the apparatus can create Doppler shifts or changed collisions, while common constant velocity merely changes inertial frame and preserves Lorentz-covariant laws.</p><p><b>Transfer check:</b> Ask whether any component has acquired motion relative to the others; if not, compare the laws in the two inertial frames.</p>",
  "other": {
   "A": "<p>That changes the relative motion inside the experiment rather than transforming the complete setup.</p>",
   "B": "<p>Rotation is accelerated motion and produces detectable centrifugal and Coriolis effects.</p>",
   "D": "<p>Acceleration is locally detectable and is not the stated constant-velocity symmetry.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 5,
  "why": "<p>Identical particles share the same intrinsic properties. Their quantum state may acquire the symmetry behavior required for bosons or fermions, but an arbitrary name tag is not observable.</p><p><b>Reasoning path:</b> Do not confuse exchange invariance of observable physics with pointwise invariance of a wave function. Bosonic and fermionic exchange rules differ, yet neither allows an experiment to reveal which arbitrary label was permanently attached to an identical quantum.</p><p><b>Transfer check:</b> Swap only arbitrary particle labels and check whether any measurable probability changes.</p>",
  "other": {
   "B": "<p>Identical intrinsic properties do not require identical positions or trajectories.</p>",
   "C": "<p>Identical particles can interact strongly; identity constrains labeling and quantum states, not interaction strength.</p>",
   "D": "<p>Two-particle states contain two quanta even though no permanent intrinsic label distinguishes them.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Approximate symmetry organizes dominant behavior while controlled corrections measure weaker interactions or parameter differences.</p><p><b>Reasoning path:</b> An approximate symmetry is useful precisely because it separates scales. Solve the symmetric dominant problem first, then treat the smaller term as a controlled correction. Measured departures can reveal the strength and transformation character of that correction.</p><p><b>Transfer check:</b> Look for a decomposition <i>H=H<sub>0</sub>+ε H<sub>1</sub></i> with small <i>ε</i>.</p>",
  "other": {
   "A": "<p>Approximate symmetries are empirical and their deviations can be measured.</p>",
   "B": "<p>The classification concerns the law or model terms, not aesthetic appearance.</p>",
   "C": "<p>Approximate multiplets and selection rules can be highly predictive.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Weight follows volume and scales as <i>λ<sup>3</sup></i>, while a supporting cross section scales as <i>λ<sup>2</sup></i>; their ratio therefore scales as <i>λ</i>.</p><p><b>Reasoning path:</b> Similarity preserves shape but not the relative scaling of volume and area. Because loading grows one power of <i>λ</i> faster than supporting cross section, a large animal or structure requires changed proportions rather than a geometrically enlarged copy.</p><p><b>Transfer check:</b> Divide the volume factor <i>λ<sup>3</sup></i> by the area factor <i>λ<sup>2</sup></i>.</p>",
  "other": {
   "B": "<p>That would make rescaling a dynamical symmetry and ignores the square-cube mismatch.</p>",
   "C": "<p>This omits one power from the volume-to-area ratio.</p>",
   "D": "<p>That is the weight scaling alone, not weight divided by area.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>Rotation has acceleration and supplies measurable inertial effects, unlike a constant-velocity change between inertial frames.</p><p><b>Reasoning path:</b> Constant angular speed still means continually changing velocity direction, hence acceleration. A Foucault pendulum, gyroscope, or freely released object can reveal the rotation without looking outside, so this frame change is not equivalent to inertial translation.</p><p><b>Transfer check:</b> Release an object in the rotating frame and predict its apparent sideways deflection.</p>",
  "other": {
   "A": "<p>Rotation can be detected locally with gyroscopes, pendulums, and inertial forces.</p>",
   "B": "<p>A rotation changes direction continuously and is not a translation.</p>",
   "D": "<p>The observed inertial terms do not require changing invariant mass.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Position is time-even while differentiation introduces a minus sign for velocity; acceleration is time-even again.</p><p><b>Reasoning path:</b> Construct the reversed history rather than merely negating one variable. At clock reading <i>t</i>, use the original position at <i>-t</i>; differentiation then determines the signs of velocity and acceleration automatically and prevents a parity-time confusion.</p><p><b>Transfer check:</b> Differentiate <b><i>r</i></b> <i>(-t)</i> once and twice to determine the signs.</p>",
  "other": {
   "A": "<p>That is closer to parity and is not the time-reversed history.</p>",
   "C": "<p>Leaving the entire history unchanged does not reverse its temporal order.</p>",
   "D": "<p>Differentiating <b><i>r</i></b> <i>(-t)</i> produces the missing minus sign.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>The phenomenological subsystem equation loses information into a reservoir; reversing the complete microscopic state requires reversing that reservoir as well.</p><p><b>Reasoning path:</b> The drag equation is a reduced description. In a microscopic reversal, molecules in the bath must return with precisely correlated velocities that restore the lost mechanical energy. Reversing only the visible body's velocity is not the reversed complete state.</p><p><b>Transfer check:</b> Enlarge the boundary to include heat, sound, and microscopic motion in the surroundings.</p>",
  "other": {
   "A": "<p>Velocity is time-odd under time reversal.</p>",
   "B": "<p>Energy can be conserved in the enlarged closed system.</p>",
   "C": "<p>That sweeping claim is false and does not explain ordinary macroscopic friction.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Noether's theorem pairs homogeneity of space with a conserved generator of translations: total momentum of a closed system.</p><p><b>Reasoning path:</b> A simultaneous translation changes neither interparticle separations nor a closed system's Lagrangian. The coordinate generating that common shift is cyclic, so its conjugate quantity is the total linear momentum, including every matter and field contribution.</p><p><b>Transfer check:</b> In a two-body potential <i>V(</i> <b><i>r</i></b><i><sub>1</sub>-</i> <b><i>r</i></b><i><sub>2</sub>)</i>, shift both positions and identify the cyclic center coordinate.</p>",
  "other": {
   "A": "<p>Charge is associated with an internal phase symmetry, not ordinary spatial translation.</p>",
   "C": "<p>Energy is associated with continuous time translation.</p>",
   "D": "<p>Parity is a discrete orientation label, not the translation generator.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>Time homogeneity makes <span class=\"fl-inline\">E=\\sum_i\\dot q_i(\\partial L/\\partial\\dot q_i)-L</span> constant along solutions.</p><p><b>Reasoning path:</b> No explicit calendar time means the Lagrangian is unchanged under a continuous shift of the time origin. The corresponding Noether quantity is energy. Coordinates and momenta may each vary while their energy combination stays constant.</p><p><b>Transfer check:</b> Differentiate the Noether energy and use the Euler-Lagrange equations plus <i>∂L/∂ t=0</i>.</p>",
  "other": {
   "B": "<p>Coordinates can evolve even while energy is conserved.</p>",
   "C": "<p>Charge is tied to an internal phase symmetry.</p>",
   "D": "<p>Particle number is not the generic consequence of time translation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 7,
  "why": "<p>One continuous rotational parameter supplies conservation of its corresponding generator, the <i>z</i>-component of angular momentum.</p><p><b>Reasoning path:</b> One continuous symmetry parameter gives one conserved generator. Axial symmetry permits arbitrary rotation angle about <i>z</i>, so the azimuthal coordinate is cyclic and <i>L<sub>z</sub></i> is conserved; no statement about <i>L<sub>x</sub></i> or <i>L<sub>y</sub></i> follows.</p><p><b>Transfer check:</b> Write the Lagrangian in cylindrical coordinates and check that <i>φ</i> is cyclic.</p>",
  "other": {
   "A": "<p>That requires full rotational symmetry, not axial symmetry alone.</p>",
   "B": "<p>A coordinate is not the rotational generator and need not be constant.</p>",
   "D": "<p>Parity is a distinct discrete transformation and need not follow from axial rotation symmetry.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>When the action is invariant under a constant phase parameter, Noether's theorem produces the corresponding charge current and total charge.</p><p><b>Reasoning path:</b> A common phase factor cancels from absolute-square probabilities, so the transformation is physically invisible when it is global. In the quantum theory, the continuous generator is an internal charge, historically identified here with electric-charge conservation.</p><p><b>Transfer check:</b> Take the absolute square after a common phase multiplication, then identify the continuous parameter.</p>",
  "other": {
   "A": "<p>Reflection is a separate discrete operation.</p>",
   "B": "<p>A global phase leaves absolute-square probabilities unchanged.</p>",
   "C": "<p>Phase symmetry does not negate time-translation symmetry.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>Noether's usual construction differentiates with respect to a continuous parameter; parity instead yields transformation labels and selection rules when conserved.</p><p><b>Reasoning path:</b> The usual Noether proof expands a transformation to first order in a small continuous parameter. Parity offers no infinitesimal step from the identity to full inversion. If parity is exact, it instead classifies states and constrains transitions.</p><p><b>Transfer check:</b> Ask whether a continuous path of parity operations begins at the identity; the answer is no.</p>",
  "other": {
   "A": "<p>Parity is a well-defined physical symmetry test even though weak interactions violate it.</p>",
   "B": "<p>It reverses polar vectors and pseudoscalars.</p>",
   "D": "<p>It applies broadly to continuous action symmetries.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>Conservation applies to a sufficiently closed system and includes momentum carried by fields and matter across the boundary.</p><p><b>Reasoning path:</b> Define the system boundary before applying a conservation claim. A material object can recoil while radiation carries the compensating momentum through the boundary. Omitting the field converts a redistribution within the closed system into a false appearance of nonconservation.</p><p><b>Transfer check:</b> Draw a boundary and add the momentum flux crossing it to the material ledger.</p>",
  "other": {
   "A": "<p>A subsystem exchange does not test the closed-system symmetry.</p>",
   "C": "<p>Electromagnetic and other fields carry momentum.</p>",
   "D": "<p>Conserved totals allow redistribution among components.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>The Laplacian is parity even, so reflecting the full initial-boundary problem maps a valid solution to another valid solution.</p><p><b>Reasoning path:</b> Invariance of an equation maps allowed solutions to allowed solutions. It does not require an asymmetric initial profile to equal its mirror. Reflect the initial data, boundaries, coordinates, and field together; the resulting profile obeys the same diffusion law.</p><p><b>Transfer check:</b> Substitute <i>n'(</i> <b><i>r</i></b> <i>,t)=n(-</i> <b><i>r</i></b> <i>,t)</i> and evaluate its Laplacian.</p>",
  "other": {
   "B": "<p>That would require a parity-symmetric initial state, which was not assumed.</p>",
   "C": "<p>The reflected field does satisfy the same invariant equation.</p>",
   "D": "<p>The scalar diffusion constant remains positive and unchanged.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 9,
  "why": "<p>Historical preparation can select one enantiomer; a fully mirrored sample and apparatus would give the correspondingly mirrored electromagnetic result.</p><p><b>Reasoning path:</b> A bottle containing one enantiomer is a one-sided state produced by chemistry or history. Parity invariance asks for comparison with the fully mirrored bottle, light, polarizers, and detector. Opposite optical rotation is then the corresponding, not contradictory, result.</p><p><b>Transfer check:</b> Imagine mirroring both the sample and every optical component; compare the predicted rotation sense.</p>",
  "other": {
   "A": "<p>Ordinary electromagnetic laws are parity invariant.</p>",
   "B": "<p>An enantiomer is chiral precisely because proper rotations cannot superpose it on its mirror.</p>",
   "C": "<p>A local chiral sample can serve as a standard, but its existence does not alone reveal a parity-violating law.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 9,
  "why": "<p>A polar vector follows the orthogonal matrix directly; full inversion has <i>R=-I</i>.</p><p><b>Reasoning path:</b> Full inversion is represented by <i>R=-I</i>. A polar vector follows <i>R</i> directly, so every component changes sign. The vector does not disappear and does not lose its directional information; its arrow is carried into the mirrored geometry.</p><p><b>Transfer check:</b> Apply <b><i>v</i></b> <i>'=R</i> <b><i>v</i></b> with <i>R=-I</i>.</p>",
  "other": {
   "A": "<p>That is the inversion behavior of an axial vector.</p>",
   "B": "<p>Spatial parity does not multiply classical coordinates by the imaginary unit.</p>",
   "C": "<p>This destroys direction rather than applying an invertible transformation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>Both polar factors reverse, and their cross product is an axial vector that remains unchanged under full inversion.</p><p><b>Reasoning path:</b> Both factors in <b><i>L</i></b> <i>=</i> <b><i>r</i></b> <i>×</i> <b><i>p</i></b> are polar and reverse under inversion. Their two minus signs cancel inside the cross product. This is why angular momentum is an axial vector and keeps its active-parity direction.</p><p><b>Transfer check:</b> Reverse both <b><i>r</i></b> and <b><i>p</i></b> inside the cross product and simplify.</p>",
  "other": {
   "B": "<p>That would treat angular momentum as polar and omit the determinant sign.</p>",
   "C": "<p>An invertible reflection does not erase angular momentum.</p>",
   "D": "<p>Parity transforms the existing quantity; it does not replace the cross product with a sum.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>Under an improper transformation it gains an extra determinant sign, which is the defining behavior of an axial vector.</p><p><b>Reasoning path:</b> The cross product encodes orientation. Under an improper orthogonal map it acquires the extra factor <i>det R=-1</i>, unlike a polar vector. That determinant factor is exactly what distinguishes an axial vector from an ordinary polar vector.</p><p><b>Transfer check:</b> Use <i>(R</i> <b><i>a</i></b> <i>)×(R</i> <b><i>b</i></b> <i>)=(det R)R(</i> <b><i>a</i></b> <i>×</i> <b><i>b</i></b> <i>)</i>.</p>",
  "other": {
   "A": "<p>A cross product has vector character, not scalar character.</p>",
   "C": "<p>That omits the orientation sign encoded by the cross product.</p>",
   "D": "<p>It is well defined when its axial transformation law is used consistently.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 10,
  "why": "<p>A polar velocity crossed with an axial magnetic field produces a polar force, as required after reflection.</p><p><b>Reasoning path:</b> Force and velocity are polar. For <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> to transform as a polar force, <b><i>B</i></b> must supply axial behavior that compensates the orientation sign of the cross product. This also explains why magnetic pole labels mirror consistently.</p><p><b>Transfer check:</b> Classify force and velocity as polar, then solve the parity-type multiplication rule for <b><i>B</i></b>.</p>",
  "other": {
   "A": "<p>The magnetic field has directional vector character.</p>",
   "B": "<p>Then the cross product would be axial and could not match the polar force.</p>",
   "D": "<p>It rotates as a vector and receives axial behavior only for improper operations.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 10,
  "why": "<p>It is invariant under proper rotations because it is a dot product, but it reverses sign under parity because only momentum changes sign.</p><p><b>Reasoning path:</b> A dot product removes ordinary rotational direction, but it does not necessarily remove parity type. Axial <b><i>S</i></b> stays fixed under inversion while polar <b><i>p</i></b> reverses, so their dot product is a rotational scalar with odd parity.</p><p><b>Transfer check:</b> Apply parity to each factor separately and count the resulting minus signs.</p>",
  "other": {
   "B": "<p>That would require both factors to share the same inversion sign.</p>",
   "C": "<p>A dot product has scalar, not vector, transformation under rotations.</p>",
   "D": "<p>Again, a fully contracted dot product is not a vector.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 10,
  "why": "<p>Terms added in one vector equation must share the same transformation law; a parity-even coefficient does not convert axial angular momentum into a polar force.</p><p><b>Reasoning path:</b> Every term in one vector equation must belong to the same transformation class. A parity-even scalar changes neither class nor sign, so multiplying axial <b><i>L</i></b> by it cannot create a polar quantity suitable for addition to force.</p><p><b>Transfer check:</b> Transform each side under full inversion and compare the signs term by term.</p>",
  "other": {
   "A": "<p>Angular momentum has well-defined units; the obstacle here is parity type, in addition to any dimensional coefficient.</p>",
   "B": "<p>Force laws can depend on many quantities; linearity in velocity is not the parity condition.</p>",
   "C": "<p>They reverse direction rather than vanish.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 11,
  "why": "<p>Without a transmitted chiral standard or parity-violating process, two orientation choices remain physically equivalent under the available rules.</p><p><b>Reasoning path:</b> Telephone instructions can define lengths, angles, and ordered procedures, but a parity-even world admits a second construction obtained by mirroring every step. Both satisfy the words. A binary orientation standard must enter through a physical chiral reference or parity-odd process.</p><p><b>Transfer check:</b> Replace every right-hand construction with its mirror and check that parity-even predictions remain consistent.</p>",
  "other": {
   "A": "<p>Angles and perpendicularity can be defined; absolute handedness is the unresolved binary choice.</p>",
   "B": "<p>Number and order conventions can be communicated without resolving spatial chirality.</p>",
   "D": "<p>Scale is not an exact symmetry, which is why reproducible length standards can be communicated.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 11,
  "why": "<p>The current, coil geometry, pole labels, and right-hand rule contain compensating parity transformations; no lone parity-odd observable is supplied.</p><p><b>Reasoning path:</b> A single right-hand rule is never the complete electromagnetic experiment. Mirroring the coil reverses its winding and current geometry, while the axial magnetic field and polar particle motion transform with compensating signs. The measured trajectory is the mirror trajectory.</p><p><b>Transfer check:</b> Mirror the coil, current, field, and detector together rather than holding one labeled pole fixed.</p>",
  "other": {
   "A": "<p>Magnetic forces are measurable but remain parity covariant.</p>",
   "C": "<p>Current density is polar and its direction is central to the mirrored construction.</p>",
   "D": "<p>Pole labels and physical fields occur; they simply do not alone break the mirror ambiguity.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>A shared glove, molecule, or circularly polarized signal carries an orientation standard that the receiver can compare directly.</p><p><b>Reasoning path:</b> A chiral object is not superposable on its mirror by any proper rotation, so a labeled specimen carries the missing orientation bit. This does not prove a parity-violating law; it merely lets two observers share the same handed convention.</p><p><b>Transfer check:</b> Ask whether the transmitted object is superposable on its mirror by proper rotations.</p>",
  "other": {
   "A": "<p>A number contains no spatial orientation.</p>",
   "C": "<p>A sphere is achiral and identical to its mirror.</p>",
   "D": "<p>Temperature supplies a scalar, not handedness.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 12,
  "why": "<p>Equal mass and lifetime suggested one charged kaon, while two-pion and three-pion channels conflicted with the assumed weak-decay parity rule.</p><p><b>Reasoning path:</b> The two- and three-pion final states were assigned different parity, so parity conservation appeared to demand distinct parents. Their matching mass, lifetime, charge, and production behavior instead strongly suggested one kaon with two decay channels, exposing the assumption to direct test.</p><p><b>Transfer check:</b> Separate the evidence for one parent from the selection rule that appeared to require two parents.</p>",
  "other": {
   "A": "<p>The puzzle concerned parity assignments, not a failure of the energy ledger.</p>",
   "B": "<p>The compared charged states had the same relevant charge assignment.</p>",
   "C": "<p>The decay products were observed well enough to create the parity conflict.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>They distinguished strong and electromagnetic confirmation from an untested extrapolation to weak decays and proposed decisive experiments.</p><p><b>Reasoning path:</b> Lee and Yang's key move was an evidence audit. Reflection symmetry had strong support in gravitational, electromagnetic, and strong phenomena, but not in weak decays. A domain-specific untested assumption was converted into experimentally discriminating proposals.</p><p><b>Transfer check:</b> List which interaction domains had actually tested the symmetry before declaring it universal.</p>",
  "other": {
   "B": "<p>Their argument called for new experiments.</p>",
   "C": "<p>They questioned a specific operation in a specific interaction domain.</p>",
   "D": "<p>Energy conservation and parity are independent propositions.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 12,
  "why": "<p>The correlation is rotationally scalar but parity odd, so unequal probabilities for its two signs distinguish mirror-related decays.</p><p><b>Reasoning path:</b> The cobalt nuclei supply an oriented axial spin, while emitted electron momentum is polar. A preference for one sign of <b><i>J</i></b> <i>·</i> <b><i>p</i></b><i><sub>e</sub></i> cannot be removed by rotating the apparatus, yet it reverses in the mirror experiment. That is a direct parity test.</p><p><b>Transfer check:</b> Transform spin and momentum separately; only one of them changes sign.</p>",
  "other": {
   "A": "<p>Nuclear spin is axial, while electron momentum is polar.</p>",
   "B": "<p>A dot product is invariant under proper rotations.</p>",
   "D": "<p>Momentum is polar and reverses under parity.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 13,
  "why": "<p>Parity changes <i>cosθ</i> to its negative, so a nonzero linear coefficient would distinguish mirror-related angular distributions.</p><p><b>Reasoning path:</b> With no other pseudoscalar available, <i>cosθ</i> is parity odd because the momentum direction reverses relative to axial spin. Equality of mirror-related probabilities therefore removes its linear coefficient. Normalization <i>W<sub>0</sub></i> does not determine that coefficient.</p><p><b>Transfer check:</b> Compare <i>W(θ)</i> with <i>W(π-θ)</i> after parity reverses the momentum.</p>",
  "other": {
   "A": "<p>That gives maximal anisotropy rather than parity invariance.</p>",
   "B": "<p>That also gives a parity-odd distribution.</p>",
   "D": "<p>The coefficient is dimensionless in this form and is not fixed by normalization.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 13,
  "why": "<p>The numerator is <i>1-0.50=0.50</i> and the denominator is <i>1+0.50=1.50</i>, giving one third.</p><p><b>Reasoning path:</b> Evaluate the endpoints before dividing: <i>W(0)=0.50W<sub>0</sub></i> and <i>W(π)=1.50W<sub>0</sub></i>. The common normalization cancels, leaving <i>1/3</i>. Positivity of both rates also rules out the negative distractor immediately.</p><p><b>Transfer check:</b> Evaluate the cosine at zero and pi before forming the ratio.</p>",
  "other": {
   "B": "<p>This reverses numerator and denominator.</p>",
   "C": "<p>That is the parity-even value for <i>A=0</i>.</p>",
   "D": "<p>A probability ratio is nonnegative; both intensities here are positive.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 13,
  "why": "<p>Spin is axial and remains unchanged under full inversion, while polar momentum reverses, so their projection changes sign.</p><p><b>Reasoning path:</b> Helicity divides the axial-polar projection by the positive momentum magnitude. The denominator is parity even, so it cannot cancel the sign reversal in the numerator. Thus parity interchanges positive and negative helicity states.</p><p><b>Transfer check:</b> Apply the polar and axial rules to the numerator and note that the denominator is positive.</p>",
  "other": {
   "A": "<p>Helicity may be positive or negative depending on the state.</p>",
   "B": "<p>Spin is axial and does not reverse under full inversion.</p>",
   "C": "<p>Helicity is a pseudoscalar, not a vector.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 14,
  "why": "<p>A sufficiently fast proper boost can reverse the observed momentum of a massive particle, whereas its spin projection need not reverse in the same way.</p><p><b>Reasoning path:</b> A massive particle travels below light speed, so a faster inertial observer can pass it. In a collinear comparison the momentum direction reverses while the spin projection need not, changing helicity. This overtaking argument is unavailable for an exactly massless particle.</p><p><b>Transfer check:</b> Imagine a boost along the particle's motion with speed greater than the particle's original speed.</p>",
  "other": {
   "A": "<p>Massive particles can carry intrinsic spin.</p>",
   "C": "<p>Three-momentum is frame dependent.</p>",
   "D": "<p>Parity is a discrete spatial inversion and is not a proper Lorentz boost.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 14,
  "why": "<p>They coincide usefully in appropriate ultrarelativistic limits but are not interchangeable for general massive states.</p><p><b>Reasoning path:</b> Helicity is a state-dependent projection that refers explicitly to momentum. Chirality labels how a field component transforms in Lorentz theory and how weak interactions couple to it. Their useful ultrarelativistic correspondence does not erase these distinct definitions.</p><p><b>Transfer check:</b> State each definition before using the massless or ultrarelativistic approximation.</p>",
  "other": {
   "B": "<p>That fails for massive states and ignores their different definitions.</p>",
   "C": "<p>Chirality concerns Lorentz representation and weak coupling structure, not electric charge.</p>",
   "D": "<p>Helicity is a spin-momentum projection.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 14,
  "why": "<p>Symmetry claims are domain specific; the weak interaction supplies parity-odd observables without erasing parity covariance from every other force.</p><p><b>Reasoning path:</b> One counterexample defeats a universal symmetry statement but does not rewrite unrelated interaction laws. The cobalt correlation and weak decays identify both the domain and a parity-odd observable. Ordinary electromagnetic mirror experiments remain parity covariant to excellent accuracy.</p><p><b>Transfer check:</b> Name the interaction and observable instead of making a universal mirror claim.</p>",
  "other": {
   "A": "<p>Many interactions and observables remain parity even.</p>",
   "B": "<p>A law can preserve proper rotations while violating reflection.</p>",
   "D": "<p>Energy conservation is a separate symmetry consequence and remains applicable to the complete decay.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 15,
  "why": "<p>Electric charge is only one quantum number; annihilation channels and other internal charges distinguish even neutral particles from antiparticles.</p><p><b>Reasoning path:</b> Opposite electric charge is a useful example, not the complete definition. Particle-antiparticle mapping reverses all relevant additive internal quantum numbers while preserving mass magnitude; a pair can annihilate into other allowed states while conserving the complete quantum-number ledger.</p><p><b>Transfer check:</b> Test the proposed definition on the electrically neutral neutron and antineutron.</p>",
  "other": {
   "A": "<p>Antiparticles have positive inertial mass in standard physics.</p>",
   "B": "<p>That pictorial shorthand is not the operational definition of an antiparticle.</p>",
   "C": "<p>Neutral particles can have distinct antiparticles, so charge alone is insufficient.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 15,
  "why": "<p>The anti relation reverses the relevant additive quantum numbers, allowing neutron-antineutron annihilation even though electric charge is zero for both.</p><p><b>Reasoning path:</b> Electrical neutrality says only that total charge is zero. Baryon number and internal quark content still distinguish neutron from antineutron. A neutron-antineutron pair can annihilate because their additive quantum numbers cancel, unlike an ordinary two-neutron pair.</p><p><b>Transfer check:</b> Check the baryon-number ledger for two neutrons versus a neutron-antineutron pair.</p>",
  "other": {
   "A": "<p>Their masses have the same positive value within CPT expectations.</p>",
   "C": "<p>Both exist in the same spacetime.</p>",
   "D": "<p>Particle-antiparticle annihilation is precisely a defining physical distinction.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 15,
  "why": "<p>Antiprotons and positrons have been combined into bound antiatoms, enabling direct matter-antimatter property comparisons.</p><p><b>Reasoning path:</b> The lecture correctly described antiatoms as allowed in principle but reflected the experimental status of its era. Modern antihydrogen production changes that historical status, not the symmetry reasoning: an antiproton and positron can form an electromagnetic bound state.</p><p><b>Transfer check:</b> Separate what was technologically unavailable in the 1960s from what the symmetry principle allowed.</p>",
  "other": {
   "A": "<p>Oppositely charged antiparticles attract and form corresponding bound states.</p>",
   "B": "<p>Neither conclusion follows from being antimatter.</p>",
   "D": "<p>Charged electrons and protons have familiar antiparticles.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 16,
  "why": "<p>The two operations act on different structures and may be violated or preserved independently before their combination is considered.</p><p><b>Reasoning path:</b> Keep the operation labels separate. <i>P</i> reverses spatial orientation and polar vectors; <i>C</i> changes the particle species to its antiparticle and reverses appropriate internal charges. Neither definition can be substituted for the other.</p><p><b>Transfer check:</b> Write one example: electron to positron for <i>C</i>, and <b><i>r</i></b> to <i>-</i> <b><i>r</i></b> for <i>P</i>.</p>",
  "other": {
   "A": "<p>That is the role of parity, not charge conjugation.</p>",
   "B": "<p>Charge conjugation is discrete and internal.</p>",
   "C": "<p>It reverses the appropriate charges when mapping particles to antiparticles.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>Combining <i>C</i> and <i>P</i> paired handed matter processes with oppositely handed antimatter processes even though each operation separately could fail.</p><p><b>Reasoning path:</b> The historical proposal retained equivalence only after performing both transformations: mirror the geometry and replace every particle by its antiparticle. It therefore paired a handed matter clock with the oppositely handed antimatter clock, rather than restoring <i>C</i> or <i>P</i> separately.</p><p><b>Transfer check:</b> Apply particle-antiparticle replacement and then mirror every polar quantity.</p>",
  "other": {
   "B": "<p>CP does not negate the physical energy of a state.</p>",
   "C": "<p>The proposal explicitly combines two transformations.</p>",
   "D": "<p>Neither is the content of charge-parity transformation.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 16,
  "why": "<p>Neutral-kaon and later measurements established that the historical CP rescue is approximate rather than exact.</p><p><b>Reasoning path:</b> Later neutral-kaon and other weak-interaction measurements found CP-odd effects. This is a modern-context update to the lecture-era discussion. It means CP is an excellent organizing approximation in many settings, not an exact universal symmetry.</p><p><b>Transfer check:</b> Distinguish the historical lecture-era expectation from post-1964 evidence.</p>",
  "other": {
   "A": "<p>This is contradicted by measured CP-violating decays and oscillations.</p>",
   "C": "<p>The two symmetry statements are independent.</p>",
   "D": "<p>No such geometric conclusion follows.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 17,
  "why": "<p>CPT maps particles to antiparticles with linked spacetime reversal and constrains their spectra and decay widths to match.</p><p><b>Reasoning path:</b> CPT is a combined theorem under stated quantum-field assumptions; it does not force each factor to be a separate symmetry. Equal particle-antiparticle masses and lifetimes are testable consequences. Observed <i>P</i> and CP violation can coexist with CPT.</p><p><b>Transfer check:</b> Do not infer a factor symmetry from the combined product; test the stated CPT consequence directly.</p>",
  "other": {
   "B": "<p>CPT can hold even when <i>P</i> is violated.</p>",
   "C": "<p>CP violation is compatible with CPT when time-reversal behavior compensates appropriately.</p>",
   "D": "<p>CPT supports equal positive mass, not opposite-sign mass.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 17,
  "why": "<p>Neglecting smaller terms reveals an isospin organization, and measured splittings quantify the broken part.</p><p><b>Reasoning path:</b> Treating proton and neutron as an isospin pair isolates the dominant strong interaction, which is nearly unchanged by their interchange. Electric charge and quark-mass differences belong to smaller breaking terms and account for measured deviations.</p><p><b>Transfer check:</b> Write <i>H=H<sub>0</sub>+ε H<sub>1</sub></i> and identify which interactions belong in the small term.</p>",
  "other": {
   "A": "<p>The proton is charged and the neutron is neutral.</p>",
   "B": "<p>Both participate strongly in nuclear interactions.</p>",
   "C": "<p>Isospin multiplets and selection patterns are highly useful predictions.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 17,
  "why": "<p>The external-field term is not invariant under rotating only the system relative to fixed <b><i>h</i></b>, so the governing energy explicitly prefers an orientation.</p><p><b>Reasoning path:</b> Explicit breaking is visible in the governing expression before any solution is chosen. The fixed vector <b><i>h</i></b> remains an external directional standard when the system is rotated, so the term <i>-</i> <b><i>h</i></b> <i>·</i> <b><i>M</i></b> selects an orientation.</p><p><b>Transfer check:</b> Inspect the equation itself for an object that remains fixed while the candidate operation is applied.</p>",
  "other": {
   "A": "<p>That is the standard spontaneous-breaking example.</p>",
   "B": "<p>That applies a symmetry rather than breaking it.</p>",
   "D": "<p>A passive relabeling does not add a symmetry-breaking interaction.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 18,
  "why": "<p>The potential has two equal symmetry-related minima, and a realized state selects one sign without an explicitly asymmetric term.</p><p><b>Reasoning path:</b> Evaluate the potential at symmetry-related field values: <i>V(φ)=V(-φ)</i>. For positive <i>λ</i>, the two minima at <i>φ=± v</i> have equal energy. A realized state chooses one and is asymmetric even though the law contains no tilt.</p><p><b>Transfer check:</b> Differentiate the potential, find <i>0,± v</i>, and classify them with the second derivative.</p>",
  "other": {
   "B": "<p>Zero is a maximum when <i>v≠0</i> and <i>λ&gt;0</i>.</p>",
   "C": "<p>No linear term appears in the stated symmetric potential.</p>",
   "D": "<p>Squaring <i>φ</i> makes the potential exactly even.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 18,
  "why": "<p>The ratio is <i>0.050/20.0=0.0025</i>, showing a quarter-percent correction to the dominant symmetric scale.</p><p><b>Reasoning path:</b> A fractional breaking measure compares the small spread with the dominant scale, not with its reciprocal. Here <i>0.050/20.0=0.0025=2.5×10<sup>−3</sup></i>, or <i>0.25%</i>. The small dimensionless result justifies using the symmetric pattern as a first approximation.</p><p><b>Transfer check:</b> Divide the spread by the central energy and express the dimensionless result in scientific notation.</p>",
  "other": {
   "A": "<p>This reverses or badly mis-scales the ratio.</p>",
   "C": "<p>The MeV units cancel, but the decimal placement is three orders of magnitude too large.</p>",
   "D": "<p>This resembles the inverse ratio and does not represent a small spread.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 18,
  "why": "<p>This procedure exposes partial transformations, environmental asymmetry, spontaneous choices, approximations, and genuine explicit violations.</p><p><b>Reasoning path:</b> A credible audit names exactly what is transformed and what is held fixed. It then checks the full law, initial state, boundaries, and environment in the relevant interaction domain. This separates genuine violation from convention, history, approximation, and partial transformation.</p><p><b>Transfer check:</b> Use the four-part protocol: operation, object, invariant criterion, and domain.</p>",
  "other": {
   "A": "<p>Visual balance is neither necessary nor sufficient for invariance of a law.</p>",
   "B": "<p>Some discrepancies reveal real broken symmetries and require controlled investigation.</p>",
   "C": "<p>A partial component check can create a false violation.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> An active translation creates a new physical configuration relative to a coordinate grid held fixed: <b><i>r</i></b> <i>(t) maps to</i> <b><i>r</i></b> <i>'(t)=</i> <b><i>r</i></b> <i>(t)+</i> <b><i>a</i></b>. A passive translation leaves the physical trajectory where it is and changes the coordinate labels; depending on convention, the new components are <b><i>r</i></b> <i>'=</i> <b><i>r</i></b> <i>-</i> <b><i>a</i></b>. The signs differ because the transformed objects differ. In either description, a translation symmetry means that the relation between observables has the same form after the transformation.</p><p><b>(b)</b> Since <b><i>a</i></b> is constant,</p><span class=\"fl-display\">\\dot{\\mathbf r}'=\\dot{\\mathbf r},\\quad \\ddot{\\mathbf r}'=\\ddot{\\mathbf r}.</span><p>Thus</p><span class=\"fl-display\">m\\ddot{\\mathbf r}'=m\\ddot{\\mathbf r}=\\mathbf 0.</span><p>The translated trajectory need not occupy the same points as the original. Rather, it belongs to the same set of allowed free-particle solutions.</p><p><b>(c)</b> With <b><i>r</i></b> <i>'=</i> <b><i>r</i></b> <i>+</i> <b><i>b</i></b> <i>t<sup>2</sup></i>,</p><span class=\"fl-display\">\\dot{\\mathbf r}'=\\dot{\\mathbf r}+2\\mathbf b t,\\quad \\ddot{\\mathbf r}'=\\ddot{\\mathbf r}+2\\mathbf b.</span><p>For an original free solution, <span class=\"fl-inline\">m\\ddot{\\mathbf r}'=2m\\mathbf b</span>, which is nonzero unless <b><i>b</i></b> <i>=</i> <b><i>0</i></b>. The operation maps the description to a uniformly accelerating frame and introduces an apparent force. It is not a symmetry of the unchanged free-particle equation.</p><p><b>(d)</b> The operation must be a common spatial translation of the complete isolated preparation; the object includes apparatus, source, shielding, standards, and relevant environment; the criterion is equality of corresponding outcomes after translation; and the domain is the law being tested under matched conditions. Moving only the apparatus from one room to another may change temperature, gravity gradients, electromagnetic fields, support stresses, or boundary conditions. A changed result then diagnoses a changed state or environment, not dependence of the law on absolute position.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for identifying the active operation as a change of the physical state, 1 point for identifying the passive operation as relabeling the same state, and 1 point for explaining why their coordinate signs can differ without different physics.</li><li><b>(b), 3 points:</b> 1 point for differentiating the constant translation, 1 point for obtaining unchanged acceleration, and 1 point for interpreting invariance as closure of the solution set rather than pointwise identity.</li><li><b>(c), 3 points:</b> 1 point for <span class=\"fl-inline\">\\dot{\\mathbf r}'=\\dot{\\mathbf r}+2\\mathbf b t</span>, 1 point for <span class=\"fl-inline\">\\ddot{\\mathbf r}'=\\ddot{\\mathbf r}+2\\mathbf b</span>, and 1 point for the correct nonsymmetry conclusion and accelerating-frame interpretation.</li><li><b>(d), 3 points:</b> 1 point for naming the complete transformed object, 1 point for specifying matched criterion and domain, and 1 point for identifying at least two environmental confounders.</li></ul><p><b>Acceptable alternatives:</b> A fully passive-coordinate treatment is acceptable if the sign convention is explicit. Galilean-frame language may replace the accelerating-frame discussion if it correctly distinguishes constant velocity from nonzero frame acceleration.</p><p><b>Common errors:</b> Demanding that a translated path have the same coordinates, differentiating <b><i>b</i></b> <i>t<sup>2</sup></i> only once, or treating a room-dependent temperature change as evidence that the fundamental law knows its absolute location.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> Write</p><span class=\"fl-display\">R(\\theta )=\\begin{pmatrix}\\cos \\theta &amp;-\\sin \\theta \\\\\\sin \\theta &amp;\\cos \\theta \\end{pmatrix}.</span><p>Because <i>det R(θ)=det R(-θ)=+1</i> and <i>det M<sub>0</sub>=-1</i>,</p><span class=\"fl-display\">\\det M_\\theta=\\det R(\\theta )\\det M_0\\det R(-\\theta )=-1.</span><p>The transformed reflection reverses orientation, as every single line reflection must.</p><p><b>(b)</b> Direct multiplication gives</p><span class=\"fl-display\">M_\\theta=\\begin{pmatrix}\\cos 2\\theta &amp;\\sin 2\\theta \\\\\\sin 2\\theta &amp;-\\cos 2\\theta \\end{pmatrix}.</span><p>Applying <i>M<sub>0</sub></i> first means that the product acting on a column vector is <i>M<sub>θ</sub> M<sub>0</sub></i>:</p><span class=\"fl-display\">M_\\theta M_0=\\begin{pmatrix}\\cos 2\\theta &amp;-\\sin 2\\theta \\\\\\sin 2\\theta &amp;\\cos 2\\theta \\end{pmatrix}=R(2\\theta ).</span><p>Its determinant is <i>+1</i>, consistent with a proper rotation.</p><p><b>(c)</b> For <i>θ=30<sup>°</sup></i>, the net angle is <i>60<sup>°</sup></i>. Therefore</p><span class=\"fl-display\">R(60^\\circ)\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}\\cos 60^\\circ\\\\\\sin 60^\\circ\\end{pmatrix}=\\begin{pmatrix}1/2\\\\\\sqrt3/2\\end{pmatrix}.</span><p>Numerically the vector is approximately <i>(0.500,0.866)</i>.</p><p><b>(d)</b> Each reflection has an inverse equal to itself, and the identity results from reflecting twice in the same line. Two individually orientation-reversing operations compose to an orientation-preserving rotation. The order of distinct reflections fixes the sign of the rotation angle, so composition need not commute. These closure, inverse, identity, and composition properties are precisely the structural ingredients that motivate group language.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the correct rotation matrix, 1 point for using determinant multiplication, and 1 point for the orientation-reversing interpretation.</li><li><b>(b), 3 points:</b> 1 point for the correct <i>M<sub>θ</sub></i>, 1 point for respecting the right-to-left order <i>M<sub>θ</sub> M<sub>0</sub></i>, and 1 point for identifying <i>R(2θ)</i> with determinant <i>+1</i>.</li><li><b>(c), 3 points:</b> 1 point for recognizing the <i>60<sup>°</sup></i> rotation, 1 point for the exact vector, and 1 point for a correct numerical or geometric check.</li><li><b>(d), 3 points:</b> 1 point for identity and inverses, 1 point for orientation under composition, and 1 point for explaining order dependence or noncommutativity.</li></ul><p><b>Acceptable alternatives:</b> A geometric angle-tracing derivation earns full credit without multiplying matrices. A different standard sign convention for <i>R(θ)</i> is acceptable if all products and the final rotation direction are consistent.</p><p><b>Common errors:</b> Multiplying in the wrong order, asserting that determinants add, obtaining a <i>30<sup>°</sup></i> rather than <i>60<sup>°</sup></i> rotation, or calling every symmetry operation commutative.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Only <i>κ</i> changes, so</p><span class=\"fl-display\">\\frac{T'}T=\\sqrt{\\frac{\\kappa}{0.94\\kappa}}=\\frac1{\\sqrt{0.94}}=1.0314.</span><p>The period increases by about <i>3.14%</i>. The direction is sensible: a smaller torsion constant gives weaker restoring torque and a longer period.</p><p><b>(b)</b> Translation invariance compares experiments with corresponding physical conditions. Here the warmer room changed a material parameter in the oscillator itself. The new apparatus-plus-environment state is not the translated image of the old one, so the two periods are not required to agree. Repeating the experiment after restoring the original <i>κ</i>, or transporting temperature control and shielding with the oscillator, would be a cleaner test.</p><p><b>(c)</b> With scale factor <i>λ=4</i>, volume and therefore weight scale as</p><span class=\"fl-display\">\\lambda ^3=4^3=64.</span><p>The load-bearing area scales as</p><span class=\"fl-display\">\\lambda ^2=4^2=16.</span><p>Compressive stress is force divided by area, so</p><span class=\"fl-display\">\\frac{\\sigma'}{\\sigma}=\\frac{64}{16}=4.</span><p>The enlarged column carries four times the stress in its own material.</p><p><b>(d)</b> A symmetry maps an allowed physical situation to another while leaving the tested law or action invariant. Geometric enlargement changes dimensionful ratios that matter dynamically, so it is not a general symmetry. The calculation assumes geometric similarity, uniform density, unchanged material strength, the same gravitational acceleration, and self-weight as the relevant load. Changing material, adding internal supports, or changing gravity could alter the conclusion, but those modifications abandon simple scale copying.</p>",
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
  "why": "<p><b>(a)</b> Under the common shift,</p><span class=\"fl-display\">(x_1+\\varepsilon)-(x_2+\\varepsilon)-d=x_1-x_2-d,</span><p>so the interaction is unchanged. Since <i>ε</i> is constant, <span class=\"fl-inline\">\\dot x_1</span> and <span class=\"fl-inline\">\\dot x_2</span> are also unchanged. Every term in <i>L</i> is therefore invariant. Translating only one particle would change the spring extension and would not be this symmetry.</p><p><b>(b)</b> The infinitesimal changes are <i>δ x<sub>1</sub>=ε</i> and <i>δ x<sub>2</sub>=ε</i>. The Noether quantity associated with the common translation is</p><span class=\"fl-display\">Q=\\sum_i\\frac{\\partial\\mathcal L}{\\partial\\dot x_i}\\frac{\\delta x_i}{\\varepsilon}=m_1\\dot x_1+m_2\\dot x_2.</span><p>Thus</p><span class=\"fl-display\">P_{\\mathrm{tot}}=m_1\\dot x_1+m_2\\dot x_2</span><p>is constant. Equivalently, the center coordinate <i>X=(m<sub>1</sub>x<sub>1</sub>+m<sub>2</sub>x<sub>2</sub>)/(m<sub>1</sub>+m<sub>2</sub>)</i> is absent from the Lagrangian, so its conjugate momentum is conserved.</p><p><b>(c)</b> The total momentum is</p><span class=\"fl-display\">P_{\\mathrm{tot}}=(2.00)(4.00)+(3.00)(-1.00)=8.00-3.00=5.00\\,\\mathrm{kg\\,m/s},</span><p>The total mass is <i>M=5.00 kg</i>, so</p><span class=\"fl-display\">V_{\\mathrm{cm}}=\\frac{P_{\\mathrm{tot}}}M=\\frac{5.00}{5.00}=1.00\\,\\mathrm{m/s}.</span><p>The opposite sign of the second particle's velocity has been retained in both results.</p><p><b>(d)</b> The spring exerts equal and opposite internal impulses, transferring momentum from one particle to the other. Consequently <i>p<sub>1</sub></i> and <i>p<sub>2</sub></i> can vary while their sum remains fixed. The two-particle conclusion fails if an external force acts, if one end of the spring is attached to an unmodeled wall, or if momentum is carried into an omitted field or emitted radiation. The enlarged closed system still has the appropriate total momentum ledger when its laws are translation invariant.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for cancellation of the common shift in the separation, 1 point for unchanged velocities, and 1 point for concluding invariance of the full Lagrangian.</li><li><b>(b), 3 points:</b> 1 point for the common infinitesimal displacement or cyclic <i>X</i>, 1 point for deriving <span class=\"fl-inline\">m_1\\dot x_1+m_2\\dot x_2</span>, and 1 point for identifying it as total momentum.</li><li><b>(c), 3 points:</b> 1 point for the signed momentum calculation, 1 point for <i>5.00 kg m s<sup>−1</sup></i>, and 1 point for <i>V<sub>cm</sub>=1.00 m s<sup>−1</sup></i>.</li><li><b>(d), 3 points:</b> 1 point for internal momentum exchange, 1 point for a valid external or field carrier, and 1 point for stating the correct enlarged-system conservation claim.</li></ul><p><b>Acceptable alternatives:</b> Directly adding the Euler-Lagrange equations earns full credit for part (b) if the connection to common translation is stated. Center-of-mass and relative-coordinate diagonalization is also acceptable.</p><p><b>Common errors:</b> Translating only one coordinate, dropping the negative velocity in part (c), calling each individual momentum conserved, or interpreting matter-only momentum change as failure of translation symmetry when a field carries momentum.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> For generalized coordinates <i>q<sub>i</sub></i>, define</p><span class=\"fl-display\">E=\\sum_i\\dot q_i\\frac{\\partial \\mathcal L}{\\partial \\dot q_i}-\\mathcal L</span><p>Using the Euler-Lagrange equations and differentiating along a solution gives</p><span class=\"fl-display\">\\frac{dE}{dt}=-\\frac{\\partial\\mathcal L}{\\partial t}.</span><p>If the Lagrangian has no explicit time dependence, the right side vanishes. The same prepared state is governed by the same action after a common time shift, and the associated Noether quantity is conserved.</p><p><b>(b)</b> Here <span class=\"fl-inline\">p=\\partial L/\\partial\\dot x=m\\dot x</span>, so</p><span class=\"fl-display\">E=\\dot x p-\\mathcal L=m\\dot x^2-\\left(\\frac12 m\\dot x^2-\\frac12 kx^2\\right)=\\frac12 m\\dot x^2+\\frac12 kx^2</span><p>This is the familiar sum of kinetic and oscillator potential energy.</p><p><b>(c)</b> The kinetic term is</p><span class=\"fl-display\">\\frac12  m\\dot x^2=\\frac12 (2.00)(1.20)^2=1.44\\,\\mathrm{J}.</span><p>The potential term is</p><span class=\"fl-display\">\\frac12  kx^2=\\frac12 (8.00)(0.300)^2=0.360\\,\\mathrm{J}.</span><p>Therefore</p><span class=\"fl-display\">E=1.44+0.360=1.80\\,\\mathrm{J}.</span><p>Both terms are nonnegative, and the units reduce to joules.</p><p><b>(d)</b> The canonical momentum remains <span class=\"fl-inline\">p=m\\dot x</span>, while</p><span class=\"fl-display\">E=\\frac12  m\\dot x^2+\\frac12  kx^2-F(t)x.</span><p>Since</p><span class=\"fl-display\">\\frac{\\partial\\mathcal L}{\\partial t}=\\dot F(t)x,</span><p>the identity gives</p><span class=\"fl-display\">\\frac{dE}{dt}=-\\dot F(t)x.</span><p>The oscillator-plus-time-dependent interaction is not invariant under a time shift if the prescribed function <i>F(t)</i> is left fixed. The mechanical oscillator energy without the interaction term changes at rate <span class=\"fl-inline\">F(t)\\dot x</span>. There is no conflict: the external actuator supplies or absorbs energy. Modeling its coordinates and stored energy restores an autonomous enlarged system with a closed total ledger.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the Noether energy, 1 point for <i>dE/dt=-∂L/∂ t</i>, and 1 point for connecting no explicit <i>t</i> to time-translation invariance.</li><li><b>(b), 3 points:</b> 1 point for <span class=\"fl-inline\">p=m\\dot x</span>, 1 point for the Legendre combination, and 1 point for the final kinetic-plus-potential form.</li><li><b>(c), 3 points:</b> 1 point for <i>1.44 J</i>, 1 point for <i>0.360 J</i>, and 1 point for <i>1.80 J</i> with units.</li><li><b>(d), 3 points:</b> 1 point for the canonical energy including <i>-F(t)x</i>, 1 point for <span class=\"fl-inline\">dE/dt=-\\dot F x</span>, and 1 point for explaining energy exchange with the included drive.</li></ul><p><b>Acceptable alternatives:</b> In part (a), an equivalent derivation of the general Noether-energy identity from the Euler-Lagrange equations is acceptable. In part (b), direct differentiation of the oscillator energy using the equation of motion is acceptable. In part (d), a different sign convention for the external potential earns credit if the force, canonical energy, and power signs remain consistent.</p><p><b>Common errors:</b> Claiming time reversal rather than time translation causes energy conservation, omitting the interaction term from the canonical energy, confusing <span class=\"fl-inline\">F\\dot x</span> with <span class=\"fl-inline\">-\\dot F x</span> without specifying which energy is being differentiated, or treating an externally driven subsystem as closed.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> In cylindrical coordinates the kinetic term contains</p><span class=\"fl-display\">\\frac12  m\\left(\\dot\\rho^2+\\rho^2\\dot\\phi^2+\\dot z^2\\right).</span><p>An axisymmetric potential depends on <i>ρ</i> and <i>z</i>, not on the azimuth <i>φ</i>. Thus <i>∂L/∂φ=0</i>, and the conjugate momentum is</p><span class=\"fl-display\">p_\\phi=\\frac{\\partial\\mathcal L}{\\partial\\dot\\phi}=m\\rho^2\\dot\\phi=L_z.</span><p>Only rotation about the <i>z</i>-axis is guaranteed, so only <i>L<sub>z</sub></i>, not necessarily the full angular-momentum vector, follows from this symmetry.</p><p><b>(b)</b> Initially,</p><span class=\"fl-display\">L_z=(0.200)(0.400)^2(5.00)=(0.200)(0.160)(5.00)=0.160\\,\\mathrm{kg\\,m^2/s}.</span><p>With no external <i>z</i>-torque, this value is retained. At <i>ρ'=0.200 m</i>,</p><span class=\"fl-display\">\\dot\\phi'=\\frac{L_z}{m{\\rho'}^2}=\\frac{0.160}{(0.200)(0.200)^2}=20.0\\,\\mathrm{rad/s}.</span><p>Halving the radius reduces <i>mρ<sup>2</sup></i> by four, so angular speed rises by four.</p><p><b>(c)</b> A locally conserved density <i>ρ<sub>c</sub></i> and current <b><i>j</i></b> satisfy</p><span class=\"fl-display\">\\frac{\\partial\\rho_c}{\\partial t}+\\nabla\\cdot \\mathbf j=0.</span><p>Integrating over a fixed volume and applying the divergence theorem gives</p><span class=\"fl-display\">\\frac d{dt}\\int_V\\rho_c\\,dV=-\\int_V\\nabla\\cdot \\mathbf j\\,dV=-\\oint_{\\partial V}\\mathbf j\\cdot  d\\mathbf A.</span><p>Local conservation specifies how the quantity moves; it is stronger than merely declaring a universal total constant.</p><p><b>(d)</b> Positive outward flux is assigned <i>+0.300 C s<sup>−1</sup></i>. Therefore</p><span class=\"fl-display\">\\frac{dQ_{\\mathrm{inside}}}{dt}=-0.300\\,\\mathrm{C/s}.</span><p>The interior loses charge at the rate that the exterior gains it. Conservation applies to the union of inside, outside, and the boundary transport. A subsystem total may change precisely because a conserved current crosses its boundary.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for identifying <i>φ</i> as absent, 1 point for differentiating with respect to <span class=\"fl-inline\">\\dot\\phi</span>, and 1 point for interpreting <i>p<sub>φ</sub>=L<sub>z</sub></i> and the limited axial symmetry.</li><li><b>(b), 3 points:</b> 1 point for <i>0.160 kg m<sup>2</sup> s<sup>−1</sup></i>, 1 point for conserving that value, and 1 point for <i>20.0 rad s<sup>−1</sup></i> with a scaling check.</li><li><b>(c), 3 points:</b> 1 point for the continuity equation, 1 point for integrating over volume, and 1 point for the surface-flux form with correct sign.</li><li><b>(d), 3 points:</b> 1 point for <i>-0.300 C s<sup>−1</sup></i>, 1 point for interpreting the sign, and 1 point for distinguishing subsystem change from closed-total conservation.</li></ul><p><b>Acceptable alternatives:</b> A torque argument may supplement the cyclic-coordinate derivation. Any conserved scalar density may replace electric charge in the continuity discussion if its units and boundary flux are consistent.</p><p><b>Common errors:</b> Assuming all components of angular momentum are conserved in an axisymmetric but nonspherical potential, scaling <span class=\"fl-inline\">\\dot\\phi</span> inversely with <i>ρ</i> instead of <i>ρ<sup>2</sup></i>, or using a positive sign for loss through an outward-oriented surface.</p>"
 },
 "FRQ-09": {
  "page": 31,
  "why": "<p><b>(a)</b> Full parity inversion is</p><span class=\"fl-display\">P\\colon\\mathbf r\\mapsto-\\mathbf r</span><p>It reverses spatial orientation and has determinant <i>-1</i>. A reflection in one plane also has determinant <i>-1</i>. The product of either operation with the other has determinant <i>+1</i>, so they differ by a proper rotation. If the law is already invariant under all proper rotations, testing either improper operation supplies the same additional test of handedness.</p><p><b>(b)</b> Define <i>n'(</i> <b><i>r</i></b> <i>,t)=n(-</i> <b><i>r</i></b> <i>,t)</i>. The time derivative is</p><span class=\"fl-display\">\\frac{\\partial n'}{\\partial t}(\\mathbf r,t)=\\frac{\\partial n}{\\partial t}(-\\mathbf r,t).</span><p>Each spatial derivative acquires one minus sign, and each second derivative acquires two, so</p><span class=\"fl-display\">\\nabla^2n'(\\mathbf r,t)=(\\nabla^2n)(-\\mathbf r,t)</span><p>If <i>n</i> satisfies the diffusion equation, then</p><span class=\"fl-display\">\\frac{\\partial n'}{\\partial t}=D\\nabla^2 n'.</span><p>The set of solutions is closed under parity.</p><p><b>(c)</b> The reflected initial concentration lies entirely in the left half of the box. The original right-heavy state is not equal to its reflected state, but both are valid preparations governed by the same diffusion law. Parity invariance of the law requires a mirrored solution for mirrored initial data; it does not require every individual solution to satisfy <i>n(</i> <b><i>r</i></b> <i>,t)=n(-</i> <b><i>r</i></b> <i>,t)</i>.</p><p><b>(d)</b> Build two geometrically mirrored channels, swap the physical source and detector assemblies, reverse any external polar and axial fields according to their proper rules, and repeat with identical concentration profiles related by parity. A detector offset that remains tied to one electronic channel rather than reversing with the physical pseudoscalar is instrumental. One can also exchange detector channels without mirroring the physics, then mirror the physics without exchanging electronics. A true law-level parity-odd correlation changes sign with the complete physical transformation and survives efficiency calibration.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for full inversion, 1 point for determinant or orientation reasoning, and 1 point for explaining equivalence up to a proper rotation.</li><li><b>(b), 3 points:</b> 1 point for the reflected field, 1 point for the unchanged Laplacian, and 1 point for writing the transformed diffusion equation.</li><li><b>(c), 3 points:</b> 1 point for the left-half image, 1 point for distinguishing state from law, and 1 point for the correct closure-of-solutions criterion.</li><li><b>(d), 3 points:</b> 1 point for mirroring the complete physical preparation, 1 point for a detector or channel-swap control, and 1 point for a sign-tracking criterion that separates physics from bias.</li></ul><p><b>Acceptable alternatives:</b> A one-dimensional proof using <i>x maps to -x</i> is sufficient. A Monte Carlo detector-efficiency correction may replace one of the physical swaps if its parity response is explicitly validated.</p><p><b>Common errors:</b> Demanding that the initial concentration be symmetric, transforming one coordinate while calling it full inversion without accounting for rotation, forgetting that the Laplacian contains second derivatives, or mirroring the source while leaving a chiral detector fixed.</p>"
 },
 "FRQ-10": {
  "page": 32,
  "why": "<p><b>(a)</b> A chiral object cannot be superposed on its mirror image using proper rotations and translations. Molecular enantiomers are chiral states or structures. Their existence does not prove that the electromagnetic law violates parity: a parity-symmetric law can admit two mirror-related molecular solutions with equal energy. Fundamental parity violation instead means that the mirror-transformed process is not governed with equal probability by the same interaction.</p><p><b>(b)</b> For equal concentrations and equal path lengths, the two rotations add linearly:</p><span class=\"fl-display\">\\alpha _{\\mathrm{mix}}=\\frac12 (+12.0^\\circ)+\\frac12 (-12.0^\\circ)=0.</span><p>Equivalently, a racemic mixture has zero enantiomeric excess and therefore zero net optical rotation in this ideal model. This cancellation does not mean the individual molecules are achiral.</p><p><b>(c)</b> \"Clockwise\" requires a direction from which the beam is viewed, and reversing the viewing direction reverses the verbal sense. A distant observer can mirror the molecular drawing, polarization convention, and apparatus while following every parity-even instruction consistently. Optical activity compares a chiral sample with a chosen orientation convention; without transmitting a physical standard or invoking parity-violating physics, it does not select which member of the mirror pair must receive the word \"right.\"</p><p><b>(d)</b> Prepare one enantiomer, polarizer, propagation direction, analyzer, source, and detector geometry. For the parity-transformed trial, use the opposite enantiomer and mirror every physical orientation, including beam path and detector positions. Parity-conserving electromagnetism predicts the correspondingly mirrored rotation: the signed angle reverses when expressed in the original fixed convention, while the complete relation among mirrored sample, propagation direction, and analyzer is unchanged. Residual rotation that fails this mapping suggests incomplete mirroring, contamination, or bias before it suggests new parity violation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for nonsuperposability by proper motions, 1 point for distinguishing chiral state from law, and 1 point for the correct criterion for fundamental parity violation.</li><li><b>(b), 3 points:</b> 1 point for weighting both rotations, 1 point for <i>0<sup>°</sup></i>, and 1 point for interpreting racemic cancellation.</li><li><b>(c), 3 points:</b> 1 point for the viewing-direction ambiguity, 1 point for the mirrored verbal implementation, and 1 point for identifying the need for a shared physical or parity-violating standard.</li><li><b>(d), 3 points:</b> 1 point for replacing the sample by its enantiomer, 1 point for mirroring the complete optical geometry, and 1 point for stating the correspondingly mirrored predicted result.</li></ul><p><b>Acceptable alternatives:</b> Unequal concentrations may be handled with optical rotation proportional to enantiomeric excess. A physically transmitted crystal or glove may be used to remove the ambiguity in part (c), provided it is recognized as a shared chiral object rather than a verbal definition.</p><p><b>Common errors:</b> Calling a racemic mixture nonchiral molecule by molecule, treating clockwise as observer independent, mirroring only the molecular drawing, or claiming that ordinary optical activity alone demonstrates weak-interaction parity violation.</p>"
 },
 "FRQ-11": {
  "page": 33,
  "why": "<p><b>(a)</b> Under an orthogonal transformation <i>R</i>, a polar vector obeys</p><span class=\"fl-display\">\\mathbf v'=R\\mathbf v,</span><p>whereas an axial vector obeys</p><span class=\"fl-display\">\\mathbf a'=(\\det R)R\\mathbf a</span><p>For full inversion, <i>R=-I</i> and <i>det R=-1</i>. Thus a polar vector changes sign, <b><i>v</i></b> <i>'=-</i> <b><i>v</i></b>, while an axial vector remains unchanged, <b><i>a</i></b> <i>'=</i> <b><i>a</i></b>. Proper rotations have determinant <i>+1</i>, so the two vector types transform identically under proper rotations.</p><p><b>(b)</b> Count the inversion signs:</p><ul><li><b><i>r</i></b> <i>·</i> <b><i>p</i></b> is polar dotted with polar, so it is parity-even.</li><li><b><i>S</i></b> <i>·</i> <b><i>p</i></b> is axial dotted with polar, so it is parity-odd and is a pseudoscalar.</li><li><b><i>L</i></b> <i>·</i> <b><i>B</i></b> is axial dotted with axial, so it is parity-even.</li><li><b><i>p</i></b> <i>×</i> <b><i>E</i></b> is axial because it is polar crossed with polar. Therefore <b><i>r</i></b> <i>·(</i> <b><i>p</i></b> <i>×</i> <b><i>E</i></b> <i>)</i> is polar dotted with axial and is parity-odd.</li></ul><p>All four are rotational scalars; parity supplies the extra distinction.</p><p><b>(c)</b> The cross-product types are</p><span class=\"fl-display\">\\mathbf p\\times \\mathbf E:\\text{ axial},\\quad  \\mathbf E\\times \\mathbf B:\\text{ polar},\\quad  \\mathbf L\\times \\mathbf S:\\text{ axial}.</span><p>The second result follows directly under inversion: <i>(-</i> <b><i>E</i></b> <i>)×</i> <b><i>B</i></b> <i>=-(</i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>. For the third, both axial inputs are unchanged by inversion, so their cross product is also unchanged and is axial. The determinant rule is safer than relying on a drawn right-hand gesture.</p><p><b>(d)</b> The term <i>α</i> <b><i>r</i></b> is polar, but <i>β</i> <b><i>S</i></b> is axial when <i>β</i> is an ordinary even scalar. Their sum has no definite polar transformation law, so a parity-invariant equation for a polar force requires <i>β=0</i> or some additional parity-breaking structure. If <i>β</i> is a pseudoscalar, it changes sign under inversion; then <i>β</i> <b><i>S</i></b> changes sign and transforms as a polar vector. Such a coefficient could be built from a parity-odd environmental correlation or supplied by a parity-violating interaction.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the polar rule, 1 point for the determinant factor in the axial rule, and 1 point for the correct full-inversion behavior.</li><li><b>(b), 3 points:</b> 1 point for both even dot products, 1 point for <b><i>S</i></b> <i>·</i> <b><i>p</i></b> as odd, and 1 point for the triple product as odd with the intermediate cross-product type.</li><li><b>(c), 3 points:</b> 1 point for polar-cross-polar as axial, 1 point for polar-cross-axial as polar, and 1 point for axial-cross-axial as axial.</li><li><b>(d), 3 points:</b> 1 point for identifying the mixed transformation types, 1 point for the parity-invariance conclusion, and 1 point for explaining how a pseudoscalar <i>β</i> makes the second term polar.</li></ul><p><b>Acceptable alternatives:</b> A table of inversion signs earns full credit. Tensor notation using the Levi-Civita symbol is welcome if its orientation character is treated consistently.</p><p><b>Common errors:</b> Calling every cross product axial without checking its inputs, treating spin as polar, declaring every rotational scalar parity-even, or adding polar and axial terms as though the labels described only notation.</p>"
 },
 "FRQ-12": {
  "page": 34,
  "why": "<p><b>(a)</b> Electric charge <i>q</i> is a parity-even scalar. Velocity, electric field, and force are polar:</p><span class=\"fl-display\">\\mathbf v\\mapsto-\\mathbf v,\\quad  \\mathbf E\\mapsto-\\mathbf E,\\quad  \\mathbf F\\mapsto-\\mathbf F.</span><p>The magnetic field is axial, so <b><i>B</i></b> <i>maps to</i> <b><i>B</i></b>. Consequently</p><span class=\"fl-display\">q(\\mathbf E+\\mathbf v\\times \\mathbf B)\\mapsto q[-\\mathbf E+(-\\mathbf v)\\times \\mathbf B]=-q(\\mathbf E+\\mathbf v\\times \\mathbf B),</span><p>which has the required polar-force transformation.</p><p><b>(b)</b> The magnetic part is</p><span class=\"fl-display\">\\mathbf v\\times \\mathbf B=(3,0,0)\\times(0,0,2)=(0,-6,0).</span><p>Adding the electric field and multiplying by <i>q=1</i> gives</p><span class=\"fl-display\">\\mathbf F=(0,4,0)+(0,-6,0)=(0,-2,0).</span><p>The numerical components are in the force unit implied by the stated consistent unit system.</p><p><b>(c)</b> The parity-transformed data are</p><span class=\"fl-display\">\\mathbf E'=(0,-4,0),\\quad  \\mathbf v'=(-3,0,0),\\quad  \\mathbf B'=(0,0,2).</span><p>Then</p><span class=\"fl-display\">\\mathbf v'\\times \\mathbf B'=(0,6,0)</span><p>and</p><span class=\"fl-display\">\\mathbf F'=(0,-4,0)+(0,6,0)=(0,2,0).</span><p>This is exactly <i>-</i> <b><i>F</i></b>, the parity transform of the original polar force.</p><p><b>(d)</b> A coil current is produced by moving charges and must be carried into the mirrored apparatus. Although the resulting magnetic field is axial and does not reverse under full inversion, its relation to the mirrored coil geometry and current does transform. Reflecting only the test trajectory while retaining the original sources constructs a different physical experiment. Useful controls include mirroring or mechanically exchanging the full source-detector geometry, reversing currents in separately calibrated trials, swapping detector channels, rotating the apparatus through proper rotations, and verifying that any alleged pseudoscalar changes sign only under the complete improper transformation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for <i>q</i> and the polar quantities, 1 point for axial <b><i>B</i></b>, and 1 point for showing the whole right side transforms as a polar vector.</li><li><b>(b), 3 points:</b> 1 point for the cross product, 1 point for adding <b><i>E</i></b>, and 1 point for <b><i>F</i></b> <i>=(0,-2,0)</i>.</li><li><b>(c), 3 points:</b> 1 point for the transformed inputs, 1 point for the new cross product, and 1 point for <b><i>F</i></b> <i>'=(0,2,0)=-</i> <b><i>F</i></b>.</li><li><b>(d), 3 points:</b> 1 point for identifying the incomplete transformation, 1 point for one full-apparatus reversal, and 1 point for an independent detector or source control.</li></ul><p><b>Acceptable alternatives:</b> SI values with a physically chosen <i>q,</i> <b><i>v</i></b> <i>,</i> <b><i>E</i></b> <i>,</i> <b><i>B</i></b> are acceptable. A single-plane reflection may replace full inversion if followed through with the corresponding orthogonal matrix.</p><p><b>Common errors:</b> Reversing <b><i>B</i></b> under parity, reversing electric charge, leaving <b><i>E</i></b> fixed, evaluating <b><i>B</i></b> <i>×</i> <b><i>v</i></b> instead of <b><i>v</i></b> <i>×</i> <b><i>B</i></b>, or calling a partial trajectory reflection a mirror of the entire experiment.</p>"
 },
 "FRQ-13": {
  "page": 36,
  "why": "<p><b>(a)</b> Parity-even rules relate every permitted construction to an equally permitted mirror construction. Geometry can specify lengths, angles, perpendicular lines, and cyclic sequences, but a remote builder may reflect every diagram and replace every orientation convention consistently. Mechanics and electromagnetism then predict correspondingly mirrored outcomes. Because neither implementation violates the instructions, a verbal algorithm using only those laws cannot select one member of the pair as the absolute \"right.\"</p><p><b>(b)</b> The proposed rule \"wind the coil according to the right-hand rule and call the emerging-field end north\" contains the answer in its premise. A distant builder who uses the left-hand mirror rule and mirrors the north-south labeling obtains a self-consistent electromagnetic apparatus. Current is polar in its spatial direction, while magnetic field is axial; their transformation properties make the complete electromagnetic relation parity-even. A convention chained to another convention cannot create an absolute handedness.</p><p><b>(c)</b> A spoken recipe transmits no chiral physical object, so the mirror ambiguity remains. A transported right-handed glove supplies a shared chiral standard: the receiver can compare objects directly with that sample. Circularly polarized light can also carry handedness physically when both its propagation direction and polarization rotation are specified and received as an actual signal. The latter two do not derive handedness from parity-even words alone; they transmit oriented physical states across the separation.</p><p><b>(d)</b> In polarized beta decay, nuclear spin <b><i>J</i></b> is axial and electron momentum <b><i>p</i></b><i><sub>e</sub></i> is polar. The sign of the reproducible pseudoscalar <b><i>J</i></b> <i>·</i> <b><i>p</i></b><i><sub>e</sub></i> distinguishes mirror-related decay distributions. Instructions can tell the observer how to polarize a stated isotope, measure electron emission relative to the spin, and attach a handedness word to the empirically preferred direction. Because the weak law itself violates parity, the two mirror protocols are not equally probable, so the purely verbal ambiguity is removed by a reproducible physical asymmetry.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the existence of two mirrored implementations, 1 point for explaining why parity-even predictions remain consistent, and 1 point for the impossibility of selecting one by words alone.</li><li><b>(b), 3 points:</b> 1 point for spotting the circular use of the right-hand rule, 1 point for the mirrored pole convention, and 1 point for correct polar-axial electromagnetic reasoning.</li><li><b>(c), 3 points:</b> 1 point for the spoken recipe remaining ambiguous, 1 point for the glove as a shared sample, and 1 point for the physically transmitted light state with propagation direction.</li><li><b>(d), 3 points:</b> 1 point for axial spin and polar momentum, 1 point for the parity-odd correlation, and 1 point for an operational weak-decay procedure.</li></ul><p><b>Acceptable alternatives:</b> A chiral crystal, molecule, or image can replace the glove if it is physically transmitted. Another established parity-violating weak process may replace cobalt beta decay.</p><p><b>Common errors:</b> Treating a map direction or geographic north as universal handedness, omitting the viewing direction of circular polarization, believing a right-hand rule proves itself, or claiming geometry becomes inconsistent in the mirrored implementation.</p>"
 },
 "FRQ-14": {
  "page": 37,
  "why": "<p><b>(a)</b> For zero orbital angular momentum, the orbital parity factor is <i>+1</i>. The product of intrinsic pion parities is therefore</p><span class=\"fl-display\">\\pi _{2\\pi}=(-1)^2=+1,\\quad \\pi _{3\\pi}=(-1)^3=-1.</span><p>The two final states have opposite parity under the assumptions stated in the problem.</p><p><b>(b)</b> Mass and lifetime evidence suggested that the two decay modes came from one parent species. If parity were conserved, a parent in a definite parity state could not decay through the same parity-conserving interaction into both a <i>+1</i> and a <i>-1</i> final state under the stated orbital conditions. Treating the modes as different particles resolved parity but made their near-identical properties mysterious; treating them as one particle required abandoning universal parity conservation in these weak decays.</p><p><b>(c)</b> Lee and Yang separated widespread expectation from direct evidence. Parity had been tested successfully in strong and electromagnetic phenomena, but the weak interaction had not been subjected to comparably decisive mirror tests. The valid conclusion was domain-specific: evidence supported parity where it had been measured, not automatically in every interaction. The next scientific step was a targeted weak-decay experiment rather than another aesthetic argument.</p><p><b>(d)</b> The historical theta and tau modes are decay channels of the same charged kaon. Weak interactions violate parity, so one parent can feed final states of opposite parity. The episode demonstrates that a regularity can look universal when observations cover only a limited domain. Symmetry claims must name the interaction, observable, and experimental reach; anomalies are invitations to test the premise, not merely to multiply unseen entities.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the orbital assumption, 1 point for <i>+1</i> for two pions, and 1 point for <i>-1</i> for three pions.</li><li><b>(b), 3 points:</b> 1 point for the same-parent evidence, 1 point for the parity-conservation contradiction, and 1 point for clearly stating the two historical alternatives.</li><li><b>(c), 3 points:</b> 1 point for the strong/electromagnetic evidence, 1 point for the missing weak test, and 1 point for the domain-limited methodological conclusion.</li><li><b>(d), 3 points:</b> 1 point for charged-kaon identification, 1 point for weak parity violation as the resolution, and 1 point for the general lesson about testing extrapolated symmetries.</li></ul><p><b>Acceptable alternatives:</b> More detailed orbital-parity accounting is acceptable if it reduces to the stated <i>L=0</i> result. Historical particle notation may use <i>θ<sup>+</sup></i>, <i>τ<sup>+</sup></i>, and <i>K<sup>+</sup></i>.</p><p><b>Common errors:</b> Assigning the same parity to two and three pions, forgetting the problem's orbital assumption, saying the strong interaction caused the puzzle, or claiming that equal mass alone logically proves particle identity without the accompanying lifetime and decay evidence.</p>"
 },
 "FRQ-15": {
  "page": 38,
  "why": "<p><b>(a)</b> A proper rotation transforms both vectors and preserves their dot product, so <b><i>J</i></b> <i>·</i> <b><i>p</i></b><i><sub>e</sub></i> is a rotational scalar. Under parity, axial <b><i>J</i></b> remains unchanged while polar <b><i>p</i></b><i><sub>e</sub></i> changes sign:</p><span class=\"fl-display\">\\mathbf J\\cdot \\mathbf p_e\\mapsto \\mathbf J\\cdot (-\\mathbf p_e)=-\\mathbf J\\cdot \\mathbf p_e.</span><p>It is therefore a pseudoscalar. With no additional parity-odd factor, parity conservation would require the coefficient <i>A</i> of <i>cosθ</i> to vanish.</p><p><b>(b)</b> At <i>θ=0</i>, <i>cosθ=1</i>; at <i>θ=π</i>, <i>cosθ=-1</i>. Thus</p><span class=\"fl-display\">\\frac{W(0)}{W(\\pi )}=\\frac{1+A}{1-A}=\\frac{1-0.360}{1+0.360}=\\frac{0.640}{1.360}=0.4706.</span><p>Emission along the spin is less than half as likely as emission opposite the spin in this two-direction comparison. The negative <i>A</i> therefore favors momentum antiparallel to <b><i>J</i></b>.</p><p><b>(c)</b> The forward-backward asymmetry is</p><span class=\"fl-display\">\\mathcal A=\\frac{(1+A)-(1-A)}{(1+A)+(1-A)}=\\frac{2A}2=A=-0.360.</span><p>The normalization <i>W<sub>0</sub></i> cancels, which makes the ratio useful experimentally.</p><p><b>(d)</b> First reverse the nuclear polarization <b><i>J</i></b> while keeping detector locations and electronics fixed; a true <b><i>J</i></b> <i>·</i> <b><i>p</i></b><i><sub>e</sub></i> term reverses sign, whereas a fixed efficiency imbalance does not. Second interchange or rotate the opposing detectors while reproducing the same physical polarization, separating channel gain from physical direction. An unpolarized or warmed sample should remove the asymmetry. Magnetic-field reversals and calibrations should also track ordinary charged-particle bending, because a field-dependent detector effect can imitate a spin-correlated count difference if not independently measured.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for rotational-scalar reasoning, 1 point for the parity sign, and 1 point for the requirement <i>A=0</i> under parity conservation.</li><li><b>(b), 3 points:</b> 1 point for evaluating both directions, 1 point for <i>0.4706</i>, and 1 point for interpreting emission opposite the spin as favored.</li><li><b>(c), 3 points:</b> 1 point for the asymmetry expression, 1 point for cancellation to <i>A</i>, and 1 point for <i>-0.360</i> with correct sign.</li><li><b>(d), 3 points:</b> 1 point for polarization reversal, 1 point for detector exchange or rotation, and 1 point for an unpolarized or magnetic-systematics control.</li></ul><p><b>Acceptable alternatives:</b> Integrated hemisphere asymmetries may replace the two-angle asymmetry if calculated from the stated distribution. A likelihood fit for <i>A</i> is acceptable when the sign behavior under reversals is described.</p><p><b>Common errors:</b> Treating spin as polar, changing both <b><i>J</i></b> and <b><i>p</i></b><i><sub>e</sub></i> under parity, inverting the ratio in part (b), losing the negative sign, or reversing a magnetic field without tracking how it changes particle trajectories and detector acceptance.</p>"
 },
 "FRQ-16": {
  "page": 39,
  "why": "<p><b>(a)</b> Helicity is the spin projection along momentum,</p><span class=\"fl-display\">h=\\frac{\\mathbf S\\cdot \\mathbf p}{|\\mathbf p|}</span><p>Spin is axial and is unchanged under parity, while momentum is polar and changes sign. The numerator therefore reverses and the positive denominator does not:</p><span class=\"fl-display\">h\\mapsto-h.</span><p>Helicity is parity-odd. This statement concerns spatial inversion, not an arbitrary proper rotation of both vectors.</p><p><b>(b)</b> For collinear velocities, the observer measures</p><span class=\"fl-display\">v'=\\frac{v-u}{1-vu/c^2}=\\frac{0.800c-0.900c}{1-(0.800)(0.900)}=\\frac{-0.100c}{0.280}=-0.357c.</span><p>The observer has overtaken the massive particle, so its momentum points along <i>-x</i>. For a collinear boost, the spin projection retains its original <i>+x</i> orientation in this setup. The spin-momentum projection changes sign, and the observer assigns the opposite helicity. This demonstrates that helicity of a massive particle is not invariant under all proper Lorentz boosts.</p><p><b>(c)</b> For an ideal massless particle, <i>v=c</i>. Any subluminal observer has</p><span class=\"fl-display\">v'=\\frac{c-u}{1-u/c}=c.</span><p>No inertial observer can overtake it and reverse its momentum direction. Consequently massless-particle helicity is invariant under proper, orthochronous Lorentz transformations, although parity would still map one helicity to the opposite if the mirror state exists.</p><p><b>(d)</b> Helicity is a state-dependent projection of spin on momentum. Chirality is a quantum-field representation property defined by left- and right-chiral projection operators. A massive field contains both chiral components, and helicity can change with observer motion, so the terms are not exact synonyms. In the massless or highly ultrarelativistic limit, chirality and helicity become tightly aligned for particle states: a left-chiral particle is observed predominantly with negative helicity, while the corresponding antiparticle relation is reversed. Weak charged-current interactions select left-chiral fermions and right-chiral antifermions; finite mass allows suppressed opposite-helicity components.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the helicity definition, 1 point for axial spin and polar momentum, and 1 point for <i>h maps to -h</i> under parity.</li><li><b>(b), 3 points:</b> 1 point for the relativistic velocity formula, 1 point for <i>v'=-0.357c</i>, and 1 point for explaining the momentum and helicity reversal.</li><li><b>(c), 3 points:</b> 1 point for the impossibility of a superluminal observer, 1 point for <i>v'=c</i>, and 1 point for the proper-Lorentz helicity conclusion.</li><li><b>(d), 3 points:</b> 1 point for distinguishing projection from field representation, 1 point for the qualified ultrarelativistic relation, and 1 point for the correct chiral weak-interaction statement.</li></ul><p><b>Acceptable alternatives:</b> A rapidity argument may replace velocity addition. More advanced spinor language using <span class=\"fl-inline\">\\gamma^5</span> projectors is acceptable if it preserves the massive-versus-massless qualification.</p><p><b>Common errors:</b> Using Galilean subtraction to get <i>-0.100c</i>, claiming no observer can overtake a massive particle, treating a boost as parity, or saying helicity and chirality are exactly identical for a massive fermion.</p>"
 },
 "FRQ-17": {
  "page": 40,
  "why": "<p><b>(a)</b> Antiparticle correspondence reverses the appropriate additive internal quantum numbers while preserving mass and spin magnitude. Electric charge is only one such quantum number. A neutron has zero electric charge, but it carries baryon number <i>+1</i> and has quark content <i>udd</i>; an antineutron has baryon number <i>-1</i> and antiquark content <i>ūd̄d̄</i>. Neutron-antineutron annihilation is possible subject to conservation ledgers, whereas two neutrons are not a particle-antiparticle pair.</p><p><b>(b)</b> With both particles initially at rest, the available center-of-mass energy is their total rest energy:</p><span class=\"fl-display\">E_{\\mathrm{available}}=2m_p c^2=2(938\\,\\mathrm{MeV})=1876\\,\\mathrm{MeV}=1.876\\,\\mathrm{GeV}.</span><p>Converting to joules,</p><span class=\"fl-display\">E=(1.876\\times10^9\\,\\mathrm{eV})(1.602\\times10^{-19}\\,\\mathrm{J/eV})=3.005\\times10^{-10}\\,\\mathrm{J}.</span><p>To three significant figures, <i>E=3.01×10<sup>−10</sup> J</i>. The energy appears as rest energy and kinetic energy of allowed final particles while momentum and all conserved quantum numbers also balance.</p><p><b>(c)</b> <i>C</i> replaces particles by antiparticles and transforms internal charges and fields. <i>P</i> reverses spatial orientation. <i>CP</i> performs both. <i>CPT</i> additionally reverses time and all time-odd quantities. Weak interactions violate <i>P</i>, and experiments have established that <i>CP</i> is also violated in kaon and other systems. Under the broad assumptions of local Lorentz-invariant quantum field theory with the usual quantum structure, CPT is expected to be exact and is tested stringently; this does not imply that <i>C</i>, <i>P</i>, <i>T</i>, or <i>CP</i> is separately exact.</p><p><b>(d)</b> Antihydrogen atoms have been produced, trapped, and spectroscopically studied, so the historical claim that antiatoms did not yet exist is obsolete. CP violation is relevant to the broad conditions for generating a matter-antimatter asymmetry, but the experimentally known Standard Model CP violation does not by itself give a complete quantitative account of the observed cosmic imbalance. Baryogenesis also requires nonequilibrium dynamics and baryon-number-changing physics in the general Sakharov framework, and the needed mechanism remains an active research problem.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for full internal-quantum-number correspondence, 1 point for the neutral neutron-antineutron example, and 1 point for distinguishing the pair from two neutrons.</li><li><b>(b), 3 points:</b> 1 point for <i>1876 MeV=1.876 GeV</i>, 1 point for the electronvolt-to-joule conversion, and 1 point for <i>3.01×10<sup>−10</sup> J</i> with a conservation interpretation.</li><li><b>(c), 3 points:</b> 1 point for distinguishing the four operations, 1 point for the observed <i>P</i> and <i>CP</i> violations, and 1 point for the qualified CPT statement.</li><li><b>(d), 3 points:</b> 1 point for modern antihydrogen status, 1 point for rejecting a complete CP-only explanation, and 1 point for naming additional baryogenesis conditions or the open-problem status.</li></ul><p><b>Acceptable alternatives:</b> More precise current proton mass data may be used if the rounding is shown. Neutral mesons may replace the neutron example. A careful statement of the CPT theorem's assumptions at a more advanced level earns full credit.</p><p><b>Common errors:</b> Assigning negative mass to antimatter, obtaining <i>938 MeV</i> instead of twice that energy, treating <i>CP</i> as exact, inferring separate <i>T</i> symmetry from CPT without considering <i>CP</i>, or claiming known CP violation automatically solves cosmology.</p>"
 },
 "FRQ-18": {
  "page": 41,
  "why": "<p><b>(a)</b> The full spread is</p><span class=\"fl-display\">\\Delta E_{\\mathrm{spread}}=(8.010-7.992)\\,\\mathrm{MeV}=0.018\\,\\mathrm{MeV}=18\\,\\mathrm{keV}.</span><p>Relative to the symmetric reference scale,</p><span class=\"fl-display\">\\frac{\\Delta E_{\\mathrm{spread}}}{E_0}=\\frac{0.018}{8.000}=2.25\\times10^{-3}=0.225\\%.</span><p>The dominant <i>8 MeV</i> scale is much larger than the multiplet splitting.</p><p><b>(b)</b> The shifts from <i>E<sub>0</sub></i> are</p><span class=\"fl-display\">\\delta E_1=-0.008\\,\\mathrm{MeV}=-8\\,\\mathrm{keV},</span><span class=\"fl-display\">\\delta E_2=+0.004\\,\\mathrm{MeV}=+4\\,\\mathrm{keV},</span><span class=\"fl-display\">\\delta E_3=+0.010\\,\\mathrm{MeV}=+10\\,\\mathrm{keV}.</span><p>The largest absolute fractional shift is</p><span class=\"fl-display\">\\frac{0.010}{8.000}=1.25\\times10^{-3}=0.125\\%.</span><p>Such sub-percent departures support a useful approximate classification, although the measurement clearly resolves symmetry breaking.</p><p><b>(c)</b> In</p><span class=\"fl-display\">H=H_0+\\varepsilon H_1</span><p><i>H<sub>0</sub></i> has exact isospin symmetry and organizes states into degenerate multiplets. The perturbation <i>H<sub>1</sub></i> fails the interchange symmetry, and a small dimensionless <i>ε</i> produces energy corrections such as</p><span class=\"fl-display\">\\delta E_a\\approx\\varepsilon\\langle a|H_1|a\\rangle.</span><p>The symmetric basis, quantum numbers, and leading transition relations remain efficient because the corrections are small. The pattern of splittings then measures matrix elements of the breaking physics.</p><p><b>(d)</b> Electromagnetic interactions distinguish charged protons from neutral neutrons, and the unequal up- and down-quark masses break isospin even with electromagnetism removed. One strategy compares several members of mirror or isobaric multiplets, models and subtracts Coulomb contributions, and looks for residual systematic splitting. A more fundamental computational comparison can evaluate the same quantities in lattice calculations with electromagnetism switched off and with <i>m<sub>u</sub>=m<sub>d</sub></i>, then restore each breaking source separately.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for <i>0.018 MeV=18 keV</i>, 1 point for <i>2.25×10<sup>−3</sup></i>, and 1 point for <i>0.225%</i> with scale interpretation.</li><li><b>(b), 3 points:</b> 1 point for all three signed shifts, 1 point for the <i>10 keV</i> maximum, and 1 point for <i>0.125%</i> and the approximate-symmetry conclusion.</li><li><b>(c), 3 points:</b> 1 point for symmetric <i>H<sub>0</sub></i>, 1 point for perturbative splitting by <i>ε H<sub>1</sub></i>, and 1 point for explaining why classifications survive and deviations carry information.</li><li><b>(d), 3 points:</b> 1 point for electromagnetic breaking, 1 point for up-down quark-mass breaking, and 1 point for a comparison that can separate their contributions.</li></ul><p><b>Acceptable alternatives:</b> A root-mean-square splitting may supplement the full spread if clearly defined. Experimental mirror-nucleus comparisons or controlled theoretical calculations are both acceptable separation strategies.</p><p><b>Common errors:</b> Dividing by <i>0.018 MeV</i> instead of <i>E<sub>0</sub></i>, confusing the total spread with the largest shift, calling an approximate symmetry exact, or attributing every proton-neutron difference solely to electric charge.</p>"
 },
 "FRQ-19": {
  "page": 43,
  "why": "<p><b>(a)</b> With <i>h=0</i>,</p><span class=\"fl-display\">\\frac{dV}{d\\phi }=4\\lambda \\phi (\\phi ^2-v^2)</span><p>The stationary points are <i>φ=0</i> and <i>φ=± v</i>. The second derivative is</p><span class=\"fl-display\">\\frac{d^2V}{d\\phi ^2}=4\\lambda (3\\phi ^2-v^2)</span><p>At <i>φ=0</i>, it is <i>-4λ v<sup>2</sup>&lt;0</i>, so the origin is a local maximum. At <i>φ=± v</i>, it is <i>8λ v<sup>2</sup>&gt;0</i>, so both are minima.</p><p><b>(b)</b> The <i>h=0</i> potential is invariant under the discrete operation <i>φ maps to -φ</i>. Either chosen minimum has <i>mean(φ)=+v</i> or <i>-v</i> and is not individually invariant, although the two states are symmetry related. Since <i>V(± v)=0</i> and <i>V(0)=λ v<sup>4</sup></i>, the barrier is</p><span class=\"fl-display\">\\Delta V_{\\mathrm{barrier}}=\\lambda  v^4=0.800\\,\\mathrm{J}.</span><p>This is spontaneous breaking: the law is symmetric and the state selects a sign.</p><p><b>(c)</b> Evaluating at the unperturbed minima is sufficient to first order in small <i>h</i>:</p><span class=\"fl-display\">V(+v)=-hv,\\quad  V(-v)=+hv.</span><p>Therefore</p><span class=\"fl-display\">V(-v)-V(+v)=2hv.</span><p>For <i>hv=0.0300 J</i>,</p><span class=\"fl-display\">V(-v)-V(+v)=0.0600\\,\\mathrm{J}.</span><p>For positive <i>h</i>, the <i>+v</i> state is lower. The small shifts in the locations of the minima affect their energies only at higher order.</p><p><b>(d)</b> The term <i>-hφ</i> is explicitly nonsymmetric under <i>φ maps to -φ</i>, so a prescribed nonzero <i>h</i> is explicit breaking. Choosing one of the degenerate minima when <i>h=0</i> is spontaneous breaking. A residual external field acts like a nonzero <i>h</i> and can bias what might otherwise look spontaneous; it must be measured or extrapolated away. Exact degeneracy of the <i>± v</i> minima is evidence that the underlying <i>h=0</i> law retains the symmetry even though either realized state does not.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the first derivative and all stationary points, 1 point for the second derivative, and 1 point for correctly classifying the maximum and minima.</li><li><b>(b), 3 points:</b> 1 point for the <i>Z<sub>2</sub></i> symmetry, 1 point for law-state distinction and spontaneous selection, and 1 point for the <i>0.800 J</i> barrier.</li><li><b>(c), 3 points:</b> 1 point for the two first-order energies, 1 point for the difference <i>2hv</i>, and 1 point for <i>0.0600 J</i> with the lower minimum identified.</li><li><b>(d), 3 points:</b> 1 point for explicit <i>h</i>, 1 point for spontaneous selection at <i>h=0</i>, and 1 point for correctly interpreting residual fields and exact degeneracy.</li></ul><p><b>Acceptable alternatives:</b> Solving perturbatively for the shifted minima earns full credit if the first-order energy difference is unchanged. A ferromagnet with applied field may be used as an analogy in part (d).</p><p><b>Common errors:</b> Calling <i>φ=0</i> a minimum, forgetting the factor <i>2</i> in the energy splitting, describing the <i>h</i> term as spontaneous, or inferring law-level asymmetry merely because one experimental run selects <i>+v</i>.</p>"
 },
 "FRQ-20": {
  "page": 45,
  "why": "<p><b>(a)</b> Under parity, the matrix element transforms as</p><span class=\"fl-display\">\\langle f|O|i\\rangle\\mapsto\\pi_f\\pi_O\\pi_i\\langle f|O|i\\rangle</span><p>Here</p><span class=\"fl-display\">\\pi _f\\pi _O\\pi _i=(+1)(-1)(+1)=-1.</span><p>If the Hamiltonian and states obey parity symmetry, the physical matrix element must equal its transformed value. Hence</p><span class=\"fl-display\">\\langle f|O|i\\rangle=-\\langle f|O|i\\rangle,</span><p>so <i>mean(f|O|i)=0</i>. The transition is forbidden through that parity-odd operator in the parity-conserving theory.</p><p><b>(b)</b> For equal phase space and normalization, rates are proportional to squared amplitude magnitude. Therefore</p><span class=\"fl-display\">\\frac{\\Gamma_{\\mathrm{forbidden}}}{\\Gamma_{\\mathrm{reference}}}=\\left|\\frac{\\mathcal M_{\\mathrm{small}}}{\\mathcal M_{\\mathrm{ref}}}\\right|^2=(0.020)^2=4.0\\times10^{-4}.</span><p>This is <i>0.040%</i>. A small symmetry-breaking amplitude produces an even smaller rate, illustrating why precision measurements are valuable.</p><p><b>(c)</b> First define parity as the operation and transform the complete source, spin preparation, momentum analysis, external fields, and detector geometry. Classify <b><i>S</i></b> as axial and <b><i>p</i></b> as polar, so the claimed average should reverse sign. Check whether magnetic fields, beam polarization, target chirality, or boundaries already supply a pseudoscalar. Calibrate acceptance with unpolarized states, swap opposing detectors, reverse spin without changing electronics, rotate the apparatus by proper rotations, and repeat with interaction channels in which parity violation should be absent. Demonstrate that the sign follows the physical correlation rather than a named channel. Only after these controls should a persistent effect be assigned to the tested interaction's domain.</p><p><b>(d)</b> A continuous symmetry supplies infinitesimal generators and, through Noether's theorem, conservation laws and currents. A discrete symmetry such as parity instead classifies states, constrains correlations, and produces selection rules. An approximate symmetry organizes dominant structure while its small splittings measure weaker terms. Explicit breaking identifies a nonsymmetric term or external source in the governing description. Spontaneous breaking reveals that a symmetric law has multiple equivalent states and the realized state selects one. Together, these cases turn symmetry into both a compression tool and a diagnostic: success predicts relations, while the detailed pattern of failure identifies new interactions, environments, or histories.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> 1 point for the parity-factor product, 1 point for obtaining the minus sign, and 1 point for the zero-matrix-element selection rule.</li><li><b>(b), 3 points:</b> 1 point for rate proportional to amplitude squared, 1 point for <i>4.0×10<sup>−4</sup></i>, and 1 point for <i>0.040%</i> with interpretation.</li><li><b>(c), 3 points:</b> 1 point for transforming the complete object and classifying the pseudoscalar, 1 point for identifying environmental or detector confounders, and 1 point for at least two decisive reversal or null controls tied to interaction domain.</li><li><b>(d), 3 points:</b> 1 point for continuous and discrete roles, 1 point for approximate and explicit breaking, and 1 point for spontaneous breaking plus a coherent statement of what each teaches.</li></ul><p><b>Acceptable alternatives:</b> An amplitude-level commutator proof may replace the parity-eigenvalue argument. A concrete beta-decay, scattering, or molecular experiment may be used for the audit if all requested control categories are addressed.</p><p><b>Common errors:</b> Applying Noether's one-parameter argument directly to parity, forgetting to square the amplitude ratio, declaring every nonzero pseudoscalar fundamental without transforming the apparatus, or using \"broken symmetry\" without distinguishing a breaking term from an asymmetric state.</p>"
 }
});
