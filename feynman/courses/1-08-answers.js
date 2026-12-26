Feynman.add('1-08', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A point-particle model is appropriate when the object's dimensions, orientation, and internal motion do not affect the requested position-scale result. The criterion is relative scale and purpose, not literal zero size.</p>",
  "other": {
   "A": "<p>Wheel rotation is precisely a case where a point model of the whole car can omit information needed by the question. Zero translation does not by itself justify ignoring rotation.</p>",
   "B": "<p>Dimensionality alone does not justify the model; an extended aircraft may require orientation even in three-dimensional motion.</p>",
   "D": "<p>Different points on a rigid translating-and-rotating body generally have different velocities. Requiring identical atomic velocities is unnecessary and would exclude ordinary useful point models.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Displacement depends only on endpoints: <i>5-2=+3 m</i>. Distance adds both positive segment lengths: <i>|9-2|+|5-9|=7+4=11 m</i>. Reversal is why the two quantities differ.</p>",
  "other": {
   "A": "<p>It correctly totals path length <i>7+4=11 m</i> but uses the outward leg as displacement.</p>",
   "C": "<p>The <i>7 m</i> outbound segment is not the net displacement, and <i>3 m</i> is not the full path. This option stops the calculation at intermediate positions.</p>",
   "D": "<p>It gets displacement right, <i>5-2=+3 m</i>, but omits most of the travel.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>Subtract the initial position from the final position. The two readings give</p><span class=\"fl-display\">\\Delta x=10\\,\\mathrm m-10\\,\\mathrm m=0.</span><p>The object could have traveled one meter forward and one meter back between readings. That path has two meters of travel and exactly the same endpoints as staying still.</p>",
  "other": {
   "A": "<p>Distance traveled is at least zero but may be positive if motion occurred between samples.</p>",
   "B": "<p>Acceleration could be nonzero during an excursion or reversal. The table supplies two positions, not the complete velocity or acceleration history.</p>",
   "C": "<p>The object could move away and return, so instantaneous velocity need not vanish throughout. Even if motion is differentiable, zero net change does not impose zero slope at every time.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Functions such as <i>x<sub>1</sub>=t</i> and <i>x<sub>2</sub>=t+0.2sin(2π t)</i> agree at every integer time but differ between integers. Sampling loses unobserved temporal detail unless further assumptions constrain it.</p>",
  "other": {
   "A": "<p>Integer-time positions can be measured; the problem is what happens between them.</p>",
   "C": "<p>A trajectory need not be a polynomial. Trigonometric, exponential, numerical, or piecewise models can all describe motion. Algebraic convenience does not determine physical existence.</p>",
   "D": "<p>Connecting samples by constant-velocity segments is one interpolation model, not a property forced by the data.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>Substitute before rounding: <i>s=16(2.50)<sup>2</sup>=16(6.25)=100 ft</i>. The result sensibly lies between <i>64 ft</i> at <i>2 s</i> and <i>144 ft</i> at <i>3 s</i>.</p>",
  "other": {
   "A": "<p><i>256 ft</i> is the distance at <i>4 s</i>, not <i>2.5 s</i>.</p>",
   "B": "<p><i>160 ft</i> resembles <i>32t<sup>2</sup>/2</i> with a mistaken factor or a velocity-position mix.</p>",
   "D": "<p><i>40 ft</i> comes from multiplying <i>16</i> by <i>2.5</i> and forgetting the square.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>Net displacement is <i>100-100=0</i>, so average velocity is zero. Total path length is <i>200 m</i>, so average speed is <i>200/50=4.0 m s<sup>−1</sup></i>. Average speed uses unsigned travel.</p>",
  "other": {
   "A": "<p>Returning to the start makes net displacement and average velocity zero; the path is not zero.</p>",
   "B": "<p>It treats one leg as displacement and understates the full round-trip speed.</p>",
   "C": "<p>Its average velocity is correct, but <i>200/50=4.0</i>, not <i>2.0 m s<sup>−1</sup></i>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 4,
  "why": "<p>Take stages of duration <span class=\"fl-inline\">100,10,1,\\ldots</span> in common time units. Each step lasts a tenth as long as the previous one. After <span class=\"fl-inline\">n</span> steps the elapsed time is <span class=\"fl-inline\">100(1-0.1^n)/(1-0.1)</span>. As <span class=\"fl-inline\">n</span> grows the remaining term tends to zero, giving a finite total of <span class=\"fl-inline\">1000/9</span> time units.</p>",
  "other": {
   "A": "<p>A smallest classical time is neither required nor established by the paradox. A continuous interval can be subdivided indefinitely while retaining finite measure.</p>",
   "B": "<p>The tortoise may maintain constant nonzero speed. Convergence, not forced stopping, explains the catch.</p>",
   "D": "<p>Achilles completes every conceptual stage; no stage needs to be skipped.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>The trip covers <span class=\"fl-inline\">60</span> miles in one hour. Multiply by the number of feet per mile and divide by the seconds in that hour, arranging both factors so miles and hours cancel.</p><span class=\"fl-display\">60\\frac{\\mathrm{mi}}{\\mathrm h}\\left(\\frac{5280\\,\\mathrm{ft}}{1\\,\\mathrm{mi}}\\right)\\left(\\frac{1\\,\\mathrm h}{3600\\,\\mathrm{s}}\\right)=88\\,\\mathrm{ft/s}</span><p>As a reverse check, <span class=\"fl-inline\">88</span> feet each second for a minute gives <span class=\"fl-inline\">5280</span> feet, or one mile per minute.</p>",
  "other": {
   "A": "<p><i>60 ft s<sup>−1</sup></i> copies the number while ignoring unit conversion.</p>",
   "C": "<p><i>72 ft s<sup>−1</sup></i> can arise from using an incorrect mile length or time conversion.</p>",
   "D": "<p><i>100 ft s<sup>−1</sup></i> is about <i>68.2 mi h<sup>−1</sup></i>, not <i>60</i>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>Velocity is operationally defined by the limiting rate of position change. A speedometer is calibrated to estimate that quantity, so its reading can be judged against independent distance-time measurements.</p>",
  "other": {
   "A": "<p>Wheel rotation requires tire circumference and slip corrections; it is not automatically equal to vehicle speed.</p>",
   "B": "<p>Legal units standardize reporting but do not make one dashboard instrument define physical motion.</p>",
   "C": "<p>Instantaneous speed is physically meaningful through a derivative even though actual instruments estimate it over finite response times.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 5,
  "why": "<p>The correct difference quotient compares nearby positions, divides by the nonzero time increment, and then takes the limit. This yields <i>dx/dt</i> when the limit exists.</p>",
  "other": {
   "B": "<p>Adding endpoint positions has no displacement meaning and gives unsuitable units after division.</p>",
   "C": "<p><i>x/t</i> depends on arbitrary origins and is generally not a local rate. It equals average velocity only in special cases with <i>x(0)=0</i>.</p>",
   "D": "<p>It omits subtraction of <i>x(t)</i>; the numerator does not approach zero and the quotient generally diverges.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 5,
  "why": "<p>Join the point at <span class=\"fl-inline\">t_0</span> on the position graph to a neighboring point at <span class=\"fl-inline\">t_0+h</span>. The secant slope gives the average velocity between them. When the derivative exists, shrinking the interval gives</p><span class=\"fl-display\">v_x(t_0)=\\lim_{h\\to0}\\frac{x(t_0+h)-x(t_0)}{h}.</span><p>This is the slope of the tangent at the requested time. It can be negative even where the position is positive.</p>",
  "other": {
   "A": "<p>Area under a position curve has units <i>m s</i>, not velocity. Area has kinematic meaning when the vertical axis is velocity or acceleration.</p>",
   "B": "<p>The coordinate tells location, not rate of change.</p>",
   "D": "<p>Curvature is related to change of slope and, with care, acceleration; it cannot replace the tangent slope when finding velocity.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>A forward difference uses the positions at <span class=\"fl-inline\">5.0</span> and <span class=\"fl-inline\">5.1</span> seconds. Divide the change in position by the elapsed <span class=\"fl-inline\">0.10\\,\\mathrm s</span>.</p><span class=\"fl-display\">\\frac{16(5.1)^2-16(5.0)^2}{0.10}=\\frac{416.16-400}{0.10}=161.6\\,\\mathrm{ft/s}</span><p>The instantaneous value is <span class=\"fl-inline\">32(5)=160\\,\\mathrm{ft/s}</span>. The estimate is slightly higher because velocity increases over the sampling interval.</p>",
  "other": {
   "B": "<p><i>144.0 ft s<sup>−1</sup></i> is the average over <i>4</i> to <i>5 s</i>, not the requested forward interval.</p>",
   "C": "<p><i>176.0</i> results from an incorrect expansion or interval.</p>",
   "D": "<p><i>160.0</i> is the exact derivative at <i>5.0 s</i>, not the finite forward estimate.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Use the two endpoint positions, measured downward in feet. Dividing the change of position by the elapsed second gives</p><span class=\"fl-display\">\\bar v=\\frac{16(5^2-4^2)}{5-4}\\,\\mathrm{ft/s}</span><span class=\"fl-display\">=144\\,\\mathrm{ft/s}.</span><p>The instantaneous value at <span class=\"fl-inline\">5\\,\\mathrm s</span> would instead come from the derivative <span class=\"fl-inline\">32t</span> and is <span class=\"fl-inline\">160\\,\\mathrm{ft/s}</span>.</p>",
  "other": {
   "A": "<p>Velocity changes continuously from <i>128</i> to <i>160 ft s<sup>−1</sup></i>, so it cannot equal <i>144</i> throughout. For this linear velocity, <i>144</i> is the midpoint-time value, but that special fact is not the definition.</p>",
   "C": "<p>Instantaneous velocity at <i>5 s</i> is <i>32(5)=160 ft s<sup>−1</sup></i>.</p>",
   "D": "<p>Acceleration is <i>32 ft s<sup>−2</sup></i>; both value and unit differ.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>Taylor expansions on either side contain leading errors with opposite signs. Averaging them through the central quotient cancels that leading term. For a quadratic with exact samples, the cancellation makes the central estimate exact.</p>",
  "other": {
   "B": "<p>Position and time scales still require calibration. Symmetry cannot remove a shared scale bias.</p>",
   "C": "<p>Finite-difference velocity still uses signed displacement. It does not convert the quantity into path length.</p>",
   "D": "<p>Accuracy comes from symmetry, not from changing the unit or merely lengthening the interval.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 6,
  "why": "<p>A difference between two noisy positions has finite uncertainty. Dividing by smaller <i>h</i> scales that noise contribution roughly as <i>1/h</i>, so experimental error can grow even while mathematical truncation error shrinks.</p>",
  "other": {
   "A": "<p>Smooth macroscopic motion can remain differentiable; the issue is estimation, not existence.</p>",
   "B": "<p>True displacement generally becomes smaller with a smaller interval. The difficulty is resolving it against finite noise, not a larger displacement.</p>",
   "C": "<p>Velocity units remain length per time for every nonzero interval.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 7,
  "why": "<p><span class=\"fl-inline\">\\Delta x=x_2-x_1</span> and <i>Δ t=t<sub>2</sub>−t<sub>1</sub></i> are complete differences. The matching symbol names the operation and cannot be algebraically canceled.</p>",
  "other": {
   "B": "<p>Many function ratios can be simplified when they share genuine factors. The prohibition here has a specific reason, not a universal ban.</p>",
   "C": "<p>The symbol does not denote a vector product.</p>",
   "D": "<p>Delta is not an unknown numerical coefficient carrying units; <i>Δ x</i> as a whole has <i>x</i>'s units.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 7,
  "why": "<p>Differentiate the three terms independently. The power rule supplies the factor three on the cubic term. The linear term has constant slope <span class=\"fl-inline\">B</span>, and shifting a graph by the constant <span class=\"fl-inline\">C</span> leaves the slope unchanged.</p><span class=\"fl-display\">\\frac d{dt}(At^3+Bt+C)=3At^2+B</span><p>At <span class=\"fl-inline\">t=0</span> only <span class=\"fl-inline\">B</span> contributes to the velocity.</p>",
  "other": {
   "A": "<p>Differentiating <i>t<sup>3</sup></i> produces <i>3t<sup>2</sup></i>, so this option misses the factor <i>3</i>.</p>",
   "C": "<p>It lowers the cubic power too far, retains the constant, and does not follow any valid derivative rule.</p>",
   "D": "<p>The derivative of <i>Bt</i> is <i>B</i>, not <i>Bt</i>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 7,
  "why": "<p>A constant has zero change for every time increment, so its difference quotient is <i>(C-C)/Δ t=0</i>. Physically, shifting all positions by a fixed origin offset changes neither velocity nor acceleration.</p>",
  "other": {
   "A": "<p>Multiplying by time is an integration-like operation, not differentiation.</p>",
   "B": "<p>The derivative of <i>t</i> is <i>1</i>, but a constant is not the variable <i>t</i>.</p>",
   "C": "<p><i>C/t</i> would depend on the arbitrary time origin and is not a derivative.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 7,
  "why": "<p>Every term in a sum for position must have length units. Since <i>At<sup>3</sup></i> must be metres, <i>[A]=m/s<sup>3</sup>=m s<sup>−3</sup></i>.</p>",
  "other": {
   "A": "<p><i>m s<sup>−2</sup></i> times <i>t<sup>3</sup></i> would give <i>m s</i>, not length.</p>",
   "B": "<p>Cubing the length unit has no basis; the exponent applies to time, not to <i>A</i>'s spatial dimension. Dimensional consistency is a direct way to reject it.</p>",
   "D": "<p>Those are <i>B</i>'s units because <i>Bt</i> must be a length.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 8,
  "why": "<p>The object moves in the positive direction because <i>dx/dt&gt;0</i>, while its velocity decreases because <i>d<sup>2</sup>x/dt<sup>2</sup>&lt;0</i>. It is moving forward and slowing at that time.</p>",
  "other": {
   "A": "<p>Positive graph slope means positive, not negative, velocity.</p>",
   "B": "<p>Bending downward means the slope is decreasing, so acceleration is negative rather than positive for a smooth position graph.</p>",
   "C": "<p>A horizontal tangent would be required for zero velocity; the prompt explicitly gives positive slope.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 8,
  "why": "<p>For <i>t&lt;0</i>, the slope is <i>-1</i>; for <i>t&gt;0</i>, it is <i>+1</i>. Since the one-sided derivative limits disagree, no single derivative exists at the corner.</p>",
  "other": {
   "A": "<p>Constant positive acceleration would produce a smooth quadratic position, not an instantaneous slope jump. The corner idealizes an abrupt velocity reversal.</p>",
   "B": "<p><i>|t|</i> is continuous at zero because both one-sided values approach <i>0</i>.</p>",
   "D": "<p>Position value zero does not imply velocity zero. Location and rate are distinct.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 8,
  "why": "<p>At the top of an ideal vertical toss, the vertical velocity passes through zero while gravitational acceleration remains approximately <i>-g</i>. This distinguishes instantaneous state from its rate of change and refutes the idea that zero velocity forces zero acceleration.</p>",
  "other": {
   "A": "<p>No net force yields constant velocity in Newtonian mechanics, so acceleration is zero.</p>",
   "C": "<p>Permanent rest means both velocity and acceleration are zero in the stated frame.</p>",
   "D": "<p>Constant nonzero velocity has zero acceleration.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 8,
  "why": "<p>Expand the product at the end of the interval and subtract its initial value. The change contains three terms.</p><span class=\"fl-display\">\\Delta(uw)=u\\,\\Delta w+w\\,\\Delta u+\\Delta u\\,\\Delta w.</span><p>Divide by <span class=\"fl-inline\">\\Delta t</span>. For differentiable functions, <span class=\"fl-inline\">\\Delta u/\\Delta t</span> has a finite limit and <span class=\"fl-inline\">\\Delta w</span> tends to zero, so the last term drops out. The other two give</p><span class=\"fl-display\">\\frac{d(uw)}{dt}=u\\frac{dw}{dt}+w\\frac{du}{dt}.</span>",
  "other": {
   "A": "<p>Multiplying derivatives has wrong behavior when one factor is constant; it would falsely give zero for <i>d(cw)/dt</i>.</p>",
   "C": "<p>It pairs each function with its own derivative instead of the other factor.</p>",
   "D": "<p>Set <span class=\"fl-inline\">u=w=1</span>. The product is constant, yet the quotient gives one.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 9,
  "why": "<p>The cosine depends on time through its phase <span class=\"fl-inline\">\\omega t</span>. Differentiate the cosine with respect to that phase, then multiply by the phase rate.</p><span class=\"fl-display\">v_x=-X_0\\sin(\\omega t)\\frac{d(\\omega t)}{dt}=-\\omega X_0\\sin(\\omega t)</span><p>At <span class=\"fl-inline\">t=0</span> the particle is at an extremum with zero velocity. The minus sign makes its velocity negative just afterward for positive <span class=\"fl-inline\">X_0</span> and <span class=\"fl-inline\">\\omega</span>.</p>",
  "other": {
   "A": "<p>It drops <i>ω</i> from the argument and still omits the chain factor.</p>",
   "B": "<p>It misses both the minus sign from <i>d(cos u)/du=-sin u</i> and the chain factor.</p>",
   "D": "<p>This resembles the original position and does not differentiate the cosine correctly.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 9,
  "why": "<p>Each term <i>v(t<sub>i</sub>)Δ t</i> approximates a small displacement. Their sum approximates total signed displacement, converging to <i>∫ v dt</i> as sampling is refined under suitable conditions.</p>",
  "other": {
   "A": "<p>A sum has no reason to equal a velocity ratio.</p>",
   "C": "<p>Acceleration would require a slope or velocity difference divided by time, not a sum of velocity-time products.</p>",
   "D": "<p>Finite sampling and changing velocity make the terms approximations; the sum is an accumulation, not a derivative at every sample.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 9,
  "why": "<p>Each short interval contributes the signed change <span class=\"fl-inline\">v_x\\,dt</span> to position. Summing and taking the limit gives the net displacement by the fundamental theorem of calculus.</p><span class=\"fl-display\">x(t_1)-x(t_0)=\\int_{t_0}^{t_1}v_x(t)\\,dt</span><p>For example, equal intervals at velocities <span class=\"fl-inline\">+u</span> and <span class=\"fl-inline\">-u</span> contribute opposite signed areas and give zero total displacement.</p>",
  "other": {
   "A": "<p>Integrating position against time produces units of length times time. Displacement has units of length alone.</p>",
   "B": "<p>Final minus initial velocity is a velocity change and equals <i>∫ a dt</i>.</p>",
   "D": "<p>Integrating <i>|v<sub>x</sub>|</i> gives path length, not signed displacement when reversal occurs.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 9,
  "why": "<p>A velocity below the time axis moves the particle back toward its starting point. The area below the axis therefore enters with opposite signs in the two calculations.</p><span class=\"fl-display\">\\Delta x=\\int v\\,dt=(15-9)\\,\\mathrm m=+6\\,\\mathrm m</span><span class=\"fl-display\">L=\\int |v|\\,dt=(15+9)\\,\\mathrm m=24\\,\\mathrm m.</span><p>The distance exceeds the net displacement magnitude by twice the backward travel.</p>",
  "other": {
   "A": "<p>It assigns the sign of the smaller negative area to the net result; the positive area dominates.</p>",
   "B": "<p>It uses net area for both quantities and ignores the travel represented below the axis. Reversal is exactly when absolute area matters.</p>",
   "C": "<p>It swaps displacement and distance, even though distance cannot be less than displacement magnitude.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 10,
  "why": "<p>If <i>x(t)</i> is one antiderivative, then <i>x(t)+C</i> has the same velocity for any constant <i>C</i>. One position value fixes the coordinate offset.</p>",
  "other": {
   "A": "<p>Acceleration is obtained by differentiation and need not be unknown merely because position is being recovered.</p>",
   "B": "<p>Velocity already has valid units. The constant represents missing position information, not unit repair.</p>",
   "D": "<p>Definite integrals are routinely evaluated numerically; that issue is unrelated to the integration constant.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 10,
  "why": "<p>Accumulate velocity over time to obtain the change of position. Since <span class=\"fl-inline\">s(0)=0</span>, the integral also gives the final position in feet.</p><span class=\"fl-display\">s(t)=\\int_0^t32\\tau\\,d\\tau=16t^2</span><p>The same result follows from the area of a triangle on the velocity graph. Its base is <span class=\"fl-inline\">t</span> and height is <span class=\"fl-inline\">32t</span>.</p>",
  "other": {
   "B": "<p>It omits the factor <i>1/2</i> introduced by integrating <i>t</i>.</p>",
   "C": "<p>A constant position would have zero velocity.</p>",
   "D": "<p><i>16t</i> differentiates to <i>16</i>, not <i>32t</i>, and has the wrong time dependence for uniformly accelerated fall.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>Linear growth has average velocity <i>(0+20)/2=10 m s<sup>−1</sup></i>. Thus displacement is <i>10(5)=50 m</i>, equal to the triangular area <span class=\"fl-inline\">\\tfrac12(5)(20)</span>.</p>",
  "other": {
   "B": "<p>It uses <i>20×5</i> and assumes final velocity held for the entire interval.</p>",
   "C": "<p>It could arise from multiplying an incorrect average velocity <i>8</i> by time.</p>",
   "D": "<p>This copies the final velocity as though it were a distance.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 10,
  "why": "<p>The definite integral is defined as a limit of sums and can exist even when no elementary symbolic antiderivative is available. Numerical quadrature can approximate it to controlled accuracy.</p>",
  "other": {
   "A": "<p>Numerical integration is especially valuable when closed forms are unavailable. This distractor reverses the purpose of computation.</p>",
   "C": "<p>Lack of a familiar formula does not erase physical accumulation.</p>",
   "D": "<p>Differentiability of the velocity is a separate question; a continuous velocity may be integrable regardless.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 11,
  "why": "<p>Velocity measures how position changes with time. Taking one more derivative measures how that signed velocity changes.</p><span class=\"fl-display\">a_x=\\frac{dv_x}{dt}=\\frac{d^2x}{dt^2}.</span><p>For <span class=\"fl-inline\">x=ut</span> with constant <span class=\"fl-inline\">u</span>, the acceleration is zero even though <span class=\"fl-inline\">x/t^2</span> can be nonzero.</p>",
  "other": {
   "B": "<p>For motion from rest at constant acceleration with <span class=\"fl-inline\">x(0)=0</span>, the ratio <span class=\"fl-inline\">x/t^2</span> gives only <span class=\"fl-inline\">a_x/2</span>. A change of origin would also alter this ratio.</p>",
   "C": "<p>One time derivative gives velocity. A particle moving at constant nonzero velocity has <span class=\"fl-inline\">dx/dt\\ne0</span> and zero acceleration.</p>",
   "D": "<p><span class=\"fl-inline\">\\int v_x\\,dt</span> gives position change. The inverse relationship would be <span class=\"fl-inline\">\\Delta v_x=\\int a_x\\,dt</span>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 11,
  "why": "<p>The object moves in the negative direction because <i>v<sub>x</sub>&lt;0</i>. Negative acceleration makes <i>v<sub>x</sub></i> decrease further, so speed <i>|v<sub>x</sub>|</i> increases.</p>",
  "other": {
   "A": "<p>With both velocity and acceleration negative, velocity becomes more negative, so its magnitude grows rather than shrinks.</p>",
   "B": "<p>The velocity is explicitly <i>-5.0 m s<sup>−1</sup></i>, so the object is not at rest. This item separates \"negative\" from \"slowing.\"</p>",
   "C": "<p>Velocity sign, not acceleration sign, sets the instantaneous direction.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 11,
  "why": "<p>Differentiating position once gives <span class=\"fl-inline\">v_x=3At^2+B</span>. The constant position offset <span class=\"fl-inline\">C</span> has dropped out. Differentiate again to obtain the acceleration.</p><span class=\"fl-display\">a_x=\\frac{dv_x}{dt}=6At</span><p>The term <span class=\"fl-inline\">B</span> gives a steady velocity and therefore contributes no acceleration.</p>",
  "other": {
   "A": "<p>The term <span class=\"fl-inline\">3At^2</span> gives only the cubic term's contribution to velocity. It still needs one more derivative.</p>",
   "C": "<p>This is the velocity, the first derivative, not acceleration.</p>",
   "D": "<p>Differentiating <i>3At<sup>2</sup></i> gives <i>6At</i>, so time cannot be omitted.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 12,
  "why": "<p>The velocity increases by <span class=\"fl-inline\">at</span> over the interval, giving <span class=\"fl-inline\">v(t)=v_0+at</span>. The area under this line has a rectangular part from the initial velocity and a triangular correction due to acceleration.</p><span class=\"fl-display\">x(t)-x_0=\\int_0^t(v_0+a\\tau)\\,d\\tau</span><span class=\"fl-display\">=v_0t+\\tfrac12at^2.</span><p>At zero time the position is <span class=\"fl-inline\">x_0</span> and the slope is <span class=\"fl-inline\">v_0</span>, as required.</p>",
  "other": {
   "A": "<p>The term <span class=\"fl-inline\">v_0t^2</span> has units of length times time, and <span class=\"fl-inline\">at</span> is a velocity. Neither can be added to a position.</p>",
   "C": "<p>This is velocity, not position; its units are <i>m s<sup>−1</sup></i>.</p>",
   "D": "<p>Differentiating this twice gives <span class=\"fl-inline\">2a</span> and the initial slope is zero. It fails both the acceleration and the general initial-velocity condition.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 12,
  "why": "<p>The change in velocity is <span class=\"fl-inline\">v-v_0=at</span>. Constant acceleration also makes the average velocity <span class=\"fl-inline\">(v+v_0)/2</span>. Multiply the first equation by the sum of the two velocities to replace the time factor with displacement.</p><span class=\"fl-display\">v^2-v_0^2=at(v+v_0)</span><span class=\"fl-display\">=2a(x-x_0).</span><p>The result applies even if the velocity reverses during the interval. The square alone leaves the final direction undetermined.</p>",
  "other": {
   "A": "<p>Displacement divided by time gives the average velocity. Its units are <span class=\"fl-inline\">\\mathrm{m/s}</span>, while acceleration has units of <span class=\"fl-inline\">\\mathrm{m/s^2}</span>.</p>",
   "B": "<p>The position-time equation also contains time.</p>",
   "C": "<p>The change in velocity is determined here by the elapsed time. Eliminating <span class=\"fl-inline\">t</span> also requires a relation involving displacement.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 12,
  "why": "<p>For fixed Cartesian axes only the two scalar coordinate functions depend on time. Taking the derivative of each coefficient gives</p><span class=\"fl-display\">\\mathbf v=\\dot x\\hat{\\mathbf i}+\\dot y\\hat{\\mathbf j}</span><p>The signs specify motion along the two axes. The speed is the length of this vector.</p>",
  "other": {
   "B": "<p><i>√(x<sup>2</sup>+y<sup>2</sup>)</i> is distance from the coordinate origin, a scalar, and does not specify the direction or time rate of position.</p>",
   "C": "<p>This repeats the position vector rather than taking its time derivative.</p>",
   "D": "<p>The second time derivatives form acceleration. For uniform straight motion both vanish even when the velocity is nonzero.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 12,
  "why": "<p>Orthogonal components combine by the Pythagorean theorem:</p><span class=\"fl-display\">v=\\sqrt{3.0^2+4.0^2}\\,\\mathrm{m/s}=5.0\\,\\mathrm{m/s}</span><p>The familiar <i>3</i>-<i>4</i>-<i>5</i> triangle provides a reasonableness check: speed lies between the largest component and their sum.</p>",
  "other": {
   "B": "<p>Adding <i>3+4</i> treats perpendicular components as collinear in the same direction.</p>",
   "C": "<p>Averaging components gives neither vector magnitude nor speed.</p>",
   "D": "<p>Subtracting component magnitudes has no general vector-magnitude basis.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 13,
  "why": "<p>Velocity is a vector. Its tangent direction changes around the circle, so <i>d</i><b><i>v</i></b><i>/dt≠0</i> even though <i>|</i><b><i>v</i></b><i>|</i> is constant. The acceleration points inward with magnitude <i>v<sup>2</sup>/R</i>.</p>",
  "other": {
   "A": "<p>Inward acceleration is perpendicular to velocity and changes direction, not speed.</p>",
   "B": "<p>Equal magnitude does not make vectors equal; direction is part of velocity. This option confuses speed with velocity.</p>",
   "D": "<p>Constant speed eliminates tangential acceleration, not normal acceleration.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 13,
  "why": "<p>Start with <span class=\"fl-inline\">v^2=\\mathbf v\\cdot\\mathbf v</span>. The product rule gives <span class=\"fl-inline\">2v\\,dv/dt=2\\mathbf v\\cdot\\mathbf a</span>. Since the speed is positive, divide both sides by <span class=\"fl-inline\">2v</span>.</p><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{\\mathbf v\\cdot\\mathbf a}v</span><p>The dot product selects the tangential component of acceleration. Purely perpendicular acceleration changes direction while the speed stays constant.</p>",
  "other": {
   "B": "<p>Only the acceleration component parallel to velocity changes speed; perpendicular acceleration can turn the velocity with no speed change.</p>",
   "C": "<p><i>v<sup>2</sup>/R</i> is normal acceleration for curved motion, not the general rate of change of speed.</p>",
   "D": "<p>A cross product produces a vector perpendicular to both inputs and has the wrong role.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 13,
  "why": "<p>Both balls begin with the same height and zero vertical velocity and share <i>a<sub>y</sub>=-g</i>. Their vertical position functions are identical, so they reach the ground simultaneously.</p>",
  "other": {
   "A": "<p>Greater total speed does not mean a faster vertical coordinate change. The launched ball's extra speed is horizontal initially.</p>",
   "B": "<p>Horizontal velocity does not reduce vertical acceleration in the ideal component model.</p>",
   "D": "<p>Horizontal speed affects range but not fall time under the stated assumptions. Drag could couple components, but it was explicitly neglected.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 14,
  "why": "<p>The horizontal coordinate is a clock because the horizontal speed <span class=\"fl-inline\">u&gt;0</span> is constant. Reaching <span class=\"fl-inline\">x</span> takes <span class=\"fl-inline\">t=x/u</span>. Replace both factors of time in the vertical displacement by this value.</p><span class=\"fl-display\">y=-\\frac g2\\frac{x^2}{u^2}</span><p>The trajectory is a parabola. Doubling the launch speed at a fixed horizontal distance reduces the fall to one quarter.</p>",
  "other": {
   "A": "<p>It has only one power of <i>u</i>; <i>gx<sup>2</sup>/u</i> has units <i>m<sup>2</sup> s<sup>−1</sup></i>, not length.</p>",
   "B": "<p>It is linear in <i>x</i>, so it cannot follow from <i>t<sup>2</sup></i> vertical motion and <i>t</i> horizontal motion.</p>",
   "D": "<p>It inverts the roles of <i>g</i> and <i>u</i> and is dimensionally inconsistent.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 14,
  "why": "<p>Returning to launch height requires <span class=\"fl-inline\">v_0t\\sin\\theta-gt^2/2=0</span>. The root <span class=\"fl-inline\">t=0</span> is launch itself. The later root is <span class=\"fl-inline\">t=2v_0\\sin\\theta/g</span>. Multiplying it by the horizontal speed <span class=\"fl-inline\">v_0\\cos\\theta</span> gives</p><span class=\"fl-display\">R=\\frac{2v_0^2\\sin\\theta\\cos\\theta}g=\\frac{v_0^2\\sin2\\theta}g</span><p>The factors of speed and gravity give units of length. Complementary launch angles have the same range because their double angles have equal sines.</p>",
  "other": {
   "A": "<p>This is flight time, with seconds rather than metres.</p>",
   "B": "<p>This expression would vanish at <span class=\"fl-inline\">45^\\circ</span>, where both the upward and horizontal components are positive and the range is maximal.</p>",
   "C": "<p>It also has time units and omits the vertical component governing duration.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 14,
  "why": "<p>The position vector is <b><i>r</i></b><i>(t)=x(t)</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>+y(t)</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>. Both components use the same time parameter and together identify each event on one trajectory.</p>",
  "other": {
   "B": "<p>Component evolution is simultaneous. Treating it sequentially would give a different path and wrong landing time.</p>",
   "C": "<p>The coordinates label one particle's location; they are not separate objects.</p>",
   "D": "<p>Unrelated time origins would pair horizontal and vertical coordinates from different events. A consistent common clock is required unless a transformation is explicitly made.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 14,
  "why": "<p>With fixed independent position uncertainty,</p><span class=\"fl-display\">u_v\\approx\\frac{u_x}{\\sqrt2\\,h}</span><p>Replacing <i>h</i> by <i>h/2</i> doubles this noise contribution. Symmetry reduces truncation error but cannot eliminate random position uncertainty.</p>",
  "other": {
   "A": "<p>Dividing position by time still yields velocity units for every nonzero <i>h</i>.</p>",
   "C": "<p>The uncertainty behaves inversely with <i>h</i>, so it does not halve.</p>",
   "D": "<p>Central symmetry cancels certain deterministic Taylor terms, not independent measurement noise.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 15,
  "why": "<p>A constant velocity offset integrates linearly:</p><span class=\"fl-display\">\\Delta x_\\mathrm{error}=bT=(0.030\\,\\mathrm{m/s})(100\\,\\mathrm{s})=3.0\\,\\mathrm{m}</span><p>Using more numerical time steps reproduces the same systematic drift; calibration is required.</p>",
  "other": {
   "A": "<p>It is too small by a factor of ten.</p>",
   "B": "<p>It is too large by a factor of ten.</p>",
   "C": "<p>This would divide by time rather than integrate the bias.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 15,
  "why": "<p>Differentiate <i>x'=x-Ut</i>: <i>v<sub>x</sub>'=v<sub>x</sub>−U</i>. Differentiate again with constant <i>U</i>: <i>a<sub>x</sub>'=a<sub>x</sub></i>. Classical inertial frames agree on acceleration under this transformation.</p>",
  "other": {
   "A": "<p>Velocities differ by <i>U</i>, so they are not generally equal.</p>",
   "C": "<p>Subtracting velocity from acceleration is dimensionally invalid.</p>",
   "D": "<p>Positions differ by <i>Ut</i> except at times or locations where that shift happens to vanish. Coordinate dependence is expected, not an error.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 15,
  "why": "<p>Over a small time interval the velocity changes by approximately <span class=\"fl-inline\">a(t)\\,\\Delta t</span>. Summing these signed contributions and taking the limit gives</p><span class=\"fl-display\">v(t_1)-v(t_0)=\\int_{t_0}^{t_1}a(t)\\,dt</span><p>Negative area reduces the signed velocity. Equal positive and negative areas restore the initial velocity even if the position has changed.</p>",
  "other": {
   "A": "<p>Final position requires an initial position and integration of velocity; acceleration generally must be integrated twice with two initial conditions.</p>",
   "B": "<p>Distance requires integrating speed, not acceleration.</p>",
   "C": "<p>Displacement is area under velocity, one integration level lower.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 16,
  "why": "<p>Two position functions that differ by <span class=\"fl-inline\">A+Bt</span> have exactly the same acceleration because both extra terms vanish on taking the second derivative.</p><span class=\"fl-display\">x_2(t)=x_1(t)+A+Bt</span><span class=\"fl-display\">v_2(t)=v_1(t)+B.</span><p>At <span class=\"fl-inline\">t=0</span>, the starting position fixes the offset <span class=\"fl-inline\">A</span> and the starting velocity fixes <span class=\"fl-inline\">B</span>. Both are needed to choose one trajectory.</p>",
  "other": {
   "A": "<p>Their graphs are linked by second derivative, not identical shape in general.</p>",
   "B": "<p>Acceleration can be integrated analytically or numerically.</p>",
   "D": "<p>Acceleration is a vector in multiple dimensions and signed in one dimension, so it does have direction information.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 16,
  "why": "<p>For each coordinate the local slope gives velocity, and the slope of velocity gives acceleration. The reverse calculation adds up changes and fixes the starting values.</p><span class=\"fl-display\">v_x(t)=v_x(0)+\\int_0^t a_x(u)\\,du</span><span class=\"fl-display\">x(t)=x(0)+\\int_0^t v_x(u)\\,du.</span><p>Repeat for the other coordinates using the same time to recover the trajectory.</p>",
  "other": {
   "B": "<p>The statement reverses local and accumulated roles: derivatives give instantaneous rates, while integrals accumulate across intervals.</p>",
   "C": "<p>The quantities occupy different derivative levels and their graphs have different units and meanings.</p>",
   "D": "<p>Cartesian components let the same one-dimensional calculus operate on each coordinate, after which vector magnitude and direction are assembled.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> For each interval, <i>v̄=Δ x/Δ t</i>:</p><span class=\"fl-display\">\\bar v_{0\\to2}=\\frac{6-0}2\\,\\mathrm{m/s}=3.0\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\bar v_{2\\to4}=\\frac{20-6}2\\,\\mathrm{m/s}=7.0\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\bar v_{4\\to6}=\\frac{22-20}2\\,\\mathrm{m/s}=1.0\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\bar v_{6\\to8}=\\frac{14-22}2\\,\\mathrm{m/s}=-4.0\\,\\mathrm{m/s}</span><p><b>(b)</b> Endpoint displacement is</p><span class=\"fl-display\">\\Delta x=x(8)-x(0)=(14-0)\\,\\mathrm{m}=14\\,\\mathrm{m}</span><p>The minimum path consistent with the samples is the sum of absolute endpoint changes:</p><span class=\"fl-display\">s_\\mathrm{min}=(|6|+|14|+|2|+|-8|)\\,\\mathrm{m}=30\\,\\mathrm{m}</span><p>Actual distance could be larger if unobserved reversals occurred.</p><p><b>(c)</b> The plotted samples rise steeply to <i>t=4</i>, rise only slightly to <i>t=6</i>, and then fall by <i>t=8</i>. Net motion is positive on the first three sampled intervals and negative on the last. If the trajectory is differentiable, positive and negative average slopes imply some transition through zero velocity between the positive-moving and negative-moving behavior. The precise reversal time, number of reversals, and curve shape are not supplied by the table.</p><p><b>(d)</b> Join successive positions by straight lines to obtain <span class=\"fl-inline\">x_1(t)</span>. On the interval from two to four seconds its slope is <span class=\"fl-inline\">(20-6)/2=7\\,\\mathrm{m/s}</span>. Add a sinusoidal displacement of amplitude <span class=\"fl-inline\">2\\,\\mathrm m</span> to form another continuous motion.</p><span class=\"fl-display\">x_2(t)=x_1(t)+(2\\,\\mathrm m)\\sin(\\pi t/\\mathrm s).</span><p>The added term vanishes at every sample. At <span class=\"fl-inline\">t=3\\,\\mathrm s</span> both positions are <span class=\"fl-inline\">13\\,\\mathrm m</span>, but the velocity of the second motion is</p><span class=\"fl-display\">v_2(3\\,\\mathrm s)=(7+2\\pi\\cos3\\pi)\\,\\mathrm{m/s}\\simeq0.72\\,\\mathrm{m/s}.</span><p>Even agreement on position at that extra instant does not fix the instantaneous velocity. The straight joins are an idealization. The corners occur at sample times, away from the instant where we compared slopes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-08-01.svg\" width=\"720\" height=\"705\" alt=\"Two continuous position curves pass through the same five observations. A zoom around three seconds shows the straight line has slope seven meters per second and the second curve has slope about 0.72.\"></button><figcaption>The white dots in the upper panel are the only measurements. Both models pass through them and agree at <span class=\"fl-inline\">t=3\\,\\mathrm s</span>, yet the lower panel shows different slopes at that instant.</figcaption></figure>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Four correct interval velocities (2); signs and units (1)</td></tr><tr><th>(b)</th><td>3</td><td><i>14 m</i> displacement (1); <i>30 m</i> minimum distance (1); notes possible extra travel (1)</td></tr><tr><th>(c)</th><td>3</td><td>Correct graph trend (1); distinguishes average from instantaneous direction (1); states interpolation limitation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Two valid continuous motions (1); different <i>v(3)</i> (1); clear sampling conclusion (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Smooth polynomial or spline curves with an added zero-at-samples function are acceptable. <b>Common errors:</b> Calling <i>30 m</i> displacement; claiming the car was stationary between close samples; assuming linear interpolation is observed fact.</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> Evaluate the position at the end of the time step before subtracting the starting position. The squared time contributes both a term linear in <span class=\"fl-inline\">\\Delta t</span> and one quadratic in <span class=\"fl-inline\">\\Delta t</span>.</p><span class=\"fl-display\">x(t+\\Delta t)=5(t+\\Delta t)^2-2(t+\\Delta t)+1</span><p>Subtracting <i>x(t)</i> gives</p><span class=\"fl-display\">\\Delta x=10t\\Delta t+5(\\Delta t)^2-2\\Delta t</span><p>For <i>Δ t≠0</i>,</p><span class=\"fl-display\">\\frac{\\Delta x}{\\Delta t}=10t-2+5\\Delta t</span><p><b>(b)</b> Taking the limit,</p><span class=\"fl-display\">v_x(t)=\\lim_{\\Delta t\\to0}(10t-2+5\\Delta t)=(10t-2)\\,\\mathrm{m/s}</span><p><b>(c)</b> At <i>t=3.0 s</i>, exact velocity is</p><span class=\"fl-display\">v_x=[10(3)-2]\\,\\mathrm{m/s}=28.0\\,\\mathrm{m/s}</span><p>The forward quotient is <i>28+5Δ t</i>. Thus for <i>0.10 s</i>, it is <i>28.5 m s<sup>−1</sup></i>; for <i>0.010 s</i>, it is <i>28.05 m s<sup>−1</sup></i>. Both approach <i>28.0</i>, with the smaller interval ten times less high in this exact model.</p><p><b>(d)</b> At <i>Δ t=0</i>, the original numerator and denominator are both zero, producing the indeterminate form <i>0/0</i>. The derivative asks about values for nonzero increments arbitrarily near zero. Algebra simplifies the quotient on that punctured neighborhood; the simplified expression has the limit <i>10t-2</i>. A limit is not division by zero.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct expansion (1); subtraction (1); simplified quotient (1)</td></tr><tr><th>(b)</th><td>3</td><td>Limit statement (1); <i>10t-2</i> (1); units/interpretation (1)</td></tr><tr><th>(c)</th><td>3</td><td>Exact <i>28.0</i> (1); both estimates (1); convergence comparison (1)</td></tr><tr><th>(d)</th><td>3</td><td>Identifies <i>0/0</i> (1); nonzero-neighborhood reasoning (1); distinguishes limit from substitution (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> The power rule may check part (b), but the requested limit work must appear. <b>Common errors:</b> Canceling <i>Δ</i> symbols; setting <i>Δ t=0</i> before division; dropping the <i>-2</i> derivative.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> Choose A's start as <i>x=0</i>:</p><span class=\"fl-display\">x_A=12t,\\quad  x_T=90+3t</span><p>At the catch,</p><span class=\"fl-display\">12t=90+3t,\\quad  9t=90</span><p>so</p><span class=\"fl-display\">t=10.0\\,\\mathrm{s},\\quad  x=120\\,\\mathrm{m}</span><p><b>(b)</b> A first runs <i>90.0 m</i> to T's starting point. During that time T travels <i>90(3/12)=22.5 m</i>. Subsequent A stages are</p><span class=\"fl-display\">90.0\\,\\mathrm{m},\\quad 22.5\\,\\mathrm{m},\\quad 5.625\\,\\mathrm{m},\\quad 1.40625\\,\\mathrm{m}</span><p>The common ratio is <i>r=3/12=0.25</i>.</p><p><b>(c)</b> The total A distance is</p><span class=\"fl-display\">S=\\frac{90.0}{1-0.25}\\,\\mathrm{m}=120\\,\\mathrm{m}</span><p>Dividing by A's speed gives</p><span class=\"fl-display\">t=S/(12\\,\\mathrm{m/s})=10.0\\,\\mathrm{s}</span><p>matching the direct solution.</p><p><b>(d)</b> \"Infinite number of terms\" describes how finely the finite interval is partitioned; it does not determine the sum. Here stage lengths and durations shrink by <i>0.25</i>. A geometric series with <i>|r|&lt;1</i> converges. The partial sums approach finite limits, so all conceptual stages fit before the catch event.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct position equations (1); <i>10.0 s</i> (1); <i>120 m</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>First four distances (2); identifies <i>r=0.25</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Geometric sum setup (1); <i>120 m</i> (1); time agreement (1)</td></tr><tr><th>(d)</th><td>3</td><td>Separates infinite count from sum (1); convergence condition (1); applies to time (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Summing stage times directly is equivalent. <b>Common errors:</b> Using speed ratio <i>4</i> instead of <i>1/4</i>; adding only finitely many stages; saying motion requires a smallest time interval.</p>"
 },
 "FRQ-04": {
  "page": 26,
  "why": "<p><b>(a)</b> Since <i>x(0)=0</i> and <i>x(4)=64-96+36=4 m</i>,</p><span class=\"fl-display\">\\bar v=\\frac{4-0}4\\,\\mathrm{m/s}=1.0\\,\\mathrm{m/s}</span><p><b>(b)</b> Differentiate the position polynomial term by term. A rest time is a zero of the velocity, so factor the resulting quadratic and check each root against the time interval.</p><span class=\"fl-display\">v_x=3t^2-12t+9=3(t-1)(t-3)</span><p>The particle is at rest at <i>t=1.0 s</i> and <i>t=3.0 s</i>.</p><p><b>(c)</b> The velocity sign is positive on <i>0&lt;t&lt;1</i>, negative on <i>1&lt;t&lt;3</i>, and positive on <i>3&lt;t&lt;4</i>. Positions at turning times are</p><span class=\"fl-display\">x(0)=0,\\quad  x(1)=4\\,\\mathrm{m},\\quad  x(3)=0,\\quad  x(4)=4\\,\\mathrm{m}</span><p>Distance is</p><span class=\"fl-display\">(|4-0|+|0-4|+|4-0|)\\,\\mathrm{m}=12\\,\\mathrm{m}</span><p><b>(d)</b> Average speed is <i>12/4=3.0 m s<sup>−1</sup></i>, while magnitude of average velocity is <i>1.0 m s<sup>−1</sup></i>. The latter uses net displacement and cancels the middle return; the former counts all travel.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Endpoint positions (1); quotient (1); <span class=\"fl-inline\">1.0\\,\\mathrm{m/s}</span> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct derivative (1); factorization (1); both rest times (1)</td></tr><tr><th>(c)</th><td>3</td><td>Direction intervals (1); turning positions (1); <i>12 m</i> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Average speed <i>3.0</i> (1); magnitude average velocity <i>1.0</i> (1); cancellation explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> An integral of <i>|v|</i> split at <i>t=1,3</i> earns full credit. <b>Common errors:</b> Using <i>x(4)</i> as distance; ignoring direction reversals; claiming average velocity equals midpoint velocity.</p>"
 },
 "FRQ-05": {
  "page": 27,
  "why": "<p><b>(a)</b> For <i>h=0.10 s</i>,</p><span class=\"fl-display\">v_c=\\frac{x(2.1)-x(1.9)}{0.20\\,\\mathrm{s}}=\\frac{8.82-7.22}{0.20}\\,\\mathrm{m/s}=8.00\\,\\mathrm{m/s}</span><p><b>(b)</b> For <i>h=0.20 s</i>,</p><span class=\"fl-display\">v_c=\\frac{x(2.2)-x(1.8)}{0.40\\,\\mathrm{s}}=\\frac{9.69-6.49}{0.40}\\,\\mathrm{m/s}=8.00\\,\\mathrm{m/s}</span><p>Agreement suggests local near-linearity or well-behaved symmetric data, but it is not proof of zero model error.</p><p><b>(c)</b> With <i>u<sub>x</sub>=0.02 m</i>,</p><span class=\"fl-display\">u_v(0.10)=\\frac{\\sqrt2(0.02)}{0.20}\\,\\mathrm{m/s}\\approx0.141\\,\\mathrm{m/s}</span><span class=\"fl-display\">u_v(0.20)=\\frac{\\sqrt2(0.02)}{0.40}\\,\\mathrm{m/s}\\approx0.0707\\,\\mathrm{m/s}</span><p><b>(d)</b> Larger <i>h</i> reduces position-noise amplification but averages over more curvature; smaller <i>h</i> follows local change better but divides noise by a small interval. A defensible strategy is to fit a low-order local polynomial over several points, vary the fitting window, propagate measurement uncertainty, and report stability across reasonable choices.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Central formula (1); subtraction/division (1); <i>8.00</i> with units (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct wider formula (1); <i>8.00</i> (1); comparison (1)</td></tr><tr><th>(c)</th><td>3</td><td><i>0.141</i> (1); <i>0.0707</i> (1); units/relative interpretation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Truncation explanation (1); noise explanation (1); defensible strategy (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Savitzky-Golay fitting or a physics-based trajectory fit is acceptable when validation is stated. <b>Common errors:</b> Dividing by <i>h</i> rather than <i>2h</i>; assuming agreement proves exact velocity; claiming smaller <i>h</i> always lowers every uncertainty.</p>"
 },
 "FRQ-06": {
  "page": 28,
  "why": "<p><b>(a)</b> The first derivative removes the position offset <span class=\"fl-inline\">D</span>. The second also removes the constant velocity contribution <span class=\"fl-inline\">C</span>. Each time derivative introduces one inverse second in the units.</p><span class=\"fl-display\">v_x=3At^2+2Bt+C,\\quad  a_x=6At+2B</span><p>With units retained,</p><span class=\"fl-display\">v_x=(1.20\\,\\mathrm{m/s^3})t^2-(2.40\\,\\mathrm{m/s^2})t+3.00\\,\\mathrm{m/s}</span><span class=\"fl-display\">a_x=(2.40\\,\\mathrm{m/s^3})t-2.40\\,\\mathrm{m/s^2}</span><p><b>(b)</b> At <i>t=2.00 s</i>,</p><span class=\"fl-display\">x=[0.40(8)-1.20(4)+3.00(2)+2.00]\\,\\mathrm{m}=6.40\\,\\mathrm{m}</span><span class=\"fl-display\">v_x=[1.20(4)-2.40(2)+3.00]\\,\\mathrm{m/s}=3.00\\,\\mathrm{m/s}</span><span class=\"fl-display\">a_x=[2.40(2)-2.40]\\,\\mathrm{m/s^2}=2.40\\,\\mathrm{m/s^2}</span><p><b>(c)</b> Set acceleration zero:</p><span class=\"fl-display\">2.40t-2.40=0\\implies t=1.00\\,\\mathrm{s}</span><p>Acceleration changes from negative to positive, so velocity has a local minimum there. This does not say velocity itself is zero.</p><p><b>(d)</b> <i>D</i> is a fixed position translation; differentiation removes it immediately. <i>C t</i> differentiates to constant velocity <i>C</i>, then differentiating again removes it. These constants encode initial position and part of initial velocity rather than the acceleration history.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct <i>v</i> (1); correct <i>a</i> (1); units retained (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct <i>x=6.40</i> (1); <i>v=3.00</i> (1); <i>a=2.40</i> with units (1)</td></tr><tr><th>(c)</th><td>3</td><td><i>t=1.00</i> (1); sign change (1); velocity-minimum interpretation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Effect of <i>D</i> (1); effect of <i>C</i> on velocity (1); initial-condition interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A graph of <i>v(t)</i> may support the minimum classification. <b>Common errors:</b> The derivative of <span class=\"fl-inline\">Bt^2</span> is <span class=\"fl-inline\">2Bt</span>. Zero acceleration at an instant does not require zero velocity. Keep the units of each coefficient when substituting numerical values.</p>"
 },
 "FRQ-07": {
  "page": 29,
  "why": "<p><b>(a)</b> Each derivative brings down a factor of <span class=\"fl-inline\">\\pi/2</span> from the phase. The cosine first becomes a negative sine, then the negative sine becomes a negative cosine.</p><span class=\"fl-display\">v_x(t)=-2\\pi\\sin\\left(\\frac{\\pi t}2\\right)\\,\\mathrm{m/s}</span><span class=\"fl-display\">a_x(t)=-\\pi^2\\cos\\left(\\frac{\\pi t}2\\right)\\,\\mathrm{m/s^2}</span><p><b>(b)</b> Each second advances the phase by <span class=\"fl-inline\">\\pi/2</span>. At every entry check that <span class=\"fl-inline\">a_x=-(\\pi/2)^2x</span> in SI units.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><span class=\"fl-inline\">t</span> (s)</th><th scope=\"col\"><span class=\"fl-inline\">x</span> (m)</th><th scope=\"col\"><span class=\"fl-inline\">v_x</span> (m/s)</th><th scope=\"col\"><span class=\"fl-inline\">a_x</span> (m/s²)</th></tr><tr><th scope=\"row\">0</th><td>4</td><td>0</td><td><span class=\"fl-inline\">-\\pi^2</span></td></tr><tr><th scope=\"row\">1</th><td>0</td><td><span class=\"fl-inline\">-2\\pi</span></td><td>0</td></tr><tr><th scope=\"row\">2</th><td><span class=\"fl-inline\">-4</span></td><td>0</td><td><span class=\"fl-inline\">+\\pi^2</span></td></tr><tr><th scope=\"row\">3</th><td>0</td><td><span class=\"fl-inline\">+2\\pi</span></td><td>0</td></tr><tr><th scope=\"row\">4</th><td>4</td><td>0</td><td><span class=\"fl-inline\">-\\pi^2</span></td></tr></table></div><p>Position is in metres, velocity in <i>m s<sup>−1</sup></i>, and acceleration in <i>m s<sup>−2</sup></i>.</p><p><b>(c)</b> Position maxima at <i>t=0,4</i> and the minimum at <i>t=2</i> have horizontal tangents, so velocity is zero. The steepest descending crossing at <i>t=1</i> gives most negative velocity; the steepest rising crossing at <i>t=3</i> gives most positive velocity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-08-07.svg\" width=\"720\" height=\"606\" alt=\"Position begins at four meters, crosses zero at one second and reaches minus four meters at two seconds, then returns. The velocity is most negative at one second and most positive at three seconds.\"></button><figcaption>Vertical guides mark the same times on both plots. At each turning point the velocity is zero. At each crossing of <span class=\"fl-inline\">x=0</span> the speed is greatest. The two halves have equal and opposite signed areas under the velocity curve.</figcaption></figure><p><b>(d)</b> The endpoint positions agree, so <span class=\"fl-inline\">x(4)-x(0)=0</span>. The first half of the motion runs from <span class=\"fl-inline\">+4</span> to <span class=\"fl-inline\">-4</span> meters. The second covers the same distance on the way back. The signed areas cancel in displacement, while distance counts the magnitude of each.</p><span class=\"fl-display\">\\int_0^4 |v_x(t)|\\,dt=|-8|\\,\\mathrm m+|8|\\,\\mathrm m=16\\,\\mathrm m.</span>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Velocity including chain factor (1); acceleration (1); units/signs (1)</td></tr><tr><th>(b)</th><td>3</td><td>Position row values (1); velocity values (1); acceleration values (1)</td></tr><tr><th>(c)</th><td>3</td><td>Extrema/zero velocity (1); descending relation (1); rising relation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Zero displacement (1); <i>16 m</i> distance (1); explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A clearly labeled sketch can replace the table if all values are identifiable. <b>Common errors:</b> Missing <i>π/2</i> chain factors; treating amplitude as distance traveled; reporting displacement <i>8 m</i>.</p>"
 },
 "FRQ-08": {
  "page": 31,
  "why": "<p><b>(a)</b> Left endpoints <i>t=0,1,2,3</i> have velocities <i>0,32,64,96 ft s<sup>−1</sup></i>:</p><span class=\"fl-display\">S_L=(0+32+64+96)(1)\\,\\mathrm{ft}=192\\,\\mathrm{ft}</span><p><b>(b)</b> Right endpoints <i>t=1,2,3,4</i> give</p><span class=\"fl-display\">S_R=(32+64+96+128)(1)\\,\\mathrm{ft}=320\\,\\mathrm{ft}</span><p>Because velocity increases monotonically, each left rectangle lies below the line and each right rectangle lies above, so the exact area is bracketed.</p><p><b>(c)</b> The continuous area under the velocity graph is the displacement. Compare it with the average of the rectangle estimates from the two endpoints.</p><span class=\"fl-display\">s=\\int_0^4 32t\\,dt=\\left.16t^2\\right|_0^4=256\\,\\mathrm{ft}</span><p>The trapezoidal average is</p><span class=\"fl-display\">\\frac{S_L+S_R}2=\\frac{192+320}2\\,\\mathrm{ft}=256\\,\\mathrm{ft}</span><p>It is exact because velocity is linear.</p><p><b>(d)</b> Partition the interval into widths <i>Δ t</i>, choose a velocity sample in each, and sum <i>v(t<sub>i</sub>)Δ t</i>. As the maximum width approaches zero, approximation error from within-interval change vanishes under standard integrability conditions. The limiting signed sum defines <i>∫ v dt</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct left velocities (1); sum setup (1); <i>192 ft</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct right sum (2); monotonic bracketing reason (1)</td></tr><tr><th>(c)</th><td>3</td><td>Integral <i>256</i> (1); trapezoid <i>256</i> (1); linear-exact explanation (1)</td></tr><tr><th>(d)</th><td>3</td><td>Partition/samples (1); refinement limit (1); accumulation meaning (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A geometric triangle area <span class=\"fl-inline\">\\tfrac12(4)(128)</span> verifies the exact integral. <b>Common errors:</b> Adding velocities without multiplying by time width; averaging left and right velocities rather than areas inconsistently; calling the result speed.</p>"
 },
 "FRQ-09": {
  "page": 32,
  "why": "<p><b>(a)</b> For <i>t&gt;2</i>,</p><span class=\"fl-display\">v=6-4(t-2)=14-4t</span><p>Set <i>v=0</i>:</p><span class=\"fl-display\">14-4t=0\\implies t=3.50\\,\\mathrm{s}</span><p><b>(b)</b> From <i>0</i> to <i>2</i>, area is a triangle:</p><span class=\"fl-display\">A_1=\\frac12 (2)(6)\\,\\mathrm{m}=6.0\\,\\mathrm{m}</span><p>From <i>2</i> to <i>3.5</i>, positive area is <span class=\"fl-inline\">\\tfrac12(1.5)(6)=4.5\\,\\mathrm m</span>. From <i>3.5</i> to <i>5</i>, negative area is <i>-4.5 m</i>. Thus</p><span class=\"fl-display\">\\Delta x=(6+4.5-4.5)\\,\\mathrm{m}=6.0\\,\\mathrm{m}</span><p><b>(c)</b> Distance adds absolute areas:</p><span class=\"fl-display\">s=(6+4.5+4.5)\\,\\mathrm{m}=15.0\\,\\mathrm{m}</span><p><b>(d)</b> Add the signed area to the starting coordinate. The portion of the graph below the time axis must reduce that area.</p><span class=\"fl-display\">x(5)=x(0)+\\Delta x=(-4.0+6.0)\\,\\mathrm{m}=2.0\\,\\mathrm{m}</span><p>The velocity history fixes only the <i>6.0 m</i> change; <i>x(0)</i> selects the absolute coordinate.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Simplified branch (1); equation (1); <i>3.50 s</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>First area (1); later signed areas (1); <i>6.0 m</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Absolute-area method (2); <i>15.0 m</i> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Adds initial position (1); <i>2.0 m</i> (1); constant explanation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Direct piecewise integration is equivalent. <b>Common errors:</b> Using <i>14-4t=0</i> as <i>t=2.5</i>; subtracting negative area when finding distance; setting final position equal to displacement.</p>"
 },
 "FRQ-10": {
  "page": 33,
  "why": "<p><b>(a)</b> With <i>h=1.0 s</i>,</p><span class=\"fl-display\">\\Delta x_T=h\\big[\\frac{1.0+1.4}2+1.8+2.7+3.1+2.6\\big]</span><p>The bracket is <i>1.2+10.2=11.4</i>, so</p><span class=\"fl-display\">\\Delta x_T=11.4\\,\\mathrm{m}</span><p><b>(b)</b> The left sum uses <i>1.0,1.8,2.7,3.1,2.6</i>:</p><span class=\"fl-display\">\\Delta x_L=11.2\\,\\mathrm{m}</span><p>It is <i>0.2 m</i> below the trapezoidal estimate. Because velocity first rises and later falls, neither method has a one-direction global error guarantee without more information.</p><p><b>(c)</b> A constant bias integrates over the five-second duration:</p><span class=\"fl-display\">\\Delta x_\\mathrm{bias}=(0.05)(5.0)\\,\\mathrm{m}=0.25\\,\\mathrm{m}</span><p><b>(d)</b> One-second sampling can miss rapid oscillation, a brief stop/reversal, impact, or sharp acceleration pulse. A validation could use higher-frame-rate position tracking, a Doppler sensor, or landmarks. Comparing integrated velocity with independently measured endpoint displacement tests drift and missed behavior.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Trapezoid formula (1); arithmetic (1); <i>11.4 m</i> (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct left samples (1); <i>11.2 m</i> (1); comparison (1)</td></tr><tr><th>(c)</th><td>3</td><td>Bias-times-duration model (2); <i>0.25 m</i> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Two missed motions (2); valid independent check (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Simpson-like interpolation is acceptable as an additional estimate but does not replace the requested sums. <b>Common errors:</b> Using six one-second intervals instead of five; averaging all six velocities without endpoint weighting; assuming finer computation removes sensor bias.</p>"
 },
 "FRQ-11": {
  "page": 34,
  "why": "<p><b>(a)</b> Differentiate once to get the velocity and again to get the acceleration. Factoring the velocity will also locate the turning points.</p><span class=\"fl-display\">v_x=6t^2-18t+12=6(t-1)(t-2)\\,\\mathrm{m/s}</span><span class=\"fl-display\">a_x=(12t-18)\\,\\mathrm{m/s^2}</span><p><b>(b)</b> Velocity is zero at <i>t=1.0 s</i> and <i>t=2.0 s</i>. Acceleration is zero when</p><span class=\"fl-display\">12t-18=0\\implies t=1.50\\,\\mathrm{s}</span><p><b>(c)</b> At <i>t=1</i>, acceleration is <i>-6 m s<sup>−2</sup></i> and velocity changes from positive to negative, so position has a local maximum. At <i>t=2</i>, acceleration is <i>+6 m s<sup>−2</sup></i> and velocity changes from negative to positive, so position has a local minimum.</p><p><b>(d)</b> <i>a=0</i> at one instant means the slope of the velocity graph is zero there. Since <i>a(t)=12t-18</i> changes continuously and is nonzero nearby, velocity has a local extremum rather than remaining constant on an interval. Constant velocity over a finite interval requires <i>a=0</i> throughout that interval.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct velocity (2); correct acceleration (1)</td></tr><tr><th>(b)</th><td>3</td><td>Both velocity-zero times (2); acceleration-zero time (1)</td></tr><tr><th>(c)</th><td>3</td><td>Maximum at <i>1</i> with reason (1.5); minimum at <i>2</i> with reason (1.5)</td></tr><tr><th>(d)</th><td>3</td><td>Instant versus interval distinction (1); velocity-extremum meaning (1); correct condition for constant velocity (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A velocity sign chart earns full credit for classification. <b>Common errors:</b> Classifying <i>t=1.5</i> as rest; assuming <i>a=0</i> always gives a position extremum; omitting one velocity root.</p>"
 },
 "FRQ-12": {
  "page": 35,
  "why": "<p><b>(a)</b> Start the clock when the brakes engage. In the law <span class=\"fl-inline\">v=v_0+at</span>, set the final velocity to zero and solve for the first stop.</p><span class=\"fl-display\">0=30.0-1.50t\\implies t=20.0\\,\\mathrm{s}</span><p><b>(b)</b> Integrate the linearly decreasing velocity only up to the stop. The negative quadratic term subtracts the distance lost to braking from the constant-speed prediction.</p><span class=\"fl-display\">\\Delta x=v_0t+\\frac12 at^2=(30.0)(20.0)+\\frac12 (-1.50)(20.0)^2=(600-300)\\,\\mathrm{m}=300\\,\\mathrm{m}</span><p><b>(c)</b> Eliminate time and keep the acceleration negative. Both the change in squared speed and the acceleration are negative, giving a positive stopping distance.</p><span class=\"fl-display\">0^2=(30.0)^2+2(-1.50)\\Delta x</span><span class=\"fl-display\">\\Delta x=\\frac{900}{3.00}\\,\\mathrm{m}=300\\,\\mathrm{m}</span><p><b>(d)</b> The brake delay adds an interval at the original speed. It has its own rectangular area under the velocity graph, before the triangular area during braking.</p><span class=\"fl-display\">\\Delta x_r=(30.0)(0.80)\\,\\mathrm{m}=24.0\\,\\mathrm{m}</span><p>Add the two distances measured from the front of the train.</p><span class=\"fl-display\">\\Delta x_\\mathrm{total}=(24.0+300)\\,\\mathrm{m}=324\\,\\mathrm{m}</span><p>This calculation assumes a level track, no wheel slip, constant speed until the brakes engage and uniform deceleration until the first stop. A gradual brake buildup or fading would change the area under the velocity curve.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Velocity equation (1); solution (1); <i>20.0 s</i> units (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct relation (1); substitution/sign (1); <i>300 m</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Time-free relation (1); algebra (1); agreement (1)</td></tr><tr><th>(d)</th><td>3</td><td><i>24.0 m</i> reaction (1); <i>324 m</i> total (1); limitations (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Average braking velocity <i>(30+0)/2=15 m s<sup>−1</sup></i> times <i>20 s</i> is valid. <b>Common errors:</b> Applying braking during reaction delay; using negative stopping distance; adding reaction time but not reaction distance.</p>"
 },
 "FRQ-13": {
  "page": 36,
  "why": "<p><b>(a)</b> The acceleration specifies the slope of the velocity graph. Integrate the two powers of <span class=\"fl-inline\">t</span> separately and retain the constant needed to set the initial velocity. Work in SI units throughout.</p><span class=\"fl-display\">v_x=3t^2-4t+C_1</span><p>Both time-dependent terms vanish at <span class=\"fl-inline\">t=0</span>. The initial velocity therefore fixes <span class=\"fl-inline\">C_1=5.0</span>.</p><span class=\"fl-display\">v_x(t)=(3t^2-4t+5.0)\\,\\mathrm{m/s}</span><p><b>(b)</b> Now integrate the velocity. Its constant term produces a displacement proportional to time, and a new integration constant fixes the position origin.</p><span class=\"fl-display\">x=t^3-2t^2+5.0t+C_2</span><p>Evaluating at zero gives <span class=\"fl-inline\">C_2=-2.0</span>. Thus</p><span class=\"fl-display\">x(t)=(t^3-2t^2+5.0t-2.0)\\,\\mathrm{m}</span><p><b>(c)</b> At <span class=\"fl-inline\">t=2.0</span> use <span class=\"fl-inline\">t^2=4</span> and <span class=\"fl-inline\">t^3=8</span> in the three expressions.</p><span class=\"fl-display\">a_x=[6(2)-4]\\,\\mathrm{m/s^2}=8.0\\,\\mathrm{m/s^2}</span><span class=\"fl-display\">v_x=[3(4)-8+5]\\,\\mathrm{m/s}=9.0\\,\\mathrm{m/s}</span><span class=\"fl-display\">x=(8-8+10-2)\\,\\mathrm{m}=8.0\\,\\mathrm{m}</span><p>As a check, the displacement is <span class=\"fl-inline\">8-(-2)=10\\,\\mathrm m</span>, which agrees with the integral of the velocity from zero to two seconds.</p><p><b>(d)</b> Keep the acceleration fixed and change the initial values by <span class=\"fl-inline\">\\delta v_0</span> and <span class=\"fl-inline\">\\delta x_0</span>. The differences obey</p><span class=\"fl-display\">\\delta v_x(t)=\\delta v_0,\\qquad</span><span class=\"fl-display\">\\delta x(t)=\\delta x_0+t\\,\\delta v_0</span><p>with time in seconds. An initial position shift translates the graph. A velocity shift also tilts it. The acceleration alone therefore determines a two-parameter family of motions.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Antiderivative (1); applies <span class=\"fl-inline\">v_0</span> (1); final velocity with units (1)</td></tr><tr><th>(b)</th><td>3</td><td>Second antiderivative (1); applies <span class=\"fl-inline\">x_0</span> (1); final position (1)</td></tr><tr><th>(c)</th><td>3</td><td>Correct <i>a=8</i> (1); <i>v=9</i> (1); <i>x=8</i> with units (1)</td></tr><tr><th>(d)</th><td>3</td><td>Effect of <span class=\"fl-inline\">v_0</span> (1); effect of <span class=\"fl-inline\">x_0</span> (1); family interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Definite integrals from zero avoid explicit constants and are fully acceptable. <b>Common errors:</b> Losing the initial velocity during the second integration; adding <i>x<sub>0</sub></i> to velocity; evaluating <i>a(2)</i> as <i>4</i>.</p>"
 },
 "FRQ-14": {
  "page": 38,
  "why": "<p><b>(a)</b> The Cartesian basis vectors are fixed. Differentiate the two coordinate functions separately and assemble their derivatives in the same basis.</p><span class=\"fl-display\">\\mathbf v=[(6t)\\hat{\\mathbf i}+(8-4t)\\hat{\\mathbf j}]\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\mathbf a=(6\\hat{\\mathbf i}-4\\hat{\\mathbf j})\\,\\mathrm{m/s^2}</span><p><b>(b)</b> Substitute <span class=\"fl-inline\">t=1</span> into each component before taking any magnitudes. The velocity and acceleration have opposite signs in the vertical direction.</p><span class=\"fl-display\">\\mathbf r=(3\\hat{\\mathbf i}+6\\hat{\\mathbf j})\\,\\mathrm{m}</span><span class=\"fl-display\">\\mathbf v=(6\\hat{\\mathbf i}+4\\hat{\\mathbf j})\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\mathbf a=(6\\hat{\\mathbf i}-4\\hat{\\mathbf j})\\,\\mathrm{m/s^2}</span><p>Orthogonality of the two Cartesian components makes the speed the square root of the sum of their squares.</p><span class=\"fl-display\">v=\\sqrt{6^2+4^2}\\,\\mathrm{m/s}=\\sqrt{52}\\,\\mathrm{m/s}\\approx7.21\\,\\mathrm{m/s}</span><p><b>(c)</b> Project the acceleration onto the direction of motion. At one second the horizontal contribution to the dot product is positive and larger than the negative vertical contribution.</p><span class=\"fl-display\">\\mathbf v\\cdot \\mathbf a=(6)(6)+(4)(-4)=20\\,\\mathrm{m^2/s^3}</span><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{20}{\\sqrt{52}}\\,\\mathrm{m/s^2}\\approx2.77\\,\\mathrm{m/s^2}</span><p><b>(d)</b> Here <span class=\"fl-inline\">|\\mathbf a|=\\sqrt{52}\\,\\mathrm{m/s^2}\\simeq7.21\\,\\mathrm{m/s^2}</span>. Only its tangential component contributes to the speed change. The remaining normal component has magnitude</p><span class=\"fl-display\">a_\\perp=\\sqrt{|\\mathbf a|^2-(dv/dt)^2}</span><span class=\"fl-display\">=\\frac{48}{\\sqrt{52}}\\,\\mathrm{m/s^2}\\simeq6.66\\,\\mathrm{m/s^2}.</span><p>It turns the velocity vector. For nonzero speed, <span class=\"fl-inline\">|dv/dt|=|\\mathbf a|</span> only if that normal component vanishes.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct velocity components (2); acceleration (1)</td></tr><tr><th>(b)</th><td>3</td><td>Position (1); vectors (1); speed <i>7.21</i> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Dot product <i>20</i> (1); division by speed (1); <i>2.77</i> with units (1)</td></tr><tr><th>(d)</th><td>3</td><td>Parallel component (1); perpendicular component (1); equality condition (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Projection using a unit tangent vector is equivalent. <b>Common errors:</b> Adding components for speed; using <i>|</i><b><i>a</i></b><i>|</i> as speed-change rate automatically; omitting the negative <i>a<sub>y</sub></i>.</p>"
 },
 "FRQ-15": {
  "page": 39,
  "why": "<p><b>(a)</b> The speed-increase rate is the tangential component:</p><span class=\"fl-display\">a_t=1.20\\,\\mathrm{m/s^2}</span><p><b>(b)</b> During a small turn, the direction changes at angular rate <span class=\"fl-inline\">v/R</span>. Multiply by the speed to obtain the acceleration perpendicular to the motion.</p><span class=\"fl-display\">a_n=\\frac{v^2}R=\\frac{(18.0)^2}{60.0}\\,\\mathrm{m/s^2}=5.40\\,\\mathrm{m/s^2}</span><p>It points inward toward the local center of curvature.</p><p><b>(c)</b> The normal and tangential components form a right triangle. Use the forward tangent as the adjacent side when measuring the angle inward.</p><span class=\"fl-display\">|\\mathbf a|=\\sqrt{a_t^2+a_n^2}=\\sqrt{1.20^2+5.40^2}\\,\\mathrm{m/s^2}\\approx5.53\\,\\mathrm{m/s^2}</span><p>Measured inward from the forward tangent,</p><span class=\"fl-display\">\\phi=\\arctan\\left(\\frac{a_n}{a_t}\\right)=\\arctan(4.50)\\approx77.5^\\circ</span><p><b>(d)</b> <i>a<sub>t</sub></i> changes speed because it is parallel to velocity. <i>a<sub>n</sub></i> changes direction because it is perpendicular. If <i>a<sub>t</sub>=0</i> while <i>a<sub>n</sub></i> remains, speed is instantaneously constant but the vehicle still accelerates inward and follows the curve.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Identifies tangential component (1); value (1); units/meaning (1)</td></tr><tr><th>(b)</th><td>3</td><td>Formula (1); <i>5.40</i> (1); inward direction (1)</td></tr><tr><th>(c)</th><td>3</td><td>Magnitude <i>5.53</i> (1.5); angle <i>77.5°</i> with convention (1.5)</td></tr><tr><th>(d)</th><td>3</td><td>Speed role (1); direction role (1); zero-<span class=\"fl-inline\">a_t</span> interpretation (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> An angle <i>12.5°</i> forward from the inward normal is equivalent if labeled. <b>Common errors:</b> Adding components linearly; using <i>v/R</i>; saying normal acceleration increases speed.</p>"
 },
 "FRQ-16": {
  "page": 40,
  "why": "<p><b>(a)</b> Differentiate each fixed Cartesian component of position:</p><span class=\"fl-display\">\\mathbf v(t)=\\frac{d\\mathbf r}{dt}=-R\\omega \\sin (\\omega t)\\hat{\\mathbf i}+R\\omega \\cos (\\omega t)\\hat{\\mathbf j}</span><p>The speed is the magnitude of this vector:</p><span class=\"fl-display\">v=R\\sqrt{\\omega^2\\sin^2(\\omega t)+\\omega^2\\cos^2(\\omega t)}=R|\\omega|</span><p>Thus the speed is independent of time. If <i>ω</i> is defined as a positive angular speed, this is simply <i>v=Rω</i>. The velocity is tangent to the circle because <b><i>r</i></b><i>·</i><b><i>v</i></b><i>=0</i>.</p><p><b>(b)</b> Differentiate each velocity component once more. The chain rule brings down a second factor of <span class=\"fl-inline\">\\omega</span>, and the second derivatives of both sine and cosine reverse their signs.</p><span class=\"fl-display\">\\mathbf a(t)=-R\\omega ^2\\cos (\\omega t)\\hat{\\mathbf i}-R\\omega ^2\\sin (\\omega t)\\hat{\\mathbf j}=-\\omega ^2\\mathbf r(t)</span><p>Since <b><i>r</i></b> points from the origin to the particle, <i>-</i><b><i>r</i></b> points from the particle toward the origin. The acceleration is therefore centripetal: it is radially inward at every instant.</p><p><b>(c)</b> The acceleration magnitude is</p><span class=\"fl-display\">|\\mathbf a|=R\\omega ^2</span><p>Because <i>v=R|ω|</i>,</p><span class=\"fl-display\">\\frac{v^2}R=\\frac{R^2\\omega^2}R=R\\omega ^2=|\\mathbf a|</span><p>This relation gives the normal acceleration required for motion of speed <i>v</i> on a circle of radius <i>R</i>.</p><p><b>(d)</b> Constant speed fixes only the length of the velocity vector. Acceleration is the time derivative of the entire velocity vector, including its direction. Here the tangent direction continuously rotates, so the difference between nearby velocity vectors is nonzero even though their lengths agree. Acceleration is perpendicular to velocity, and</p><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{\\mathbf v\\cdot \\mathbf a}v=0</span><p>but <b><i>a</i></b><i>≠</i><b><i>0</i></b>. The motion therefore directly disproves the claim: constant <b>velocity</b> implies zero acceleration, whereas constant <b>speed</b> need not.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct component derivative (1); magnitude calculation (1); conclusion <span class=\"fl-inline\">R|\\omega|</span> is constant (1)</td></tr><tr><th>(b)</th><td>3</td><td>Correct second derivative (1); writes <span class=\"fl-inline\">-\\omega^2\\mathbf r</span> or equivalent (1); explains inward direction (1)</td></tr><tr><th>(c)</th><td>3</td><td>Finds <span class=\"fl-inline\">R\\omega^2</span> (1); substitutes <span class=\"fl-inline\">v=R|\\omega|</span> (1); establishes <span class=\"fl-inline\">v^2/R</span> (1)</td></tr><tr><th>(d)</th><td>3</td><td>Distinguishes speed from velocity (1); identifies direction change (1); explains perpendicular nonzero acceleration (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A geometric proof using two velocity vectors separated by a small angle is acceptable. A solution may take <i>ω&gt;0</i> from the outset and write <i>v=Rω</i>. <b>Common errors:</b> Dropping a factor of <i>ω</i> in the second derivative; calling velocity radial; claiming <i>dv/dt=0</i> means <b><i>a</i></b><i>=0</i>; using <i>v/R</i> rather than <i>v<sup>2</sup>/R</i>.</p>"
 },
 "FRQ-17": {
  "page": 42,
  "why": "<p><b>(a)</b> Put the launch point at <i>(0,0)</i>, choose positive <i>x</i> horizontally outward, and choose positive <i>y</i> upward. The initial components are <i>v<sub>0x</sub>=15.0 m s<sup>−1</sup></i> and <i>v<sub>0y</sub>=0</i>. With <i>g=9.80 m s<sup>−2</sup></i>,</p><span class=\"fl-display\">x(t)=15.0t,\\quad  y(t)=-\\frac12 gt^2=-4.90t^2</span><span class=\"fl-display\">v_x(t)=15.0,\\quad  v_y(t)=-gt=-9.80t</span><p>The ground is at <i>y=-30.0 m</i>, not at <i>y=0</i>.</p><p><b>(b)</b> Use the vertical drop to determine the flight time. The initial vertical speed is zero, so the displacement at impact is <span class=\"fl-inline\">-\\tfrac12gt_f^2=-30.0\\,\\mathrm m</span>.</p><span class=\"fl-display\">-30.0=-4.90t_f^2,\\quad  t_f=\\sqrt{\\frac{2(30.0)}{9.80}}\\,\\mathrm{s}\\approx2.47\\,\\mathrm{s}</span><p>Only the positive root is a physical time after release. The range is</p><span class=\"fl-display\">X=x(t_f)\\approx(15.0)(2.474)\\,\\mathrm{m}\\approx37.1\\,\\mathrm{m}</span><p><b>(c)</b> The impact components are</p><span class=\"fl-display\">v_x=15.0\\,\\mathrm{m/s},\\quad  v_y\\approx-(9.80)(2.474)\\,\\mathrm{m/s}\\approx-24.2\\,\\mathrm{m/s}</span><p>Hence</p><span class=\"fl-display\">v\\approx\\sqrt{15.0^2+(-24.2)^2}\\,\\mathrm{m/s}\\approx28.5\\,\\mathrm{m/s}</span><p>If <i>φ</i> is measured below the positive horizontal,</p><span class=\"fl-display\">\\phi=\\arctan\\left(\\frac{|v_y|}{v_x}\\right)\\approx\\arctan\\left(\\frac{24.2}{15.0}\\right)\\approx58.3^\\circ</span><p>Thus the velocity is about <i>58.3°</i> below horizontal.</p><p><b>(d)</b> From <i>x=15.0t</i>, <i>t=x/15.0</i>. Substitution into <i>y=-gt<sup>2</sup>/2</i> gives</p><span class=\"fl-display\">y=-\\frac g{2(15.0)^2}x^2\\approx-0.0218x^2</span><p>with <i>x</i> and <i>y</i> in metres. This is a downward-opening parabola because horizontal motion is uniform while vertical acceleration is constant. Air drag, a horizontal wind, aerodynamic lift from spin, substantial height-dependent gravity, or a noninertial observation frame would spoil the exact ideal parabola. Any two well-explained effects earn credit.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct positions (1); correct velocity components (1); consistent signs/origin (1)</td></tr><tr><th>(b)</th><td>3</td><td>Ground condition and time <i>2.47 s</i> (1.5); range <i>37.1 m</i> (1.5)</td></tr><tr><th>(c)</th><td>3</td><td>Components (1); speed <span class=\"fl-inline\">28.5\\,\\mathrm{m/s}</span> (1); direction <i>58.3°</i> below horizontal (1)</td></tr><tr><th>(d)</th><td>3</td><td>Eliminates time correctly (1); parabolic equation (1); two justified nonideal effects (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> Taking downward as positive is acceptable if every equation and reported direction is consistent. Values based on <i>g=9.81 m s<sup>−2</sup></i> may differ slightly. <b>Common errors:</b> Setting <i>y=+30 m</i> with upward positive; using the total impact speed to find range; adding <i>g</i> to the horizontal equation; reporting <i>tan<sup>−1</sup>(15/24.2)</i> as an angle below horizontal; forgetting that the launch point, not the ground, is the chosen origin.</p>"
 },
 "FRQ-18": {
  "page": 43,
  "why": "<p><b>(a)</b> Resolve the initial vector with the angle measured above horizontal:</p><span class=\"fl-display\">v_{0x}=v_0\\cos\\theta=(24.0)\\cos40.0^\\circ\\,\\mathrm{m/s}\\approx18.4\\,\\mathrm{m/s}</span><span class=\"fl-display\">v_{0y}=v_0\\sin\\theta=(24.0)\\sin40.0^\\circ\\,\\mathrm{m/s}\\approx15.4\\,\\mathrm{m/s}</span><p><b>(b)</b> For vertical motion,</p><span class=\"fl-display\">y(t)=v_{0y}t-\\frac12 gt^2</span><p>The nonzero root of <i>y=0</i> is</p><span class=\"fl-display\">T=\\frac{2v_{0y}}g\\approx\\frac{2(15.427)}{9.80}\\,\\mathrm{s}\\approx3.15\\,\\mathrm{s}</span><p>At maximum height <i>v<sub>y</sub>=0</i>, so</p><span class=\"fl-display\">H=\\frac{v_{0y}^2}{2g}\\approx\\frac{(15.427)^2}{19.6}\\,\\mathrm{m}\\approx12.1\\,\\mathrm{m}</span><p><b>(c)</b> Method 1 uses constant horizontal velocity:</p><span class=\"fl-display\">X=v_{0x}T\\approx(18.385)(3.148)\\,\\mathrm{m}\\approx57.9\\,\\mathrm{m}</span><p>Method 2 substitutes the components into the same-height range identity:</p><span class=\"fl-display\">X=\\frac{v_0^2\\sin(2\\theta)}g=\\frac{(24.0)^2\\sin80.0^\\circ}{9.80}\\,\\mathrm{m}\\approx57.9\\,\\mathrm{m}</span><p>Agreement is expected because both methods follow from the same no-drag, constant-<i>g</i>, level-ground model.</p><p><b>(d)</b> A headwind makes the projectile's air-relative velocity larger in the forward direction and produces a backward drag force. Thus <i>v<sub>x</sub></i> is no longer constant and the range is generally smaller. Drag depends on the full air-relative velocity vector, so the horizontal and vertical equations are no longer independent constant-acceleration equations: the horizontal drag changes as both velocity components evolve, and the vertical drag changes sign between ascent and descent. The descending path is not the time reverse of the ascending path; impact speed and launch speed at the same height are not equal, the peak need not occur at half the total flight time, and the flight time itself can shift. A wind also selects a preferred direction, destroying the left-right symmetry of the vacuum model.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct cosine component (1); sine component (1); values/units (1)</td></tr><tr><th>(b)</th><td>3</td><td>Flight-time relation and <i>3.15 s</i> (1.5); height relation and <i>12.1 m</i> (1.5)</td></tr><tr><th>(c)</th><td>3</td><td>Component-time method (1); range-formula method (1); common value <i>57.9 m</i> and consistency (1)</td></tr><tr><th>(d)</th><td>3</td><td>Reduced/nonconstant horizontal motion (1); broken ascent-descent symmetry (1); explains coupled drag-dependent components or changed flight time (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A numerical drag model or a force-diagram argument may replace the qualitative discussion. Using more retained digits throughout is acceptable. <b>Common errors:</b> Interchanging sine and cosine; using <i>v<sub>0</sub></i> rather than <i>v<sub>0x</sub></i> for range; using the range identity when landing height differs; claiming a headwind changes gravitational acceleration; assuming the two component equations remain uncoupled once drag depends on total velocity.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Mark one small, high-contrast point fixed to the cart, preferably near its center, and track that same material point in every frame. Define the <i>x</i>-axis along the rail, choose an origin at a visible fiducial mark, and define positive direction before collecting data. Let <i>t=0</i> be the first analyzed frame or a reproducible release event. Place the metre scale in the plane of motion, parallel to the rail, so its image supplies a length calibration without parallax. Mount the phone steadily with its optical axis as nearly perpendicular to that plane as possible. Record the frame rate, use adequate lighting and a short exposure, collect many equally spaced frames, and repeat several trials.</p><p><b>(b)</b> Convert tracked pixel coordinates to metres and frame numbers to seconds. Plot <i>x(t)</i> first and inspect residuals and outliers. Estimate velocity by fitting a local low-order polynomial or a physically justified smooth model to a time window and differentiating the fitted function analytically. Estimate acceleration from the second derivative of that fit, or fit velocity estimates over a broader window. Change the window width or model order and require the result to be stable within uncertainty. This procedure avoids applying two raw finite differences, which would strongly amplify pixel noise. If a constant-acceleration model is justified, a fit of <span class=\"fl-inline\">x=x_0+v_0t+at^2/2</span> estimates all three parameters together.</p><p><b>(c)</b> Two random uncertainties are frame-to-frame pixel localization and small trial-to-trial release variations. Repeating the tracking or trials and examining the scatter diagnoses them; random residuals should have no persistent sign or position pattern. Two systematic uncertainties are perspective/parallax from a misaligned scale and an incorrect time scale from nominal or variable frame rate. Move the scale into the cart plane and compare calibrations at several image positions to test perspective. Film a clock, flashing light, or other known-frequency signal to test timing. Lens distortion and rolling shutter are additional systematic candidates. Plotting residuals against image position, time, or cart speed can reveal structured bias that repeated averaging would not remove.</p><p><b>(d)</b> Place two calibrated photogates a known distance apart, or attach an encoder, Doppler sensor, or independent motion detector. Compare its interval speed or acceleration estimate with the camera-based prediction over the same time interval.</p><p>Agreement within combined uncertainties supports the calibration, time base, tracking choice, and smoothing model; it does not prove every assumption, but it removes several plausible failures. A constant fractional discrepancy suggests a distance- or time-scale calibration error. A lag suggests synchronization error. A discrepancy that grows with speed suggests motion blur, rolling shutter, drag, or a model that is too simple. The pattern of disagreement is therefore diagnostically more valuable than a bare statement that the numbers differ.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Defines tracked point/coordinates/time (1); scale and camera geometry (1); adequate sampling/repeats (1)</td></tr><tr><th>(b)</th><td>3</td><td>Calibrates and plots data (1); uses justified fitting/smoothing (1); explains noise control or stability check (1)</td></tr><tr><th>(c)</th><td>3</td><td>Two valid random sources (1); two valid systematic sources (1); meaningful diagnostics for both categories (1)</td></tr><tr><th>(d)</th><td>3</td><td>Independent instrument/method (1); matched comparison with uncertainty (1); interprets agreement and patterned disagreement (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A motion sensor may be the main instrument and video the cross-check, provided both yield comparable quantities. Central finite differences with explicit uncertainty propagation and smoothing can earn full credit. <b>Common errors:</b> Tracking a different visual edge as the cart rotates or blurs; placing the scale closer to the camera than the cart; treating manufacturer frame rate as exact; calling a repeatable calibration bias \"random\"; smoothing until the residual structure is hidden; claiming agreement proves the physical model with certainty.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Differentiate component by component:</p><span class=\"fl-display\">\\mathbf v(t)=(3t^2-6t)\\hat{\\mathbf i}+4\\hat{\\mathbf j}=3t(t-2)\\hat{\\mathbf i}+4\\hat{\\mathbf j}</span><span class=\"fl-display\">\\mathbf a(t)=(6t-6)\\hat{\\mathbf i}+0\\hat{\\mathbf j}</span><p>The speed is</p><span class=\"fl-display\">v(t)=\\sqrt{[3t(t-2)]^2+4^2}=\\sqrt{9t^2(t-2)^2+16}\\,\\mathrm{m/s}</span><p><b>(b)</b> The horizontal component satisfies <i>v<sub>x</sub>=3t(t-2)=0</i> at <i>t=0</i> and <i>t=2 s</i>. Because the given interval begins at <i>t=0</i>, that endpoint is not a demonstrated reversal: immediately afterward <i>v<sub>x</sub>&lt;0</i>, but no earlier in-domain sign is available. At <i>t=2 s</i>, <i>v<sub>x</sub></i> changes from negative to positive, so the <i>x</i>-component reverses there. The full particle is never at rest because <i>v<sub>y</sub>=4 m s<sup>−1</sup></i> at every time, including when <i>v<sub>x</sub>=0</i>.</p><p><b>(c)</b> The endpoints are</p><span class=\"fl-display\">\\mathbf r(0)=\\langle0,0\\rangle\\,\\mathrm{m},\\quad  \\mathbf r(3)=\\langle27-27,12\\rangle\\,\\mathrm{m}=\\langle0,12\\rangle\\,\\mathrm{m}</span><p>Therefore</p><span class=\"fl-display\">\\Delta \\mathbf r=\\langle0,12\\rangle\\,\\mathrm{m},\\quad  |\\Delta \\mathbf r|=12\\,\\mathrm{m}</span><p>Total path length uses speed rather than displacement:</p><span class=\"fl-display\">L=\\int_0^3\\sqrt{9t^2(t-2)^2+16}\\,dt</span><p>It must exceed <i>12 m</i> because the particle also moves left and then right while continually moving upward.</p><p><b>(d)</b> Let the primed frame move with velocity <b><i>U</i></b><i>=2</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span><i> m s<sup>−1</sup></i>, and let the origins coincide at <i>t=0</i>. The classical Galilean transformation is</p><span class=\"fl-display\">\\mathbf r'=\\mathbf r-\\mathbf U t</span><p>Thus</p><span class=\"fl-display\">x'=t^3-3t^2,\\quad  y'=4t-2t=2t</span><span class=\"fl-display\">\\mathbf v'=3t(t-2)\\hat{\\mathbf i}+2\\hat{\\mathbf j},\\quad  \\mathbf a'=(6t-6)\\hat{\\mathbf i}</span><p>Position and velocity change because the primed origin moves, but acceleration is unchanged because <b><i>U</i></b> is constant. The spatial curve is also frame-dependent: eliminating time now relates <i>x'</i> to <i>y'=2t</i>, rather than to <i>y=4t</i>, and the primed speed and path length differ. The <i>x</i>-component and its reversal at <i>t=2 s</i> are unchanged because the frame shift is purely in <i>y</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Part</b></th><th><b>Points</b></th><th><b>Criteria</b></th></tr><tr><th>(a)</th><td>3</td><td>Correct velocity (1); acceleration (1); speed magnitude (1)</td></tr><tr><th>(b)</th><td>3</td><td>Finds zeros at <i>0,2</i> (1); identifies genuine in-interval reversal at <i>2</i> with sign reasoning (1); explains never at rest using <span class=\"fl-inline\">v_y</span> (1)</td></tr><tr><th>(c)</th><td>3</td><td>Endpoint displacement vector (1); magnitude <i>12 m</i> (1); correct path-length integral (1)</td></tr><tr><th>(d)</th><td>3</td><td>Correct position transformation (1); velocity and invariant acceleration (1); explains frame-dependent path/speed and unchanged <i>x</i>-reversal (1)</td></tr></table></div><p><b>Acceptable alternatives:</b> A student may call <i>t=0</i> an \"instantaneous zero of <i>v<sub>x</sub></i>\" as long as they explicitly distinguish it from a sign-confirmed reversal within the supplied domain. A primed origin with a constant initial offset is acceptable if stated; it adds only that constant to position. <b>Common errors:</b> Treating zero <i>v<sub>x</sub></i> as rest; using displacement magnitude as path length; integrating a component rather than speed for length; adding rather than subtracting frame velocity; changing acceleration under a constant-velocity Galilean transformation; claiming the geometric path is the same merely because acceleration is invariant.</p>"
 }
});
