
addLessons('mechanics', 1, String.raw`
# Coordinates, units and vector operations
Describe a ball’s motion by assigning a coordinate to its center at every instant. A useful description begins with a reference frame, an origin, positive directions, a clock and units. The laws we derive will tell us which coordinates change and how fast.
^ Normalizing a vector in three dimensions
A direction must be independent of the length unit used to measure a displacement. Divide each component by the same **positive magnitude**. For a displacement $(2,-3,6)$ m the magnitude is $\sqrt{4+9+36}=7$ m. The normalized vector is
= \hat u=\left(\frac27,-\frac37,\frac67\right).
Its components have no units, and their squares add to $(4+9+36)/49=1$. Writing the original displacement in centimeters multiplies every component and the length by 100, leaving $\hat u$ unchanged. A zero vector cannot be normalized in this way because it has no unique direction.
## Represent a physical vector
A scalar, such as mass or elapsed time, has no spatial direction. A vector, such as displacement, carries direction. In fixed perpendicular axes, unit vectors $\hat{\imath},\hat{\jmath},\hat k$ have length one and indicate positive $x,y,z$. A position vector and its length are
= \vec r=x\hat{\imath}+y\hat{\jmath}+z\hat k,\qquad r=\sqrt{x^2+y^2+z^2}.
The components can be negative. A length is nonnegative. Divide a nonzero vector by its length to get a unit vector in its direction. A displacement from $(1,2)$ m to $(4,6)$ m is $(3,4)$ m, of length 5 m, so its direction is $0.60\hat{\imath}+0.80\hat{\jmath}$.
When an angle is measured counterclockwise from $+x$, the components of a planar vector of magnitude $A$ are $A\cos\theta$ and $A\sin\theta$. To recover the angle from components, check the quadrant as well as the tangent ratio. Add or subtract vectors one component at a time.
~ components
## Measure parallel and perpendicular parts
Project $\vec A$ onto the direction $\hat u$. The signed component is $A\cos\phi$, where $\phi$ is the angle between them. The dot product combines the same projection with the other vector’s magnitude.
= \vec A\cdot\vec B=AB\cos\phi=A_xB_x+A_yB_y+A_zB_z
The component formula follows because matching basis directions have dot product one and perpendicular ones zero. With a unit vector $\hat u$, the vector projection is $(\vec A\cdot\hat u)\hat u$. Subtract that from $\vec A$ to find the perpendicular vector. Work will use this parallel projection. Torque will use the perpendicular part.
## Prove that the two parts recombine
Call the signed projection $s=\vec A\cdot\hat u$. Define the remainder $\vec R=\vec A-s\hat u$. To test whether any of the original parallel component remains, project the remainder again.
= \vec R\cdot\hat u=s-s(\hat u\cdot\hat u)=s-s=0
This works because $\hat u$ has length one. If the direction is supplied as $\vec B$, first divide by $B$ to make it a unit vector. Equivalently the parallel vector is $(\vec A\cdot\vec B)\vec B/B^2$. The perpendicular vector and parallel vector form a right triangle, so their squared magnitudes must add to $A^2$. Use that independent check after changing axes.
## Check dimensions
Use meters, kilograms and seconds consistently. If $x(t)=at^2+bt+c$ is a position, each term has length units, so $a,b,c$ have units m/s², m/s and m. A coefficient’s units reveal its role but do not establish its numerical factor.
@ Separate motion along a ramp from sideways motion
The uphill direction of a ramp is parallel to the displacement from $(1,2,0)$ m to $(4,2,4)$ m. A small object leaves the ramp with velocity $(6,3,2)$ m/s. Find its signed speed component along the uphill direction and the entire perpendicular velocity vector.
Coordinate triples label components in the $x,y,z$ directions. First subtract endpoint positions to obtain a direction. Divide by its length so a projection onto it will retain the correct units.
**Make a unit vector.** The uphill displacement is $(3,0,4)$ m, of length $\sqrt{3^2+4^2}=5$ m. Its normalized direction is $\hat u=(3/5,0,4/5)$.
**Measure the component.** The dot product with a unit vector gives a signed projection because $\vec v\cdot\hat u=|\vec v|\cos\phi$, where $\phi$ is the angle to uphill.
= v_\parallel={6(3/5)+3(0)+2(4/5)}=5.2\ \mathrm{m/s}
Multiplying that scalar by $\hat u$ restores direction. The parallel vector is $(3.12,0,4.16)$ m/s. Subtract it from the full vector to isolate everything else.
= \vec v_\perp=(2.88,3.00,-2.16)\ \mathrm{m/s}
Check that this velocity has no uphill projection. Its dot product with $\hat u$ is $2.88(3/5)-2.16(4/5)=0$. The $y$ component survives unchanged because the uphill direction has no $y$ component. Perpendicular motion in three dimensions includes every direction in a plane.
? A runner completes a 400 m lap in 80 s. What are average speed and average velocity? | Distance over time is $400/80=5$ m/s. The displacement vector is zero because the endpoint equals the starting point. Dividing it by time gives zero average velocity. A length traveled along a curved path can exceed the magnitude of the displacement.

# Derivatives as instantaneous rates
An object can travel forward, stop and reverse during an interval with zero average velocity. To know what happens at one instant, shrink the time interval and see which value the average approaches.
^ How a limit can exist at a missing point
Consider the fraction below for values of $h$ very close to zero. Substitution of zero into the original fraction gives $0/0$, which has no defined value. For every **nonzero** $h$, factor the numerator first.
= \frac{(3+h)^2-9}{h}=\frac{6h+h^2}{h}=6+h
At $h=0.01$ the value is 6.01 and at $h=-0.01$ it is 5.99. Both sides approach 6 as $h$ shrinks. The limit asks what the fraction approaches. The fraction itself can remain undefined at zero. This is how slopes over nonzero time intervals can determine a rate at an instant.
## From a chord to a tangent
At time $t$ the position is $x(t)$. A small time $h$ later it is $x(t+h)$. The chord joining these points on a position graph has slope equal to the average velocity. If the graph is smooth, the limit as $h$ approaches zero is the tangent slope.
= v(t)=\frac{dx}{dt}=\lim_{h\to0}\frac{x(t+h)-x(t)}{h}
For $x(t)=(t-2)^2+1$ in SI units, expand the numerator before taking the limit. The constant terms cancel.
= \frac{(t+h-2)^2-(t-2)^2}{h}=2(t-2)+h
Hence $v=2(t-2)$ m/s when $t$ is in seconds. At 1 s the slope is $-2$ m/s. At 2 s it vanishes and changes sign. The object turns around at $x=1$ m. Differentiating velocity gives acceleration $a=dv/dt=d^2x/dt^2=2$ m/s².
~ tangent
## Build the derivative rules you will use
Expanding $(t+h)^n$ for a positive integer power leaves $nt^{n-1}h$ plus higher powers of $h$ after subtracting $t^n$. Divide by $h$ and take the limit. This gives $d(t^n)/dt=nt^{n-1}$. A sum differentiates term by term. A constant differentiates to zero. The power rule extends to other real powers on intervals where the function is defined and differentiable.
If $x=f(u)$ and $u=g(t)$, a short change in $t$ changes $u$ and $u$ changes $x$. The chain rule multiplies the two rates, $dx/dt=(dx/du)(du/dt)$. For $x=(1+3t)^2$, this gives $2(1+3t)(3)$.
## Derive the product rule from a small change
Suppose a measured area is the product of two changing lengths, $A=xy$. Draw a rectangle and increase both sides. The added area consists of two thin strips and a tiny corner.
= \Delta A=x\Delta y+y\Delta x+\Delta x\,\Delta y
Divide each term by $\Delta t$. For differentiable motion, $\Delta x/\Delta t$ approaches a finite value and $\Delta y$ approaches zero, so the corner term drops out in the limit.
= \frac{d(xy)}{dt}=x\frac{dy}{dt}+y\frac{dx}{dt}
The same expansion holds for signed quantities. Combining it with the chain rule on $xy^{-1}$ also gives the quotient rule $(x/y)'=(x'y-xy')/y^2$ wherever $y$ is nonzero. The negative sign comes from differentiating the reciprocal.
## Interpret the signs
Positive velocity means increasing position. Positive acceleration means increasing velocity. Speed increases where $v$ and $a$ have the same sign. A horizontal tangent alone does not prove a reversal. Check the sign of velocity on both sides.
@ Differentiate a position that approaches a limit
A marker has position $x(t)=Lt/(t+\tau)$ for $t\ge0$, where $L$ is a length and $\tau$ is a positive time. Derive velocity from the difference quotient, then find acceleration. Does the marker ever reverse? Take $L>0$.
Put $x(t+h)$ and $x(t)$ over one denominator before taking the limit. Watch which products cancel. Keep $h$ nonzero until after division.
**Start with an average rate.** Over a small interval $h$ the slope of the chord is
= \frac{\Delta x}{h}=\frac Lh\left(\frac{t+h}{t+h+\tau}-\frac{t}{t+\tau}\right)
The numerator after combining fractions is $(t+h)(t+\tau)-t(t+h+\tau)=h\tau$. Cancel $h$, leaving $L\tau/[(t+h+\tau)(t+\tau)]$. Let $h$ approach zero.
= v(t)=\frac{L\tau}{(t+\tau)^2}
**Differentiate again.** Write the denominator as a power $(t+\tau)^{-2}$. The exponent drops to $-3$ and brings down a factor $-2$. The derivative of the inner function $t+\tau$ is one.
= a(t)=-\frac{2L\tau}{(t+\tau)^3}
At release $v=L/\tau$ and $a=-2L/\tau^2$, with the correct dimensions. For any finite positive time the velocity remains positive and the acceleration is negative. The marker continually slows and approaches $x=L$ without turning back. A negative acceleration alone cannot establish a reversal.
? A particle has $x(t)=t^3-6t^2+9t$ in SI units. When is it at rest and when does it reverse? | Differentiate to get $v=3t^2-12t+9=3(t-1)(t-3)$. Velocity changes from positive to negative at 1 s and from negative to positive at 3 s. Both are reversals. Acceleration $6t-12$ vanishes at 2 s, when the particle is still moving.

# Integrals, initial conditions and distance
Suppose a sensor records acceleration as a function of time. To reconstruct position, work backward twice. Each step involves adding many small changes and supplying a starting value.
^ The dummy variable and the upper limit
In $A(t)=\int_1^t 2s\,ds$, $s$ runs from the starting point to the selected endpoint, while $t$ chooses that endpoint. Changing the name of the integration variable has no effect.
= A(t)=\int_1^t 2u\,du=\left[u^2\right]_1^t=t^2-1
The brackets mean evaluate the expression at the top limit and subtract its value at the bottom limit. Check $A(1)=0$ because the interval has zero width. Differentiating the result gives $2t$. If the initial quantity is 7, the accumulated change must be added to 7, giving $7+A(t)$.
## Add thin strips
Over a short interval $\Delta t$, velocity changes by approximately $a(t)\Delta t$. Add such changes over the interval. Making the strips increasingly thin turns the sum into a definite integral, the signed area under the acceleration graph.
= v(t)=v(t_0)+\int_{t_0}^t a(s)\,ds
Here $s$ is a temporary time variable inside the integral. The lower and upper limits specify the interval. Repeat with displacement $\Delta x\approx v\Delta t$.
= x(t)=x(t_0)+\int_{t_0}^t v(s)\,ds
Area below the horizontal axis is negative. An integral of acceleration has units (m/s²)·s, which is velocity. Integrating a second time gives length.
## Calculate with antiderivatives
If $F'(t)=f(t)$, then $\int_a^b f(t)\,dt=F(b)-F(a)$. Check any proposed antiderivative by differentiating it. Reversing the power rule gives $\int t^n\,dt=t^{n+1}/(n+1)+C$ for $n\ne-1$. For $1/t$ the antiderivative is $\ln|t|+C$ on an interval excluding zero.
## Why an antiderivative counts area
Define $S(t)=\int_{t_0}^t f(s)\,ds$ for continuous $f$. Increase the upper limit by $h$. Nearly all the original area cancels in the difference. The only new contribution is the thin strip between $t$ and $t+h$.
= \frac{S(t+h)-S(t)}h=\frac1h\int_t^{t+h}f(s)\,ds
The right side is the average height of the strip. As the interval shrinks, continuity makes that average approach $f(t)$, so $S'=f$. Any two functions with the same derivative differ by a constant. Since $S(t_0)=0$, the required constant for an antiderivative $F$ is $-F(t_0)$. This gives a reason to subtract the lower-limit value even when the clock starts well after zero.
Let $a(t)=6t-4$ in SI units, with $v(0)=1$ m/s and $x(0)=2$ m. Integrating from zero gives
= v(t)=1+3t^2-4t,\qquad x(t)=2+t+t^3-2t^2.
A derivative removes constants. Each integration therefore needs one independent initial condition. Check both initial values and differentiate twice to recover the input.
## Keep distance separate
Displacement is $\int v\,dt$. Distance is $\int |v|\,dt$. Find the zeros of velocity, split at the sign changes, and add absolute values of the displacements on those pieces. In several dimensions the path length is $\int |\vec v|\,dt$, where the speed comes from the vector magnitude.
~ motion
@ Recover a path when the clock starts late
A particle has acceleration $a(t)=6t$ in SI units. At $t=1$ s the position is 4 m and the velocity is $-9$ m/s. Find its position at 3 s and the distance it travels between 1 and 3 s.
Start the first integral at the instant of the known velocity. Before integrating velocity for distance, identify where its sign changes.
**Accumulate changes in velocity.** Use $s$ as a temporary time variable inside the integral. The upper bound $t$ is the time at which we want the result. The antiderivative of $6s$ is $3s^2$.
= v(t)=-9+\int_1^t6s\,ds=-9+3(t^2-1)=3t^2-12
The positive zero of velocity is 2 s. The particle first travels left and then right. The negative root lies outside the interval.
**Integrate again from the known position.** The lower-bound term matters because the clock reading was already 1 s.
= x(t)=4+\left[s^3-12s\right]_1^t=t^3-12t+15
The position is $-1$ m at 2 s and $+6$ m at 3 s. The signed displacement from 4 m to 6 m is $+2$ m. The distance is
= {|{-1}-4|+|6-(-1)|}={5+7}=12\ \mathrm m
Evaluating $x(1)$ and $v(1)$ recovers both supplied readings. A missing integration constant would fail at least one of those checks.
? A cart has $v(t)=t^2-1$ in SI units from $t=0$ to $2$ s. Find the displacement and distance traveled. | Use $F(t)=t^3/3-t$ as the antiderivative. Displacement is $F(2)-F(0)=2/3$ m. Velocity changes from negative to positive at 1 s, where $F(1)=-2/3$ m. The first segment covers $2/3$ m and the second $4/3$ m, so the distance is 2 m.

# Constant and position-dependent acceleration
Many familiar equations follow from a particular choice of acceleration function. Decide whether acceleration is known as a function of time, position or velocity before selecting a method.
^ Removing a square root with a substitution
An integral containing $\sqrt{A^2-x^2}$ suggests the identity $1-\sin^2 u=\cos^2 u$. For $A>0$ and $0\le x\le A$, put $x=A\sin u$ with $0\le u\le\pi/2$. Then $dx=A\cos u\,du$ and the root becomes $A\cos u$.
= \int_0^{A/2}\frac{dx}{\sqrt{A^2-x^2}}=\int_0^{\pi/6}du=\frac{\pi}{6}
The upper limit changes because $\sin(\pi/6)=1/2$. At $x=A$ the denominator vanishes, so approach that endpoint from below and take a limit. On a different angular interval remember that $\sqrt{\cos^2u}=|\cos u|$.
## Derive the constant-acceleration relations
Take $a$ constant and initial time zero. Integrating once adds $at$ to velocity. Integrate the resulting line again to obtain position.
= v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2
The factor one half comes from the area of a triangular strip under the changing part of velocity. The average velocity over this interval is the average of the endpoint velocities because the graph is a straight line. For a curved velocity graph that shortcut generally fails.
Eliminating $t$ between the two expressions yields $v^2=v_0^2+2a(x-x_0)$. We can derive a more general version without first finding time.
## Change the independent variable
Along a part of the path where velocity can be treated as a function of position, the chain rule gives
= a=\frac{dv}{dt}=\frac{dv}{dx}\frac{dx}{dt}=v\frac{dv}{dx}.
Multiply by $dx$ and integrate with corresponding endpoints. For acceleration given by $a(x)$,
= \tfrac12(v_f^2-v_i^2)=\int_{x_i}^{x_f}a(x)\,dx.
Constant acceleration pulls outside the integral and recovers the usual relation. The two sides have units of speed squared. Multiplying by mass will later give the work–energy theorem.
## Find a turning point
Suppose $a(x)=-4x$ in SI units and a particle crosses $x=0$ toward the right at 6 m/s. Substituting gives $\tfrac12(v^2-36)=-2x^2$, or $v^2=36-4x^2$. The first stop occurs at $x=+3$ m. Acceleration there is $-12$ m/s², so it turns back. The squared relation alone cannot choose the new velocity sign. Use the direction of acceleration and history.
At a turn the single-valued description $v(x)$ can require a new branch. Apply the integral separately on each side of the reversal if necessary.
~ turningBranch
## Recover time from the positive branch
On the outward trip, separate $dx/dt=+\sqrt{36-4x^2}$ using SI numerical values. Let $x=3\sin u$ with $u$ increasing from zero to $\pi/2$. Then $dx=3\cos u\,du$ and the square root becomes $6\cos u$.
= t_{\rm turn}=\int_0^3\frac{dx}{\sqrt{36-4x^2}}=\frac12\int_0^{\pi/2}du=\frac\pi4
The integral approaches a finite time in seconds even though the speed vanishes at the endpoint. The same substitution before the turn gives $u=2t$, hence $x=3\sin(2t)$. Differentiation yields $v=6\cos(2t)$ and $a=-4x$. These time equations continue smoothly through the reversal and give a full period $T=\pi$ s.
@ A braking acceleration that grows with distance
A cart moving right at speed $u$ enters a region at $x=0$ where $a(x)=-b(1+x/L)$ for $x\ge0$. Here $b$ and $L$ are positive. Derive its first stopping distance and compare it with constant braking of magnitude $b$.
Acceleration is given at each position. Express $dv/dt$ as the product of a change per meter and a distance per second. Integrate only up to the first stop.
**Trade time for position.** While the cart moves right, position labels each instant uniquely. The chain rule gives $a=(dv/dx)(dx/dt)=v\,dv/dx$. Separate the two variables and integrate from the initial state to the stop at $x=D$.
= \int_u^0 v\,dv=-b\int_0^D(1+x/L)\,dx
= -\frac{u^2}{2}=-b\left(D+\frac{D^2}{2L}\right)
**Solve for a length.** Multiplication by $2L/b$ and rearrangement give $D^2+2LD=Lu^2/b$. Add $L^2$ to both sides to form a square. Only the positive-distance root is in the modeled region.
= D=L\left(\sqrt{1+\frac{u^2}{bL}}-1\right)
The ratio $u^2/(bL)$ is dimensionless. From the integral, $u^2/(2b)=D+D^2/(2L)>D$. The growing force stops the cart sooner than constant braking. When $D$ is tiny compared with $L$, the quadratic correction is small and the constant-acceleration estimate is recovered.
? A particle starting at rest at $x=1$ m has $a(x)=2x$ in SI units. Find its speed at $x=3$ m. | Integrating $v\,dv=2x\,dx$ gives $\tfrac12v^2=[x^2]_1^3=8$. The speed is 4 m/s. The acceleration was positive over the whole interval, so this branch has positive velocity too.
`);

addLessons('mechanics', 1, String.raw`
# Vector motion and moving observers
In a plane a velocity can change because its magnitude changes, its direction changes, or both. Differentiate the vector before taking its magnitude to preserve both effects.
^ Differentiating a vector in fixed axes
A vector function is a list of component functions. In a fixed basis, each unit vector has zero time derivative. Take $\vec r=(3t^2,4t)$ in SI units and differentiate each coordinate.
= \vec v=(6t,4),\qquad |\vec v|=\sqrt{36t^2+16}
The speed is found after differentiation. Differentiating $|\vec r|$ instead measures how quickly the distance from the origin changes. For uniform motion on a circle centered on the origin, that derivative vanishes even though the speed is positive. If the coordinate directions themselves rotate, the derivatives of the unit vectors also contribute.
## Differentiate each component
With fixed Cartesian basis directions, the basis vectors are constant. Only the coordinates change. For $\vec r(t)=x(t)\hat{\imath}+y(t)\hat{\jmath}$,
= \vec v=\dot x\hat{\imath}+\dot y\hat{\jmath},\qquad \vec a=\ddot x\hat{\imath}+\ddot y\hat{\jmath}.
A dot over a symbol denotes one time derivative. Velocity is tangent to the path because a very short displacement points along the tangent. Speed is $v=|\vec v|=\sqrt{\dot x^2+\dot y^2}$. Acceleration can point across the path.
Take $\vec r=(3t,4t-t^2)$ m for $t$ in seconds. Then $\vec v=(3,4-2t)$ m/s and $\vec a=(0,-2)$ m/s². At 2 s the vertical component vanishes but the particle still moves at 3 m/s. Its acceleration is perpendicular to velocity at that instant.
## Isolate the change in speed
Differentiate $v^2=\vec v\cdot\vec v=v_x^2+v_y^2$ term by term. This yields $2v\,dv/dt=2\vec v\cdot\vec a$. For nonzero speed,
= a_t=\frac{dv}{dt}=\frac{\vec v\cdot\vec a}{v}.
The component perpendicular to velocity changes direction. Its magnitude is $\sqrt{|\vec a|^2-a_t^2}$. Uniform circular motion has $a_t=0$ yet a nonzero inward acceleration.
## Change observers
The position of A relative to B is $\vec r_{A/B}=\vec r_A-\vec r_B$ in parallel axes. Differentiating gives $\vec v_{A/B}=\vec v_A-\vec v_B$ and likewise for acceleration. Two nonrotating frames moving at constant relative velocity measure the same acceleration.
If a river carries water east at 3 m/s and a boat travels north relative to the water at 4 m/s, its shore velocity is $(3,4)$ m/s. Its speed is 5 m/s. To reach the opposite bank directly north, the boat must aim partly west to cancel the river’s eastward component.
~ crossing
## Choose between shortest time and zero drift
In the diagram let $\alpha$ be the heading west of north. The velocity components relative to shore are $2-4\sin\alpha$ eastward and $4\cos\alpha$ northward in m/s. Divide the river width by the northward component to get the crossing time.
= t=\frac{60}{4\cos\alpha},\qquad \Delta x=(2-4\sin\alpha)t
The shortest time occurs when $\cos\alpha$ is largest. Heading due north takes 15 s and gives 30 m of drift. Landing directly opposite requires $\sin\alpha=1/2$ instead. A heading of $30^\circ$ takes about 17.3 s. If the current were faster than the boat’s speed through water, no heading could cancel the horizontal drift.
@ The closest approach of two carts
Two small carts move on a level surface at constant velocities. At $t=0$, A is at the origin moving east at 3 m/s. B is at $(12,5)$ m moving south at 1 m/s. Find their minimum separation for $t\ge0$ and when it occurs.
Follow B as seen from A. Minimizing the square of a nonnegative distance gives the same instant as minimizing the distance and keeps the algebra simple.
**Build one relative path.** With east and north positive, $\vec v_{B/A}=(0,-1)-(3,0)=(-3,-1)$ m/s. At time $t$ in seconds the separation vector in meters is $(12-3t,5-t)$. Its squared length is
= D^2(t)=(12-3t)^2+(5-t)^2
**Find the minimum.** Apply the chain rule to each square. Each inner derivative is the corresponding component of relative velocity.
= \frac{d(D^2)}{dt}={-6(12-3t)-2(5-t)}={20t-82}
The derivative is zero at 4.10 s. The positive second derivative confirms a minimum. At that time B is 0.30 m west and 0.90 m north of A, so $D_{\min}=\sqrt{0.90}\approx0.949$ m.
**Read the geometry.** The derivative above is $2\vec r_{B/A}\cdot\vec v_{B/A}$. At closest approach the relative velocity is perpendicular to the remaining separation, since $(-0.30)(-3)+(0.90)(-1)=0$. The carts pass near each other without coinciding.
? A train moves east at a constant 20 m/s. A passenger throws a ball straight up at 5 m/s relative to the carriage. What does a stationary observer see? | The initial ground velocity has components $(20,5)$ m/s. With negligible drag the horizontal component stays at 20 m/s while the vertical component changes by $-g$ each second. The ground path is a parabola. Both observers agree on the time of flight and vertical acceleration.

# Projectiles and the geometry of a trajectory
A projectile is moving under gravity alone after launch. Near Earth, for a modest range and negligible air resistance, take a constant gravitational field. Choosing upward positive gives $\vec a=(0,-g)$.
^ Finding an extremum and testing it
For a trajectory $y(x)=2x-x^2/5$ in meters, a horizontal tangent occurs where $dy/dx=0$. Differentiating gives
= y'=2-\frac{2x}{5},\qquad y''=-\frac25.
The first derivative vanishes at $x=5$ m. Since the second derivative is negative, the slope decreases through zero, so the point is a local maximum. Its height is $y(5)=5$ m. On a restricted physical interval, check that the candidate lies inside it. A wall at $x=3$ m would interrupt this trajectory before its mathematical peak.
## Integrate along two axes
Launch at speed $v_0$ and angle $\theta$ above horizontal from $(0,y_0)$. The components are $v_0\cos\theta$ and $v_0\sin\theta$. Each axis obeys a different acceleration equation but both use the same time.
= v_x=v_0\cos\theta,\qquad v_y=v_0\sin\theta-gt
= x=v_0t\cos\theta,\qquad y=y_0+v_0t\sin\theta-\tfrac12gt^2
At the highest point, $v_y=0$. For an upward launch this gives $t_{\rm peak}=v_0\sin\theta/g$. Substitute into the height equation to obtain $y_{\rm peak}-y_0=v_0^2\sin^2\theta/(2g)$. The acceleration still points downward.
## Eliminate time or solve for a landing
For nonzero horizontal velocity substitute $t=x/(v_0\cos\theta)$ into the vertical equation. The trajectory is
= y(x)=y_0+x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}.
For a landing at launch height, set $y=y_0$ and discard the launch solution $x=0$. The range becomes $R=v_0^2\sin(2\theta)/g$. Differentiating with respect to angle in radians gives $dR/d\theta=(2v_0^2/g)\cos(2\theta)$. Its zero at $45^\circ$ is a maximum because the slope changes from positive to negative.
~ projectile
If the landing height differs, return to the vertical equation, set $y$ equal to the actual target height and solve the quadratic for time. A positive time on the rising branch and a second one on the falling branch can both be meaningful. Use the physical geometry to choose.
## Recover the impact speed without finding the flight time
On a portion of the trajectory where $v_y$ can be treated as a function of $y$, use $v_y\,dv_y/dy=-g$. Integration gives $v_{yf}^2-v_{yi}^2=-2g(y_f-y_i)$. The squared horizontal component is constant. Adding it to each side of the speed comparison gives
= v_f^2=v_0^2+2g(y_i-y_f).
For equal launch and landing height the speeds match. The returning vertical component has the opposite sign. For a landing 5.0 m lower, launching at 20 m/s gives $\sqrt{400+98}\approx22.3$ m/s regardless of launch angle, provided the projectile reaches that height freely. Different launch angles still produce different flight times and impact directions.
@ Which launch angle gives the longest uphill range?
A ball leaves the foot of a straight slope that rises at angle $\beta$ above horizontal. It leaves at speed $u$ and angle $\theta$ above horizontal, with $0<\beta<\theta<90^\circ$. Neglect drag. Derive the angle that maximizes distance along the slope.
The landing point lies on both the parabola and the line $y=x\tan\beta$. First find the nonzero intersection, then convert its horizontal coordinate into distance along the incline.
**Find the intersection.** With launch at the origin, the flight equation has a linear upward term and a quadratic fall term. Equating it to the slope gives
= x\tan\beta=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}
The zero root is launch. Divide by $x$ for the landing solution. The distance measured along the slope is $S=x/\cos\beta$. Using $\tan\theta-\tan\beta=\sin(\theta-\beta)/(\cos\theta\cos\beta)$ gives
= S=\frac{2u^2\cos\theta\sin(\theta-\beta)}{g\cos^2\beta}
**Optimize.** The product-to-sum identity changes the numerator’s angle factor to $\sin(2\theta-\beta)-\sin\beta$. Differentiate with respect to $\theta$ in radians.
= \frac{dS}{d\theta}=\frac{2u^2\cos(2\theta-\beta)}{g\cos^2\beta}
The slope changes from positive to negative at $2\theta-\beta=\pi/2$. Therefore $\theta_{\rm best}=45^\circ+\beta/2$ when the angles are expressed in degrees. A $20^\circ$ rise calls for a $55^\circ$ launch. Setting $\beta=0$ recovers the familiar level-ground result.
? A ball rolls horizontally at 5 m/s off a 1.25 m table. Use $g=10$ m/s². Find the horizontal range and impact speed. | The vertical drop gives $1.25=5t^2$, so $t=0.50$ s. Then $x=2.50$ m. The impact components are $+5$ and $-5$ m/s. Their magnitude is $5\sqrt2\approx7.07$ m/s, directed $45^\circ$ below horizontal.

# Extracting motion from experimental data
A spreadsheet of positions contains enough information to estimate velocity and acceleration. The method you choose affects the uncertainty and where each estimate belongs in time.
^ Why a centered difference is useful
For $x(t)=At^2+Bt+C$, estimate the slope using a point $h$ seconds before and one $h$ seconds after the chosen instant. The elapsed time is $2h$. Expanding the two positions gives
= x(t+h)-x(t-h)=4Ath+2Bh
The $Ah^2$ terms and all constant terms cancel. Division by $2h$ gives exactly $2At+B$. A one-sided estimate using $x(t+h)-x(t)$ instead would give $2At+B+Ah$ after division by $h$. For a general smooth curve the centered method still cancels the leading curvature error, though taking $h$ too small magnifies measurement noise.
## Estimate local slopes
For readings separated by a common interval $h$, a forward difference $[x(t+h)-x(t)]/h$ measures average velocity over that interval. It naturally corresponds to the midpoint for constant acceleration. For an estimate centered at a measured instant, use the point on each side.
= v(t)\approx\frac{x(t+h)-x(t-h)}{2h}
For constant acceleration, $x(t\pm h)=x(t)\pm v(t)h+\tfrac12ah^2$. Subtracting cancels the quadratic terms. Adding instead cancels the linear terms. Rearranging the sum produces the second difference.
= a(t)\approx\frac{x(t+h)-2x(t)+x(t-h)}{h^2}
For a quadratic position function this acceleration estimate is exact in the absence of measurement noise. For a changing acceleration it averages information around the central time.
## Work a data set
At times 0.10, 0.20 and 0.30 s a cart is at 0.03, 0.08 and 0.15 m. The centered velocity at 0.20 s is $(0.15-0.03)/0.20=0.60$ m/s. Acceleration is $(0.15-0.16+0.03)/(0.10)^2=2.0$ m/s².
Small position errors appear divided by $h^2$ in acceleration. Making $h$ extremely small can amplify noise. Estimate a slope from several points or fit an appropriate position function. Inspect residuals, the differences between measured and predicted positions. A systematic curve can expose changing acceleration.
~ timingNoise
## Trace one error through both calculations
Let the central reading be too large by $\epsilon$ while the two neighboring readings are exact. The centered velocity formula ignores the central reading entirely. The second difference uses that same reading with coefficient $-2$, so the acceleration error is
= \delta a=-\frac{2\epsilon}{h^2}.
At $h=0.050$ s the 0.003 m offset in the diagram introduces $-2.4$ m/s². That is enough to make a true acceleration of $+2.0$ m/s² appear negative. Doubling the spacing quarters this error. By contrast, a common zero offset added to **all three** readings cancels because $1-2+1=0$. Understanding which measurements share an error is as important as knowing its size.
## Design a free-fall test
Place a length reference in the same plane as the falling object and keep the camera perpendicular to that plane. Record a release from rest with several height settings. With down positive, $y-y_0=\tfrac12gt^2$ predicts a line against $t^2$ of slope $g/2$. If the release gives a small push, include a term $v_0t$ and fit a quadratic to the position data. Repeating trials measures scatter. It cannot repair a ruler in the wrong plane.
@ How short should a timing interval be?
A tracking model gives $x(t)=2t+t^3$ in meters with $t$ in seconds. Estimate velocity at 1 s using positions at $1-h$ and $1+h$. Compare $h=0.20$ s and $h=0.050$ s if each position reading can be off by 1 mm.
Expand both cubes. Symmetric subtraction removes the even powers of $h$. Then ask how two oppositely signed position errors affect the numerator.
**Find the true slope.** The derivative $v=2+3t^2$ gives $5.00$ m/s at 1 s. A symmetric pair of readings approximates that tangent by a chord.
= v_h=\frac{x(1+h)-x(1-h)}{2h}
Since $(1+h)^3-(1-h)^3=6h+2h^3$, the numerator including the linear term is $10h+2h^3$. The estimate is $5+h^2$ in SI units. The model bias is $+0.040$ m/s at 0.20 s and $+0.0025$ m/s at 0.050 s.
**Include the position errors.** The difference of two readings can be wrong by as much as 0.002 m. Dividing by $2h$ bounds the possible speed error from measurement alone.
= |\delta v_h|\le\frac{0.001\ \mathrm m}{h}
That bound grows from 0.005 to 0.020 m/s as the interval shrinks. Adding the possible errors in the worst direction gives bounds of 0.045 and 0.0225 m/s. The shorter interval wins for these two choices. Shrinking indefinitely would amplify the measurement errors without limit.
? A student plots falling distance vertically against elapsed time squared and obtains slope $4.82\pm0.06$ m/s². What estimate follows? | The model gives slope $g/2$, so multiply both the value and its absolute uncertainty by two. The result is $g=9.64\pm0.12$ m/s². The fractional uncertainty is unchanged. Check for air resistance or systematic timing errors if the estimate appears low.
`);

