Feynman.add('1-14', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The line integral sums <b><i>F</i></b><i>· d</i><b><i>r</i></b> along the actual path. The dot product selects the component of force tangent to each infinitesimal displacement, and the integral accommodates a curved path or position-dependent force.</p>",
  "other": {
   "A": "<p>A cross product measures a vector perpendicular to force and displacement. Work is scalar, so a cross-product integral is not its definition.</p>",
   "B": "<p>For a conservative force, <i>W=-Δ U</i>, not <i>+Δ U</i>. Nonconservative forces may not have a position-only potential at all.</p>",
   "C": "<p><i>FL</i> is valid only for a constant force parallel to a straight displacement. It omits both changing force and the angular projection, so it is not the general definition.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>Project the force onto the displacement first. The pull has a forward component <span class=\"fl-inline\">50.0\\cos60^\\circ=25.0\\,\\mathrm N</span>. Its vertical component has no displacement along which to do work.</p><span class=\"fl-display\">W=F\\Delta r\\cos\\theta=(50.0)(6.00)\\cos60^\\circ\\,\\mathrm{J}=150\\,\\mathrm{J}</span><p>The forward component makes the work positive. Reversing the displacement while keeping the force fixed would change the sign.</p>",
  "other": {
   "B": "<p>Work would be zero if force and displacement were perpendicular. Here the angle is <i>60°</i>, whose cosine is <i>1/2</i>, not zero.</p>",
   "C": "<p><i>75.0 J</i> results from applying an extra factor of <i>1/2</i>. There is no kinetic-energy factor in constant-force work.</p>",
   "D": "<p><i>300 J=FΔ r</i> ignores the angle and treats the entire force as parallel to the displacement.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>Instantaneous power is <i>P=</i><b><i>F</i></b><i>·</i><b><i>v</i></b>. North and east are perpendicular, so their dot product is zero. The force may turn the velocity without changing kinetic energy at that instant.</p>",
  "other": {
   "A": "<p>Positive power requires a force component in the velocity direction. The stated geometry has none.</p>",
   "B": "<p>Negative power requires a component opposite velocity. North is neither east nor west, so the force is not opposing the motion.</p>",
   "C": "<p>Mass is unnecessary. Power follows directly from force and velocity. Mass would matter for the resulting acceleration, not for deciding that this dot product vanishes.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Along any smooth version of this stated path,</p><span class=\"fl-display\">W=\\int_0^2 2x\\,dx+\\int_0^1 3\\,dy=(4+3)\\,\\mathrm{J}=7\\,\\mathrm{J}</span><p>Equivalently, use <i>y=x/2</i>, so <i>dy=dx/2</i>, and integrate <i>2x+3/2</i> from <i>0</i> to <i>2</i>.</p>",
  "other": {
   "A": "<p><i>3 J</i> is only <i>∫ 3 dy=3(1-0)</i>, omitting the <i>x</i>-part.</p>",
   "C": "<p><i>10 J</i> incorrectly multiplies or otherwise combines the two component contributions rather than adding their line integrals.</p>",
   "D": "<p><i>4 J</i> is only the <i>x</i>-part, <i>∫<sub>0</sub><sup>2</sup> 2x dx</i>, and omits the vertical-force contribution.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>Count the work supplied by the pull as positive and the work removed by friction as negative. Gravity and the supporting force are perpendicular to the motion here.</p><span class=\"fl-display\">W_\\mathrm{net}=(200-80+0+0)\\,\\mathrm{J}=120\\,\\mathrm{J}</span><p>The work–energy theorem gives <span class=\"fl-inline\">\\Delta K=W_{\\rm net}</span>, so the cart gains <span class=\"fl-inline\">120\\,\\mathrm J</span> of kinetic energy. The pull alone supplied more than the cart retained.</p>",
  "other": {
   "B": "<p><i>-120 J</i> reverses the sign after correctly finding the magnitude. The forward pull's positive work is larger than friction's negative work.</p>",
   "C": "<p><i>-280 J</i> assigns both contributions a negative sign. That is inconsistent with the pull being specified to do positive work.</p>",
   "D": "<p><i>280 J</i> adds the magnitude of friction work instead of its signed value. Friction opposes the cart's displacement.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>From work-energy,</p><span class=\"fl-display\">36.0\\,\\mathrm{J}=\\Delta K=\\frac12 (2.00\\,\\mathrm{kg})v_f^2</span><p>so <i>v<sub>f</sub><sup>2</sup>=36.0 m<sup>2</sup> s<sup>−2</sup></i> and <i>v<sub>f</sub>=6.00 m s<sup>−1</sup></i>. The positive work produces a physically sensible speed increase from rest.</p>",
  "other": {
   "B": "<p><i>3.00 m s<sup>−1</sup></i> follows from dividing <i>36</i> by <i>2m</i> without taking the correct kinetic-energy relationship.</p>",
   "C": "<p><i>4.24 m s<sup>−1</sup></i> would result from treating <span class=\"fl-inline\">36=\\tfrac12(4)v^2</span>, effectively doubling the stated mass.</p>",
   "D": "<p><i>18.0 m s<sup>−1</sup></i> is <i>W/m</i>, which has units of speed squared, not speed.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>During a short time <span class=\"fl-inline\">dt</span> the particle moves by <span class=\"fl-inline\">d\\mathbf r=\\mathbf v\\,dt</span>. Insert this displacement into the work done by the specified force.</p><span class=\"fl-display\">dW=\\mathbf F\\cdot d\\mathbf r=(\\mathbf F\\cdot\\mathbf v)\\,dt.</span><span class=\"fl-display\">P=\\frac{dW}{dt}=\\mathbf F\\cdot\\mathbf v.</span><p>The units are <span class=\"fl-inline\">\\mathrm{N\\,m/s}=\\mathrm W</span>. A transverse force can turn the particle while supplying zero power at that instant.</p>",
  "other": {
   "A": "<p><i>F/v</i> has the wrong dimensions and ignores the angle between force and velocity.</p>",
   "B": "<p>Multiplying energy by a duration gives joule-seconds. Average power is the work divided by the elapsed time.</p>",
   "D": "<p>This product gives <span class=\"fl-inline\">\\mathrm{N\\,m/s^2}</span>. At a turning point with zero velocity, force and acceleration can both be large while the instantaneous power is zero.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>The suitcase's mechanical account has zero work and zero kinetic-energy change. The person nevertheless maintains muscle tension through biochemical and microscopic processes, converting chemical energy and releasing heat. The two claims concern different systems and energy stores.</p>",
  "other": {
   "A": "<p>Zero external mechanical work on the suitcase does not require zero internal physiological energy conversion. Conflating those accounts creates the apparent paradox.</p>",
   "B": "<p>Upward force alone does not imply positive work. The suitcase displacement is zero, so the force's mechanical work on it is zero.</p>",
   "C": "<p>Gravity also acts through zero displacement and therefore does zero work during the stationary hold.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>The work of one force is the integral of its signed tangential component along the path. Negative contributions must outweigh positive ones for that integral to be negative.</p><span class=\"fl-display\">W_i=\\int \\mathbf F_i\\cdot d\\mathbf r.</span><p>Another force could supply more positive work. Only the sum over all forces determines the kinetic-energy change.</p>",
  "other": {
   "A": "<p>Conservative forces can do negative work. For example, gravity does negative work on a rising object while increasing gravitational potential energy.</p>",
   "B": "<p>Negative work is coordinate independent. A particle could move in any direction while the force has an opposing component.</p>",
   "D": "<p>One force can do negative work while another does larger positive work. Only negative net work necessarily reduces kinetic energy.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 6,
  "why": "<p>Since <i>d</i><b><i>r</i></b><i>=(d</i><b><i>r</i></b><i>/dt)dt</i>, substitution into the line integral gives</p><span class=\"fl-display\">W=\\int_{t_a}^{t_b}\\mathbf F(\\mathbf r(t),t)\\cdot \\frac{d\\mathbf r}{dt}\\,dt</span><p>When <i>t</i> is physical time, the integrand is instantaneous power.</p>",
  "other": {
   "B": "<p>A cross product produces a vector and selects a perpendicular relation; work requires a scalar dot product.</p>",
   "C": "<p><i>∫</i><b><i>F</i></b> <i>dt</i> is impulse, a vector with momentum units, not work.</p>",
   "D": "<p><i>Fv<sup>2</sup>dt</i> has incorrect dimensions and does not implement the force-displacement projection.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>On a fixed frictionless track, the allowed infinitesimal displacement is tangent to the track while the contact force is normal. Therefore <b><i>N</i></b><i>· d</i><b><i>r</i></b><i>=0</i>, even when <i>N</i> is large.</p>",
  "other": {
   "A": "<p>The normal force is generally not zero. It supplies whatever perpendicular acceleration is needed to follow the track, subject to the contact condition.</p>",
   "B": "<p>Normal force need not cancel gravity. On a curved track their vector sum often provides centripetal acceleration.</p>",
   "C": "<p>\"Contact force\" is not a guarantee of conservativeness. Frictional contact is path dependent, and a moving constraint can transfer energy.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>Gravity has a component along the motion and does work <i>mgh</i> during a downward height change. The normal force redirects the velocity without changing its magnitude through work.</p>",
  "other": {
   "B": "<p>The normal force is perpendicular to each displacement and does no work under the stated ideal assumptions. It affects path curvature, not kinetic energy.</p>",
   "C": "<p>Gravity can do work, but the normal force cannot contribute equal work because its contribution is zero.</p>",
   "D": "<p>Curvature does not prevent work. A line integral projects gravity along every small path segment, yielding a result dependent only on the vertical endpoints.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>With a fixed string length, the bob's instantaneous displacement is tangent to its circular arc and tension points along the radial string. The dot product is zero, so tension does no work.</p>",
  "other": {
   "B": "<p>Tension and gravity do not generally cancel. Their radial and tangential roles vary with position and speed.</p>",
   "C": "<p>The bob accelerates even at constant speed because its direction changes, and its speed usually changes as gravity does work. Zero tension work does not imply zero total acceleration.</p>",
   "D": "<p>Tension is normally nonzero; it helps provide the radial acceleration of the bob.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 7,
  "why": "<p>The point of contact with a moving wall can have a velocity along the normal. For a ball bouncing elastically in one dimension off a massive wall moving at speed <span class=\"fl-inline\">u</span>, reverse the signed velocity relative to the wall.</p><span class=\"fl-display\">v_f-u=-(v_i-u)</span><span class=\"fl-display\">v_f=2u-v_i.</span><p>A wall approaching the ball can increase its speed. The source maintaining the wall's motion supplies the added energy.</p>",
  "other": {
   "A": "<p>Fixed-pivot, fixed-length pendulum tension is perpendicular to the bob's displacement and therefore does no work.</p>",
   "C": "<p>On a stationary smooth wire, the normal constraint is perpendicular to the bead's laboratory displacement and does zero work.</p>",
   "D": "<p>A planet's central force is a physical interaction, not the moving geometrical constraint at issue.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 7,
  "why": "<p>A force perpendicular to velocity can rotate the momentum vector while doing zero work. Uniform circular motion is the standard illustration.</p>",
  "other": {
   "A": "<p>Perpendicularity at every instant makes this force's power <b><i>F</i></b><i>·</i><b><i>v</i></b> zero throughout. It therefore contributes no kinetic-energy change; if it is the only force doing work, <i>K</i> remains constant.</p>",
   "B": "<p>For fixed mass, <span class=\"fl-inline\">K=\\tfrac12mv^2</span>. Since this force has zero instantaneous power throughout, it can redirect velocity but cannot change the numerical value of <i>v<sup>2</sup></i>.</p>",
   "C": "<p>A physical force does not alter the theorem. The theorem continues to relate total work to kinetic-energy change.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 7,
  "why": "<p>Energy gives the speed along the proposed path. At the top of a circular loop the inward direction is downward, so</p><span class=\"fl-display\">mg+N=mv^2/R</span><span class=\"fl-display\">N=m(v^2/R-g).</span><p>The track can push inward but cannot pull the bead outward. Keeping contact there requires <span class=\"fl-inline\">N\\ge0</span> and hence <span class=\"fl-inline\">v^2\\ge gR</span>.</p>",
  "other": {
   "A": "<p>The normal force does zero work on a bead following a fixed smooth track. Positive normal work is neither needed nor available in that idealization.</p>",
   "C": "<p>Gravity's conservativeness is already established and does not decide whether the bead loses contact.</p>",
   "D": "<p>Changing the zero of potential shifts all potential values equally and has no effect on the predicted speed or contact.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>Kinetic friction lies opposite the tangential sliding direction, so <b><i>f</i></b><i><sub>k</sub>· d</i><b><i>r</i></b><i>&lt;0</i>. Its accumulated work usually depends on path length, unlike the ideal normal force's zero work.</p>",
  "other": {
   "A": "<p>Kinetic energy remains well-defined as <span class=\"fl-inline\">\\tfrac12mv^2</span>. Friction changes it through work; it does not invalidate the quantity.</p>",
   "B": "<p>Gravity remains conservative whether the track is smooth or rough.</p>",
   "D": "<p>On a curved or inclined track, normal force generally differs from weight and can vary with speed.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>Since <span class=\"fl-inline\">\\mathbf F_{\\rm net}=\\mathbf F_g+\\mathbf F_s+\\mathbf F_c</span>,</p><span class=\"fl-display\">W_\\mathrm{net}=\\int(\\mathbf F_g+\\mathbf F_s+\\mathbf F_c)\\cdot d\\mathbf r=W_g+W_s+W_c</span><p>For an ideal fixed constraint, one can then set <i>W<sub>c</sub>=0</i>.</p>",
  "other": {
   "A": "<p>A constraint determines allowed geometry but does not replace all physical force work.</p>",
   "C": "<p>Work contributions add because integration and the dot product are linear. Multiplying works has units of energy cubed and no role here.</p>",
   "D": "<p>The spring's sign depends on displacement relative to equilibrium; it is not always subtracted. The constraint contribution also must at least be identified.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 8,
  "why": "<p>The platform's upward normal force and the ball's upward laboratory displacement have a positive dot product. The moving platform can therefore transfer energy to the ball.</p>",
  "other": {
   "A": "<p>Gravity's direction does not set the sign of work by a different force. The normal force here points with the displacement.</p>",
   "B": "<p>Work is well-defined in the chosen laboratory frame. It is the line integral of the normal force along the ball's displacement.</p>",
   "D": "<p>The zero-work rule applies to a fixed ideal constraint with force perpendicular to allowed laboratory displacement. It is not a universal property of normal forces.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 8,
  "why": "<p>A fixed geometry keeps the contact point from supplying motion, and frictionless contact leaves only a normal force perpendicular to the tangent displacement. Together these assumptions justify zero constraint work.</p>",
  "other": {
   "A": "<p>Circular geometry is unnecessary, and a constant normal-force magnitude does not guarantee perpendicularity to displacement if the constraint moves.</p>",
   "B": "<p>Roughness introduces tangential friction, so the contact force can do work even if speed happens to be constant because another force compensates.</p>",
   "C": "<p>A horizontal orientation and absent gravity do not by themselves exclude a moving surface or friction.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 9,
  "why": "<p>Path independence is the defining global feature: all allowed paths from the same initial point to the same final point give equal work. This permits a single-valued endpoint function <i>U</i>.</p>",
  "other": {
   "B": "<p>A conservative force can vary strongly with position, as <i>GMm/r<sup>2</sup></i> does.</p>",
   "C": "<p>Springs point toward equilibrium and point gravity toward a source, but conservative forces need not point toward the coordinate origin. The origin is a descriptive choice.</p>",
   "D": "<p>Conservative work can be positive, negative, or zero depending on endpoints and direction. Gravity, for example, does negative work on ascent.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 9,
  "why": "<p>For a conservative force,</p><span class=\"fl-display\">\\oint \\mathbf F\\cdot d\\mathbf r=-\\Delta U=0</span><p>because the path returns to its initial configuration. The condition is equivalent to path independence in the ordinary domain considered.</p>",
  "other": {
   "A": "<p>Conservative closed-loop work cannot be positive; reversing the loop would change its sign and contradict path independence.</p>",
   "B": "<p>Dependence on path length is characteristic of forces such as constant kinetic friction, not conservative work.</p>",
   "D": "<p>Work has the same units as potential energy but is not equal to a single endpoint's potential value. For a closed path, initial and final <i>U</i> are equal.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 9,
  "why": "<p>Work done by a conservative force transfers energy out of its potential when the work is positive. Write the change using final minus initial potential energy.</p><span class=\"fl-display\">W_{\\mathrm{cons},A\\to B}=U_A-U_B=-(U_B-U_A)</span><p>Here <span class=\"fl-inline\">\\Delta U=-W_{\\rm cons}=-12\\,\\mathrm J</span>. Returning along any path would restore the original potential energy and give <span class=\"fl-inline\">-12\\,\\mathrm J</span> of work by the force.</p>",
  "other": {
   "A": "<p>Zero would apply only if the force did zero work or the endpoints had equal potential.</p>",
   "B": "<p>Adding a constant changes both <i>U<sub>A</sub></i> and <i>U<sub>B</sub></i> equally, so their difference remains fixed at <i>-12 J</i>.</p>",
   "D": "<p><i>+12 J</i> misses the minus sign. Positive conservative work corresponds to declining potential energy.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 10,
  "why": "<p>The additive constant is gauge freedom. Potential values shift on paper, but force, energy differences, work, turning points relative to total energy, and dynamics do not change.</p>",
  "other": {
   "A": "<p>Work by the conservative force depends on <i>U<sub>A</sub>−U<sub>B</sub></i>. Adding the same <i>C</i> to both cancels from this difference.</p>",
   "C": "<p>Conservativeness is a property of the force and domain. A bookkeeping shift of potential zero cannot change it.</p>",
   "D": "<p>Force depends on spatial derivatives, <b><i>F</i></b><i>=-</i><b><i>∇</i></b> <i>U</i>. The gradient of a constant is zero, so the force is unchanged.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 10,
  "why": "<p>The work-energy theorem counts the work of every force. Under the stated assumptions that sum is just the negative change in the time-independent potential.</p><span class=\"fl-display\">\\Delta K=W_{\\rm cons}=-\\Delta U</span><span class=\"fl-display\">\\Delta(K+U)=0.</span><p>For example, a falling ball can gain kinetic energy while losing exactly as much gravitational potential energy.</p>",
  "other": {
   "A": "<p>Kinetic and potential energies generally trade. A falling object gains <i>K</i> while losing <i>U</i>.</p>",
   "B": "<p>A conservative force can change speed, so momentum magnitude need not be constant. In a spring oscillation it changes continuously.</p>",
   "C": "<p>The conserved combination has a plus sign because <i>W<sub>cons</sub>=-Δ U</i>, so <i>Δ K+Δ U=0</i>.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 10,
  "why": "<p>With upward height positive,</p><span class=\"fl-display\">\\Delta U_g=mg\\Delta y=(2.00)(9.80)(-3.00)\\,\\mathrm{J}=-58.8\\,\\mathrm{J}</span><p>Gravity would do <i>+58.8 J</i> of work, consistent with <i>W<sub>g</sub>=-Δ U<sub>g</sub></i>.</p>",
  "other": {
   "B": "<p><i>6.00 J</i> incorrectly multiplies mass by distance without <i>g</i> and gives the wrong sign.</p>",
   "C": "<p><i>-6.00 J</i> has the downward sign but still omits gravitational acceleration.</p>",
   "D": "<p><i>+58.8 J</i> is the magnitude with the sign appropriate to rising, not falling.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 10,
  "why": "<p>Spring energy changes from</p><span class=\"fl-display\">U_i=\\frac12 (200)(0.300)^2\\,\\mathrm{J}=9.00\\,\\mathrm{J}</span><p>to</p><span class=\"fl-display\">U_f=\\frac12 (200)(0.100)^2\\,\\mathrm{J}=1.00\\,\\mathrm{J}</span><p>Thus <span class=\"fl-inline\">W_s=U_i-U_f=+8.00\\,\\mathrm J</span>. Relaxation releases stored potential energy.</p>",
  "other": {
   "A": "<p><i>-4.00 J</i> contains both that factor error and the wrong work sign.</p>",
   "B": "<p><i>-8.00 J</i> is <i>Δ U<sub>s</sub></i>, not work by the spring.</p>",
   "D": "<p><i>4.00 J</i> incorrectly applies a factor of <i>1/2</i> to the already computed energy difference.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 11,
  "why": "<p>Integrating attractive inverse-square force with <i>U(∞)=0</i> gives</p><span class=\"fl-display\">U(r)=-\\frac{GMm}r</span><p>The negative value indicates that positive energy must be supplied to separate a bound pair to infinity.</p>",
  "other": {
   "A": "<p><i>+GMm/r</i> would give a repulsive radial force after applying <i>-dU/dr</i>, contrary to gravity.</p>",
   "C": "<p><i>-GMm/r<sup>2</sup></i> again has force rather than energy dimensions and differentiates to the wrong radial dependence.</p>",
   "D": "<p><i>GMm/r<sup>2</sup></i> has force units and a positive sign; it resembles a force magnitude, not potential energy.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 11,
  "why": "<p>Because <span class=\"fl-inline\">q_1q_2&gt;0</span>,</p><span class=\"fl-display\">U=\\frac{kq_1q_2}r&gt;0</span><p>As <i>r</i> increases, <i>U</i> decreases toward the chosen value <i>0</i> at infinity. The repulsive electric force does positive work during separation.</p>",
  "other": {
   "A": "<p>A negative potential energy occurs for unlike charges under this zero convention, not two positive charges.</p>",
   "B": "<p>Conservation of charge does not make potential energy constant; changing separation changes the interaction configuration.</p>",
   "D": "<p>At finite separation, like-charge energy <span class=\"fl-inline\">kq_1q_2/r</span> is positive. Increasing <i>r</i> makes that positive value smaller, not larger.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 12,
  "why": "<p>At the threshold of escape, choose <i>U(∞)=0</i> and <i>v(∞)=0</i>:</p><span class=\"fl-display\">\\frac12mv_{\\mathrm{esc}}^2-\\frac{GMm}R=0</span><p>Mass cancels, leaving</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}R}</span><p>Atmospheric drag and planetary rotation were explicitly excluded.</p>",
  "other": {
   "A": "<p><i>√(GM/(2R))</i> is too small by a factor of <i>2</i> compared with the required result; it misplaces the kinetic-energy factor.</p>",
   "B": "<p><i>2GM/R</i> also has speed-squared units and lacks the square root.</p>",
   "D": "<p><i>GM/R</i> has units of speed squared, not speed.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 12,
  "why": "<p>At radius <span class=\"fl-inline\">R</span> a circular orbit requires gravity to supply the centripetal acceleration. A marginal escape trajectory instead arrives at infinity with zero speed.</p><span class=\"fl-display\">\\frac{v_{\\rm orbit}^2}{R}=\\frac{GM}{R^2},</span><span class=\"fl-display\">\\frac12v_{\\rm esc}^2-\\frac{GM}{R}=0.</span><p>Eliminate <span class=\"fl-inline\">GM/R</span> to obtain <span class=\"fl-inline\">v_{\\rm esc}^2=2v_{\\rm orbit}^2</span>. Taking the positive square root gives <span class=\"fl-inline\">v_{\\rm esc}=\\sqrt2\\,v_{\\rm orbit}</span>.</p>",
  "other": {
   "A": "<p>Doubling the speed would quadruple the kinetic energy. Only twice the circular kinetic energy is required for marginal escape.</p>",
   "B": "<p>This reverses the relationship. An escape trajectory needs more speed than a circular orbit at the same radius.</p>",
   "C": "<p>Equal speeds would give the circular orbit negative total energy, so it would remain bound rather than reach infinity.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 12,
  "why": "<p>At a smooth equilibrium <span class=\"fl-inline\">F=-U'(x)=0</span>. A strict local minimum confines sufficiently low-energy motion about that point. Positive curvature is one way to establish a minimum. If it is zero, inspect higher terms, as in the stable potential <span class=\"fl-inline\">U=ax^4</span> for <span class=\"fl-inline\">a&gt;0</span>.</p>",
  "other": {
   "A": "<p>A negative value also depends on the chosen zero. A particle can experience nonzero force anywhere the potential has nonzero slope.</p>",
   "C": "<p>The largest slope corresponds to a large force magnitude, the opposite of equilibrium.</p>",
   "D": "<p><i>U=0</i> depends on an arbitrary gauge choice and cannot identify equilibrium.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 13,
  "why": "<p>At infinity <i>U=0</i> and <i>K≥0</i>, so reaching infinity requires total energy <i>E≥0</i>. If <i>E&lt;0</i>, the particle cannot reach infinity without an external energy input and is bound within the model.</p>",
  "other": {
   "A": "<p>A potential well usually has nonzero slopes and forces away from its minimum. Only at stationary points does force vanish.</p>",
   "B": "<p>Negative energy relative to infinity is meaningful and common in attractive systems; it does not invalidate the reference.</p>",
   "C": "<p>Kinetic energy remains nonnegative. The total can be negative because the potential is negative enough.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 13,
  "why": "<p>The rule <i>F<sub>x</sub>=-dU/dx</i> converts the positive slope to a negative force. The force points downhill in the potential, toward negative <i>x</i> at that point.</p>",
  "other": {
   "A": "<p>Force is zero only where the slope is zero.</p>",
   "C": "<p>A positive slope means <i>dU/dx&gt;0</i>, but force has the opposite sign.</p>",
   "D": "<p>In a one-dimensional graph, the force lies along the <i>x</i>-axis, not perpendicular to it.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 13,
  "why": "<p>Each unordered pair has either <i>i&lt;j</i> or <i>j&lt;i</i>, but not both. Restricting to <i>i&lt;j</i> therefore includes every pair once and avoids doubling the interaction energy.</p>",
  "other": {
   "A": "<p>The gravitational pair terms remain negative with zero at infinite separation.</p>",
   "B": "<p>The indices label particles, not physical adjacency. Every distinct pair contributes regardless of how the particles were ordered in a list.</p>",
   "D": "<p>Attractive terms are precisely what the negative Newtonian pair contributions represent; none are omitted.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 13,
  "why": "<p>Pair potentials such as Lennard-Jones models are valuable approximations, but molecular orientation, polarization, electronic rearrangement, and collective many-body effects may prevent exact decomposition into independent distance-only pairs.</p>",
  "other": {
   "A": "<p>The inverse-square form is neither universal at molecular scale nor a statement about every intermolecular interaction. Effective exponents and functional forms vary.</p>",
   "C": "<p>Very small separation usually produces strong repulsion, so a stable minimum occurs at a finite nonzero separation.</p>",
   "D": "<p>Molecular configurations do possess potential-energy structure; bonding and vibrational behavior provide direct evidence.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 14,
  "why": "<p>For constant kinetic-friction magnitude, <span class=\"fl-inline\">W_f=-f_k L</span>. Two paths of different length between the same endpoints yield different work, directly violating endpoint-only work and preventing a single position-only potential.</p>",
  "other": {
   "B": "<p>Conservative forces can also stop objects; a spring can bring a moving mass to a turning point.</p>",
   "C": "<p>Some contact forces, such as an ideal fixed normal, do zero work. Contact origin alone is not the test.</p>",
   "D": "<p>Units do not establish conservativeness; every force, conservative or not, is measured in newtons.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 14,
  "why": "<p>Friction converts organized macroscopic motion into microscopic motion and deformation of the block and table. Thus approximately <i>50 J</i> appears as increased internal energy, with any sound ultimately included if the system captures it.</p>",
  "other": {
   "B": "<p>For an insulated block-plus-table system, energy does not cross the boundary in the idealized stopping interval, so total energy does not fall.</p>",
   "C": "<p>A horizontal slide gives no stated change in height and therefore no gravitational-energy increase.</p>",
   "D": "<p>An ideal normal force has no associated <i>50 J</i> storage here; it is perpendicular to displacement.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 14,
  "why": "<p>If the system is the block only, the surface lies outside and friction transfers energy across the boundary by work. If the system includes block and surface, their contact interaction is internal and the decrease in macroscopic kinetic energy appears as internal energy. Observations are unchanged.</p>",
  "other": {
   "A": "<p>Moving an origin does not change the physical nature of friction or create a potential for it.</p>",
   "B": "<p>Accounting labels depend on boundary choice, but total-energy conservation does not depend on preference.</p>",
   "C": "<p>Kinetic friction has a defined direction opposite relative sliding; directional ambiguity is not why its classification changes.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 14,
  "why": "<p>Dotting the force with velocity gives</p><span class=\"fl-display\">P_d=(-b\\mathbf v)\\cdot \\mathbf v=-bv^2</span><p>It is nonpositive and represents the rate at which drag removes macroscopic kinetic energy from the object.</p>",
  "other": {
   "B": "<p><i>+bv<sup>2</sup></i> has the correct magnitude but would mean drag adds energy while opposing motion, contradicting the dot product.</p>",
   "C": "<p><i>bv</i> has force units, not power units, and the sign would be wrong for drag.</p>",
   "D": "<p><i>-bv</i> is the signed force component along the velocity direction, not the scalar power.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 15,
  "why": "<p>Starting from</p><span class=\"fl-display\">\\Delta K=W_\\mathrm{cons}+W_\\mathrm{nc}=-\\Delta U+W_\\mathrm{nc}</span><p>move <i>-Δ U</i> to the left:</p><span class=\"fl-display\">\\Delta(K+U)=W_{\\mathrm{nc}}</span><p>The sign of <i>W<sub>nc</sub></i> is the signed work on the chosen mechanical subsystem.</p>",
  "other": {
   "A": "<p>The minus sign is not added a second time. A negative friction work directly produces a negative change in <i>K+U</i>.</p>",
   "B": "<p>Kinetic energy can change under either conservative or nonconservative work; the statement supplies no reason for it to remain zero.</p>",
   "C": "<p>The conservative potential combines with kinetic energy using a plus sign. Using <i>K-U</i> double-reverses the potential contribution.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 15,
  "why": "<p>Net work is</p><span class=\"fl-display\">W_\\mathrm{net}=mgh+W_f=[(1.00)(9.80)(2.00)-6.00]\\,\\mathrm{J}=13.6\\,\\mathrm{J}</span><p>Starting from rest, <i>K<sub>f</sub>=W<sub>net</sub>=13.6 J</i>. The result lies between zero and the frictionless value, as expected.</p>",
  "other": {
   "A": "<p><i>19.6 J=mgh</i> is the gravity work for the drop but ignores friction.</p>",
   "C": "<p><i>25.6 J</i> adds the magnitude of the negative friction work rather than its signed contribution.</p>",
   "D": "<p><i>6.00 J</i> is the magnitude of friction work, not the final kinetic energy.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 16,
  "why": "<p>Move the particle a short distance along <span class=\"fl-inline\">x</span> with <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> fixed. Comparing <span class=\"fl-inline\">dU=-F_x\\,dx</span> with <span class=\"fl-inline\">dU=(\\partial U/\\partial x)\\,dx</span> gives the first component. Repeating along the other two axes yields</p><span class=\"fl-display\">\\mathbf F=-\\nabla U.</span><p>For <span class=\"fl-inline\">U=kx^2/2</span>, this gives <span class=\"fl-inline\">F_x=-kx</span>. The derivative has units <span class=\"fl-inline\">\\mathrm{J/m}=\\mathrm N</span> and points the force down the potential slope.</p>",
  "other": {
   "A": "<p>Curl is defined for a vector field, not for the scalar <i>U</i> in this way. The appropriate scalar-to-vector operation is gradient.</p>",
   "B": "<p>A scalar cannot equal a vector force merely by adding a minus sign, and <i>U</i> lacks force units.</p>",
   "D": "<p>Multiplying potential energy by position has units <i>J m</i>, not force, and introduces arbitrary-origin dependence.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 16,
  "why": "<p>Source potentials add as signed scalars, avoiding component geometry at the summation stage. Differentiating the total afterward through <i>-</i><b><i>∇</i></b> yields the vector field, including cancellation and direction.</p>",
  "other": {
   "A": "<p>Linear superposition applies to both potentials and their corresponding fields. Scalar addition is often simpler, not uniquely valid.</p>",
   "C": "<p>Gravitational and electric potentials have definite units, such as <i>J kg<sup>−1</sup></i> and volts.</p>",
   "D": "<p>Potentials may be positive, negative, or zero depending on sources and gauge. Positivity is not the source of convenience.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 16,
  "why": "<p>Every interior point has the constant potential</p><span class=\"fl-display\">\\Phi=-\\frac{GM}a</span><p>It matches the exterior result at the surface and has zero interior gradient, consistent with zero field.</p>",
  "other": {
   "A": "<p><i>-GM/r</i> applies outside the shell. Extending it inward would diverge at the center and incorrectly predict a nonzero field.</p>",
   "B": "<p>Gravity's potential is negative with the conventional zero at infinity; the positive sign would imply the wrong work needed for separation.</p>",
   "C": "<p>The field is zero inside an ideal shell, but the potential need not be. Zero slope does not require zero value.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 16,
  "why": "<p>Because displacement A to B is along <b><i>E</i></b>,</p><span class=\"fl-display\">\\phi_B-\\phi_A=-\\mathbf E\\cdot \\Delta \\mathbf r=-(500)(0.200)\\,\\mathrm{V}=-100\\,\\mathrm{V}</span><p>Electric potential decreases in the field direction.</p>",
  "other": {
   "B": "<p><i>2500 V</i> divides field by distance instead of multiplying and also has the wrong sign.</p>",
   "C": "<p><i>-2500 V</i> retains that magnitude error even though it recognizes that potential falls along the field.</p>",
   "D": "<p><i>+100 V</i> has the correct magnitude <i>Ed</i> but the wrong sign.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 17,
  "why": "<p>Moving along <b><i>E</i></b> gives <i>Δφ&lt;0</i>. Since <i>q&lt;0</i>,</p><span class=\"fl-display\">\\Delta U=q\\Delta\\phi&gt;0</span><p>The electric force on a negative charge points opposite the field, so motion along the field is against the force and electric potential energy rises.</p>",
  "other": {
   "A": "<p>Electric fields generally do work. It is the magnetic force on a point charge that is always perpendicular to velocity.</p>",
   "B": "<p>Neither the final potential nor the charge is specified to make <i>U</i> zero.</p>",
   "D": "<p>Every positive test charge moves downhill in <i>φ</i> under electric force, but a negative charge reverses the force and <i>U=qφ</i> relation.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 17,
  "why": "<p><b><i>∇</i></b><i>φ</i> is normal to constant-<i>φ</i> surfaces and points toward increasing potential. Since <b><i>E</i></b><i>=-</i><b><i>∇</i></b><i>φ</i>, the field is perpendicular and points toward decreasing potential.</p>",
  "other": {
   "A": "<p>There is no decreasing-potential direction tangent to one ideal equipotential surface. The potential is constant along it.</p>",
   "C": "<p>The orientation is precisely what the gradient relation determines, except at points where the gradient vanishes and no unique field direction exists.</p>",
   "D": "<p>A tangent displacement remains on the same potential and has zero directional derivative; it is not the field direction when the gradient is nonzero.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 17,
  "why": "<p>A cross product <b><i>v</i></b><i>×</i><b><i>B</i></b> is perpendicular to <b><i>v</i></b>. Hence</p><span class=\"fl-display\">P_B=(q\\mathbf v\\times \\mathbf B)\\cdot \\mathbf v=0</span><p>The force can bend the trajectory while keeping speed and kinetic energy constant.</p>",
  "other": {
   "B": "<p>Magnetic field is a vector. In general electromagnetic descriptions it is associated with a vector potential, but that is not the zero-work reason.</p>",
   "C": "<p>A charged particle has ordinary kinetic energy <span class=\"fl-inline\">\\tfrac12mv^2</span>; magnetic deflection leaves it unchanged.</p>",
   "D": "<p>Magnetic force is nonzero whenever <i>q</i>, the perpendicular velocity component, and <i>B</i> are nonzero.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 18,
  "why": "<p>Integrating <span class=\"fl-inline\">-\\nabla\\phi</span> around a closed path gives zero for any single-valued scalar <span class=\"fl-inline\">\\phi</span>. Faraday's law for a stationary loop instead gives</p><span class=\"fl-display\">\\oint\\mathbf E\\cdot d\\mathbf l=-\\frac{d\\Phi_B}{dt}.</span><p>A changing magnetic flux can therefore produce a circulation that a scalar alone cannot represent. The vector potential supplies the additional term <span class=\"fl-inline\">-\\partial\\mathbf A/\\partial t</span>.</p>",
  "other": {
   "A": "<p>Newtonian gravitational potential obeys scalar superposition, so source contributions can be added.</p>",
   "B": "<p>Electric potential is a property of the source configuration and point, independent of the sign of a later test charge. The charge sign enters <i>U=qφ</i>.</p>",
   "D": "<p>Scalar potentials routinely describe three-dimensional conservative fields; the gradient supplies three vector components.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> For a constant force, endpoint displacement is sufficient:</p><span class=\"fl-display\">W_a=\\mathbf F_a\\cdot \\Delta \\mathbf r=(12.0)(4.00)+(-5.00)(3.00)=(48.0-15.0)\\,\\mathrm{J}=33.0\\,\\mathrm{J}</span><p><b>(b)</b> Add signed work contributions:</p><span class=\"fl-display\">W_\\mathrm{net}=(33.0-18.0)\\,\\mathrm{J}=15.0\\,\\mathrm{J}</span><p>The work-energy theorem gives</p><span class=\"fl-display\">\\Delta K=W_\\mathrm{net}=+15.0\\,\\mathrm{J}</span><p>The crate's kinetic energy increases even though the second force individually removes energy.</p><p><b>(c)</b> The magnitudes are</p><span class=\"fl-display\">|\\mathbf F_a|=\\sqrt{12.0^2+(-5.00)^2}\\,\\mathrm{N}=13.0\\,\\mathrm{N},\\quad  |\\Delta \\mathbf r|=\\sqrt{4.00^2+3.00^2}\\,\\mathrm{m}=5.00\\,\\mathrm{m}</span><p>Thus</p><span class=\"fl-display\">\\cos\\theta=\\frac{33.0}{(13.0)(5.00)}\\approx0.5077,\\quad  \\theta\\approx59.5^\\circ</span><p>The acute angle confirms positive work.</p><p><b>(d)</b> A constant force can be taken outside the line integral, so <span class=\"fl-inline\">W=\\mathbf F\\cdot(\\mathbf r_f-\\mathbf r_i)</span>; path length and mass do not enter. Endpoint displacement alone is insufficient when force varies along the path or when a nonconservative force's work depends on route.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Dot-product setup (1); component products with signs (1); <i>33.0 J</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Adds signed work (1); <i>15.0 J</i> (1); identifies <i>Δ K</i> and sign (1)</td></tr><tr><th>(c)</th><td>3</td><td>Both magnitudes (1); cosine relation (1); <i>59.5°</i> and sign check (1)</td></tr><tr><th>(d)</th><td>3</td><td>Constant-force endpoint argument (1); mass explanation (1); valid insufficiency condition (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct use of <i>FΔ rcosθ</i> earns full credit if the angle is derived consistently. <b>Common errors:</b> Adding <i>-5</i> as <i>+5</i>; using total path length in place of displacement; treating the <i>-18 J</i> as a positive magnitude.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> With <i>x=t</i> and <i>y=t<sup>2</sup></i>,</p><span class=\"fl-display\">\\frac{d\\mathbf r}{dt}=\\hat{\\mathbf i}+2t\\hat{\\mathbf j}</span><p>and</p><span class=\"fl-display\">\\mathbf F(t)=2t^3\\hat{\\mathbf i}+(t^2+3t^4)\\hat{\\mathbf j}</span><p><b>(b)</b> The integrand is</p><span class=\"fl-display\">\\mathbf F\\cdot \\frac{d\\mathbf r}{dt}=2t^3+2t(t^2+3t^4)=4t^3+6t^5</span><p>Therefore</p><span class=\"fl-display\">W=\\int_0^1(4t^3+6t^5)\\,dt=[t^4+t^6]_0^1=2.00\\,\\mathrm{J}</span><p><b>(c)</b> The cross-partial test gives</p><span class=\"fl-display\">\\frac{\\partial F_x}{\\partial y}=2x,\\quad  \\frac{\\partial F_y}{\\partial x}=2x</span><p>They agree on the simply connected plane, so the field is conservative. Since <b><i>F</i></b><i>=-</i><b><i>∇</i></b> <i>U</i>,</p><span class=\"fl-display\">\\frac{\\partial U}{\\partial x}=-2xy</span><p>integrates to <i>U=-x<sup>2</sup>y+f(y)</i>. Matching</p><span class=\"fl-display\">-\\frac{\\partial U}{\\partial y}=x^2+3y^2</span><p>gives <i>f'(y)=-3y<sup>2</sup></i>, hence</p><span class=\"fl-display\">U=-x^2y-y^3+C</span><p><b>(d)</b> The endpoints are <i>(0,0)</i> and <i>(1,1)</i>. Thus <i>U<sub>A</sub>=C</i> and <i>U<sub>B</sub>=C-2</i>, so</p><span class=\"fl-display\">W_{A\\to B}=U_A-U_B=2.00\\,\\mathrm{J}</span><p>Path independence follows from the single-valued potential on the plane.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Path derivative (1); substitutes coordinates (1); both force components (1)</td></tr><tr><th>(b)</th><td>3</td><td>Dot product (1); correct integral (1); <i>2.00 J</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Cross-partial test (1); integrates one component (1); complete <i>U</i> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Endpoint values (1); sign <span class=\"fl-inline\">U_A-U_B</span> (1); path-independence explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Integrating <i>dU=-</i><b><i>F</i></b><i>· d</i><b><i>r</i></b> in the opposite component order is equivalent. <b>Common errors:</b> Omitting the <i>2t</i> in <i>dy/dt</i>; using <i>W=Δ U</i>; declaring conservation from one computed path without a derivative or potential test.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> Net work is the area under the force-position graph:</p><span class=\"fl-display\">W_\\mathrm{net}=\\int_0^3(8.00-2.00x)\\,dx=[8.00x-x^2]_0^3=(24.0-9.00)\\,\\mathrm{J}=15.0\\,\\mathrm{J}</span><p><b>(b)</b> The integral of the force gives the change in kinetic energy. To recover the final energy, include the kinetic energy the cart already had at <span class=\"fl-inline\">x=0</span>.</p><span class=\"fl-display\">K_i=\\frac12 (2.00)(1.00)^2\\,\\mathrm{J}=1.00\\,\\mathrm{J}</span><p>Thus <span class=\"fl-inline\">K_f=K_i+W=16.0\\,\\mathrm J</span>, and</p><span class=\"fl-display\">v_f=\\sqrt{\\frac{2K_f}m}=\\sqrt{\\frac{32.0}{2.00}}\\,\\mathrm{m/s}=4.00\\,\\mathrm{m/s}</span><p><b>(c)</b> The average of this linear force over <i>0≤ x≤3</i> is</p><span class=\"fl-display\">F_\\mathrm{avg}=\\frac{F(0)+F(3)}2=\\frac{8.00+2.00}2\\,\\mathrm{N}=5.00\\,\\mathrm{N}</span><p>Then <i>F<sub>avg</sub>Δ x=(5.00)(3.00)=15.0 J</i>, matching the integral.</p><p><b>(d)</b> The force reverses where <i>8.00-2.00x=0</i>, or <i>x=4.00 m</i>. It remains positive over the stated interval, so positive work and a speed increase are reasonable. Extrapolation beyond <i>x=4</i> would need the model to remain physically valid.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Points</b></th><th scope=\"col\"><b>Criteria</b></th></tr><tr><th scope=\"row\">(a)</th><td>3</td><td>Work integral (1); antiderivative (1); <i>15.0 J</i> (1)</td></tr><tr><th scope=\"row\">(b)</th><td>3</td><td>Calculate <span class=\"fl-inline\">K_i</span> and <span class=\"fl-inline\">K_f</span> (1), relate kinetic energy to speed (1) and obtain <span class=\"fl-inline\">4.00\\,\\mathrm{m/s}</span> (1).</td></tr><tr><th scope=\"row\">(c)</th><td>3</td><td>Endpoint forces (1); <i>5.00 N</i> (1); work check (1)</td></tr><tr><th scope=\"row\">(d)</th><td>3</td><td>Solves <i>x=4.00 m</i> (1); sign over interval (1); model/scale discussion (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A trapezoid-area calculation for part (a) is fully valid because the force graph is linear. <b>Common errors:</b> Integrating with respect to time; setting final kinetic energy equal to work while forgetting <i>K<sub>i</sub></i>; taking <i>v=K/m</i>.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> A vector trapezoidal estimate is</p><span class=\"fl-display\">W\\approx\\sum_{k=0}^{N-1}\\frac{\\mathbf F_{k+1}+\\mathbf F_k}2\\cdot (\\mathbf r_{k+1}-\\mathbf r_k)</span><p>It projects the averaged force onto each measured displacement. A left-endpoint sum can also be used but is generally less accurate for smooth data.</p><p><b>(b)</b> Zero the unloaded force sensor in both axes, then apply traceable loads in several directions and magnitudes to determine scale and cross-axis response. Record a common timing pulse visible to both the video and force logger, or use hardware synchronization. Verify position scale with a ruler in the imaging plane and correct lens distortion if necessary.</p><p><b>(c)</b> Move the handle slowly around a closed path and compute <i>∮</i><b><i>F</i></b><i>· d</i><b><i>r</i></b>. Repeat in both directions and at several speeds. A conservative, position-only model predicts zero loop work within combined uncertainty and no systematic speed dependence.</p><p><b>(d)</b> Important sources include force offset drift, timing misalignment, finite sample spacing, video position noise, out-of-plane motion, and rate-dependent friction. Refine spatial and temporal sampling to test numerical convergence. Repeat and reverse paths to distinguish random scatter from signed bias or hysteresis.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Sum over displacement increments (1); vector dot product (1); averaging or valid quadrature (1)</td></tr><tr><th>(b)</th><td>3</td><td>Zero/scale calibration (1); directional or position calibration (1); synchronization method (1)</td></tr><tr><th>(c)</th><td>3</td><td>Closed path (1); computes loop integral (1); uncertainty/reversal interpretation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Two credible sources (1); refinement test (1); repetition or reversal diagnostic (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Numerical spline integration is acceptable if it preserves vector projection and is checked against sampling density. <b>Common errors:</b> Summing force magnitudes times segment lengths; calling one nonzero loop result decisive without uncertainty; calibrating force but not position or time.</p>"
 },
 "FRQ-05": {
  "page": 26,
  "why": "<p><b>(a)</b> During the hold, <i>Δ</i><b><i>r</i></b><i>=</i><b><i>0</i></b>. Therefore</p><span class=\"fl-display\">W_\\text{person on load}=0,\\quad  P_\\mathrm{avg}=0/45.0=0\\,\\mathrm{W}</span><p><b>(b)</b> Constant speed implies the upward applied force equals the <i>180 N</i> weight. Thus</p><span class=\"fl-display\">W_\\mathrm{person}=(180)(0.800)\\,\\mathrm{J}=144\\,\\mathrm{J}</span><span class=\"fl-display\">P_\\mathrm{avg}=\\frac{144}{2.00}\\,\\mathrm{W}=72.0\\,\\mathrm{W}</span><p>Gravity does <i>-144 J</i>, so net work and <i>Δ K</i> are zero.</p><p><b>(c)</b> Muscle maintains force through microscopic biochemical cycles even with no external load displacement. Chemical energy decreases, internal thermal energy and heat output increase, and physiological fatigue can occur. This does not change the mechanical definition of work on the suitcase.</p><p><b>(d)</b> For \"load only,\" the person and gravity are external; during lifting they transfer <i>+144 J</i> and <i>-144 J</i>, respectively, while the load's gravitational interaction can alternatively be represented by <i>U<sub>g</sub></i>. For \"person plus load,\" chemical energy conversion is internal, while energy can leave as heat to the surroundings. The boundary changes labels, not conservation.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Zero displacement argument (1); zero work (1); zero mechanical power (1)</td></tr><tr><th>(b)</th><td>3</td><td>Applied force at constant speed (1); <i>144 J</i> (1); <i>72.0 W</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Chemical-energy decrease (1); microscopic/thermal process (1); reconciles accounts (1)</td></tr><tr><th>(d)</th><td>3</td><td>Load-only boundary (1); expanded boundary (1); transfer versus conversion distinction (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Treating Earth plus load as the system and using <i>Δ U<sub>g</sub>=+144 J</i> is equivalent if gravity is not also counted as external work. <b>Common errors:</b> Claiming holding work equals force times time; assigning positive net work during a constant-speed lift; counting both <i>W<sub>g</sub></i> and <i>Δ U<sub>g</sub></i> in the same balance.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> The displacement of a block following a fixed smooth track is tangent to the track. The normal force is perpendicular to that tangent, so</p><span class=\"fl-display\">dW_N=\\mathbf N\\cdot d\\mathbf r=0</span><p>It nevertheless supplies radial acceleration and helps bend the velocity.</p><p><b>(b)</b> Choose gravitational potential zero at the loop bottom. The top is at height <i>2R</i>. Conservation gives</p><span class=\"fl-display\">mgh=\\frac12 mv_t^2+mg(2R)</span><p>so</p><span class=\"fl-display\">v_t^2=2g(h-2R)</span><p>This expression requires <i>h≥2R</i> merely to reach the top.</p><p><b>(c)</b> At the top, inward is downward:</p><span class=\"fl-display\">mg+N=\\frac{mv_t^2}R</span><p>Contact requires <i>N≥0</i>. At the threshold <i>N=0</i>, so</p><span class=\"fl-display\">v_{t,\\mathrm{min}}=\\sqrt{gR}</span><p><b>(d)</b> Combine the threshold with energy:</p><span class=\"fl-display\">2g(h_\\mathrm{min}-2R)=gR</span><span class=\"fl-display\">h_\\mathrm{min}=\\frac52R=3.00\\,\\mathrm{m}</span><p>Energy supplied the speed for an assumed track-following path, while radial dynamics determined whether the track could supply the necessary force without pulling the block.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Tangent displacement (1); normal force (1); zero dot product with directional role (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct height <i>2R</i> (1); energy equation (1); speed expression (1)</td></tr><tr><th>(c)</th><td>3</td><td>Radial equation (1); <i>N≥0</i> threshold (1); <span class=\"fl-inline\">v_{\\min}=\\sqrt{gR}</span> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Combines equations (1); <i>5R/2=3.00 m</i> (1); explains energy limitation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A force diagram with outward-positive signs earns full credit if the resulting contact condition is equivalent. <b>Common errors:</b> Setting <i>v<sub>t</sub>=0</i> at minimum release; using top height <i>R</i>; assuming energy conservation proves contact without checking <i>N</i>.</p>"
 },
 "FRQ-07": {
  "page": 29,
  "why": "<p><b>(a)</b> For fixed string length, <i>d</i><b><i>r</i></b> is tangent to the circular arc and tension <b><i>T</i></b> is radial. Hence</p><span class=\"fl-display\">dW_T=\\mathbf T\\cdot d\\mathbf r=0</span><p>Tension can change the velocity direction while doing no work.</p><p><b>(b)</b> Relative to the bottom, height is <i>y=L(1-cosθ)</i>. Conservation from rest at <i>θ<sub>0</sub></i> gives</p><span class=\"fl-display\">mgL(1-\\cos \\theta _0)=\\frac12 mv^2+mgL(1-\\cos \\theta )</span><p>Therefore</p><span class=\"fl-display\">v^2=2gL(\\cos \\theta -\\cos \\theta _0)</span><p><b>(c)</b> Taking inward radial direction toward the pivot,</p><span class=\"fl-display\">T-mg\\cos \\theta =\\frac{mv^2}L</span><p>Thus</p><span class=\"fl-display\">T=m\\left(\\frac{v^2}L+g\\cos \\theta \\right)=mg(3\\cos \\theta -2\\cos \\theta _0)</span><p>The latter form uses the speed from part (b).</p><p><b>(d)</b> If the pivot moves or the string is reeled, the bob's laboratory displacement can have a component along tension, so tension transfers energy and <i>K+U<sub>g</sub></i> need not remain constant. A motor or moving support is the external energy source. Real strings also stretch and air drag dissipates mechanical energy, limiting the ideal model.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Identifies radial tension (1); tangent displacement (1); zero work plus role (1)</td></tr><tr><th>(b)</th><td>3</td><td>Height expression (1); conservation equation (1); speed formula (1)</td></tr><tr><th>(c)</th><td>3</td><td>Correct radial equation (1); solves for <i>T</i> (1); substituted expression (1)</td></tr><tr><th>(d)</th><td>3</td><td>Moving/reeling work mechanism (1); energy source or balance (1); real limitation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Choosing a different gravitational zero is valid if height differences and signs remain consistent. <b>Common errors:</b> Setting tension equal to <i>mgcosθ</i> while omitting centripetal acceleration; using sine instead of cosine for height; saying tension is always incapable of work.</p>"
 },
 "FRQ-08": {
  "page": 30,
  "why": "<p><b>(a)</b> The wall velocity is <i>-V</i>. Galilean transformation to the wall frame gives</p><span class=\"fl-display\">v_i'=v_i-v_\\mathrm{wall}=u-(-V)=u+V</span><p><b>(b)</b> Perfect elastic reflection from a stationary massive wall reverses the wall-frame velocity:</p><span class=\"fl-display\">v_f'=-(u+V)</span><p>Returning to the laboratory,</p><span class=\"fl-display\">v_f=v_f'+v_\\mathrm{wall}=-(u+V)-V=-u-2V</span><p><b>(c)</b> The kinetic-energy change is</p><span class=\"fl-display\">\\Delta K=\\frac12 m(u+2V)^2-\\frac12 mu^2</span><span class=\"fl-display\">\\Delta K=\\frac12 m(4uV+4V^2)=2mV(u+V)&gt;0</span><p>The ball rebounds with greater speed magnitude because the wall approached it.</p><p><b>(d)</b> During compression and rebound, the wall's normal force acts through the ball's laboratory displacement and has positive net work. A real wall loses a tiny kinetic-energy amount, or a drive maintaining constant wall speed supplies the energy. Treating the wall as \"very massive\" neglects its speed change, not energy accounting.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>States transformation (1); signs wall velocity (1); obtains <i>u+V</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Reverses in wall frame (1); inverse transform (1); <i>-u-2V</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Energy-difference setup (1); algebra (1); positive result and meaning (1)</td></tr><tr><th>(d)</th><td>3</td><td>Force-displacement work (1); source identified (1); approximation interpreted (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A momentum-and-energy collision limit with wall mass <i>M→∞</i> gives the same result. <b>Common</b> <b>errors:</b> Reversing velocity directly in the laboratory; using <i>u-V</i> for approach speed; claiming the normal force must do zero work.</p>"
 },
 "FRQ-09": {
  "page": 31,
  "why": "<p><b>(a)</b> On the horizontal leg <i>y=0</i>,</p><span class=\"fl-display\">W_x=\\int_0^2 2x\\,dx=4.00\\,\\mathrm{J}</span><p>On the vertical leg <i>x=2</i>,</p><span class=\"fl-display\">W_y=\\int_0^1 4y\\,dy=2.00\\,\\mathrm{J}</span><p>Thus <i>W<sub>1</sub>=6.00 J</i>.</p><p><b>(b)</b> Reversing the leg order does not change the separate component integrals:</p><span class=\"fl-display\">W_y=\\int_0^1 4y\\,dy=2.00\\,\\mathrm{J},\\quad  W_x=\\int_0^2 2x\\,dx=4.00\\,\\mathrm{J}</span><p>so <i>W<sub>2</sub>=6.00 J</i>.</p><p><b>(c)</b> From <b><i>F</i></b><i>=-</i><b><i>∇</i></b> <i>U</i>,</p><span class=\"fl-display\">U(x,y)=-x^2-2y^2+C</span><p>Then <i>U<sub>A</sub>=C</i>, <i>U<sub>B</sub>=C-4-2=C-6</i>, and</p><span class=\"fl-display\">U_A-U_B=6.00\\,\\mathrm{J}=W_{A\\to B}</span><p><b>(d)</b> Travel from A to B along path 1 and return from B to A along path 2. The reverse work is <i>-W<sub>2</sub></i>, so loop work is <span class=\"fl-inline\">W_1-W_2=0</span>. If every such loop has zero work, any two endpoint paths have equal work; conversely, unequal path works create a nonzero loop.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Horizontal integral (1); vertical integral (1); total <i>6.00 J</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct first leg (1); second leg (1); matching total (1)</td></tr><tr><th>(c)</th><td>3</td><td>Finds <i>U</i> (1); endpoints (1); correct work sign (1)</td></tr><tr><th>(d)</th><td>3</td><td>Forms path plus reverse (1); zero result (1); equivalence explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct use of the cross-partial test followed by endpoint potential difference is acceptable for checking either path, though each requested path integral should still be shown. <b>Common errors:</b> Forgetting to reverse the sign on the return path; using <i>W=Δ U</i>; double-counting the corner point.</p>"
 },
 "FRQ-10": {
  "page": 32,
  "why": "<p><b>(a)</b> On the circle,</p><span class=\"fl-display\">\\mathbf F=-\\alpha R\\sin\\theta\\hat{\\mathbf i}+\\alpha R\\cos\\theta\\hat{\\mathbf j}</span><p>and</p><span class=\"fl-display\">d\\mathbf r=(-R\\sin\\theta\\hat{\\mathbf i}+R\\cos\\theta\\hat{\\mathbf j})\\,d\\theta</span><p><b>(b)</b> Their dot product is</p><span class=\"fl-display\">\\mathbf F\\cdot d\\mathbf r=\\alpha R^2(\\sin^2\\theta+\\cos^2\\theta)\\,d\\theta=\\alpha R^2\\,d\\theta</span><p>Therefore</p><span class=\"fl-display\">W_\\mathrm{loop}=\\int_0^{2\\pi}\\alpha R^2\\,d\\theta=2\\pi\\alpha R^2</span><p><b>(c)</b> The necessary cross-partial equality fails:</p><span class=\"fl-display\">\\frac{\\partial F_y}{\\partial x}=\\alpha,\\quad  \\frac{\\partial F_x}{\\partial y}=-\\alpha</span><p>Equivalently, the out-of-plane curl is <i>2α</i>, not zero. A single-valued position-only <i>U</i> cannot generate this field on the disk.</p><p><b>(d)</b> Position returns to its initial value, but the field does positive net work. If it is the only force doing work,</p><span class=\"fl-display\">\\Delta K=2\\pi\\alpha R^2</span><p>A physical agency maintaining such a force field supplies the energy. Same position guarantees the same position-based potential, not the same kinetic energy under nonconservative work.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Substitutes circle into force (1); differentiates path (1); vector signs (1)</td></tr><tr><th>(b)</th><td>3</td><td>Dot product (1); integrates <i>0</i> to <i>2π</i> (1); result (1)</td></tr><tr><th>(c)</th><td>3</td><td>Both cross partials (1); compares them (1); potential conclusion (1)</td></tr><tr><th>(d)</th><td>3</td><td>Work-energy link (1); kinetic change (1); energy-source/endpoint explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Green's theorem gives the loop work directly as <i>2α</i> times the disk area. <b>Common errors:</b> Treating every closed-path work as zero; using a cross product in part (b); concluding that returning to one position resets velocity.</p>"
 },
 "FRQ-11": {
  "page": 34,
  "why": "<p><b>(a)</b> At equilibrium the force vanishes. Factor the derivative of the potential before looking for its zeros so the solution at <span class=\"fl-inline\">x=0</span> is retained.</p><span class=\"fl-display\">F=-\\frac{dU}{dx}=0,\\quad  \\frac{dU}{dx}=4ax^3-2bx=2x(2ax^2-b)</span><p>Thus</p><span class=\"fl-display\">x=0,\\quad  x=\\pm\\sqrt{\\frac b{2a}}</span><p><b>(b)</b> The force slope at an equilibrium is <span class=\"fl-inline\">-U''(x)</span>. Positive curvature makes the force restoring for small displacements, while negative curvature makes the displacement grow. Evaluate the curvature at each root.</p><span class=\"fl-display\">\\frac{d^2U}{dx^2}=12ax^2-2b</span><p>At <i>x=0</i>, it is <i>-2b&lt;0</i>, so the origin is an unstable local maximum. At either nonzero equilibrium it is</p><span class=\"fl-display\">12a\\left(\\frac b{2a}\\right)-2b=4b&gt;0</span><p>so both are stable minima.</p><p><b>(c)</b> <i>U(0)=0</i>. At either minimum,</p><span class=\"fl-display\">U_\\mathrm{min}=a\\frac{b^2}{4a^2}-b\\frac b{2a}=-\\frac{b^2}{4a}</span><p>The barrier above either minimum is</p><span class=\"fl-display\">U(0)-U_\\mathrm{min}=\\frac{b^2}{4a}</span><p><b>(d)</b> Sketch a symmetric double well rising to <span class=\"fl-inline\">+\\infty</span> at both ends. Draw the horizontal energy line <span class=\"fl-inline\">E</span> and keep the regions where <span class=\"fl-inline\">U\\le E</span>. To find the endpoints set <span class=\"fl-inline\">z=x^2</span> and solve <span class=\"fl-inline\">az^2-bz-E=0</span>. The candidate squared distances are</p><span class=\"fl-display\">z_\\pm=\\frac{b\\pm\\sqrt{b^2+4aE}}{2a}.</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-14-11.svg\" width=\"720\" height=\"505\" alt=\"Three horizontal levels intersect the double well. Below the central barrier there are two separate intervals. At zero the intervals meet at a stationary point. Above zero there is one traversable interval.\"></button><figcaption>Solid colored segments mark <span class=\"fl-inline\">U\\le E</span>. Position is measured in units of <span class=\"fl-inline\">x_m=\\sqrt{b/(2a)}</span>. At <span class=\"fl-inline\">E=0</span> the open ring marks the unstable equilibrium. A moving particle takes infinite time to reach it.</figcaption></figure><p>Below <span class=\"fl-inline\">U_{\\min}</span> there is no allowed position. At <span class=\"fl-inline\">E=U_{\\min}</span> the roots coincide and only the two stationary minima are possible. For <span class=\"fl-inline\">U_{\\min}&lt;E&lt;0</span> both roots are positive. The intervals <span class=\"fl-inline\">\\sqrt{z_-}\\le |x|\\le\\sqrt{z_+}</span> are separated by a forbidden region.</p><p>At <span class=\"fl-inline\">E=0</span> the allowed set is <span class=\"fl-inline\">|x|\\le\\sqrt{b/a}</span>. Near the origin <span class=\"fl-inline\">|v|\\simeq\\sqrt{2b/m}\\,|x|</span>, so the time to reach zero involves the divergent integral of <span class=\"fl-inline\">1/|x|</span>. The separatrix approaches the barrier without crossing it, and a particle at rest on top stays there.</p><p>For <span class=\"fl-inline\">E&gt;0</span> only <span class=\"fl-inline\">z_+</span> is positive. The particle can cross the origin with speed <span class=\"fl-inline\">\\sqrt{2E/m}</span> and reverses at the two outer endpoints <span class=\"fl-inline\">\\pm\\sqrt{z_+}</span>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Differentiates (1); factors (1); all three equilibria (1)</td></tr><tr><th>(b)</th><td>3</td><td>Second derivative (1); origin classification (1); minima classification (1)</td></tr><tr><th>(c)</th><td>3</td><td>Evaluates <span class=\"fl-inline\">U_{\\min}</span> (1); <i>U(0)</i> (1); barrier height (1)</td></tr><tr><th>(d)</th><td>3</td><td>Double-well shape (1); below/at barrier regions (1); above-barrier and forbidden-energy discussion (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A force-direction stability argument earns full credit if it correctly classifies all equilibria. <b>Common errors:</b> Classifying points by the sign of <i>U</i>; omitting one symmetric minimum; calling <i>E&lt;U<sub>min</sub></i> a bound orbit rather than a forbidden classical energy.</p>"
 },
 "FRQ-12": {
  "page": 35,
  "why": "<p>Assume, as stated by the sequence, that the <i>0.600 m</i> rough patch lies on the <i>30.0°</i> incline.</p><p><b>(a)</b> The vertical drop is</p><span class=\"fl-display\">h=(2.00)\\sin30.0^\\circ\\,\\mathrm{m}=1.00\\,\\mathrm{m}</span><p>Therefore gravitational potential decreases by</p><span class=\"fl-display\">U_{g,i}-U_{g,f}=mgh=(1.50)(9.80)(1.00)\\,\\mathrm{J}=14.7\\,\\mathrm{J}</span><p><b>(b)</b> On the patch,</p><span class=\"fl-display\">N=mg\\cos30.0^\\circ,\\quad  f_k=\\mu_k N</span><p>The internal-energy increase is</p><span class=\"fl-display\">\\Delta E_\\mathrm{int}=f_k L=(0.200)(1.50)(9.80)\\cos30.0^\\circ(0.600)\\,\\mathrm{J}\\approx1.53\\,\\mathrm{J}</span><p><b>(c)</b> At maximum compression, the block is again instantaneously at rest. Energy available to the spring is</p><span class=\"fl-display\">\\frac12 kx^2\\approx(14.7-1.53)\\,\\mathrm{J}=13.17\\,\\mathrm{J}</span><p>Hence</p><span class=\"fl-display\">x\\approx\\sqrt{\\frac{2(13.17)}{300}}\\,\\mathrm{m}\\approx0.296\\,\\mathrm{m}</span><p><b>(d)</b> For the block-only mechanical account,</p><span class=\"fl-display\">\\Delta(K+U_g+U_s)=W_f\\approx-1.53\\,\\mathrm{J}</span><p>For block plus track, friction is internal:</p><span class=\"fl-display\">\\Delta K+\\Delta U_g+\\Delta U_s+\\Delta E_\\mathrm{int}=0</span><p>Both predict the same compression. The second explicitly shows the mechanical-energy destination.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Converts slope distance to height (1); <i>mgh</i> setup (1); <i>14.7 J</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Normal and friction (1); energy expression (1); <i>1.53 J</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Energy balance (1); solves compression (1); <i>0.296 m</i> with check (1)</td></tr><tr><th>(d)</th><td>3</td><td>Block-only equation (1); expanded-system equation (1); boundary interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> If a student explicitly assumes the rough patch is horizontal, a consistent recalculation can earn method credit, but the intended placement is on the incline. <b>Common errors:</b> Treating <i>2.00 m</i> as vertical height; using <i>mg</i> instead of <i>mgcos30°</i> in friction; adding dissipated energy to spring energy.</p>"
 },
 "FRQ-13": {
  "page": 37,
  "why": "<p><b>(a)</b> At the escape threshold, choose <i>U(∞)=0</i> and require <i>v(∞)=0</i>. Conservation gives</p><span class=\"fl-display\">\\frac12mv_{\\mathrm{esc}}^2-\\frac{GMm}R=0</span><p>so</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}R}</span><p>The launched mass cancels.</p><p><b>(b)</b> For escape with zero speed at infinity, the required kinetic energy per unit mass at the surface equals the magnitude of the surface potential. Evaluate that potential first.</p><span class=\"fl-display\">\\frac{GM}R=\\frac{(6.6743\\times10^{-11})(4.00\\times10^{23})}{3.00\\times10^6}\\approx8.90\\times10^6\\,\\mathrm{m^2/s^2}</span><p>Therefore</p><span class=\"fl-display\">v_\\mathrm{esc}\\approx\\sqrt{1.78\\times10^7}\\,\\mathrm{m/s}\\approx4.22\\times10^3\\,\\mathrm{m/s}</span><p><b>(c)</b> Circular dynamics gives</p><span class=\"fl-display\">\\frac{mv_c^2}R=\\frac{GMm}{R^2},\\quad  v_c=\\sqrt{\\frac{GM}R}\\approx2.98\\times10^3\\,\\mathrm{m/s}</span><p>Thus <i>v<sub>esc</sub>=√(2) v<sub>c</sub></i>.</p><p><b>(d)</b> With zero at infinity, <i>E&lt;0</i> corresponds to a bound Newtonian orbit, <i>E=0</i> to marginal escape, and <i>E&gt;0</i> to unbound motion with residual speed at infinity. The model neglects atmosphere and planetary rotation by instruction; it also assumes spherical symmetry, fixed planet mass, Newtonian gravity, and no other bodies. Any two valid limitations earn credit.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Threshold conditions (1); energy equation (1); derived formula/mass cancellation (1)</td></tr><tr><th>(b)</th><td>3</td><td>Substitution (1); intermediate <i>GM/R</i> (1); <span class=\"fl-inline\">4.22\\,\\mathrm{km/s}</span> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Radial dynamics (1); <span class=\"fl-inline\">2.98\\,\\mathrm{km/s}</span> (1); <i>√(2)</i> comparison (1)</td></tr><tr><th>(d)</th><td>3</td><td>Three energy regimes (2); two limitations (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Using surface <i>g=GM/R<sup>2</sup></i> and <i>v<sub>esc</sub>=√(2gR)</i> is equivalent. <b>Common errors:</b> Using constant <i>mgh</i> to infinity; omitting the square root; interpreting negative potential as negative kinetic energy.</p>"
 },
 "FRQ-14": {
  "page": 38,
  "why": "<p><b>(a)</b> Write the two powers as <span class=\"fl-inline\">\\sigma^{12}r^{-12}</span> and <span class=\"fl-inline\">\\sigma^6r^{-6}</span>. The force vanishes where their contributions to the derivative cancel.</p><span class=\"fl-display\">\\frac{dU}{dr}=4\\varepsilon(-12\\sigma^{12}r^{-13}+6\\sigma^6r^{-7})</span><p>At equilibrium,</p><span class=\"fl-display\">-12\\sigma^{12}r^{-13}+6\\sigma^6r^{-7}=0</span><p>Multiply through by <span class=\"fl-inline\">r^{13}/(6\\sigma^6)</span> to get <span class=\"fl-inline\">r^6=2\\sigma^6</span>. A separation must be positive, giving</p><span class=\"fl-display\">r_0=2^{1/6}\\sigma</span><p><b>(b)</b> At <i>r<sub>0</sub></i>, <i>(σ/r<sub>0</sub>)<sup>6</sup>=1/2</i> and its square is <i>1/4</i>. Thus</p><span class=\"fl-display\">U(r_0)=4\\varepsilon\\left(\\frac14-\\frac12\\right)=-\\varepsilon</span><p>With <i>U(∞)=0</i>, the well depth is <i>ε</i>, the minimum energy needed to separate a resting ideal pair to infinity.</p><p><b>(c)</b> Since <i>F<sub>r</sub>=-dU/dr</i>, at <i>r&lt;r<sub>0</sub></i> the force points toward increasing <i>r</i>, giving short-range repulsion. At <i>r&gt;r<sub>0</sub></i>, it points toward decreasing <i>r</i>, giving attraction. The force restores small displacements toward <i>r<sub>0</sub></i>, and the curvature there is positive, so the equilibrium is stable.</p><p><b>(d)</b> A distance-only pair model can omit molecular orientation, polarization, changing electronic states, chemical reactions, and collective many-body interactions. It also idealizes nuclei classically and may fail at extreme pressure or temperature. Two well-explained limitations suffice.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Differentiates (1); equilibrium algebra (1); <span class=\"fl-inline\">2^{1/6}\\sigma</span> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Substitutes ratios (1); obtains <i>-ε</i> (1); interprets well depth (1)</td></tr><tr><th>(c)</th><td>3</td><td>Repulsive side (1); attractive side (1); stable classification (1)</td></tr><tr><th>(d)</th><td>3</td><td>First physical limitation (1); second limitation (1); connects to model scope (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A qualitative slope analysis of a correctly drawn Lennard-Jones curve earns full credit for part (c). <b>Common errors:</b> Setting <i>r<sub>0</sub>=σ</i>; identifying <i>U=0</i> as equilibrium; reversing force direction by forgetting <i>F=-dU/dr</i>.</p>"
 },
 "FRQ-15": {
  "page": 40,
  "why": "<p><b>(a)</b> There are three distinct pairs, each separated by <i>a</i>. Hence</p><span class=\"fl-display\">U_i=-3\\frac{Gm^2}a</span><p><b>(b)</b> Quasistatic assembly begins at <i>U=0</i> and ends at the value above with negligible kinetic-energy change. External work is</p><span class=\"fl-display\">W_\\mathrm{ext}=\\Delta U=-\\frac{3Gm^2}a</span><p>The negative sign means an external agent must remove <i>3Gm<sup>2</sup>/a</i> of energy while gravity does equal positive work. If \"work required\" is used to mean energy that must be removed, its magnitude is <i>3Gm<sup>2</sup>/a</i>.</p><p><b>(c)</b> At side <i>2a</i>,</p><span class=\"fl-display\">U_f=-\\frac{3Gm^2}{2a}</span><p>Therefore</p><span class=\"fl-display\">\\Delta U=U_f-U_i=\\frac{3Gm^2}{2a}</span><p>and</p><span class=\"fl-display\">W_g=-\\Delta U=-\\frac{3Gm^2}{2a}</span><p>Expansion requires positive external work in the quasistatic limit.</p><p><b>(d)</b> For each mass, <i>mPhi<sub>others</sub></i> includes its interaction with two partners. Summing over all three masses counts pair <i>ij</i> once from <i>i</i>'s entry and again from <i>j</i>'s. Thus</p><span class=\"fl-display\">U=\\frac12 \\sum_i m_i\\Phi_\\mathrm{others}(\\mathbf r_i)</span><p>or, equivalently, <i>Σ<sub>i&lt;j</sub></i> counts each pair once.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Identifies three pairs (1); one-pair energy (1); total with sign (1)</td></tr><tr><th>(b)</th><td>3</td><td>Initial/final energy (1); signed external work (1); energy-removal interpretation (1)</td></tr><tr><th>(c)</th><td>3</td><td>Final energy (1); <i>Δ U</i> (1); gravitational work/sign (1)</td></tr><tr><th>(d)</th><td>3</td><td>Explains two appearances per pair (1); factor <i>1/2</i> or <i>i&lt;j</i> (1); general principle (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Defining \"assembly energy released\" as <i>+3Gm<sup>2</sup>/a</i> is acceptable when the direction of transfer is stated. <b>Common errors:</b> Counting only two pairs; reporting positive external assembly work; using <i>1/(2a)<sup>2</sup></i> for potential energy.</p>"
 },
 "FRQ-16": {
  "page": 41,
  "why": "<p><b>(a)</b> Gravity's work depends on vertical drop:</p><span class=\"fl-display\">W_g=mgh=(4.00)(9.80)(3.00)\\,\\mathrm{J}=117.6\\,\\mathrm{J}</span><p>Friction does</p><span class=\"fl-display\">W_f=-f_k L=-(7.00)(10.0)\\,\\mathrm{J}=-70.0\\,\\mathrm{J}</span><p>The fixed incline's normal force is perpendicular to displacement, so <i>W<sub>N</sub>=0</i>.</p><p><b>(b)</b> Net work is</p><span class=\"fl-display\">W_\\mathrm{net}=(117.6-70.0)\\,\\mathrm{J}=47.6\\,\\mathrm{J}</span><p>Starting from rest,</p><span class=\"fl-display\">\\frac12 mv_f^2=47.6\\,\\mathrm{J}</span><span class=\"fl-display\">v_f=\\sqrt{\\frac{2(47.6)}{4.00}}\\,\\mathrm{m/s}\\approx4.88\\,\\mathrm{m/s}</span><p>The result is below the frictionless value <i>√(2gh)=7.67 m s<sup>−1</sup></i>, a useful check.</p><p><b>(c)</b> For the sled-plus-incline system, the contact interaction is internal. With no energy leaving,</p><span class=\"fl-display\">\\Delta E_\\mathrm{int}=f_k L=+70.0\\,\\mathrm{J}</span><p>The gravitational potential falls by <i>117.6 J</i>; <i>47.6 J</i> becomes sled kinetic energy and <i>70.0 J</i> becomes internal energy.</p><p><b>(d)</b> The reduced mechanical energy <i>K+U<sub>g</sub></i> changes by <i>-70.0 J</i>, so it is not conserved. The total energy of the enlarged isolated system is conserved because internal energy rises. If heat later leaves to the room, the system's energy decreases by that outgoing transfer while a still larger system including the room remains energy balanced.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Gravity work (1); friction work (1); zero normal work (1)</td></tr><tr><th>(b)</th><td>3</td><td>Net work (1); work-energy setup (1); <span class=\"fl-inline\">4.88\\,\\mathrm{m/s}</span> and check (1)</td></tr><tr><th>(c)</th><td>3</td><td><i>+70.0 J</i> internal gain (1); complete partition (1); system named (1)</td></tr><tr><th>(d)</th><td>3</td><td>Mechanical-loss statement (1); total-energy statement (1); heat/boundary consequence (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Treating the sled alone and writing <i>W<sub>f</sub>=-70.0 J</i> is valid if part (c) is then translated to the expanded system. <b>Common errors:</b> Using incline length instead of vertical drop for <i>W<sub>g</sub></i>; assigning <i>+70 J</i> friction work to the sled; calling the energy destroyed.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Newton's law is</p><span class=\"fl-display\">m\\frac{dv}{dt}=-bv</span><p>Separation gives</p><span class=\"fl-display\">\\frac{dv}v=-\\frac bm\\,dt</span><p>so</p><span class=\"fl-display\">v(t)=v_0e^{-bt/m}=v_0e^{-t/\\tau},\\quad  \\tau=\\frac mb</span><p><b>(b)</b> Drag power is</p><span class=\"fl-display\">P_d=\\mathbf F_d\\cdot \\mathbf v=-bv^2=-bv_0^2e^{-2t/\\tau}</span><p>It is negative for every nonzero speed.</p><p><b>(c)</b> The work through time <i>T</i> is</p><span class=\"fl-display\">W_d=-\\int_0^T bv_0^2 e^{-2t/\\tau}\\,dt</span><span class=\"fl-display\">W_d=-\\frac{bv_0^2\\tau}2(1-e^{-2T/\\tau})=-\\frac12 mv_0^2(1-e^{-2T/\\tau})</span><p>Meanwhile</p><span class=\"fl-display\">\\Delta K=\\frac12 mv_0^2 e^{-2T/\\tau}-\\frac12 mv_0^2</span><p>which is identical to <i>W<sub>d</sub></i>.</p><p><b>(d)</b> As <i>T→∞</i>, all initial macroscopic kinetic energy is transferred:</p><span class=\"fl-display\">\\Delta E_\\mathrm{int}=\\frac12 mv_0^2</span><p>for a mass-plus-fluid system with no energy escape. Linear drag is generally a low-speed approximation; at other Reynolds-number regimes drag may scale approximately as <i>v<sup>2</sup></i>, and fluid memory or boundaries may matter.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Differential equation (1); exponential solution (1); <i>τ=m/b</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Dot-product relation (1); <span class=\"fl-inline\">-bv^2</span> (1); substituted time dependence/sign (1)</td></tr><tr><th>(c)</th><td>3</td><td>Work integral (1); evaluated expression (1); explicit <i>Δ K</i> check (1)</td></tr><tr><th>(d)</th><td>3</td><td>Infinite-time energy (1); internal destination/system (1); valid limitation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Solving through momentum <i>p(t)</i> is equivalent for constant mass. <b>Common errors:</b> Using <i>e<sup>−2bt/m</sup></i> for velocity rather than power; losing the negative sign in work; claiming the energy disappears at infinite time.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> The derivatives are</p><span class=\"fl-display\">\\frac{\\partial U}{\\partial x}=2Ax-By,\\quad  \\frac{\\partial U}{\\partial y}=4Ay-Bx</span><p>Therefore</p><span class=\"fl-display\">F_x=-2Ax+By,\\quad  F_y=-4Ay+Bx</span><p><b>(b)</b> At <i>(1.00,2.00) m</i>,</p><span class=\"fl-display\">F_x=-2(3.00)(1.00)+(2.00)(2.00)=-2.00\\,\\mathrm{N}</span><span class=\"fl-display\">F_y=-4(3.00)(2.00)+(2.00)(1.00)=-22.0\\,\\mathrm{N}</span><p>Thus <b><i>F</i></b><i>=(-2.00</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>-22.0</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span><i>) N</i>.</p><p><b>(c)</b> At the point,</p><span class=\"fl-display\">\\nabla U=(2.00\\hat{\\mathbf i}+22.0\\hat{\\mathbf j})\\,\\mathrm{N}</span><p>A local equipotential tangent can be chosen proportional to <i>22</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>-2</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>. Its dot product with <b><i>F</i></b> is</p><span class=\"fl-display\">(-2)(22)+(-22)(-2)=0</span><p>Thus force is normal to the equipotential and points toward lower <i>U</i>.</p><p><b>(d)</b> At the origin the gradient vanishes. The curvature components are</p><span class=\"fl-display\">U_{xx}=2A=6,\\quad  U_{xy}=U_{yx}=-B=-2,\\quad  U_{yy}=4A=12</span><p>in the corresponding energy-per-length-squared units. The leading diagonal curvature is positive, and the Hessian determinant is</p><span class=\"fl-display\">U_{xx}U_{yy}-U_{xy}U_{yx}=(6)(12)-(-2)(-2)=68&gt;0</span><p>The curvature is therefore positive in every direction, so the origin is a stable minimum. On a measured grid, estimate each partial derivative with centered differences, negate them, refine spacing, and compare convergence against noise.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Both partial derivatives (1); minus-gradient rule (1); both force components (1)</td></tr><tr><th>(b)</th><td>3</td><td><span class=\"fl-inline\">F_x</span> (1); <span class=\"fl-inline\">F_y</span> (1); vector with units (1)</td></tr><tr><th>(c)</th><td>3</td><td>Gradient/equipotential tangent (1); zero dot product (1); directional interpretation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Equilibrium (1); positive-definite/stable test (1); viable grid derivative method (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Positive eigenvalues of the Hessian or completing the square can replace the determinant test. <b>Common errors:</b> Omitting the minus sign; treating the equipotential itself as a force line; classifying stability from <i>U(0)=0</i>.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> The shell potential is</p><span class=\"fl-display\">\\Phi_s(r)=\\begin{cases}-GM/r &amp; r\\ge a\\\\-GM/a &amp; r&lt;a\\end{cases}</span><p>Outside,</p><span class=\"fl-display\">\\mathbf g_s=-\\nabla\\Phi_s=-\\frac{GM}{r^2}\\hat{\\mathbf r}</span><p>Inside, the potential is constant, so <b><i>g</i></b><i><sub>s</sub>=</i><b><i>0</i></b>.</p><p><b>(b)</b> Field measures slope, not absolute potential value. A constant <i>-GM/a</i> has zero gradient everywhere inside while retaining a nonzero value relative to the chosen zero at infinity. Moving between interior points requires no shell work; moving to infinity changes potential.</p><p><b>(c)</b> Scalar potentials superpose. At the center,</p><span class=\"fl-display\">\\Phi_\\mathrm{tot}(0)=-\\frac{GM}a-\\frac{GM_p}D</span><p>The shell field is zero there, while the point mass contributes</p><span class=\"fl-display\">\\mathbf g_p=\\frac{GM_p}{D^2}\\hat{\\mathbf n}</span><p>where <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> points from the shell center toward the point mass.</p><p><b>(d)</b> If the shell remains an ideal fixed, uniform mass distribution, its own field remains zero everywhere inside; the point mass simply adds a nonzero external field. If the shell is made of mobile material and the external mass redistributes it, uniformity and spherical symmetry fail, so the shell's modified own field need not vanish. Superposition is valid for specified sources, but it does not guarantee sources remain unchanged.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Both potential pieces (1); outside field (1); zero inside field (1)</td></tr><tr><th>(b)</th><td>3</td><td>Value-versus-gradient distinction (1); constant potential (1); work interpretation (1)</td></tr><tr><th>(c)</th><td>3</td><td>Adds scalar potentials (1); point-field magnitude (1); direction and shell contribution (1)</td></tr><tr><th>(d)</th><td>3</td><td>Fixed-uniform result (1); redistribution caveat (1); superposition interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Using <i>Ψ</i> rather than <i>Φ</i> is entirely equivalent. <b>Common errors:</b> Setting interior potential to zero because field is zero; vector-adding scalar potentials; assuming shell symmetry persists after unspecified material redistribution.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> Motion is along the electric field, so</p><span class=\"fl-display\">\\Delta\\phi=-Ed=-(1.50\\times10^4)(0.0200)\\,\\mathrm{V}=-300\\,\\mathrm{V}</span><p>For a proton,</p><span class=\"fl-display\">\\Delta U=e\\Delta\\phi=(1.602\\times10^{-19})(-300)\\,\\mathrm{J}=-4.806\\times10^{-17}\\,\\mathrm{J}</span><p><b>(b)</b> Starting from rest and neglecting other work,</p><span class=\"fl-display\">K_f=-\\Delta U=4.806\\times10^{-17}\\,\\mathrm{J}</span><p>Thus</p><span class=\"fl-display\">v=\\sqrt{\\frac{2K_f}{m_p}}=\\sqrt{\\frac{2(4.806\\times10^{-17})}{1.673\\times10^{-27}}}\\,\\mathrm{m/s}\\approx2.40\\times10^5\\,\\mathrm{m/s}</span><p>This is much less than the speed of light, so the nonrelativistic formula is consistent.</p><p><b>(c)</b> With velocity perpendicular to <b><i>B</i></b>,</p><span class=\"fl-display\">evB=\\frac{m_pv^2}{R_B},\\quad  R_B=\\frac{m_pv}{eB}</span><p>Also,</p><span class=\"fl-display\">P_B=(e\\mathbf v\\times \\mathbf B)\\cdot \\mathbf v=0</span><p>because the cross product is perpendicular to velocity. The field changes direction, not speed.</p><p><b>(d)</b> A time-varying magnetic field can induce a circulating electric field, and that electric component can do work. A power supply driving coils can provide the energy. Measure both trajectory curvature and speed: pure static magnetic deflection changes direction and radius without changing speed, whereas electric acceleration changes time of flight or kinetic energy. Field probes and synchronized voltage measurements can further separate the effects.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Signed voltage (1); <i>qΔφ</i> setup (1); <span class=\"fl-inline\">-4.806\\times10^{-17}\\,\\mathrm J</span> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Energy conversion (1); speed calculation (1); <span class=\"fl-inline\">2.40\\times10^5\\,\\mathrm{m/s}</span> and check (1)</td></tr><tr><th>(c)</th><td>3</td><td>Radial equation (1); radius formula (1); zero-power proof (1)</td></tr><tr><th>(d)</th><td>3</td><td>Induced electric field/source (1); discriminating measurement (1); correct interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Measuring kinetic energy calorimetrically or by a downstream retarding potential is a valid alternative to time-of-flight. <b>Common errors:</b> Taking <i>Δφ=+Ed</i> along the field; forgetting proton charge in <i>Δ U</i>; claiming a magnetic field is unable to alter momentum because it does no work.</p>"
 }
});
