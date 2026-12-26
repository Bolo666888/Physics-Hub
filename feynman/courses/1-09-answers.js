Feynman.add('1-09', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>Newton's second law in its primary form is <b><i>F</i></b><i><sub>net</sub>=d</i><b><i>p</i></b><i>/dt</i>. A constant net force therefore gives a constant momentum derivative.</p><p>The question tests the difference between momentum change and scalar speed or energy change.</p>",
  "other": {
   "A": "<p>Constant force does not make position change at a constant rate. Position changes at the velocity, and the velocity itself changes under the force, so position is generally quadratic in time.</p>",
   "C": "<p>A force perpendicular to velocity can change momentum direction while leaving speed momentarily unchanged. Constant force also need not produce a constant rate of speed change in a general vector motion.</p>",
   "D": "<p>The kinetic-energy rate is power, <b><i>F</i></b><i>·</i><b><i>v</i></b>, which changes as velocity changes and can be zero for a perpendicular force.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Mass is the inertial parameter measured in kilograms. Weight is <b><i>W</i></b><i>=m</i><b><i>g</i></b>, so it changes when the local gravitational field changes.</p><p>An object of mass <i>6.0 kg</i> remains a <i>6.0 kg</i> object on Mars. Its weight is smaller because Martian <i>g</i> is smaller. A scale calibrated to display kilograms can conceal this distinction, but the physical quantities remain different.</p>",
  "other": {
   "A": "<p>The instrument's inertia is unchanged, but gravitational force differs between planets.</p>",
   "B": "<p>Transport does not reduce the object's mass in this classical model; the changed quantity is weight.</p>",
   "C": "<p>Mass and weight are not two names for one quantity. They have different dimensions and units.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Uniform circular motion requires inward acceleration <i>a<sub>r</sub>=v<sup>2</sup>/R</i>, so <i>F<sub>net</sub>=ma<sub>r</sub>=mv<sup>2</sup>/R</i>.</p><p>The force points toward the circle's center while instantaneous velocity is tangent to the path. Their perpendicularity explains how direction can change without a change in speed.</p>",
  "other": {
   "B": "<p><i>mv/R<sup>2</sup></i> has dimensions <i>kg s<sup>−1</sup></i>, not force, and has the wrong dependence on speed.</p>",
   "C": "<p><i>mR/v<sup>2</sup></i> does not have force dimensions and reverses the physical dependence: faster motion requires more, not less, inward force.</p>",
   "D": "<p>Constant speed is not constant velocity. Direction changes, so acceleration and net force are nonzero.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Apply the product rule to the two time-dependent factors of <span class=\"fl-inline\">\\mathbf p=m\\mathbf v</span>.</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=m\\mathbf a+\\mathbf v\\frac{dm}{dt}.</span><p>This is a derivative identity. A rocket also exchanges momentum with ejected material, so obtaining its acceleration from external forces requires accounting for momentum crossing the system boundary.</p>",
  "other": {
   "A": "<p><i>m</i><b><i>v</i></b> is momentum itself, not its time derivative.</p>",
   "B": "<p>The product rule does not multiply <i>dm/dt</i> by acceleration. It multiplies it by velocity.</p>",
   "D": "<p>The reduction to <i>m</i><b><i>a</i></b> requires <i>dm/dt=0</i> for a particle model. An open variable-mass system also needs momentum-flux accounting.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Add by components: <i>F<sub>x</sub>=4-1-3=0</i> and <i>F<sub>y</sub>=0+3-1=2</i>, giving <i>(0,2) N</i>.</p><p>Net force is the signed component sum of all external forces. A zero <i>x</i>-component means no <i>x</i>-acceleration for constant mass, while the positive <i>y</i>-component produces positive <i>y</i>-acceleration.</p>",
  "other": {
   "A": "<p>The <i>x</i>-components cancel, but the <i>y</i>-components do not.</p>",
   "C": "<p>This swaps the surviving component. Vector addition must preserve axis labels.</p>",
   "D": "<p>This resembles adding selected magnitudes and ignores signs, so it is not a vector sum.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>From <i>F=ma</i>, <i>1 N=1 kg m s<sup>−2</sup></i>.</p><p>Dimensional analysis is not merely a memorization check. It would catch, for example, a proposed centripetal force <i>mv/R<sup>2</sup></i>, because that expression cannot reduce to <i>kg m s<sup>−2</sup></i>.</p>",
  "other": {
   "B": "<p><i>kg m s<sup>−1</sup></i> is the unit of momentum.</p>",
   "C": "<p><i>kg m<sup>2</sup> s<sup>−2</sup></i> is the unit of energy, the joule.</p>",
   "D": "<p><i>m s<sup>−2</sup></i> is acceleration; it lacks the mass factor needed for force.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Exhaust leaves with momentum relative to the rocket. A rocket-only system exchanges momentum through its boundary, so the changing mass and momentum flux must be treated consistently.</p><p>Writing only <i>m(t)</i><b><i>a</i></b><i>=</i><b><i>F</i></b><i><sub>external</sub></i> omits the propulsive effect. Conversely, blindly expanding <i>d(m</i><b><i>v</i></b><i>)/dt</i> without specifying exhaust velocity and system boundary is not a complete model.</p>",
  "other": {
   "A": "<p>Energy bookkeeping may be complex, but energy conservation is not the reason the momentum equation needs a flux term.</p>",
   "B": "<p>Rocket velocity is a vector like any other velocity.</p>",
   "C": "<p>Newtonian mechanics is widely used away from surfaces, including in spacecraft dynamics.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf p=p\\,\\hat{\\mathbf n}</span> with <span class=\"fl-inline\">p&gt;0</span> constant. If the unit direction is turning at that instant,</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=p\\frac{d\\hat{\\mathbf n}}{dt}\\ne\\mathbf0.</span><p>Differentiating <span class=\"fl-inline\">\\hat{\\mathbf n}\\cdot\\hat{\\mathbf n}=1</span> shows that this change is perpendicular to the momentum. In uniform circular motion it points inward.</p>",
  "other": {
   "A": "<p>Zero net force would make the entire momentum vector constant, not just its magnitude.</p>",
   "B": "<p>Constant mass is fully compatible with a turning momentum vector.</p>",
   "D": "<p>With constant mass, constant momentum magnitude means constant speed, not increasing speed.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Speed is the magnitude: <i>√((-3)<sup>2</sup>+4<sup>2</sup>+0<sup>2</sup>)=5 m s<sup>−1</sup></i>.</p><p>The <i>3</i>-<i>4</i>-<i>5</i> right triangle provides a quick check. Velocity is <i>(-3,4,0) m s<sup>−1</sup></i>; speed is the scalar <i>5 m s<sup>−1</sup></i>.</p>",
  "other": {
   "B": "<p>Subtracting component magnitudes, <i>4-3</i>, is not the Euclidean norm.</p>",
   "C": "<p>Speed cannot be negative. The negative <i>x</i>-component indicates direction, not negative magnitude.</p>",
   "D": "<p>Adding absolute component values gives <i>7</i>, but that is not the vector magnitude.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 5,
  "why": "<p>Net displacement is zero, making average velocity zero, while distance divided by elapsed time is positive.</p><p>Average velocity depends on displacement <i>Δ</i><b><i>r</i></b>; average speed depends on path length <i>Δ s</i>. The two agree in magnitude only for motion that does not reverse or curve away from the direct displacement path.</p>",
  "other": {
   "A": "<p>Distance traveled is one circumference, so average speed is positive.</p>",
   "C": "<p>This reverses the definitions of average speed and average velocity.</p>",
   "D": "<p>Circumference over time is average speed, not average velocity for a closed lap.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 6,
  "why": "<p>With time in seconds and coordinates in meters, use the <span class=\"fl-inline\">x</span> coordinate alone. In the fixed basis, differentiating twice gives</p><span class=\"fl-display\">x(t)=2t^2,\\qquad v_x(t)=4t</span><span class=\"fl-display\">a_x=\\frac{d}{dt}(4t)=4\\,\\mathrm{m/s^2}.</span><p>The varying acceleration in the <span class=\"fl-inline\">z</span> direction has no effect on this component calculation.</p>",
  "other": {
   "A": "<p><i>2</i> is the coefficient in <i>x(t)</i>, not the second derivative.</p>",
   "B": "<p>The first derivative of <span class=\"fl-inline\">2t^2</span> contains the power-rule factor of two. A second derivative then removes the remaining time factor.</p>",
   "D": "<p>The numerical value <span class=\"fl-inline\">4t</span> belongs to the velocity in meters per second. Its slope is constant.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>At a spring turning point the cart is instantaneously at rest, but displacement and restoring force are maximal, so acceleration is nonzero.</p><p>Velocity describes the current rate of position change; acceleration describes the current rate of velocity change. Neither quantity has to vanish when the other does.</p>",
  "other": {
   "A": "<p>Uniform straight-line motion has constant velocity and zero acceleration.</p>",
   "B": "<p>Rest with zero net force remains rest in an inertial frame, so acceleration is zero.</p>",
   "C": "<p>Coasting with no net force gives constant, generally nonzero velocity and zero acceleration.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p><i>F<sub>x</sub>=Fcosθ=(20)cos60°=10.0 N</i>.</p><p>Always state where the angle is measured from. With <i>θ</i> measured from <i>+x</i>, cosine gives the adjacent <i>x</i>-component and sine the <i>y</i>-component.</p>",
  "other": {
   "A": "<p><i>17.3 N</i> is <i>20sin60°</i>, the <i>y</i>-component for this angle convention.</p>",
   "C": "<p>The full magnitude equals a component only when the vector lies along that axis.</p>",
   "D": "<p>The force is above the positive <i>x</i>-axis, so its <i>x</i>-component is positive.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 6,
  "why": "<p>Velocity points <i>+x</i> and acceleration points <i>-x</i>; their dot product is negative, so speed is decreasing.</p><p>The sign of <b><i>v</i></b><i>·</i><b><i>a</i></b> is diagnostic: positive means speed increases, negative means it decreases, and zero means no instantaneous first-order change in speed.</p>",
  "other": {
   "A": "<p>Turning without instantaneous speed change requires acceleration perpendicular to velocity, not antiparallel.</p>",
   "B": "<p>Acceleration opposite <i>+x</i> reduces a positive <i>x</i>-velocity.</p>",
   "D": "<p>Nonzero acceleration implies nonzero net force for a positive constant mass.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 7,
  "why": "<p>With gravity as the only force, <i>a<sub>x</sub>=0</i> and <i>a<sub>y</sub>=-g</i>. Hence <i>v<sub>x</sub></i> is constant while <i>v<sub>y</sub></i> changes linearly.</p><p>Component independence comes from the force components in this model. Air drag would couple the components because drag depends on the full velocity vector.</p>",
  "other": {
   "B": "<p>Vertical speed changes except at isolated instants; total speed generally changes too.</p>",
   "C": "<p>At the apex <i>v<sub>y</sub>=0</i>, but vertical acceleration remains <i>-g</i>.</p>",
   "D": "<p>Gravity is vertical, so it changes the vertical component, not the horizontal one.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>A rotation preserves vector length, so the magnitude is coordinate-independent.</p><p>The physical vector is not its component list. Different observers using rotated Cartesian axes can report different components while agreeing on magnitude and geometric direction in space.</p>",
  "other": {
   "A": "<p>A rotation generally changes the projection on the <i>x</i>-axis.</p>",
   "B": "<p>The <i>y</i>-component likewise depends on axis orientation.</p>",
   "C": "<p>Component signs can change when axes rotate or reverse.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 7,
  "why": "<p>The spring force is <span class=\"fl-inline\">-kx</span> when <span class=\"fl-inline\">x</span> is measured from equilibrium. Dividing by the mass shows that a graph of acceleration against position has slope <span class=\"fl-inline\">-k/m</span>.</p><span class=\"fl-display\">-\\frac{k}{m}=-8.0\\,\\mathrm{s^{-2}}</span><span class=\"fl-display\">k=(0.50\\,\\mathrm{kg})(8.0\\,\\mathrm{s^{-2}})</span><span class=\"fl-display\">=4.0\\,\\mathrm{N/m}.</span><p>A positive stiffness gives the observed negative slope and a restoring acceleration.</p>",
  "other": {
   "A": "<p>The coefficient <i>8.0 s<sup>−2</sup></i> is <i>k/m</i>, not <i>k</i> itself.</p>",
   "B": "<p>This divides by the mass rather than multiplying.</p>",
   "D": "<p>Dividing the mass by the magnitude of the slope gives units of <span class=\"fl-inline\">\\mathrm{kg\\,s^2}</span>. The stiffness requires <span class=\"fl-inline\">\\mathrm{kg/s^2}</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 7,
  "why": "<p>Kinetic friction exerted by the table on a right-sliding block points left.</p><p>Other valid forces would include the table's normal force upward and Earth's gravitational force downward. A free-body diagram depends on a clearly chosen system boundary.</p>",
  "other": {
   "A": "<p>Velocity is not a force, and there is no generic \"force of motion.\"</p>",
   "C": "<p>Acceleration is the response to net force, not an additional force.</p>",
   "D": "<p>The diagram should show forces acting on the block. The block's force on the table acts on a different object.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 8,
  "why": "<p>Hooke's law gives <i>F<sub>s</sub>=-kx=0</i> exactly at the equilibrium position.</p><p>Zero force means zero instantaneous acceleration, not zero velocity. The cart continues through equilibrium because of its existing momentum, then the restoring force reverses direction on the other side.</p>",
  "other": {
   "A": "<p>An undamped oscillator generally crosses equilibrium with its greatest speed.</p>",
   "B": "<p>Kinetic energy can be maximal at equilibrium.</p>",
   "C": "<p>Momentum is <i>mv</i>, so it can be nonzero when the cart crosses <i>x=0</i>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 8,
  "why": "<p>From <i>g(h)=GM/(R+h)<sup>2</sup></i>, the fractional variation is small when <i>h≪ R</i>.</p><p>Constant <i>g</i> is a local approximation to inverse-square gravity. The vector can also change direction over travel comparable to the planet's radius, even if its magnitude were treated approximately.</p>",
  "other": {
   "B": "<p>Gravitational magnitude decreases with distance, so a single constant <b><i>g</i></b> cannot apply everywhere.</p>",
   "C": "<p>The local field is independent of the test mass in this ideal model.</p>",
   "D": "<p>The approximation concerns spatial range, not whether the object is moving.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 8,
  "why": "<p>At positive displacement the spring pulls left, so <span class=\"fl-inline\">F_x=-kx&lt;0</span>. The cart is moving left as well. The product of force and velocity tells us whether its kinetic energy is rising or falling.</p><span class=\"fl-display\">\\frac{dK}{dt}=F_xv_x&gt;0.</span><p>With constant mass and nonzero speed, increasing kinetic energy means increasing speed. The signed velocity is becoming more negative.</p>",
  "other": {
   "B": "<p>The restoring force must point toward <i>x=0</i>, which is negative from positive displacement.</p>",
   "C": "<p>Force and velocity have the same negative direction, so the cart speeds up rather than slows.</p>",
   "D": "<p>A negative acceleration can increase speed. The cart's force and velocity point in the same direction during this part of the motion.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 8,
  "why": "<p>A second-order equation normally requires <i>x(t<sub>0</sub>)</i> and <i>v(t<sub>0</sub>)</i> to select one trajectory.</p><p>Equivalently, rewrite the second-order equation as two first-order equations for the state <i>(x,v)</i>. Both state components must be initialized.</p>",
  "other": {
   "A": "<p>Acceleration may follow from the force law but does not specify where the object starts or which way it moves.</p>",
   "B": "<p>At one position, solutions can have different velocities.</p>",
   "D": "<p>Force and mass specify an acceleration rule, not an initial state.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 9,
  "why": "<p>The acceleration at an instant is fixed by the displacement at that instant, <span class=\"fl-inline\">dv/dt=-\\omega^2 x</span>. Two oscillators can pass through <span class=\"fl-inline\">x=0</span> in opposite directions and both have zero acceleration there. To predict a trajectory we also need an initial position and velocity.</p>",
  "other": {
   "A": "<p>The equation specifies a derivative, not an explicit time function <i>x(t)</i>.</p>",
   "C": "<p>It confuses velocity with its derivative. The left side is <i>dv/dt</i>, not <i>v</i>.</p>",
   "D": "<p>Many motions satisfy the same equation; initial position and velocity select one.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 9,
  "why": "<p>Forward Euler evaluates the acceleration at the start of the step. From <span class=\"fl-inline\">a_0=-x_0=-1.00</span>,</p><span class=\"fl-display\">v_1=v_0+a_0\\Delta t=-0.10.</span><p>The position update also uses the old velocity, so <span class=\"fl-inline\">x_1=x_0+v_0\\Delta t=1.00</span> even though the updated velocity is negative.</p>",
  "other": {
   "A": "<p>It has the wrong sign; the initial acceleration is <i>-x<sub>0</sub>=-1.00</i>.</p>",
   "B": "<p>Velocity begins at zero but changes during the first step because acceleration is nonzero.</p>",
   "C": "<p>This uses acceleration as velocity without multiplying by <i>Δ t</i>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 9,
  "why": "<p>Over fixed duration <i>T</i>, the number of steps is <i>N=T/Δ t</i>. Roughly <i>N</i> contributions of size <i>(Δ t)<sup>2</sup></i> yield an overall scale <i>O(Δ t)</i>.</p><p>This is an order argument rather than a claim that all errors add with identical sign. A formal convergence analysis gives the same first-order global result under suitable smoothness and stability conditions.</p>",
  "other": {
   "A": "<p>Roundoff is a separate effect and does not define Euler's order.</p>",
   "B": "<p>Units do not remove an error power.</p>",
   "C": "<p>The force law can remain exact while discretization error accumulates.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 9,
  "why": "<p>The first stored velocity lies halfway through the first interval, so <span class=\"fl-inline\">v_{1/2}=v_0+\\tfrac12 a_0\\Delta t</span>.</p><p>After initialization, <i>v<sub>n+1/2</sub>=v<sub>n-1/2</sub>+a<sub>n</sub>Δ t</i> and <span class=\"fl-inline\">x_{n+1}=x_n+v_{n+1/2}\\Delta t</span>. Preserving the time labels prevents mixing staggered quantities.</p>",
  "other": {
   "B": "<p>This advances to a full-step velocity <i>v<sub>1</sub></i>, not the needed half-step value.</p>",
   "C": "<p>An acceleration times <i>(Δ t)<sup>2</sup></i> has units of position, so it cannot be added to velocity.</p>",
   "D": "<p><i>a<sub>0</sub>/v<sub>0</sub></i> can be undefined and has units of inverse time, not velocity.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 10,
  "why": "<p>Compare errors at the same final time. If the leading term is <span class=\"fl-inline\">Ch^2</span> with <span class=\"fl-inline\">h=\\Delta t</span>, the unknown coefficient cancels.</p><span class=\"fl-display\">\\frac{|E(h/2)|}{|E(h)|}\\simeq\\frac{(h/2)^2}{h^2}=\\frac14.</span><p>Expect a fourfold reduction when the leading term dominates. A coarse step, a nonsmooth solution, roundoff or an update error can spoil this test.</p>",
  "other": {
   "A": "<p>A factor of two is characteristic of a first-order leading error.</p>",
   "B": "<p>A factor of eight would correspond to third-order scaling.</p>",
   "D": "<p>A factor of sixteen corresponds to fourth-order scaling.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 10,
  "why": "<p>Forward Euler is known to create secular energy growth for an oscillator; the drift belongs to the discretization.</p><p>Step refinement slows forward-Euler drift but does not change its qualitative long-time tendency. A time-centered or symplectic-like method is usually preferable for long conservative simulations.</p>",
  "other": {
   "A": "<p>The ideal undamped spring model contains no physical energy source.</p>",
   "C": "<p>Mechanical energy is conserved in the ideal mass-spring model.</p>",
   "D": "<p>The problem states an ideal oscillator; numerical drift does not imply changing mass.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 10,
  "why": "<p>Insensitivity to a smaller step is evidence that discretization error is under control for the implemented equations and chosen output.</p><p>The justified conclusion is deliberately limited. Verification asks whether the equations are solved correctly; validation asks whether those equations adequately represent the physical system.</p>",
  "other": {
   "B": "<p>Missing drag or relativity would remain missing at every time step.</p>",
   "C": "<p>Step refinement says nothing about measurement uncertainty in the initial state.</p>",
   "D": "<p>Agreement between numerical resolutions is not agreement with experiment.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 10,
  "why": "<p>The magnitude of the gravitational acceleration is <span class=\"fl-inline\">\\mu/r^2</span>. Halving the distance quadruples the acceleration. During a close approach the radial direction can swing rapidly as well, and a long step can skip much of the deflection. Repeat with smaller steps until the outgoing velocity converges. A collision at <span class=\"fl-inline\">r=0</span> is a singularity of the point-mass model and needs a separate physical treatment.</p>",
  "other": {
   "A": "<p>Newtonian gravity remains attractive in the model.</p>",
   "B": "<p>The Cartesian components still exist. The numerical problem is that a single step can span a large change in those components.</p>",
   "C": "<p>A planet's mass need not change during a close encounter.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 11,
  "why": "<p>Here <i>r=5</i>, so <i>a<sub>x</sub>=-μ x/r<sup>3</sup>=-(10)(3)/125=-30/125=-6/25</i>.</p><p>The companion component is <i>a<sub>y</sub>=-(10)(4)/125=-8/25</i>. Their magnitude is <i>√(36+64)/25=10/25=0.4=μ/r<sup>2</sup></i>, confirming the inverse-square law.</p>",
  "other": {
   "B": "<p><i>-3/5</i> is <i>-x/r</i>, merely a direction cosine without the gravitational magnitude.</p>",
   "C": "<p>This is too large by a factor of five and results from an incorrect denominator.</p>",
   "D": "<p>Gravity points toward the origin; with <i>x&gt;0</i>, <i>a<sub>x</sub></i> must be negative.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 11,
  "why": "<p>The field points radially inward. To give the displacement vector <span class=\"fl-inline\">\\mathbf r</span> unit length, divide by its magnitude <span class=\"fl-inline\">r</span>. This produces one additional denominator factor when writing the acceleration in components.</p><span class=\"fl-display\">\\mathbf a=-\\frac{\\mu}{r^2}\\frac{\\mathbf r}{r}</span><span class=\"fl-display\">=-\\frac{\\mu}{r^3}(x,y,z).</span><p>Taking the magnitude cancels one power of distance and restores the inverse-square law.</p><span class=\"fl-display\">\\left|-\\frac{\\mu \\mathbf r}{r^3}\\right|=\\frac{\\mu r}{r^3}=\\frac{\\mu}{r^2}</span>",
  "other": {
   "A": "<p>The acceleration magnitude remains inverse square.</p>",
   "B": "<p>The component form comes from vector geometry, not differentiating the denominator.</p>",
   "D": "<p>Test mass cancels from acceleration and has no relation to the extra <i>r</i>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 11,
  "why": "<p>A central force has zero moment about the origin. The angular momentum vector <span class=\"fl-inline\">\\mathbf L=\\mathbf r\\times m\\mathbf v</span> is therefore constant. When <span class=\"fl-inline\">\\mathbf L\\ne0</span>, both position and velocity lie in the fixed plane perpendicular to it. The zero-angular-momentum limit is radial motion along a line.</p>",
  "other": {
   "A": "<p>Speed changes around an eccentric orbit.</p>",
   "B": "<p>Inverse-square force magnitude varies with radius.</p>",
   "C": "<p>Central-force trajectories include ellipses, parabolas, hyperbolas, and radial paths.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 12,
  "why": "<p>In a circular orbit the gravitational acceleration provides the inward rate of change of velocity. Equate the two magnitudes and take the positive square root for speed.</p><span class=\"fl-display\">\\frac{v_c^2}{r}=\\frac{\\mu}{r^2}</span><span class=\"fl-display\">v_c=\\sqrt{\\frac{\\mu}{r}}.</span><p>At four times the radius the gravitational acceleration is one sixteenth as large, so the circular speed must be half as large.</p>",
  "other": {
   "B": "<p><i>μ/r<sup>2</sup></i> is gravitational acceleration, not speed.</p>",
   "C": "<p>This would be <span class=\"fl-inline\">r v_c</span>, the angular momentum per unit mass for a circular orbit. It carries an extra power of length.</p>",
   "D": "<p>Dividing the circumference by the circular speed gives this expression. It measures time per orbit.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 12,
  "why": "<p>For fixed central mass the period follows from <span class=\"fl-inline\">v^2=GM/r</span> and <span class=\"fl-inline\">T=2\\pi r/v</span>. Forming a ratio cancels the common factors.</p><span class=\"fl-display\">\\frac{T_2}{T_1}=\\left(\\frac{r_2}{r_1}\\right)^{3/2}=4^{3/2}=8.</span><p>The new path is four times as long and the new speed is half the old one.</p>",
  "other": {
   "A": "<p>A factor of two would follow from <i>T∝√(r)</i>, not Kepler scaling.</p>",
   "B": "<p>Period is not directly proportional to radius.</p>",
   "C": "<p>A factor of sixteen would follow from <span class=\"fl-inline\">T\\propto r^2</span>. The square applies to the period in <span class=\"fl-inline\">T^2\\propto r^3</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a bound Kepler ellipse, <i>ε=-μ/(2a)&lt;0</i>.</p><p>Specific energy is <i>ε=v<sup>2</sup>/2-μ/r</i>. Negative potential contribution dominating kinetic energy means the body lacks the energy to reach infinite separation with nonnegative residual speed.</p>",
  "other": {
   "A": "<p>Positive specific energy corresponds to an unbound hyperbolic orbit.</p>",
   "C": "<p>Zero is the parabolic escape boundary, not a bound orbit.</p>",
   "D": "<p>Energy sign, together with the ideal inverse-square model, determines whether the orbit is bound; nonzero speed alone is insufficient.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 12,
  "why": "<p>A central force has zero torque about the center, so <b><i>L</i></b><i>=</i><b><i>r</i></b><i>× m</i><b><i>v</i></b> is conserved.</p><p>Angular momentum conservation implies planar motion and constant areal velocity. It does not imply constant speed or circular geometry.</p>",
  "other": {
   "B": "<p>The velocity vector changes continuously under gravity.</p>",
   "C": "<p>Acceleration changes magnitude and direction as position changes.</p>",
   "D": "<p>Radius varies in a noncircular orbit.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 13,
  "why": "<p>Zero central torque gives constant angular momentum <i>h</i>, and <i>dA/dt=h/2</i>, so equal time intervals sweep equal areas.</p><p>The equal-area law is therefore a geometric expression of angular momentum conservation, not an additional empirical force rule once central gravity is assumed.</p>",
  "other": {
   "A": "<p>Negative energy identifies a bound orbit but does not directly establish equal areas.</p>",
   "B": "<p>Planetary speed generally increases near periapsis and decreases near apoapsis.</p>",
   "C": "<p>Gravitational acceleration magnitude changes as <i>1/r<sup>2</sup></i>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 13,
  "why": "<p>Length and time units have been chosen so <i>GM T<sub>0</sub><sup>2</sup>/L<sub>0</sub><sup>3</sup>=1</i>; the physical scales are encoded rather than destroyed.</p><p>Dimensionless equations simplify arithmetic and expose controlling ratios, but results must be converted with the declared scales before comparison with physical measurements.</p>",
  "other": {
   "A": "<p>The dimensionless equation still contains a second time derivative and therefore acceleration.</p>",
   "B": "<p>The inward vector direction remains explicit as <i>-</i><b><i>r</i></b><i>/r<sup>3</sup></i>.</p>",
   "D": "<p>Initial position and velocity are still required.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 13,
  "why": "<p>The acceleration points toward the central mass at the origin. In the given scaled coordinates <span class=\"fl-inline\">r=0.500</span>, and the radial unit vector points along <span class=\"fl-inline\">+x</span>. Therefore</p><span class=\"fl-display\">a_x=-\\frac{\\mu x}{r^3}=-\\frac{0.500}{0.125}=-4.00.</span><p>The <span class=\"fl-inline\">y</span> component vanishes and the magnitude agrees with <span class=\"fl-inline\">\\mu/r^2</span>.</p>",
  "other": {
   "A": "<p>The value <span class=\"fl-inline\">-2</span> comes from <span class=\"fl-inline\">-\\mu/r</span>, the potential per unit mass. The radial acceleration requires the negative spatial derivative.</p>",
   "B": "<p>The magnitude <i>4</i> is right, but gravity points toward negative <i>x</i>.</p>",
   "C": "<p>This treats acceleration as simply <i>-x</i>, which is the oscillator law.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 13,
  "why": "<p>Both gravitational force on <i>i</i> and inertial response contain <i>m<sub>i</sub></i>, so it cancels from <b><i>a</i></b><i><sub>i</sub></i>.</p><p>Although <i>m<sub>i</sub></i> is absent from its own acceleration formula, it still affects every other body's acceleration as one of their source masses.</p>",
  "other": {
   "A": "<p>Each source mass <i>m<sub>j</sub></i> determines its gravitational contribution and remains in the sum.</p>",
   "C": "<p>Cancellation is algebraic and does not single out the largest body.</p>",
   "D": "<p>The accelerated body's own mass does cancel under ideal Newtonian gravity.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 14,
  "why": "<p>Using a newly advanced position for one body while others remain at old positions makes the result depend on update order and evaluates no consistent system state.</p><p>A synchronized algorithm first computes all accelerations from the same state, stores them, and only then advances the bodies according to the selected integration scheme.</p>",
  "other": {
   "A": "<p>Different bodies generally have different vector accelerations.</p>",
   "B": "<p>Distance dependence is essential to gravity.</p>",
   "C": "<p>Velocities are still required to update positions and define the state.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 14,
  "why": "<p>The planet pulls on the star as the star pulls on the planet. Both move around their common center of mass.</p><p>When <i>m≪ M</i>, the star's displacement and acceleration are small compared with the planet's, making the fixed-center model useful but still approximate.</p>",
  "other": {
   "B": "<p>Stellar mass is central to the gravitational force.</p>",
   "C": "<p>This contradicts mutual gravitational interaction and momentum conservation.</p>",
   "D": "<p>Fixing the star changes its response, not the gravitational field used for the planet.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 14,
  "why": "<p>Precision ephemerides fit extensive observations and use relativistic, multi-body, finite-body, and reference-system refinements absent from the simple model.</p><p>The modern method retains the chapter's conceptual architecture-state plus dynamics plus integration-but strengthens the model, data estimation, standards, and error control.</p>",
  "other": {
   "A": "<p>Both the classroom model and a modern ephemeris track position and velocity.</p>",
   "B": "<p>Both can advance equations numerically in time.</p>",
   "D": "<p>Cartesian component equations are already present in the chapter.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 14,
  "why": "<p>Step halving probes sensitivity to temporal discretization and therefore numerical error.</p><p>Verification and validation must be kept separate. A converged answer can solve an incomplete equation accurately, while an excellent physical model can still be integrated poorly.</p>",
  "other": {
   "A": "<p>Adding drag changes the physical model.</p>",
   "C": "<p>Improving a mass measurement reduces parameter uncertainty, not integration error.</p>",
   "D": "<p>Relativity adds physical terms missing from a Newtonian model.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 15,
  "why": "<p>It has units <i>m s<sup>−2</sup></i>, correct sign geometry, and combines with other components to give magnitude <i>μ/r<sup>2</sup></i>.</p><p>Both dimension and recombined magnitude should be checked; either one catches common denominator errors.</p>",
  "other": {
   "A": "<p><i>-μ x/r</i> has dimensions <i>m<sup>3</sup> s<sup>−2</sup></i>, not acceleration.</p>",
   "B": "<p><i>-μ/r<sup>2</sup></i> has acceleration units and gives a magnitude, but without a component direction factor it cannot represent signed <i>a<sub>x</sub></i>.</p>",
   "C": "<p><i>-μ x/r<sup>2</sup></i> has units <i>m<sup>2</sup> s<sup>−2</sup></i> and produces an inverse-first-power vector magnitude.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 15,
  "why": "<p>With no vertical acceleration, the upward normal force and downward weight balance: <i>N-mg=0</i>.</p><p>The horizontal equation is separate: <i>-kx=ma<sub>x</sub></i>. Component equations preserve both vector direction and physical interaction identity.</p>",
  "other": {
   "B": "<p>It adds oppositely directed forces and equates them to horizontal acceleration.</p>",
   "C": "<p>The horizontal spring force does not replace the table's normal force.</p>",
   "D": "<p>It mixes a horizontal spring force into the vertical balance.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 15,
  "why": "<p>Integrating the same force history gives both carts the same impulse <span class=\"fl-inline\">\\mathbf J</span>. Since they start from rest, each finishes with momentum <span class=\"fl-inline\">\\mathbf J</span>.</p><span class=\"fl-display\">v_{\\rm light}=\\frac{|\\mathbf J|}{m}</span><span class=\"fl-display\">v_{\\rm heavy}=\\frac{|\\mathbf J|}{2m}.</span><p>The lighter cart therefore moves twice as fast, even though the momentum changes are equal.</p>",
  "other": {
   "A": "<p>Momentum change is impulse <i>∫</i><b><i>F</i></b> <i>dt</i>, independent of cart mass for the same force history.</p>",
   "B": "<p>The lighter cart also receives the same impulse.</p>",
   "D": "<p>Equal speed would require the heavier cart to have greater momentum, contrary to equal impulse from rest.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 15,
  "why": "<p>A purely tangential launch has zero initial radial speed. The speed range implies</p><span class=\"fl-display\">\\frac{\\mu}{r}&lt;v^2&lt;\\frac{2\\mu}{r}.</span><p>The upper bound makes the specific energy <span class=\"fl-inline\">v^2/2-\\mu/r</span> negative. The lower bound gives <span class=\"fl-inline\">\\ddot r=v^2/r-\\mu/r^2&gt;0</span>, so this point is periapsis of a bound, noncircular ellipse.</p>",
  "other": {
   "B": "<p>A circular orbit requires exactly <i>v<sub>c</sub>=√(μ/r)</i> with tangential direction.</p>",
   "C": "<p>A parabolic path requires exactly escape speed and zero specific energy.</p>",
   "D": "<p>A hyperbola requires speed above escape and positive specific energy.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 16,
  "why": "<p>Significant change under refinement shows that the coarse result is not yet supported as a converged position prediction.</p><p>Run at least one still smaller step and examine the convergence ratio. Multiple independent diagnostics are stronger than any single check.</p>",
  "other": {
   "A": "<p>Good behavior of one invariant is encouraging but cannot override strong step dependence in the requested trajectory.</p>",
   "C": "<p>An invariant check addresses numerical structure, not completeness of the physical force model.</p>",
   "D": "<p>Refinement does not automatically make the new result wrong; it supplies evidence that must be followed with additional resolutions.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> Newton's second law is</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\frac{d\\mathbf p}{dt}</span><p>Initially,</p><span class=\"fl-display\">\\mathbf p_0=m\\mathbf v_0=(2.00)(3.00,-1.00)\\,\\mathrm{kg\\,m/s}=(6.00,-2.00)\\,\\mathrm{kg\\,m/s}</span><p><b>(b)</b> The impulse equals momentum change:</p><span class=\"fl-display\">\\Delta \\mathbf p=\\int_0^{2.00}\\mathbf F(t)\\,dt</span><p>Thus</p><span class=\"fl-display\">\\Delta p_x=\\int_0^2 2t\\,dt=[t^2]_0^2=4.00\\,\\mathrm{N\\,s}</span><span class=\"fl-display\">\\Delta p_y=\\int_0^2 3\\,dt=6.00\\,\\mathrm{N\\,s}</span><p>Therefore <i>Δ</i><b><i>p</i></b><i>=(4.00,6.00) kg m s<sup>−1</sup></i>.</p><p><b>(c)</b> <b><i>p</i></b><i><sub>f</sub>=(10.00,4.00) kg m s<sup>−1</sup></i>, so</p><span class=\"fl-display\">\\mathbf v_f=(5.00,2.00)\\,\\mathrm{m/s},\\quad  v_f=\\sqrt{29}\\,\\mathrm{m/s}\\approx5.39\\,\\mathrm{m/s}</span><p><b>(d)</b> Force fixes the vector derivative of momentum. Speed depends on the magnitude of momentum, and kinetic-energy rate is</p><span class=\"fl-display\">\\frac{dK}{dt}=\\mathbf F\\cdot \\mathbf v</span><p>Even the constant <i>y</i>-force contributes changing power because <i>v<sub>y</sub></i> changes. The time-dependent <i>x</i>-force also changes both magnitude and direction of <b><i>p</i></b>. Hence neither scalar rate must be constant.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> States momentum-form law (1); computes both initial components (1); includes vector units (1).</li><li><b>(b), 3 points:</b> Sets up vector impulse integral (1); obtains <i>4.00</i> and <i>6.00</i> (1); states the momentum-change vector with units (1).</li><li><b>(c), 3 points:</b> Adds momentum correctly (1); divides by mass for the velocity vector (1); obtains speed <i>5.39 m s<sup>−1</sup></i> (1).</li><li><b>(d), 3 points:</b> Distinguishes vector momentum from speed (1); uses or explains <b><i>F</i></b><i>·</i><b><i>v</i></b> for energy rate (1); gives a coherent nonconstant-rate conclusion (1).</li></ul><p><b>Acceptable alternatives.</b> Directly integrate <b><i>a</i></b><i>=</i><b><i>F</i></b><i>/m</i> to get final velocity. <b>Common errors.</b> Using final force times total time for the <i>x</i>-impulse; adding component magnitudes; reporting <i>(5,2)</i> as a speed rather than velocity.</p>"
 },
 "FRQ-02": {
  "page": 21,
  "why": "<p><b>(a)</b> The instrument has the same mass at both sites. Use each local gravitational acceleration as the force per kilogram to find its weight there.</p><span class=\"fl-display\">W_E=mg_E=(4.00)(9.81)\\,\\mathrm{N}\\approx39.2\\,\\mathrm{N}</span><span class=\"fl-display\">W_M=mg_M=(4.00)(1.62)\\,\\mathrm{N}=6.48\\,\\mathrm{N}</span><p>Both forces point locally downward.</p><p><b>(b)</b> The horizontal spring force gives</p><span class=\"fl-display\">a_x=\\frac{F_x}m=\\frac{6.00}{4.00}\\,\\mathrm{m/s^2}=1.50\\,\\mathrm{m/s^2}</span><p>at both locations. The inertial mass is unchanged; only vertical weight changes. The normal force balances the location-dependent weight without altering ideal horizontal dynamics.</p><p><b>(c)</b> One option is to apply a calibrated horizontal force and measure acceleration from position-versus-time data, then infer</p><span class=\"fl-display\">m=F_\\mathrm{net}/a</span><p>Measure force with a calibrated sensor, time with a clock, and position with an optical encoder; use multiple force values and fit <i>F</i> versus <i>a</i>. Another valid method uses a calibrated spring of known <i>k</i>, measures oscillation period <i>T</i>, and calculates <i>m=k(T/2π)<sup>2</sup></i>.</p><p><b>(d)</b> Track friction would reduce the net force below the sensor's applied-force reading, biasing <i>F/a</i> high if ignored. Sensor calibration or timing error creates systematic scale error. Spring nonlinearity, air drag, track tilt, and finite position resolution are additional limitations. Reversing track direction and repeating trials can reveal some biases.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Earth weight (1); Moon weight (1); correct units/direction and mass-weight distinction (1).</li><li><b>(b), 3 points:</b> Correct <i>1.50 m s<sup>−2</sup></i> calculation (1); same result at both sites (1); physical explanation (1).</li><li><b>(c), 3 points:</b> Viable dynamic method (1); names measured variables (1); gives valid inference equation or fit (1).</li><li><b>(d), 3 points:</b> First limitation with effect (1); second limitation with effect (1); mitigation or uncertainty discussion (1).</li></ul><p><b>Acceptable alternatives.</b> Compare periods against a reference mass or use centripetal force at measured speed and radius. <b>Common errors.</b> Giving weight in kilograms; using lunar weight as inertial mass; claiming horizontal acceleration scales with <i>g</i> despite a specified horizontal net force.</p>"
 },
 "FRQ-03": {
  "page": 22,
  "why": "<p><b>(a)</b> The Cartesian axes are fixed, so only the three scalar coefficients change. Take one derivative for velocity and a second for acceleration. Each derivative reduces the time power by one.</p><span class=\"fl-display\">\\mathbf v(t)=(2.00,6.00t,-3.00t^2)\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\mathbf a(t)=(0,6.00,-6.00t)\\,\\mathrm{m/s^2}</span><p><b>(b)</b> At <span class=\"fl-inline\">t=1.00\\,\\mathrm s</span> the two time powers both equal one numerically. Keep the sign of the third component in the vector, then square all three components to obtain the speed.</p><span class=\"fl-display\">\\mathbf v=(2.00,6.00,-3.00)\\,\\mathrm{m/s}</span><span class=\"fl-display\">v=\\sqrt{2^2+6^2+(-3)^2}\\,\\mathrm{m/s}=\\sqrt{49}\\,\\mathrm{m/s}=7.00\\,\\mathrm{m/s}</span><p><b>(c)</b> Project the acceleration onto the direction of motion. Since the speed is positive here, its derivative has the same sign as the dot product.</p><span class=\"fl-display\">\\mathbf v\\cdot \\mathbf a=(2)(0)+(6)(6)+(-3)(-6)=54\\,\\mathrm{m^2/s^3}&gt;0</span><p>Differentiating <span class=\"fl-inline\">\\mathbf v\\cdot\\mathbf v=v^2</span> gives the rate at which the speed increases.</p><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{\\mathbf v\\cdot\\mathbf a}{v}=\\frac{54}{7}\\,\\mathrm{m/s^2}.</span><p><b>(d)</b> With time in seconds, <span class=\"fl-inline\">v_x=2</span> stays horizontal. The straight line <span class=\"fl-inline\">v_y=6t</span> rises from zero to <span class=\"fl-inline\">12\\,\\mathrm{m/s}</span> with slope <span class=\"fl-inline\">6\\,\\mathrm{m/s^2}</span>. The parabola <span class=\"fl-inline\">v_z=-3t^2</span> starts with zero slope and falls to <span class=\"fl-inline\">-12\\,\\mathrm{m/s}</span>. Its slope <span class=\"fl-inline\">-6t</span> becomes more negative as time increases.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-03.svg\" width=\"720\" height=\"488\" alt=\"The x velocity stays at 2 meters per second. The y velocity increases linearly to 12, while the z velocity curves down to minus 12. At one second the components are 2, 6 and minus 3.\"></button><figcaption>The slopes give the corresponding accelerations. The dots at <span class=\"fl-inline\">t=1\\,\\mathrm s</span> supply the three components used in the speed calculation.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct velocity (1); correct acceleration (1); units/clear component notation (1).</li><li><b>(b), 3 points:</b> Correct velocity vector (1); correct magnitude setup (1); <i>7.00 m s<sup>−1</sup></i> (1).</li><li><b>(c), 3 points:</b> Correct dot product (1); correct sign (1); valid speed-change interpretation (1).</li><li><b>(d), 3 points:</b> Correct <i>v<sub>x</sub></i> graph (1); correct <i>v<sub>y</sub></i> graph (1); correct signed curved <i>v<sub>z</sub></i> graph and slopes/endpoints (1).</li></ul><p><b>Acceptable alternatives.</b> Differentiate <i>v=√(4+36t<sup>2</sup>+9t<sup>4</sup>)</i> directly at <i>t=1</i>. <b>Common errors.</b> Reporting a negative speed; treating <i>(2,6,-3)</i> as acceleration; assuming any perpendicular-looking components imply <b><i>v</i></b><i>·</i><b><i>a</i></b><i>=0</i>.</p>"
 },
 "FRQ-04": {
  "page": 23,
  "why": "<p><b>(a)</b> After release, the only force is weight <i>m</i><b><i>g</i></b> downward. With <i>+y</i> upward,</p><span class=\"fl-display\">\\sum F_x=0=ma_x,\\quad \\sum F_y=-mg=ma_y</span><p>Thus <i>a<sub>x</sub>=0</i> and <i>a<sub>y</sub>=-g</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-04.svg\" width=\"720\" height=\"442\" alt=\"The projectile follows a parabola. At the highest point the velocity is horizontal. The separate force diagram shows only the weight acting straight down.\"></button><figcaption>At the apex <span class=\"fl-inline\">v_y=0</span> while <span class=\"fl-inline\">a_y=-g</span>. The velocity arrow belongs to the path sketch. The force diagram contains only the weight <span class=\"fl-inline\">mg=4.90\\,\\mathrm N</span>.</figcaption></figure><p><b>(b)</b> Initial components are</p><span class=\"fl-display\">v_{0x}=18.0\\cos40.0^\\circ\\,\\mathrm{m/s}\\approx13.79\\,\\mathrm{m/s}</span><span class=\"fl-display\">v_{0y}=18.0\\sin40.0^\\circ\\,\\mathrm{m/s}\\approx11.57\\,\\mathrm{m/s}</span><p>At the apex <i>v<sub>y</sub>=0</i>, so</p><span class=\"fl-display\">t_\\mathrm{apex}\\approx\\frac{11.57}{9.80}\\,\\mathrm{s}\\approx1.18\\,\\mathrm{s}</span><span class=\"fl-display\">x_\\mathrm{apex}=v_{0x}t_\\mathrm{apex}\\approx16.3\\,\\mathrm{m}</span><p><b>(c)</b> Keep the horizontal launch component constant. Subtract <span class=\"fl-inline\">gt</span> from the upward velocity component, allowing it to become negative after the highest point.</p><span class=\"fl-display\">v_x\\approx13.79\\,\\mathrm{m/s},\\quad  v_y\\approx[11.57-(9.80)(1.50)]\\,\\mathrm{m/s}=-3.13\\,\\mathrm{m/s}</span><p>Therefore <b><i>v</i></b><i>=(13.79</i> <span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>-3.13</i> <span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span><i>) m s<sup>−1</sup></i>.</p><p><b>(d)</b> With quadratic drag,</p><span class=\"fl-display\">\\mathbf F_D=-c|\\mathbf v|\\mathbf v</span><p>Then <i>F<sub>Dx</sub>=-c|</i><b><i>v</i></b><i>|v<sub>x</sub></i> and <i>F<sub>Dy</sub>=-c|</i><b><i>v</i></b><i>|v<sub>y</sub></i>; both depend on the total speed <i>√(v<sub>x</sub><sup>2</sup>+v<sub>y</sub><sup>2</sup>)</i>. Horizontal velocity is no longer constant, ascent/descent symmetry fails, and the two component equations are coupled.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct free-body content (1); correct <i>x</i> equation (1); correct <i>y</i> equation/sign (1).</li><li><b>(b), 3 points:</b> Resolves initial velocity (1); time <i>1.18 s</i> (1); horizontal distance <i>16.3 m</i> (1).</li><li><b>(c), 3 points:</b> Correct constant <i>v<sub>x</sub></i> (1); correct <i>v<sub>y</sub></i> (1); vector with units/sign (1).</li><li><b>(d), 3 points:</b> Identifies drag direction/dependence (1); explains component coupling (1); names a failed ideal conclusion (1).</li></ul><p><b>Acceptable alternatives.</b> Use <i>y(t)</i> to find the apex after completing the square. Linear drag earns conceptual credit if clearly identified as an alternative model. <b>Common errors.</b> Setting acceleration to zero at the apex; adding a \"launch force\" after release; using <i>18 m s<sup>−1</sup></i> as horizontal speed.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> A constant speed eliminates tangential acceleration. The velocity direction rotates at <span class=\"fl-inline\">v/R</span>, so multiplying that angular rate by <span class=\"fl-inline\">v</span> gives the normal acceleration.</p><span class=\"fl-display\">a_r=\\frac{v^2}R=\\frac{(20.0)^2}{80.0}\\,\\mathrm{m/s^2}=5.00\\,\\mathrm{m/s^2}</span><p>directed toward the center.</p><p><b>(b)</b> The vertical forces balance on the level track. The unbalanced horizontal force must supply the inward acceleration from part (a).</p><span class=\"fl-display\">F_r=ma_r=(900)(5.00)\\,\\mathrm{N}=4.50\\times10^3\\,\\mathrm{N}</span><p>inward. On a level road, static friction exerted by the road on the tires can supply this horizontal net force.</p><p><b>(c)</b> The net force turns through only a small angle during this interval. Approximate the impulse by the initial force times the elapsed time.</p><span class=\"fl-display\">|\\Delta \\mathbf p|\\approx F\\Delta t=(4.50\\times10^3)(0.100)\\,\\mathrm{kg\\,m/s}=450\\,\\mathrm{kg\\,m/s}</span><p>Angular speed is <i>ω=v/R=0.250 s<sup>−1</sup></i>, so</p><span class=\"fl-display\">\\Delta\\theta\\approx\\omega\\Delta t=0.0250\\,\\mathrm{rad}</span><p>or <i>1.43°</i>. Consistently, <i>pΔθ=(900)(20.0)(0.0250)=450 kg m s<sup>−1</sup></i>.</p><p>The exact momentum change is the chord of a circle of radius <span class=\"fl-inline\">mv</span> in momentum space. The two equal momenta enclose angle <span class=\"fl-inline\">\\Delta\\theta</span>.</p><span class=\"fl-display\">|\\Delta\\mathbf p|=2mv\\sin(\\Delta\\theta/2).</span><p>At <span class=\"fl-inline\">0.0250</span> radian this gives <span class=\"fl-inline\">449.99\\,\\mathrm{kg\\,m/s}</span> before rounding to the precision of the data. The constant-force estimate replaces the chord by its short arc.</p><p><b>(d)</b> Velocity is tangent; acceleration and net force are radially inward and perpendicular to velocity. Instantaneous power is</p><span class=\"fl-display\">P=\\mathbf F\\cdot \\mathbf v=0</span><p>Thus the ideal net force turns momentum without changing kinetic energy or speed.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-05.svg\" width=\"720\" height=\"464\" alt=\"At the top of a circular track the car moves to the right. Acceleration and net force both point down the radius toward the center.\"></button><figcaption>In this overhead view <span class=\"fl-inline\">\\mathbf a</span> and <span class=\"fl-inline\">\\mathbf F_{\\rm net}</span> have the same direction. Both are perpendicular to the instantaneous velocity, so <span class=\"fl-inline\">\\mathbf F_{\\rm net}\\cdot\\mathbf v=0</span>.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3 points:</b> Formula (1); <i>5.00 m s<sup>−2</sup></i> (1); inward direction (1).</li><li><b>(b), 3 points:</b> Correct force (1); direction (1); plausible static-friction source (1).</li><li><b>(c), 3 points:</b> Momentum change (1); angle <i>0.0250 rad</i> (1); consistent method/units (1).</li><li><b>(d), 3 points:</b> Correct vector geometry (1); dot-product or work argument (1); correct constant-energy interpretation (1).</li></ul><p><b>Acceptable alternatives.</b> Obtain angle from arc length <i>vΔ t=RΔθ</i>. <b>Common errors.</b> Declaring force zero because speed is constant; calling friction necessarily kinetic; pointing force tangent to the circle.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> The data lie close to a straight line with negative slope through a small positive intercept. Using endpoints,</p><span class=\"fl-display\">\\text{slope}\\approx\\frac{-2.39-(+2.45)}{0.200-(-0.200)}\\,\\mathrm{N/m}=-12.1\\,\\mathrm{N/m}</span><p>The force model <span class=\"fl-inline\">F_x=-kx+F_0</span> gives <span class=\"fl-inline\">k\\simeq12.1\\,\\mathrm{N/m}</span>. The endpoints are symmetric in displacement, so averaging their forces cancels the slope term.</p><span class=\"fl-display\">F_0\\simeq\\frac{2.45-2.39}{2}\\,\\mathrm N=0.030\\,\\mathrm N.</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-06.svg\" width=\"720\" height=\"568\" alt=\"Five data points nearly follow a descending line. Subtracting the line through the two endpoints gives residuals of zero, minus 60, zero, minus 40 and zero millinewtons.\"></button><figcaption>The line uses the two outer readings. The lower panel magnifies the differences <span class=\"fl-inline\">F_{\\rm measured}-F_{\\rm line}</span>. Repeated trials would help distinguish scatter from a systematic deviation.</figcaption></figure><p><b>(b)</b> Express the restoring force about equilibrium and equate it to mass times acceleration. The coefficient of <span class=\"fl-inline\">-x</span> in the acceleration gives <span class=\"fl-inline\">\\omega^2</span>.</p><span class=\"fl-display\">mx''=-kx,\\quad  x''=-\\frac km x</span><p>Here <span class=\"fl-inline\">x</span> is measured from the true equilibrium. If all of the offset is physical, that equilibrium lies about <span class=\"fl-inline\">F_0/k=2.48\\,\\mathrm{mm}</span> to the right of the reported origin. A sensor bias alone would leave the physical equilibrium unchanged. In either case the slope gives</p><span class=\"fl-display\">\\omega=\\sqrt{\\frac km}=\\sqrt{\\frac{12.1}{0.750}}\\,\\mathrm{s^{-1}}\\approx4.02\\,\\mathrm{s^{-1}}</span><span class=\"fl-display\">T=\\frac{2\\pi}\\omega\\approx1.56\\,\\mathrm{s}</span><p><b>(c)</b> Extend displacements gradually in both directions, measure repeated force values, plot residuals from the fitted line, and stop before permanent deformation. Curvature, hysteresis, or a slope that changes with range would reject the linear model outside its domain.</p><p><b>(d)</b> The zero reading <span class=\"fl-inline\">0.03\\,\\mathrm N</span> could reflect a calibration offset, an incorrectly placed origin or ordinary noise. An unweighted line fit to all five points gives a slope of <span class=\"fl-inline\">-12.08\\,\\mathrm{N/m}</span> and an intercept of <span class=\"fl-inline\">0.010\\,\\mathrm N</span>. The intercept depends on which readings are used. Repeat the zero measurement to estimate the scatter, then check the unloaded sensor and measure the cart’s resting position independently. Curvature in the residuals can reveal a nonlinear force.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct graph description (1); valid slope calculation (1); <i>k≈12.1 N m<sup>−1</sup></i> (1).</li><li><b>(b), 3 points:</b> Equation (1); <i>ω≈4.02 s<sup>−1</sup></i> (1); <i>T≈1.56 s</i> (1).</li><li><b>(c), 3 points:</b> Extends range safely (1); repeats both signs/data collection (1); states a valid linearity criterion (1).</li><li><b>(d), 3 points:</b> Interprets nonzero intercept (1); one discrimination method (1); second method or residual reasoning (1).</li></ul><p><b>Acceptable alternatives.</b> Least-squares slope and intercept; an oscillation-amplitude test for period dependence. <b>Common errors.</b> Taking <i>k</i> as the signed slope rather than its positive magnitude; using <i>k/m</i> as <i>k</i>; forcing the fit through zero without discussing offset.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Define <i>v=dx/dt</i>:</p><span class=\"fl-display\">\\frac{dx}{dt}=v,\\quad \\frac{dv}{dt}=-4x</span><p>Because <i>a/x</i> has units <i>s<sup>−2</sup></i>, the coefficient is <i>4 s<sup>−2</sup></i>. Thus <i>ω=2 s<sup>−1</sup></i>.</p><p><b>(b)</b> Position alone does not set the state. Two compatible states are</p><span class=\"fl-display\">(x_0,v_0)=(0.20\\,\\mathrm{m},0)</span><p>and</p><span class=\"fl-display\">(x_0,v_0)=(0.20\\,\\mathrm{m},1.00\\,\\mathrm{m/s})</span><p>They have the same initial acceleration <i>-0.80 m s<sup>−2</sup></i> but different trajectories.</p><p><b>(c)</b> For the stated rest release,</p><span class=\"fl-display\">x(t)=0.20\\cos(2t)\\,\\mathrm{m}</span><span class=\"fl-display\">v(t)=-0.40\\sin(2t)\\,\\mathrm{m/s}</span><span class=\"fl-display\">T=\\frac{2\\pi}2\\,\\mathrm{s}=\\pi\\,\\mathrm{s}</span><p><b>(d)</b> Initially <i>a<sub>0</sub>=-4(0.20)=-0.80 m s<sup>−2</sup></i>. Taylor expansion gives</p><span class=\"fl-display\">v(t)=-0.80t+O(t^3)</span><span class=\"fl-display\">x(t)=0.20-\\frac12 (0.80)t^2+O(t^4)=0.20-0.40t^2+O(t^4)</span><p>The restoring force first builds negative velocity; position changes only quadratically because the initial velocity is zero.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Both first-order equations (2); coefficient units or <i>ω</i> interpretation (1).</li><li><b>(b), 3 points:</b> Explains need for velocity (1); gives two distinct states (1); notes different futures or same initial acceleration (1).</li><li><b>(c), 3 points:</b> Correct <i>x(t)</i> (1); <i>v(t)</i> (1); period (1).</li><li><b>(d), 3 points:</b> Initial acceleration (1); correct velocity expansion (1); correct position expansion and interpretation (1).</li></ul><p><b>Acceptable alternatives.</b> Two nonzero initial velocities of opposite signs; phase-space explanation. <b>Common errors.</b> Treating <i>4</i> as <i>ω</i> rather than <i>ω<sup>2</sup></i>; omitting initial velocity; writing a linear position change despite release from rest.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> At <i>n=0</i>, <i>a<sub>0</sub>=-x<sub>0</sub>=-1.000</i>:</p><span class=\"fl-display\">x_1=x_0+v_0\\Delta t=1.000,\\quad  v_1=v_0+a_0\\Delta t=-0.200</span><p>Then <i>a<sub>1</sub>=-x<sub>1</sub>=-1.000</i>:</p><span class=\"fl-display\">x_2=x_1+v_1\\Delta t=1.000-0.040=0.960</span><span class=\"fl-display\">v_2=v_1+a_1\\Delta t=-0.200-0.200=-0.400</span><p><b>(b)</b> At <i>t=0.400</i>,</p><span class=\"fl-display\">x_\\mathrm{exact}=\\cos0.400\\approx0.921061</span><span class=\"fl-display\">v_\\mathrm{exact}=-\\sin0.400\\approx-0.389418</span><p>Signed numerical-minus-exact errors are</p><span class=\"fl-display\">e_x\\approx0.960-0.921061=+0.038939</span><span class=\"fl-display\">e_v\\approx-0.400-(-0.389418)=-0.010582</span><p><b>(c)</b> Use position and velocity from the same step in the energy. Comparing the three values tests whether the update preserves the exact oscillator's constant energy.</p><span class=\"fl-display\">E_0=0.500,\\quad  E_1=\\frac12 (1.000^2+0.200^2)=0.520</span><span class=\"fl-display\">E_2=\\frac12 (0.960^2+0.400^2)=0.5408</span><p>The method creates steadily increasing numerical energy.</p><p><b>(d)</b> Forward Euler is globally first order, so fixed-time error should scale approximately as <i>Δ t</i> when the step is sufficiently small. Repeat with <i>Δ t=0.100</i> and <i>0.050</i>; physical energy cannot depend on numerical resolution, whereas discretization drift should diminish and show an order trend.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> First state (1); correct second acceleration (1); second state (1).</li><li><b>(b), 3 points:</b> Exact reference values (1); signed <i>x</i>-error (1); signed <i>v</i>-error (1).</li><li><b>(c), 3 points:</b> <i>E<sub>0</sub></i> (1); <i>E<sub>1</sub>,E<sub>2</sub></i> (1); correct drift interpretation (1).</li><li><b>(d), 3 points:</b> First-order global scaling (1); valid step-refinement plan (1); distinguishes numerical drift from physics (1).</li></ul><p><b>Acceptable alternatives.</b> Use absolute errors if signs are explicitly defined differently. <b>Common errors.</b> Updating <i>v</i> before <i>x</i> and calling it forward Euler; using <i>a<sub>0</sub></i> for every future step; comparing <i>x<sub>2</sub></i> with the exact value at <i>t=0.2</i>.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> <i>a<sub>0</sub>=-1.000</i>, so</p><span class=\"fl-display\">v_{1/2}=v_0+\\frac12 a_0\\Delta t=-0.100</span><span class=\"fl-display\">x_1=x_0+v_{1/2}\\Delta t=1.000-0.020=0.980</span><p><b>(b)</b> Now <i>a<sub>1</sub>=-x<sub>1</sub>=-0.980</i>:</p><span class=\"fl-display\">v_{3/2}=v_{1/2}+a_1\\Delta t=-0.100-0.196=-0.296</span><span class=\"fl-display\">x_2=x_1+v_{3/2}\\Delta t=0.980-0.0592=0.9208</span><p><b>(c)</b> The initial conditions select <span class=\"fl-inline\">x(t)=\\cos t</span>. Both methods take two steps to reach <span class=\"fl-inline\">t=0.400</span>. For comparison, forward Euler gives <span class=\"fl-inline\">x_2=1.000-0.200^2=0.960</span>. Subtract the same exact value from both estimates.</p><span class=\"fl-display\">x_\\mathrm{exact}=\\cos0.400\\approx0.921061</span><p>so</p><span class=\"fl-display\">e_x\\approx0.9208-0.921061=-2.61\\times10^{-4}</span><p>The preceding forward-Euler calculation's error was <i>+3.89×10<sup>−2</sup></i>, about <i>149</i> times larger in magnitude.</p><p><b>(d)</b> The observed ratio is</p><span class=\"fl-display\">\\frac{0.0120}{0.00310}\\approx3.87</span><p>close to the factor <i>4</i> expected for second order. The leading prediction is</p><span class=\"fl-display\">e_{0.050}\\approx\\frac{0.00310}4=7.75\\times10^{-4}</span><p>The small departure from exactly four can arise from higher-order terms or rounding.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Initialization formula (1); <i>v<sub>1/2</sub>=-0.100</i> (1); <i>x<sub>1</sub>=0.980</i> (1).</li><li><b>(b), 3 points:</b> <i>a<sub>1</sub></i> (1); <i>v<sub>3/2</sub>=-0.296</i> (1); <i>x<sub>2</sub>=0.9208</i> (1).</li><li><b>(c), 3 points:</b> Exact comparison (1); signed error (1); meaningful comparison with Euler (1).</li><li><b>(d), 3 points:</b> Ratio calculation (1); second-order assessment (1); predicted <i>7.75×10<sup>−4</sup></i> (1).</li></ul><p><b>Acceptable alternatives.</b> \"About <i>8×10<sup>−4</sup></i>\" with a correct order argument. <b>Common errors.</b> Advancing a half-step velocity by only half a step after initialization; comparing <i>v<sub>3/2</sub></i> with <i>v(0.4)</i>; claiming the smaller error proves exactness.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> Program A stores <i>x<sub>n</sub></i> and <i>v<sub>n</sub></i> at the same full time and uses both beginning-of-step values:</p><span class=\"fl-display\">x_{n+1}=x_n+v_n\\Delta t,\\quad  v_{n+1}=v_n+a_n\\Delta t</span><p>Program B stores <i>x<sub>n</sub></i> at full times and <i>v<sub>n+1/2</sub></i> at half times, interleaving drift and acceleration updates.</p><p><b>(b)</b> Forward Euler generally increases the phase-space radius and creates secular energy growth for an undamped oscillator. The staggered method usually produces small bounded energy oscillations around a nearby value for a stable step. Neither is exactly error-free.</p><p><b>(c)</b> Use identical initial conditions, force evaluation, duration, floating-point precision, and a sequence of equal step sizes. Record maximum and final relative energy error, phase error per period, amplitude drift, trajectory error against the exact solution, computational cost, and convergence ratios. Comparing only runtime or one final coordinate would be incomplete.</p><p><b>(d)</b> Numerical conservation verifies behavior for the equation implemented. A real spring may have drag, nonlinear stiffness, hysteresis, finite spring mass, imperfect tracking, or time-varying parameters. A structure-preserving solver can accurately integrate the wrong physical law.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct full-time Euler storage (1); correct staggered storage (1); clear update distinction (1).</li><li><b>(b), 3 points:</b> Euler drift prediction (1); staggered bounded behavior (1); avoids claiming exact conservation (1).</li><li><b>(c), 3 points:</b> Fair controls (1); at least three useful diagnostics (1); step sequence/cost or exact-reference comparison (1).</li><li><b>(d), 3 points:</b> Separates verification from validation (1); names two real effects (1); explains why conservation is insufficient (1).</li></ul><p><b>Acceptable alternatives.</b> Velocity-Verlet as an equivalent time-centered comparison. <b>Common errors.</b> Calling both methods the same because they use <i>aΔ t</i>; treating a small <i>Δ t</i> as validation; evaluating methods with different force laws.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> With <i>r=|</i><b><i>r</i></b><i>|</i> and outward <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>=</i><b><i>r</i></b><i>/r</i>, attraction gives</p><span class=\"fl-display\">\\mathbf F=-\\frac{GMm}{r^2}\\hat{\\mathbf r}=-\\frac{GMm}{r^3}\\mathbf r</span><p>After dividing by <i>m</i>,</p><span class=\"fl-display\">a_x=-\\frac{\\mu x}{r^3},\\quad  a_y=-\\frac{\\mu y}{r^3},\\quad  a_z=-\\frac{\\mu z}{r^3},\\quad  \\mu=GM</span><p><b>(b)</b> <i>[μ]=m<sup>3</sup> s<sup>−2</sup></i>, so</p><span class=\"fl-display\">\\left[\\frac{\\mu x}{r^3}\\right]=\\mathrm{m/s^2}</span><p>Also,</p><span class=\"fl-display\">|\\mathbf a|=\\frac{\\mu}{r^3}\\sqrt{x^2+y^2+z^2}=\\frac{\\mu}{r^2}</span><p><b>(c)</b> Compute the common distance to the attracting mass before resolving the acceleration. The negative second coordinate contributes positively to <span class=\"fl-inline\">r^2</span>.</p><span class=\"fl-display\">r=\\sqrt{2^2+(-1)^2+2^2}\\times10^7\\,\\mathrm{m}=3.00\\times10^7\\,\\mathrm{m}</span><p>Multiply each position component by <span class=\"fl-inline\">-\\mu/r^3=-1.48148\\times10^{-8}\\,\\mathrm{s^{-2}}</span>. The acceleration therefore has a positive <span class=\"fl-inline\">y</span> component.</p><span class=\"fl-display\">(a_x,a_y,a_z)\\approx(-0.296,+0.148,-0.296)\\,\\mathrm{m/s^2}</span><p>The magnitude is <i>0.444 m s<sup>−2</sup></i>.</p><p><b>(d)</b> The proposed <i>-μ x/r<sup>2</sup></i> has units <i>m<sup>2</sup> s<sup>−2</sup></i>, not acceleration. Recombined as a vector, its magnitude would be <i>μ/r</i>, an inverse-first-power field. It omits the <i>1/r</i> from the radial unit vector.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct inward vector force (1); converts <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span> (1); all component accelerations (1).</li><li><b>(b), 3 points:</b> <i>μ</i> dimensions (1); component dimensions (1); magnitude proof (1).</li><li><b>(c), 3 points:</b> Radius (1); three signed components (1); units/magnitude check (1).</li><li><b>(d), 3 points:</b> Dimensional fault (1); wrong magnitude law (1); geometric source of missing factor (1).</li></ul><p><b>Acceptable alternatives.</b> Scientific notation rounded to three significant figures. <b>Common errors.</b> Using <i>r=5×10<sup>7</sup> m</i>; making <i>a<sub>y</sub></i> negative despite <i>y&lt;0</i>; retaining test mass in acceleration.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">\\mu=1</span> the acceleration is <span class=\"fl-inline\">-\\mathbf r/r^3</span>. Compute it at the initial position, then apply it for half a time step to center the velocity in the first interval.</p><span class=\"fl-display\">r_0=0.500,\\quad  r_0^{-3}=8.000</span><span class=\"fl-display\">(a_{x0},a_{y0})=(-4.000,0)</span><p>Initialize:</p><span class=\"fl-display\">v_{x,1/2}=0+\\frac12(-4.000)(0.100)=-0.200</span><span class=\"fl-display\">v_{y,1/2}=1.630+\\frac12 (0)(0.100)=1.630</span><p><b>(b)</b> Advance both position components with that same half-step velocity. Recalculate the radius at the new point before evaluating either force component.</p><span class=\"fl-display\">(x_1,y_1)=(0.500,0)+0.100(-0.200,1.630)=(0.480,0.163)</span><span class=\"fl-display\">r_1=\\sqrt{0.480^2+0.163^2}\\approx0.5069,\\quad  r_1^{-3}\\approx7.677</span><span class=\"fl-display\">(a_{x1},a_{y1})\\approx-7.677(0.480,0.163)\\approx(-3.685,-1.251)</span><p><b>(c)</b> The velocity samples are now a full step apart. Use the acceleration at the intervening position to update both components before advancing the position again.</p><span class=\"fl-display\">(v_{x,3/2},v_{y,3/2})\\approx(-0.200,1.630)+0.100(-3.685,-1.251)</span><span class=\"fl-display\">(v_{x,3/2},v_{y,3/2})\\approx(-0.5685,1.5049)</span><p>Therefore</p><span class=\"fl-display\">(x_2,y_2)\\approx(0.480,0.163)+0.100(-0.5685,1.5049)\\approx(0.4232,0.3135)</span><p><b>(d)</b> The points move initially upward and increasingly left. At the first point acceleration is leftward; once <i>y&gt;0</i>, acceleration points down and left toward the origin, turning the velocity. Repeating with <i>Δ t=0.050</i> and comparing the positions, energy, and angular momentum is a convergence test.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-12.svg\" width=\"720\" height=\"508\" alt=\"The three successive positions move up and left. At each marked point an acceleration arrow aims at the origin, turning progressively downward and shortening as the radius grows.\"></button><figcaption>Positions use the same scale on both axes. Gold arrows use a separate, common acceleration scale. Extending each arrow leads back to the force center.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3 points:</b> Radius/reciprocal cube (1); acceleration (1); both initialized half-step velocities (1).</li><li><b>(b), 3 points:</b> First position (1); <i>r<sub>1</sub></i> (1); both accelerations (1).</li><li><b>(c), 3 points:</b> Both new half-step velocities (1); <i>x<sub>2</sub></i> (1); <i>y<sub>2</sub></i> (1).</li><li><b>(d), 3 points:</b> Correct path sketch/description (1); inward-force turning explanation (1); valid convergence check (1).</li></ul><p><b>Acceptable alternatives.</b> Rounding matching the lecture table: <i>(0.423,0.313)</i>. <b>Common errors.</b> Using <i>1/r<sup>2</sup></i> directly in each component; updating positions with full-step initial velocity; pointing <i>a<sub>y</sub></i> upward at <i>y&gt;0</i>.</p>"
 },
 "FRQ-13": {
  "page": 35,
  "why": "<p><b>(a)</b> Require the inward gravitational acceleration <span class=\"fl-inline\">\\mu/r^2</span> to equal <span class=\"fl-inline\">v_c^2/r</span>. One circumference at the resulting speed gives the circular period.</p><span class=\"fl-display\">v_c=\\sqrt{\\frac\\mu r}=\\sqrt{\\frac{3.20\\times10^{14}}{8.00\\times10^6}}\\,\\mathrm{m/s}\\approx6.32\\times10^3\\,\\mathrm{m/s}</span><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{r^3}\\mu}\\approx7.95\\times10^3\\,\\mathrm{s}\\approx132\\,\\mathrm{min}</span><p><b>(b)</b> Escape has zero specific energy:</p><span class=\"fl-display\">0=\\frac12 v_e^2-\\frac\\mu r\\implies v_e=\\sqrt{\\frac{2\\mu}r}=\\sqrt2\\,v_c\\approx8.94\\,\\mathrm{km/s}</span><p><b>(c)</b> For a tangential launch the radial speed is zero at launch. In the ideal point-mass model, <span class=\"fl-inline\">5.00\\,\\mathrm{km/s}</span> is below the circular speed, so the launch is at the apoapsis of an ellipse. At <span class=\"fl-inline\">6.50\\,\\mathrm{km/s}</span> the speed lies between circular and escape speeds, so the launch is at periapsis of a different ellipse. A physical surface could interrupt either orbit. At <span class=\"fl-inline\">9.50\\,\\mathrm{km/s}</span> the specific energy is positive and the orbit is hyperbolic. No listed case is circular or parabolic.</p><p><b>(d)</b> Evaluate the specific mechanical energy at every time step using the speed and radius from that same step.</p><span class=\"fl-display\">\\varepsilon_n=\\frac12 v_n^2-\\frac\\mu{r_n}</span><p>The three initial values are <span class=\"fl-inline\">-27.5</span>, <span class=\"fl-inline\">-18.875</span> and <span class=\"fl-inline\">+5.125</span> in <span class=\"fl-inline\">\\mathrm{km^2/s^2}</span>. In a conservative simulation compare the drift with the initial distance from zero energy. If the drift can change the sign, the computed orbit class is unreliable. Reduce the time step and check convergence before interpreting an apparent escape.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Circular speed (1); period formula/calculation (1); units/conversion (1).</li><li><b>(b), 3 points:</b> Energy derivation (1); <i>√(2)</i> relation (1); <i>8.94 km s<sup>−1</sup></i> (1).</li><li><b>(c), 3 points:</b> Correct classification of all three, one point each.</li><li><b>(d), 3 points:</b> Defines energy diagnostic (1); explains sign transition (1); proposes refinement/method check (1).</li></ul><p><b>Acceptable alternatives.</b> Classify by direct computation of <i>ε</i>. <b>Common errors.</b> Treating <i>5.00 km s<sup>−1</sup></i> as a circular orbit at a smaller speed; forgetting tangential direction; using escape speed <i>2v<sub>c</sub></i>.</p>"
 },
 "FRQ-14": {
  "page": 36,
  "why": "<p><b>(a)</b> Test the moment of the force about the specified origin. Its line of action passes through that origin for either sign of <span class=\"fl-inline\">f(r)</span>.</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times \\mathbf F=\\mathbf r\\times f(r)\\hat{\\mathbf r}=\\mathbf0</span><p>because the vectors are parallel or antiparallel. Hence</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\boldsymbol\\tau=\\mathbf0</span><p>so <b><i>L</i></b> is constant.</p><p><b>(b)</b> In a short time, the swept triangular area is</p><span class=\"fl-display\">dA=\\frac12 |\\mathbf r\\times d\\mathbf r|=\\frac12 |\\mathbf r\\times \\mathbf v|\\,dt</span><p>Writing <i>h=|</i><b><i>r</i></b><i>×</i><b><i>v</i></b><i>|=L/m</i>,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac h2</span><p>which is constant.</p><p><b>(c)</b> At periapsis and apoapsis, angular momentum per mass gives</p><span class=\"fl-display\">r_pv_p=r_av_a</span><p>Since <i>r<sub>a</sub>=4r<sub>p</sub></i>,</p><span class=\"fl-display\">\\frac{v_a}{v_p}=\\frac{r_p}{r_a}=\\frac14</span><p><b>(d)</b> For equal time intervals, compute polygonal triangle areas</p><span class=\"fl-display\">\\Delta A_n\\approx\\frac12 |x_ny_{n+1}-y_nx_{n+1}|</span><p>Plot <i>Δ A<sub>n</sub>/Δ t</i> versus time. It should be nearly constant. Finite chords rather than the smooth arc introduce truncation error; step halving should reduce the scatter systematically.</p><p>The triangle uses the chord between measured positions. For a smooth central force, expand the endpoint of one step.</p><span class=\"fl-display\">\\mathbf r(t+\\Delta t)=\\mathbf r+\\mathbf v\\Delta t+\\tfrac12\\mathbf a\\Delta t^2+O(\\Delta t^3).</span><p>Cross with <span class=\"fl-inline\">\\mathbf r</span>. The first term vanishes and the acceleration is radial, so its term vanishes too. After dividing by <span class=\"fl-inline\">2\\Delta t</span>, the area rate has an error of order <span class=\"fl-inline\">\\Delta t^2</span>. For sufficiently small steps, halving the interval reduces the leading error by about a factor of four.</p><p>For example, use an inverse-square orbit with <span class=\"fl-inline\">r_a/r_p=4</span>. The fastest motion occurs near periapsis. With 32 equal time steps the largest shortfall is about <span class=\"fl-inline\">8.49\\%</span>. With 64 it is about <span class=\"fl-inline\">2.40\\%</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-09-14.svg\" width=\"720\" height=\"485\" alt=\"The ratio of the triangle estimate to the true area rate falls near periapsis. With 32 equal steps the lowest ratio is 0.915. With 64 steps the lowest ratio improves to 0.976.\"></button><figcaption>One Kepler orbit with <span class=\"fl-inline\">r_a=4r_p</span> starts and ends at periapsis. Each point represents an interval midpoint. Shorter steps bring the triangle estimate closer to the true rate near both ends.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3 points:</b> Torque expression (1); zero from central geometry (1); angular-momentum conclusion (1).</li><li><b>(b), 3 points:</b> Area geometry (1); derives <i>h/2</i> (1); constancy statement (1).</li><li><b>(c), 3 points:</b> Conservation relation (1); substitution <i>r<sub>a</sub>=4r<sub>p</sub></i> (1); ratio <i>1/4</i> (1).</li><li><b>(d), 3 points:</b> Valid discrete-area calculation (1); appropriate graph/test (1); finite-step/refinement discussion (1).</li></ul><p><b>Acceptable alternatives.</b> Cross products of successive radius vectors or numerical <span class=\"fl-inline\">L_z=xv_y-yv_x</span>. <b>Common errors.</b> Assuming equal areas means equal arc lengths; using energy rather than angular momentum for the ratio; claiming force magnitude is constant.</p>"
 },
 "FRQ-15": {
  "page": 37,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">r_M+r_m=r</span> and place the barycenter between the bodies. From <i>Mr<sub>M</sub>=mr<sub>m</sub></i>,</p><span class=\"fl-display\">r_M=\\frac m{M+m}r=\\frac{0.010}{1.010}r\\approx0.00990r</span><span class=\"fl-display\">r_m=\\frac M{M+m}r=\\frac1{1.010}r\\approx0.99010r</span><p><b>(b)</b> The interaction forces have equal magnitudes. Divide by each body's own mass to compare the accelerations they produce.</p><span class=\"fl-display\">a_M=\\frac{Gm}{r^2},\\quad  a_m=\\frac{GM}{r^2}</span><p>so</p><span class=\"fl-display\">\\frac{a_M}{a_m}=\\frac mM=0.010</span><p>The star moves only one percent as strongly in acceleration and around a much smaller barycentric radius, so fixing it may give a useful planet trajectory. It is not exact because the planet exerts force and total momentum must remain conserved.</p><p><b>(c)</b> Sum the pairwise attractions on body <span class=\"fl-inline\">i</span> and divide by its mass. Each term must point from <span class=\"fl-inline\">i</span> toward the corresponding source, and the sum must exclude the body itself.</p><span class=\"fl-display\">\\mathbf a_i=-G\\sum_{j=1,\\,j\\ne i}^N m_j\\frac{\\mathbf r_i-\\mathbf r_j}{|\\mathbf r_i-\\mathbf r_j|^3}</span><p>The accelerated body's mass <i>m<sub>i</sub></i> cancels, but every source mass <i>m<sub>j</sub></i> remains and affects body <i>i</i>.</p><p><b>(d)</b> At one full time <i>t<sub>n</sub></i>, compute all separations and all <b><i>a</i></b><i><sub>i,n</sub></i> from the stored <b><i>r</i></b><i><sub>i,n</sub></i>. Use them to update all half-step velocities, then use those velocities to update all positions. Do not overwrite a position until all accelerations are stored. Sequential overwriting mixes <i>t<sub>n</sub></i> and <i>t<sub>n+1</sub></i>, breaks permutation symmetry, and makes results depend on body ordering.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Barycenter relation (1); star distance (1); planet distance (1).</li><li><b>(b), 3 points:</b> Both acceleration expressions (1); ratio <i>0.010</i> (1); approximation explanation (1).</li><li><b>(c), 3 points:</b> Correct vector sum and exclusion <i>j=i</i> (1); correct separation power/sign (1); explains mass cancellation/source masses (1).</li><li><b>(d), 3 points:</b> Common-time acceleration stage (1); proper staggered update stage (1); explains mixed-time/order error (1).</li></ul><p><b>Acceptable alternatives.</b> Opposite separation-vector convention with algebraically equivalent sign. <b>Common errors.</b> Placing the star farther from the barycenter; canceling all masses; using each body's newly updated position immediately.</p>"
 },
 "FRQ-16": {
  "page": 38,
  "why": "<p><b>(a)</b> Subtract the average velocity over the interval just before each sample from that just after it. Their midpoints are one time step apart, so dividing by that time step gives the centered second difference.</p><span class=\"fl-display\">a_n\\approx\\frac{x_{n+1}-2x_n+x_{n-1}}{(0.100\\,\\mathrm{s})^2}</span><p>At <i>t=0.1 s</i>,</p><span class=\"fl-display\">a_1=\\frac{0.1608-2(0.1901)+0.2000}{0.0100}\\,\\mathrm{m/s^2}=-1.94\\,\\mathrm{m/s^2}</span><p>Similarly,</p><span class=\"fl-display\">a_2=\\frac{0.1134-2(0.1608)+0.1901}{0.0100}\\,\\mathrm{m/s^2}=-1.81\\,\\mathrm{m/s^2}</span><span class=\"fl-display\">a_3=\\frac{0.0502-2(0.1134)+0.1608}{0.0100}\\,\\mathrm{m/s^2}=-1.58\\,\\mathrm{m/s^2}</span><p><b>(b)</b> Multiplying by <i>1.20 kg</i> gives forces</p><span class=\"fl-display\">(F_1,F_2,F_3)=(-2.328,-2.172,-1.896)\\,\\mathrm{N}</span><p>The force is negative at positive <i>x</i>, consistent with a restoring law. Individual <i>-F/x</i> estimates are approximately <i>12.25,13.51,16.72 N m<sup>−1</sup></i>. A least-squares line through the origin for these three noisy derivative estimates gives about</p><span class=\"fl-display\">k=-\\frac{\\sum_i x_i F_i}{\\sum_i x_i^2}\\approx13.5\\,\\mathrm{N/m}</span><p>To get this estimate, minimize the sum of the squared differences between the measured forces and −kx. Differentiating with respect to k and setting the derivative to zero gives the ratio above. The rising estimates from the three individual points are a reason to check for systematic error before claiming a linear law.</p><p><b>(c)</b> With independent position bounds <i>δ x=0.0010 m</i>, a conservative numerator bound is</p><span class=\"fl-display\">\\delta(x_{n+1}-2x_n+x_{n-1})\\le(1+2+1)\\delta x=0.0040\\,\\mathrm{m}</span><p>Therefore <i>δ a≤0.0040/0.0100=0.40 m s<sup>−2</sup></i> and <i>δ F≤0.48 N</i>. Differentiation twice amplifies noise by <i>1/(Δ t)<sup>2</sup></i>.</p><p><b>(d)</b> Fit the complete measured trajectory directly to the solution of <i>x''=-(k/m)x</i>, or collect many faster, repeated, independently calibrated observations and use a smoothed regression with uncertainty propagation. Track friction, a tilted track, air drag, or sensor offset could confound the inferred spring law.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Centered formula (1); first two accelerations (1); third acceleration and units (1).</li><li><b>(b), 3 points:</b> Forces (1); restoring-law assessment (1); reasonable <i>k</i> estimate with spread noted (1).</li><li><b>(c), 3 points:</b> Correct coefficient-weighted position bound (1); acceleration/force bound (1); noise-amplification explanation (1).</li><li><b>(d), 3 points:</b> Robust alternative method (1); uncertainty/repetition idea (1); identifies confounding force (1).</li></ul><p><b>Acceptable alternatives.</b> Report <i>k</i> in the approximate range <i>13</i>-<i>14 N m<sup>−1</sup></i> from a justified fit; statistical root-sum-square uncertainty instead of the conservative bound. <b>Common errors.</b> Omitting the factor <i>2</i> on <i>x<sub>n</sub></i>'s uncertainty; using first differences as acceleration; declaring nonlinearity certain despite large derivative uncertainty.</p>"
 },
 "FRQ-17": {
  "page": 40,
  "why": "<p><b>(a)</b> At surface <i>g<sub>0</sub>=GM/R<sup>2</sup></i>. At height <i>h</i>,</p><span class=\"fl-display\">g(h)=\\frac{GM}{(R+h)^2}</span><p>Dividing,</p><span class=\"fl-display\">\\frac{g(h)}{g_0}=\\frac{GM/(R+h)^2}{GM/R^2}=\\left(\\frac R{R+h}\\right)^2</span><p><b>(b)</b> At <i>h=10.0 km</i>,</p><span class=\"fl-display\">\\frac{g}{g_0}\\approx0.996868</span><p>a decrease of <i>0.313%</i>, with <i>g≈9.779 m s<sup>−2</sup></i>. At <i>h=400 km</i>,</p><span class=\"fl-display\">\\frac{g}{g_0}\\approx0.885323</span><p>a decrease of <i>11.47%</i>, with <i>g≈8.685 m s<sup>−2</sup></i>.</p><p><b>(c)</b> Constant <i>g<sub>0</sub></i> uses an acceleration larger than the actual value at altitude. For a high fall with otherwise matching assumptions, it predicts speed accumulating too rapidly and therefore a fall time that is too short. The discrepancy shrinks as the body approaches the surface.</p><p><b>(d)</b> Use a calibrated gravimeter or track a freely falling test mass at multiple altitudes, with synchronized clocks and precise altitude determination; fit the measurements to <i>GM/(R+h)<sup>2</sup></i> and to a constant model. Limitations include atmospheric drag, platform acceleration, Earth rotation, local mass anomalies, altitude uncertainty, and sensor drift. These are physical or measurement issues, not cured by a smaller numerical integration step.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Both field expressions (1); ratio algebra (1); correct squared ratio (1).</li><li><b>(b), 3 points:</b> <i>10 km</i> decrease (1); <i>400 km</i> decrease (1); reasonable values/units (1).</li><li><b>(c), 3 points:</b> Identifies constant <i>g<sub>0</sub></i> as too large aloft (1); predicts too-short time (1); physical explanation (1).</li><li><b>(d), 3 points:</b> Viable measurement (1); comparison/fitting plan (1); two meaningful limitations including a nonnumerical one (1).</li></ul><p><b>Acceptable alternatives.</b> Orbital-period measurements or pendulum comparisons with corrections. <b>Common errors.</b> Using <i>R/h</i> instead of <i>R/(R+h)</i>; claiming <i>g</i> rises with altitude; treating percentage change as numerical-method error.</p>"
 },
 "FRQ-18": {
  "page": 41,
  "why": "<p><b>(a)</b> In point-mass gravity, <i>a=μ/r<sup>2</sup></i>. Near closest approach, both acceleration magnitude and its direction change on a much shorter timescale than far away. A <i>600 s</i> drift can cross a region of strong curvature while sampling the force too sparsely, producing large truncation error or even a false collision/escape.</p><p><b>(b)</b> One option is to require</p><span class=\"fl-display\">\\Delta t&lt;\\eta\\sqrt{\\frac{r^3}{\\mu}}</span><p>for a small dimensionless <i>η</i>, since <i>√(r<sup>3</sup>/μ)</i> is a local orbital timescale. Better, use an embedded pair or step doubling: compare one full step with two half steps, reject the step if normalized position/velocity error exceeds tolerance, and choose a smaller next step. Impose minimum and maximum changes to avoid abrupt oscillations in step size.</p><p><b>(c)</b> Report: (1) closest-approach distance and its change under tolerance tightening; (2) relative energy and angular-momentum error before and after encounter; (3) rejected-step count/minimum step or estimated local error; and optionally outgoing asymptote/deflection-angle convergence. Closest distance tests the high-force region, invariants expose numerical corruption, and solver statistics show whether the algorithm actually resolved the encounter.</p><p><b>(d)</b> Point masses ignore collision and finite radii, and may omit nonspherical gravity, tides, atmosphere, fragmentation, or relativity. If separation approaches a body's radius, the physical model-not only the discretization-is inadequate. Smaller <i>Δ t</i> converges more accurately to the singular or incomplete point-mass equation; it does not add missing physics.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Invokes inverse-square growth (1); notes direction/timescale change (1); connects to fixed-step error (1).</li><li><b>(b), 3 points:</b> Valid adaptive criterion (1); accept/reject or safety logic (1); connects criterion to local accuracy/dynamics (1).</li><li><b>(c), 3 points:</b> Three diagnostics (1); explains first two (1); explains third/convergence use (1).</li><li><b>(d), 3 points:</b> Two physical limitations (2); clearly explains why step reduction cannot fix them (1).</li></ul><p><b>Acceptable alternatives.</b> Curvature-based step control, acceleration fractional-change bounds, or a documented high-order adaptive integrator. <b>Common errors.</b> Assuming conservation alone guarantees an accurate encounter; using a smaller step only after passing periapsis; silently softening gravity and calling it the same model.</p>"
 },
 "FRQ-19": {
  "page": 42,
  "why": "<p><b>(a)</b> Shared features include a state of positions and velocities at an epoch, differential equations that map forces to accelerations, and numerical integration to propagate the state. Both require parameters, reference coordinates, and checks against known behavior.</p><p><b>(b)</b> Precision work includes: (1) mutual <i>N</i>-body perturbations rather than a fixed Sun; (2) relativistic equations/corrections and finite-body effects where required; (3) standardized reference frames and relativistic time scales; (4) estimation of initial states and parameters by fitting ground- and space-based observations; and often asteroid perturbations, lunar rotation/interior terms, radiation effects, and detailed data calibration.</p><p><b>(c)</b> Numerical error: a coarse step shifts computed periapsis. Parameter/state uncertainty: imperfectly measured initial velocity produces a family of future positions. Model error: omitting Jupiter's perturbation or relativity produces systematic residuals even after the integrator converges. These sources demand different remedies-refinement, better observations/estimation, and richer physics respectively.</p><p><b>(d)</b> Split observations into estimation and validation sets. Fit state and parameters on the first set, propagate with documented force model and numerical tolerances, predict the withheld observations, and inspect normalized residuals versus time, geometry, and instrument. Repeat with tighter tolerances and plausible alternative models. A small residual supports adequacy within the tested domain but does not prove uniqueness because different parameter/model combinations can fit finite noisy data.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Three genuine shared features, one point each.</li><li><b>(b), 3 points:</b> At least four refinements spanning dynamics, standards, and observations (2); explains their purpose (1).</li><li><b>(c), 3 points:</b> Correct example of each error class, one point each.</li><li><b>(d), 3 points:</b> Estimation/withheld-validation design (1); residual and numerical checks (1); avoids uniqueness overclaim (1).</li></ul><p><b>Acceptable alternatives.</b> Cross-validation over time spans, spacecraft ranging, or Bayesian uncertainty propagation. <b>Common errors.</b> Saying modern ephemerides replace dynamics with tables; conflating parameter uncertainty with time-step error; claiming fit residuals alone prove the law.</p>"
 },
 "FRQ-20": {
  "page": 43,
  "why": "<p><b>(a)</b> In the plane, <i>r=√(x<sup>2</sup>+y<sup>2</sup>)</i>, so</p><span class=\"fl-display\">a_x=-K\\frac x{r^{n+1}},\\quad  a_y=-K\\frac y{r^{n+1}}</span><p>Because <i>a=K/r<sup>n</sup></i>,</p><span class=\"fl-display\">[K]=\\mathrm{L}^{n+1}\\mathrm T^{-2}</span><p>The force is radial, so</p><span class=\"fl-display\">\\mathbf r\\times m\\mathbf a=\\mathbf0</span><p>for every exponent <i>n</i>; angular momentum conservation alone cannot identify <i>n</i>.</p><p><b>(b)</b> For trial <i>(n,K)</i>, integrate the component equations from the measured initial state to every observation time. Interpolate only with documented accuracy, compute position residuals weighted by measurement covariance, and minimize a statistic such as</p><span class=\"fl-display\">\\mathbf e_k=\\mathbf r_{k,\\mathrm{obs}}-\\mathbf r_{k,\\mathrm{model}},\\quad  \\chi^2(n,K)=\\sum_k \\mathbf e_k^T C_k^{-1}\\mathbf e_k</span><p>Jointly fit uncertain initial-state components if necessary rather than pretending they are exact.</p><p><b>(c)</b> Repeat fits with smaller time steps/tighter tolerances and demonstrate parameter convergence. Monitor angular momentum as an invariant and energy for each time-independent trial law. Plot normalized residuals for systematic time/radius patterns. Propagate measurement and initial-state uncertainty through covariance sampling or Monte Carlo trials; report confidence regions and correlation between <i>n</i> and <i>K</i>. Test the fitting code on synthetic data with known parameters.</p><p><b>(d)</b> A local, finite-radius data set can make several laws nearly indistinguishable; unmodeled bodies, drag, or calibration bias can shift the fitted exponent. An <i>n≈2</i> result supports an inverse-square effective field over the tested conditions but does not establish universality. Further tests include measurements over a much wider radius range, changing test-body mass/composition, independently modeling perturbing bodies, using a second central source, or predicting withheld future data.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Both components (1); correct dimensions of <i>K</i> (1); zero-torque proof for any <i>n</i> (1).</li><li><b>(b), 3 points:</b> Trial integration from initial state (1); uncertainty-weighted residual objective (1); parameter/initial-state estimation strategy (1).</li><li><b>(c), 3 points:</b> Numerical convergence check (1); invariant/residual checks (1); uncertainty propagation or synthetic recovery (1).</li><li><b>(d), 3 points:</b> Explains nonuniqueness/limited domain (1); first discriminating test (1); second independent test (1).</li></ul><p><b>Acceptable alternatives.</b> Bayesian posterior inference, acceleration-level fitting if derivative uncertainty is correctly modeled, or direct orbit-shape fitting with justified assumptions. <b>Common errors.</b> Writing denominator <i>r<sup>n</sup></i> in each component and thereby changing the stated magnitude; using angular momentum to distinguish exponents even though every central law conserves it; treating a best fit as proof without uncertainty or model comparison.</p>"
 }
});