addLessons('mechanics', 2, String.raw`
# Systems, interactions and Newton’s laws
A rope pulls two carts along a track. To predict the motion of the pair, the force between the carts can disappear from the calculation. To predict the tension, it must appear. The difference is the boundary of the system.
^ Summing forces with two indices
Let $\vec F_{ij}$ mean the force on object $i$ from object $j$. With three objects, the internal terms in the three force equations are
= (\vec F_{12}+\vec F_{13})+(\vec F_{21}+\vec F_{23})+(\vec F_{31}+\vec F_{32}).
Regroup by pairs to find $\vec F_{12}+\vec F_{21}$, $\vec F_{13}+\vec F_{31}$ and $\vec F_{23}+\vec F_{32}$. Each pair sums to zero under Newton’s third law. An interaction with a fourth object outside the system has only one term in the sum. The missing partner would appear in the equation for that fourth object.
## Identify a system and a frame
Choose exactly which objects belong inside. Interactions with objects outside are external forces. For the two carts together, their mutual contact or connector forces are internal. For either cart alone, the other cart or connector is an external agent. Draw a free-body diagram containing only forces acting on your chosen system. Label each force by its agent.
Work in an inertial frame, where an object with zero net force has constant velocity. This statement is Newton’s first law and supplies a test for frames. A classroom fixed to Earth is often a sufficient approximation. A vehicle that brakes or turns is an accelerating frame, where additional care is needed.
## Apply the second law
For a fixed collection of matter of constant mass $M$, the rate of change of total momentum equals the external force. For one particle $\vec p=m\vec v$, so
= \sum\vec F_{\rm ext}=\frac{d\vec p}{dt}=m\frac{d^2\vec r}{dt^2}.
One newton is one kg·m/s². This empirical law turns an interaction model into a differential equation for motion. The components are simultaneous equations. The acceleration points along the net force even if velocity points elsewhere. In equilibrium the net force is zero and velocity is constant, which includes rest.
~ incline
## Work in a frame that accelerates
A passenger measures a ball’s location relative to a train. Let $X(t)$ be the position of the train’s origin as measured on the ground, and take parallel, nonrotating axes. The two coordinates satisfy $x'=x-X(t)$. Differentiating twice and multiplying by mass gives
= ma'=ma-m\ddot X=\sum F_x-m\ddot X.
A ball sliding nearly freely along the floor of a train accelerating forward at 2 m/s² accelerates backward at 2 m/s² relative to the train. In the ground frame its horizontal acceleration is nearly zero. The extra term in the train equation accounts for the moving origin. It has no physical partner force on another object. Identify the frame before drawing the diagram.
## Show how internal forces cancel
Newton’s third law pairs each force of A on B with an equal and opposite force of B on A. They act on different objects. Adding all particle equations within a mechanical system cancels these internal pairs. Since $M\vec r_{\rm cm}=\sum m_i\vec r_i$, differentiating twice gives
= \sum\vec F_{\rm ext}=M\vec a_{\rm cm}.
A hammer’s force on a nail and the nail’s force on the hammer form a pair. A book’s weight and a desk’s support act on the same book and can balance. The reaction to the book’s weight is the gravitational pull of the book on Earth.
@ Measure the contact force between accelerating blocks
A 2.0 kg block pushes a 3.0 kg block to the right along a frictionless track. A hand acts only on the first block with $F(t)=bt$, where $b=10$ N/s. They start touching at rest. Find the contact force as a function of time, the common velocity at 2.0 s and what changes if their order is reversed.
Use one boundary around both blocks to find acceleration. To recover the force hidden by that choice, draw a second boundary around the block farther from the hand.
**Combine the blocks.** Their separation stays fixed during the push, so they share acceleration. The two contact forces cancel in the sum. With total mass $M=m_1+m_2$,
= a(t)=\frac{bt}{M}
**Recover one interaction.** The front block’s only horizontal force is the contact force $N$ from the rear block. Thus $N=m_2a=m_2bt/M$. With the stated masses, $N=(6.0\ \mathrm{N/s})t$, reaching 12 N after 2.0 s. The rear block feels the opposite contact force. Its net force then is $20-12=8$ N, consistent with the shared 4 m/s² acceleration.
**Integrate the rate.** The acceleration rises from zero. Multiplying its final value by the full time would count too much velocity change.
= v(t)=\int_0^t\frac{bs}{M}\,ds=\frac{bt^2}{2M}
At 2.0 s the speed is **4.0 m/s** in either order. Putting the lighter block in front changes the contact force to $(4.0\ \mathrm{N/s})t$. Total mass controls the common acceleration while the leading mass controls the required contact force.
? A truck and a small car interact during an impact. Which has greater force magnitude and which has greater acceleration from that interaction? | The simultaneous interaction forces have equal magnitudes. Dividing by mass gives the smaller car the larger acceleration magnitude due to that force. Different accelerations are consistent with equal and opposite interaction forces.

# Contact forces, tension and inclined planes
A normal force adjusts to the motion imposed by a surface. Tension adjusts to the motion imposed by a taut rope. Write the constraint on acceleration before assigning values to either interaction.
^ Building unit vectors for an incline
For a ramp rising at angle $\theta$ to the right, a unit uphill vector is $\hat t=(\cos\theta,\sin\theta)$. Rotate it counterclockwise by $90^\circ$ to obtain an outward unit normal, $\hat n=(-\sin\theta,\cos\theta)$. Verify that their dot product is zero.
Project a force $(F_x,F_y)$ onto these directions by taking dot products.
= F_t=F_x\cos\theta+F_y\sin\theta
= F_n=-F_x\sin\theta+F_y\cos\theta
At zero ramp angle these expressions give the original horizontal and vertical components. In particular, gravity has negative projections along both axes for a ramp rising at an acute angle.
## Resolve the weight in useful axes
For a block on a ramp at angle $\theta$ above horizontal, choose $+x$ downhill and $+y$ perpendicular outward. Weight $mg$ points vertically down. A right triangle gives $mg\sin\theta$ downhill and $mg\cos\theta$ into the ramp. The normal force $N$ points outward.
If the ramp is stationary and straight and contact persists, $a_y=0$. With no other perpendicular forces,
= N-mg\cos\theta=0,\qquad ma_x=mg\sin\theta
for a frictionless incline. The predicted downhill acceleration $g\sin\theta$ approaches zero for a level surface and $g$ for a vertical one. It is independent of mass.
## Add a pull or a moving support
A rope pulls at angle $\phi$ above the ramp toward the top. With the same axes,
= N+T\sin\phi-mg\cos\theta=0,\qquad mg\sin\theta-T\cos\phi=ma_x.
The upward component reduces the normal force. If the equation demands $N<0$, the ramp would have to pull the object inward. For ordinary contact the block has separated. Set $N=0$ and release the zero-normal-acceleration constraint.
For an elevator accelerating upward at signed rate $a_y$, a scale reading obeys $N-mg=ma_y$. The scale measures support. In downward free fall $a_y=-g$ and the scale reads zero.
~ elevator
## Understand tension
A light, inextensible rope transmits a pull along its local direction. In a massless segment a finite difference between opposing end tensions would be inconsistent with finite acceleration. An ideal massless, frictionless pulley redirects the rope with equal tension on both sides. A massive rope needs a net force on each segment to accelerate and can have varying tension. A pulley with rotational inertia can also require unequal tensions.
## Find the tension inside a heavy rope
Suspend a uniform rope of length $L$ and mass per length $\lambda$ with a load of mass $m$ at the bottom. The entire system accelerates upward at $a$. Imagine cutting the rope at height $s$ above the load. The system below the cut has mass $m+\lambda s$ and the upper rope pulls on it with tension $T(s)$.
= T(s)-(m+\lambda s)g=(m+\lambda s)a
= T(s)=(m+\lambda s)(g+a)
At $s=0$ the rope supports the load alone. At $s=L$ it also supports and accelerates its entire mass. The slope $dT/ds=\lambda(g+a)$ is the change in tension per metre, and it approaches zero in the massless-rope approximation.
@ Hold a block still relative to a moving wedge
A smooth wedge rises to the right at angle $\theta$. A small block on it stays at the same point on the wedge while the wedge accelerates horizontally. Derive the required magnitude and direction of acceleration and the contact force. Work in the ground frame.
Draw only gravity and the perpendicular contact force on the block. Its height is constant in the ground frame, but its horizontal position accelerates with the wedge.
**Resolve the only two forces.** The normal points upward and left because the surface rises to the right. It makes angle $\theta$ with vertical. For rightward $+x$ and upward $+y$, zero vertical acceleration gives
= N\cos\theta-mg=0,\qquad N=\frac{mg}{\cos\theta}
The normal’s horizontal component is the only horizontal force. Denote the signed acceleration by $a_x$.
= ma_x=-N\sin\theta
= a_x=-g\tan\theta
The wedge must accelerate **to the left**. For a $30^\circ$ wedge the magnitude is about 5.66 m/s² and $N\approx1.15mg$. The normal exceeds the weight because part of it must accelerate the block sideways.
**Check the assumptions.** In the flat limit the acceleration required is zero and $N=mg$. As the wedge approaches vertical, the upward fraction of a given normal becomes tiny and the required force grows without bound. Setting the total force to zero just because the block is stationary relative to the wedge would overlook its ground-frame acceleration.
? A 4 kg block rests on a smooth $30^\circ$ ramp, held by a horizontal force pushing toward the rising side. Find that force. | Its component up the ramp is $F\cos30^\circ$. Balance it with $mg\sin30^\circ$ to get $F=mg\tan30^\circ\approx22.6$ N. The horizontal push also has an inward component $F\sin30^\circ$, so the normal exceeds $mg\cos30^\circ$.

# Friction and the transition to sliding
A person can push a crate without moving it. Increasing the push slightly increases the static friction force while the crate remains at rest. This adjustment continues only up to a limit.
^ Reading a piecewise force law
A piecewise function uses a different expression in different intervals. For a sliding contact with nonzero signed relative velocity $u$, the sign function is $+1$ if $u>0$ and $-1$ if $u<0$. Thus
= f_k=-\mu_k N\,\operatorname{sgn}(u)
gives a force opposite the motion on either side of zero. As $u$ approaches zero from opposite sides, the two limiting values differ. Setting the formula equal to zero at rest cannot decide what the actual contact does. At $u=0$, solve for the friction needed to maintain rest and test it against the static bound.
## Test the static hypothesis
Static friction acts along the contact surface to prevent relative slip. First assume no slipping, solve for the required friction and then check the empirical bound
= |f_s|\leq\mu_s N.
The equality applies at the limiting case. A box on a stationary incline held by friction alone requires $f_s=mg\sin\theta$ up the slope. With $N=mg\cos\theta$, the largest angle satisfying the inequality obeys $\tan\theta_{\rm crit}=\mu_s$. Slowly tilting a board until sliding first occurs provides an estimate of the coefficient.
Once sliding occurs, the common idealization is $|f_k|=\mu_k N$, opposite the relative sliding velocity. For motion downhill,
= a=g(\sin\theta-\mu_k\cos\theta).
For a block already moving uphill the friction points downhill. In a downhill-positive coordinate the acceleration is then $g(\sin\theta+\mu_k\cos\theta)$. At the top of the motion, recheck the static inequality to decide whether the block stays there.
~ friction
## Why the history of the motion matters
Take the crate in the diagram and push with 40 N. From rest the required opposing force is 40 N, within the 49 N limit. Now start the crate sliding right with a stronger push and reduce the push to 40 N while it is still moving right. Kinetic friction is $0.30(98)=29.4$ N left, so the same 40 N now produces
= a=\frac{40-29.4}{10}=1.06\ \mathrm{m/s^2}.
If the push falls below 29.4 N, the sliding crate slows. Once it reaches rest, the kinetic-friction calculation ceases to apply. Check again whether a static force can balance the remaining push before extending any velocity graph past zero.
## Optimize a pulling direction
On level ground a rope pulls a crate with force $F$ at angle $\phi$ above horizontal. Before lift-off $N=mg-F\sin\phi$. At impending sliding,
= F\cos\phi=\mu_s(mg-F\sin\phi)
= F=\frac{\mu_s mg}{\cos\phi+\mu_s\sin\phi}.
To minimize the required force, maximize the denominator. Its derivative in radians is $-\sin\phi+\mu_s\cos\phi$. It vanishes at $\tan\phi=\mu_s$, where the second derivative is negative. A modest upward angle reduces friction, while a nearly vertical pull leaves little horizontal component. The optimum balances both effects.
## Locate the relative motion
A box resting on a truck bed as the truck accelerates forward requires a forward static friction force. Without it the truck bed would slide forward underneath the box. The direction is controlled by the tendency to slip at the interface.
@ Pull the upper block of a stack
A block of mass $m$ rests on a block of mass $M$ on a frictionless floor. The coefficient of static friction between blocks is $\mu_s$ and the kinetic coefficient is $\mu_k<\mu_s$. A horizontal force $F$ pulls the top block right. Find the largest pull for common motion and both accelerations after slipping starts.
Only friction accelerates the lower block. Compare its required force under a common acceleration with the largest contact force the upper block’s weight permits.
**Assume no slip first.** With two blocks moving together the external force gives $a=F/(M+m)$. On the lower block, rightward static friction must supply $Ma$. The contact normal between the blocks is $mg$.
= \frac{MF}{M+m}\le\mu_s mg
= F_{\max}=\mu_s mg\frac{M+m}{M}
**Switch models once the threshold is exceeded.** The upper surface slides to the right relative to the lower one. Kinetic friction of magnitude $\mu_kmg$ points left on $m$ and right on $M$. The two equations now give
= a_m=\frac Fm-\mu_k g,\qquad a_M=\frac{\mu_kmg}{M}
Their difference is $a_m-a_M=F/m-\mu_k g(1+m/M)$. For $F>F_{\max}$ this is positive, confirming the proposed direction of slip. The sum $ma_m+Ma_M=F$ checks that the internal friction pair still cancels for the complete system.
? A block sits on a level board accelerating horizontally. If $\mu_s=0.40$ and $\mu_k=0.30$, find the largest acceleration that keeps the block fixed to the board. | The block needs $ma$ of horizontal static friction. Since $N=mg$, require $ma\leq0.40mg$. This gives $a\leq3.92$ m/s². The kinetic coefficient becomes relevant only after sliding begins.

# Connected objects and geometric constraints
One string can connect objects moving along different axes. The string length tells us how their coordinates are related. Differentiating that relation supplies a velocity constraint and then an acceleration constraint.
^ Differentiating a fixed rope length
Choose signed coordinates so that increasing a coordinate increases the associated segment length. Suppose one moving block affects two segments and another affects one. The string length is $L=2x+y+c$, with $c$ collecting fixed sections around guides. Differentiate with respect to the same time.
= 0=2\dot x+\dot y,\qquad 0=2\ddot x+\ddot y
A dot over a coordinate means one time derivative. The fixed lengths disappear and the coefficient 2 survives both derivatives. If the first block moves 1 cm in the positive direction, the other must move 2 cm in the negative direction. Use this displacement check before accepting the acceleration signs.
## A cart and a hanging mass
A cart of mass $M$ sits on a level track. A light string passes over an ideal pulley to a hanging mass $m$. Let $x$ increase toward the pulley and $y$ increase downward. The varying part of the string length is $-x+y$. Since total length stays fixed,
= -\dot x+\dot y=0,\qquad -\ddot x+\ddot y=0.
The signed accelerations in these chosen directions are equal. If kinetic friction of magnitude $f$ opposes the cart moving toward the pulley, separate force diagrams give
= T-f=Ma,\qquad mg-T=ma.
Adding eliminates tension. The common acceleration is $(mg-f)/(M+m)$. Substituting in either equation gives $T=m(g-a)$. If released from rest, check whether static friction can hold before applying a sliding-friction model.
## A movable pulley changes the ratio
A movable pulley supports a load of mass $M$ with two vertical rope segments. One end is fixed overhead. The free end runs over a fixed guide to a mass $m$. Give both masses downward-positive coordinates $y_M,y_m$. The length has the form $2y_M+y_m+\text{constant}$.
= 2a_M+a_m=0
~ ropeConstraint
A 0.10 m downward motion of the movable pulley adds 0.10 m to **each** supporting span. The last span must therefore lose 0.20 m. The same argument over an arbitrarily short interval gives $v_m=-2v_M$. The negative sign records the opposite motions on our two downward axes.
Both strands pull up on the light movable pulley. Treat that pulley and load as one system. The free mass has one upward tension.
= Mg-2T=Ma_M,\qquad mg-T=ma_m
Use $a_m=-2a_M$ in the second equation, giving $T=mg+2ma_M$. Substitution into the first gives $a_M=(M-2m)g/(M+4m)$. The sign tells which mass descends. At $M=2m$ the system can balance.
## Check with work
If the movable pulley drops distance $d$, the free mass rises $2d$. The two upward tensions do work $-2Td$ on the descending load while the tension on the free mass does $+2Td$. The transfers cancel in the ideal constraint, a useful independent check.
## Explain the factor of four in the denominator
Write the total kinetic energy using one independent speed. The free mass moves twice as fast, so it contributes four times as much per kilogram.
= K=\tfrac12 Mv_M^2+\tfrac12 m(-2v_M)^2=\tfrac12(M+4m)v_M^2
For a small downward displacement $dy_M$, gravity does work $(M-2m)g\,dy_M$. Set this equal to the change in kinetic energy, use $v_M\,dv_M=a_M\,dy_M$ and cancel the displacement. This reproduces the force result. The factor of two multiplying the free weight and the factor of four multiplying its inertia have different origins.
@ A rope pulls a cart toward a high pulley
A taut rope runs from a cart on a flat floor to a pulley fixed at height $h$ directly above the track. The sloping length $\ell$ decreases at constant rate $u>0$. Find the cart’s signed velocity and acceleration when its horizontal distance from the point under the pulley is $x>0$. Assume the cart stays on the floor.
Measure $x$ away from the pulley. Write one equation relating $\ell$, $x$ and $h$. Differentiate twice, retaining the product terms on the second differentiation.
**Fix the geometry.** The height never changes, so $\ell^2=x^2+h^2$. With $\dot\ell=-u$, differentiating gives $2\ell\dot\ell=2x\dot x$. Therefore
= \dot x=-u\frac{\ell}{x}=-u\frac{\sqrt{x^2+h^2}}{x}
The cart moves toward the pulley. Its horizontal speed exceeds the rate at which the sloping length shortens because only part of the horizontal motion is along the rope.
**Differentiate a second time.** Use the product rule on both sides of $\ell\dot\ell=x\dot x$. Constant reel speed means $\ddot\ell=0$.
= \dot\ell^2+\ell\ddot\ell=\dot x^2+x\ddot x
= \ddot x=\frac{u^2-u^2\ell^2/x^2}{x}=-\frac{u^2h^2}{x^3}
A horizontal rope with $h=0$ gives zero acceleration, as expected. The divergence as $x$ approaches zero warns that the assumptions cannot persist all the way to the pulley in a real apparatus.
? With $M=4m$ in the movable-pulley setup, find both downward-positive accelerations. | Substitution gives $a_M=(4-2)g/(4+4)=g/4$. The free end has $a_m=-2a_M=-g/2$, so it rises at twice the magnitude of acceleration. Tension is $m(g-a_m)=1.5mg$.
`);

addLessons('mechanics', 2, String.raw`
# Springs and position-dependent forces
A spring exerts a larger restoring force when stretched farther. That means acceleration changes throughout the motion. An integral over position can determine speed without assuming constant acceleration or solving for the full time dependence.
^ Reversed integration limits and a negative force
The sign of an integral depends on the integrand and on the order of its limits. For $k>0$ and $A>0$, evaluate a negative linear force over motion from $A$ toward $A/2$.
= \int_A^{A/2}(-kx)\,dx=-\frac{k}{2}\left[\frac{A^2}4-A^2\right]
The result is $+3kA^2/8$. The force is negative and the displacement is negative, so positive work agrees with the physical directions. Reversing the limits changes the sign of the integral. Drawing the interval on a number line often catches a sign error before integration.
## Model the force
Let $x$ be signed displacement from a spring’s relaxed length along its axis. Within the linear elastic range the spring exerts $F_s=-kx$ with positive stiffness $k$ in N/m. Tension or compression produces a force opposite the displacement. Real springs depart from this model when deformed too far.
For a horizontal mass released from rest at $x=A$ with no friction, Newton’s equation is $m\ddot x=-kx$. Replace acceleration by $v\,dv/dx$ along the first inward motion and integrate.
= m\int_0^v u\,du=-k\int_A^x s\,ds
= v^2=\frac{k}{m}(A^2-x^2)
The branch heading toward smaller $x$ has negative velocity. Speed reaches its largest value at equilibrium, where acceleration is zero. The next stop occurs at $x=-A$, where the acceleration is largest toward the right. Later we will solve the full equation in time.
## Combine springs
Attach two springs to the same moving platform in parallel. Each stretches by $x$, so restoring forces add and $k_{\rm eq}=k_1+k_2$. In a series chain with a massless junction the same force passes through both and the stretches add. Then $x=F/k_1+F/k_2$, giving $1/k_{\rm eq}=1/k_1+1/k_2$.
~ springs
## Infer stiffness after cutting a uniform spring
Imagine a long uniform spring as two identical halves connected end to end. Each half has stiffness $k_h$. The full spring is a series pair, so
= \frac1k=\frac1{k_h}+\frac1{k_h},\qquad k_h=2k.
Under the original pull each half stretches half as much because it contains half as many active coils. Cutting one spring in half gives two **stiffer** springs. Place both halves side by side, fixing their ends to the same two plates. Each now stretches through the full plate displacement, so their combined stiffness is $2k_h=4k$. This reasoning assumes the coils remain identical and the attachment points introduce no appreciable extra compliance.
## Move the equilibrium
For a mass on a vertical spring, take $y$ downward from the relaxed position. Then $m\ddot y=mg-ky$. Set the force to zero and get $y_0=mg/k$. Define $x=y-y_0$. As $y_0$ is constant, $\ddot x=\ddot y$. Substitution gives $m\ddot x=-kx$. A constant additional force shifts the equilibrium without changing the linear coefficient.
@ Turn on a constant force at the relaxed position
An initially relaxed spring of stiffness $k$ is attached to a cart of mass $m$ on a frictionless track. At $t=0$ a hand begins a constant horizontal pull $F_0>0$ from rest and keeps pulling. Find the position of maximum speed, that speed and the first maximum extension.
The net force is the applied pull minus the growing spring force. Find where it changes sign. The cart can still be moving when those two forces balance.
**Form the equation in position.** Measure $x$ along the pull from the relaxed position. For the outward trip $\ddot x=v\,dv/dx$ gives $mv\,dv=(F_0-kx)\,dx$. Integrate from the initial rest position.
= \frac12mv^2=\int_0^x{(F_0-ks)}\,ds={F_0x-\frac12kx^2}
**Find the fastest point.** The derivative of the right side is $F_0-kx$. It vanishes at $x_e=F_0/k$ and goes from positive to negative. The speed is maximal there.
= \frac12mv_{\max}^2=\frac{F_0^2}{2k},\qquad v_{\max}=\frac{F_0}{\sqrt{mk}}
**Find the next rest point.** At zero speed the right side factors as $x(F_0-kx/2)=0$. Besides the release position, the other root is $2F_0/k$. The cart overshoots the new equilibrium by exactly as much as it started behind it. At that point the net force is $-F_0$, so the cart immediately begins its return.
? A nonlinear restoring force is $F=-kx-bx^3$ for $b>0$. Released from rest at $A>0$, what speed does the particle have at $x=0$? | Integrate $mv\,dv=(-kx-bx^3)dx$ from the release state to equilibrium. This gives $mv^2/2=kA^2/2+bA^4/4$. The speed is $\sqrt{(kA^2+bA^4/2)/m}$. The extra inward force raises the speed above the linear-spring result.

# Air resistance and terminal velocity
A falling object initially speeds up because weight dominates. Drag grows with speed, so the net downward force decreases. The speed can approach a constant even while gravity continues to act.
^ Separating a differential equation
Suppose $dy/dt=-cy$ with $c>0$ and $y(0)=y_0>0$. The unknown appears as a factor multiplying a function of time. Divide by $y$ and integrate over corresponding limits.
= \int_{y_0}^{y(t)}\frac{du}{u}=-\int_0^t c\,ds
= \ln\left(\frac{y(t)}{y_0}\right)=-ct
Exponentiating yields $y=y_0e^{-ct}$. Differentiation gives back $-cy$, and substitution at zero gives the correct starting value. If $y_0=0$, check the constant zero solution separately because division by $y$ would have excluded it. In a drag equation the decreasing quantity can be the gap between the current and terminal velocities.
## Separate a linear drag equation
Choose downward positive, release a mass from rest, and approximate the opposing force by $-bv$ with $b>0$. Newton’s law gives
= m\frac{dv}{dt}=mg-bv.
The steady solution has zero acceleration, $v_T=mg/b$. Define $\tau=m/b$, which has units of seconds. Then $dv/dt=(v_T-v)/\tau$. Rearrange to put each variable with its differential. Integrate from the initial speed to the current one.
= \int_0^{v(t)}\frac{du}{v_T-u}=\int_0^t\frac{ds}{\tau}
= -\ln\left(\frac{v_T-v}{v_T}\right)=\frac{t}{\tau},\qquad v=v_T(1-e^{-t/\tau})
The logarithm acts on a dimensionless ratio. Differentiating gives $a=(v_T/\tau)e^{-t/\tau}=ge^{-t/\tau}$. Its initial value is $g$ and its long-time limit is zero. A general initial speed $v_0$ gives $v=v_T+(v_0-v_T)e^{-t/\tau}$.
~ drag
## Integrate again and test the limits
For release from rest,
= y(t)-y_0=v_T\big[t-\tau(1-e^{-t/\tau})\big].
Differentiate to verify the velocity. At late times the motion approaches a line of slope $v_T$. For very short times, $e^{-t/\tau}\approx1-t/\tau+t^2/(2\tau^2)$, so the expression reduces to $\tfrac12gt^2$ as expected for nearly free fall.
## Follow an object thrown upward
Keep downward positive. An upward launch at speed $u$ has $v_0=-u$. Gravity and drag initially point downward together. From the general solution the highest point is reached when
= 0=v_T-(u+v_T)e^{-t/\tau}
= t_{\rm top}=\tau\ln(1+u/v_T).
The argument of the logarithm exceeds one and the time is positive. Since $\ln(1+x)<x$ for $x>0$, the time is shorter than $\tau u/v_T=u/g$, the no-drag value. At the top drag vanishes for an instant. On the way down the same signed expression $-bv$ now points upward and reduces the downward acceleration.
## Compare a different force model
At higher speed a drag magnitude $cv^2$ can be more appropriate. The signed force opposing motion is $-cv|v|$ in one dimension. During downward fall $mg=cv_T^2$ at terminal speed, giving $v_T=\sqrt{mg/c}$. To distinguish the two models experimentally, measure terminal speed as mass varies while keeping shape and area fixed. Linear drag predicts $v_T$ proportional to mass. Quadratic drag predicts $v_T^2$ proportional to mass.
@ Fall through a fluid with quadratic drag
An object of mass $m$ is dropped from rest. For downward speed $v$, the upward resistance has magnitude $cv^2$. Treat weight as constant and ignore buoyancy. Derive the speed after falling a distance $y$ and the distance needed to reach half its terminal speed.
Take down as positive. Convert $dv/dt$ into $v\,dv/dy$. A substitution for the square of speed will remove the product $v\,dv$.
**Find the limiting speed.** The net force vanishes when $mg=cv_T^2$, so $v_T=\sqrt{mg/c}$. During the fall, Newton’s law gives
= mv\frac{dv}{dy}=mg-cv^2
**Separate with a substitution.** Set $w=v^2$ so $dw=2v\,dv$. Move the factor $v_T^2-w$ under $dw$, and integrate from rest at $y=0$.
= \int_0^{v^2}\frac{dw}{v_T^2-w}=\frac{2c}{m}\int_0^y ds
= -\ln\left(1-\frac{v^2}{v_T^2}\right)=\frac{2cy}{m}
Exponentiate and take the positive speed root.
= v(y)=v_T\sqrt{1-e^{-2cy/m}}
At half the terminal speed, $1-v^2/v_T^2=3/4$. Thus $y=(m/2c)\ln(4/3)$. Since $cv^2$ is a force, $m/c$ has units of length. At large distance the exponential tends to zero and the speed approaches $v_T$, consistent with force balance.
? Under linear drag, how long does a dropped mass take to reach 90 percent of its terminal speed? | Set $0.90=1-e^{-t/\tau}$. Then $e^{-t/\tau}=0.10$ and $t=\tau\ln 10\approx2.30\tau$. Reaching exactly $v_T$ from rest would require an infinite time in this idealized model.
`);

addLessons('mechanics', 2, String.raw`
# Circular motion and radial equations
An object following a circle has a changing velocity vector even at constant speed. A useful coordinate system moves with the object, with one axis tangent to the path and the other toward the center.
^ Why a rotating direction has a derivative
In fixed axes the outward radial unit vector is $\hat r=(\cos\theta,\sin\theta)$. The counterclockwise tangent is $\hat\theta=(-\sin\theta,\cos\theta)$. Differentiate the components using radians and the chain rule.
= \frac{d\hat r}{dt}=\dot\theta\,\hat\theta,\qquad \frac{d\hat\theta}{dt}=-\dot\theta\,\hat r
The first derivative is perpendicular to $\hat r$, consistent with a vector that changes direction at fixed length. For constant radius and angular speed the velocity is $r\dot\theta\,\hat\theta$. Differentiating its direction gives $-r\dot\theta^2\hat r$, which points inward even for clockwise motion.
## Differentiate the rotating directions
For a fixed circle of radius $R$ define $\hat r=(\cos\theta,\sin\theta)$ outward and $\hat\theta=(-\sin\theta,\cos\theta)$ tangent toward increasing angle. Angle is measured in radians. Using $d(\sin\theta)/d\theta=\cos\theta$ and $d(\cos\theta)/d\theta=-\sin\theta$ with the chain rule gives
= \frac{d\hat r}{dt}=\dot\theta\hat\theta,\qquad \frac{d\hat\theta}{dt}=-\dot\theta\hat r.
Differentiate $\vec r=R\hat r$ once to get $\vec v=R\dot\theta\hat\theta$. When differentiating again, both the scalar and the unit vector may change. The product rule $(fg)'=f'g+fg'$ gives
= \vec a=R\ddot\theta\hat\theta-R\dot\theta^2\hat r.
The inward acceleration magnitude is $R\dot\theta^2=v^2/R$. The tangent component is $R\ddot\theta$. Resolve actual interactions to give $\sum F_{\rm inward}=mv^2/R$ and $\sum F_t=m\,dv/dt$ for a tangent along motion. “Centripetal” describes the inward resultant. Adding another force arrow by that name double counts the interactions.
~ radial
## Track contact around a vertical loop
At the bottom of an inside loop a rider has $N-mg=mv_b^2/R$. At the top the inward direction is downward, so $N+mg=mv_t^2/R$. For ordinary contact $N\geq0$. The limiting speed at the top is $\sqrt{gR}$. Below that speed a track pushing inward cannot keep the rider on the circle without a retaining constraint.
## Find the launch speed at the bottom
The radial force equation gives the required speed at the top. To connect it to the bottom, follow the tangential force. Let $\phi$ grow from zero at the bottom to $\pi$ at the top. The uphill tangent component of weight is $-mg\sin\phi$, and distance along the circle is $ds=R\,d\phi$. For frictionless motion,
= mv\,dv=-mgR\sin\phi\,d\phi
= \tfrac12m(v_t^2-v_b^2)=-2mgR.
Set $v_t^2=gR$ for the limiting case. Then $v_b^2=5gR$. Of this squared speed, $4gR$ accounts for the climb and $gR$ remains to maintain contact. This calculation treats the body as a particle with no rotational energy.
## Bank a turn
For a frictionless bank tilted by $\theta$ above horizontal, the normal tilts inward by $\theta$ from vertical. Vertical balance gives $N\cos\theta=mg$. The inward component supplies $N\sin\theta=mv^2/R$. Divide to obtain $\tan\theta=v^2/(Rg)$. At this design speed no sideways friction is needed.
@ When does a bead leave a round dome?
A small bead starts from rest at the top of a smooth fixed hemisphere of radius $R$ and receives a negligible nudge. At what angle from the upward vertical does it lose contact? Treat it as a particle sliding on the outside.
Resolve weight along the tangent to find speed as a function of angle. Then use the inward force equation to find when the surface would have to pull.
**Find the speed along the surface.** Let $\theta$ increase downhill, with arc length $s=R\theta$. The tangential component of weight is $mg\sin\theta$. Because $a_t=v\,dv/ds$, integration gives
= \int_0^v u\,du=gR\int_0^\theta\sin\phi\,d\phi
= v^2=2gR(1-\cos\theta)
**Find the required normal force.** Inward toward the sphere’s center is now the positive radial direction. Weight contributes $mg\cos\theta$ inward and the surface pushes outward. Therefore
= mg\cos\theta-N=\frac{mv^2}{R}
Substitution gives $N=mg(3\cos\theta-2)$. At the top this is $mg$, as expected in the limit of a tiny initial speed. The surface can push only while $N\ge0$.
**At separation**, $N=0$ gives $\cos\theta=2/3$, or about **48.2° from vertical**. Beyond that point gravity alone determines the trajectory. Continuing to impose circular motion would require an inward pull from the dome.
? A car rounds a flat turn of radius 50 m with $\mu_s=0.50$. What is its maximum steady speed without slipping? | Static friction supplies the inward resultant and cannot exceed $\mu_s mg$. Thus $mv^2/R\leq\mu_s mg$ and $v\leq\sqrt{0.50(9.8)(50)}\approx15.7$ m/s. At lower speeds the required friction is less than the limiting value.

# Gravitation, spherical bodies and orbits
Weight and the motion of a moon are consequences of the same interaction. Gravity pulls each mass toward the other, growing weaker with distance. The equations below assume Newtonian gravity, nonrelativistic speeds and well-separated spherical bodies or point masses.
^ Finding the volume of a thin shell
The sphere of radius $s$ has volume $4\pi s^3/3$. Increase its radius by a small thickness $h$ and subtract the old volume to isolate the shell.
= \Delta V=4\pi s^2h+4\pi sh^2+\frac{4\pi}3h^3
Dividing by $h$ and letting $h$ approach zero leaves $4\pi s^2$, the sphere’s surface area. This gives the differential volume $dV=4\pi s^2\,ds$. Multiply by the density at that radius to obtain $dm$. Integrating the volume element from zero to $R$ should give back the original spherical volume.
## Construct the field
Let $\vec r$ point from a source mass $M$ toward a test mass $m$. Newton’s law of universal gravitation is an empirical inverse-square force law.
= \vec F=-\frac{GMm}{r^2}\hat r,\qquad \vec g=\frac{\vec F}{m}=-\frac{GM}{r^3}\vec r
Here $G\approx6.67\times10^{-11}$ N·m²/kg². The minus sign directs the force toward the source. Superposition adds the fields of multiple sources as vectors. At altitude $h$ over a spherical planet of radius $R$, $g(h)/g(0)=[R/(R+h)]^2$. Use distance to the center.
## Move inside a spherical planet
The shell theorem states that a thin uniform spherical shell acts like a central point mass at exterior points and gives zero net field at interior points. Inside, a nearby patch has stronger force per unit mass while the opposite patch spanning the same small solid angle contains more mass. The geometric factors cancel in opposing directions. This result requires spherical symmetry.
For a uniform sphere and $r<R$, only enclosed mass contributes. Constant density gives $M_{\rm enc}=M(r/R)^3$. Therefore
= g(r)=\frac{GM_{\rm enc}}{r^2}=\frac{GM}{R^3}r.
The field magnitude rises linearly from zero at the center, meets $GM/R^2$ at the surface and decreases outside as $1/r^2$. For variable spherical density $\rho(s)$, integrate shells of area $4\pi s^2$ and thickness $ds$ to find enclosed mass.
~ planet
## Derive a circular orbital period
For a small satellite orbiting a much larger mass, gravity supplies the radial acceleration. Set $GMm/r^2=mv^2/r$ and substitute $v=2\pi r/T$.
= v=\sqrt{\frac{GM}{r}},\qquad T^2=\frac{4\pi^2}{GM}r^3.
A graph of $T^2$ against $r^3$ has slope $4\pi^2/(GM)$. Several satellites can therefore measure the mass of their parent without a direct weighing.
## Let both bodies move
Two comparable masses $M$ and $m$ orbit their common center of mass at fixed separation $r$. If their distances to that center are $r_M$ and $r_m$, then $Mr_M=mr_m$ and $r_M+r_m=r$. Thus $r_m=Mr/(M+m)$. Both objects complete each turn with the same angular speed $\omega=2\pi/T$.
= \frac{GMm}{r^2}=m\omega^2\frac{Mr}{M+m}
= T^2=\frac{4\pi^2r^3}{G(M+m)}
The measured period and separation determine the sum of the two masses. Observing the ratio of orbital radii can separate that sum into individual masses. If $m$ is negligible, the larger body sits very close to the center of mass and the earlier satellite formula follows.
@ Gravity inside a planet with a dense core
A spherically symmetric planet has density $\rho(s)=\rho_0(1-s/R)$ at radius $s$ from its center, from zero to surface radius $R$. Find its internal field magnitude as a function of radius and identify where that magnitude is greatest.
At radius $r$, only shells inside $r$ contribute to the net gravitational field. Use $s$ to label the thin shells and keep the observation radius $r$ fixed while integrating.
**Count the enclosed mass.** A spherical shell of area $4\pi s^2$ and thickness $ds$ has volume $4\pi s^2 ds$. Multiply by its density and sum to $r$.
= M(r)=4\pi\rho_0\int_0^r\left(s^2-\frac{s^3}{R}\right)ds
= M(r)=4\pi\rho_0\left(\frac{r^3}{3}-\frac{r^4}{4R}\right)
**Apply spherical symmetry.** By the shell theorem, divide $GM(r)$ by $r^2$ to find the inward field magnitude.
= g(r)=4\pi G\rho_0\left(\frac r3-\frac{r^2}{4R}\right)
Its derivative is $4\pi G\rho_0(1/3-r/(2R))$, positive near the center and negative near the surface. The maximum is at **two thirds of the planetary radius**. Near the center the field rises linearly from zero. At the surface the enclosed mass is $\pi\rho_0 R^3/3$ and the field equals $GM(R)/R^2$. Outside the field decreases, so the interior maximum is also the global one.
? A satellite moves to a circular orbit of four times the original radius. Compare its field strength, speed and period. | Field magnitude falls by $4^2=16$. Speed scales with $r^{-1/2}$, so it halves. Period scales with $r^{3/2}$ and grows by a factor of eight. The circumference quadruples while speed halves.
`);

addLessons('mechanics', 3, String.raw`
# Work as a line integral
Pull a suitcase with a handle tilted above the horizontal. Your force has an upward component and a forward component. Only the component along the actual displacement contributes to the mechanical work on the suitcase.
^ Replacing a path by one parameter
To add contributions along a curve, describe every coordinate using the same parameter $u$. For a quarter circle of radius $R$, take $x=R\cos u$ and $y=R\sin u$ with $u$ running from 0 to $\pi/2$. Differentiate both components.
= dx=-R\sin u\,du,\qquad dy=R\cos u\,du
A small displacement now has length $\sqrt{dx^2+dy^2}=R\,du$ for increasing $u$. In a dot product keep the individual signed components. For instance, a force pointing right does negative work along this path because $dx$ is negative. Reversing the route reverses the integration limits.
## Begin with a small displacement
Mechanical work transfers energy through a force acting over a displacement of its application point. For a constant force on a particle along a straight displacement, $W=F\Delta r\cos\theta=\vec F\cdot\Delta\vec r$. The sign measures the direction of energy transfer. A perpendicular force does zero work even when it changes the trajectory.
For a curved path or varying force, split the motion into tiny straight displacements. Evaluate the force locally, calculate the dot product on each piece and add them. In the limit,
= W_{A\to B}=\int_A^B\vec F\cdot d\vec r=\int_A^B(F_x\,dx+F_y\,dy+F_z\,dz).
A joule is one newton-meter. In one dimension this becomes the signed area under $F_x$ as a function of $x$. Reversing the displacement reverses the integration limits for a given position-dependent force. A drag force may itself reverse when the motion reverses.
~ work
## Calculate with a path equation
In SI units let $\vec F=(2x,3)$ act on a particle moving from $(0,0)$ to $(2,4)$ along $y=x^2$. The differentials satisfy $dy=2x\,dx$. Replace both components of displacement before integrating.
= W=\int_0^2 {(2x+3\cdot2x)}\,dx=[4x^2]_0^2=16\ \mathrm J
Check by following a horizontal then vertical route. The first piece contributes $\int_0^2 2x\,dx=4$ J. The second contributes $3(4)=12$ J. The agreement follows from this particular force field. Some fields give different answers for different paths.
## Use a time parameter
If the path is known as $\vec r(t)$, then $d\vec r=\vec v\,dt$. Integrating $\vec F(t)\cdot\vec v(t)$ over time can be easier than eliminating time between coordinates. Each representation measures the same work along the actual path.
## Check the integral by changing the clock
Travel along the earlier parabola using $x=2t^2$ and $y=4t^4$ for $0\le t\le1$ in SI units. The velocity components become $4t$ and $16t^3$. Evaluate the force **where the particle is at that instant**. Its components are $4t^2$ and 3. Taking the dot product with velocity,
= \vec F\cdot\vec v=(4t^2)(4t)+3(16t^3)=64t^3
= W=\int_0^1 64t^3\,dt=16\ \mathrm J
The rate of energy transfer varies over the trip. The total agrees with the first calculation. For any force determined by position alone, retracing a given route more slowly changes the rate while preserving the work. This need not hold for speed-dependent drag.
@ Integrate a force around a quarter circle
A force field is $\vec F=b(-y\,\hat{\imath}+x\,\hat{\jmath})$, where $b$ has units N/m. Find the work from $(R,0)$ to $(0,R)$ first along a counterclockwise circular arc centered at the origin, then along the straight chord. Is the force conservative?
Use the polar angle as a parameter on the arc. For the chord use $y=R-x$ and remember the sign of $dx$ during the trip.
**Follow the arc.** Write $x=R\cos\theta$ and $y=R\sin\theta$. The small displacement is $R(-\sin\theta,\cos\theta)d\theta$, parallel to the force $bR(-\sin\theta,\cos\theta)$ for $b>0$. Their dot product contains $\sin^2\theta+\cos^2\theta=1$.
= W_{\rm arc}=\int_0^{\pi/2}bR^2\,d\theta=\frac{\pi bR^2}{2}
**Follow the chord.** On this line $dy=-dx$. Use both force components and the decreasing horizontal coordinate.
= dW=b{(-y\,dx+x\,dy)}=-b{(x+y)}\,dx
= W_{\rm chord}=-bR\int_R^0 dx=bR^2
For nonzero $b$ the same endpoints give different amounts of work. Going out along the arc and back along the chord gives net work $bR^2(\pi/2-1)$. A potential depending only on position could not change by a nonzero amount after returning to the starting point, so the field is nonconservative.
? A force $F_x=6-2x$ in SI units acts as a particle moves from 0 to 5 m. Find its work. | Integrate $[6x-x^2]_0^5=30-25=5$ J. The force changes sign at 3 m. The positive triangle has area 9 J and the negative triangle has area $-4$ J. Adding absolute areas would give an incorrect net work.

# Deriving the work–energy theorem
A changing force makes acceleration difficult to track over time. If the goal is the speed at a location, the net work provides a direct connection between the path and the two endpoint speeds.
^ Differentiating a squared speed
Write the speed squared in components. Each square differentiates by the chain rule, bringing down a factor of two and multiplying by the component’s time derivative.
= \frac d{dt}(v_x^2+v_y^2+v_z^2)=2v_xa_x+2v_ya_y+2v_za_z
The right side is $2\vec v\cdot\vec a$. This identity is valid even when the direction of motion changes. If acceleration is perpendicular to velocity, the dot product vanishes and the speed squared is momentarily stationary. Multiplying by half the constant mass turns the identity into a statement about the rate of change of kinetic energy.
## Start from Newton’s law
For a particle of fixed mass, $\vec F_{\rm net}=m\,d\vec v/dt$. In a short time $dt$ its displacement is $\vec v\,dt$. Substitute both into the definition of work.
= dW_{\rm net}=m\frac{d\vec v}{dt}\cdot\vec v\,dt=m\vec v\cdot d\vec v
Use the product rule on $v^2=\vec v\cdot\vec v$. Differentiating either of the two factors gives the same term, so $d(v^2)=2\vec v\cdot d\vec v$. This explains the factor one half.
= W_{\rm net}=\int_i^f \frac m2\,d(v^2)=\tfrac12mv_f^2-\tfrac12mv_i^2=\Delta K
The theorem holds along curved paths and for time-dependent forces. It predicts speed because the dot product removes the direction information. If the net force is always perpendicular to velocity the speed stays constant and the momentum vector can still turn.
## Combine several interactions
A 2.0 kg cart starts at 3.0 m/s on a horizontal track. An actuator pulls with $F_x=8-x$ N for position $x$ in meters from 0 to 4. A constant 2.0 N resistance opposes the motion. Weight and normal do no work as the particle moves horizontally.
= W_{\rm net}=\int_0^4(8-x-2)\,dx=16\ \mathrm J.
Initial kinetic energy is 9 J, so final kinetic energy is 25 J. The speed is $\sqrt{2K/m}=5$ m/s. Using the force at only one endpoint would miss the changing force while tracking acceleration in time would complicate the calculation.
~ netWork
## Find where the cart moves fastest
The accumulated work up to $x$ is $6x-x^2/2$ in joules for the extended model. Differentiating the energy gives
= \frac{dK}{dx}=6-x=F_{\rm net}(x).
On the outward trip the kinetic energy rises until $x=6$ m and falls beyond that point. At the maximum the net force is zero and $K=27$ J. The cart is still moving at $\sqrt{27}\approx5.20$ m/s. From 6 m to 8 m the negative triangular area removes 2 J, just the amount gained from 4 m to 6 m. Thus the positions at 4 m and 8 m share a speed even though their accelerations have opposite signs.
## Check whether a path is reachable
For motion in one dimension, $K(x)=K_i+\int_{x_i}^xF_{\rm net}(s)\,ds$. If this expression reaches zero before the proposed destination, check for a turning point. A negative kinetic energy would mean the assumed motion is physically impossible.
@ Can a cart reach the end of the track?
On a horizontal track a 1.0 kg cart experiences a net force $F_x=4x-8$ in SI units from $x=0$ to $x=5$ m. It starts at the origin moving right at 3.0 m/s. The total work calculated to 5 m is positive. Does the cart get there without assistance?
Compute kinetic energy as a function of the intermediate position. A continuous path must be accessible everywhere between the starting and ending points.
**Accumulate work only as far as a variable point.** The force starts negative and changes sign at $x=2$ m. Initial kinetic energy is $\tfrac12(1)(3)^2=4.5$ J. The work–energy theorem gives, in SI units,
= K(x)=4.5+\int_0^x(4s-8)\,ds
= K(x)={4.5+2x^2-8x}={2(x-2)^2-3.5}
**Locate the first forbidden position.** Kinetic energy cannot be negative. At 2 m the proposed value is $-3.5$ J, so the cart must stop earlier. Set $K=0$ and choose the first root encountered while moving right.
= x_{\rm stop}=2-\sqrt{1.75}\approx0.677\ \mathrm m
The force is still leftward there, so the cart reverses. Although $K(5)=14.5$ J by algebra, the region around 2 m divides the accessible intervals. Substituting only the endpoint into a work formula would overlook the barrier.
? A 0.50 kg particle moving at 6 m/s experiences $F_x=-3x$ in SI units starting at $x=0$. At what positive position does it first stop? | Its initial kinetic energy is 9 J. The work to position $x$ is $-3x^2/2$. Set the sum equal to zero, obtaining $x=\sqrt6\approx2.45$ m. The negative force then accelerates it back toward the origin.

# Conservative forces and potential-energy functions
When work depends only on endpoints, we can assign a stored energy to each configuration. The energy difference then accounts for the force’s work on any route between them.
^ Finding a partial derivative
A function of two coordinates assigns one value to every point on a plane. To find its slope along the $x$ direction, walk along a line with $y$ fixed. For the numerical function $U=2xy^2+3x^2+4y$, treat $y$ exactly like a constant in that step.
= \frac{\partial U}{\partial x}=2y^2+6x,\qquad \frac{\partial U}{\partial y}=4xy+4
At $(1,2)$ the slopes are 14 and 12. For a small diagonal move, the first-order change is approximately $14\Delta x+12\Delta y$. A term can vanish in one partial derivative while still contributing in the other.
## Test for path dependence
A conservative force does zero net work around every closed path in its domain. If two routes between A and B gave different works, traveling out along one and back along the other would have nonzero total work. Conversely, zero work around every closed route makes any two endpoint-to-endpoint works agree.
Choose a reference position $x_0$ with assigned energy $U(x_0)$. To preserve the sign convention that positive work reduces stored energy, define
= U(x)-U(x_0)=-\int_{x_0}^x F(s)\,ds.
Differentiate with respect to the upper endpoint. A small step $dx$ adds area $F(x)dx$ to the integral, so
= F(x)=-\frac{dU}{dx}.
A constant shift in $U$ leaves the force unchanged. In several dimensions use the negative slope along each coordinate, holding the other coordinates fixed. For example $F_x=-\partial U/\partial x$.
## Build spring and gravitational energies
For $F_s=-kx$, integrate $-\int_0^x(-ks)\,ds=kx^2/2$. For vertical coordinate $y$ upward and nearly constant downward gravity $F_y=-mg$, integration gives $U(y)-U(0)=mgy$. These are both signed negative areas of the associated force functions.
For $\vec F=(2x,3)$, one potential is $U=-x^2-3y+C$. Its change from $(0,0)$ to $(2,4)$ is $-16$ J, confirming the work obtained by integrating along the curve.
## Identify a nonconservative example
Suppose $\vec F=(y,0)$ in SI units. From $(0,0)$ to $(1,1)$, go horizontally first and then up. The horizontal force initially vanishes and the vertical leg is perpendicular to it, giving zero work. Go up first and then horizontally. The second route gives 1 J. No single endpoint potential can represent that force on the plane.
~ workPath
## Screen a proposed potential using partial derivatives
If a smooth potential exists, then $F_x=-\partial U/\partial x$ and $F_y=-\partial U/\partial y$. Differentiate the first with respect to $y$ and the second with respect to $x$. For continuous second derivatives the order of differentiation does not matter, so the results must agree.
= \frac{\partial F_x}{\partial y}=\frac{\partial F_y}{\partial x}
The diagram’s field gives 1 N/m on the left and zero on the right. The failed equality catches the same path dependence as the two-route test. Equality throughout a smooth region with no holes is sufficient in the plane. If points are excluded, a loop enclosing a hole may require a separate check.
@ A force that follows a curved path
A particle moves in the field $\vec F=(-2axy,-ax^2)$ with $a>0$ in N/m². Build a potential with $U(0,0)=0$, then find the field’s work from $(0,0)$ to $(L,2L)$. Verify the work along the path $y=2x^2/L$.
When integrating the $x$ component, hold $y$ fixed. A term depending only on $y$ disappears under an $x$ derivative, so save room for it and check the second component.
**Recover the potential.** The work relation $dU=-F_x\,dx-F_y\,dy$ requires $\partial U/\partial x=2axy$. Integrate with respect to $x$.
= U(x,y)=ax^2y+g(y)
Differentiate this expression with respect to $y$. It gives $ax^2+g'(y)$. Matching $-F_y=ax^2$ forces $g'(y)=0$, and the chosen zero sets the remaining constant to zero. Thus $W=-\Delta U=-2aL^3$.
**Check the curved route.** With $y=2x^2/L$, the small vertical displacement is $dy=(4x/L)dx$. Project the force along both changes.
= W=\int_0^L\left(-\frac{4ax^3}{L}-\frac{4ax^3}{L}\right)dx
= W=-\frac{8a}{L}\left[\frac{x^4}{4}\right]_0^L=-2aL^3
The same value follows from either method. Constructing a single potential valid throughout the plane establishes path independence for every route, beyond this one check.
? A spring-like interaction has $U(x)=ax^4+bx^2+C$. Find the force and describe its direction for $a,b>0$. | Differentiate and reverse the sign to obtain $F=-4ax^3-2bx$. For $x>0$ both terms are negative and for $x<0$ both are positive. The force restores the particle toward zero. The arbitrary offset $C$ contributes no force.
`);

addLessons('mechanics', 3, String.raw`
# Potential graphs, stability and turning points
A potential-energy curve tells you both the local force and the range of motion accessible at a given total mechanical energy. These are different readings of the same graph. Look at its slope for force and its vertical distance from the energy line for kinetic energy.
^ What the second derivative tells you
At a point where $U'(x_0)=0$, the sign of $U''$ describes the change in slope. If it is positive, the slope crosses from negative to positive, yielding a local minimum. A negative second derivative gives a local maximum.
Consider $U=x^4$ and $U=-x^4$. At zero both satisfy
= U'(0)=0,\qquad U''(0)=0.
The first still has a minimum because $x^4$ is positive on either side. The second has a maximum. When the test is inconclusive, compare nearby values or inspect the force on both sides. A zero second derivative alone cannot classify an equilibrium.
## Find and classify equilibria
An equilibrium $x_e$ requires $F(x_e)=0$, hence $U'(x_e)=0$ for a differentiable potential. At a local minimum, displacement to the right gives positive slope and a leftward restoring force. Displacement to the left gives the reverse. This is stable. A local maximum has forces directed away on both sides and is unstable.
The second derivative tests the local shape. If $U''(x_e)>0$ there is a minimum. If $U''(x_e)<0$ there is a maximum. When $U''=0$ inspect the actual curve. For instance $U=x^4$ has a stable minimum at zero despite zero second derivative there. A flat interval has zero force throughout and can give neutral equilibrium.
~ potential
## Apply the tests
For $U=(x^2-1)^2$ in SI units,
= U'=4x(x^2-1),\qquad U''=12x^2-4.
Equilibria are $x=0,\pm1$ m. At the origin $U''=-4$ J/m², so a small displacement grows. At either outer point $U''=8$ J/m², so the force tends to restore the particle. The central barrier is 1 J high relative to each minimum.
## Draw a horizontal total energy
For fixed mechanical energy $E$, solve $K=E-U(x)\geq0$. The speed is $\sqrt{2[E-U(x)]/m}$. At an ordinary endpoint where $E=U$ and the slope is nonzero, speed vanishes and force turns the particle around. If the particle is exactly at rest at an equilibrium, it stays there in the ideal model.
With $E=0.25$ J in the right well, $(x^2-1)^2=0.25$ gives turning points $\sqrt{0.5}$ and $\sqrt{1.5}$ m. The left well is also allowed by the energy inequality but is disconnected by a forbidden region. A classical trajectory cannot jump between them.
## What happens right at the barrier energy?
At exactly 1 J, energy permits $x=0$ with zero speed. For a particle approaching from the right,
= K=1-(x^2-1)^2=2x^2-x^4
in SI units. Near the origin the $x^4$ term becomes negligible. Speed is then proportional to $x$. Write $dx/dt\approx-cx$ with a positive constant $c$. Separating variables gives $\ln(x/x_0)\approx-ct$, so the particle approaches the top exponentially slowly. In this ideal model it takes infinite time to reach the unstable equilibrium from a different position at this exact energy. Crossing in finite time requires more energy than the barrier height.
@ A flat minimum the curvature test misses
A 2.0 kg particle moves in one dimension with potential $U(x)=ax^4$, where $a=2.0$ J/m⁴. Is $x=0$ stable? If released from rest at $x=1.0$ m, find the other turning point and its speed at the origin. Could it be a simple harmonic oscillator?
Classify the point using the sign of the force on each side if the second derivative gives zero. Compare the total energy with the lowest potential.
**Test the equilibrium.** The force $F=-dU/dx=-4ax^3$ vanishes at zero. The second derivative $U''=12ax^2$ also vanishes there, so the usual curvature test is inconclusive. For $x>0$ the force points left. For $x<0$ it points right. Every nonzero displacement raises potential, so the origin is a stable minimum.
**Use the energy line.** Released from 1.0 m, the particle has total energy 2.0 J. At a turning point all of that energy is potential, giving $2x^4=2$ in SI units. The other real root is $x=-1.0$ m.
= v(0)=\sqrt{\frac{2[E-U(0)]}{m}}=\sqrt2\ \mathrm{m/s}
Its first crossing is leftward. The force per unit displacement is $F/x=-4ax^2$, which varies with position and tends to zero near the origin. Although the motion repeats, there is no constant positive spring stiffness that generates this motion.
? For $U(x)=(x^2-1)^2$ in SI units, a 2 kg particle has total energy 0.25 J. Find its speed and force at $x=1$ m. | The potential is zero at the minimum, so $K=0.25$ J and $v=\sqrt{2(0.25)/2}=0.50$ m/s. The slope and force are zero at that instant. The nonzero velocity carries the particle through equilibrium.
`);

addLessons('mechanics', 3, String.raw`
# Gravitational energy beyond Earth’s surface
The simple $mgh$ expression assumes a constant field. A spacecraft rising a distance comparable to Earth’s radius moves through a substantially changing field. Start with the full force and integrate it.
^ Integrating to an infinite endpoint
An integral ending at infinity is a limit of integrals ending at finite values. For a starting radius $R>0$, replace the upper endpoint by $b$. The derivative of $-1/r$ is $1/r^2$, so
= \int_R^b \frac{dr}{r^2}=\frac1R-\frac1b.
Let $b$ increase without bound. The last term tends to zero, leaving $1/R$. Repeating this procedure with $1/r$ gives $\ln(b/R)$, which grows without bound. A force that tends to zero at large distances need not give a finite work integral. The rate of decrease matters.
## Choose a reference at infinity
For mass $m$ outside a sphere of mass $M$ take $r$ as the outward radial coordinate. The force component $F_r=-GMm/r^2$ is negative. Setting $U(\infty)=0$ gives
= U(r)=-\int_{\infty}^r\left(-\frac{GMm}{s^2}\right)ds=-\frac{GMm}{r}.
The negative value means that positive energy is needed to separate a stationary bound pair to infinity. Differentiate to check $-dU/dr=-GMm/r^2$. Tangential displacements are perpendicular to the force and contribute zero work, so only the change in radius matters even along a curved trajectory.
## Recover the surface formula
Raise the object from radius $R$ to $R+h$. Subtract the endpoint values before approximating.
= \Delta U=GMm\left(\frac1R-\frac1{R+h}\right)=\frac{GMm h}{R(R+h)}.
If $h\ll R$ then $R+h\approx R$, giving $\Delta U\approx(GM/R^2)mh=mgh$. For any positive height, using the constant surface value of $g$ overestimates the energy needed because the field weakens.
~ gravityHeight
## Decide how high is low enough
Use $g_0=GM/R^2$ for the surface value. Divide the exact expression by that factor to write $\Delta U=mg_0h/(1+h/R)$. The fractional overestimate relative to the exact value is unusually simple.
= \frac{mg_0h-\Delta U}{\Delta U}=\frac hR
For a planet of radius 6,400 km, climbing 64 km makes the constant-field estimate 1 percent too high. Climbing a full radius makes it twice the actual value. The exact result approaches the finite limit $GMm/R$ as height increases without bound. A constant field would imply an unlimited energy cost, which would make the escape problem impossible to describe correctly.
## Set the escape condition
A projectile just able to recede to infinite distance reaches it with zero limiting kinetic energy. With negligible atmosphere and no further propulsion, the minimum initial energy is zero on the chosen scale.
= \tfrac12 mv_{\rm esc}^2-\frac{GMm}{r}=0,\qquad v_{\rm esc}=\sqrt{\frac{2GM}{r}}.
This is $\sqrt2$ times the circular-orbit speed at the same radius. The mass of the projectile cancels when $M\gg m$. Zero total energy is the escape threshold for a trajectory that does not intersect the planet. A negative total energy gives a bound orbit or a collision, while a positive energy allows nonzero speed at infinity.
@ Fall through a tunnel to the center of a planet
An ideal spherical planet has uniform density, mass $M$ and radius $R$. A narrow tunnel leads from its surface to its center. Derive the speed at the center of a small object released from rest at the surface. Ignore rotation, drag and the missing tunnel mass.
The full mass acts like a point mass only outside the sphere. Use the mass enclosed at each smaller radius to find the force before integrating work.
**Find the interior force.** The fraction of mass inside radius $r$ is the fraction of spherical volume, $r^3/R^3$. By the shell theorem, the remaining shells exert zero net force. Taking outward as positive gives
= F_r=-\frac{Gm}{r^2}\frac{Mr^3}{R^3}=-\frac{GMm}{R^3}r
**Keep the limits in the direction of travel.** The object moves from radius $R$ toward zero. The force and the differential displacement both point inward, so the work is positive.
= W=\int_R^0-\frac{GMm}{R^3}r\,dr=\frac{GMm}{2R}
The initial speed is zero, so $mv^2/2=W$ gives $v=\sqrt{GM/R}$. With the surface field $g_s=GM/R^2$, this is $\sqrt{g_sR}$.
**Check the average force.** The field magnitude decreases linearly from $g_s$ to zero. The area of the resulting force triangle is $mg_sR/2$, matching the integral. Although the force vanishes at the center, the speed there is maximal.
? A projectile is launched radially from radius $R$ with half the local escape speed. How far from the center does it get? | Its initial kinetic energy is one quarter of $GMm/R$, so total energy is $-3GMm/(4R)$. At the highest point its speed vanishes, giving $-GMm/r_{\max}=-3GMm/(4R)$. The maximum radius is $4R/3$ and its height gain is $R/3$.

# Mechanical energy, friction and systems
A block sliding across a rough table slows down. Mechanical energy decreases, while the block and table warm slightly. A complete energy balance depends on whether the table and its thermal energy are included.
^ Path length and an absolute value
Imagine a block sliding along a plank. The relative position is $x_b-x_p$, and its derivative is $v_b-v_p$. To find how much surface slides past the other, integrate the magnitude of that relative velocity.
= d_{\rm slip}=\int_{t_1}^{t_2}|v_b-v_p|\,dt
Suppose the relative speed is 2 m/s to the right for 3 s and 1 m/s to the left for 2 s. The signed change is $6-2=4$ m, while 8 m of sliding occurred. When the relative velocity changes sign, split the integral there to keep each sliding distance positive.
## Move conservative work to the left
Start with $\Delta K=W_c+W_{\rm other}$, where $W_c=-\Delta U$ is work by the modeled conservative interactions. Rearranging gives
= \Delta(K+U)=W_{\rm other}.
For a system including the interacting objects, stored energy accounts for the conservative transfers. Do not add the work by gravity again if the Earth–object potential energy is already included. If kinetic friction is treated as an external force on a sliding particle along a fixed track, its work is $-\int f_k\,ds$ where $ds$ is positive path length.
For a stationary track included in the system, thermal energy increases by $f_k d_{\rm slip}$ for constant friction magnitude and relative sliding distance $d_{\rm slip}$. If both surfaces move, the displacement of the upper block may differ from their relative sliding distance. Friction can do positive work on a box carried along a moving belt while internal energy still rises due to sliding.
~ slidingHeat
## Derive the loss from the two contact forces
In the diagram the 1 kg block loses 2 m/s of speed each second and the 2 kg plank gains 1 m/s each second. Set $6-2t=t$ to find the common speed of 2 m/s after 2 s. Integrating the two velocities gives displacements of 8 m and 2 m over that time.
The block receives $-2(8)=-16$ J of friction work. The plank receives $+2(2)=4$ J. Although the two forces cancel in the momentum equation, they act through different distances. Their total work is
= -f_k\Delta x_b+f_k\Delta x_p=-f_k(\Delta x_b-\Delta x_p).
The missing 12 J of kinetic energy equals the thermal gain from 6 m of relative sliding. After the speeds match, no horizontal force is needed to maintain their common velocity.
## Solve a rough approach to a spring
A 2 kg block at 4 m/s reaches an uncompressed spring of stiffness 100 N/m on a horizontal surface with constant kinetic friction 3 N. During compression $x$ both the elastic energy and the dissipated energy increase. At the first stop,
= \tfrac12(2)(4)^2=\tfrac12(100)x^2+3x
The positive root of $50x^2+3x-16=0$ gives $x\approx0.536$ m. Check the dimensions of each term in joules. The frictionless prediction is $\sqrt{32/100}\approx0.566$ m, larger as expected.
## Decide what happens next
At maximum compression, kinetic friction no longer describes the instant of rest. Compare spring force $kx$ with the largest available static friction. If the spring can overcome the static limit, slipping resumes in the opposite direction. Friction then changes direction and again removes mechanical energy.
@ Slide into a progressively rougher patch
A block enters a horizontal strip of length $L$ at speed $u$. Its kinetic friction coefficient varies as $\mu_k(x)=\mu_0x/L$ for $0\le x\le L$. Find the minimum entry speed to reach the far edge and the stopping distance for a slower entry.
Each short length dissipates a different amount of energy. Keep the endpoint variable until you know whether the block traverses the entire strip.
**Choose the system.** For the block alone, friction does negative work. For the block and fixed strip together, the same mechanical energy loss becomes thermal energy. Since the strip is horizontal, the normal force is $mg$.
= \Delta E_{\rm th}(x)=\int_0^x\frac{\mu_0s}{L}mg\,ds=\frac{\mu_0mgx^2}{2L}
The block has remaining kinetic energy $mu^2/2-\Delta E_{\rm th}$. At the threshold for reaching the far edge, set $x=L$ and this energy equal to zero.
= \frac12mu_{\min}^2=\frac12\mu_0mgL
= u_{\min}=\sqrt{\mu_0gL}
For an entry below this speed, solve the same zero-energy condition with $x$ unknown. The positive root is $x_{\rm stop}=u\sqrt{L/(\mu_0g)}$. For example, half the threshold speed carries the block halfway across. The strip’s average friction coefficient up to $x$ is half its endpoint value, consistent with a triangular force graph. Mass cancels because both initial kinetic energy and friction scale with it.
? A block travels 2 m right and 2 m left on a fixed rough level track under a constant 5 N friction magnitude. How much energy does friction dissipate? | The force opposes each leg, so its work is $-5(2)-5(2)=-20$ J. The block and track gain 20 J of thermal energy in the idealized model. The net displacement vanishes but the relative sliding distance is 4 m.

# Power and variable-rate energy transfer
Two motors can lift identical loads through the same vertical distance and require the same ideal work. The faster lift requires more average power. At one instant power also depends on how a force is aligned with velocity.
^ Using a rate to recover a changing speed
If a quantity has a constant time derivative, its value grows linearly. A constant derivative of the **square** of a variable leads to a different law. For example, suppose $d(v^2)/dt=C$ for a positive constant $C$. Integrating from time zero gives
= v^2-v_0^2=Ct,\qquad |v|=\sqrt{v_0^2+Ct}.
Doubling the time doubles the increase in speed squared. From rest, quadrupling the time doubles the speed. Differentiate the square to check the model. Since $2v\,dv/dt=C$, a larger positive velocity requires a smaller acceleration. The formula becomes singular at zero speed, a limitation of the ideal constant-power start.
## Differentiate the work integral
Average power is transferred energy divided by elapsed time. To obtain the instantaneous power due to a force, use $dW=\vec F\cdot d\vec r$ at the force application point and divide by $dt$.
= P=\frac{dW}{dt}=\vec F\cdot\vec v=Fv\cos\theta.
For a particle the sum of powers is $dK/dt$. A large perpendicular force can turn the motion with zero power. A force opposing velocity supplies negative mechanical power to the particle. Power has SI units J/s, called watts.
A 20 kg crate rises at steady 0.50 m/s. The upward force balances weight, so the lifting power is $mgv=98$ W. The net power on the crate’s kinetic energy is zero because gravity supplies $-98$ W. The energy delivered goes into gravitational potential energy of the crate–Earth system.
## Derive motion under constant power
If constant positive net power $P$ goes into the kinetic energy of a mass moving along a line, integrate $dK/dt=P$ from time zero.
= \tfrac12 m(v^2-v_0^2)=Pt,\qquad v=\sqrt{v_0^2+\frac{2Pt}{m}}
For forward motion with no drag the required force is $F=P/v$, decreasing as speed rises. This ideal model cannot begin exactly from rest with finite force. A real motor has a force or torque limit at low speeds.
~ power
## Explain the curvature of the speed graph
For the cart in the graph, $v^2=4+10t$ in SI units. Differentiating both sides gives $2v\,dv/dt=10$, so $a=5/v$. Differentiating once more yields
= \frac{da}{dt}=-\frac{5}{v^2}\frac{dv}{dt}=-\frac{25}{v^3}.
The speed curve bends downward everywhere although its slope remains positive. At 2 m/s the acceleration is 2.5 m/s². At 4 m/s it is only 1.25 m/s². For a laboratory test, plotting $v^2$ against time should remove that curvature. The slope equals $2P/m$, so a measured slope and known mass determine the net power without estimating individual forces.
## Use data or a changing power function
For measured $P(t)$ integrate the area under the power curve to obtain energy. If $P(t)=40+6t$ W with $t$ in seconds, the first five seconds deliver $[40t+3t^2]_0^5=275$ J. The average power is 55 W although the final power is 70 W. Efficiency is useful output energy divided by total input energy over the same interval, or the corresponding ratio of steady powers.
@ How far does a constant-power cart travel?
A motor supplies constant mechanical power $P>0$ to a cart of mass $m$ moving along a level track with initial speed $v_0>0$. Ignore losses. Derive the distance needed to double its speed and compare its initial and final accelerations.
Power gives energy per time. If the question asks for distance, use $P=Fv$ and the chain rule to replace $dv/dt$ with $v\,dv/dx$.
**Convert power to force.** Since the motor pushes along the velocity, $F=P/v$. This force decreases as speed rises. Newton’s law therefore gives
= m\frac{dv}{dt}=\frac Pv
= mv^2\frac{dv}{dx}=P
**Sum small distances.** Choose $x=0$ at speed $v_0$. Solve the equation for $dx$ and integrate until speed is $2v_0$.
= D=\frac mP\int_{v_0}^{2v_0}v^2\,dv
= D=\frac{m}{3P}\big[(2v_0)^3-v_0^3\big]=\frac{7mv_0^3}{3P}
Because $a=P/(mv)$, the final acceleration is half the initial one. A time check uses the energy gain $\Delta K=3mv_0^2/2$. Dividing by power gives $\Delta t=3mv_0^2/(2P)$, and the average speed $D/\Delta t=14v_0/9$ lies between the endpoint speeds. The nonzero initial speed avoids an infinite-force prediction at rest.
? A vehicle faces a resistive force $cv^2$ at high speed. How does its limiting speed change if the available steady drive power doubles? | At limiting speed, drive power equals resistive power $cv^2v=cv^3$. Thus $v=(P/c)^{1/3}$. Doubling power raises speed by a factor $2^{1/3}\approx1.26$ assuming $c$ is unchanged.
`);

addLessons('mechanics', 4, String.raw`
# The center of mass of a continuous body
A rod can translate and spin at the same time. One point, its center of mass, has a particularly simple equation of motion. To locate that point, weight each position by the mass located there.
^ Turning a distribution into a weighted average
Imagine slicing a rod into many short intervals. The fraction of total mass in one slice is $\lambda(x)\Delta x/M$, where $\lambda$ is mass per length. In the limit these fractions must sum to one.
= \int_0^L\frac{\lambda(x)}M\,dx=1
Multiplying each fraction by its position before adding gives the weighted mean position. Multiplying by $x^2$ instead would give the mean squared position. For a uniform rod the weight per unit length is $1/L$. Then $\int_0^L x\,dx/L=L/2$, as symmetry predicts. Check the units of the result against the quantity being averaged.
## From particles to an integral
Two masses on a light rod balance about $x_{\rm cm}$ when their signed moments about that point sum to zero. Generalize $\sum m_i(x_i-x_{\rm cm})=0$ to many pieces and solve. For pieces that become arbitrarily small the sum becomes an integral.
= \vec r_{\rm cm}=\frac{\sum_i m_i\vec r_i}{M}=\frac1M\int\vec r\,dm,\qquad M=\int dm
The units of the numerator are kg·m. Choose a mass element appropriate to the geometry. Linear density $\lambda$ gives $dm=\lambda\,dx$ on a straight rod. Surface density $\sigma$ gives $dm=\sigma\,dA$ on a thin plate. Volume density $\rho$ gives $dm=\rho\,dV$. A symmetry plane of the mass distribution must contain the center of mass.
## Normalize the density before taking moments
Let a rod extend from 0 to $L$ with $\lambda(x)=ax$. Its density rises linearly from the left end. Begin by finding total mass.
= M=\int_0^L ax\,dx=\frac{aL^2}{2}
= x_{\rm cm}=\frac{1}{M}\int_0^L x(ax)\,dx=\frac{aL^3/3}{aL^2/2}=\frac{2L}{3}
The result lies between the midpoint and the denser end. The parameter $a$ cancels because multiplying every piece by the same factor leaves relative mass fractions unchanged.
~ centroid
## Explain the straight-line response of the balance point
In the graph the 1 m rod has $\lambda(x)=1+b(2x-1)$ in SI units. The adjustment is negative on one side of the midpoint and positive on the other for $b>0$. Its integral vanishes because $[x^2-x]_0^1=0$. The rod therefore keeps the same mass for every setting of $b$.
The adjustment to the first moment does not vanish. Material added near the right end has a larger lever arm than the same mass removed near the left end. With total mass 1 kg,
= x_{\rm cm}=\int_0^1(x+2bx^2-bx)\,dx=\frac12+\frac b6
in metres. At $b=1$ the density is proportional to $x$, agreeing with the earlier $2L/3$ result. Reversing $b$ reflects the balance point about the midpoint.
## Use subtraction for holes
For a uniform plate with an off-center circular hole, imagine the complete plate and subtract the mass and first moment of the removed disk. If the complete plate’s center is at zero and the cutout of mass $m$ was centered at $x_h>0$, the remaining center is $-mx_h/(M-m)$. The shift is away from the hole. A center of mass can lie in an empty region, as for a thin ring.
@ Find the balance point of a semicircular wire
A thin uniform wire of mass $M$ is bent into the upper half of a circle of radius $R$ centered at the origin. Derive its center of mass. Why would using a strip of area give a different answer?
The mass lies on a curve. Use the polar angle $\theta$ to label small pieces and convert their arc lengths $R\,d\theta$ into masses.
**Use symmetry first.** Equal pieces at opposite horizontal coordinates cancel in the $x$ moment, so $x_{\rm cm}=0$. Every piece lies at or above the horizontal axis, so expect a positive $y_{\rm cm}$ less than $R$.
**Find the right mass element.** The arc length is $\pi R$ and the constant mass per length is $M/(\pi R)$. A short segment at angle $\theta$ therefore has
= dm=\frac{M}{\pi R}R\,d\theta=\frac M\pi\,d\theta
**Weight by height.** At that angle the height is $R\sin\theta$. Integrating from the right endpoint at zero to the left endpoint at $\pi$ counts the whole wire once.
= y_{\rm cm}=\frac1M\int_0^\pi R\sin\theta\frac M\pi\,d\theta
= y_{\rm cm}=\frac R\pi[-\cos\theta]_0^\pi=\frac{2R}{\pi}
The balance point is about $0.637R$ above the center of the circle. Using a uniform areal density would also count material inside the arc. That describes a filled semicircular sheet, whose mass lies closer to the diameter on average.
? Find the center of a uniform triangular sheet measured from a vertex along the symmetry axis toward its base a distance $H$ away. | A thin strip at distance $x$ from the vertex has width proportional to $x$ by similar triangles. Thus $dm$ is proportional to $x\,dx$. The ratio $\int_0^H x^2dx/\int_0^H xdx$ gives $2H/3$ from the vertex, or $H/3$ from the base.

# Total momentum and center-of-mass motion
Watch a firework fragment into many pieces in flight. The fragments take very different paths, yet the center of mass of the full collection follows a smooth trajectory as long as air resistance is negligible.
^ Moving a derivative inside a finite sum
Take two fixed masses and expand their mass-weighted position before differentiating. For one component let $S=m_1x_1(t)+m_2x_2(t)$. The difference $S(t+h)-S(t)$ groups into the individual position changes.
= \frac{\Delta S}{h}=m_1\frac{\Delta x_1}{h}+m_2\frac{\Delta x_2}{h}
Let $h$ approach zero. Then $\dot S=m_1v_1+m_2v_2$, and the same calculation works for every additional fixed mass. If a mass depends on time, differentiating the product contributes another term $x_i\dot m_i$. Check that the chosen system contains a fixed collection of matter before using the simpler expression.
## Differentiate the mass-weighted position
For a fixed collection of particles with constant individual masses, $M\vec r_{\rm cm}=\sum m_i\vec r_i$. Differentiate with respect to time. Constants factor out, leaving
= M\vec v_{\rm cm}=\sum_i m_i\vec v_i=\vec P.
Total momentum $\vec P$ has units kg·m/s. It is the vector sum of the individual momenta. Fast internal motion can contribute a large kinetic energy while adding to zero net momentum.
Differentiate once more. Newton’s third law cancels internal pair forces in the sum. For the whole system,
= \frac{d\vec P}{dt}=\sum\vec F_{\rm ext}=M\vec a_{\rm cm}.
In a uniform gravitational field each fragment experiences $m_i\vec g$. The total external force is $M\vec g$, so the center continues along the original gravitational trajectory. This statement applies while all drops and fragments are included and no additional external interaction, such as a collision with the ground, becomes significant.
~ fragments
## Reconstruct a trajectory from the pieces
Take the two velocities in the drawing at separation. Weight each horizontal component by its mass. The original horizontal speed was $[2(4)+1(10)]/3=6$ m/s. Repeat for the vertical component to obtain $[2(9)+1(12)]/3=10$ m/s. In SI units their individual heights are $9t-5t^2$ and $12t-5t^2$. Averaging by mass gives
= y_{\rm cm}=\frac{2(9t-5t^2)+(12t-5t^2)}3=10t-5t^2.
At 1 s, the center has zero vertical velocity even though the heavier piece is falling and the lighter one is rising. At 1.8 s the first piece reaches the ground. Beyond that instant a ground force can change the motion of the center.
## Separate collective and internal kinetic energy
Write each velocity as $\vec v_i=\vec v_{\rm cm}+\vec u_i$, where $\vec u_i$ is measured from the center of mass. By construction $\sum m_i\vec u_i=0$. Expand the squares in total kinetic energy. The cross term is $\vec v_{\rm cm}\cdot\sum m_i\vec u_i$, which vanishes.
= K=\tfrac12 Mv_{\rm cm}^2+\sum_i\tfrac12m_i u_i^2
For a fixed total momentum the first term is fixed. During an isolated collision energy associated with relative motion can change. This explains how two bodies can stick together without making their total momentum disappear.
@ Two masses linked by a compressed spring
A 1.0 kg cart and a 3.0 kg cart move together at 2.0 m/s right. An internal spring releases 6.0 J into their motion on a frictionless track. The lighter cart is on the left. Find both final velocities without solving the changing spring force.
Move into the center-of-mass frame, where the final momenta sum to zero. The spring’s released energy appears as motion relative to that center.
**Find the frame.** Both carts start at 2.0 m/s. The internal spring forces cancel, so their center continues at 2.0 m/s. In that frame both start at rest. Write the final momenta as $-p$ and $+p$ for the left and right carts.
**Convert the released energy.** A particle of momentum magnitude $p$ has kinetic energy $p^2/(2m)$. The spring energy becomes
= 6.0=\frac{p^2}{2(1.0)}+\frac{p^2}{2(3.0)}=\frac23p^2
Thus $p=3.0$ kg·m/s. The relative velocities are $-3.0$ and $+1.0$ m/s. Add the center velocity to each, obtaining **1.0 m/s left for the lighter cart and 3.0 m/s right for the heavier cart**.
The laboratory momentum is $1(-1)+3(3)=8$ kg·m/s, exactly its initial value. Laboratory kinetic energy rises from 8 J to 14 J, an increase of 6 J. The internal force changes the kinetic energy while leaving the center motion unchanged.
? A 60 kg person walks 3.0 m forward relative to a 120 kg boat initially at rest in water offering negligible horizontal resistance. How far does the boat move relative to shore? | The center of mass stays horizontally fixed. If the boat moves $x$, the person moves $x+3.0$ relative to shore. Set $120x+60(x+3.0)=0$, obtaining $x=-1.0$ m. The person ends up 2.0 m forward relative to shore.
`);

addLessons('mechanics', 4, String.raw`
# Impulse and short interactions
A force can be enormous for a very short time and still produce only a modest momentum change. To compare different contact histories, integrate force over the actual interaction time.
^ Integrating a pulse with a scaled time
Suppose $F(t)=F_0\sin(\pi t/T)$ for $0\le t\le T$. Let $u=\pi t/T$. This maps the full time interval to the same half-cycle for any duration, and $dt=(T/\pi)\,du$.
= \int_0^T F(t)\,dt=\frac{F_0T}{\pi}\int_0^\pi\sin u\,du
The antiderivative is $-\cos u$, so the dimensionless integral is 2. The area is $2F_0T/\pi$. Its units are force times time. The mean height, $2F_0/\pi$, lies between zero and the peak. Stretching the pulse to twice the duration doubles its area at fixed peak.
## Integrate the second law
For the chosen system $d\vec P/dt=\sum\vec F_{\rm ext}$. Multiply by $dt$ and integrate between the initial and final times. The vector impulse is
= \vec J_{\rm ext}=\int_{t_i}^{t_f}\sum\vec F_{\rm ext}(t)\,dt=\vec P_f-\vec P_i.
One N·s equals one kg·m/s. The average force vector is $\vec J/\Delta t$. A force–time graph gives the corresponding impulse component from signed area. An equal positive and negative area gives zero net impulse even though momentum changes during the interval.
~ impulse
## Integrate a smooth pulse
A contact force has horizontal component $F(t)=F_0\sin(\pi t/T)$ during $0\leq t\leq T$. It begins and ends at zero and peaks halfway through. With $u=\pi t/T$, $dt=(T/\pi)du$. The integral becomes
= J=\frac{F_0T}{\pi}\int_0^\pi\sin u\,du=\frac{2F_0T}{\pi}.
The average contact force is $2F_0/\pi\approx0.637F_0$. For $F_0=1000$ N and $T=0.010$ s, impulse is about 6.37 N·s. The area of a triangle of the same height and width would give 5.0 N·s. Peak and duration alone do not specify the shape.
## Decide which forces matter
A 0.20 kg ball strikes the floor moving downward at 8 m/s and rebounds upward at 6 m/s in 0.020 s. Up positive gives $\Delta p=0.20[6-(-8)]=2.8$ N·s. The floor and gravity both contribute. Thus $J_N-mg\Delta t=2.8$, so the floor impulse is about 2.84 N·s and its average force is about 142 N.
To approximate momentum as conserved during a collision, estimate the external impulse over that particular duration and compare with a typical momentum transfer inside the system. Equality of large internal forces alone does not eliminate external effects.
## Connect impulse to the energy change
For one particle of mass $m$, the final momentum is $\vec p_i+\vec J$ where $\vec J$ is the net impulse. Substitute this vector into $K=p^2/(2m)$ and expand using the dot product.
= \Delta K=\frac{2\vec p_i\cdot\vec J+J^2}{2m}
= \vec v_i\cdot\vec J+\frac{J^2}{2m}
An impulse perpendicular to the **initial** velocity increases kinetic energy by $J^2/(2m)$. This differs from a force kept perpendicular to the **instantaneous** velocity throughout a turn. In that case the velocity direction changes continuously, so the accumulated impulse can have a component opposite the initial velocity. For constant speed, the two terms above must cancel exactly.
@ Infer the peak of a curved force pulse
A 0.15 kg ball moving east at 12 m/s hits a wall and returns west at 8.0 m/s. Contact lasts $T=0.010$ s. The horizontal wall force has magnitude $F(t)=F_p\,4(t/T)(1-t/T)$ for $0\le t\le T$. Find its peak and compare it with the average magnitude.
First use the reversal to obtain the required signed impulse. Then let $u=t/T$ so the pulse shape has simple limits of zero and one.
**Use east as positive.** The change of momentum is $0.15(-8.0-12)=-3.0$ N·s. The wall force is westward throughout, so its signed integral is negative. The function $4u(1-u)=1-4(u-1/2)^2$ reaches one halfway through the collision, confirming that $F_p$ is the peak magnitude.
**Scale the integral.** With $dt=T\,du$, the required impulse magnitude is
= 3.0=4F_pT\int_0^1(u-u^2)\,du
= 4F_pT\left(\frac12-\frac13\right)=\frac23 F_pT
This gives $F_p=3(3.0)/(2T)=450$ N. The average magnitude is $3.0/T=300$ N. The pulse has the area of a rectangle two thirds as high as the peak over the same duration.
A triangular approximation with the same peak would predict only 2.25 N·s. To infer impulse from the peak and the duration, we also need the shape of the pulse.
? A ball rebounds with its original speed. Can its net impulse be nonzero even though its kinetic energy is unchanged? | Reversing the velocity changes momentum from $mv$ to $-mv$ in a coordinate positive along the incoming direction. The impulse is $-2mv$. Kinetic energy uses $v^2$, so its endpoint values agree. Impulse and work measure different changes.

# Collisions in one dimension
For two carts on a level low-friction track, the external horizontal impulse during a short collision can be very small. Momentum conservation supplies one relation. A second physical condition is needed to determine two unknown outgoing velocities.
^ Factoring two conservation equations
Suppose momentum conservation gives $m_1(u_1-v_1)=m_2(v_2-u_2)$. Call this common signed transfer $J$. The corresponding differences of squared speeds each factor into a change times a sum.
= m_1(u_1^2-v_1^2)=J(u_1+v_1)
= m_2(v_2^2-u_2^2)=J(v_2+u_2)
Equal kinetic energies before and after the event make the right sides equal. If $J\ne0$, divide by it. The result is a linear equation in the velocities. If $J=0$, neither body changed its one-dimensional momentum and division would have erased this possible branch.
## Start with a signed equation
Let the masses be $m_1,m_2$, incoming velocities $u_1,u_2$ and outgoing velocities $v_1,v_2$. Preserve the signs throughout.
= m_1u_1+m_2u_2=m_1v_1+m_2v_2
For a perfectly inelastic collision impose $v_1=v_2=V$. Solving gives $V=(m_1u_1+m_2u_2)/(m_1+m_2)$, the initial center-of-mass velocity. The kinetic energy converted to internal forms is
= K_i-K_f=\tfrac12\frac{m_1m_2}{m_1+m_2}(u_1-u_2)^2.
This follows by substituting the common velocity into $K_f$ and expanding. It is positive unless the two bodies already had the same velocity. This is the largest kinetic energy decrease possible at fixed total momentum for these translating particles.
## Derive the elastic condition
An elastic collision conserves kinetic energy as well. Put mass 1 terms on one side of both equations, factor differences of squares in energy and divide out the common nonzero momentum transfer.
= m_1(u_1-v_1)=m_2(v_2-u_2)
= m_1(u_1-v_1)(u_1+v_1)=m_2(v_2-u_2)(v_2+u_2)
Hence $u_1+v_1=v_2+u_2$, or $u_1-u_2=v_2-v_1$. The relative speed of separation equals the relative speed of approach. Solve this linear equation together with momentum conservation. If the second mass starts at rest,
= v_1=\frac{m_1-m_2}{m_1+m_2}u_1,\qquad v_2=\frac{2m_1}{m_1+m_2}u_1.
Equal masses exchange velocities. A light particle hitting a much heavier one rebounds with nearly its initial speed. In the center-of-mass frame a one-dimensional elastic collision reverses both velocities.
~ collision
## Solve when both carts were moving initially
A convenient observer travels with the initial velocity $u_2$ of cart 2. In that frame the target is at rest and the incoming speed, with its sign, is $u_1-u_2$. Apply the previous results in that frame and add $u_2$ to return to the laboratory.
= v_1=u_2+\frac{m_1-m_2}{m_1+m_2}(u_1-u_2)
= v_2=u_2+\frac{2m_1}{m_1+m_2}(u_1-u_2)
For $m_1=2$ kg, $m_2=1$ kg, $u_1=3$ m/s and $u_2=-1$ m/s, the approaching speed is 4 m/s. The outgoing velocities are $1/3$ and $13/3$ m/s. The difference is still 4 m/s, and their total momentum is still 5 kg·m/s.
@ A collision with a measured rebound ratio
A 2 kg cart moving right at 5 m/s catches a 3 kg cart moving right at 1 m/s. After the collision the separation speed is half the original approach speed. Find both final velocities and the kinetic energy dissipated. Neglect external impulse.
The measured rebound ratio supplies a second equation alongside momentum conservation. Draw which cart is ahead to assign the sign of the separation speed.
**Write the two velocity conditions.** Let $v_1$ describe the rear cart and $v_2$ the front cart after contact. The initial momentum is $2(5)+3(1)=13$ kg·m/s. The gap was closing at $5-1=4$ m/s and must now open at 2 m/s. Thus
= 2v_1+3v_2=13,\qquad v_2-v_1=2
Substitute $v_2=v_1+2$ into the first equation. This gives $5v_1+6=13$, so $v_1=1.4$ m/s and $v_2=3.4$ m/s, both rightward.
**Compute the loss independently.** Initial kinetic energy is $25+1.5=26.5$ J. Final kinetic energy is
= K_f={\tfrac12(2)(1.4)^2+\tfrac12(3)(3.4)^2}=19.3\ \mathrm J
Thus **7.2 J** changes form. Check in the center-of-mass frame. The reduced mass $m_1m_2/(m_1+m_2)$ is 1.2 kg. The relative-motion energy decreases by $\tfrac12(1.2)(4^2-2^2)=7.2$ J, with no change in the common motion.
? A 1 kg cart at 6 m/s strikes a stationary 2 kg cart elastically. What final velocities satisfy both laws? | The formulas give $v_1=-2$ m/s and $v_2=4$ m/s. Momentum is $-2+8=6$ kg·m/s. Energy is $2+16=18$ J, matching the initial energy. The lighter cart reverses its direction.

# Two-dimensional collisions and explosions
In a collision viewed from above, horizontal momentum can be conserved along two perpendicular directions. A single equation using speed magnitudes would lose the cancellation between opposite components.
^ Recognizing a right angle from a squared magnitude
When two vectors add, expand the dot product of the sum with itself. Each mixed term produces the same dot product.
= |\vec u+\vec v|^2=u^2+v^2+2\vec u\cdot\vec v
If measurements give $|\vec u+\vec v|^2=u^2+v^2$, the dot product must be zero. For two nonzero vectors that makes the directions perpendicular. For example, lengths 5 and 12 with resultant length 13 satisfy $25+144=169$. If the resultant were longer than 13, the mixed term would be positive, indicating an acute angle instead.
## Build component equations
Choose the system, estimate the external impulse and draw the incoming and outgoing momentum arrows. If external impulse is negligible in the plane,
= \sum m_i v_{ix}=\sum m_f v_{fx},\qquad \sum m_i v_{iy}=\sum m_f v_{fy}.
Here the sums on each side include all pieces at that stage. A vertical external impulse from a supporting surface can coexist with excellent conservation in both horizontal directions.
For a perfectly inelastic example, a 2 kg cart moving east at 3 m/s sticks to a 1 kg cart moving north at 6 m/s. Total momentum is $(6,6)$ kg·m/s. Divide by the combined 3 kg to obtain $\vec V=(2,2)$ m/s, directed $45^\circ$ north of east. Initial kinetic energy is 27 J and final energy is 12 J. The 15 J difference enters other forms.
## Derive a right angle in an elastic encounter
Consider equal masses, one initially stationary. With no other energy changes, momentum gives $\vec u=\vec v_1+\vec v_2$ and kinetic energy gives $u^2=v_1^2+v_2^2$. Take the dot product of the vector equation with itself.
= u^2=v_1^2+v_2^2+2\vec v_1\cdot\vec v_2
Comparison gives $\vec v_1\cdot\vec v_2=0$. If both final velocities are nonzero they are perpendicular. Unequal masses, an initially moving target or energy transfer into rotation can invalidate this result.
~ elasticAngle
## Predict the energy split from one direction
Let $\theta$ be the angle of the first outgoing velocity above the incoming direction. The velocity triangle has hypotenuse $u$ because the final arrows are perpendicular. Its adjacent and opposite sides are
= v_1=u\cos\theta,\qquad v_2=u\sin\theta.
Dividing each final kinetic energy by the initial kinetic energy gives fractions $\cos^2\theta$ and $\sin^2\theta$. Their sum is one. At $30^\circ$ the first mass carries three quarters of the original energy. Its upward velocity component is $u\cos\theta\sin\theta$, exactly the magnitude of the second mass’s downward component. As $\theta$ approaches $90^\circ$, the first mass comes to rest and the second takes the full original velocity.
## Reverse the reasoning for an explosion
A system initially at rest has total momentum zero. For two fragments, $\vec p_1=-\vec p_2$. Their speeds are inversely proportional to mass and their kinetic energies obey $K_1/K_2=m_2/m_1$. Chemical or elastic energy supplies their increased kinetic energy. If the initial object was moving, apply the equal-and-opposite result in its original center-of-mass frame, then add the original velocity to each fragment velocity.
@ Infer the mass of a stationary target
A 0.20 kg puck moving at 5.0 m/s east collides with a stationary puck of unknown mass. After impact the first moves at 3.0 m/s north. Assuming an elastic collision and negligible external impulse, what is the second mass and its outgoing velocity?
Momentum determines both components of the second puck’s momentum even before its mass is known. Combine that momentum with the kinetic energy left for the second puck.
**Subtract vectors.** In east and north coordinates the incoming momentum is $(1.0,0)$ kg·m/s. The first puck leaves with $(0,0.60)$ kg·m/s. Therefore
= \vec p_2=(1.0,-0.60)\ \mathrm{kg\,m/s}
The squared momentum magnitude is $1.0^2+0.60^2=1.36$ in SI units.
**Use elasticity.** Initial energy is $\tfrac12(0.20)(5.0)^2=2.50$ J. The first puck retains 0.90 J. The other must receive 1.60 J. Rewrite kinetic energy in terms of momentum to isolate the mass.
= K_2=\frac{p_2^2}{2m_2},\qquad m_2=\frac{1.36}{2(1.60)}=0.425\ \mathrm{kg}
Dividing the momentum components by that mass gives $\vec v_2\approx(2.35,-1.41)$ m/s. Its direction is about $31^\circ$ south of east. Its southward momentum offsets the first puck’s northward momentum exactly. Without the elastic assumption, momentum alone would determine the product of the unknown mass and velocity.
? Three fragments leave an initially stationary object. Two momenta are $(3,4)$ and $(-5,1)$ kg·m/s. Find the velocity of the third fragment of mass 0.50 kg. | The first two momenta sum to $(-2,5)$. The third must be $(2,-5)$ kg·m/s for zero total momentum. Dividing by 0.50 kg gives $(4,-10)$ m/s. Its kinetic energy comes from the system’s stored energy.

# Momentum flow and multi-stage problems
An entire event can involve different useful conservation laws at different times. For a ballistic pendulum, the short collision is inelastic while the following rise can conserve mechanical energy. A continuously changing collection of matter requires us to account for momentum carried across its boundary.
^ Keeping first-order terms in a short interval
For a small time increment $h$, suppose mass grows by $ah$ while velocity changes by $bh$. Expand the new momentum before taking a limit.
= (M+ah)(v+bh)-Mv=Mbh+avh+abh^2
Dividing by $h$ leaves $Mb+av+abh$. When $h$ tends to zero and both rates remain finite, the last term vanishes. This explains why multiplying two infinitesimal changes produces no term in the first derivative. A finite capture event is different. For a single large mass joining a cart, use the full initial and final momenta without discarding finite products.
## Separate the stages
A projectile of mass $m$ at speed $u$ embeds in a stationary suspended block of mass $M$. During a short horizontal impact at the bottom of the swing, the vertical support and weight deliver negligible horizontal impulse. Let $V$ be the combined speed just after impact.
= mu=(M+m)V
During the subsequent swing assume no dissipative work. Tension stays perpendicular to the motion. Initial kinetic energy of the combined object becomes gravitational potential energy at the top.
= \tfrac12(M+m)V^2=(M+m)gh
= u=\frac{M+m}{m}\sqrt{2gh}
If the angle $\theta$ from vertical and string length $L$ are measured, substitute $h=L(1-\cos\theta)$. Mechanical energy conservation across the embedding stage would miss energy transferred to deformation and heating. Horizontal momentum during the whole swing changes because the tilted string provides an external horizontal force.
## Use a fixed collection over a short interval
A moving cart of mass $M$ collects a small amount $dM$ of falling sand with zero horizontal velocity. Choose the cart and that incoming sand just before capture as one system. Neglect external horizontal force. To first order,
= Mv=(M+dM)(v+dv),\qquad M\,dv=-v\,dM.
The product $dM\,dv$ is second order and vanishes in the differential limit. Integration gives $Mv=M_0v_0$. The cart slows because each addition of material has to acquire forward momentum.
## Account for incoming momentum
If entering material instead has horizontal velocity $u$, add $u\,dM$ on the initial side and an external impulse $F_{\rm ext}\,dt$ if present. This gives $M\,dv/dt=F_{\rm ext}+(u-v)dM/dt$. The relative velocity of the crossing mass matters. Blindly applying a fixed-mass equation to a changing collection would omit the momentum flow.
~ incomingSand
## Why kinetic energy falls even when momentum enters
The cart in the graph gains 1 kg·m/s of horizontal momentum each second. At 4 s the captured sand has brought in 4 kg·m/s. Dividing total momentum $8+4$ by total mass $2+4$ gives 2 m/s. The cart has gained momentum while slowing down because it also gained mass.
Compare the same set of particles before and after capture. The original cart had 16 J and the incoming 4 kg of sand brought 2 J of horizontal kinetic energy. The final 6 kg moves with 12 J. The other 6 J went into internal forms during capture. In general, combining $M\,dv=(u-v)dM$ with the product rule gives
= dK_{\rm cart}=\tfrac12v^2dM+Mv\,dv
= \tfrac12u^2dM-\tfrac12(u-v)^2dM.
The last term measures the loss from the difference in speeds at capture.
@ Collect moving material on a pulled cart
A cart of initial mass $M_0$ and speed $v_0$ receives material at a constant rate $b$ kg/s. The incoming material has horizontal velocity $u$ in the ground frame. A steady horizontal pull $F$ acts on the cart. Neglect resistance and derive $v(t)$. All velocities are signed along the track.
Over time $dt$, include the material about to land in your initial system. Compare that fixed collection before and after capture, then recognize a product derivative.
**Account for the entering momentum.** The current mass is $M=M_0+bt$ and the new mass is $dM=b\,dt$. Before capture the new material contributes $u\,dM$. During capture the pull supplies $F\,dt$.
= Mv+u\,dM+F\,dt=(M+dM)(v+dv)
The term $dM\,dv$ is second order. Keeping the first-order terms gives $M\,dv+v\,dM=F\,dt+u\,dM$.
**Integrate the whole momentum.** The left side is $d(Mv)$ by the product rule. For constant inflow speed and rate,
= \frac{d(Mv)}{dt}=F+bu
= v(t)=\frac{M_0v_0+(F+bu)t}{M_0+bt}
At $t=0$ the result returns $v_0$. For $b=0$ it reduces to $v_0+Ft/M_0$. For $b>0$ at long times it approaches $u+F/b$. Then the pull supplies nearly all the momentum per second needed to bring newcomers up to cart speed, leaving very little to accelerate the existing load.
? A cart collects sand with zero horizontal speed until its mass doubles. How do speed and kinetic energy change if external horizontal impulse is negligible? | The cart plus collected sand keeps its original horizontal momentum. Speed falls to half. Since $K=p^2/(2M)$, the horizontal kinetic energy halves. The captures are inelastic, so kinetic energy has been transferred into internal energy.
`);

addLessons('mechanics', 5, String.raw`
# Angular kinematics and rotating vectors
Put a mark on a bicycle wheel and track the angle of the radius through that mark. A single angular coordinate describes every point on a rigid wheel about a fixed axle, even though different points have different velocities.
^ Differentiating a rotating coordinate
Let $x=R\cos\theta(t)$, with a constant radius. A small time change alters the angle, which in turn alters $x$. The chain rule gives $\dot x=-R\sin\theta\,\dot\theta$. The two factors after $R$ can both change with time. Apply the product rule for the second derivative.
= \ddot x=-R\cos\theta\,\dot\theta^2-R\sin\theta\,\ddot\theta
The squared rate appears because differentiating the sine produces one more factor of $\dot\theta$. At the rightmost point, $\theta=0$, only the inward term survives in the horizontal component. At the top the angular acceleration term sets that component.
## Use radians and signed angle
Define a positive rotation with the right-hand rule. Curl your fingers in the positive rotation sense and your thumb points along the positive axis. In the $xy$ plane, counterclockwise rotation viewed from $+z$ corresponds to positive $\omega_z$. Add complete turns when measuring angular displacement. One turn is $2\pi$ radians.
Dividing a signed circular arc by its radius defines angular displacement, $\Delta\theta=s/r$. For fixed radius, differentiate with respect to time.
= \omega=\frac{d\theta}{dt},\quad \alpha=\frac{d\omega}{dt},\quad v_t=r\omega,\quad a_t=r\alpha
The inward acceleration is $r\omega^2$ from the changing direction of the tangent. The total acceleration magnitude is $\sqrt{(r\alpha)^2+(r\omega^2)^2}$. At a reversal $\omega=0$ makes the inward part zero. Angular acceleration can remain nonzero.
~ wheelReversal
## Recover the directions from the coordinates
In the model $\omega=2-t$, so integrating gives $\theta=2t-t^2/2$ with zero initial angle. For a marked point at radius $r$, write $x=r\cos\theta$ and $y=r\sin\theta$. The chain rule gives
= (v_x,v_y)=r\omega(-\sin\theta,\cos\theta).
Initially the mark is on the right rim and moves upward. At 2 s both components vanish. The tangent direction has rotated through 2 radians, but the velocity changes sign because $\omega$ passes through zero. At 4 s the mark returns to its original position moving downward. The two visits to the same point have equal inward acceleration because that part depends on $\omega^2$. The tangential acceleration points down at both visits because $\alpha$ stays negative.
## Accumulate a changing rate
Use $\Delta\omega=\int\alpha(t)\,dt$ and $\Delta\theta=\int\omega(t)\,dt$ with the relevant limits. A wheel starts at 2 rad/s with $\alpha=6t$ in SI units. Integrating from zero gives $\omega=2+3t^2$ and $\theta-\theta_0=2t+t^3$. In 2 s it sweeps 12 rad and reaches 14 rad/s. Multiplying the final rate by the whole time would overestimate the angle.
If $\alpha$ depends on angle, use $\alpha=\omega\,d\omega/d\theta$. Integration gives $\frac12(\omega_f^2-\omega_i^2)=\int_{\theta_i}^{\theta_f}\alpha(\theta)\,d\theta$. Constant angular acceleration recovers $\omega_f^2=\omega_i^2+2\alpha\Delta\theta$.
## Relate a point to the axis
The velocity relative to a fixed axis is $\vec v=\vec\omega\times\vec r$. This is perpendicular to both the axis and the radial plane, with magnitude $|\omega|r_\perp$. A point on the axis has no rotational velocity. If the axis moves, add its translational velocity.
@ Angular displacement versus total angle traveled
A wheel starts at $\omega_0=6$ rad/s with $\alpha(t)=-3t$ in SI units over the first 3 s. Find the signed angular displacement, total angle traveled and distance along the circular path of a point at radius 0.20 m.
A reversal occurs when angular velocity crosses zero. Split the rotation there before adding the amounts of motion in both directions.
**Find the rate by integration.** Since $\alpha=d\omega/dt$, add the accumulated change to the initial angular velocity.
= \omega(t)=6+\int_0^t(-3s)\,ds=6-\tfrac32t^2
It vanishes at $t=2$ s and is negative thereafter. Let the angular position start at $\theta_0=0$.
= \theta(t)=\int_0^t(6-\tfrac32s^2)\,ds=6t-\tfrac12t^3
**Compare positions.** At the reversal $\theta(2)=8$ rad, and at 3 s $\theta(3)=4.5$ rad. Thus the signed displacement is $+4.5$ rad. The wheel has gone 8 rad forward and 3.5 rad back.
= \int_0^3|\omega(t)|\,dt=8+3.5=11.5\ \mathrm{rad}
The point on the wheel travels $0.20(11.5)=2.30$ m along its circular path. Keeping the angle continuous through a full revolution is essential. Reducing each angle modulo $2\pi$ before subtraction could discard a complete turn.
? Two points fixed to a disk are at radii $R$ and $3R$. Compare their angular velocities, tangential accelerations and inward accelerations. | Rigidity gives the same $\omega$ and $\alpha$ at both points. Both $a_t=r\alpha$ and $a_{\rm in}=r\omega^2$ scale linearly with radius. The outer point has three times each nonzero acceleration component.

# The cross product and torque
For a force applied at an offset from a chosen point, its ability to turn an object depends on the force direction, distance and rotation sense. A cross product carries all three pieces of information.
^ Finding the sign of a cross product
Place the positive $x$ direction rightward and $y$ upward. A quarter turn from $+x$ to $+y$ is counterclockwise and gives the positive $z$ direction out of the page. Reversing the order gives negative $z$. Parallel basis vectors have zero cross product.
Expand $(a_x\hat\imath+a_y\hat\jmath)\times(b_x\hat\imath+b_y\hat\jmath)$. Only the two mixed terms survive.
= (\vec a\times\vec b)_z=a_xb_y-a_yb_x
For $\vec a=(2,1)$ and $\vec b=(3,-2)$ the component is $-4-3=-7$. The negative sign matches the clockwise turn from the first arrow toward the second through the smaller angle.
## Construct the vector
For vectors $\vec A,\vec B$, the cross product has magnitude $AB\sin\phi$, the area of their parallelogram. Curl the right fingers from $\vec A$ toward $\vec B$ through the smaller angle. The thumb gives the perpendicular direction. Reversing the order reverses the result. Parallel vectors have zero cross product.
The basis relations $\hat{\imath}\times\hat{\jmath}=\hat k$, $\hat{\jmath}\times\hat k=\hat{\imath}$ and $\hat k\times\hat{\imath}=\hat{\jmath}$ determine the component rule by distribution. In a plane the cross product has only a $z$ component.
= \vec\tau_O=\vec r\times\vec F,\qquad \tau_z=xF_y-yF_x
Here $\vec r$ runs from the reference point $O$ to the application point. A positive result gives counterclockwise torque about the positive $z$ axis. Its magnitude also equals force times the perpendicular distance from the reference point to the line of action.
## Expand the product in three dimensions
Write $\vec r=x\hat{\imath}+y\hat{\jmath}+z\hat k$ and multiply across the three components of $\vec F$. The three products with matching basis directions vanish. The other six come in pairs. For the $x$ component, $\hat{\jmath}\times\hat k$ gives a positive term and $\hat k\times\hat{\jmath}$ gives a negative one. Cycling the letters gives the other components.
= \tau_x=yF_z-zF_y,\qquad \tau_y=zF_x-xF_z
= \tau_z=xF_y-yF_x
For an axle along a unit vector $\hat n$, take the projection $\tau_{\rm axle}=\vec\tau\cdot\hat n$. The bearings can resist perpendicular torque components while allowing rotation about the axle. Using the full cross product magnitude as the driving torque would overstate that effect whenever the torque vector is tilted.
~ torque
## Derive the connection to angular work
In a small turn $d\theta$, an application point on a rotating body moves $r\,d\theta$ in the tangent direction. Only $F_t$ contributes work. Thus $dW=r F_t\,d\theta=\tau_z\,d\theta$. A radial force has no moment arm and does no rotational work about a fixed axis. The same force might still translate a free body.
## Calculate without finding an angle
A force $\vec F=(-4,6)$ N acts at $(0.30,0.20)$ m relative to the pivot. The torque is $\tau_z=(0.30)(6)-(0.20)(-4)=2.6$ N·m. Both components tend to turn the body counterclockwise. Moving the force application point along its own line of action adds a displacement proportional to $\vec F$, whose cross product with $\vec F$ is zero. The torque stays fixed.
@ Which torque component turns the axle?
A force $(4,-1,6)$ N acts at position $(2,1,0)$ m relative to a point on a fixed vertical axle along $z$. Find the full torque vector and the component that does work during rotation about this axle. Find instantaneous power when $\omega_z=3$ rad/s.
Cyclically pair the components in $\vec r\times\vec F$. A fixed axle allows only one rotation direction, so project the torque onto that direction before calculating power.
**Form the cross product.** Its three components are $yF_z-zF_y$, $zF_x-xF_z$ and $xF_y-yF_x$. With the given zero height the calculation simplifies to
= \vec\tau=(1\cdot6,-2\cdot6,2(-1)-1(4))
= \vec\tau=(6,-12,-6)\ \mathrm{N\,m}
Only the $z$ component, $-6$ N·m, drives or opposes the allowed rotation. The bearings can exert reaction torques that prevent tilting.
**Calculate power.** For a small turn $d\theta$ about $z$, the displacement at the force point is $(-y,x,0)d\theta$. Its dot product with the force is $\tau_z d\theta$, giving
= P=\tau_z\omega_z=(-6)(3)=-18\ \mathrm W
The force removes rotational energy at that instant. Check with point velocity $\vec v=(-3,6,0)$ m/s. Its dot product with $(4,-1,6)$ N is $-12-6=-18$ W. The vertical component does no work because the point has no vertical displacement.
? Two forces of equal magnitude act in opposite directions on parallel lines a distance $d$ apart. Why is their torque independent of origin? | Adding torques gives $\vec r_1\times\vec F-\vec r_2\times\vec F=(\vec r_1-\vec r_2)\times\vec F$. The difference vector is unchanged by moving the origin. This pair, called a couple, has zero net force and torque magnitude $Fd$.

# Building rotational inertia by integration
Rotational inertia measures how mass is distributed with respect to a chosen axis. Its square-distance weighting can be derived from either the kinetic energy or the acceleration of each piece.
^ Choosing the radial factor in an integral
A disk has surface mass density $\sigma$ in kg/m². A narrow ring at radius $r$ and thickness $dr$ can be unwrapped into a strip of length $2\pi r$ and width $dr$ to first order. Its mass is
= dm=\sigma\,2\pi r\,dr.
Multiplying by $r^2$ to compute a rotational contribution produces $2\pi\sigma r^3\,dr$. One power of $r$ came from the amount of matter in the strip. Two came from the distance weighting. To check the strip construction independently, integrate $dm$ without the weighting and verify that it gives $\sigma\pi R^2$.
## Obtain the mass integral
For a particle a perpendicular distance $s$ from a fixed axis, $v=s|\omega|$. Summing the kinetic energies of all mass elements of a rigid body gives
= K_{\rm rot}=\int\tfrac12s^2\omega^2\,dm=\tfrac12 I\omega^2,\qquad I=\int s^2\,dm.
The variable $s$ is distance to the axis, which may differ from distance to the geometric center. The units are kg·m². An object needs more energy to reach a specified angular speed when more of its mass lies at large $s$.
## Uniform rod about an end and its center
For a thin rod along $0\leq x\leq L$ with total mass $M$, $dm=(M/L)dx$. For a perpendicular axis through the left end, $s=x$. For the central axis, $s=|x-L/2|$.
= I_{\rm end}=\frac ML\int_0^L x^2\,dx=\frac13ML^2
= I_{\rm cm}=\frac ML\int_{-L/2}^{L/2}u^2\,du=\frac1{12}ML^2
~ inertia
## Assemble a disk from rings
For a uniform disk about its central axis perpendicular to its face, choose a ring of radius $s$ and thickness $ds$. Its area is $2\pi s\,ds$ from the derivative of $\pi s^2$. Multiply by surface density $M/(\pi R^2)$ to obtain $dm$. Every point in the ring has the same distance $s$.
= I=\frac{2M}{R^2}\int_0^R s^3\,ds=\frac12MR^2.
A thin hoop puts all mass at $R$ and gives $MR^2$. A uniform thick annulus integrates between inner and outer radii using its actual area, giving $\tfrac12M(R_i^2+R_o^2)$. This agrees with both disk and thin-hoop limits.
## Derive how much the outer edge contributes
In a uniform disk the fraction of mass inside radius $b<R$ is the area ratio $(b/R)^2$. For rotational inertia, repeat the ring integral only as far as $b$. The surface density must remain that of the original disk.
= I_{\rm inner}=\frac{2M}{R^2}\int_0^b s^3\,ds=\frac{Mb^4}{2R^2}
= \frac{I_{\rm inner}}{I_{\rm disk}}=\left(\frac bR\right)^4
At $b=R/2$ the inner disk contains one quarter of the mass but only one sixteenth of the inertia. The outer annulus contributes the remaining fifteen sixteenths. This strong weighting explains why removing material near the axle can have a small effect on rotational motion even when the mass change is measurable.
@ Derive the inertia of a uniform solid sphere
A uniform sphere has mass $M$ and radius $R$. Build its rotational inertia about a diameter from thin disks. Why would assigning the entire mass of each slice to its outer ring give too large a value?
Slice perpendicular to the axis. At coordinate $z$, the slice radius follows from the sphere’s cross section. Use the moment of inertia of a solid disk for each slice.
**Write the slice mass.** At distance $z$ along the axis, the disk radius $s$ satisfies $s^2=R^2-z^2$. With uniform volume density $\rho=3M/(4\pi R^3)$, the slice has mass $dm=\rho\pi(R^2-z^2)\,dz$.
**Count each disk’s internal distribution.** Its central inertia is $dI=\tfrac12s^2\,dm$. The factor one half accounts for material at all radii inside the disk. A rim approximation would count every bit at the largest radius in that slice.
= I=\frac{\rho\pi}{2}\int_{-R}^R(R^2-z^2)^2\,dz
The integrand is even, so double the area from zero to $R$. Expand and integrate the three powers.
= I=\rho\pi\left[R^4z-\frac{2R^2z^3}{3}+\frac{z^5}{5}\right]_0^R
= I=\rho\pi R^5\left(1-\frac23+\frac15\right)=\frac25MR^2
The result is less than the inertia $MR^2/2$ of an equal-mass flat disk of the same outer radius. Slices near the sphere’s poles contain mass closer to the axis.
? A rod has $\lambda(x)=ax$ for $0\leq x\leq L$. Find its inertia about the left end in terms of $M$ and $L$. | First $M=\int_0^L ax\,dx=aL^2/2$. Then $I=\int_0^L x^2(ax)\,dx=aL^4/4=ML^2/2$. More mass lies far from the axis than for a uniform rod, consistent with the larger coefficient.

# Parallel axes and composite objects
A disk swings about a pin at its rim. Its central rotational inertia is known, but the motion is about another axis. A shift of coordinates gives a way to reuse the known integral.
^ Why the cross term vanishes at the center
Choose $x=0$ at the center of mass. Its defining condition is $\int x\,dm=0$. Translate the coordinate by a constant $d$ and expand the square inside the integral.
= \int(x-d)^2\,dm=\int x^2\,dm-2d\int x\,dm+d^2\int dm
The middle integral vanishes because distances carry signs, even for a body whose two sides have different shapes. The last term is $Md^2$. Starting at an arbitrary point would generally leave a nonzero middle term. This is why an axis-shift calculation needs the center location as well as a distance between axes.
## Prove the parallel-axis theorem
Choose coordinates in the plane perpendicular to the original axis, which passes through the center of mass. Shift the axis by $d$ along $x$, keeping it parallel. A piece at $(x,y)$ has squared distance $(x-d)^2+y^2$ from the new axis. Expand before integrating.
= I_{\rm new}=\int(x^2+y^2)\,dm-2d\int x\,dm+d^2\int dm
The first term is $I_{\rm cm}$. The middle term vanishes because $\int x\,dm=Mx_{\rm cm}=0$. The last term is $Md^2$.
= I_{\rm new}=I_{\rm cm}+Md^2
This works for parallel axes with one through the center of mass. To move between two arbitrary parallel axes, subtract the known offset correction first and then add the new one. The smallest inertia among parallel axes occurs at the center of mass.
~ offsetDisk
## Shift twice without losing the reference axis
A flat disk has inertia $MR^2/2$ about the perpendicular central axis. A parallel axle at the rim gives $3MR^2/2$. Now move from the rim to a position halfway back to the center. The inertia falls to
= I=\tfrac12MR^2+M(R/2)^2=\tfrac34MR^2.
Starting from the rim value and subtracting only $M(R/2)^2$ would give $5MR^2/4$. The error comes from dropping a cross term that vanishes only at the center of mass. In general, for signed offsets $d_1$ and $d_2$ measured from the center, subtract the two theorem statements to obtain $I_2-I_1=M(d_2^2-d_1^2)$.
## Add parts about the same axis
A uniform rod of mass $M$ and length $L$ pivots at one end. A solid disk of mass $m$ and radius $R$ has its center fixed at the far end. The disk face lies in the plane of swing. Sum the contributions about the pivot.
= I_{\rm pivot}=\tfrac13 ML^2+\tfrac12 mR^2+mL^2
Treating the disk as a point gives only $mL^2$ and becomes accurate when its radius is very small compared with $L$. A cutout works by subtraction. Subtract both its intrinsic inertia and its parallel-axis term using the mass that occupied the hole.
## A shortcut for a flat plate
For a thin plate in the $xy$ plane, $I_z=\int(x^2+y^2)dm$. About the $x$ axis the perpendicular distance is $|y|$, and about $y$ it is $|x|$. Thus $I_z=I_x+I_y$ for these three intersecting axes. This perpendicular-axis relation depends on the mass lying in a plane.
@ An off-center hole in a disk
A uniform disk of mass $M$ and radius $R$ has a circular hole of radius $R/2$ cut from it. The hole’s center is $R/2$ to the right of the original center. Find the remaining plate’s rotational inertia about the original central axis and about a parallel axis through its new center of mass. Both axes are perpendicular to the plate.
Treat the removed material as a disk with negative contribution. Shift the missing disk’s inertia to the same axis as the full disk before subtracting.
**Find the missing mass and its moment.** With uniform areal density, halving the radius quarters the mass. The piece of mass $M/4$ has its center a distance $R/2$ from the original axis. Its inertia about that axis is
= I_{\rm hole}=\tfrac12\frac M4\left(\frac R2\right)^2+\frac M4\left(\frac R2\right)^2
= I_{\rm hole}=\frac{3}{32}MR^2
The remaining plate therefore has $I_O=MR^2/2-I_{\rm hole}=13MR^2/32$ about the original center.
**Locate the new center.** Subtract the missing first moment from zero and divide by the remaining mass.
= x_c=\frac{0-(M/4)(R/2)}{3M/4}=-\frac R6
The new center shifts left. The parallel-axis theorem says $I_O=I_c+(3M/4)(R/6)^2$. This time solve for the smaller central value.
= I_c=\left(\frac{13}{32}-\frac1{48}\right)MR^2=\frac{37}{96}MR^2
The central inertia is smaller, as it must be among parallel axes. Both answers use the mass $M$ of the original full disk.
? A uniform disk of mass $M$ and radius $R$ pivots about a diameter in its plane. Find the inertia and then shift that axis to a parallel tangent in the plane. | By symmetry the two diameter inertias are equal. Their sum is $\tfrac12MR^2$, so each is $\tfrac14MR^2$. The shift adds $MR^2$, giving $\tfrac54MR^2$ about the tangent.
`);

addLessons('mechanics', 5, String.raw`
# Static equilibrium and distributed forces
A beam held by a hinge and a cable may have several unknown forces. The freedom to choose a convenient point for moments can eliminate two unknowns from the first equation.
^ Finding the centroid of a triangular load
Let the downward force per meter increase from zero at $x=0$ to $w_0$ at $x=L$. Its value is $w(x)=w_0x/L$. The total load is the area under the graph, $W=w_0L/2$. The moment magnitude about the left end weights each strip by $x$.
= M=\int_0^L xw(x)\,dx=\frac{w_0L^2}{3}
A single force $W$ at distance $d$ would give $Wd=M$, so $d=2L/3$. The location is closer to the end with the larger load. For a uniform load the same calculation puts the resultant at $L/2$.
## Establish equilibrium
For a planar rigid body at rest, require $\sum F_x=0$, $\sum F_y=0$ and $\sum\tau_z=0$. When net force vanishes the torque is independent of the origin. A shift $\vec d$ changes total torque by $-\vec d\times\sum\vec F$, which is zero. Choose the hinge so both hinge-force components have zero lever arm.
In uniform gravity the torque from a distributed weight is $\int\vec r\times\vec g\,dm=(M\vec r_{\rm cm})\times\vec g$. This justifies placing a single weight at the center of mass. A nonuniform applied load has its own center of action.
~ support
## Predict how the supports respond to motion
Let $x$ measure the position of the 300 N load along the 6 m beam in the diagram. Sum torques about the left support. The upward reaction $R_R$ on the right has a 6 m lever arm, while the beam’s weight acts at the center. With SI numerical values,
= 6R_R=120(3)+300x
= R_R=60+50x,\qquad R_L=420-R_R.
Moving the load 1 m to the right transfers 50 N of support from left to right. The sum is still 420 N. At $x=0$ the load acts through the left support, so the right support carries only its share of the beam’s weight. These endpoint checks can reveal use of the wrong lever arm.
## Replace a distributed load
Suppose a beam extends from $x=0$ to $L$. A downward force per length grows as $w(x)=w_0 x/L$. A small piece receives $dF=w(x)dx$. The total load and the magnitude of its moment about the left end are
= F=\int_0^L w(x)\,dx=\frac{w_0L}{2}
= |\tau|=\int_0^L xw(x)\,dx=\frac{w_0L^2}{3}.
An equivalent single downward force acts at $x_{\rm eff}=|\tau|/F=2L/3$. This reproduces net force and moment for rigid-body equilibrium. The actual stress within the beam can still depend on the distribution.
## Solve a cable problem
A uniform horizontal 3 m beam weighing 120 N supports a 90 N load at its far end. A cable attached there pulls up and left at $30^\circ$ above horizontal. About the left hinge,
= 3T\sin30^\circ-120(1.5)-90(3)=0.
Hence $T=300$ N. Force balance gives a rightward hinge component $T\cos30^\circ\approx260$ N and upward component $210-T\sin30^\circ=60$ N. Only the cable’s vertical component made a torque about the hinge.
@ Support a beam under a curved load profile
A light horizontal beam of length $L$ is supported at its two ends. A downward distributed load has force per length $w(x)=w_0[1-(x/L)^2]$ from left end $x=0$ to right end $x=L$. Derive the support forces and the location of one equivalent point load.
Compute two different integrals. One counts the force on each short piece, and the other counts its turning effect about the left support.
**Find the total force.** The small load on length $dx$ is $w(x)\,dx$. Its integral has units N.
= W=w_0\int_0^L\left(1-\frac{x^2}{L^2}\right)dx=\frac23w_0L
**Find the moment.** Each downward contribution turns the beam clockwise about the left end. Sum the positive magnitudes using the horizontal lever arm $x$.
= M_{\rm load}=w_0\int_0^L\left(x-\frac{x^3}{L^2}\right)dx=\frac14w_0L^2
The right support supplies the counterclockwise moment $N_R L$, so $N_R=w_0L/4$. Vertical force balance then gives $N_L=W-N_R=5w_0L/12$.
**Replace the distributed load.** A single downward force $W$ must act at $x_*=M_{\rm load}/W=3L/8$ to match both force and moment. The location is left of center and the left reaction is larger, consistent with the heavier loading on that side.
? The cable angle decreases while the same loads and attachment points remain. What happens to the tension and vertical hinge force? | Moment balance still requires $T\sin\theta=150$ N. A smaller positive angle requires a larger tension. The upward component remains 150 N, so the vertical hinge force stays 60 N. The horizontal hinge force increases.

# Rotational dynamics and coupled motion
A force at the edge of a wheel changes its angular velocity. To derive the governing equation, sum the tangential part of Newton’s law for all pieces, with each force weighted by its own moment arm.
^ Reducing a coupled system to one acceleration
Suppose a mass $m$ has downward acceleration $a$, while a drum of inertia $I$ and radius $R$ has angular acceleration $\alpha$. The equations are $mg-T=ma$, $TR=I\alpha$ and $a=R\alpha$. Start with the last equation and substitute backward.
= \alpha=\frac aR,\qquad T=\frac{Ia}{R^2}
The first equation now reads $mg=ma+Ia/R^2$. Factor $a$ before dividing. The effective coefficient $m+I/R^2$ is measured in kilograms. As $I$ approaches zero, the tension approaches zero and the acceleration approaches $g$ in this ideal free-unwinding model.
## Derive the fixed-axis equation
At distance $s_i$ a small mass $m_i$ has tangential acceleration $s_i\alpha$. Its net tangential force is $m_i s_i\alpha$. Multiplying by $s_i$ converts this equation to a torque about the axle. Radial forces contribute zero axial torque. Internal forces in opposite, collinear pairs make canceling moments.
= \sum\tau_{{\rm ext},z}=\sum_i m_i s_i^2\alpha=I_z\alpha
This form holds for constant inertia about a fixed axis and for planar rotation about the center of mass. For a freely moving rigid body solve $\sum\vec F=M\vec a_{\rm cm}$ and $\sum\tau_{\rm cm}=I_{\rm cm}\alpha$ together. A general accelerating point used as pivot can require extra terms.
## Release a horizontal rod
A uniform rod of length $L$ pivots at one end on a frictionless horizontal axle. Let $\theta$ measure the downward rotation from horizontal. Gravity acts with lever arm $(L/2)\cos\theta$ and the pin force makes zero torque about the pin.
= \frac13 ML^2\ddot\theta=Mg\frac L2\cos\theta
Thus $\alpha_0=3g/(2L)$ at release. The free end’s initial tangential acceleration is $3g/2$. The center has initial acceleration $3g/4$ downward, giving an upward pin reaction of $Mg/4$. A constrained endpoint can accelerate faster than a freely falling particle because neighboring parts exert forces on it.
## Unwind a mass from a drum
A mass $m$ falls while a thread unwinds without slipping from radius $R$ on a drum of inertia $I$. With downward motion and unwinding positive, $mg-T=ma$ and $TR=I\alpha$. The thread constraint is $a=R\alpha$. Substitute to obtain $T=Ia/R^2$ and
= a=\frac{mg}{m+I/R^2}.
A bearing resisting with constant torque magnitude $\tau_f$ changes the driving numerator to $mg-\tau_f/R$ during downward motion. A start from rest requires enough torque to overcome static resistance.
~ pulley
## Derive the two tensions in the diagram
Write $a$ positive down on the heavy side and up on the light side. The two hanging objects have different tensions $T_H$ and $T_L$ because the disk accelerates. With masses in kilograms,
= 4g-T_H=4a,\qquad T_L-2g=2a.
The opposing moments about the axle give $(T_H-T_L)R=I(a/R)$. Substitute $I=MR^2/2$ for a disk of mass $M$. Adding the two translational equations and replacing the tension difference yields
= 2g=(6+M/2)a.
At $M=2$ kg the acceleration is 2.8 m/s². Then $T_H=28.0$ N and $T_L=25.2$ N. The positive difference supplies exactly the torque required to spin up the disk. Both tensions approach the same value as $M$ approaches zero.
@ Two winding radii on one drum
A rigid drum on a frictionless horizontal axle has inertia $I$. Two light cords are wound in opposite senses on radii $R$ and $r$. Mass $M$ hangs from the first and $m$ from the second. Assuming $MR>mr$ and no slip, derive angular acceleration and the two linear accelerations.
Choose the direction in which $M$ moves down as the positive rotation. For each side choose a positive linear direction consistent with that rotation. The strings need not move through the same distance.
**Translate the constraint.** A small turn $d\theta$ releases length $R\,d\theta$ on one side and winds up $r\,d\theta$ on the other. Hence $M$ accelerates down at $R\alpha$ and $m$ up at $r\alpha$.
**Write one equation per body.** The tensions follow from the hanging masses. They supply opposite torques on the drum.
= T_M=M(g-R\alpha),\qquad T_m=m(g+r\alpha)
= T_MR-T_mr=I\alpha
Substituting gives $MgR-mgr-MR^2\alpha-mr^2\alpha=I\alpha$. Collect every term containing angular acceleration on the right.
= \alpha=\frac{g(MR-mr)}{I+MR^2+mr^2}
Multiply by $R$ and by $r$ respectively to get the two linear magnitudes. The hanging masses contribute inertias $MR^2$ and $mr^2$ when their motion is expressed using one angle. If $MR=mr$, the driving moments balance even for different masses. For $R=r$, the two speeds and acceleration magnitudes match.
? A solid cylindrical drum has mass $M$ and winding radius equal to its outside radius. Does doubling the radius at fixed mass change the ideal fall acceleration? | Since $I=MR^2/2$, the combination $I/R^2=M/2$ stays fixed. The fall acceleration is $mg/(m+M/2)$ for either size. The angular acceleration $a/R$ halves when the radius doubles.
`);

addLessons('mechanics', 6, String.raw`
# Rotational work and energy with variable torque
A torsion spring or a motor need not deliver the same torque at every angle. Use the area under a torque–angle graph to predict a change in rotational kinetic energy without solving for time first.
^ Switching from time to angle in an integral
Suppose $\theta$ increases smoothly from $\theta_i$ to $\theta_f$. Since $d\theta=\omega\,dt$, a product containing angular velocity times a time increment can be replaced by an angle increment.
= \int_{t_i}^{t_f}\tau(\theta(t))\omega(t)\,dt=\int_{\theta_i}^{\theta_f}\tau(\theta)\,d\theta
The limits must change with the variable. For a constant torque of 3 N·m and a displacement of half a turn, the integral is $3\pi$ J regardless of the time needed. For motion that reverses, split the calculation at each turn and keep the sign of each angular increment.
## Integrate the rotational equation
For a rigid body about a fixed axis, $\tau_{\rm net}=I\alpha$ with constant $I$. The chain rule allows $\alpha=\omega\,d\omega/d\theta$ on a monotonic portion of the motion. Multiply by $d\theta$ and integrate.
= W_{\rm net}=\int_{\theta_i}^{\theta_f}\tau_{\rm net}\,d\theta=\int_{\omega_i}^{\omega_f}I\omega\,d\omega
= \tfrac12 I\omega_f^2-\tfrac12 I\omega_i^2
This agrees with summing particle kinetic energies. A particular torque supplies instantaneous power $P=\tau\omega$. Negative power means energy is leaving the rotation through that interaction. A torque can be nonzero at a moment of zero power when the wheel is at rest.
## Charge a torsion spring
An ideal torsion spring exerts $\tau=-\kappa\theta$ about its relaxed angle. To wind it slowly, apply an opposing torque of $+\kappa\theta$. Integrating gives stored energy $\int_0^\theta\kappa u\,du=\tfrac12\kappa\theta^2$. A rotor with inertia $I$ released from rest at angle $\theta_0$ then reaches angular speed $|\theta_0|\sqrt{\kappa/I}$ at the relaxed angle if losses are negligible.
## Calculate the speed of a swinging rod
A uniform rod of mass $M$ and length $L$ starts horizontal at rest and swings about one end. The center drops $L/2$ before the rod reaches vertical. Equate lost gravitational potential energy to kinetic energy about the pin.
= Mg\frac L2=\tfrac12\left(\frac13ML^2\right)\omega^2,\qquad \omega=\sqrt{\frac{3g}{L}}
The torque method gives the same work by integrating $Mg(L/2)\cos\theta$ from 0 to $\pi/2$ for a downward angle measured from horizontal. At the bottom torque vanishes while angular speed is maximum. The center still has radial acceleration.
~ swingingRod
## Find the pin force at the lowest point
At the bottom the center of mass is moving horizontally. Its tangential acceleration vanishes because the torque is zero, but its inward acceleration is $(L/2)\omega^2$. Insert $\omega^2=3g/L$ to get an upward acceleration of $3g/2$. The pin must both support the rod’s weight and produce that acceleration.
= F_{{\rm pin},y}-Mg=M\frac{3g}{2}
= F_{{\rm pin},y}=\frac52Mg
The 2 kg rod in the drawing therefore experiences an upward hinge force of 49 N at this point. Yet the hinge has supplied no mechanical energy. Its application point stays fixed, so its displacement is zero throughout the swing.
@ Turn a wheel against a changing load
A motor exerts torque $\tau_m=\tau_0\cos\theta$ on a wheel of inertia $I$ during the first quarter turn. A constant resisting torque of magnitude $\tau_0/2$ opposes positive rotation. The wheel starts from rest at $\theta=0$. Where is its speed greatest, and does it complete the quarter turn?
The net torque determines whether rotational energy grows or falls as angle increases. Its integral determines whether there is enough energy to continue past the point where the torque vanishes.
**Integrate work in radians.** For fixed inertia, multiplying $\tau=I\,d\omega/dt$ by $d\theta=\omega\,dt$ gives $\tau\,d\theta=I\omega\,d\omega$. Starting from rest,
= K(\theta)=\tau_0\int_0^\theta(\cos u-1/2)\,du
= K(\theta)=\tau_0(\sin\theta-\theta/2)
**Locate maximum speed.** The derivative $dK/d\theta$ is the net torque. It changes from positive to negative at $\cos\theta=1/2$, or $\theta=\pi/3$. Since $K=I\omega^2/2$, the speed there is
= \omega_{\max}=\sqrt{\frac{2\tau_0}{I}\left(\frac{\sqrt3}{2}-\frac{\pi}{6}\right)}
**Test the endpoint.** At $\pi/2$, $K=\tau_0(1-\pi/4)>0$. The energy decreases continuously from its maximum to this positive value, so the entire quarter turn is accessible. Negative net torque near the end slows the wheel while it continues forward.
? A motor applies $\tau(\theta)=6-2\theta$ N·m over the first 3 rad to a wheel of inertia 0.50 kg·m² initially at rest. Find its final angular speed. | The work is $[6\theta-\theta^2]_0^3=9$ J. This becomes $\tfrac12(0.50)\omega^2$, so $\omega=6$ rad/s. The final zero torque means no angular acceleration at that angle, even though the wheel is spinning.

# Angular momentum and the torque theorem
A particle moving on a straight line past a point carries angular momentum about that point. This quantity is useful whenever a large force has little or no moment about a carefully chosen origin.
^ The product rule for a cross product
Expand the change in $\vec a\times\vec b$ over a short time. The terms linear in the changes are $\Delta\vec a\times\vec b$ and $\vec a\times\Delta\vec b$. The product of the two changes is of second order. After dividing by elapsed time and taking a limit,
= \frac d{dt}(\vec a\times\vec b)=\dot{\vec a}\times\vec b+\vec a\times\dot{\vec b}.
Keep the order fixed in both terms because swapping the vectors reverses the sign. With $\vec a=\vec r$ and $\vec b=m\vec v$, the first term vanishes for constant mass because $\vec v$ and $m\vec v$ are parallel.
## Define the vector
For a particle at position $\vec r$ relative to a specified origin with momentum $\vec p$,
= \vec L=\vec r\times\vec p,\qquad |\vec L|=rp\sin\phi=p d_\perp.
The perpendicular distance $d_\perp$ is measured to the line of motion. Angular momentum has units kg·m²/s. A particle moving through the origin has zero angular momentum about that origin even at high speed. Shifting the origin changes $\vec r$ and can change $\vec L$.
~ straightL
## Explain a constant angular momentum without a circular path
At position $(x,2)$ m the momentum components in the diagram are $(6,0)$ kg·m/s. The signed axial result follows directly from components.
= L_z=xp_y-yp_x=x(0)-2(6)=-12\ \mathrm{kg\,m^2/s}
While the particle approaches, its radius decreases and the sine of the angle between radius and momentum increases. Their product is always the 2 m perpendicular distance. At closest approach the vectors are perpendicular, but the angular momentum is unchanged. Move the reference point onto the line of motion and the perpendicular distance vanishes. The same particle then has zero angular momentum about that new point, while retaining all its linear momentum.
## Differentiate about a fixed inertial origin
Use the product rule for the cross product. Keep the vector order.
= \frac{d\vec L}{dt}=\frac{d\vec r}{dt}\times\vec p+\vec r\times\frac{d\vec p}{dt}
The first term is $\vec v\times m\vec v=0$. The second is the net torque. Summing over a system, internal collinear action–reaction forces contribute zero total torque.
= \sum\vec\tau_{\rm ext}=\frac{d\vec L_{\rm total}}{dt},\qquad \Delta\vec L=\int\sum\vec\tau_{\rm ext}\,dt
The integral is angular impulse. The corresponding theorem works about the center of mass because the sum of all mass-weighted offsets from that point vanishes. About other moving points one must account for the motion of the origin.
## Obtain the rigid-body result
For rotation about $z$, a particle at perpendicular distance $s$ has tangential velocity $s\omega$. Its axial angular momentum is $ms^2\omega$. Adding gives $L_z=I_z\omega$. The full vector need not be parallel to $\vec\omega$ about a general nonsymmetry axis. Use the component along the fixed axis in this scalar equation.
For a translating body in planar motion, angular momentum about a fixed origin splits into $\vec r_{\rm cm}\times M\vec v_{\rm cm}$ and spin angular momentum about the center. These can reinforce or cancel.
@ Angular momentum along a curved path
A particle of mass $m$ follows $x=ut$ and $y=bt^2$ with constants $u,b>0$. Derive its angular momentum about the origin as a function of time. Verify the torque relation directly and find the angular impulse from $t=T$ to $t=2T$.
Use $L_z=m(xv_y-yv_x)$. For an independent check, take two derivatives of position to find force and form its moment about the same point.
**Find the momentum.** The velocity is $(u,2bt)$, tangent to the parabola. Substitution into the planar cross product gives
= L_z=m{[(ut)(2bt)-(bt^2)u]}=mubt^2
The positive sign points out of the page. Although the horizontal momentum is constant, the increasing vertical momentum and changing lever arm affect $L_z$.
**Compute the torque independently.** The acceleration is $(0,2b)$, so the constant force is $(0,2mb)$. Its signed torque is
= \tau_z=xF_y-yF_x=2mubt=\frac{dL_z}{dt}
**Find the accumulated change.** Integrating from $T$ to $2T$ gives
= J_{\rm ang}=\int_T^{2T}2mubt\,dt=3mubT^2
The endpoint calculation $L_z(2T)-L_z(T)$ gives the same value. A constant force need not produce a constant torque. Here the horizontal distance from the origin to the vertical force line increases linearly with time.
? A 0.30 kg particle at $(2,3)$ m has velocity $(-4,1)$ m/s. Find the angular momentum about the origin. | The $z$ component is $m(xv_y-yv_x)=0.30[2(1)-3(-4)]=4.2$ kg·m²/s. Its positive sign points out of the $xy$ plane. With no external torque about the origin this component stays fixed.

# Changing inertia and rotational impacts
A system can have zero external torque while its angular speed changes. Keep the time derivative on the whole angular momentum until you know whether the mass distribution changes.
^ Relating two fractional rates
For a nonzero product $I\omega$ that remains constant, the product rule gives $I\dot\omega+\dot I\omega=0$. Divide by the product itself.
= \frac{\dot\omega}{\omega}=-\frac{\dot I}{I}
These are instantaneous fractional rates with units of inverse seconds. If inertia is decreasing at 4% of its present value per second, the angular speed is increasing at that same fractional rate. For a finite 20% reduction in inertia, use the original product. The speed factor is $1/0.80=1.25$, an increase of 25%. Finite percentages need not be equal.
## Use the product rule
For a rotating system described at each instant by $L_z=I(t)\omega(t)$, with any additional relative motion purely radial,
= \tau_{{\rm ext},z}=I\dot\omega+\dot I\omega.
If external torque is zero, decreasing $I$ requires increasing $|\omega|$ for nonzero angular momentum. Integrating the torque theorem gives the simpler endpoint relation $I_i\omega_i=I_f\omega_f$. At endpoints where there is no radial motion, rotational kinetic energy is $K=L_z^2/(2I)$.
~ spin
Energy can increase when internal forces do work pulling masses inward. During the motion the moving masses also have radial kinetic energy. Conservation of angular momentum alone does not establish conservation of rotational kinetic energy.
## Stick a projectile to a rotating object
A particle of mass $m$ moving at speed $v$ strikes a stationary disk at radius $R$ and sticks. The perpendicular distance from the axle to its incoming line is $b$. Take the incoming angular momentum to be positive. Over the brief impact neglect frictional torque about the axle. An axle impulse can still change linear momentum.
= mvb=(I_0+mR^2)\omega_f
The initial lever arm is $b$, which can differ from $R$. The final inertia uses the distance $R$ to the attached particle. A radial strike has $b=0$ and transfers no angular momentum about the axle.
## Find the energy loss
Substitute the final speed into $K_f=\tfrac12(I_0+mR^2)\omega_f^2$ and compare with $K_i=\tfrac12mv^2$. The retained fraction is $mb^2/(I_0+mR^2)$. Since $b\leq R$, the fraction is less than one for $I_0>0$. Internal deformation, vibration and heating account for the energy difference in an ideal fixed support.
If the disk was already rotating, add $I_0\omega_i$ with its sign to the incident angular momentum. Opposing angular momenta can leave the joined system stationary.
## Express the loss using relative angular speed
Press two freely spinning coaxial disks together with a negligible external angular impulse. Initially they have inertias $I_1,I_2$ and signed angular speeds $\omega_1,\omega_2$. Angular momentum fixes the final common value at
= \omega_f=\frac{I_1\omega_1+I_2\omega_2}{I_1+I_2}.
Subtract $\tfrac12(I_1+I_2)\omega_f^2$ from the two initial kinetic energies. Put the terms over a common denominator. The two square terms and the cross term factor into
= K_i-K_f=\frac{I_1 I_2}{2(I_1+I_2)}(\omega_1-\omega_2)^2.
Even when both disks turn the same way, friction converts mechanical energy to internal energy if they start with unequal angular speeds. A common rotation added to both initial speeds leaves the loss unchanged.
@ Pull two sliders toward a spinning axle
Two identical point masses $m$ ride in opposite radial slots on a platform of inertia $I_0$. Both move from radius $R$ to $R/2$ at constant inward speed $u$ during the middle of a controlled pull. The initial angular speed at radius $R$ is $\omega_0$. Neglect external torque. Find the angular speed at $R/2$ and angular acceleration during the pull.
Each slider’s radial velocity points along its radius and contributes no angular momentum about the axle. Differentiate the inertia with respect to time as the sliders move.
**Write the total angular momentum.** Only the tangential speed $r\omega$ contributes to each slider’s moment. Their contributions add, giving $I(r)=I_0+2mr^2$. Zero external torque means $I(r)\omega$ stays fixed.
= \omega_f=\omega_0\frac{I_0+2mR^2}{I_0+mR^2/2}
For a very light platform this approaches $4\omega_0$. A massive platform changes speed much less.
**Find the acceleration during uniform inward travel.** The radial speed is signed, $\dot r=-u$. Applying the chain rule gives $\dot I=4mr\dot r=-4mru$. Differentiate $I\omega$ with the product rule.
= 0=I\alpha+\dot I\omega
= \alpha=\frac{4mru\,\omega}{I_0+2mr^2}
The acceleration has the same sign as the angular velocity, so the rotation speeds up. The rotational energy $L^2/(2I)$ increases as the inertia falls. The mechanism pulling inward supplies work. If the sliders are still moving radially, their radial kinetic energy must also be included in a complete energy balance.
? Two coaxial disks with inertias $I$ and $3I$ initially rotate at $+6$ and $-2$ rad/s and are pressed together. Find their common final rate if external torque is negligible. | Initial angular momentum is $6I-6I=0$. The final inertia is $4I$, so their common angular velocity is zero. Internal friction transfers angular momentum between them and converts the initial rotational kinetic energy into thermal energy.
`);

addLessons('mechanics', 6, String.raw`
# Rolling as translation plus rotation
A rolling wheel moves its center forward and rotates about that center. Track the velocity of the point in contact with the ground to relate those two motions.
^ Introducing a dimensionless shape factor
For any body of mass $M$ rolling on a radius $R$, define $b=I_{\rm cm}/(MR^2)$. The kilograms and square meters cancel. Substituting $I_{\rm cm}=bMR^2$ and $|\omega|=v/R$ removes both powers of the radius.
= \frac12I_{\rm cm}\omega^2=\frac12bMR^2\frac{v^2}{R^2}=\frac12bMv^2
Thus the rotational and translational energies have ratio $b$ to 1. The rotational fraction of their sum is $b/(1+b)$. A body with $b=0.25$ stores one fourth as much energy in rotation as in translation and one fifth of the total in rotation.
## Enforce no slip
For a rigid body, $\vec v_{\rm point}=\vec v_{\rm cm}+\vec\omega\times\vec r_{\rm rel}$. At the bottom of a wheel rolling right on a stationary surface, the rotational velocity points left. With pure rolling the two contributions cancel. Thus $v_{\rm cm}=R|\omega|$ and the top point travels at $2v_{\rm cm}$.
Differentiating the signed rolling constraint along a straight ramp relates $a_{\rm cm}$ and $R\alpha$. Even though a contact point has zero instantaneous velocity, it has a normal acceleration toward the wheel’s center. It does not remain the contact point. If sliding occurs, solve translation and rotation independently with kinetic friction until the constraint becomes possible.
~ rim
## Use the instantaneous contact point as a speed check
At the instant a wheel rolls without slipping, every point’s velocity is the same as it would be for a pure rotation about the contact point. For a point at displacement $\vec s$ from that contact, subtract its zero contact velocity to get $\vec v=\vec\omega\times\vec s$. The point at the top is $2R$ from contact and the side point is $\sqrt2R$ away, so their speeds are $2v_{\rm cm}$ and $\sqrt2v_{\rm cm}$.
The instantaneous center can help calculate kinetic energy too. The parallel-axis theorem gives $I_{\rm contact}=I_{\rm cm}+MR^2$. Substituting into $\tfrac12 I_{\rm contact}\omega^2$ gives the two terms derived below. This velocity argument does not make the contact a permanently fixed axle.
## Split the kinetic energy
Write each mass element’s velocity as the sum of center velocity and velocity relative to that center. The cross terms sum to zero by the center-of-mass definition. The remaining terms are
= K=\tfrac12 Mv_{\rm cm}^2+\tfrac12 I_{\rm cm}\omega^2.
Let $\beta=I_{\rm cm}/(MR^2)$. For rolling from rest through a vertical drop $h$, static contact on a rigid stationary surface supplies zero instantaneous power. The energy equation is $Mgh=\tfrac12 M(1+\beta)v_{\rm cm}^2$.
~ rolling
## Verify with force and torque
On a ramp of angle $\theta$, gravity alone would translate the center without spinning the body, so the contact tends to slip downhill. Static friction acts uphill. Using positive magnitudes for the downhill motion and its rolling sense,
= Mg\sin\theta-f=Ma,\qquad fR=I_{\rm cm}\frac{a}{R}.
Elimination gives $a=g\sin\theta/(1+\beta)$ and $f=\beta Ma$. Check that $f\leq\mu_sMg\cos\theta$. The force and torque method reveals the friction requirement that the energy argument assumed. Friction shifts how the gravitational energy divides between the two motions.
@ Pull a rolling disk from the top
A light string unwinds horizontally to the right from the top of a uniform disk. The string tension is $F$. The disk has mass $M$ and radius $R$ and rolls right without slipping on level ground. Find its acceleration and the magnitude and direction of static friction. Check the answer using power.
The string both pulls the center forward and tries to spin the disk clockwise. Give friction an assumed direction and let its sign tell you whether the assumption worked.
**Resolve translation and rotation.** Choose right and clockwise as positive. Let $f$ be signed friction, positive to the right. At the bottom of the disk a rightward force gives a counterclockwise torque.
= F+f=Ma,\qquad (F-f)R=\tfrac12MR^2\alpha
**Impose pure rolling.** Since $a=R\alpha$, the second equation is $F-f=Ma/2$. Adding it to the first gives $2F=3Ma/2$.
= a=\frac{4F}{3M},\qquad f=Ma-F=\frac F3
Friction points right. Without it the top pull would spin the disk so rapidly that the bottom would tend to slip left. Rolling requires $F/3\le\mu_s Mg$.
**Check with energy.** The top point moves at $2v$ while the contact point on the floor is instantaneously stationary. String power is $2Fv$. The total kinetic energy is $3Mv^2/4$, so its rate of change is $3Mva/2$. Equating these rates for $v>0$ confirms $a=4F/(3M)$.
? At the bottom of a ramp a solid disk has speed $v$. What fraction of its total kinetic energy is in rotation? | Its $\beta=1/2$. Using $\omega=v/R$, rotational energy is $\tfrac14 Mv^2$ and total energy is $\tfrac34 Mv^2$. The rotational share is $1/3$. The other $2/3$ is translation.

# Slipping until pure rolling begins
Place a nonspinning ball on a horizontal surface with initial center speed $v_0$. It first skids. Friction both slows the center and spins the ball up. The final rolling speed can be found in two independent ways.
^ Finding when two changing speeds coincide
Consider a speed decreasing as $u-at$ and another increasing as $bt$, with $a,b>0$. Subtracting gives a gap that shrinks at the sum of the two rates.
= u-at-bt=0,\qquad t_*=\frac{u}{a+b}
The graph of the gap against time is a straight line from $u$ to zero. Its area up to the meeting time is $ut_*/2$. If the speeds describe translation and the rotational contribution at the point of contact, this area is the sliding distance during the interval. Continuing both straight lines beyond the crossing may violate the assumed friction direction.
## Follow the two accelerations
Let $I_{\rm cm}=\beta MR^2$, take rightward translation and clockwise rotation as positive here, and assume kinetic friction magnitude $\mu_k Mg$. While the contact slides to the right, friction acts left.
= M\dot v=-\mu_k Mg,\qquad I_{\rm cm}\dot\omega=\mu_k MgR
Integrate from $v(0)=v_0$ and $\omega(0)=0$. Then $v=v_0-\mu_k gt$ and $\omega=\mu_k gt/(\beta R)$. The contact’s signed velocity relative to the ground is $v-R\omega$. At the first instant this reaches zero,
= t_*=\frac{\beta v_0}{(1+\beta)\mu_k g},\qquad v_*=\frac{v_0}{1+\beta}.
For a uniform solid sphere $\beta=2/5$ and $v_*=5v_0/7$. Stronger friction shortens the slipping time but leaves the ideal final speed unchanged. This conclusion requires a rough surface long enough for rolling to begin and $\mu_k>0$.
~ slipTime
## Derive the distance over which energy is lost
With the numbers in the graph the bottom point slips initially at 7 m/s. Friction reduces $v$ at 2 m/s² while increasing $R\omega$ at 5 m/s². Their difference reaches zero in 1 s. During that time the center moves 6 m. The surface slides through a smaller distance, given by the triangular area under the difference curve.
= d_{\rm slip}=\int_0^1(7-7t)\,dt=3.5\ \mathrm m
For each kilogram of mass, the 2 N friction force dissipates $2(3.5)=7$ J. Multiplying by the center’s 6 m displacement would give the decrease in translational kinetic energy alone. Part of that decrease becomes rotational kinetic energy.
## Check angular momentum about a fixed ground point
Choose a fixed point on the line of the surface in the plane of motion. The friction force lies on that line and produces zero torque about the point. Normal and weight are equal and opposite with a common vertical line of action and cancel in the torque sum. Thus angular momentum about this fixed ground point is conserved.
Using clockwise magnitudes, the initial value is $MRv_0$. The final value is $MRv_*+I_{\rm cm}v_*/R$. Equating gives the same result $v_*=v_0/(1+\beta)$. About the center, by contrast, the friction torque is nonzero.
## Quantify the loss
Initial energy is $\tfrac12Mv_0^2$. At rolling it is $\tfrac12 M(1+\beta)v_*^2$, a fraction $1/(1+\beta)$ of the initial value. Friction acted at a moving contact during sliding, so mechanical energy decreased.
@ Too much spin for pure rolling
A solid sphere with $I=2MR^2/5$ starts on a rough horizontal surface with center speed $u$ to the right and clockwise angular speed $2u/R$. Find when it begins rolling without slipping and its speed then. Take kinetic friction coefficient $\mu_k>0$.
Compute the velocity of the lowest point relative to the floor. Its direction determines the friction force even though the center moves to the right.
**Find the slip.** Use rightward translation and clockwise rotation as positive. The initial contact velocity is $u-R(2u/R)=-u$. The bottom slips left, so kinetic friction acts right. It speeds up the center while applying a counterclockwise torque.
= \dot v=\mu_k g,\qquad \dot\omega=-\frac{5\mu_k g}{2R}
**Integrate until the constraint first holds.** With constant kinetic friction, $v=u+\mu_kgt$ and $R\omega=2u-\tfrac52\mu_kgt$. Set them equal to identify the instant the slip vanishes.
= t_*=\frac{2u}{7\mu_k g},\qquad v_*=\frac97u
The center moves faster even though mechanical energy has decreased. Initially the two kinetic energies add to $K_i=13Mu^2/10$. The rolling value is
= K_f=\tfrac12M{(1+2/5)}(9u/7)^2=\frac{81}{70}Mu^2
The difference is $Mu^2/7$ of dissipated energy. Rotational energy decreased by enough to supply both the extra translational energy and the thermal increase. Once rolling begins, the ideal horizontal surface requires no further friction force.
? A hoop is launched without spin. What speed remains and how much of the initial energy is lost by the onset of rolling? | A hoop has $\beta=1$, so $v_*=v_0/2$. Its final total energy is half the initial amount. The other half becomes internal energy. Once pure rolling begins on the ideal level surface, no friction is required to maintain it.

# Central forces, orbits and effective potential
A planet’s orbital speed changes along an ellipse. Two conserved quantities explain the change and identify the allowed radii without solving the entire trajectory as a function of time.
^ Building an area from tiny sectors
An angular sweep of $\Delta\theta$ radians covers the fraction $\Delta\theta/(2\pi)$ of a full circle. At a fixed radius $r$, the sector area is
= \Delta A=\pi r^2\frac{\Delta\theta}{2\pi}=\tfrac12 r^2\Delta\theta.
When $r$ also changes smoothly, take the limit over a very short interval. The change of radius during that interval contributes only a higher-order correction to the tiny sector. Dividing by time gives $dA/dt=r^2\dot\theta/2$ for signed area. A purely radial displacement sweeps zero area even when the speed is large.
## Prove equal areas in equal times
A central force points along the radius from a fixed center, so $\vec r\times\vec F=0$. Angular momentum is constant in magnitude and direction. Motion stays in the plane perpendicular to a nonzero $\vec L$. With transverse speed $v_\theta=r\dot\theta$,
= L=mr^2\dot\theta,\qquad \frac{dA}{dt}=\frac12r^2\dot\theta=\frac{L}{2m}.
The area relation follows from a narrow triangle of height $r$ and base $r\,d\theta$. A smaller radius requires larger angular speed. At closest and farthest approaches radial velocity vanishes, so $r_pv_p=r_av_a$ for the endpoint speed magnitudes.
~ sweptAreas
The eccentricity $e$ measures the offset of the focus from the ellipse center in units of the semimajor axis $a$. Along the long axis the nearest and farthest distances are $a(1-e)$ and $a(1+e)$. Their ratio gives $v_p/v_a=(1+e)/(1-e)$. At $e=0.5$ the satellite moves three times as fast near the star as at the opposite end. Each sweep still has area $L\Delta t/(2m)$ for a time interval $\Delta t$.
## Include gravitational energy
Resolve velocity into radial and transverse components. Substitute $v_\theta=L/(mr)$ into the kinetic energy for a small satellite of mass $m$ orbiting mass $M$.
= E=\tfrac12 m\dot r^2+\underbrace{\frac{L^2}{2mr^2}-\frac{GMm}{r}}_{U_{\rm eff}(r)}
At a radial turning point $E=U_{\rm eff}$, even though transverse kinetic energy can remain. The extra $1/r^2$ term records angular motion. It is not an additional physical interaction.
A circular orbit requires constant radius. Set $dU_{\rm eff}/dr=-L^2/(mr^3)+GMm/r^2=0$, giving $r=L^2/(GMm^2)$. The second derivative there is positive. Substitution gives $E=-GMm/(2r)$.
## Derive the bound-orbit energy
At the two turning radii of an ellipse, multiplying $E=U_{\rm eff}$ by $r^2$ yields a quadratic $Er^2+GMmr-L^2/(2m)=0$. The sum of its roots is $r_p+r_a=-GMm/E$. Since the semimajor axis is $a=(r_p+r_a)/2$,
= E=-\frac{GMm}{2a},\qquad v^2=GM\left(\frac2r-\frac1a\right).
The second relation follows by inserting the energy into $E=\tfrac12mv^2-GMm/r$. It also recovers the circular result when $a=r$.
~ orbit
## Derive the period for an ellipse
The product of the turning radii, from the same quadratic, is $r_pr_a=-L^2/(2mE)$. For an ellipse that product is $a^2(1-e^2)=b^2$, where $b$ is its semiminor axis. Use the energy expression to get $L^2=GMm^2 b^2/a$. Divide the area $\pi ab$ of the ellipse by the constant rate at which area is swept.
= T=\frac{2\pi mab}{L},\qquad T^2=\frac{4\pi^2 a^3}{GM}
The $b^2$ factors cancel. Ellipses with the same semimajor axis around the same source have the same period even though their shapes and instantaneous speeds can differ.
@ A tangential boost into an ellipse
A satellite of mass $m$ is in a circular orbit of radius $r_0$ about a much heavier planet of mass $M$. A short tangential boost increases its speed to $\sqrt{3/2}$ times the circular speed. Find the farthest orbital radius and the speed there. Ignore later propulsion and drag.
At the boost the radius is unchanged and the velocity remains transverse. Use the new energy for the orbit’s size and the new angular momentum to compare endpoint speeds.
**Evaluate the state immediately after the boost.** Circular motion required $v_c^2=GM/r_0$. The new speed satisfies $v_p^2=3GM/(2r_0)$. Its radial component is zero, and it exceeds circular speed, so the radius begins to grow. The boost point is the nearest point of the new orbit.
= E=\tfrac12mv_p^2-\frac{GMm}{r_0}=-\frac{GMm}{4r_0}
**Infer the other endpoint.** Equating this negative energy to $-GMm/(2a)$ gives semimajor axis $a=2r_0$. The nearest and farthest radii add to $2a$, so
= r_a=2a-r_0=3r_0
**Use the central force.** Gravity supplies zero torque about the center. At both endpoints velocity is transverse, so $mr_0v_p=mr_av_a$. The farthest-point speed is $v_a=v_p/3=\sqrt{GM/(6r_0)}$.
As a check, inserting this speed and radius in $K+U$ gives $GMm/(12r_0)-GMm/(3r_0)=-GMm/(4r_0)$, the same orbital energy.
? An elliptical orbit around a fixed mass has closest radius $R$ and farthest radius $5R$. Compare the endpoint speeds and the period with a circular orbit of radius $R$. | Angular momentum gives $Rv_p=5Rv_a$, so the closest-point speed is five times the farthest-point speed. The semimajor axis is $(R+5R)/2=3R$. Since $T^2$ scales with $a^3$, the ellipse takes $3^{3/2}=3\sqrt3$ times as long as the circular orbit.
`);

addLessons('mechanics', 7, String.raw`
# The simple harmonic oscillator equation
A motion that returns to its starting point periodically can have many shapes. The smooth sinusoidal motion of an ideal spring follows from one precise condition. Acceleration is proportional to displacement from equilibrium and points in the opposite direction.
^ Testing a proposed differential-equation solution
A differential equation relates a function to its derivatives. To test $x(t)=A\cos(bt)$ in $x''+cx=0$, differentiate twice. The chain rule supplies a factor $b$ at each step.
= x'=-Ab\sin(bt),\qquad x''=-Ab^2\cos(bt)
Substitution gives $(c-b^2)A\cos(bt)=0$. A nonzero oscillation needs this equality to hold at every time, including times when the cosine is nonzero. Therefore $b^2=c$. This determines the frequency for $c>0$. The differential equation alone leaves the amplitude and the starting point in the cycle to be determined from initial conditions.
## Build the differential equation
A block of mass $m$ on an ideal horizontal spring experiences $F=-kx$. Choose $x=0$ at the equilibrium point. Newton’s law gives
= m\ddot x=-kx,\qquad \ddot x+\omega_0^2 x=0,\qquad \omega_0=\sqrt{\frac{k}{m}}.
The square root has units s⁻¹. To solve, look for a function whose second derivative is itself multiplied by a negative constant. Sine and cosine do exactly that. The chain rule brings down a factor of $\omega_0$ at each derivative.
= x=C\cos(\omega_0t)+D\sin(\omega_0t)
= \dot x=-C\omega_0\sin(\omega_0t)+D\omega_0\cos(\omega_0t)
Differentiating once more gives $\ddot x=-\omega_0^2x$. A second-order equation needs two constants because the starting position and velocity can be specified independently. At $t=0$ the first equation gives $C=x_0$ and the second gives $D=v_0/\omega_0$.
## Predict period and frequency
Both position and velocity repeat when phase advances by $2\pi$. Thus $\omega_0T=2\pi$ and
= T=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1T.
A larger mass increases the period and a stiffer spring shortens it. Amplitude cancels because a larger displacement produces a proportionally larger acceleration everywhere along a geometrically similar cycle.
~ phaseGraph
## Compare a point a quarter-cycle later
Use the starting values in the sine and cosine solution. One quarter of a period later the phase advance is $\pi/2$, so the cosine term in the position vanishes. The sine term in the velocity expression with coefficient $-C\omega_0$ is then at full size.
= x(T/4)=\frac{v_0}{\omega_0},\qquad v(T/4)=-\omega_0 x_0
This result works even when the motion begins between a turning point and equilibrium. Applying it twice gives $x(T/2)=-x_0$ and $v(T/2)=-v_0$. A position can repeat sooner than a full cycle, but for nonzero amplitude the first return of the entire state requires both position and velocity to match.
## Shift the origin when necessary
For a vertical spring and downward extension $y$ from relaxed length, $m\ddot y=mg-ky$. Let $x=y-mg/k$. The constant offset has zero derivatives, leaving $m\ddot x=-kx$. Gravity determines the position of equilibrium. In the linear model it leaves the frequency unchanged.
@ A spring inside an accelerating elevator
A mass $m$ hangs from a vertical spring of stiffness $k$ in a stationary elevator. At $t=0$ the elevator starts accelerating upward at a constant rate $a$. The mass was initially at rest in equilibrium. Find the extension $y(t)$ relative to the spring’s relaxed length while the acceleration persists. Take downward as positive.
Write the mass’s ground-frame acceleration as the ceiling’s acceleration plus the second derivative of extension. A constant term can be removed by shifting to a new equilibrium.
**Relate coordinates.** If the ceiling’s downward coordinate is $Y$ and the spring’s natural length is $\ell_0$, the mass has coordinate $Y+\ell_0+y$. Its downward acceleration is $-a+\ddot y$. Gravity and the spring give
= m(\ddot y-a)=mg-ky
= m\ddot y+ky=m(g+a)
**Shift the zero.** The new equilibrium extension is $y_e=m(g+a)/k$. With $\xi=y-y_e$, the equation is $\ddot\xi+(k/m)\xi=0$. The old equilibrium $mg/k$ gives $\xi(0)=-ma/k$. The initial relative velocity is zero because there is no abrupt velocity change.
= y(t)=\frac{m(g+a)}{k}-\frac{ma}{k}\cos\left(\sqrt{k/m}\,t\right)
At $t=0$ this returns $mg/k$, and the initial relative acceleration is $+a$. The ceiling starts moving upward faster than the mass. The new center and amplitude depend on the elevator acceleration, while the oscillation period remains $2\pi\sqrt{m/k}$.
? A 0.25 kg oscillator with $k=16$ N/m starts at $x_0=0.030$ m moving in the negative direction at 0.32 m/s. Write its motion. | The angular frequency is $\sqrt{16/0.25}=8$ rad/s. Use $C=0.030$ m and $D=-0.32/8=-0.040$ m. Thus $x(t)=0.030\cos(8t)-0.040\sin(8t)$ in meters. Its derivative at zero is $-0.32$ m/s.

# Initial phase, energy and phase space
A measured position by itself cannot tell whether an oscillator is on its way in or out. Initial velocity supplies that missing information. Together the two measurements determine the amplitude and phase.
^ Recovering phase from two coefficients
Start with $x=C\cos u+D\sin u$. To rewrite it as $A\cos(u+\phi)$, expand the cosine of a sum. Matching the coefficients gives
= C=A\cos\phi,\qquad D=-A\sin\phi.
Squaring and adding gives $A=\sqrt{C^2+D^2}$ for a nonnegative amplitude. To get the phase, plot the point $(C,-D)$ and measure its angle from positive $x$. For $C=-3$ and $D=4$, the point is in the third quadrant, giving $\phi\approx233.1^\circ$ or equivalently $-126.9^\circ$. A single inverse tangent of the ratio can miss the quadrant.
## Change from two coefficients to one phase
Write $x=A\cos(\omega t+\phi)$ with $A\geq0$. Differentiation gives $v=-A\omega\sin(\omega t+\phi)$. At $t=0$ we have $x_0=A\cos\phi$ and $v_0=-A\omega\sin\phi$. Square the first and the second divided by $\omega$, then add.
= A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}}
Choose the quadrant of $\phi$ using the signs of both $x_0$ and $-v_0$. For $x_0=0.030$ m and $v_0/\omega=-0.040$ m, amplitude is 0.050 m. Cosine is 0.60 and sine is 0.80, giving $\phi\approx0.927$ rad. Using a tangent alone can choose a phase half a cycle away.
## Derive the energy integral
Multiply $m\ddot x+kx=0$ by $\dot x$. Recognize a derivative in each term.
= m\dot x\ddot x+kx\dot x=\frac{d}{dt}\left(\tfrac12 m\dot x^2+\tfrac12 kx^2\right)=0
Therefore $E=\tfrac12mv^2+\tfrac12kx^2$ is constant. At a turning point $E=\tfrac12kA^2$. Divide by that value and substitute $\omega^2=k/m$.
= \frac{x^2}{A^2}+\frac{v^2}{\omega^2A^2}=1
~ phase
## Read a phase-space curve
The ellipse plots velocity against position. Its horizontal radius is $A$ and its vertical radius is $\omega A$. On the upper half, $v>0$ and position increases. On the lower half position decreases. The motion therefore traces the ellipse clockwise with position to the right and velocity upward. The energy curves $U=E\cos^2(\omega t+\phi)$ and $K=E\sin^2(\omega t+\phi)$ each repeat twice per mechanical cycle.
## Recover a period from the energy curve
On the right-moving branch the energy equation gives $v=\omega\sqrt{A^2-x^2}$. Use $dt=dx/v$ to add the times spent traveling each small distance from the center to the right turning point.
= \frac T4=\int_0^A\frac{dx}{\omega\sqrt{A^2-x^2}}
Let $x=A\sin u$. From the center to the endpoint $u$ runs from zero to $\pi/2$. Both $dx=A\cos u\,du$ and the square root contain the same factor $A\cos u$, so the integral becomes $\int_0^{\pi/2}du/\omega=\pi/(2\omega)$. Symmetry supplies four equal intervals. Although the particle slows to zero near the turn, the total time is finite, and the amplitude has canceled.
@ When is the next turning point?
A mass follows simple harmonic motion with $\omega=5.0$ rad/s. At $t=0$ it is at $x_0=-0.080$ m and has $v_0=+0.30$ m/s. Find its amplitude, a valid starting phase in the cosine convention and the time to the next turning point.
For $x=A\cos(\omega t+\phi)$ the velocity is $-A\omega\sin(\omega t+\phi)$. Determine the signs of both sine and cosine before asking a calculator for an angle.
**Build the amplitude.** At time zero $A\cos\phi=x_0$ and $A\sin\phi=-v_0/\omega$. Squaring and adding removes the unknown angle.
= A=\sqrt{(-0.080)^2+(0.30/5.0)^2}=0.100\ \mathrm m
**Locate the phase.** We need $\cos\phi=-0.80$ and $\sin\phi=-0.60$. Both are negative, placing the angle in quadrant III for $0\le\phi<2\pi$.
= \phi={\pi+\tan^{-1}(0.60/0.80)}\approx3.785\ \mathrm{rad}
The phase increases with time. The next multiple of $\pi$ is $2\pi$, where the sine is zero and the cosine is $+1$. Thus
= t_{\rm turn}=\frac{2\pi-\phi}{\omega}\approx0.500\ \mathrm s
The mass is moving right from a negative displacement, so reaching the right endpoint must take more than a quarter period but less than half a period. The computed time lies between 0.314 s and 0.628 s, as expected.
? At what positions is the speed half the maximum speed? | Substitute $|v|=\omega A/2$ into the ellipse. This gives $x^2/A^2=1-1/4=3/4$, hence $x=\pm\sqrt3 A/2$. At these points kinetic energy is one quarter of the total. Either sign of velocity is possible at each position.

# Small oscillations around equilibrium
Even a nonlinear force can produce approximately sinusoidal motion near a stable equilibrium. The local slope determines the effective stiffness and therefore the small-oscillation frequency.
^ Reading the first terms of a Taylor expansion
Near $x_0$, write $u=x-x_0$ and try the local approximation $f(x)\approx A+Bu+Cu^2$. Match the value and first two derivatives at $u=0$. The polynomial has value $A$, slope $B$ and second derivative $2C$ there.
= A=f(x_0),\quad B=f'(x_0),\quad C=\frac{f''(x_0)}2
At a stationary point $B=0$. If the quadratic coefficient is positive the graph bends upward locally. For example, $(1+u)^3=1+3u+3u^2+u^3$. The omitted cubic term becomes small compared with the quadratic term as $u$ approaches zero.
## Expand a force near its zero
Let $x_e$ satisfy $F(x_e)=0$ and let $\xi=x-x_e$ be small. The tangent line approximation gives $F(x_e+\xi)\approx F(x_e)+F'(x_e)\xi$. When $F'(x_e)<0$ the linear term restores displacement.
= m\ddot\xi\approx F'(x_e)\xi,\qquad k_{\rm eff}=-F'(x_e)
= \omega_0\approx\sqrt{\frac{k_{\rm eff}}m}
Since $F=-U'$, the same result is $k_{\rm eff}=U''(x_e)$. A local Taylor expansion $U(x_e+\xi)\approx U(x_e)+\tfrac12U''(x_e)\xi^2$ contains no linear term at equilibrium. The curvature of a potential well determines how quickly a nearby particle oscillates.
## Find a period in a double well
Let $U(x)=a(x^2-b^2)^2$ for positive $a,b$. Differentiation gives $F=-4ax(x^2-b^2)$. The equilibria are $0$ and $\pm b$. The second derivative is $U''=4a(3x^2-b^2)$. At either outer equilibrium the effective stiffness is $8ab^2$.
= T\approx2\pi\sqrt{\frac{m}{8ab^2}}
At zero the second derivative is negative and a small displacement grows. There is no small harmonic oscillation about that point. If the motion samples a large fraction of the well, the omitted higher powers matter and the period can change with amplitude.
~ localWell
## See exactly which terms were dropped
Set $a=b=1$ in SI units and look near the right minimum. Write $x=1+\xi$. Expanding the exact potential and differentiating give
= U=(2\xi+\xi^2)^2=4\xi^2+4\xi^3+\xi^4
= F=-8\xi-12\xi^2-4\xi^3.
Retaining $4\xi^2$ gives $\tfrac12k_{\rm eff}\xi^2$ with $k_{\rm eff}=8$ N/m. At $\xi=0.10$ m the cubic energy correction is one tenth of the quadratic term. At 0.01 m it is just one hundredth. The cubic correction also changes sign across the minimum, making the exact well steeper on one side. A linear restoring force misses that asymmetry.
## Include a geometric constraint
Suppose moving a cart a distance $x$ stretches one spring by $x$ and a second spring by $2x$ through a light pulley. The total elastic energy is $\tfrac12k_1x^2+\tfrac12k_2(2x)^2$. Differentiating twice gives $k_{\rm eff}=k_1+4k_2$ for that coordinate, provided all inertia is in the cart. The factor of four arises from the squared displacement.
@ Small vibrations about an asymmetric minimum
A particle of mass $m$ moves along $x>0$ with potential $U(x)=ax^2+b/x$, where $a,b>0$. Find the stable equilibrium and the period of small vibrations about it. Does the period depend on $b$?
The equilibrium is a minimum of $U$. Use the equation for that minimum to simplify the second derivative before interpreting it as stiffness.
**Locate the balance.** Differentiate each term, remembering that $1/x=x^{-1}$. At equilibrium,
= U'(x_e)=2ax_e-\frac{b}{x_e^2}=0
Therefore $x_e=(b/2a)^{1/3}$ and $b=2ax_e^3$. The potential rises at either extreme of its domain.
**Find the local slope of the force.** Since $F=-U'$, the restoring coefficient near $x_e$ is the curvature
= U''(x_e)=2a+\frac{2b}{x_e^3}=2a+4a=6a
It is positive, so small displacements experience a restoring force. With $\xi=x-x_e$ and $|\xi|\ll x_e$, retaining the linear term gives $m\ddot\xi\approx-6a\xi$.
= T\approx2\pi\sqrt{\frac{m}{6a}}
The coefficient $b$ shifts the equilibrium but cancels from the local period. Large oscillations sample unequal slopes on the two sides of the well, where retaining only the local curvature would be insufficient. Since $a$ has units of energy per length squared, $m/a$ has units of time squared.
? A mass sits in $U=ax^4$ with $a>0$. Does $U''(0)=0$ mean it is unstable? | No. The origin is a minimum and the force $-4ax^3$ points back toward it. The linear restoring term vanishes, so the quadratic small-oscillation approximation cannot give a nonzero harmonic frequency. The leading motion is nonlinear and its period depends on amplitude.
`);

addLessons('mechanics', 7, String.raw`
# Simple, physical and torsional pendulums
A point mass on a light string and a rigid rod swinging about a pin both have gravity as their restoring interaction. The rod’s mass distribution changes the inertia and the location where gravity effectively acts.
^ Tracking the sign of a restoring torque
Measure angle from the downward vertical with counterclockwise positive. If the center of mass lies a distance $d$ from the pivot, its horizontal coordinate is $x=d\sin\theta$. A downward force $(0,-Mg)$ has torque component
= \tau_z=xF_y-yF_x=-Mgd\sin\theta.
A small positive angle produces a negative torque, and a small negative angle produces a positive one. These signs point back toward equilibrium. The linear approximation $\sin\theta\approx\theta$ uses radians. Substituting a number measured in degrees directly into that approximation would multiply the restoring coefficient by the wrong factor.
## Derive the physical pendulum equation
Let a rigid body of mass $M$ pivot about a horizontal fixed axis a distance $d$ from its center of mass. Measure $\theta$ from the stable orientation with the center directly below the pivot. Gravity acts vertically with moment arm $d\sin\theta$. Its torque is restoring.
= I_p\ddot\theta=-Mgd\sin\theta
This equation is nonlinear. For small $\theta$ in radians, $\sin\theta=\theta-\theta^3/6+\cdots$, so the leading term is $\theta$. Compare with the harmonic equation.
= \ddot\theta+\frac{Mgd}{I_p}\theta\approx0,\qquad T\approx2\pi\sqrt{\frac{I_p}{Mgd}}
For a point mass at distance $L$, take $d=L$ and $I_p=ML^2$. The simple pendulum period is $2\pi\sqrt{L/g}$. For a uniform rod of length $L$ pivoted at one end, $I_p=ML^2/3$ and $d=L/2$, so $T\approx2\pi\sqrt{2L/(3g)}$.
~ pendulum
## Check a large-angle result with energy
A body released at rest at $\theta_0$ loses gravitational energy $Mgd(\cos\theta-\cos\theta_0)$ by angle $\theta$. Thus
= \tfrac12 I_p\dot\theta^2=Mgd(\cos\theta-\cos\theta_0).
This is valid beyond the small-angle approximation for a fixed pivot without dissipation. The magnitude $|\sin\theta|$ is smaller than $|\theta|$ at finite angles, so the true restoring torque is weaker than its linear extrapolation and the period grows with amplitude.
## Express the full period without assuming small angles
Solve the energy equation for the magnitude of $\dot\theta$ and integrate $dt=|d\theta|/|\dot\theta|$ over a quarter swing. For a positive release angle less than $\pi$,
= T=4\sqrt{\frac{I_p}{2Mgd}}\int_0^{\theta_0}\frac{d\theta}{\sqrt{\cos\theta-\cos\theta_0}}.
At small angles, $\cos\theta\approx1-\theta^2/2$. The denominator becomes $\sqrt{\theta_0^2-\theta^2}/\sqrt2$. Substitute $\theta=\theta_0\sin u$ to cancel the angular factor and obtain $\sqrt2\int_0^{\pi/2}du=\pi/\sqrt2$ for the approximate integral. This recovers the small-angle period directly from energy. At larger angles the exact integral retains the release angle and can be evaluated numerically.
## Replace gravity by twist
A torsion wire can provide restoring torque $-\kappa\theta$ about a vertical axis. Then $I\ddot\theta+\kappa\theta=0$ and $T=2\pi\sqrt{I/\kappa}$. Here $\kappa$ measures torque per radian. Gravity need not supply any moment about that axis.
@ Where should a pendulum pivot for the shortest period?
A uniform slender rod of length $L$ swings through small angles about a horizontal pin perpendicular to the rod. The pin can be placed anywhere along it except exactly at the center. Find the distance from the center that minimizes the period.
Moving the pivot away from the center increases both the restoring torque and the rotational inertia. Express $T^2$ in terms of the pivot distance and differentiate the simpler expression.
**Model the rotation.** If the center is a distance $d$ below the pivot in equilibrium, gravity supplies torque $-Mgd\sin\theta\approx-Mgd\theta$. The parallel-axis theorem gives $I_p=ML^2/12+Md^2$. Substitution in $I_p\ddot\theta=-Mgd\theta$ gives
= T^2=\frac{4\pi^2}{g}\left(\frac{L^2}{12d}+d\right)
**Minimize the positive factor.** The allowed interval is $0<d\le L/2$. The derivative of the expression in parentheses vanishes when
= 1-\frac{L^2}{12d^2}=0,\qquad d=\frac L{\sqrt{12}}
This lies within the rod. The derivative is negative for smaller $d$ and positive for larger $d$, so this gives the shortest period. At the optimum the two length terms are equal.
= T_{\min}=2\pi\sqrt{\frac{L}{\sqrt3\,g}}
A pin near the center might seem attractive because the inertia is small, but the gravity torque there almost vanishes. The calculated period grows without bound as $d$ tends to zero.
? A disk is suspended from a pin through its rim, perpendicular to its face. Find its small-angle period. | The center lies $R$ from the pin. Parallel axes give $I_p=MR^2/2+MR^2=3MR^2/2$. Thus $T\approx2\pi\sqrt{3R/(2g)}$. Using the central inertia alone would predict a period too short.
`);

addLessons('mechanics', 7, String.raw`
# Damping, driving and resonance
Real oscillations often shrink because resistive forces transfer mechanical energy to the surroundings. Extending the ideal model lets us predict how quickly an oscillator settles and why a periodic push can sustain motion.
^ Why exponentials help solve a linear equation
Every derivative of $e^{rt}$ is a constant times $e^{rt}$. Try $x=e^{rt}$ in $mx''+bx'+kx=0$ and divide through by the nonzero exponential. The differential equation becomes a quadratic.
= mr^2+br+k=0,\qquad r=\frac{-b\pm\sqrt{b^2-4mk}}{2m}
If the discriminant is negative, the roots have the form $-\gamma\pm i\omega_d$, where $i^2=-1$. Euler’s identity $e^{iu}=\cos u+i\sin u$ converts their combinations into real sine and cosine functions multiplied by the decaying factor $e^{-\gamma t}$. The real part controls decay and the imaginary part controls the oscillation rate.
## Add a velocity-dependent force
Suppose the damping force is $-b\dot x$ with $b>0$. A spring and a mass then obey
= m\ddot x+b\dot x+kx=0.
Multiply by $\dot x$ and group the derivatives of kinetic and potential energy. The result is $dE/dt=-b\dot x^2\leq0$. Energy falls most rapidly when speed is large and momentarily stops decreasing at a turning point. This establishes the direction of energy transfer before solving the motion.
## Identify three regimes
Try a solution $x=e^{rt}$. Each derivative brings down one factor of $r$. Cancel the exponential to obtain $mr^2+br+k=0$. Its roots are
= r=\frac{-b\pm\sqrt{b^2-4mk}}{2m}.
When $b^2<4mk$, the displacement oscillates with a decaying amplitude. Writing $\gamma=b/(2m)$ and $\omega_0=\sqrt{k/m}$ gives $x=Ae^{-\gamma t}\cos(\sqrt{\omega_0^2-\gamma^2}\,t+\phi)$. At $b^2=4mk$ the repeated root produces critical damping with solution $(C+Dt)e^{-\gamma t}$. For larger damping the two negative real roots give a sum of decaying exponentials.
## Explain the decaying envelope
To see how an exponential decay and a sinusoid can occur together, divide by $m$ and substitute $x=e^{-\gamma t}y(t)$. Use the product rule twice.
= \dot x=e^{-\gamma t}(\dot y-\gamma y)
= \ddot x=e^{-\gamma t}(\ddot y-2\gamma\dot y+\gamma^2 y)
In $\ddot x+2\gamma\dot x+\omega_0^2x=0$ the terms in $\dot y$ cancel. Removing the common exponential leaves
= \ddot y+(\omega_0^2-\gamma^2)y=0.
For $\gamma<\omega_0$ this is an ordinary harmonic oscillator. Its fixed amplitude gets multiplied by the decaying exponential in the physical displacement. At equality $\ddot y=0$ gives $y=C+Dt$, explaining why the critical solution needs a term proportional to time.
~ damp
The damping ratio is $b/(2\sqrt{mk})$. Starting from rest at a displacement, critical damping gives a rapid return without repeated crossings. Heavy overdamping can slow the approach substantially.
## Supply energy periodically
A driving force $F_0\cos(\omega t)$ enters the right side of the differential equation. Its instantaneous power is $F(t)v(t)$. Pushing in the direction of motion transfers energy in. In steady periodic operation average driving power balances average damping loss. With weak damping, driving near the natural frequency can build a large response called resonance. Damping limits the amplitude and broadens the range of substantial response.
@ Why does a damped oscillator have a finite response?
A mass on a spring experiences linear damping $-b\dot x$ and a driving force $F_0\cos(\omega t)$, with $b>0$. Derive the steady-state amplitude at the undamped natural frequency $\omega_0=\sqrt{k/m}$ and the mean power supplied there.
Try a sine displacement at this specific frequency. Its acceleration is proportional to minus the displacement and its velocity is a cosine. Which terms in the differential equation cancel?
**Substitute a trial motion.** Once transients have decayed, try $x=A\sin(\omega_0t)$. Then $\dot x=A\omega_0\cos(\omega_0t)$ and $\ddot x=-\omega_0^2x$. In the equation
= m\ddot x+b\dot x+kx=F_0\cos(\omega_0t)
the inertia and spring terms combine to $(k-m\omega_0^2)x=0$. Matching the cosine coefficients leaves $bA\omega_0=F_0$, so $A=F_0/(b\omega_0)$. The driving force is in phase with velocity and a quarter cycle ahead of displacement.
**Compute energy per time.** The instantaneous input is $F(t)\dot x=F_0A\omega_0\cos^2(\omega_0t)$. Over a cycle the mean of cosine squared is one half, since $\cos^2 u=(1+\cos2u)/2$.
= \langle P\rangle=\frac{F_0A\omega_0}{2}=\frac{F_0^2}{2b}
This equals $b\langle\dot x^2\rangle$, the mean loss to damping. The finite energy loss limits amplitude. The calculation is at $\omega_0$, where average power peaks for this drive. With appreciable damping the displacement peak can occur at a lower frequency.
? A lightly damped oscillator’s amplitude envelope halves over a measured interval. What fraction of its turning-point energy remains when the measured extrema halve? | At each turning point the speed is zero and $E=kx_{\max}^2/2$. Halving the displacement magnitude therefore leaves one quarter the previous turning-point energy. The remaining three quarters has been transferred through damping.

# Measuring stiffness, gravity and inertia
A period is often easier to measure accurately than an instantaneous acceleration. Choose what to vary, derive a graph with a meaningful slope and plan how to detect departures from the model.
^ Interpreting a fitted slope and its uncertainty
Suppose a positive measured quantity $s$ lies between $s_0-\delta$ and $s_0+\delta$ and a derived quantity is $k=C/s$ for positive $C$. A larger denominator gives a smaller result. The extreme values are therefore reversed.
= \frac{C}{s_0+\delta}\le k\le\frac{C}{s_0-\delta}
For a small uncertainty, differentiating gives $dk/ds=-C/s^2$. Taking magnitudes and dividing by $k$ yields $|\Delta k|/k\approx|\Delta s|/s$. A slope known to about 3% therefore gives a stiffness known to about 3% when the other factors are known much more precisely.
## Test a mass–spring model
The ideal law $T=2\pi\sqrt{m/k}$ gives $T^2=(4\pi^2/k)m$. Record the time for ten cycles, dividing by ten to obtain $T$. Use the same direction at each crossing to avoid counting half-cycles as full ones. Repeat for a range of attached masses, keeping the same spring and a small amplitude.
A fixed uncounted moving mass $m_0$ changes the line to $T^2=(4\pi^2/k)m+(4\pi^2/k)m_0$. With fitted slope $s$ and intercept $b$, $k=4\pi^2/s$ and $m_0=b/s$. A graph forced through the origin would generally give a biased stiffness. A very massive spring can require a more careful model of its nonuniform motion.
~ fitSpring
## Derive the bias from forcing the intercept to vanish
Let $x_i$ be each added mass and $y_i=T_i^2$. A through-origin fit chooses $c$ to minimize the sum of squared vertical deviations $S=\sum_i(y_i-cx_i)^2$. Differentiate with respect to the **trial slope**. Setting $dS/dc=-2\sum_i x_i(y_i-cx_i)=0$ gives
= c=\frac{\sum_i x_i y_i}{\sum_i x_i^2}.
If the measurements lie on $y_i=sx_i+b$, substitution gives $c=s+b\sum_i x_i/\sum_i x_i^2$. With a positive intercept and positive masses, the forced slope is too large. Since the inferred stiffness is $4\pi^2/c$, it is too small. The bias can persist even with perfect timing.
## Measure a physical pendulum
Drill or use several existing pivot locations at measured distances $d$ from the center of mass of the same rigid body. For small oscillations, substitute $I_p=I_{\rm cm}+Md^2$ into the physical pendulum formula.
= T^2d=\frac{4\pi^2}{g}d^2+\frac{4\pi^2I_{\rm cm}}{Mg}
A plot of $T^2d$ versus $d^2$ is linear. Its slope $s$ determines $g=4\pi^2/s$. Dividing its intercept by its slope gives $I_{\rm cm}/M$. Avoid a pivot extremely near the center, where the restoring torque is tiny and friction can dominate.
## Estimate uncertainty and challenge the model
For a small timing uncertainty $\delta T$, the derivative of $T^2$ gives $\delta(T^2)\approx2T\delta T$. A 1 percent timing uncertainty becomes about 2 percent on a squared-period graph. Include plausible error bars and examine residuals against mass, distance and amplitude. A rise in measured period at larger swing angles can signal loss of the small-angle approximation.
@ Calibrate a torsion wire with added masses
A turntable on a torsion wire oscillates with period 2.00 s when empty. Two point masses of 0.20 kg each are attached at opposite positions 0.15 m from the axis. The period rises to 2.50 s. Estimate the bare turntable inertia and wire stiffness. How would you test the model with more data?
The added inertia is known. Write a squared-period equation for each trial. Subtract to remove the unknown bare inertia, leaving the wire’s torque per radian.
**Find the known change.** Each added mass contributes $mr^2$ to the inertia. The pair contributes $\Delta I=2(0.20)(0.15)^2=0.0090$ kg·m². With torque $-\kappa\theta$, the angular equation gives $T^2=4\pi^2I/\kappa$.
**Compare the two trials.** The bare inertia cancels in the difference of squared periods.
= T_2^2-T_1^2=\frac{4\pi^2}{\kappa}\Delta I
= \kappa=\frac{4\pi^2(0.0090)}{2.50^2-2.00^2}\approx0.158\ \mathrm{N\,m/rad}
Then $I_0=\kappa T_1^2/(4\pi^2)=0.0160$ kg·m². Check by taking the ratio $(I_0+\Delta I)/I_0=1.5625$, equal to $(2.50/2.00)^2$.
**Test beyond two points.** Keep the same masses and vary their common radius. A plot of $T^2$ against $r^2$ should have slope $8\pi^2m/\kappa$ and intercept $T_1^2$. Time many small cycles per run, repeat each radius, and look for systematic curvature or a shift with amplitude.
? A spring experiment gives $s=4.0$ s²/kg and $b=0.20$ s² for the graph of $T^2$ against added mass. Find $k$ and the inferred fixed moving mass. | The slope gives $k=4\pi^2/4.0\approx9.87$ N/m. The intercept corresponds to $m_0=0.20/4.0=0.050$ kg. Weighing the carrier independently helps distinguish an omitted carrier from additional effects such as the spring’s moving mass.
`);
