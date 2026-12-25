
addLessons('physics-1', 1, String.raw`
# Scalars, vectors and measurements
Imagine giving a friend directions to a lost backpack. “Walk 40 meters” tells them how far. “Walk 40 meters east” also tells them where to end up. Physics uses both kinds of information, and confusing them can change a prediction.
^ Sine and cosine from a right triangle
Take two right triangles with the same acute angle $\theta$. They have matching angles, so enlarging one to the size of the other multiplies **all** its sides by the same factor. Dividing two sides cancels that factor. This makes their ratio depend only on the angle.
= \cos\theta=\frac{\text{adjacent leg}}{\text{hypotenuse}},\qquad \sin\theta=\frac{\text{opposite leg}}{\text{hypotenuse}}
In a triangle with legs 3 and 4 and hypotenuse 5, choose the angle next to the 4. Its cosine is $4/5$ and its sine is $3/5$. Enlarge the hypotenuse to 20 and the legs become 16 and 12. When using this triangle on a map, put in west or south signs after finding the lengths.
## Give a number physical meaning
A **scalar** is specified by a value and a unit. Time, mass, distance and speed are examples. A **vector** has a magnitude and a direction. Displacement, velocity, acceleration and force are vectors. A vector’s magnitude is always nonnegative. A component, the signed part along one axis, can be negative.
Use meters (m), kilograms (kg) and seconds (s) as base units in mechanics. To convert, multiply by fractions equal to one. To convert 72 kilometers per hour, replace a kilometer by 1000 meters and an hour by 3600 seconds. The old units cancel.
= 72\,\frac{\mathrm{km}}{\mathrm{h}}\frac{1000\,\mathrm m}{1\,\mathrm{km}}\frac{1\,\mathrm h}{3600\,\mathrm s}=20\,\mathrm{m/s}
Units are a check on reasoning. Adding meters to seconds makes no physical sense. Multiplying meters per second by seconds gives a distance. Correct units alone cannot tell you if a factor of two is missing.
## Read a scale and report a measurement
Prefixes encode powers of ten. A kilometer is $10^3$ m, a centimeter $10^{-2}$ m, a millimeter $10^{-3}$ m and a micrometer $10^{-6}$ m. The exponent applies to the entire conversion factor. A square centimeter is a square one centimeter on each side, so
= 1\ \mathrm{cm^2}=(10^{-2}\ \mathrm m)^2=10^{-4}\ \mathrm{m^2}.
Suppose repeated length measurements give 12.3, 12.5 and 12.4 cm. Their mean is 12.4 cm. The half-range of 0.1 cm describes the spread of this small set. Report what that uncertainty represents. The fraction $0.1/12.4\approx0.008$ puts it at about 0.8% of the length.
Averaging can reduce the influence of random variation. A ruler missing its first centimeter can shift **every** reading together. Measuring the coordinates of both ends and subtracting removes a constant offset. Keep extra digits during calculations, then round your final result to the precision the observations support.
## Build a vector from perpendicular pieces
Draw the vector as an arrow from tail to tip. Choose right as $+x$ and up as $+y$. Drop a perpendicular from the tip to the horizontal axis. The result is a right triangle with hypotenuse $A$ and signed legs $A_x$ and $A_y$. If $\theta$ is measured from $+x$, the definitions of cosine and sine give
= A_x=A\cos\theta,\qquad A_y=A\sin\theta.
For an angle measured from vertical, sketch the triangle again. Cosine always goes with the adjacent leg. Choose signs by looking at the arrow. A displacement 10 m at $30^\circ$ north of west has $x=-10\cos30^\circ$ and $y=+10\sin30^\circ$ in meters.
~ components
## Add a journey
Walk 3 m east and then 4 m north. Slide the second arrow so its tail is on the first arrow’s tip. The resultant runs from your original location to your final location. Its components are the sums along each axis. The Pythagorean theorem gives its magnitude.
= R=\sqrt{3^2+4^2}=5\ \mathrm m,\qquad \theta=\tan^{-1}(4/3)\approx53^\circ
Here $\tan\theta$ means opposite divided by adjacent, so $\tan^{-1}$ asks for the angle with that ratio. Put the calculator in degree mode for an answer in degrees. The journey ends $53^\circ$ north of east. A vector with components $(-3,-4)$ has the same ratio $4/3$, yet it points southwest. Draw the arrow before naming the direction.
If a calculator returns a negative angle, use the component signs to locate the correct quadrant. For subtraction, reverse the arrow being subtracted and then add. Two equally long opposite arrows add to zero.
> The distance walked was 7 m. The displacement magnitude was 5 m. You could make the distance larger by taking a detour while keeping exactly the same displacement.
@ Find the missing leg of a trip
A surveyor walks 120 m east, then 80 m at $60^\circ$ north of west. What single displacement takes the surveyor back to the start?
Draw the route from above. The arrow you need starts at the last point and closes the triangle. Its components must cancel the first two legs together.
**Locate the endpoint.** Choose east as positive $x$ and north as positive $y$. The first walk changes only $x$. The second angle starts at west, so the adjacent leg points left. Its length is positive, but its component on our axis is negative.
= x=120-80\cos60^\circ=80\ \mathrm m
= y=80\sin60^\circ=40\sqrt3\ \mathrm m
**Close the route.** The return arrow has components $-80$ m and $-40\sqrt3$ m. Both are negative, putting the direction southwest. A right triangle gives the length and the acute angle measured from west.
= d=\sqrt{80^2+(40\sqrt3)^2}=40\sqrt7\ \mathrm m
= \tan\theta=\frac{40\sqrt3}{80}
The displacement is about **106 m at 41° south of west**. Check by projecting that arrow onto the axes. It removes about 80 m of eastward displacement and 69 m of northward displacement. The round trip has zero displacement even though the total distance is about 306 m.
? A drone flies 8 m east, 6 m south, then 8 m west. What are its distance and displacement? | The three lengths add to 22 m. The horizontal components cancel, leaving $(0,-6)$ m. Its displacement is 6 m south. No choice of axes changes the physical endpoint.

# Position, velocity and acceleration
A runner leaves the 10 m mark, reaches the 70 m mark, and returns to the 30 m mark in 20 s. To describe how fast the runner moved, first decide which aspect of the trip matters.
^ Subtracting a negative starting value
The symbol $\Delta$ means a change. Ask what you would have to **add** to the starting value to reach the final one. Starting at $-5$ m and ending at $+2$ m requires a change of $+7$ m. To see why, solve this short equation.
= -5+\Delta x=2,\qquad \Delta x=2-(-5)=7
For the return trip the subtraction reverses and gives $-7$ m. In either direction the clock moves forward. If a trip takes 2 s, dividing by 2 gives $+3.5$ or $-3.5$ m/s. The same subtraction works when a velocity changes from one negative value to another.
## Choose an origin and an interval
Position $x$ is a signed coordinate relative to a chosen origin. The symbol $\Delta$ means final minus initial. Moving the origin shifts both position readings equally and drops out of their difference. With right positive, the runner’s displacement is $30-10=+20$ m. The distance traveled is $60+40=100$ m.
= \bar v_x=\frac{\Delta x}{\Delta t}=\frac{20}{20}=+1\ \mathrm{m/s}
= \text{average speed}=\frac{\text{distance}}{\Delta t}=\frac{100}{20}=5\ \mathrm{m/s}
Average velocity tells you what steady motion would reproduce the endpoints in the same time. Average speed counts all the ground covered. Averaging the outward and return speeds directly works only if the two legs last equally long.
~ journey
The model gives each leg 10 seconds and idealizes the reversal as abrupt. Advance the clock from 10 to 11 seconds. The runner adds 4 m to the path while subtracting 4 m from the displacement. A real runner takes time to turn and passes through zero velocity. The endpoint calculation works for either history.
## Zoom in on one instant
A speedometer reports a value for now. Approximate instantaneous velocity by measuring positions just before and after the time you care about. As those readings get closer together, the slope of the joining line approaches the slope of the tangent. The magnitude of this velocity is instantaneous speed.
In an experiment the smallest time interval may be noisy. A 1 mm error matters little over a meter but matters greatly over 2 mm. Fit a smooth curve to nearby position readings before drawing the tangent, and use two well-separated points on that tangent to measure its slope.
## What changes velocity?
**Acceleration** measures the rate of change of velocity. A car going from $-12$ to $-4$ m/s in 2 s has
= \bar a_x=\frac{v_{xf}-v_{xi}}{\Delta t}=\frac{-4-(-12)}{2}=+4\ \mathrm{m/s^2}.
Its speed fell from 12 to 4 m/s. The positive acceleration points against its negative velocity. In one dimension velocity and acceleration with the same sign increase speed, and opposite signs decrease speed. At a reversal, examine the motion just before and after the zero velocity.
Read $\mathrm{m/s^2}$ aloud as “meters per second, per second.” For the car above, a constant rate of $+4$ m/s each second would produce the sequence $-12,-8,-4$ m/s. Two seconds of the same acceleration after that would give $0$ and then $+4$ m/s. One unchanged acceleration can slow the car, reverse it and then speed it up.
A turning bicycle can accelerate while its speed stays steady. Draw the two velocity arrows tail to tail. The arrow from the old tip to the new tip is $\Delta\vec v$. Changing direction makes that arrow nonzero.
> A zero average acceleration means the endpoint velocities match. A car can speed up, travel a long way and slow back to its original velocity during that interval.
@ Average speed on equal stretches of road
A cyclist covers the first 600 m of a straight road at 6 m/s and the next 600 m at 12 m/s, traveling east throughout. A friend claims the average speed is 9 m/s. How can you check?
Imagine timing the cyclist as they pass the 600 m mark. Does half the distance take half the total time?
**Recover the times.** For a steady speed each second covers the same distance, so a leg of length $d$ at speed $v$ takes $d/v$. The two readings give 100 s and 50 s. The cyclist spends twice as long at the lower speed.
**Build one equivalent trip.** A steady cyclist would have to travel 1,200 m in 150 s. Keep the common leg length as a symbol to see why it cancels.
= \bar s=\frac{2d}{d/v_1+d/v_2}
= \bar s=\frac{2v_1v_2}{v_1+v_2}=8\ \mathrm{m/s}
At 9 m/s the rider would cover 1,350 m in 150 s, which overshoots. The average velocity here is 8 m/s east. If the second leg had returned to the starting point, the clock and distance would give the same average speed, but zero displacement would give zero average velocity.
? A ball travels straight up, stops briefly and falls. At the highest point, which of its velocity and acceleration is zero? | Velocity is zero at the reversal. With negligible air resistance gravity continues to change velocity by about 9.8 m/s downward every second. If acceleration stayed zero as well, a resting ball would remain there.

# Reading and constructing motion graphs
A graph is a record of how two measured quantities are related. The shape of a position–time curve tells you how the coordinate changes. It usually has no resemblance to the path seen from above.
^ Slope, intercept and the meaning of units
A straight line with slope $m$ gains $m$ units vertically for every unit moved to the right. Starting at the vertical intercept $b$ and moving $t$ units gives $x=b+mt$. Use two points on the same line to remove the unknown intercept.
= x_2-x_1=m(t_2-t_1)
Divide by the horizontal change. If the vertical axis is in centimeters and the horizontal one is in seconds, the slope has units cm/s, even if the graph squares look perfectly square. Take points far apart on a fitted line so a small error in reading a coordinate matters less.
## Follow slopes from position to acceleration
On an $x$ versus $t$ graph the slope of a chord is $\Delta x/\Delta t$, the average velocity over the interval. A tangent gives the instantaneous velocity. A horizontal tangent indicates rest at that instant. A negative slope means motion in the negative direction. A larger absolute slope means greater speed.
If successive tangent slopes increase, the velocity is increasing and the curve bends upward. If they decrease, it bends downward. For example, a declining curve that flattens has negative velocity and positive acceleration. Repeat the slope argument on a velocity graph to obtain acceleration.
## Read the scales before the shape
Imagine a straight position graph passing through $(2\ \mathrm s,7\ \mathrm m)$ and $(6\ \mathrm s,1\ \mathrm m)$. The vertical change is $-6$ m over a horizontal change of $+4$ s, giving $-1.5$ m/s. Dividing a single position reading by its time would incorrectly assume the line goes through the origin.
The line would cross the position axis at 10 m when $t=0$. It describes motion toward the origin, then past it with unchanged velocity. Stretching the time axis on the page can make the line look flatter. The measured rise divided by the measured run still gives the same physical rate.
## Work backward using areas
At constant velocity, displacement is $v\Delta t$, the area of a rectangle on a velocity–time plot. For a changing velocity, divide the plot into narrow strips, each with nearly constant velocity. Add their signed areas. Making the strips narrower makes this estimate approach the actual displacement. The same argument on an acceleration graph yields the change in velocity.
= \Delta x=\text{signed area under }v_x(t)
= \Delta v_x=\text{signed area under }a_x(t)
~ motion
A region below the horizontal axis contributes negative area. To find distance in one dimension, split at each zero crossing and add the absolute values of the areas. To find a final position, add signed area to the initial position. Two objects can have identical velocity histories and remain 20 m apart if they started 20 m apart.
## Construct the next graph
A cart’s velocity rises uniformly from 0 to 6 m/s in 3 s, remains there for 2 s, then drops uniformly to $-2$ m/s in 4 s. The acceleration segments have heights $2$, $0$ and $-2$ in $\mathrm{m/s^2}$. Its position rises with increasing slope, continues along a straight line, then bends downward and reaches a maximum when velocity crosses zero.
The first two areas are $9+12=21$ m. The last segment passes through zero 3 s after braking starts, making a positive triangle of 9 m and a negative triangle of 1 m. Total displacement is $21+9-1=29$ m and total distance is $21+9+1=31$ m.
> At a crossing of two position graphs the objects share a position. At a crossing of two velocity graphs they share a velocity. To decide whether they meet, also check the initial positions and accumulated displacement.
@ When do two runners meet?
At the starting signal, runner A is 8 m ahead of B and moves at a steady 2 m/s. B’s velocity rises uniformly from zero to 6 m/s in 4 s, then stays at 6 m/s. When does B catch A?
Sketch both velocity lines on the same axes. The difference between their signed areas tells you how much of the initial gap B has closed.
**Read the first four seconds.** A’s area is a rectangle, $2(4)=8$ m. B’s is a triangle, $\tfrac12(4)(6)=12$ m. The difference is 4 m, only half the initial gap. Taking B’s starting line as $x=0$ gives
= x_A(4)=8+8=16\ \mathrm m
= x_B(4)=0+12=12\ \mathrm m
**Track the remaining gap.** After 4 s the graph for B sits 4 m/s above A’s. Every second adds a rectangle of relative area 4 m. A further 4 m of displacement difference takes one second.
= t_{\rm meet}=4\ \mathrm s+\frac{4\ \mathrm m}{4\ \mathrm{m/s}}=5\ \mathrm s
Both are now at 18 m. The velocity lines crossed much earlier, at $t=4/3$ s. At that instant B stopped falling farther behind and began catching up. The gap was then at its largest.
? A cart starts at $v=-3$ m/s and experiences $a=+2$ m/s² for 3 s. What are the displacement and distance traveled? | The acceleration area adds 6 m/s, giving $v_f=+3$ m/s. The velocity line crosses zero halfway through. Equal triangles of opposite sign give zero displacement. The distance is $2(\tfrac12)(1.5)(3)=4.5$ m.

# Deriving constant-acceleration motion
Suppose a toy car starts with velocity $v_0$ and gains the same velocity increment every second. A straight line on the velocity graph lets us derive every relation needed for this motion from two geometric facts.
^ Choosing a root of a quadratic
Suppose a height in meters is $y=6+4t-2t^2$ for time in seconds. To find when it reaches zero, divide every term by $-2$ and look for two numbers that multiply to $-3$ and add to $-2$.
= 0=t^2-2t-3=(t-3)(t+1)
A product is zero when at least one factor is zero. The possible times are 3 and $-1$ s. If observations start at $t=0$, only 3 s is in the interval. When factoring is awkward, use the general result for $at^2+bt+c=0$ with $a\ne0$.
= t=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
A negative quantity under the root means this model never reaches the specified height at a real time.
## First use the slope
Set the clock to zero at the start of the interval. A constant slope $a$ gives $(v-v_0)/t=a$. Multiply through by the elapsed time to recover the final velocity.
= v=v_0+at
## Then use the area
The area below the velocity line consists of a rectangle of width $t$ and height $v_0$ plus a signed triangle of width $t$ and height $at$. The triangle contributes half of what the same height would contribute as a rectangle.
= x-x_0=v_0t+\tfrac12at^2
Equivalently the trapezoid has average height $(v_0+v)/2$. Thus $\Delta x=\tfrac12(v_0+v)t$. These statements still work for negative velocities when the areas keep their signs.
~ accelerationArea
## Eliminate the clock
If no time is given, multiply the average-velocity expression by $2a$. Replace $at$ using the velocity change from the first relation. The product is a difference of squares.
= 2a\Delta x=(v+v_0)(at)=(v+v_0)(v-v_0)
= v^2=v_0^2+2a\Delta x
This last result loses the sign of $v$. A car moving back past its starting point can have the same speed as at launch while traveling in the opposite direction. Use the story or a graph to choose the appropriate root.
## Apply the model to stopping
A bicycle travels at 12 m/s. A rider takes 0.50 s to react, then brakes at $-3.0$ m/s² until stopped. During reaction the bicycle travels $12(0.50)=6.0$ m. Start a new interval for braking because acceleration has changed.
= 0=12^2+2(-3.0)\Delta x_{\rm brake}
This gives 24 m under braking, or 30 m including reaction. Breaking the trip into intervals lets each use its own constant acceleration. If the brakes weakened continuously, use measured graph areas instead.
## Keep one sign convention through free fall
After an object leaves a hand, gravity alone gives an approximately constant acceleration near Earth if air resistance is small. Take up as positive and use $g=9.8\ \mathrm{m/s^2}$ for the **magnitude**. Substitute $a_y=-g$ throughout, even while the object is moving upward.
For a ball released from rest a height $H$ above the floor, the displacement when it hits is $-H$. Starting with $-H=-gt^2/2$ gives a positive time $t=\sqrt{2H/g}$. Then $v_y=-gt=-\sqrt{2gH}$. Choosing down as positive would reverse both signed quantities and predict the same time and impact speed. Four times the drop height doubles each.
## Test the assumption
Release a cart from rest on a shallow ramp and record $x$ at several times. Plot $x$ against $t^2$. For constant acceleration the slope should equal $a/2$ and the intercept should be $x_0$. A curved trend may indicate a changing force or a nonzero launch velocity. Repeat releases and inspect the pattern of departures from the fitted line.
@ A height reached twice
A ball leaves a hand moving straight up at 15 m/s. When does it pass a window 10 m above the hand? Find its velocity at each passage. Use $g=10\ \mathrm{m/s^2}$ and neglect air resistance.
Choose the release point as zero. On a velocity graph, the area from launch to either passage must be 10 m.
**Turn the area into a time equation.** Take up as positive. Velocity starts at 15 m/s and loses 10 m/s each second. The signed area under that line equals a 15-by-$t$ rectangle minus a triangle of width $t$ and height $10t$. Using seconds and meters gives
= 10=15t-5t^2
Divide by 5 and move every term to the left. Two numbers with sum 3 and product 2 are 1 and 2, so the quadratic factors.
= t^2-3t+2=(t-1)(t-2)=0
**Interpret both roots.** At 1 s the velocity is $15-10(1)=+5$ m/s. At 2 s it is $15-10(2)=-5$ m/s. Both times are physically possible. The ball passes on the way up and again on the way down.
As a check, velocity reaches zero at 1.5 s. The triangular area to that point is 11.25 m. The window lies below the peak, and the two times are equally spaced around it.
? Why does doubling a car’s speed quadruple its braking distance but only double its reaction distance? | For fixed braking magnitude $b$, stopping gives $d=v_0^2/(2b)$. Doubling speed doubles both the stopping time and the mean speed during braking. During a fixed reaction time $t_r$, $d_r=v_0t_r$ contains only one speed factor.

# Reference frames and relative motion
A passenger can be seated and moving at 25 m/s at the same time. The seat and the ground are different reference frames. To avoid ambiguous velocities, write down who is observing whom.
^ What a double subscript means
Read $x_{A/B}$ as the position of A measured from B. On a number line it is the directed distance you travel from B to A, so $x_{A/B}=x_A-x_B$. Use a common origin to number three points. If A is at 9 m, B at 11 m and C at 3 m, A is 2 m left of B and 6 m right of C.
= (x_A-x_B)+(x_B-x_C)=x_A-x_C
The two appearances of B cancel. Numerically this is $-2+8=6$. Writing matching labels next to each other helps you catch a reversed direction.
## Build the relation from positions
Let P be the passenger, T the train and G the ground. Draw a position arrow from the ground origin to the train origin, then another to the passenger. The sum is the passenger’s position relative to the ground. Take changes over the same time interval and divide by its duration.
= \vec r_{P/G}=\vec r_{P/T}+\vec r_{T/G}
= \vec v_{P/G}=\vec v_{P/T}+\vec v_{T/G}
These relations use common time and parallel, nonrotating axes at ordinary speeds. Reversing the order of one pair reverses its sign. A passenger walking west at 2 m/s on a train heading east at 25 m/s moves east at $25-2=23$ m/s relative to the ground.
## Closing speed and meeting time
Two cars 150 m apart move east at 22 m/s and 17 m/s with the faster one behind. From the front car, the rear car advances at $22-17=5$ m/s. The gap closes in $150/5=30$ s. The same result follows by setting their ground positions equal, $22t=150+17t$.
If a frame moves at constant velocity, adding that same velocity to every reading leaves $\Delta\vec v$ unchanged. Observers in these frames agree on acceleration. In a speeding train this cancellation fails because the frame velocity itself changes.
## Cross a current
A boat points straight north and moves through water at 4 m/s. The river flows east at 3 m/s. Relative to shore the velocity is $(3,4)$ m/s, of magnitude 5 m/s. For a river 80 m wide in the north direction, crossing takes $80/4=20$ s and drift is $3(20)=60$ m.
To land directly opposite, aim partly west. Use 3 m/s of the available through-water speed for the westward component. The remaining northward component is $\sqrt{4^2-3^2}=\sqrt7$ m/s, giving a crossing time of about 30 s. A boat slower than the current cannot completely cancel the drift.
There are two different ways to optimize the crossing. For the shortest **time**, devote all the boat’s speed to the component across the river and accept some drift. For zero drift, an upstream component is compulsory. If the current and boat have equal speeds, pointing directly upstream only holds the boat in place. No speed remains for crossing.
In the model below, the current is 2 m/s and the river is 60 m wide. At a heading $\alpha$ west of north, the velocity relative to shore has components $2-4\sin\alpha$ east and $4\cos\alpha$ north, in m/s. This makes it possible to predict the heading for zero drift before moving the slider.
~ crossing
@ Rain through a train window
A passenger on an eastbound train moving at 12 m/s sees rain fall toward the west at $30^\circ$ from vertical. If the drops fall straight down relative to the ground at constant speed, how fast do they fall?
In one second a drop falls some distance while the train moves 12 m east. What horizontal displacement does the drop appear to have inside the train?
**Compare the same drop in two frames.** Choose east and up as positive. Call the unknown downward speed $u$. Relative to the ground the drop has components $(0,-u)$, and the train has $(12,0)$ in m/s. Subtract the observer’s velocity.
= \vec v_{\rm rain/train}={(0,-u)-(12,0)}=(-12,-u)
**Use the angle the passenger measured.** Draw the relative velocity arrow down and left. With the angle measured from vertical, the horizontal leg is opposite the angle and the vertical leg is adjacent. Use lengths for this triangle.
= \tan30^\circ=\frac{12}{u}
= u=\frac{12}{\tan30^\circ}\approx20.8\ \mathrm{m/s}
The passenger sees a speed of $\sqrt{12^2+20.8^2}\approx24$ m/s. A person standing on the platform sees only the 20.8 m/s downward motion. A faster train would tilt the apparent path farther from vertical even if the rain stayed the same.
? A moving walkway travels right at 1.5 m/s. You walk left at 1.0 m/s relative to it. How will a stationary friend describe your motion? | Add signed velocities in a single frame. With right positive, $v_{\rm you/floor}=-1.0+1.5=+0.5$ m/s. Your feet move you toward the left end relative to the belt while your position relative to the building moves right.

# Projectiles in two dimensions
Roll a marble off a desk while dropping another from the same height. If both start with zero vertical velocity, they land together. Their horizontal motion differs, but gravity changes each vertical velocity in the same way.
^ Solving two equations with one clock
When both coordinates contain the same time, you can remove it by solving the simpler equation first. Suppose $x=4t$ and $y=2+6t-5t^2$ in meters and seconds. The horizontal motion gives $t=x/4$. Use this expression in **every** time term of the other equation.
= y=2+6\frac{x}{4}-5\left(\frac{x}{4}\right)^2
The squared time contributes $x^2/16$. At $x=4$ m, the formula gives $y=3$ m. Direct substitution of $t=1$ s also gives 3 m. This trick requires a nonzero horizontal speed. A straight upward launch cannot use horizontal position to tell time.
## Use one clock for two axes
After launch, neglect air resistance and take gravity as uniform near Earth. With up positive, $a_x=0$ and $a_y=-g$ where $g\approx9.8\ \mathrm{m/s^2}$ is a positive magnitude. For launch speed $v_0$ at angle $\theta$ above horizontal, use $v_{0x}=v_0\cos\theta$ and $v_{0y}=v_0\sin\theta$.
= x=x_0+v_{0x}t,\qquad v_x=v_{0x}
= y=y_0+v_{0y}t-\tfrac12gt^2,\qquad v_y=v_{0y}-gt
Eliminating time using $t=(x-x_0)/v_{0x}$ gives a negative squared term in $x$ whenever the horizontal component is nonzero. This is why the path is parabolic. The velocity points along the tangent, and the acceleration points downward throughout.
Write the substitution explicitly, with $\Delta x=x-x_0$ and $\Delta y=y-y_0$.
= \Delta y=\frac{v_{0y}}{v_{0x}}\Delta x-\frac{g}{2v_{0x}^2}(\Delta x)^2
The first term is the height change a straight flight at launch velocity would give. Gravity accounts for the second term. Doubling horizontal distance at fixed launch velocity doubles the time in the air and **quadruples the drop below that straight line**. For a purely vertical launch $v_{0x}=0$, use the time equations directly.
~ projectile
## Find height and flight time
At the top of an upward launch, $v_y=0$. Solving gives $t_{\rm top}=v_{0y}/g$. Insert that time into the vertical position or use the time-free equation to obtain the rise $v_{0y}^2/(2g)$. The remaining speed is $|v_{0x}|$.
For a landing at launch height, set $\Delta y=0$ and factor $t(v_{0y}-gt/2)=0$. The zero root is launch. The other is the flight time. Multiply by $v_{0x}$ and use $2\sin\theta\cos\theta=\sin2\theta$.
= T=\frac{2v_{0y}}{g},\qquad R=\frac{v_0^2\sin2\theta}{g}
At fixed speed the range peaks at $45^\circ$ under these assumptions. If the landing height differs, solve the original vertical equation for the positive arrival time. The flight is then asymmetric.
Complementary angles such as $30^\circ$ and $60^\circ$ exchange the horizontal and vertical launch components. At equal heights the range is proportional to their product, so both shots land at the same distance. The steeper shot spends more time in the air and reaches a greater height. Its speed at the top is smaller because its horizontal component is smaller.
## Predict a landing and test it
A marble leaves a 1.25 m high shelf horizontally at 3.0 m/s. Its drop gives $-1.25=-gt^2/2$, so $t\approx0.505$ s. The range is $3.0t\approx1.52$ m. At impact $v_y=-gt\approx-4.95$ m/s, giving speed $\sqrt{3.0^2+4.95^2}\approx5.8$ m/s.
Measure the launch speed over a short horizontal stretch before the edge. Mark the floor directly beneath the launch point, then compare the mean of several landing distances with the prediction. A consistent shortfall could indicate drag or a downward launch angle. Random spread in launch speed should produce spread in range.
@ Clear a ledge and find the landing point
A ball leaves a platform 15 m above level ground with velocity components 8 m/s forward and 10 m/s upward. Does it clear a thin fence 16 m away and 14 m high? Where does it land? Use $g=10\ \mathrm{m/s^2}$ and neglect air resistance.
The fence fixes a horizontal position and the ground fixes a vertical position. Use whichever coordinate is known to find the time of each event.
**Set a common clock.** Choose the ground below the launch point as the origin. In seconds and meters the unchanging horizontal speed gives $x=8t$. The initial height, upward motion and downward acceleration combine to give
= y=15+10t-5t^2
The ball reaches the fence at $t=16/8=2$ s. At that instant $y=15+20-20=15$ m. It clears the fence by **1 m** on its way down, since $v_y=10-10(2)=-10$ m/s.
**Find the landing.** Ground contact requires $y=0$. Divide by $-5$ and factor.
= t^2-2t-3=(t-3)(t+1)=0
The root $-1$ s would belong to a backward extension of the path before release. The flight lasts 3 s, giving $x=8(3)=24$ m. The ball passes launch height again at 2 s and needs an extra second to descend to the ground.
? A ball is launched at 20 m/s, $30^\circ$ above horizontal, and lands at its launch height. Use $g=10$ m/s². Find the time, peak rise and range. | The initial components are $10\sqrt3$ and $10$ m/s. Gravity removes the vertical part in 1 s, so the flight lasts 2 s. The rise is $10^2/(2\cdot10)=5$ m. The horizontal distance is $20\sqrt3\approx34.6$ m.
`);

addLessons('physics-1', 2, String.raw`
# Systems and the center of mass
Throw a wrench through the air. Its ends trace complicated loops, yet one point follows the same simple parabola as a tossed ball. That point is the center of mass, a weighted average of all the mass locations.
^ A weighted average you can picture
Imagine three equal coins at 2 m and one identical coin at 10 m on a ruler. To give every coin the same influence, list the first position three times. The ordinary average becomes
= \frac{2+2+2+10}{4}=\frac{3(2)+1(10)}{3+1}=4
Replacing the stack of three coins with one object of triple the mass leaves this calculation unchanged. The result lies one quarter of the way from 2 to 10. With positive weights, a weighted average must lie between the smallest and largest coordinates. A result outside that interval signals an arithmetic or sign error.
## Draw the boundary first
A **system** is the object or collection you decide to track. Everything else is its surroundings. For two carts connected by a spring, a system containing just one cart feels the spring as an external pull. If the system contains both carts and the spring, the pushes between them are internal. Changing the boundary changes the force list, even though the physical event stays the same.
To locate the balance point of two masses along a line, imagine sliding a support under a light board. The heavier mass must sit closer to the support. Equal mass–distance products on opposite sides give $m_1(x_c-x_1)=m_2(x_2-x_c)$. Collect terms containing $x_c$.
= x_{\rm cm}=\frac{m_1x_1+m_2x_2}{m_1+m_2}
For many particles add $m_ix_i$ for each and divide by total mass $M$. Repeat separately for $y$. A uniform ring has its center of mass at its geometric center, even though there is no material at that point. Symmetry pairs equal contributions on opposite sides.
~ balance
## Track the motion
Take the change in the weighted position over time for constant masses. The same weights apply to velocity and acceleration.
For instance, in one dimension the change in the numerator for two masses is $m_1\Delta x_1+m_2\Delta x_2$. Divide each term by the same elapsed time to get $m_1\bar v_1+m_2\bar v_2$. The denominator stays $M=m_1+m_2$. Making that interval very short turns average velocities into instantaneous velocities. The capital Greek letter $\sum$ below simply tells us to add one term for each particle.
= \vec v_{\rm cm}=\frac{\sum_i m_i\vec v_i}{M}
Each internal force has an equal opposite partner. When the individual force equations are added, only external forces survive. The result is $\sum\vec F_{\rm ext}=M\vec a_{\rm cm}$. This is why a wrench spinning in free fall still has a center accelerating straight down.
## Replace a composite shape by pieces
A uniform L-shaped plate consists of three identical squares of side 2 cm. Measure from the lower left, with the top right square missing. The three centers are at $(1,1)$, $(3,1)$ and $(1,3)$ in centimeters. Each square has the same mass, so both average coordinates are $(1+3+1)/3=5/3$ cm. If the thickness of one square doubled, its contribution to **both** averages would double, and the denominator would include four original square masses.
## Two people on a raft
A 60 kg person walks 2 m toward the right end of a 90 kg raft. Neglect the horizontal impulse from water. The center of mass starts at rest and cannot shift horizontally. If the raft moves $d$ left relative to shore, the person moves $2-d$ right relative to shore. Set $60(2-d)-90d=0$. The raft moves 0.80 m left.
@ Balance a tray in two dimensions
A lightweight rectangular tray measures 60 cm east to west and 40 cm north to south. A 1 kg jar sits at its southwest corner, a 2 kg jar at its southeast corner and a 3 kg jar at its northwest corner. Where should you support the tray at one point to balance it? Treat each jar as a point mass and ignore the tray’s mass.
Start at the southwest corner. Which masses have a nonzero eastward coordinate? Which have a nonzero northward coordinate?
**Separate the two coordinates.** A single upward force can balance the weight if it acts directly under the center of mass. Write each location as $(x,y)$ in centimeters. The three positions are $(0,0)$, $(60,0)$ and $(0,40)$.
**Weight each location by mass.** The eastward coordinate is zero for both jars on the west edge. They still count in the total mass. Similarly only one jar contributes to the northward numerator.
= x_{\rm cm}=\frac{1(0)+2(60)+3(0)}{1+2+3}=20\ \mathrm{cm}
= y_{\rm cm}=\frac{1(0)+2(0)+3(40)}{1+2+3}=20\ \mathrm{cm}
Support the tray **20 cm east and 20 cm north** of the southwest corner. As a check, the north and south edges each carry 3 kg, so the northward coordinate should be exactly halfway. The west edge carries twice as much mass as the east edge, so the balance point should be twice as close to the west edge.
? A 2 kg object is at $x=0$ and a 6 kg object at $x=4$ m. Where is their center of mass? | The weighted sum is $2(0)+6(4)=24$ kg·m. Divide by 8 kg to get 3 m. It is three times closer to the larger mass, as expected from the balance condition.

# Interactions and free-body diagrams
Put a textbook on a table. It stays still even though Earth pulls on it. The table deforms slightly and pushes back. A free-body diagram keeps track of which objects cause each force.
^ Rotating the coordinate axes
Draw a ramp rising at $\theta$ above horizontal. Its perpendicular direction is tilted through the same angle from vertical. You can check this by rotating a horizontal and a vertical line together. A right angle stays a right angle.
The downward weight arrow therefore makes an angle $\theta$ with the direction **into** the ramp. The projection along that direction uses cosine. The other leg of the triangle uses sine.
= W_{\rm into}=W\cos\theta,\qquad W_{\rm downhill}=W\sin\theta
Test the geometry on a horizontal surface. At $\theta=0$, all of the weight points into the surface and none of it points along the surface.
## Make an inventory of interactions
Represent the chosen body by a dot or simple outline. For every external agent that interacts with it, draw one force arrow starting on the body. Name both the agent and the receiver when the direction is uncertain. A force has units of newtons, with $1\,\mathrm N=1\,\mathrm{kg\,m/s^2}$.
**Weight** points toward the attracting body. Near Earth it is $mg$ downward. A **normal force** is the perpendicular push from a surface. **Friction** runs along a surface, resisting sliding or the tendency to slide relative to that surface. **Tension** pulls along a taut string away from the body. A compressed spring can push and a stretched spring can pull.
A light rope over an ideal massless, frictionless pulley has one common tension. A pulley with substantial rotational inertia can have different tensions on its two sides. A slack rope cannot supply a push.
## Choose axes that simplify the diagram
For a block on a ramp at angle $\theta$, align one axis down the slope and one perpendicular to it. The vertical weight makes angle $\theta$ with the inward normal direction. Projection gives downhill $mg\sin\theta$ and inward $mg\cos\theta$. Check at $\theta=0$ when all weight is perpendicular to the table.
If the block stays on a straight incline with no other perpendicular forces, normal balance gives $N=mg\cos\theta$. Changing the setup changes this result. Pulling outward on the block reduces $N$, while pressing inward increases it.
> Once you replace a force by components in your calculation, leave the original force out of the component sum. Drawing a velocity arrow next to the sketch can help you think, but velocity has no place in the force sum.
## Check that contact is possible
A 2 kg box sits on a horizontal table. Someone tugs vertically upward with 5 N. The box stays on the table, so the two upward forces must add to its 19.6 N weight. The normal force is now $19.6-5=14.6$ N. A pull of 19.6 N would just remove the table’s load.
If the pull grows to 24 N, imposing vertical balance would predict a downward normal force. An ordinary tabletop cannot pull the box down. End the contact model at lift-off, set $N=0$ and keep the two remaining forces. Their resultant points up with magnitude 4.4 N.
~ incline
@ A crate pressed against a wall
A hand pushes a 40 N crate horizontally to the right against a vertical wall with 75 N of force. The crate stays still. Draw the forces on the crate and find both components of the wall’s force. What is the size of the total contact force from the wall?
Imagine a perfectly smooth wall. Which way would the crate begin to slip? Friction on the crate opposes that tendency.
**List the agents.** Earth pulls down with 40 N. The hand pushes right with 75 N. The wall has two roles. Its normal force points left, perpendicular to the surface. Static friction points up the wall because gravity would make the crate slide down.
**Use the observed rest.** The horizontal and vertical changes in velocity are each zero. Balancing arrows along the two axes gives
= 75-N=0,\qquad f_s-40=0
The wall therefore supplies 75 N leftward and 40 N upward. They are perpendicular components of one contact force, whose magnitude follows from a right triangle.
= F_{\rm wall}=\sqrt{75^2+40^2}=85\ \mathrm N
The given rest implies that the wall can supply at least 40 N of static friction. Pressing harder would increase the normal force. As long as the crate stays still under this same weight, the upward friction remains 40 N.
? A hockey puck leaves a stick and glides on level frictionless ice. What arrows remain on the puck? | Earth pulls downward and the ice pushes upward. The stick has lost contact. The vertical arrows balance and there is no horizontal force, so the puck can continue at constant horizontal velocity.

# Newton’s third law
Stand on skates and push on a wall. You move away from the wall, although your hands pushed toward it. The interaction supplies one force on each participant.
^ Why opposite arrows cancel in a sum
Suppose one force has components $(6,-8)$ N. To reverse the entire arrow you must reverse both components. Reversing just one reflects it across an axis.
= (6,-8)+(-6,8)=(0,0)
The individual lengths are both $\sqrt{6^2+8^2}=10$ N. Adding those lengths would give 20 N, which tells you nothing about the vector sum. Before using the zero in a force equation, check the objects receiving the two forces. Two equal and opposite interaction partners enter the same sum only when the system includes both objects.
## Match the two bodies
The force of A on B and the force of B on A occur simultaneously. They have the same magnitude, opposite directions and the same physical origin.
= \vec F_{A\to B}=-\vec F_{B\to A}
They belong on different free-body diagrams. The table’s normal force on the book pairs with the book’s push on the table. Earth’s pull on the book pairs with the book’s gravitational pull on Earth. The weight and normal acting on the book may balance, but they arise from separate interactions.
## Why outcomes can look unequal
During a collision between a truck and a small car, both experience an equally large contact force at any instant. In isolation that force changes each velocity at a rate $F/m$. A vehicle with one third the mass has three times the acceleration magnitude from the contact. Different deformations and injuries do not imply unequal contact forces.
For the combined system the equal opposite forces cancel. For the small car alone the truck’s push is external and matters very much. Decide whether the question asks about one participant or the whole system before canceling anything.
~ thirdLaw
## Test the interaction with sensors
Mount one force sensor on each of two carts with padded bumpers facing each other. Define right as positive for **both** sensors. After zeroing them, record both readings against a shared clock during a collision. If the sensors use opposite local axes, reverse the sign of one record before comparing.
The peaks should occur together. Adding the two signed readings at any one instant should give zero within uncertainty. Changing a bumper can spread both pulses over a longer time. Changing a cart’s mass can change how far each cart moves. Neither change removes the paired nature of the contact force.
## How walking works
Your foot pushes the ground backward. The ground’s static friction on your shoe points forward and can accelerate you. A slipping foot loses the stable contact needed for this mechanism. A rocket uses a similar momentum exchange by accelerating exhaust backward, so it can accelerate even in a vacuum.
@ Two skaters push apart
Two skaters of masses 40 kg and 60 kg start together at rest. The lighter skater pushes the heavier one east with a steady 120 N for 0.50 s. Ignore horizontal resistance. Find each skater’s velocity just after the push.
Put the 120 N arrow on the person receiving the push. Reverse its direction and put its partner on the other person. Each mass responds to its own arrow.
**Pair the forces.** Choose east as positive. The 60 kg skater feels $+120$ N and the 40 kg skater feels $-120$ N during the same half second. For each one, vertical support balances weight.
**Turn each force into a rate of change.** Dividing the horizontal force by the mass gives acceleration. Multiplying by the contact time gives the change in velocity. Starting from rest means this change is the final velocity.
= v_{60}=\frac{120}{60}(0.50)=+1.0\ \mathrm{m/s}
= v_{40}=\frac{-120}{40}(0.50)=-1.5\ \mathrm{m/s}
The heavier skater moves east more slowly than the lighter one moves west. Check their common center of mass. The weighted sum $60(1.0)+40(-1.5)$ is zero, as expected with no external horizontal force. After separation the forces between them end, but both continue gliding.
? A person pulls a sled with 60 N while it accelerates. What force does the sled exert on the person through an ideal rope? | The sled pulls back with 60 N. The forward acceleration of the person can come from a larger forward friction force exerted by the ground. Those two forces on the person can have different magnitudes.

# Inertia and equilibrium
Slide a puck over rough carpet and it stops. On smoother ice it travels longer. Extrapolate to negligible resistance and a moving object can keep moving without a continuing push.
^ Finding a missing vector
A horizontal force of 12 N points east and a vertical force of 5 N points up. To make a zero vector, find the missing horizontal and vertical components separately. If that force is $\vec F$, then
= 12+F_x=0,\qquad 5+F_y=0.
Its components are $-12$ and $-5$ N. The length is $\sqrt{144+25}=13$ N. The acute angle from west is $\tan^{-1}(5/12)\approx22.6^\circ$. Both components are negative, so describe the direction as $22.6^\circ$ below west. A magnitude alone leaves infinitely many possible directions.
## Identify the frame
An **inertial frame** is one in which a body with no net external force has constant velocity. Newton’s first law identifies this natural behavior. Constant velocity includes rest and requires both constant speed and constant direction. A frame accelerating with a bus can make a loose bag appear to slide backward even when no backward interaction acts on it.
In translational equilibrium the vector sum of forces is zero. In two dimensions this means two separate equations. A body can satisfy one while accelerating on the other axis.
= \sum F_x=0,\qquad \sum F_y=0
For a body with size, keeping it completely at rest also requires no net turning effect. A pair of opposite forces applied at different places can spin an object even when their sum vanishes. Torque will quantify this in Unit 5.
## Build the missing force
An object traveling at a steady velocity has a 3 N force to the east and a 4 N force to the north among its interactions. Together these would produce a 5 N resultant pointing northeast. Maintaining the velocity requires the remaining forces to supply 3 N west and 4 N south. A single force could do that if directed about $53^\circ$ south of west.
Draw the three arrows head to tail. Ending exactly where you started is the geometric meaning of zero net force. Their directions need have no special relation to the direction the object is already moving.
## Resolve a hanging sign
A 100 N sign hangs from a junction supported by two identical cables, each tilted $30^\circ$ above horizontal. Symmetry and horizontal balance imply equal tensions $T$. Each contributes $T\sin30^\circ$ upward, so $2T\sin30^\circ=100$ N. Each cable carries 100 N.
If the cables are more nearly horizontal, a smaller fraction of their tension points upward. The tension required to hold the sign grows according to $T=W/(2\sin\theta)$. Exactly horizontal cables with finite tension cannot support the sign in this model.
~ hangingSign
## Test a force claim
A package moves up a conveyor at constant velocity. Its acceleration is zero, even on a slope. With no other tangential force the belt exerts uphill static friction equal to the downhill component of weight. Both the package and belt move, yet they can stay at rest relative to one another.
@ Two unequal support cables
A 120 N lamp hangs from a light junction. One cable extends horizontally left and another rises $30^\circ$ above horizontal to the right. Find the two cable tensions when the junction is stationary.
Only one cable can support the lamp vertically. Solve for that tension before considering the other axis.
**Isolate the junction.** The lamp pulls downward with 120 N. Call the horizontal tension $H$ and the slanted tension $T$. The slanted cable pulls up and right, so its components are positive along both axes.
**Balance the vertical forces.** The upward component is opposite the $30^\circ$ angle in the tension triangle.
= T\sin30^\circ=120\ \mathrm N
= T=\frac{120}{0.5}=240\ \mathrm N
**Balance the horizontal forces.** The junction stays fixed because the left cable cancels the horizontal component of the larger pull.
= H=T\cos30^\circ=120\sqrt3\ \mathrm N
The horizontal cable carries about 208 N even though it supports none of the weight directly. If you raised the slanted cable toward vertical while keeping the weight fixed, more of its tension would act upward. In the vertical limit $T$ approaches 120 N and $H$ approaches zero.
? A crate moves east at 4 m/s while forces of 6 N north and 8 N east act on it. What third force keeps the velocity unchanged? | Cancel both components with 6 N south and 8 N west. The resultant required is 10 N directed about $37^\circ$ south of west. The initial eastward velocity does not call for an additional eastward force.

# Newton’s second law and connected objects
The same pull changes the velocity of an empty shopping cart faster than that of a loaded one. To model this observation, distinguish the applied pull from the sum of all interactions on the cart.
^ Eliminating a shared unknown
Suppose force equations for two bodies give $T-3=2a$ and $12-T=4a$, with numbers in SI units. There are two unknowns. The same $T$ appears once with each sign, so add the left sides and the right sides.
= T-3+12-T=2a+4a
= 9=6a,\qquad a=1.5\ \mathrm{m/s^2}
The first equation now gives $T=3+2(1.5)=6$ N. Test this value in the second equation. Both sides equal 6 N. This cancellation depends on using consistent directions along a shared motion and a string model that gives the same tension in both equations.
## Connect measurement to the law
Keep mass fixed and vary the measured net force. A graph of acceleration against force is a line through the origin in the ideal experiment. Its slope falls when mass increases. At fixed force doubling the inertial mass halves the acceleration. Combining these measurements gives the empirical law for constant mass
= \sum\vec F_{\rm ext}=m\vec a.
The acceleration points along the vector sum. Apply this law independently to each component. The vector equation supplies the dynamics. Initial velocity and position must still come from the problem to predict a trajectory.
## A scale in an elevator
For a person of mass $m$ take upward as positive. The floor pushes up with normal force $N$ and gravity pulls down. Then $N-mg=ma_y$, so $N=m(g+a_y)$. A scale senses this contact force. A 60 kg rider accelerating downward at 2 m/s² reads $60(9.8-2)=468$ N even if traveling upward.
~ elevator
During free fall $a_y=-g$ and the reading falls to zero. Gravity is still acting. The floor simply falls at the same rate as the rider.
## Solve a two-body constraint
A cart of mass $M$ on a frictionless horizontal track is connected over an ideal pulley to a hanging mass $m$. A taut, fixed-length string means each centimeter of cart motion frees one centimeter of downward motion. Use right for the cart and down for the hanger as their positive directions. Their acceleration magnitudes are equal.
= T=Ma,\qquad mg-T=ma
Add the two scalar equations. The $+T$ that pulls the cart and the $-T$ that opposes the hanger’s fall drop out. This works because the chosen positive directions both follow the motion of the taut string and an ideal string transmits a common tension. The result $mg=(M+m)a$ gives the common acceleration. Substitute it back into the **cart’s** equation to recover the force the string exerts.
= a=\frac{mg}{M+m},\qquad T=\frac{Mmg}{M+m}
The downward weight drives both inertias, so $a<g$. For a very heavy cart $a$ approaches zero and tension approaches $mg$. A table friction force $f$ changes the driving numerator to $mg-f$ during a forward slide.
If both masses hang instead, take the heavier mass $M$ down and the lighter $m$ up as positive. Write $Mg-T=Ma$ and $T-mg=ma$. Adding shows why the **difference** in weights drives the **sum** of the masses.
= a=\frac{(M-m)g}{M+m},\qquad T=\frac{2Mmg}{M+m}
For equal masses, the acceleration vanishes and the tension equals either weight. This still allows motion at constant speed if the system was already moving.
## Measure mass with a graph
Measure the net force on the same cart at several accelerations. Plot force vertically and acceleration horizontally. The slope has units $\mathrm{N/(m/s^2)}=\mathrm{kg}$. If only the applied pull is plotted and a constant opposing friction acts, the vertical intercept estimates that resistance.
@ Which string has the greater tension?
Three carts A, B and C of masses 1, 2 and 3 kg are lined up from left to right on a level frictionless track. Light taut strings join neighboring carts. A hand pulls C to the right with 18 N. Find the tensions in AB and BC.
First surround all three carts with one system boundary. Then move the boundary twice to isolate the mass each string pulls behind it.
**Find the shared acceleration.** The strings keep the separations fixed, so all three accelerations are equal. Forces across the two strings cancel in pairs in the combined system. The hand supplies the only external horizontal force.
= a=\frac{18}{1+2+3}=3\ \mathrm{m/s^2}
**Cut the system at each string.** For A alone, the only rightward force is the tension in AB. For A and B together, AB is internal, and BC must accelerate both.
= T_{AB}=m_Aa=3\ \mathrm N
= T_{BC}=(m_A+m_B)a=9\ \mathrm N
As a check, cart B feels $9-3=6$ N rightward, enough to accelerate 2 kg at 3 m/s². Cart C feels $18-9=9$ N rightward. A single ideal string transmits equal tensions at its two ends. Two different strings pulling unequal loads can carry different tensions.
? A 3 kg cart is pulled by a hanging 1 kg block under the ideal conditions above. Find the acceleration and tension. | The driving weight is 9.8 N acting on 4 kg in total. Thus $a=2.45$ m/s² and $T=3(2.45)=7.35$ N. The difference $9.8-7.35$ N is the net force on the hanging block.

# Gravitation and field strength
A planet accelerates a falling object without touching it. We can describe that interaction as a pair of forces or as a gravitational field whose value tells us what acceleration a small freely falling body would experience there.
^ Comparing two inverse squares
When two situations share a proportionality constant, dividing them removes it. Suppose a quantity $S$ has the form $S=C/r^2$. Write the final value over the initial value, keeping parentheses around the entire denominator.
= \frac{S_f}{S_i}=\frac{C/r_f^2}{C/r_i^2}=\left(\frac{r_i}{r_f}\right)^2
A change from 4 m to 6 m multiplies $S$ by $(4/6)^2=4/9$. The smaller value makes sense because the distance increased. If the source strength also changes, keep the extra factor $C_f/C_i$. Use distances from the center of the source.
## Separate source and test mass
Newton’s gravitational law is an empirical inverse-square law. For two point masses or nonoverlapping spherically symmetric bodies, the attractive force acts along their line of centers. The separation $r$ is measured center to center.
= F_g=G\frac{Mm}{r^2},\qquad G\approx6.67\times10^{-11}\ \mathrm{N\,m^2/kg^2}
For a small object of mass $m$ near a spherical planet of mass $M$, divide by $m$ to find the **field strength**. Its units N/kg are equivalent to m/s². The acceleration is independent of the falling object’s mass because both inertia and gravitational force scale with $m$.
= g(r)=\frac{GM}{r^2}
At altitude $h$ above a surface of radius $R$, the ratio to the surface field is $[R/(R+h)]^2$. When $h$ is tiny compared with $R$, this factor is nearly one. That approximation is the reason earlier projectile models used a constant $g$.
~ surfaceGravity
To find the altitude where the field falls to half its surface strength, put $1/2$ on the left of the ratio. Taking the positive square root gives $R+h=\sqrt2 R$, so $h=(\sqrt2-1)R\approx0.414R$. The radius from the center has to grow by about 41%. A half-strength field does not require traveling one whole radius above the surface.
## Combine more than one source
Fields add as vectors. At a point between two masses, their fields point in opposite directions. To locate a point of zero field between $M$ and $4M$ separated by $d$, let $x$ be the distance from the smaller mass. Set $GM/x^2=4GM/(d-x)^2$. Since both distances are positive, $d-x=2x$, giving $x=d/3$.
At an off-axis point resolve each field into components first. A zero field at one point describes cancellation there. Moving slightly away can destroy that cancellation.
## Compare planets
A planet with the same density as Earth and twice its radius has eight times its mass because volume scales as $R^3$. The surface field changes by $8/2^2=2$. Weight doubles while the traveler’s mass stays the same.
Another useful rearrangement uses the mean density $\rho=M/(\tfrac43\pi R^3)$. Substituting the volume times density for $M$ gives $g_{\rm surface}=4\pi G\rho R/3$. Before predicting a change in $g$, check which quantity stays fixed. Doubling radius at fixed mass gives one quarter the field, whereas doubling radius at fixed density gives twice the field.
@ Weigh a planet without landing
A probe measures a gravitational acceleration of 2.0 m/s² at a distance of $6.0\times10^6$ m from the center of a spherical planet. Its surface radius is $3.0\times10^6$ m. Estimate the planet’s mass and the force on a 5.0 kg sample at its surface. Ignore other bodies.
A free probe responds to the planet’s pull with its own inertia. Write an equation containing the probe mass on both sides, then cancel it.
**Infer the source mass.** For a probe of mass $m$ at center distance $r$, gravity supplies the measured acceleration $g_p$. Thus $mg_p=GMm/r^2$. Cancel $m$ and solve for the planet’s mass.
= M=\frac{g_pr^2}{G}
= M=\frac{2.0(6.0\times10^6)^2}{6.67\times10^{-11}}\ \mathrm{kg}
This gives approximately $1.1\times10^{24}$ kg. The units work because $g_pr^2$ has units $\mathrm{m^3/s^2}$ and $G$ has those same units per kilogram.
**Move to the surface.** The center distance halves. A field proportional to the inverse square of the distance becomes four times as large.
= g_s=g_p(r/R)^2=8.0\ \mathrm{m/s^2}
The sample’s weight is $5.0(8.0)=40$ N toward the center. Using the ratio avoids carrying a rounded mass into the second part.
? An astronaut orbits at an altitude equal to Earth’s radius. How large is the local field, and why can the astronaut float? | The center distance is $2R$, so the field is one quarter the surface value, about 2.45 m/s². Astronaut and spacecraft are both freely falling along a curved orbit, with essentially no supporting normal force between them.

# Static and kinetic friction
Push gently on a heavy box and it stays still. Push harder and it may still stay still. The contact adjusts its horizontal force until it reaches a limit.
^ Solving an inequality at a threshold
Suppose a horizontal contact can provide up to 12 N in either direction. The magnitude of the requested force must satisfy $|f|\le12$ N. This means the entire interval from $-12$ to $+12$ N is available.
If two applied forces give a signed total $P-8$ in newtons, the needed balancing magnitude is $|P-8|$. Write the two limits and add 8 throughout.
= -12\le P-8\le12,\qquad -4\le P\le20
A push constrained to be positive can range from zero through 20 N. At $P=8$ N the contact supplies zero horizontal force even though its limit is still 12 N.
## Decide which friction model applies
Two surfaces that do not slide relative to one another can exert **static friction**. It takes the value required to prevent sliding, up to an empirical maximum. For sliding surfaces, **kinetic friction** approximately has a fixed magnitude at a given normal force. The coefficients are dimensionless.
= 0\le f_s\le\mu_sN,\qquad f_k=\mu_kN
To solve, first assume no slip and calculate the friction required. Compare with $\mu_sN$. If that bound is exceeded, solve again using kinetic friction and the direction of relative sliding. A moving conveyor can exert friction in the direction a carried object travels.
## Increase a pull
A 10 kg crate has $\mu_s=0.50$ and $\mu_k=0.30$ on a level floor. With a horizontal pull the normal force is 98 N. At 35 N the crate stays still and friction is 35 N. At 55 N the maximum static value of 49 N has been passed. While the crate slides, friction drops to 29.4 N and the acceleration is $(55-29.4)/10=2.56$ m/s².
If the pull is raised at an angle $\phi$, vertical balance becomes $N=mg-F\sin\phi$ while contact persists. The horizontal component $F\cos\phi$ and the resistance both change. A negative calculated normal force means the assumed contact has failed.
~ friction
## Find the slip angle
On an incline the block needs $mg\sin\theta$ of uphill friction to remain at rest. At the onset of slipping, $mg\sin\theta_c=\mu_smg\cos\theta_c$. Dividing by the normal force gives a direct experimental result.
= \mu_s=\tan\theta_c
Increase the slope slowly and record the first sustained motion. Repeat with the same contacting faces. To estimate $\mu_k$, measure acceleration during sliding and solve $a=g(\sin\theta-\mu_k\cos\theta)$. A constant-speed descent is the special case $\tan\theta=\mu_k$.
## One slope, two possible motions
Consider a 5 kg box on a $20^\circ$ slope with $\mu_s=0.50$ and $\mu_k=0.30$. Gravity supplies about 16.8 N downhill and the normal force is about 46.0 N. At rest the box needs 16.8 N of uphill friction. This is allowed because the static limit is about 23.0 N.
Give the same box a small downhill velocity. Now the upward sliding friction is about 13.8 N. About 3 N of net downhill force remains, so the box speeds up at roughly $0.6\ \mathrm{m/s^2}$. Knowing the initial state is essential in the range of slopes where a resting box can stay put and a moving one can speed up.
@ When does the crate first slip?
A 10 kg crate rests on a level floor. The coefficient of static friction is 0.50 and the kinetic coefficient is 0.30. A rope pulls at $30^\circ$ above horizontal. How much tension starts a slide? What acceleration follows if the tension stays at that threshold? Use $g=10\ \mathrm{m/s^2}$.
As tension rises, its upward component takes part of the weight off the floor. Express the normal force in terms of the unknown tension.
**Model the last instant at rest.** The rope supports $T\sin30^\circ$ upward, leaving $N=mg-T\sin30^\circ$ for the floor. At the threshold the forward pull exactly matches the maximum available static friction.
= T\cos30^\circ=\mu_s(mg-T\sin30^\circ)
Gather the terms containing $T$ on one side. The threshold is
= T_c=\frac{\mu_smg}{\cos30^\circ+\mu_s\sin30^\circ}
Substitution gives $T_c\approx44.8$ N. A slightly larger pull breaks static contact. At the threshold itself the crate can still be at rest.
**Change the friction law after sliding begins.** Keeping this pull gives $N\approx77.6$ N, positive as required for floor contact. Forward pull is 38.8 N while kinetic friction is about 23.3 N.
= a=\frac{38.8-23.3}{10}\approx1.55\ \mathrm{m/s^2}
The sudden increase in acceleration comes from the decrease in friction once the surfaces slide.
? A block slides up an incline after a shove. Which way does friction point, and what happens at the top? | During the upward slide, kinetic friction and the downhill component of weight both point downhill. At rest the block stays put if $mg\sin\theta\le\mu_smg\cos\theta$. If that fails, the block slides down and kinetic friction reverses to point uphill.

# Springs and restoring forces
Stretch a spring one centimeter and feel its pull. Within the elastic range, a second centimeter adds approximately the same amount of force. That observation gives a model we can test with a ruler and hanging masses.
^ Reading a proportionality constant
When one quantity doubles whenever another doubles and their ratio stays constant, write $y=kx$. A graph of $y$ against $x$ then passes through the origin with slope $k$. Reversing the axes changes the slope.
= x=\frac{1}{k}y
If 3 N stretches a spring by 6 cm, a graph of force magnitude against stretch has slope $3/0.06=50$ N/m. A graph of stretch against force magnitude has slope $0.06/3=0.020$ m/N. Multiply the two slopes as a check. Their units cancel and their product is one.
## Define deformation
Let $x=L-L_0$ be the signed change from natural length. A positive stretch makes the spring pull toward smaller $x$. A negative compression makes it push toward larger $x$. Hooke’s law states
= F_{\rm spring}=-kx.
The stiffness $k$ is positive and measured in N/m. The minus sign describes the restoring direction. A graph of spring force against signed displacement has slope $-k$. The external force required to hold the end steadily at that position has slope $+k$.
## Find equilibrium and motion
Choose down as positive for a mass hanging from a spring. Static balance requires $mg=kx_e$. If the mass is moved another distance $y$ below equilibrium, the full extension is $x_e+y$. Its net force is
= F_{\rm net}=mg-k(x_e+y)=-ky.
The constant gravitational contribution cancels when displacement is measured from equilibrium. This is the origin of the oscillation model in Unit 7.
## Combine springs
When two parallel springs stretch by the same $x$, their forces add. Thus $k_{\rm eq}=k_1+k_2$. In series, the same tension $F$ stretches each spring. The extensions add to $F/k_1+F/k_2$. Setting this equal to $F/k_{\rm eq}$ gives $1/k_{\rm eq}=1/k_1+1/k_2$. A series combination is softer than either spring alone.
~ springs
## Predict the effect of cutting a spring
Imagine a long uniform spring as two identical halves connected in series. Under the same steady force each half contributes half the extension of the whole. If the original stiffness was $k$, the stiffness of either half is therefore $F/(x/2)=2k$. A shorter length of this same spring is stiffer.
The force on a spring end also depends on how the other end is held. Pull both ends with equal and opposite 10 N forces and the center can stay still. Cutting the spring mentally in the middle reveals a tension of 10 N in each half. Use 10 N to find the extension of the full spring, even though the net external force on it is zero.
## Measure stiffness
Hang several known masses, wait for oscillations to settle, and plot $mg$ vertically against extension in meters. Estimate slope from two widely separated points on a best-fit line. If you used total length on the horizontal axis, the zero-force intercept estimates $L_0$. A curved trend at high loads signals a limit of the linear model.
@ Calibrate a spring with an unknown natural length
An ideal spring is 16 cm long under a steady 3.0 N pull and 22 cm long under a steady 6.0 N pull. Find its stiffness and natural length. What force does the spring exert if compressed to 8.0 cm?
The change in length between the two trials does not depend on where the spring started. Subtract the two force equations.
**Choose the force carefully.** The hand holds the end still, so the outward pull balances the inward spring force. With outward positive, $F_{\rm hand}=k(L-L_0)$. Subtraction removes $L_0$.
= F_2-F_1=k(L_2-L_1)
= k=\frac{6.0-3.0}{0.22-0.16}=50\ \mathrm{N/m}
**Recover the unloaded length.** The first measurement requires an extension $F_1/k=0.060$ m. Subtracting that extension from 0.16 m gives $L_0=0.100$ m. The second measurement checks this because 0.12 m of extension needs 6.0 N.
**Reverse the deformation.** At 8.0 cm the signed change from natural length is $-0.020$ m. The force of the spring is $-k(L-L_0)=+1.0$ N. Its positive direction means it pushes the end outward, tending to restore the original length.
? A 0.40 kg mass stretches a vertical spring 8.0 cm at rest. What is the net force 2.0 cm below that equilibrium? | The static measurement gives $k=0.40(9.8)/0.080=49$ N/m. Using the extra displacement, the net force is $-49(0.020)=-0.98$ N for positive down, hence 0.98 N upward.

# Circular motion and orbits
A ball on a string turns even when its speed stays fixed. The key is to compare the velocity arrows at two nearby points, then identify which real forces supply that change.
^ What changes between two equal-length arrows?
Place the tails of two vectors of equal length $v$ together, separated by angle $\theta$. Their difference runs from the first tip to the second tip. Draw the angle bisector. The isosceles triangle divides into two right triangles, each with half the tip separation opposite $\theta/2$.
= |\Delta\vec v|=2v\sin(\theta/2)
A quarter turn gives $\sqrt2\,v$, a half turn gives $2v$ and a full turn gives zero. During a very small turn in radians the sine is close to its argument, making the tip separation close to $v\theta$. This is the short-step geometry behind inward acceleration.
## Derive the acceleration toward the center
During a short interval the radius turns by a small angle $\Delta\theta$ in radians. The perpendicular velocity arrow turns through that same angle. Its tip traces a short arc on a circle of radius $v$ in velocity space. For small angles the chord is almost the arc, so $|\Delta\vec v|\approx v\Delta\theta$. The actual ball travels $v\Delta t=r\Delta\theta$.
= a_r=\lim_{\Delta t\to0}\frac{|\Delta\vec v|}{\Delta t}=v\frac{v}{r}=\frac{v^2}{r}
For constant speed this acceleration points inward. If speed is also changing, add a tangential component. The inward component still has magnitude $v^2/r$. One revolution covers $2\pi r$, so uniform motion of period $T$ has speed $2\pi r/T$.
## Sum real forces radially
Choose inward as positive at the instant of interest. Write $\sum F_{\rm inward}=mv^2/r$. On a flat road static friction supplies this force. Its upper bound gives $mv^2/r\le\mu_smg$, hence $v_{\max}=\sqrt{\mu_sgr}$. On a frictionless banked curve, $N\cos\theta=mg$ and $N\sin\theta=mv^2/r$, so $\tan\theta=v^2/(rg)$.
At the bottom of a vertical loop the track pushes up and weight pulls down, giving $N-mg=mv^2/r$. At the top both point inward, giving $N+mg=mv^2/r$. Setting $N=0$ gives the limiting top speed $\sqrt{gr}$ for an inside track that can only push.
~ radial
## Check the direction at a crest
At the top of a rounded hill the car is **outside** the circle. The inward direction is down, gravity points inward and the road pushes outward. Resolve along the radius again.
= mg-N=\frac{mv^2}{r},\qquad N=m\left(g-\frac{v^2}{r}\right)
The driver feels lighter as speed increases. At $v=\sqrt{gr}$ the contact force reaches zero. Any greater speed would require the road to pull the car downward to keep it on the curve. Once contact is lost, the motion becomes projectile motion. This same numerical threshold was a **minimum** speed at the top of the inside loop. The direction a contact can push explains the reversal.
## A satellite is continually falling
For a circular orbit, gravity supplies the entire inward acceleration. Set $GMm/r^2=mv^2/r$ and solve. Then substitute the circumference divided by the period for speed.
= v=\sqrt{\frac{GM}{r}},\qquad T^2=\frac{4\pi^2}{GM}r^3
Larger orbits have lower speeds and greater distances per lap. Orbital data should give a straight line for $T^2$ versus $r^3$ about a common star. Its slope permits a measurement of that star’s mass.
> Centripetal means directed toward the center. In a force diagram label the tension, weight, normal force or friction that plays this role. Counting a separate centripetal arrow would overestimate the resultant.
@ A pendulum moving in a horizontal circle
A 0.50 kg bob hangs from a 1.0 m string and travels in a horizontal circle with the string $60^\circ$ from vertical. Find the tension, speed and time per revolution. Use $g=10\ \mathrm{m/s^2}$.
Sketch a vertical cross section through the center of the circle. The circle’s radius is the horizontal part of the string. Which component of the tension keeps the bob at fixed height?
**Start with geometry.** The upper end stays above the center of the circle. A string of length $L$ tilted through $\theta$ puts the bob at radius $r=L\sin\theta=0.866$ m.
**Resolve the tension.** Call its magnitude $F_T$. The vertical forces balance. The horizontal component of the string’s pull continually turns the velocity inward.
= F_T\cos\theta=mg
= F_T\sin\theta=mv^2/r
The first equation gives $F_T=5.0/0.50=10$ N. Dividing the second equation by the first cancels both tension and mass and gives $v^2=rg\tan\theta$. Thus $v=\sqrt{15}\approx3.87$ m/s.
**Time a lap.** Divide the circumference by speed, then use $r=L\sin\theta$ to simplify.
= P=\frac{2\pi r}{v}=2\pi\sqrt{\frac{L\cos\theta}{g}}
One revolution takes about 1.40 s. The factor $L\cos\theta$ is the vertical distance below the support. It has length units, so the square root indeed has time units.
? A car turns on a level road of radius 50 m with $\mu_s=0.50$. Can it maintain the turn at 20 m/s? | The available inward acceleration is at most $\mu_s g=4.9$ m/s². The turn needs $20^2/50=8$ m/s². It exceeds the available friction, so the car cannot follow that radius. The maximum ideal speed is about 15.7 m/s.
`);

addLessons('physics-1', 3, String.raw`
# Energy and the choice of system
A falling ball speeds up. If you study the ball alone, Earth does work on it. If you study the ball and Earth together, gravitational potential energy becomes kinetic energy. The motion is identical. The bookkeeping depends on the boundary.
^ Changes and totals in an energy account
A change can be negative even when both values are positive. Suppose one store starts with 40 J and ends with 18 J. Its change is $18-40=-22$ J. A second store gains 15 J and a third gains 4 J. Adding the changes gives
= \Delta E_{\rm total}=-22+15+4=-3\ \mathrm J.
Only 19 of the 22 J that left the first store are accounted for by the other two. If these three stores are everything inside the boundary, 3 J must have left the system. If the boundary is closed to energy transfer, look for a missing store.
## Define what you will track
**Energy** is a conserved scalar quantity. It can move across a chosen boundary or change form inside it. A joule is a newton-meter, so $1\,\mathrm J=1\,\mathrm{kg\,m^2/s^2}$. Measurements of energy always refer to a chosen frame and, for potential energy, a reference configuration.
Translational kinetic energy belongs to motion. Potential energy belongs to a configuration of interacting objects, such as Earth and a book, or to deformation in a spring. Internal energy includes microscopic motion and interactions within matter. Mechanical energy is the sum of macroscopic kinetic and potential energies.
## Make an energy account
Name a starting state and an ending state. Sketch bars for the initial forms, add bars for transfers into the system, and require the total to match the final forms plus transfers out. Work transfers energy through forces acting over displacements. Heating transfers energy because of a temperature difference.
= E_f-E_i=E_{\rm in}-E_{\rm out}
A battery-powered cart starts at rest and reaches 8 J of motion while its battery loses 12 J of stored energy. With no other input, the remaining 4 J must be accounted for. It might increase the temperature of the motor or pass to the surroundings through sound and heating. Without more data you cannot assign a separate value to every form.
## Distinguish system from surroundings
A student lowers a book slowly. For book plus Earth, the gravitational energy falls while the kinetic energy barely changes. The student takes energy out through negative work. For the book alone, Earth does positive work and the hand does nearly equal negative work. Both accounts predict essentially constant speed.
> When gravity is already represented by a gravitational potential-energy change, adding gravity’s work again in the same energy balance counts the transfer twice.
## Reconcile the two calculations
Let a 2 kg ball fall from rest by 3 m. For this example take $g=10\ \mathrm{m/s^2}$. Its weight of 20 N acts along the whole 3 m displacement, so Earth supplies $20(3)=60$ J of work to the ball. Include Earth and that same quantity appears as a **decrease** of 60 J in gravitational potential energy. Neglect Earth’s tiny recoil.
~ energyBoundary
Both accounts leave 60 J for the moving ball. To see what this predicts, kinetic energy at ordinary speeds is $K=mv^2/2$, a result we will derive next. For this mass, $\tfrac12(2)v^2=60$ in SI units, giving $v=\sqrt{60}\approx7.75$ m/s. Counting both external gravitational work and a decrease in potential energy would predict twice as much kinetic energy and an incorrect speed.
@ Why two different energy accounts agree
A hand lifts a 2.0 kg box 1.5 m from rest using a constant upward force of 24 N. Use $g=10\ \mathrm{m/s^2}$. Find the final speed twice, once with the box alone as the system and once with the box and Earth together.
Ask whether the gravitational interaction crosses your system boundary. An upward displacement makes the work of the downward weight negative.
**Box alone.** The hand does $24(1.5)=36$ J of work on the box. Earth pulls with 20 N against the upward displacement, doing $-20(1.5)=-30$ J. The box gains the sum as kinetic energy.
= K_f=0+36-30=6\ \mathrm J
**Box and Earth.** The hand still supplies 36 J. This time the gravitational interaction is inside the system. The increase of separation stores $mgh=30$ J as gravitational potential energy. Neglect Earth’s tiny recoil.
= 36\ \mathrm J=K_f+30\ \mathrm J
Both accounts give $K_f=6$ J. Since $K_f=mv^2/2$, the final speed is $\sqrt{2(6)/2}=\sqrt6\approx2.45$ m/s. Subtracting 30 J for gravity’s work and another 30 J for stored energy in one equation would count the same transfer twice.
? A falling ball gains 7 J of kinetic energy while the ball–Earth gravitational energy drops 9 J. Where are the other 2 J? | Mechanical energy has changed by $7-9=-2$ J. For a system including the surrounding air, the 2 J can appear as air motion and internal energy. With air outside the system, drag removes mechanical energy across the boundary.

# Work and the origin of kinetic energy
You can push against a rigid wall and tire yourself without doing mechanical work on the wall. To transfer energy mechanically by a force, the point where it acts must move with a component along that force.
^ The difference of two squares
A sum times a difference looks complicated until you distribute the factors. Multiplying out gives
= (u-w)(u+w)=u^2+uw-wu-w^2
The two middle terms cancel, leaving $u^2-w^2$. In contrast, $(u-w)^2$ has two negative middle terms and equals $u^2-2uw+w^2$. Test $u=5$ and $w=3$. The difference of the squares is 16, while the square of the difference is 4. This distinction matters when a calculation combines a change in velocity with an average velocity.
## Project the force along the motion
A constant force pulling parallel to a straight displacement $d$ does work $Fd$. If the force is tilted through angle $\theta$ relative to that displacement, only $F\cos\theta$ lies along the path. The perpendicular component changes direction or contact forces without directly changing the speed of a particle.
= W=Fd\cos\theta
~ work
Work is positive when the force aids the motion and negative when it opposes it. At $90^\circ$ the work vanishes. During a level carry at constant height, the hand’s vertical support does zero work on the book even though the hand exerts a substantial force.
## Derive the work–energy theorem
Consider constant net force along the $x$ direction. Newton’s law gives $F_{\rm net}=ma$. Kinematics gives $v_f^2-v_i^2=2a\Delta x$. Multiply the second equation by $m/2$.
= F_{\rm net}\Delta x=\tfrac12mv_f^2-\tfrac12mv_i^2
The repeated quantity $\tfrac12mv^2$ is what we call translational kinetic energy $K$. The factor of one half came from the area of a velocity triangle in the kinematics derivation. For two axes add the component results and use $v_x^2+v_y^2=v^2$.
## Work from one force and net work
Imagine pulling a sled 5 m across level ground at constant speed. The rope pulls with 20 N at $60^\circ$ above horizontal. Its work is $20(5)\cos60^\circ=50$ J. Neither the weight nor the normal force does work during the horizontal motion.
The sled’s speed stays the same, so the **sum** of all work must vanish. Friction must have done $-50$ J, corresponding to an average resisting force of $50/5=10$ N. This also follows from horizontal force balance. If the rope and friction were both removed, the sled could keep the same motion with zero work from each force individually.
## Handle a changing force
Break a path into short intervals. On each, the work is approximately $F_{\parallel}\Delta s$ and equals the small kinetic-energy change. When you add the changes, intermediate energies cancel. Only $K_f-K_i$ survives. This explains why the net-work result remains useful for varying forces.
On an $F_x$ versus $x$ graph sum signed areas for the actual travel direction. A force that rises linearly from 0 to 12 N over 3 m supplies $\tfrac12(3)(12)=18$ J. A simultaneous opposing force of 2 N does $-6$ J. A 1.5 kg cart starting from rest gains 12 J, so $v=\sqrt{2(12)/1.5}=4$ m/s.
@ Braking with a changing force
A 2.0 kg cart moves right at 3.0 m/s. As it travels right, the net force increases uniformly from zero to 6 N at $x=2$ m, then falls uniformly to $-6$ N at $x=6$ m. Find its greatest speed and its speed at 6 m. The cart starts at $x=0$.
Sketch force against position. Mark the place where the signed area stops increasing. Does that happen where force is largest?
**Locate the fastest point.** Over each small positive distance the work has the sign of the force. Kinetic energy keeps growing until the force crosses zero. The downward-sloping segment reaches zero halfway from 2 to 6 m, at $x=4$ m.
**Add areas in joules.** From 0 to 4 m the graph forms one triangle of base 4 m and height 6 N. From 4 to 6 m the triangle lies below the axis.
= W_{0\to4}=\tfrac12(4)(6)=12\ \mathrm J
= W_{4\to6}=-\tfrac12(2)(6)=-6\ \mathrm J
The initial energy is $\tfrac12(2)(3^2)=9$ J. It peaks at 21 J and then falls to 15 J. Recover speeds with $v=\sqrt{2K/m}$. The maximum is **4.58 m/s**, and the final speed is **3.87 m/s**. The cart never stops, so using positive displacements throughout was consistent.
? A cart reverses from +3 m/s to −3 m/s. What is the net work? Can the force have been nonzero? | The squared speeds match, so $\Delta K=W_{\rm net}=0$. A force can remove the initial energy, stop the cart and then restore the same kinetic energy in the opposite direction. Its net impulse is nonzero.

# Gravitational potential energy
Carry a book upstairs by a long ramp or by a short staircase. If the height change is the same, gravity does the same work. This path independence lets us associate an energy with position.
^ Subtracting reciprocal distances
To subtract fractions with different denominators, give them a common denominator first. Multiply each fraction by a form of one.
= \frac1a-\frac1b=\frac{b}{ab}-\frac{a}{ab}=\frac{b-a}{ab}
If $a=2$ m and $b=6$ m, the answer is $4/12=1/3$ per meter. Reversing the order makes it negative. At very large $b$, the second reciprocal approaches zero and the difference approaches $1/a$. When using gravitational energy, write the minus sign in front of the whole energy expression before doing the subtraction.
## From gravity’s work to a height difference
Near Earth, gravity is approximately constant and downward. For any small displacement the horizontal part is perpendicular to gravity. With up positive, work is $-mg\Delta y$. Adding many displacements cancels the intermediate heights. We define potential energy change to be the negative of work by the conservative interaction.
= \Delta U_g=-W_g=mg(y_f-y_i)
Choose any convenient zero, often the table or ground, giving $U_g=mgy$ in that convention. Raising the zero by a meter shifts all the potential-energy values but leaves the difference unchanged.
## When the field varies
For a large change of radius the inverse-square force weakens as separation grows. The graph of gravitational force magnitude versus radius has a finite area from $r$ to infinity. An algebraic way to find that area is to approximate the work for a tiny outward move from $r_1$ to $r_2$ using the field near their geometric mean.
= \Delta U\approx\frac{GMm}{r_1r_2}{(r_2-r_1)}=GMm\left(\frac1{r_1}-\frac1{r_2}\right)
Add many very short intervals. Intermediate reciprocal terms cancel, and the approximation approaches the exact answer as the intervals shrink. Taking $U=0$ for infinite separation yields
= U(r)=-\frac{GMm}{r}.
The negative value means positive work must be supplied to separate the masses to infinity from rest. For a small climb $h$ from $R$ the exact change is $GMmh/[R(R+h)]$, approximately $GMmh/R^2=mgh$. This connects the two models.
~ fieldEnergy
Write $g_0=GM/R^2$ and divide the exact expression by $mg_0h$. The ratio is $R/(R+h)$. At a height of 1% of the radius, treating the field as constant overestimates the energy increase by 1% relative to the exact answer. At a height equal to the radius the approximation gives twice the true increase.
## Apply the energy reference
An object falls from rest at $2R$ to a planet’s surface at $R$. The energy lost from the gravitational interaction is $GMm/R-GMm/(2R)=GMm/(2R)$. Set this equal to its kinetic energy to get $v=\sqrt{GM/R}$ if drag is negligible.
## Count interacting pairs
For three separated masses, build the arrangement by bringing them in one by one. The first encounters no other mass. The second forms one pair. The third forms two more. The energy with zero at infinite separation is
= U=-G\left(\frac{m_1m_2}{r_{12}}+\frac{m_1m_3}{r_{13}}+\frac{m_2m_3}{r_{23}}\right).
The subscripts identify the centers used for each distance. The order of assembly cannot change this sum. If only mass 3 moves, the first term cancels from the change in energy.
@ Lift a chain onto a table
A uniform 2.0 m chain of mass 4.0 kg lies on a smooth table with 0.50 m hanging over the edge. How much work does a hand do pulling the chain slowly onto the table? Use $g=10\ \mathrm{m/s^2}$ and neglect bending losses.
Track only the links that change height. The very last link rises much farther than the link originally at the edge.
**Find the mass being lifted.** A uniform chain has mass per length $\lambda=M/L=2.0$ kg/m. If length $h$ hangs down, the hanging mass is $\lambda h=1.0$ kg.
**Replace the many heights by their average.** Pair a link near the edge with one equally close to the bottom. Their rises add to $h$, so the average rise is $h/2$. Equivalently, the hanging section’s center of mass starts that far below the table.
= \Delta U_g=(\lambda h)g\frac h2=\frac{Mgh^2}{2L}
The hand does **2.5 J** of work because the initial and final kinetic energies are both negligible. As a check, the required pull starts at 10 N and decreases linearly to zero as less chain hangs. Its average of 5 N through 0.50 m also gives 2.5 J.
? Three equal masses $m$ form an equilateral triangle of side $r$. Two stay fixed while the third moves very slowly to infinity. How much work does the external agent do? | Initially three pairs give $U_i=-3Gm^2/r$. The fixed pair remains and the two energies involving the departing mass approach zero, giving $U_f=-Gm^2/r$. With negligible kinetic-energy change, the external work is the increase $2Gm^2/r$. Removing one mass leaves one interaction behind.

# Elastic energy and potential graphs
If you stretch an initially relaxed spring by 10 cm, the last centimeter takes more work than the first. Using the final force for the entire stretch would overestimate the stored energy.
^ Finding a local slope without calculus
For a curved graph, estimate the slope at $x$ using one point just to its left and one just to its right. The horizontal separation is $2h$ if each is $h$ from the center. For $U=3x^2$ in SI units this gives
= \frac{3(x+h)^2-3(x-h)^2}{2h}
The $x^2$ terms and the $h^2$ terms cancel, leaving $12xh/(2h)=6x$. For this particular parabola the centered estimate is exact for any nonzero $h$. At $x=-2$ m the slope is $-12$ J/m. A rising curve on the other side has a positive slope.
## Build the spring energy
For a slow stretch the applied force balances the spring, so $F_{\rm applied}=kx$. Plot this force against extension. The graph from zero to $x$ is a straight line, so the work is a triangle with base $x$ and height $kx$.
= U_s(x)-U_s(0)=\tfrac12 x(kx)=\tfrac12kx^2
Choose zero at the natural length. The square means compressing by 5 cm stores as much energy as stretching by 5 cm for an ideal spring. Moving from $x_i$ to $x_f$ changes stored energy by $\tfrac12k(x_f^2-x_i^2)$. The spring itself does the negative of this work.
## Read force from a potential graph
Over a short displacement, $\Delta U=-F_x\Delta x$ for an approximately constant conservative force. Divide by the displacement. On any straight part of a potential graph the force is the negative slope. On a smooth curved part use the tangent.
= F_x\approx-\frac{\Delta U}{\Delta x}
A rising graph gives a leftward force. A falling graph gives a rightward force. A steep region means a large magnitude. A smooth minimum is stable because a small displacement produces a force back toward it. At a smooth maximum a disturbance sends the object away. A flat interval gives neutral equilibrium for an object at rest there.
## Recover the spring force from the energy
Take two positions the same small distance $\epsilon$ to either side of $x$. The slope of their joining line on the energy graph is
= \frac{\tfrac12 k(x+\epsilon)^2-\tfrac12 k(x-\epsilon)^2}{2\epsilon}.
Expand both squares. The $x^2$ and $\epsilon^2$ terms cancel, leaving $4x\epsilon$ inside the difference of squares. The slope becomes $kx$ no matter how small $\epsilon$ is. Its negative is $-kx$, recovering the spring force on either side of equilibrium. At $x<0$ the force is positive even though the energy at equal compression and extension is the same.
## Draw the total-energy line
For motion under conservative forces alone, draw horizontal $E$. The vertical gap $E-U$ is $K$, so only regions with $U\le E$ are accessible. At an ordinary turning point $U=E$ and speed is zero. Speed is greatest where $U$ is least. A zero slope means zero force, which can occur at high speed.
For a 0.50 kg block and $k=200$ N/m compressed by 0.10 m, the total energy is 1 J. At 0.06 m compression the spring holds 0.36 J. The remaining 0.64 J gives speed $\sqrt{2(0.64)/0.50}=1.6$ m/s.
~ springEnergy
@ Turn around in a spring
A 0.50 kg cart is attached to a horizontal spring of stiffness 100 N/m on a frictionless track. At $x=+0.060$ m from equilibrium it moves left at 0.80 m/s. Find the next turning position and the speed as it passes equilibrium.
First find the energy shared between motion and the spring. The turning point has zero speed, and the equilibrium point has zero spring deformation.
**Add the two contributions.** Stretching the spring from zero to $x$ builds its force from zero to $kx$, so the stored area is $\tfrac12kx^2$. At the stated instant,
= U_i=\tfrac12(100)(0.060)^2=0.18\ \mathrm J
= K_i=\tfrac12(0.50)(0.80)^2=0.16\ \mathrm J
**Follow a constant total energy of 0.34 J.** At equilibrium all of it is kinetic. Thus $v=\sqrt{2E/m}\approx1.17$ m/s. The cart continues left because its speed there is nonzero.
At a turning point all of the energy is elastic. Solving $E=kx^2/2$ gives two possible positions.
= x=\pm\sqrt{2E/k}=\pm0.0825\ \mathrm m
The next one is $-0.0825$ m because of the initial direction. At that instant the positive spring force accelerates the cart back toward equilibrium. The zero speed lasts only an instant.
? A potential graph rises from 2 J to 8 J as $x$ goes from 1 m to 4 m along a straight line. What is the force? | The slope is $(8-2)/(4-1)=2$ J/m. The negative slope gives $F_x=-2$ N. An object moving to the right on this segment loses kinetic energy while its potential energy rises.

# Conservation, losses and power
A roller coaster can pass a point quickly or slowly depending on the drop that preceded it. An energy balance finds the speed without tracking the changing acceleration through every bend.
^ Converting power into energy
A rate tells you what accumulates in one unit of time. Since $1$ W means $1$ J each second, multiplying a steady power by seconds gives joules. Apply the same idea to a kilowatt-hour.
= 1\ \mathrm{kW\,h}=(1000\ \mathrm{J/s})(3600\ \mathrm s)
= 1\ \mathrm{kW\,h}=3.6\times10^6\ \mathrm J
A machine taking 0.50 kW for half an hour consumes 0.25 kW·h, or $9.0\times10^5$ J. If only 70% reaches the load, multiply by $0.70$ to find the useful output. Divide by $0.70$ if the output is known and you need the input.
## Write an equation for the whole trip
Include relevant springs and Earth inside the boundary. Suppose a pulling agent does external work $W_{\rm ext}$ and rubbing surfaces inside the boundary gain thermal energy. Neglect transfers by heating to the surroundings. Then
= K_i+U_i+W_{\rm ext}=K_f+U_f+\Delta E_{\rm thermal}.
If a surface is outside the boundary instead, describe its effect through the work of friction. For a block sliding on a fixed surface the mechanical loss is $f_kd$ with $d$ the distance slipped. For two moving surfaces the thermal gain depends on relative slip.
## A ramp followed by a rough patch
A 2 kg cart descends 3 m from rest on a smooth track. It gains $mgh=58.8$ J. A rough horizontal patch of length 4 m with $\mu_k=0.25$ converts $\mu_kmgd=19.6$ J into internal energy. The remaining 39.2 J gives $v=\sqrt{2(39.2)/2}\approx6.26$ m/s. The cart model here neglects wheel rotation.
If the computed final kinetic energy were negative, the object could not reach the assumed endpoint. Set $K_f=0$ and solve for the actual stopping distance. Conservation also gives only speed, so determine direction from geometry or dynamics.
## How quickly does the energy move?
Average power is energy transferred per time. One watt is one joule per second. Over a short interval a constant force does work $F\cos\theta\,\Delta s$. Divide by the time and shrink the interval to obtain instantaneous power.
= \bar P=\frac{W}{\Delta t},\qquad P=Fv\cos\theta
A motor lifts 40 kg at constant speed 0.50 m/s. It must supply $mgv=196$ W mechanically even though net work is zero. Gravity supplies equal negative power. If electrical input is 245 W, the efficiency is useful output divided by input, $196/245=0.80$, or 80 percent.
~ liftPower
The motor must supply the same useful energy $mgh$ for a given lift. In time $t$ an input power $P_{\rm in}$ delivers $P_{\rm in}t$ joules. If a fraction $\eta$ is converted into useful work, equate $\eta P_{\rm in}t=mgh$ and solve for $t$. Halving the efficiency at fixed input power doubles both the time and the electrical energy required.
A power–time graph lets you handle a changing motor output. One short strip has area $P\Delta t$ measured in watt-seconds, equivalent to joules. Add the strips over the entire lift to obtain the work. A brief high-power burst and a longer steady lift can transfer equal energy.
To measure stair-climbing power, measure vertical rise, mass and time. Start and finish at similar speeds so the kinetic-energy change is small. Estimate useful average power with $mgh/t$. This omits internal body motion and thermal losses.
@ Can the motor maintain its speed?
A motor draws 600 W of electrical power and converts 75 percent into mechanical power. It tows a 50 kg sled up a $30^\circ$ slope at steady speed against 50 N of friction. Find the speed and time needed to gain 6.0 m of height. Use $g=10\ \mathrm{m/s^2}$.
For every meter along the slope the sled rises only half a meter. Work out how many joules the motor must supply per meter.
**Find the required pull.** The component of weight down the slope is $mg\sin30^\circ=250$ N. Friction adds another 50 N. Steady motion requires an equal uphill pull, so the motor supplies 300 J for each meter traveled.
**Connect input to motion.** The motor delivers $0.75(600)=450$ J to the sled each second. Since the rope pulls along the path, $W=Fd$. Dividing by elapsed time gives $P=Fv$.
= v=\frac{450\ \mathrm W}{300\ \mathrm N}=1.5\ \mathrm{m/s}
The slope distance needed for a rise $h$ is $h/\sin30^\circ=12$ m. The trip takes $12/1.5=8.0$ s. Check the energy account. The motor delivers $450(8)=3600$ J, of which 3000 J increases gravitational energy and $50(12)=600$ J becomes thermal energy at the sliding surfaces.
? Two students of equal mass climb the same stairs. One takes twice as long. How do their gravitational energy changes and useful average powers compare? | Both gain $mgh$ for the same height increase. Dividing by twice the time gives half the average useful power for the slower student.
`);

addLessons('physics-1', 4, String.raw`
# Momentum and the motion of a system
A bowling ball and a tennis ball moving at the same speed are very different to catch. To quantify how much motion a force must change, combine the mass of the object with its velocity.
^ A signed sum with different weights
Imagine a table with one row per object and columns for mass, signed velocity and their product. Multiply **within each row** before adding down the final column. For 2 kg moving at $+5$ m/s and 3 kg at $-1$ m/s,
= 2(5)+3(-1)=7\ \mathrm{kg\,m/s}
Multiplying the sum of the masses by the sum of the velocities would introduce extra products, such as the first mass times the second object’s velocity. To recover a representative velocity, divide the correct total by the total mass. The result, $1.4$ m/s, lies between the two signed velocities.
## Define a vector measure of motion
Linear momentum is $\vec p=m\vec v$, with units kg·m/s. A 3 kg cart moving west at 4 m/s has momentum 12 kg·m/s west. With east chosen positive, its component is $-12$ kg·m/s. Doubling mass or speed doubles momentum magnitude.
Compare two 1 kg carts moving at equal speeds in opposite directions. Their momenta sum to zero while both have positive kinetic energy. To find total momentum, add components with signs. To find total kinetic energy, add the positive scalar values.
~ momentumSum
## What does the slope of a momentum graph tell us?
For a fixed mass, $\Delta p_x=m(v_{xf}-v_{xi})$. Divide by the elapsed time to get $m\bar a_x$, the average net force along the chosen axis. On a graph of momentum against time, a steep positive slope therefore indicates a large positive net force. A high horizontal line indicates large positive momentum and zero net force.
This gives a way to check signs. A cart whose momentum changes from $-8$ to $-2$ kg·m/s in 3 s experiences an average force of $+2$ N. The force points right while the cart moves left and slows.
## Connect to center of mass
Starting with the mass-weighted position, take the change over a common interval and divide by time. For fixed constituent masses this gives the mass-weighted velocity, so
= \vec P_{\rm system}=\sum_i m_i\vec v_i=M\vec v_{\rm cm}.
Internal motion can change individual momenta without changing the sum. Two skaters who push apart from rest have equal and opposite momenta. If one has twice the mass, their speed is half their partner’s.
## Distinguish energy from momentum
Eliminate velocity by using $v=p/m$ in $K=\tfrac12mv^2$. Then $K=p^2/(2m)$. At the same momentum magnitude the lighter body has greater kinetic energy. At the same kinetic energy, $p=\sqrt{2mK}$ gives greater momentum for the heavier body.
A 2 kg cart at 3 m/s and a 3 kg cart at 2 m/s each have momentum magnitude 6 kg·m/s. The first has 9 J of motion and the second 6 J. They take the same impulse to stop in the same direction, but require different amounts of energy to be removed.
@ Momentum seen from a moving train
On a level track, a 2 kg cart travels east at 5 m/s and a 3 kg cart travels east at 1 m/s. What speed must an observer move eastward to measure zero total momentum? Do the carts have zero kinetic energy in this frame?
Subtract the same observer velocity from both velocities before multiplying by the masses. The observer does not change the carts’ masses.
**Change frames.** Choose east as positive and call the observer velocity $u$. In the moving frame the two velocities are $5-u$ and $1-u$. Add their momenta and require the sum to vanish.
= {2(5-u)+3(1-u)}={13-5u}=0
Thus $u=2.6$ m/s east. This is the velocity of the center of mass, since the ground-frame momentum divided by total mass gives $13/5$ m/s.
**Inspect the motion that remains.** The observer measures $+2.4$ m/s and $-1.6$ m/s. The signed momenta are equal and opposite at $+4.8$ and $-4.8$ kg·m/s. In the energy sum both squared speeds are positive.
= K'=\tfrac12(2)(2.4)^2+\tfrac12(3)(1.6)^2
That gives **9.6 J**. An observer can remove the common motion of the system, but the carts still approach one another at 4 m/s.
? A 60 kg skater moves east at 2 m/s while a 40 kg skater moves west at 3 m/s. Find the pair’s momentum, center-of-mass speed and total kinetic energy. | The momenta are $+120$ and $-120$ kg·m/s, so the sum and the center-of-mass speed vanish. The kinetic energies add to $120+180=300$ J. The skaters are moving relative to their stationary center.

# Impulse and force–time graphs
A ball that hits a padded wall may experience the same momentum change as one that hits a hard wall. What the padding changes most directly is the time over which the force acts.
^ Turning a pulse into an equivalent rectangle
A force rises along a straight line from 2 N to 8 N in 0.30 s. Separate the trapezoid under the line into a 2 N rectangle and a triangle 6 N tall.
= A=2(0.30)+\tfrac12(6)(0.30)
= A=1.50\ \mathrm{N\,s}
A rectangle with that same width and area has height $1.50/0.30=5$ N. That is the average of the endpoint values because the segment is straight. With several segments, find all of their signed areas and divide their total by the entire duration to find the average force.
## Derive the impulse relation
For constant mass and constant net force, substitute $a=(v_f-v_i)/\Delta t$ into Newton’s second law. Multiply both sides by time. The result relates a force acting through a duration to a momentum change.
= \vec J=\vec F_{\rm net}\Delta t=m\vec v_f-m\vec v_i
For a varying force split the interval into short steps. Each $F_x\Delta t$ gives one little momentum change. Summing leaves $p_{xf}-p_{xi}$ and the signed area under $F_x$ versus time. The average force is the height of a rectangle with that same area and total duration.
~ impulse
The unit N·s equals kg·m/s. A force–position graph instead has area in N·m and gives work. Decide which graph you have by reading both axes before doing any arithmetic.
## A bounce involves two signs
A 0.20 kg ball comes toward a wall at 12 m/s and rebounds at 8 m/s. Take motion toward the wall as positive. Then $\Delta p=0.20(-8-12)=-4.0$ N·s. If contact lasts 0.020 s, the average net force is $-200$ N. A shorter interval for the same bounce would require a larger average force.
The area fixes the average. The **peak** depends on pulse shape. A triangular pulse with base $\Delta t$ and height $F_{\rm peak}$ has half the area of a rectangle of that height, so $F_{\rm peak}=2F_{\rm avg}$ for this particular shape.
## Separate the contact force from the net force
When a ball bounces vertically, the floor and Earth both act during contact. With up positive, the total vertical impulse is the area under the floor-force curve **minus** the area of a rectangle of height $mg$ and width $\Delta t$.
= J_y=(\bar N-mg)\Delta t
A force sensor under the ball measures the contact interaction. The ball’s momentum change measures the net impulse. Solving for $\bar N$ gives $\Delta p_y/\Delta t+mg$. Neglecting the weight term is reasonable only when the gravitational impulse is small compared with the measured momentum change.
## Measure an impact
Use a force probe and a motion sensor on the same time base. Zero the probe before impact. Integrate by adding trapezoids between samples and compare with $m(v_f-v_i)$. If the probe reads the force on the wall, reverse its sign to compare with the ball. Include other forces when their impulses are appreciable.
@ A force pulse with a flat top
A 0.20 kg puck moving left at 4.0 m/s receives a rightward force. It rises uniformly from 0 to 100 N in 5 ms, stays there for 10 ms and falls uniformly to zero in 5 ms. Find the final velocity and the average horizontal force over the entire pulse. Ignore other horizontal forces.
Draw a triangle, a rectangle and a second triangle under the force graph. Convert each width to seconds before finding the area.
**Build the impulse.** Take right as positive. Each ramp lasts 0.005 s, so its area is $\tfrac12(0.005)(100)=0.25$ N·s. The middle rectangle adds $0.010(100)=1.0$ N·s.
= J=0.25+1.0+0.25=1.50\ \mathrm{N\,s}
The initial momentum is $0.20(-4.0)=-0.80$ kg·m/s. The impulse adds to this signed quantity.
= p_f={-0.80+1.50}=+0.70\ \mathrm{kg\,m/s}
Dividing by mass gives **3.5 m/s to the right**. The first 0.80 N·s of the impulse stops the puck, and the remainder sends it back.
**Replace the pulse by a rectangle.** The same area spread over 0.020 s gives $F_{\rm avg}=1.50/0.020=75$ N. It lies below the 100 N peak but above 50 N because half the pulse is spent at the peak.
? A 0.50 kg ball hits the floor at 6 m/s downward and rebounds at 4 m/s upward over 0.10 s. Find the average force from the floor. | With up positive, $\Delta p=0.50[4-(-6)]=5$ N·s. The average net force is 50 N upward. The floor must also offset the 4.9 N weight, so its average force is 54.9 N upward.

# Conservation in one and two dimensions
Two carts can exert enormous forces on each other while their combined momentum hardly changes. To know whether conservation applies, compare the external impulse with the change you are trying to predict.
^ Recovering a vector from its components
Take a momentum with components $p_x=-6$ and $p_y=+8$ in kg·m/s. A right triangle gives the magnitude $p=\sqrt{36+64}=10$ kg·m/s. Its acute angle from the horizontal is $\tan^{-1}(8/6)=53.1^\circ$.
The horizontal component points left and the vertical component points up. Draw that quadrant before naming the direction. From positive $x$ the angle is
= \theta=180^\circ-53.1^\circ=126.9^\circ
Check by multiplying 10 by the cosine and sine of this angle. The original signed components should come back. If both components vanish, the magnitude is zero and no direction can be assigned.
## Add the impulse equations
During contact cart A receives an impulse from B and cart B receives the equal opposite impulse from A. The durations are identical. Adding the two equations cancels the internal impulses, leaving
= \vec P_f-\vec P_i=\vec J_{\rm external}.
Zero external impulse is the condition for momentum conservation. A short collision can make a modest external force negligible. For example a 1 kg object feels about 0.098 N·s of gravitational impulse in 0.010 s. Compare that with the impact impulse before deciding whether to neglect it.
Conservation may apply independently to one component. A cart catching a vertically dropped load receives an external vertical impulse from the rails but may have negligible horizontal external impulse.
## Capture a load
A 2 kg cart at 6 m/s catches 1 kg of sand falling vertically. The sand begins with zero horizontal momentum. The final common horizontal speed follows from $2(6)+1(0)=(2+1)v_f$, giving 4 m/s. The sand gains momentum at the cart’s expense.
## Resolve an angled collision
A puck initially carries $(6,0)$ kg·m/s of momentum. After an isolated encounter with another puck initially at rest, the first has momentum $(2,3)$. Subtract this vector from the initial total to get the second puck’s momentum $(4,-3)$. Its magnitude is 5 kg·m/s and its direction is about $37^\circ$ south of east. For mass 2 kg its speed is 2.5 m/s.
A diagram drawn tip to tail is a useful independent check. The final arrows must close onto the initial resultant. Adding the final magnitudes would count the perpendicular motion twice.
~ vectorMomentum
Momentum alone leaves many possible outcomes. In the model let $q$ be the first puck’s final vertical momentum in kg·m/s. Puck B has vertical momentum $-q$. With the indicated masses and SI values, the pair’s final kinetic energy is
= K_f=\frac{2^2+q^2}{2(1)}+\frac{4^2+q^2}{2(2)}=6+\tfrac34q^2.
The incoming energy is 18 J. Only $q=+4$ and $q=-4$ leave it unchanged. Smaller magnitudes leave less translational kinetic energy. Those outcomes conserve momentum just as well, so a second measurement is needed to distinguish them.
## Predict recoil
An object initially at rest separates into two fragments. In its initial rest frame $m_1\vec v_1+m_2\vec v_2=0$. The fragments leave in opposite directions, with speed ratio $v_1/v_2=m_2/m_1$. The energy can come from a compressed spring or a chemical change inside the system.
@ Reconstruct a collision from the outgoing track
A 3.0 kg cart rolling east at 4.0 m/s sticks to a 2.0 kg cart that was rolling north. Afterward their common track points $45^\circ$ north of east. Find the second cart’s initial speed and their final speed. Assume negligible external horizontal impulse.
Sketch the total momentum as a diagonal. The direction of that diagonal fixes the ratio of northward to eastward momentum.
**Set up the components.** The first cart brings $3.0(4.0)=12$ kg·m/s east and none north. The second cart brings $2.0u$ north and none east. During contact, forces between the two carts can redistribute these contributions but cannot change their sum.
**Use the measured direction.** After sticking, both components belong to the same 5.0 kg mass. The tangent of its angle gives
= \tan45^\circ=\frac{p_y}{p_x}=\frac{2.0u}{12}
Thus $u=6.0$ m/s. The final momentum has perpendicular components of 12 kg·m/s each. Find its magnitude from the right triangle and divide by the combined mass.
= v_f=\frac{\sqrt{12^2+12^2}}{5.0}\approx3.39\ \mathrm{m/s}
A check on the sticking model gives 60 J before and 28.8 J afterward. Some kinetic energy changed form even though the total horizontal momentum was conserved.
? A 50 kg student on a 10 kg cart throws a 2 kg bag horizontally at 6 m/s relative to the ground from rest. Neglect horizontal resistance. What happens to student and cart? | The bag gains 12 kg·m/s of forward momentum. The 60 kg student–cart combination must acquire the opposite momentum, giving $v=-12/60=-0.20$ m/s. A speed specified relative to the cart would require a frame conversion first.

# Elastic and inelastic collisions
A collision can conserve momentum while changing the amount of kinetic energy. The two conservation tests answer different questions. First check external impulse. Then ask where the kinetic energy went.
^ When is canceling a factor allowed?
Suppose two equations lead to $A(B-C)=0$. There are two ways this can happen. The factor $A$ can be zero, or $B=C$. Dividing immediately by $A$ discards the first possibility.
= (x-3)(x+1)=0
For this example, division by $x-3$ would leave only $x=-1$ and lose $x=3$. In a collision calculation a factor such as $u_1-v_1$ measures a velocity change. Test the zero-change case separately. Once the problem establishes a nonzero momentum transfer, division by that factor is justified.
## Classify the event
During an **elastic** collision total kinetic energy is the same before and after. An **inelastic** collision converts some kinetic energy to deformation, vibration or internal energy. In a perfectly inelastic collision the objects stick. In a release of stored energy the final kinetic energy can even exceed the initial value.
For two objects that stick in one dimension, momentum alone determines their common velocity.
= v_f=\frac{m_1u_1+m_2u_2}{m_1+m_2}
Here $u$ denotes velocity before impact. The common velocity is the original center-of-mass velocity. With no motion left relative to that center, this state has the least translational kinetic energy possible for the fixed total momentum.
## Derive the elastic shortcut
Write the two conservation laws and move all terms for object 1 to the left.
= m_1(u_1-v_1)=m_2(v_2-u_2)
= m_1(u_1^2-v_1^2)=m_2(v_2^2-u_2^2)
Factor each difference of squares. For a genuine momentum exchange, divide the second equation by the first. This gives $u_1+v_1=v_2+u_2$, or $v_2-v_1=u_1-u_2$. The separation speed equals the approach speed. This component shortcut applies to a head-on elastic collision.
For example, put the second object initially at rest so $u_2=0$. The elastic relation becomes $v_2=v_1+u_1$. Substitute this into momentum conservation, $m_1u_1=m_1v_1+m_2(v_1+u_1)$. Collecting the $v_1$ terms and then adding $u_1$ gives
= v_1=\frac{m_1-m_2}{m_1+m_2}u_1,\qquad v_2=\frac{2m_1}{m_1+m_2}u_1.
For $m_1>m_2$ both move forward after impact. For $m_1<m_2$ the first velocity reverses. The sign change comes from the mass difference, so substituting unsigned speeds during the derivation would hide the rebound.
For equal masses, combine the sum and difference equations to see that the objects exchange velocities. For a light ball hitting a very massive stationary object, the massive object moves very little, so the ball reverses at nearly its original speed.
~ collision
## Solve a two-stage event
A 0.020 kg pellet at 100 m/s embeds in a stationary 0.98 kg pendulum bob. During the short impact the external horizontal impulse is negligible, giving common speed $0.020(100)/1.00=2.0$ m/s. Only 2 J of the initial 100 J of kinetic energy remain. During the following swing, tension does no work and mechanical energy is approximately conserved. The rise is $h=v^2/(2g)\approx0.204$ m.
> Draw a separate before-and-after diagram for each stage. The collision dissipates mechanical energy. During the longer swing, external forces change the momentum of the pellet and bob.
@ A light cart rebounds
A 1.0 kg cart moving right at 6.0 m/s collides head-on and elastically with a stationary 3.0 kg cart. Determine both final velocities. How can you tell from the signs whether the carts separate?
Momentum gives one equation. To get another, consider what factoring the difference of kinetic energies implies about the closing and separation speeds.
**Write the two sums.** Call the final velocities of the light and heavy carts $v$ and $w$, with right positive. In SI units, conservation of momentum gives $6=v+3w$. Equating kinetic energies and multiplying by two gives $36=v^2+3w^2$.
**Factor before solving.** Rearrange each equation to put the change of the light cart on the left.
= 6-v=3w
= (6-v)(6+v)=3w^2
For a collision with a nonzero impulse we can divide the second equation by the first. Then $6+v=w$. Substitution into the momentum equation gives $6=v+3(6+v)$, hence $v=-3.0$ m/s and $w=+3.0$ m/s.
The light cart rebounds to the left and the heavy cart moves right. Their separation grows at 6.0 m/s, the original closing speed. The final energies $4.5+13.5=18$ J match the initial 18 J.
? A 2 kg cart at 3 m/s hits a stationary 1 kg cart and they stick. How much kinetic energy changes form? | Initial momentum is 6 kg·m/s, so the combined speed is 2 m/s. The energy changes from $\tfrac12(2)(3^2)=9$ J to $\tfrac12(3)(2^2)=6$ J. The remaining 3 J has gone into other forms.

# Designing a collision experiment
A pair of magnetic carts appears to bounce elastically. How would you distinguish a small energy loss from scatter in the speed measurements?
^ Testing whether two measurements agree
Suppose a momentum estimate is $1.20\pm0.04$ kg·m/s before an event and $1.14\pm0.03$ kg·m/s afterward. If the stated uncertainties are bounds, the intervals overlap from 1.16 to 1.17. Subtract the most extreme pairs to bound the change.
= \Delta p_{\min}=1.11-1.24=-0.13
= \Delta p_{\max}=1.17-1.16=+0.01
Zero is inside that interval. These measurements are consistent with no change, though a small loss is also possible. This interval method uses worst-case limits. A statistical uncertainty such as a standard deviation needs its own interpretation.
## Measure enough to test two claims
Measure both masses including flags and attachments. Level the track and check whether an isolated cart coasts at nearly constant speed. Use calibrated video or two bidirectional motion sensors. Mark one coordinate direction as positive for both carts. A sensor facing the other way may report the opposite sign.
Fit straight lines to position versus time just before and just after contact. Use the four slopes as signed velocities. Avoid fitting through the curved contact interval. Calculate total $P$ and total $K$ on each side. A stationary target before impact simplifies the first trial but other incoming velocities test whether the result generalizes.
## Let a graph reveal systematic effects
Across many trials vary the starting speed. Plot $P_f$ vertically against $P_i$ horizontally. Conservation predicts slope 1 and intercept 0, including for carts that stick. Separately plot $K_f$ versus $K_i$. A slope near 1 with negligible intercept supports an elastic model, while a consistent shortfall suggests conversion to other energy forms.
If total initial momentum is near zero, dividing by that tiny number produces unstable percentage changes. Compare the absolute difference with estimated uncertainty or a typical single-cart momentum instead. Squaring a speed makes kinetic energy especially sensitive to speed uncertainty. A 2 percent change in speed changes its square by about 4 percent.
## Check a trial
Two 0.50 kg carts initially move at $+1.20$ and zero m/s, then leave at $+0.06$ and $+1.13$ m/s. Momentum changes from 0.600 to 0.595 kg·m/s. Kinetic energy changes from 0.360 to about 0.320 J. The small momentum discrepancy and larger energy deficit deserve separate uncertainty comparisons.
## Put bounds on the two changes
Suppose each nonzero velocity in that trial is uncertain by 0.01 m/s, with negligible mass error and a target known to start at rest. The largest possible increase in momentum uses the largest two final speeds and the smallest initial speed. The smallest change uses the reverse choices.
= \Delta P_{\rm high}=0.50(0.07+1.14-1.19)
= \Delta P_{\rm low}=0.50(0.05+1.12-1.21)
The range runs from $-0.020$ to $+0.010$ kg·m/s, so a zero change fits. Repeat the calculation for energy by squaring each speed before combining the terms. Even the upper bound $\tfrac14(0.07^2+1.14^2-1.19^2)$ is about $-0.028$ J. Under the stated bounds the energy shortfall is larger than measurement uncertainty can explain.
~ impactBounds
These are extreme bounds. A shared calibration error would move readings together, so opposite errors in the initial and final readings might be impossible. State which errors are shared when interpreting the result.
@ Decide whether a discrepancy is significant
A 0.50 kg cart moving at $1.20\pm0.02$ m/s sticks to an identical stationary cart. Their common speed is $0.58\pm0.02$ m/s. Neglect mass uncertainty and treat the quoted ranges as bounds. Can the readings support conservation of momentum? Could this collision be elastic?
Calculate the smallest and largest totals compatible with each speed range. Compare momentum ranges and kinetic energy ranges separately.
**Bracket the momenta.** The initial speed lies between 1.18 and 1.22 m/s. Initially only one cart moves. Afterward 1.00 kg is moving at between 0.56 and 0.60 m/s.
= 0.59\le p_i\le0.61,\qquad 0.56\le p_f\le0.60
These intervals in kg·m/s overlap from 0.59 through 0.60. An equal total momentum before and after is compatible with the readings. The central estimates alone differ by 0.02 kg·m/s.
**Give elasticity its best chance.** Compare the smallest possible incoming energy with the largest possible outgoing energy.
= K_{i,\min}=\tfrac12(0.50)(1.18)^2\approx0.348\ \mathrm J
= K_{f,\max}=\tfrac12(1.00)(0.60)^2=0.180\ \mathrm J
Even at these extremes, at least 0.168 J leaves translational motion. The data rule out an elastic collision under the stated bounds. To reduce the uncertainty, use a longer calibrated video track on each side while checking that the carts coast steadily.
? A sensor systematically reports all velocities 10 percent too high. Can your momentum graph still have slope 1? | Yes. Every initial and final momentum is multiplied by the same 1.10, so their ratio can remain one. Repetition reduces random scatter but cannot uncover this common scale error. Check the sensor against a known distance and an independent time measurement.
`);

addLessons('physics-1', 5, String.raw`
# Angles, angular speed and angular acceleration
Two riders on a carousel finish a turn at the same time. The outer rider travels farther. To describe the whole rigid platform with a single coordinate, mark a line from its axle to its rim and measure the angle that line sweeps.
^ Keeping track of complete turns
A hand on a clock can return to its original direction after moving through one or several revolutions. To describe how much it actually rotated, record complete turns before converting the remaining angle. One turn is $360^\circ$ or $2\pi$ radians.
Take a wheel that makes two counterclockwise turns and then turns clockwise by $90^\circ$. With counterclockwise positive, add the signed changes.
= \Delta\theta=2(2\pi)-\frac{\pi}{2}=\frac{7\pi}{2}
Its final direction is also reached by a clockwise quarter turn alone. Its total angular distance traveled counts both pieces positively and equals $9\pi/2$ rad.
## Why measure in radians?
Draw a circle of radius $r$. An arc of length $s$ takes up a fraction $s/(2\pi r)$ of the circumference. Multiplying that fraction by $2\pi$ defines the angle in radians. A full revolution measures $2\pi$ rad, a half-turn $\pi$ rad and a quarter-turn $\pi/2$ rad.
= \Delta\theta=\frac{s}{r},\qquad s=r\Delta\theta
For signed arc displacement choose counterclockwise as positive when viewed from one specified side. A clockwise quarter-turn gives $-\pi/2$ rad. Count whole turns too. A wheel can return to the same orientation after turning through $6\pi$ rad.
~ radians
A degree is $1/360$ of a revolution. Multiply a number in degrees by $2\pi/360=\pi/180$ to convert it to radians. On a wheel of radius 2 m, a $90^\circ$ turn corresponds to $2(\pi/2)=\pi$ meters of arc. Substituting the number 90 directly into $r\Delta\theta$ would give 180 m, more than fourteen times the whole circumference.
## Measure the rotation
Average angular velocity is $\Delta\theta/\Delta t$. A tangent on an angle–time graph gives instantaneous angular velocity $\omega$. Average angular acceleration is $\Delta\omega/\Delta t$. A tangent on the $\omega$ graph gives instantaneous $\alpha$. The signed area under that same graph is the angle swept.
For steady rotation one turn takes a period $T$. The frequency $f=1/T$ counts turns per second, in hertz (Hz). The angular speed is $2\pi f$. A turntable at 45 revolutions per minute makes $45/60$ revolutions per second and moves through about 4.71 radians each second.
## Let angular velocity change steadily
A straight $\omega$ versus time graph has slope $\alpha$. Its area is a rectangle plus a triangle. Substituting the time from the first relation into the second eliminates time, exactly as for a cart.
= \omega_f=\omega_i+\alpha t
= \Delta\theta=\omega_i t+\tfrac12\alpha t^2
= \omega_f^2=\omega_i^2+2\alpha\Delta\theta
For a fan slowing from 12 rad/s to zero in 4 s at a steady rate, $\alpha=-3$ rad/s². Its average angular velocity is 6 rad/s, so the blades sweep 24 radians, about 3.82 turns, before stopping.
## Count a reversal correctly
Let $\omega$ start at $+6$ rad/s and fall at $2$ rad/s each second for 5 seconds. A straight line on the angular-velocity graph crosses zero at 3 s, then reaches $-4$ rad/s. The two triangular areas give $+9$ rad and $-4$ rad. The net angle is $+5$ rad while the total angle traveled is 13 rad. A mark at radius 0.10 m travels $0.10(13)=1.3$ m along its circular track.
@ Read a wheel’s braking record
A wheel spins clockwise at 180 revolutions per minute and comes to rest at a constant rate in 4.0 s. Use counterclockwise as positive. Find the angular acceleration, the signed displacement and the number of turns.
Convert revolutions per minute into radians per second. Draw the angular velocity graph entirely on the correct side of the time axis.
**Convert with signs.** Clockwise is negative. There are 60 seconds in a minute and $2\pi$ radians in each complete turn.
= \omega_i=-\frac{180}{60}(2\pi)=-6\pi\ \mathrm{rad/s}
**Use the slope.** The graph climbs toward zero. Its positive slope means the angular acceleration points opposite the existing rotation.
= \alpha=\frac{0-(-6\pi)}{4}=\frac{3\pi}{2}\ \mathrm{rad/s^2}
**Use the area.** The angular velocity graph is triangular because the braking rate stays constant. Its area is negative because all the rotation is clockwise.
= \Delta\theta=-\tfrac12(4)(6\pi)=-12\pi\ \mathrm{rad}
Divide the magnitude by $2\pi$ radians per turn to obtain **six clockwise turns**. A wheel coasting at its initial rate of three turns per second would have turned twelve times in four seconds. Uniform slowing halves that result.
? A wheel has negative angular velocity and positive angular acceleration. What happens to its speed? | They point in opposite rotational senses. The magnitude of angular velocity initially falls. If positive acceleration persists through zero, the wheel reverses and its speed then increases.

# Connecting the rim to the axle
A small mark near a bicycle wheel’s rim can travel quickly even while the axle stays in place. Its velocity changes for two different reasons. The tangent can rotate and the speed along that tangent can change.
^ Adding perpendicular accelerations
Two accelerations of 3 and 4 m/s² could add to 7 or partially cancel to give 1 if they were collinear. For an inward component and a tangential component, the directions differ by a right angle. Slide the arrows head to tail. The resultant is the hypotenuse.
= a=\sqrt{a_r^2+a_t^2}
With 3 m/s² inward and 4 m/s² forward along the tangent, the magnitude is 5 m/s². The angle from the inward direction toward the forward tangent is $\tan^{-1}(4/3)$. If the tangential component reverses, the arrow tilts the other way while its length stays 5.
## From arc length to tangential speed
Fix the axle. For a point a constant distance $r$ from it, divide $s=r\Delta\theta$ by elapsed time and shrink the interval. Repeat for the change in tangential velocity along the direction of travel.
= v_t=r\omega,\qquad a_t=r\alpha
These signed quantities use a local tangent pointing in the direction of increasing angle. Every part of the rigid wheel shares $\omega$ and $\alpha$. A mark twice as far from the axle has twice the tangential speed and twice the tangential acceleration. Keep radians in these formulas.
## Changing direction adds an inward acceleration
Draw two equal-speed velocity arrows separated by a small angular change. The triangle formed by their tips has the same small angle as the triangle of the radius vectors. Its short side is approximately $v\Delta\theta$. Dividing by the short time gives inward acceleration $v|\omega|$.
= a_r=\frac{v^2}{r}=r\omega^2,\qquad |\vec a|=\sqrt{a_t^2+a_r^2}
The first expression gives a positive inward magnitude. This part of the acceleration is present even at constant speed. The two perpendicular components add as vectors.
## Work a two-component example
A point 0.25 m from a fixed axle has $\omega=4$ rad/s and $\alpha=-12$ rad/s². Its speed is 1 m/s. Its tangential acceleration is $-3$ m/s² while its inward acceleration is 4 m/s². Together they give 5 m/s², angled back from the inward direction. Only the tangential part changes speed at that instant.
~ rimAcceleration
The angle of the total acceleration from the inward radius has tangent $|a_t|/a_r$. In this example it is $\tan^{-1}(3/4)\approx37^\circ$ toward the backward tangent. If the wheel stops for an instant while the same angular acceleration continues, the inward part falls to zero because the velocity has vanished. The tangential part remains and starts the point moving the opposite way.
## Follow a belt between wheels
For two pulleys linked by a taut belt that does not slip, the rim speeds match the belt speed. Thus $r_1|\omega_1|=r_2|\omega_2|$. A small drive pulley turning a larger wheel reduces angular speed. For gears in direct contact the rotation senses are opposite.
Follow a short segment of the belt for one second. The length that peels off one rim must wind onto the other. Their distances along the rims are equal, so their angular displacements are inversely proportional to radius. Repeating that argument for a changing belt speed gives equal tangential acceleration magnitudes. The inward accelerations can differ because $a_r=v^2/r$ depends on radius even at equal speed.
@ Two pulleys joined by a belt
A belt connects wheels of radii 4.0 cm and 12 cm without slipping. At one instant the small wheel has angular speed 15 rad/s increasing at 6.0 rad/s². Find the larger wheel’s angular speed and angular acceleration magnitude. Which rim has the larger inward acceleration?
In a given time the same length of belt passes each wheel. Set the distances through which the two rims move equal, even though the angles differ.
**Compare arcs.** For a short movement, $r_s\Delta\theta_s=r_L\Delta\theta_L$ using positive angle magnitudes. Divide by elapsed time to match the rim speeds. The radius ratio is $1/3$, so
= \omega_L=\frac{r_s}{r_L}\omega_s=5.0\ \mathrm{rad/s}
The same relation holds for a change in angular speed. Dividing that change by time gives $\alpha_L=(r_s/r_L)\alpha_s=2.0$ rad/s². Both rims have tangential acceleration $0.040(6.0)=0.24$ m/s².
**Separate turning from speeding up.** The common speed is $v=0.040(15)=0.60$ m/s. Each point on a rim continually changes direction, with inward acceleration $v^2/r$.
= a_{r,s}=\frac{0.60^2}{0.040}=9.0\ \mathrm{m/s^2}
= a_{r,L}=\frac{0.60^2}{0.12}=3.0\ \mathrm{m/s^2}
The smaller rim turns the same speed through a tighter curve. Its inward acceleration is three times larger.
? A disk doubles its steady angular speed. What changes for a point at the rim? | Tangential speed doubles because it is proportional to $|\omega|$. Inward acceleration quadruples because it depends on $\omega^2$. Tangential acceleration is again zero once the new speed is steady.

# Torque and the line of action
Try opening a door by pushing toward the hinge. Then push perpendicular to the door at the same spot. The second push turns the door effectively because it has a component along the circular motion of the handle.
^ Choosing sine or cosine for a lever arm
Imagine dropping a perpendicular from a pivot to the infinite straight line containing the force arrow. The pivot, the foot of that perpendicular and the application point form a right triangle. The pivot-to-application distance $r$ is its hypotenuse.
If the force makes an obtuse angle of $150^\circ$ with the radius, the triangle uses the acute angle $30^\circ$.
= \sin150^\circ=\sin30^\circ=\tfrac12
The perpendicular distance is therefore $r/2$. If an angle is instead measured from the perpendicular direction, use $\sin(90^\circ-\phi)=\cos\phi$. The length calculation is separate from the clockwise or counterclockwise sign.
## Identify the turning part of a force
Pick the axis first. Draw a radius vector $\vec r$ from that axis to where the force acts. Resolve the force into a component along the radius and a component tangent to the circle. Only the tangential part can change the speed around the axis. If $\phi$ is the angle between $\vec r$ and $\vec F$, the tangential magnitude is $F\sin\phi$ for $0\leq\phi\leq180^\circ$.
A small rotation $\Delta\theta$ moves the point through approximately $r\Delta\theta$ along the tangent. The work is approximately $F_t r\Delta\theta$. The factor multiplying angle measures the turning effect. We call it **torque**.
= |\tau|=rF\sin\phi=F d_\perp
Extend the force arrow to form a straight line. Drop the shortest segment from the pivot to this line. Its length $d_\perp=r\sin\phi$ is the lever arm. You may use a perpendicular force component or a perpendicular distance. Applying the sine twice counts the same projection twice.
~ torque
## Give the torque a sign
Imagine what each force alone would do to a stationary rod. Assign counterclockwise turns a plus sign and clockwise turns a minus sign. A force whose line of action crosses the pivot has zero torque about that pivot. The force can still move the entire object if the pivot is free.
For a horizontal rod, a 10 N downward force 0.30 m right of the pivot produces $-3.0$ N·m. A 6 N downward force 0.40 m left of the pivot contributes $+2.4$ N·m. The net torque is $-0.60$ N·m.
> Use N·m for torque. Work and torque share units, but work measures energy transfer and torque carries a sense of rotation about a chosen axis.
## Change the pivot and check the answer
Consider a 20 N force pointing up at the right end of a 1 m horizontal rod. Its torque is $+20$ N·m about the left end and $+10$ N·m about the middle. Now add a 20 N downward force at the left end. About the left end that second force contributes zero. About the middle it adds $+10$ N·m.
The pair gives the same $+20$ N·m total about either point. This pair of separated, equal and opposite forces is a **couple**. Shifting the pivot changes both lever arms but the torque changes cancel because the total force vanishes. The pair can start a rod rotating while leaving its center of mass at rest.
@ A wrench with an offset handle
A wrench pivots about a bolt. Its handle ends 0.30 m to the right and 0.10 m above the bolt. A hand applies a force of 20 N right and 50 N down at that point. Find the torque and the direction of rotation it favors.
Treat the two force components separately. For a horizontal force, the perpendicular distance from the bolt to the force line is vertical.
**Trace each line of action.** A downward force on the right of the bolt tends to rotate the wrench clockwise. Its perpendicular arm is the 0.30 m horizontal offset. The force to the right acts above the bolt and also favors clockwise rotation, with a 0.10 m arm.
**Assign counterclockwise a positive sign.** Add the torques, keeping each component paired with its perpendicular distance.
= \tau=(0.30)(-50)-(0.10)(20)
= \tau=-17\ \mathrm{N\,m}
The torque is **17 N·m clockwise**. The component method generalizes to $\tau=xF_y-yF_x$. As a check, a force pointing straight along the line from bolt to hand would give $xF_y=yF_x$ and therefore no torque. That is exactly what a zero perpendicular distance predicts.
? A 20 N pull acts at $30^\circ$ to a 0.50 m wrench. How far out would a perpendicular 20 N pull need to act to give the same torque? | The original lever arm is $0.50\sin30^\circ=0.25$ m. Its torque magnitude is 5 N·m. The perpendicular pull needs a radius of 0.25 m, with the pull oriented to retain the same sign.

# Rotational inertia and mass distribution
Hold a broom near its middle and twist it end over end. Now grip it near an end and try the same angular acceleration. The mass is unchanged, yet the second motion takes more torque. The distances of the pieces from the axis matter.
^ Understanding a sum of squares
The symbol $\sum$ tells you to evaluate a term for each listed item and add the results. For two masses at distances 0.10 m and 0.30 m from an axis, both with mass 2 kg, the sum is
= \sum_i m_i r_i^2=2(0.10)^2+2(0.30)^2
The terms are 0.02 and 0.18 kg·m². The farther mass contributes nine times as much, although the distances differ by a factor of three. Replacing both distances by their average, 0.20 m, would give 0.16 kg·m² instead of 0.20. Square first, then add.
## Build the rotational inertia from particles
Imagine a point of mass $m$ fixed a distance $r$ from a light axle. Its tangential acceleration is $r\alpha$. The required net tangential force is $mr\alpha$. Multiplying by the lever arm gives a torque $mr^2\alpha$. One factor of $r$ describes the larger acceleration and the other the turning effect of that force.
A rigid body is a collection of such pieces sharing a common angular acceleration. Add the coefficients to define the moment of inertia, often called **rotational inertia**.
= I=\sum_i m_i r_i^2
Use the perpendicular distance to the axis. The unit is kg·m². A 2 kg mass at 0.30 m contributes $2(0.30)^2=0.18$ kg·m². Moving it to 0.60 m multiplies its contribution by four.
## Compare objects and axes
For a thin hoop about its central symmetry axis all pieces are at $R$, so $I=MR^2$. A uniform solid disk has mass at smaller radii too. Its value is $\tfrac12 MR^2$. A uniform solid sphere about a diameter has $\tfrac25 MR^2$. Rank unfamiliar objects first by considering where their mass lies.
## Derive the disk result without calculus
Draw many concentric rings of equal **area** in a uniform disk. The area inside radius $r$ is $\pi r^2$. Equal increments of area therefore correspond to equal increments of $r^2$. Because the disk is uniform, each thin ring carries the same mass.
As the rings become thinner, the values of $r^2$ for equal masses are evenly distributed from 0 to $R^2$. Pair rings from opposite ends of this list. Each pair has mean squared radius $R^2/2$. Multiplying that average by the total mass gives $I=MR^2/2$. Averaging the radius first and then squaring would lose the extra weight given to the outer material.
## Move the rotation axis
For a uniform rod, most of the mass lies farther from an axis through an end than from a parallel one through its center. In general, shifting an axis a distance $d$ from the center-of-mass axis adds $Md^2$. To see why, expand the square of each shifted distance in coordinates. Terms linear in a coordinate sum to zero because the origin was the center of mass.
= I_{\mathrm{parallel}}=I_{\mathrm{cm}}+Md^2
For an axis shifted along $x$ the squared distance changes from $x_i^2+y_i^2$ to $(x_i-d)^2+y_i^2$. Each particle’s change in inertia is $m_i(d^2-2dx_i)$. Summing gives $Md^2-2d\sum_i m_ix_i$. The final sum is zero since $x_{\rm cm}=0$. The two axes must be parallel and the original axis must pass through the center of mass.
For a rod of length $L$ rotating perpendicular to its length this gives $ML^2/12+M(L/2)^2=ML^2/3$ at the end.
~ shiftAxis
## Derive the center value for a thin rod
Call the unknown central inertia $I$. Cut the uniform rod mentally into two equal halves. Each half about its own center has inertia $I/8$ because every mass is halved and every distance is halved. Its center is $L/4$ from the original axis. Shift the two halves back to that axis and add.
= I=2\left[\frac I8+\frac M2\left(\frac L4\right)^2\right]
Subtracting $I/4$ gives $3I/4=ML^2/16$, hence $I=ML^2/12$. Here the shape stayed the same under rescaling, which is what allowed us to express each smaller inertia in terms of $I$.
@ Move the axle on a wheel with a rim
A uniform 2.0 kg disk of radius 0.30 m has a thin 1.0 kg hoop fixed around its edge. Find the rotational inertia about a perpendicular axis through the center and about a parallel axis through a point on the rim.
The disk and hoop share a center of mass. First add their contributions about that common axis. Then shift the whole object.
**Build the central inertia.** Each piece of the hoop sits at the full radius. Much of the disk lies closer in, giving it a mean squared distance of $R^2/2$. Add the two values because the torque needed to accelerate every piece adds.
= I_c=\tfrac12 M_dR^2+M_hR^2
= I_c={(1.0+1.0)(0.30)^2}=0.18\ \mathrm{kg\,m^2}
The lighter hoop contributes exactly as much as the heavier disk.
**Shift the axis by one radius.** The combined mass is 3.0 kg. For axes parallel to the central axis, the added inertia equals the total mass times the square of the shift.
= I_{\rm rim}=I_c+(M_d+M_h)R^2
= I_{\rm rim}={0.18+3.0(0.30)^2}=0.45\ \mathrm{kg\,m^2}
A few pieces now lie close to the pivot, but others are nearly two radii away. Squared distances give those far pieces a large influence. The same net torque now gives $0.18/0.45=0.40$ times the original angular acceleration.
? Two 1 kg beads sit at opposite ends of a light 1 m rod. Compare the inertia about the center and about one end, with axes perpendicular to the rod. | About the center, $I=2(1)(0.5)^2=0.50$ kg·m². About one end, one bead contributes zero and the other contributes $1(1)^2=1.0$ kg·m². Symmetry cancels the first moments about the center, but the squared distances add.

# Equilibrium of an extended body
Balance a meterstick on one finger. It can have zero net vertical force yet begin to rotate if the finger is off center. An extended body gives us two independent questions. Does its center of mass accelerate? Does its angular velocity change?
^ Solving two balance equations
Two supports are 5 m apart. A 100 N downward load lies 2 m from the left support on a light beam. If the upward forces are $A$ and $B$, vertical balance gives $A+B=100$ in newtons. This single equation allows many pairs of values.
Balance moments around the left support. Its own lever arm is zero, leaving a second equation involving just $B$.
= 5B=2(100),\qquad B=40\ \mathrm N
Substitution gives $A=60$ N. The nearer support carries more. Taking moments about the right end checks the result independently because $5(60)=3(100)$.
## Impose both conditions
For a rigid body at rest to remain at rest, acceleration and angular acceleration must vanish. In a plane, write
= \sum F_x=0,\qquad \sum F_y=0,\qquad \sum\tau=0.
The same equations describe a body translating at constant velocity without changing its rotation. Static equilibrium additionally requires initial rest. A pair of equal, opposite, parallel forces on different lines can have zero resultant force and a nonzero torque.
## Pick a pivot that removes an unknown
A uniform horizontal 4.0 m beam weighing 120 N rests on supports at both ends. A 200 N student stands 1.0 m from the left end. Draw upward reactions $N_L$ and $N_R$, place the beam’s weight at 2.0 m, and draw the student’s downward force at 1.0 m.
In a uniform gravitational field each bit of beam contributes torque according to its horizontal distance. The sum equals the total weight times the horizontal distance to the center of mass. That justifies the single weight arrow.
Take torques about the left end. The force there contributes zero. Using counterclockwise as positive,
= 4N_R-2(120)-1(200)=0,\qquad N_R=110\ \mathrm N.
Upward force balance gives $N_L=320-110=210$ N. The closer support carries more of the student’s load. Taking moments about the right end independently checks both answers.
~ support
## Recognize the start of tipping
A support can push up while in contact. If a calculation requires a negative upward normal force, the object would have already lifted away in the absence of a clamp. At the tipping threshold that force just reaches zero. Take moments about the last edge still touching the ground. An object supported by gravity and contact alone can balance when the vertical through its center of mass falls within its support area.
## Will a box slide or tip first?
Push horizontally at height $h$ on a box of weight $W$ and base width $b$. Its center of mass is above the center of the base. Before motion, the floor supplies friction equal to the push $F$ and a total normal force $W$. As the push grows, the center of the upward contact force shifts toward the far edge.
At impending tipping, take torques about that edge. The floor forces have zero lever arm there. Balance $Fh=Wb/2$ to get $F_{\rm tip}=Wb/(2h)$. Sliding starts at $F_{\rm slide}=\mu_sW$. The lower threshold determines which happens first. Raising the point of application lowers the tipping threshold, even though the horizontal force needed for sliding stays the same.
@ How far can a load move before tipping?
A uniform 4.0 m plank weighs 200 N. It rests on two narrow supports 0.50 m and 3.0 m from its left end. A 400 N load slides slowly to the right, starting at the middle. Find the load position at which the plank begins to tip.
At the threshold the left support just loses contact. Take moments about the support that still touches the plank.
**Identify the pivot.** A support underneath can only push upward. As the load moves right, the left support carries less. Its force reaches zero when the entire 600 N load is carried by the right support.
**Balance the remaining torques.** The plank’s weight acts at the 2.0 m mark, 1.0 m to the left of the pivot. It supplies 200 N·m counterclockwise. Let $x$ be the distance of the sliding load from the left end. Its clockwise moment is $400(x-3.0)$ in SI units.
= 200(3.0-2.0)=400(x-3.0)
= x=3.50\ \mathrm m
Beyond this mark the load wins, turning the plank clockwise. As a separate check, the combined center of mass at the threshold has coordinate $[200(2.0)+400(3.50)]/600=3.0$ m. Its vertical line passes exactly through the last support.
? A 300 N person stands 2 m left of a seesaw’s pivot. The board balances alone. Where must a 400 N person sit? | The first person produces $+600$ N·m. The other person must produce $-600$ N·m, so the distance is $600/400=1.5$ m to the right. The pivot also supplies an upward force equal to the combined weight of both people and board.

# Newton’s rotational law and massive pulleys
When a string unwinds from a wheel, a falling mass both speeds up and sets the wheel spinning. The same contact force enters two equations. Connecting them explains why a heavy pulley changes the fall time.
^ Substituting a constraint and tracking units
If a taut rope leaves a drum without sliding, its length change and the drum’s angle satisfy $s=R\theta$. During the same interval the rim and rope have matching tangential acceleration, $a=R\alpha$. Replace $\alpha$ with $a/R$ in a torque equation such as $TR=I\alpha$.
= TR=I\frac aR,\qquad T=\frac I{R^2}a
One factor of $R$ comes from converting angular acceleration and the other from the moment arm. The combination $I/R^2$ has units of kilograms. If a calculation produces $I/R$ as the coefficient of linear acceleration in a force equation, one radius is missing.
## Sum torque about a fixed axle
Each small piece of a rigid body has tangential acceleration $r_i\alpha$. Summing its tangential force times its radius gives $\sum m_i r_i^2\alpha$. Internal action–reaction pairs along the lines between pieces make canceling torques. For a rigid body with constant inertia on a fixed axis,
= \sum\tau_{\mathrm{ext}}=I\alpha.
This relation also works about the moving center of mass for planar rotation. A nonzero torque determines angular acceleration. Whether the wheel speeds up depends on the sign of its existing angular velocity.
## Link translation and rotation
A mass $m$ descends as a light string unwraps without slipping from a fixed wheel of radius $R$ and inertia $I$. Neglect axle friction. Choose downward and unwinding as positive. Draw the hanging mass by itself first. Then draw the wheel. The axle force and wheel’s weight have zero torque about the axle.
= mg-T=ma,\qquad TR=I\alpha,\qquad a=R\alpha
Eliminate $\alpha$ to get $T=Ia/R^2$. Substituting gives
= a=\frac{mg}{m+I/R^2}.
The wheel contributes an effective resistance to acceleration with units of mass. As $I$ tends to zero, the mass approaches free fall. Large $I$ makes tension approach $mg$. A solid disk of mass 2 kg lifted into this setup with a 1 kg hanger gives $I/R^2=1$ kg, so $a=g/2$.
## Put masses on both sides
With masses $m_2>m_1$, draw separate tensions. The descending side obeys $m_2g-T_2=m_2a$, the ascending side $T_1-m_1g=m_1a$. The difference in tensions accelerates the pulley.
= (T_2-T_1)R=I\frac aR
Add the equations for both masses. On the left the tension terms combine to $-(T_2-T_1)$. Substitute $T_2-T_1=Ia/R^2$ from the pulley equation. Moving this term to the right exposes the extra inertia the hanging masses must accelerate.
= a=\frac{(m_2-m_1)g}{m_1+m_2+I/R^2}
~ pulley
The units of $I/R^2$ are kilograms. For a uniform disk of fixed mass $M$, $I=MR^2/2$, so the extra term is always $M/2$ if the string wraps around the rim. Winding the string on a smaller hub of the **same** disk changes the lever arm without changing the disk’s inertia. This time the denominator increases and the falling mass slows its rate of acceleration.
@ Find both tensions on a heavy pulley
Masses of 2.0 kg and 4.0 kg hang at opposite ends of a light string over a uniform 4.0 kg disk pulley of radius 0.20 m. The axle is frictionless and the string does not slip. Find the acceleration and both tensions. Use $g=10\ \mathrm{m/s^2}$.
Write down one force equation per mass. The difference of the two tensions provides the pulley torque. Keep that difference until you use the rotation equation.
**Assign compatible directions.** Take the heavy mass’s downward motion and the light mass’s upward motion as positive along the string. Let $T_H$ and $T_L$ be the respective tensions. In SI units,
= 40-T_H=4a,\qquad T_L-20=2a
**Connect the pulley.** The disk has $I=\tfrac12 MR^2=0.080$ kg·m². The rim must have tangential acceleration $a$, so $\alpha=a/R$. Torque about the axle gives
= (T_H-T_L)R=I\frac aR
Thus $T_H-T_L=(I/R^2)a=2a$ in SI units. Add the two mass equations to get $20-(T_H-T_L)=6a$. Substitution leaves $20=8a$, or $a=2.5$ m/s².
Return to the individual equations. The heavy side carries **30 N** and the light side **25 N**. Their difference times 0.20 m gives 1.0 N·m. Dividing by $I$ yields 12.5 rad/s², consistent with $a/R$.
? Why would equal string tensions be inconsistent with an accelerating massive pulley on a frictionless axle? | Equal tensions with equal lever arms produce equal and opposite torques. With no other axle torque, $I\alpha=0$ implies $\alpha=0$ for finite nonzero inertia. The no-slip constraint would then require zero linear acceleration too.

# Measuring an unknown rotational inertia
A student says doubling the hanging mass must double a pulley’s angular acceleration. Design a test that separates applied torque from other effects and shows what the student overlooked.
^ Getting a slope when the intercept is nonzero
Suppose a straight fit goes through $(2,0.34)$ and $(6,0.82)$, with angular acceleration in rad/s² horizontally and applied torque in N·m vertically. Find the change in torque per change in acceleration.
= m=\frac{0.82-0.34}{6-2}=0.12
Substitute either point into $y=mx+b$. The first gives $b=0.34-0.12(2)=0.10$ N·m. Dividing $0.34$ by 2 alone would give 0.17 and would attribute the entire offset to the slope. For experimental data, choose two well-separated points on the fitted line.
## Collect angular acceleration
Choose a single winding radius $R$. Measure it to the center of the thread and avoid wrapping a second layer. Mark the wheel and record a side view with a visible time reference. Count complete revolutions as well as the final fraction. Convert to radians.
Release the wheel from rest without a push. If torque is nearly constant, $\theta-\theta_0=\frac12\alpha t^2$. Plot angular displacement against $t^2$. Twice the best-fit slope gives $\alpha$. A second approach uses the distance $h$ descended during time $t$, giving $a=2h/t^2$ and $\alpha=a/R$. Check that the thread does not slip by comparing its travel with $R\Delta\theta$.
## Infer the actual applied torque
Gravity acts on the hanger. The string pulls the wheel. For a hanger accelerating downward, $T=m(g-a)$ is smaller than $mg$. Using $mgR$ as the applied wheel torque would count the part that accelerates the hanger too.
Vary the hanging mass over several trials. If the axle exerts an approximately constant opposing torque of magnitude $\tau_f$, torque balance during unwinding gives
= m(g-R\alpha)R=I\alpha+\tau_f.
Plot the measured string torque vertically against $\alpha$ horizontally. The slope is $I$ and the vertical intercept is $\tau_f$. For points $(2,0.07)$ and $(6,0.15)$ in SI units on the fitted line, $I=0.08/4=0.020$ kg·m² and $\tau_f=0.03$ N·m.
~ axleFit
The slope uses a **change** in torque. Taking two trials gives $\tau_2-\tau_1=I(\alpha_2-\alpha_1)$ because the axle loss is the same in each. Dividing a single torque by its acceleration instead gives $I+\tau_f/\alpha$. The extra term is especially large for small measured accelerations.
## Evaluate the model
Repeat runs for each mass. Scatter estimates random variation. A curve in the residuals could suggest that friction changes with speed or that the effective radius changes. Very short fall times make reaction-time errors large, so use several frames and a best-fit line. Adjusting a mass changes both the driving force and how much material must accelerate.
To test the original doubling claim even with no axle friction, use $\alpha=mgR/(I+mR^2)$. Replacing $m$ by $2m$ changes the acceleration by a factor
= \frac{\alpha(2m)}{\alpha(m)}=2\frac{I+mR^2}{I+2mR^2}.
The factor is between one and two for positive inertia and mass. A small hanger on a wheel of large inertia nearly obeys the claim. A very heavy hanger is already falling close to $g$, so adding more mass has little effect.
@ Use a coast-down trial to measure axle friction
A 0.20 kg hanger drops 1.0 m in 2.0 s from rest while turning a wheel of radius 0.10 m. When the string comes free, the wheel slows at 1.0 rad/s². Assume constant opposing axle torque and no slip. Find the inertia and friction torque. Use $g=10\ \mathrm{m/s^2}$.
The coast-down trial gives the ratio of friction torque to inertia. Use it to remove one unknown from the driven trial.
**Use the fall to measure angular acceleration.** The hanger starts at rest, so $h=at^2/2$ gives $a=0.50$ m/s² and $\alpha=a/R=5.0$ rad/s². Gravity supplies both hanger acceleration and string tension. The tension is $m(g-a)=1.90$ N, giving a driving torque of 0.190 N·m.
**Write both rotation equations.** Choose the unwinding direction as positive. Call the friction magnitude $\tau_f$ and the measured slowing rate $b=1.0$ rad/s².
= TR-\tau_f=I\alpha
= -\tau_f=-Ib
Eliminating $\tau_f$ gives $TR=I(\alpha+b)$. We add the rates because the driving torque must overcome the slowing effect as well as produce the observed increase.
= I=\frac{0.190}{5.0+1.0}\approx0.0317\ \mathrm{kg\,m^2}
Then $\tau_f=Ib\approx0.0317$ N·m. Compare coasting rates over several speed ranges. A systematic change would challenge the assumption that one friction torque applies throughout both trials.
? What would happen if you forced the torque-versus-acceleration line through the origin despite positive axle friction? | At each positive acceleration the ratio $\tau_{\rm applied}/\alpha=I+\tau_f/\alpha$ is greater than $I$. A fit forced through zero would be too steep. The fitted slope would overestimate the inertia.
`);

addLessons('physics-1', 6, String.raw`
# Rotational kinetic energy, work and power
Watch a flywheel keep a machine moving between pushes. Each piece has ordinary kinetic energy because it moves around the shaft. Adding those energies gives a useful way to predict how much work the whole wheel can do.
^ Signed area under a torque graph
Suppose a graph has angle in radians on the horizontal axis. A torque of $+3$ N·m acts over the first 2 rad and $-2$ N·m over the next 1 rad, with the angle increasing throughout. Each rectangle has signed area equal to height times width.
= W=3(2)+(-2)(1)=4\ \mathrm J
If the motion instead goes back through that last interval with the same negative torque, its angle change is $-1$ rad and that return segment adds $+2$ J. Both the sign of the torque and the direction of the angular change matter. Convert degrees to radians before measuring an area this way.
## Add the moving pieces
At a distance $r_i$ from a fixed axis, piece $i$ moves at speed $r_i|\omega|$. Add its kinetic energy to that of every other piece. Since all pieces share $\omega$, its square factors out.
= K_{\rm rot}=\sum_i \tfrac12 m_i(r_i\omega)^2
= \tfrac12\left(\sum_i m_i r_i^2\right)\omega^2=\tfrac12 I\omega^2
The same mass distribution that requires more torque for a given angular acceleration also stores more energy at a given angular speed. At the same speed and with equal mass and radius, a hoop stores twice as much rotational energy as a solid disk.
## See how torque transfers energy
In a small turn, the force application point moves a tangential distance $r\Delta\theta$. The work of a tangential force is $F_t r\Delta\theta=\tau\Delta\theta$. For a constant torque we can combine all the small turns. For changing torque, add thin strips of signed area on a torque versus angle graph.
= W_{\rm net}=\Delta K_{\rm rot},\qquad W=\tau\Delta\theta\quad(\text{constant }\tau)
Divide the work in a short time by that time. Since angular displacement per time is angular velocity, instantaneous power is $P=\tau\omega$. A brake removes energy when the torque and rotation have opposite signs.
## Stop a flywheel
A wheel of inertia 0.50 kg·m² spins at 8 rad/s. Its initial energy is $\frac12(0.50)(8^2)=16$ J. A steady 2.0 N·m braking torque must act through $16/2=8$ rad. Its initial power is $-16$ W and approaches zero as the wheel stops. Constant torque here produces changing power.
~ flywheelBrake
Check the angle result using time. Newton’s rotational law gives $\alpha=\tau/I=-2/0.50=-4$ rad/s². Falling from 8 rad/s to zero takes 2 s. Average angular velocity during this uniform slowdown is 4 rad/s, giving the same 8 rad as the energy argument.
The average braking power is $-16/2=-8$ W. At the halfway time the wheel still has half its original speed but only a quarter of its original energy. The first second accounts for 12 J of removal and the second for just 4 J. This is also the split between the two areas under the power graph.
@ A motor that gradually reduces its torque
A wheel of inertia 0.40 kg·m² starts at 5.0 rad/s. While it turns through the next 6.0 rad, the motor’s forward torque decreases linearly with angle from 4.0 to 2.0 N·m. A constant 1.0 N·m friction torque resists the rotation. Find the final angular speed and the motor’s power at that instant.
For work, use the area under torque versus angle. For the final motor power, use the motor torque at the final angle.
**Find the two transfers.** The motor graph is a trapezoid, equivalent in area to a rectangle with the average of the endpoint heights. Axle friction contributes a negative rectangle.
= W_m=\frac{4.0+2.0}{2}(6.0)=18\ \mathrm J
= W_f=-1.0(6.0)=-6.0\ \mathrm J
**Add net work to initial energy.** With initial energy $\tfrac12(0.40)(5.0)^2=5.0$ J, the wheel finishes with 17 J.
= \omega_f=\sqrt{\frac{2K_f}{I}}=\sqrt{85}\approx9.22\ \mathrm{rad/s}
During a tiny final turn $\Delta\theta$, the motor adds approximately $\tau_m\Delta\theta$ of energy. Dividing by the elapsed time gives $P_m=\tau_m\omega$. Thus the motor delivers $2.0(9.22)\approx18.4$ W at the end. Friction removes about 9.22 W, leaving the wheel’s energy increasing at about 9.22 J/s.
? A motor doubles a wheel’s angular speed without changing its inertia. How much work must the motor do compared with the initial energy if losses are negligible? | The final energy is four times the initial energy. The motor adds the difference, $4K_i-K_i=3K_i$. Multiplying the initial energy by four would include energy already stored in the wheel.

# Angular momentum of a particle and a rigid body
A ball flying in a straight line can make a door turn if it strikes far from the hinge. Before impact its path has no circular shape. We still need a way to describe how much rotational motion it can deliver about the hinge.
^ Distance from a point to a straight path
Draw a straight path along the horizontal line $y=3$ m. Its closest point to the origin lies directly above the origin. A particle at $(4,3)$ m is 5 m from the origin, while its path misses the origin by only 3 m.
For a horizontal momentum vector and an angle $\phi$ between the radius and momentum, the right triangle gives
= r|\sin\phi|=5\left(\frac35\right)=3\ \mathrm m.
As the particle moves, $r$ and $\phi$ change together. Their product in this expression stays constant. Reverse the direction along the same path and the unsigned distance still stays at 3 m.
## Choose a reference point
Draw the position vector $\vec r$ from the reference point to the ball and the momentum arrow $\vec p=m\vec v$ at the ball. Only the momentum perpendicular to the radius can contribute to rotation about the chosen point. The signed angular momentum in a plane has magnitude
= |L|=r p\sin\phi=m v d_\perp,
where $d_\perp$ is the shortest distance from the point to the straight line of motion. Use the counterclockwise sense as positive. A ball moving right above the reference point tends to rotate clockwise, so its angular momentum is negative.
A 0.20 kg ball moving right at 10 m/s along a line 0.50 m above a hinge has $L=-1.0$ kg·m²/s. Farther along the line, $r$ and $\phi$ change, but $d_\perp$ stays the same. A path directly through the hinge would give zero angular momentum about it.
~ leverMomentum
## Resolve a general straight path
Suppose the ball is at $(x,y)$ relative to the pivot and has momentum components $(p_x,p_y)$. Treat the horizontal and vertical contributions separately. A rightward momentum above the pivot gives a clockwise contribution $-yp_x$. An upward momentum to its right gives a counterclockwise contribution $xp_y$.
= L_z=xp_y-yp_x
The subscript $z$ labels the axis out of the page. A ball at $(3,2)$ m with momentum $(4,1)$ kg·m/s has $L_z=3(1)-2(4)=-5$ kg·m²/s. The negative sign says which of the two turning effects dominates. Shifting the pivot changes these coordinates, so angular momentum always needs a reference.
## Add the pieces of a wheel
For a rigid body rotating around a fixed axis, each piece moves tangentially. Its contribution about the axis is $m_i r_i^2\omega$. Adding signed contributions gives
= L=I\omega.
This is the component about the chosen axis. Use the same axis throughout a calculation. For a translating and spinning disk in a plane, add angular momentum due to the moving center of mass to the spin about that center. Both contributions can have either sign.
## Relate torque to change
For constant $I$, multiply $\sum\tau=I\alpha$ by a time interval over which the torque is steady. This gives $\sum\tau\Delta t=I\Delta\omega=\Delta L$. More generally the signed area under a net external torque–time graph gives the change in angular momentum. The area is called angular impulse.
@ A torque reverses a spinning wheel
A wheel with $I=0.60\ \mathrm{kg\,m^2}$ is initially spinning at 4.0 rad/s counterclockwise. A clockwise net torque grows linearly from zero to 6.0 N·m over 1.0 s. Does the wheel reverse? Find its final angular velocity and the instant at which it first stops.
Compare the initial angular momentum with the signed triangular area under torque versus time. For an earlier stopping time, shrink both the width and the height of that triangle.
**Choose counterclockwise as positive.** Initial angular momentum is $I\omega_i=2.4$ kg·m²/s. The angular impulse of the whole torque pulse is negative.
= \Delta L=-\tfrac12(1.0)(6.0)=-3.0\ \mathrm{N\,m\,s}
The remaining angular momentum is $2.4-3.0=-0.60$ kg·m²/s. Dividing by inertia gives $\omega_f=-1.0$ rad/s. A reversal has occurred.
**Locate the zero.** At time $t$ in seconds the torque magnitude is $6t$ in N·m. The area accumulated by that time is a triangle with base $t$ and height $6t$.
= L(t)=2.4-\tfrac12 t(6t)=2.4-3t^2
Setting $L=0$ gives $t=\sqrt{0.80}\approx0.894$ s. Torque continues clockwise through the stop. It initially reduces the speed, then increases the speed after the reversal.
? Two equal balls travel in opposite directions on parallel lines equally far above and below a point. The upper one moves right. What is the total angular momentum? | Both motions tend to turn a wheel clockwise about the point. Each contributes $-mvd$, giving $-2mvd$. Their linear momenta cancel, even though the two angular momenta add.

# Conservation, changing shape and rotational collisions
A skater starts a spin with arms extended and then pulls them inward. The ice supplies very little torque about the vertical axis. The body changes shape, so start with the quantity controlled directly by external torque.
^ What stays fixed in an inverse relationship?
If $AB=C$ stays fixed and $A$ doubles, then $B$ halves. To see what happens to a more complicated expression such as $AB^2$, use the fixed product to eliminate one variable.
= AB^2=A\left(\frac CA\right)^2=\frac{C^2}{A}
At fixed $C$, doubling $A$ therefore halves this expression. For example, changing $(A,B)$ from $(3,4)$ to $(6,2)$ keeps the product at 12 while $AB^2$ drops from 48 to 24. This pattern lets you compare rotational energies once you know which angular momentum is conserved.
## Check the external angular impulse
Select a system and an axis fixed in an inertial frame or through the system’s center of mass. Internal torque transfers cancel for the whole system. If net external angular impulse about the axis is negligible, $L_f=L_i$. For two rigid configurations,
= I_i\omega_i=I_f\omega_f.
Pulling mass toward the axis decreases $I$. The same $L$ requires a higher angular speed. Use $\omega=L/I$ in the rotational energy expression to see what happens to energy.
= K_{\rm rot}=\frac{L^2}{2I}
If inertia halves, speed doubles and kinetic energy doubles. Muscles supply work while the arms move inward. Total energy stays conserved when the skater’s internal energy is included.
~ spin
## Capture a moving object
A lump of clay of mass $m$ moving at speed $v$ sticks to the rim of a stationary turntable of inertia $I_0$ and radius $R$. Its path is tangent to the rim. During contact the axle can exert a large impulse, so the horizontal momentum of the clay and disk together may change. The axle has zero lever arm about itself. Neglect frictional axle torque over the short impact.
= mvR=(I_0+mR^2)\omega_f
The final inertia includes the stuck clay. If the clay approaches along a line offset by $b<R$, replace $R$ with $b$ on the initial side only. Where it sticks still controls the final inertia.
## Compare energies separately
For the tangent strike the final rotational energy is $(mvR)^2/[2(I_0+mR^2)]$. Dividing by the initial $\frac12 mv^2$ gives $mR^2/(I_0+mR^2)$, less than one for a massive disk. Deformation and other internal processes receive the remaining energy.
## When the incoming object rebounds
Suppose the object leaves the rim instead of sticking. A ball approaches tangentially with angular momentum $+mvR$ and returns along the same tangent with speed $u$. Its final angular momentum is $-muR$. The turntable starts at rest, so conservation gives
= mvR=I_0\omega_f-muR
The wheel receives $mR(v+u)$ of angular momentum. It receives more than the initial angular momentum of the ball because the outgoing ball carries some in the opposite direction. Keep the ball separate in the final state. Including $mR^2$ in the wheel’s final inertia would wrongly require it to keep moving with the rim.
@ Two turntables rotating in opposite directions
Two coaxial disks have inertias 0.30 and 0.20 kg·m². They spin at $+8.0$ and $-6.0$ rad/s, respectively. Their faces touch and friction brings them to a common angular velocity. What is that velocity, and how much energy becomes internal energy? Ignore external torque.
Use signed angular velocities in the angular momentum sum. Square each angular velocity separately when calculating energy.
**Follow the angular momenta.** Friction slows the relative motion and gives the disks opposite angular impulses. The sum stays fixed. Before contact,
= L_i={0.30(8.0)+0.20(-6.0)}=1.2\ \mathrm{kg\,m^2/s}
The disks finish at a common rate, so the final momentum is $(I_1+I_2)\omega_f$. Dividing gives $\omega_f=1.2/0.50=+2.4$ rad/s. The second disk has reversed direction.
**Compare energies.** Each spinning disk contributes positive kinetic energy initially. In the final state they behave as one rotor.
= K_i={\tfrac12(0.30)(8)^2+\tfrac12(0.20)(6)^2}=13.2\ \mathrm J
= K_f=\tfrac12(0.50)(2.4)^2=1.44\ \mathrm J
The difference is **11.76 J** of internal energy in the idealized isolated system. With exactly opposite initial angular momenta, both disks would end at rest and the entire initial rotational energy would change form.
? A second identical stationary disk drops coaxially onto a spinning disk and friction eventually locks them together. What are the final speed and energy? | External angular impulse is negligible, so $I\omega_i=2I\omega_f$ and $\omega_f=\omega_i/2$. The final kinetic energy is $\tfrac12(2I)(\omega_i/2)^2=K_i/2$. Relative sliding between the disks converts the other half to internal energy.

# Rolling without slipping
Draw a dot on the tire of a moving bicycle. When the dot reaches the ground it briefly stops relative to the road. At the top it moves twice as fast as the axle. Both observations follow by superposing translation and rotation.
^ Adding velocities at the top and bottom
Take a wheel whose center moves at $(2,0)$ m/s. Relative to the center a marked point moves at speed 2 m/s. Its direction depends on where it is around the rim. At the top of a clockwise wheel its relative velocity is $(2,0)$ m/s, so the ground sees $(4,0)$ m/s.
At the right edge the relative velocity is straight down. Add corresponding components.
= (2,0)+(0,-2)=(2,-2)
The resulting speed there is $\sqrt{2^2+(-2)^2}=2\sqrt2$ m/s. At the bottom the relative velocity points left and exactly cancels the motion of the center.
## Match the velocity at the contact
Imagine the center moving right at speed $v_{\rm cm}$ and the wheel spinning clockwise. Relative to the center, the bottom point moves left at $R|\omega|$ and the top moves right at the same speed. For no sliding on a stationary road,
= v_{\rm cm}=R|\omega|,\qquad |a_{\rm cm}|=R|\alpha|
The acceleration relation refers to straight rolling along the surface. The contact point can have nonzero acceleration even when its instantaneous velocity is zero. A different bit of tire touches an instant later.
~ rim
## Add both forms of kinetic energy
Think of the motion as a common center-of-mass velocity plus the velocity of each piece relative to the center. The cross terms in the sum of kinetic energies cancel because the relative momenta sum to zero.
= K=\tfrac12 Mv_{\rm cm}^2+\tfrac12 I_{\rm cm}\omega^2
For a concrete check, divide a thin hoop into pairs of opposite pieces with equal mass $m$. Their rotation velocities relative to the center are opposites. When one piece gets faster from adding translation, the opposite piece loses exactly the same **cross term** in its speed squared. For the top and bottom pair the identity is
= (v+R\omega)^2+(v-R\omega)^2=2v^2+2R^2\omega^2.
Multiply by $m/2$. The result separates the energy due to moving the pair’s center and the energy due to its rotation. Resolving along two axes gives the same cancellation for the other pairs.
Write $I_{\rm cm}=\beta MR^2$. For pure rolling this becomes $K=\tfrac12 M(1+\beta)v_{\rm cm}^2$. Release the object from rest at height $h$ and neglect losses. The energy supplied by gravity goes into both forms.
= Mgh=\tfrac12 M(1+\beta)v^2,\qquad v=\sqrt{\frac{2gh}{1+\beta}}
A solid sphere with $\beta=2/5$ finishes faster than a uniform disk with $\beta=1/2$, which finishes faster than a hoop with $\beta=1$. For similar shapes the mass and radius cancel.
## Test the constraint
A uniform disk descends 1.5 m. Its final speed is $\sqrt{2(9.8)(1.5)/1.5}\approx4.43$ m/s. A frictionless sliding block would reach 5.42 m/s. The disk’s remaining energy is in rotation. If the disk skids, the contact condition and this speed prediction both need revision.
@ Identify a rolling object from its speed
An object rolls without slipping from rest through a vertical drop of 1.20 m. Its center reaches 4.00 m/s. Take $g=10\ \mathrm{m/s^2}$ and neglect losses. Is its mass distribution consistent with a uniform disk, a thin hoop or a uniform solid sphere? What fraction of its kinetic energy is rotational?
Write the unknown inertia as $I=\beta MR^2$. Use the contact condition to eliminate angular speed from the energy equation.
**Account for the lost height.** Static friction does no work at a stationary point of contact. The gravitational energy released therefore supplies both kinds of kinetic energy.
= Mgh=\tfrac12 Mv^2+\tfrac12 I\omega^2
A rim point moves backward relative to the center at $R\omega$ in magnitude at contact, canceling the center’s forward speed. Substitute $\omega=v/R$ in the energy equation, then divide by $Mv^2/2$.
= \frac{2gh}{v^2}=1+\beta
= \beta=\frac{2(10)(1.20)}{4.00^2}-1=0.50
That matches a **uniform disk**. The rotational contribution divided by the total is $\beta/(1+\beta)=1/3$. The measurement determines a ratio of inertia to $MR^2$, so other mass distributions with that same ratio could fit. Slipping or energy losses would invalidate this identification.
? A hoop and a disk start up the same rough incline with equal center speeds, rolling without slipping. Which rises higher? | The hoop stores more kinetic energy per unit mass at the same center speed. Setting $Mgh=\tfrac12M(1+\beta)v^2$ gives $h_{\rm hoop}=v^2/g$ and $h_{\rm disk}=3v^2/(4g)$. The hoop rises one third higher.

# The role of friction in rolling
If friction opposes sliding, why does it sometimes point forward on a wheel? Picture what the contact point would do relative to the ground if friction were removed. Static friction acts against that impending relative slip.
^ Comparing a required force with a limit
A particular motion might require a friction magnitude of $0.20mg$ while the normal force is $0.80mg$. To test whether the surface can supply it, start with the requirement that the available maximum be large enough.
= 0.20mg\le\mu_s(0.80mg)
The quantity $0.80mg$ is positive, so dividing by it leaves the inequality direction unchanged. The coefficient must satisfy $\mu_s\ge0.25$. A coefficient of 0.40 is sufficient. The force still takes the required value of $0.20mg$. A coefficient of 0.10 rules out this assumed motion and calls for a new model.
## A freely rolling disk on a slope
Release a disk from rest on an incline at angle $\theta$. Without friction, gravity accelerates its center down the slope but has no torque about the center. The bottom would slide downhill. Static friction $f$ must act uphill to spin it up. Choose downhill translation and downhill rolling as positive.
= Mg\sin\theta-f=Ma,\qquad fR=I_{\rm cm}\alpha
Substitute $\alpha=a/R$ and $I_{\rm cm}=\beta MR^2$. Then $f=\beta Ma$. Eliminate $f$ to find both observables.
= a=\frac{g\sin\theta}{1+\beta},\qquad f=\frac{\beta}{1+\beta}Mg\sin\theta
Check the maximum available friction. With $N=Mg\cos\theta$, the condition $f\leq\mu_s N$ requires $\mu_s\geq[\beta/(1+\beta)]\tan\theta$. For a disk on a $30^\circ$ slope the minimum coefficient is about 0.192. A steeper ramp may induce slipping.
~ slipThreshold
For this disk the limiting condition is $\tan\theta=3\mu_s$. With $\mu_s=0.25$, the largest possible pure-rolling angle is about $36.9^\circ$. Beyond it the upward arrow shows the friction that **would be required** for rolling. The actual force during sliding has to be calculated with a sliding-friction model.
## How can friction spin the disk without adding energy?
The point of contact is instantaneously stationary on a fixed rigid surface during pure rolling. The power delivered by that contact is zero. Its uphill force reduces the rate of increase of translational energy while its torque increases rotational energy at the same rate. The energy comes from gravity. Deforming tires and surfaces introduce real rolling resistance.
## Reverse the source of the torque
A motor gives a driven tire a clockwise torque on a level road. The bottom tends to slide backward, so the road pushes the tire forward. An undriven wheel pulled forward at the axle needs backward friction to build clockwise rotation. For steady ideal rolling on level ground without other forces, friction can be zero.
## From a slide to a roll
Launch a uniform disk along a rough horizontal surface with center speed $v_0$ and no initial spin. Sliding friction points backward. It reduces center speed by $\mu_kgt$ and supplies a clockwise torque $\mu_kMgR$. With $I=MR^2/2$, the angular acceleration magnitude is $2\mu_kg/R$. The backward rim speed relative to the center grows to $2\mu_kgt$.
The contact stops slipping when $v_0-\mu_kgt=2\mu_kgt$. This gives $t=v_0/(3\mu_kg)$ and a rolling speed $2v_0/3$. A larger coefficient shortens the sliding time. The speed at the onset of pure rolling stays the same because both changes occur faster in the same proportion.
@ Pull a wheel at its center
A horizontal 12 N pull acts to the right through the axle of a 4.0 kg uniform disk on a level floor. The disk starts from rest. What acceleration and friction force allow it to roll without slipping? What minimum static coefficient is needed? Use $g=10\ \mathrm{m/s^2}$.
Remove friction in your imagination. A pull through the center cannot spin the disk, so its lowest point would move right along the floor.
**Set the friction direction.** Static friction must act left on the disk. Call its magnitude $f$. It provides the only torque about the center and gives the clockwise spin needed for rightward rolling. Use right and clockwise as positive.
= F-f=Ma,\qquad fR=I\alpha
**Use the contact condition.** With $\alpha=a/R$ and $I=MR^2/2$, the torque equation gives $f=Ma/2$. Then $F=3Ma/2$.
= a=\frac{2F}{3M}=2.0\ \mathrm{m/s^2}
The friction required is $f=4.0$ N left. Since $N=Mg=40$ N, the material must provide $\mu_s\ge f/N=0.10$. If the available coefficient is 0.30, the actual force is still 4.0 N. The higher coefficient raises the amount available before slipping.
**Check the limit.** With a smooth floor, the wheel would translate at acceleration $12/4=3$ m/s² while initially keeping zero spin. The reduced acceleration on a rough floor is consistent with a leftward contact force.
? A sphere slips down a perfectly smooth ramp from rest. Which of the rolling equations still holds? | The force equation holds with $f=0$ and gives $a=g\sin\theta$. There is no torque about the center, so it never begins to spin. The relation $a=R|\alpha|$ cannot be imposed and all lost gravitational energy becomes translational kinetic energy.

# Orbital energy and angular momentum
A satellite under gravity alone has a changing velocity, yet its angular momentum about the attracting body stays fixed. Gravity always lies on the line from the planet’s center to the satellite, giving zero torque about that center.
^ Reading fractional exponents in orbital ratios
Suppose a relation has the form $T^2=Cr^3$ with the same $C$ for two objects. Divide the equations to remove that constant and take the positive square root since a period is positive.
= \frac{T_2}{T_1}=\sqrt{\left(\frac{r_2}{r_1}\right)^3}
The exponent $3/2$ means cube and then take the square root. With positive numbers you can also take the square root first. If the radius ratio is 9, the period ratio is $3^3=27$. Reverse the calculation with the exponent $2/3$. The cube root of 27 is 3, which squares to 9.
## Start with a circular orbit
Treat the planet of mass $M$ as stationary and the satellite of mass $m$ as small. Use the distance $r$ from the center. Gravity alone supplies the inward force for a circle. Multiplying the force balance by $r$ gives
= \frac{GMm}{r^2}=\frac{mv^2}{r},\qquad mv^2=\frac{GMm}{r}.
Take gravitational potential energy to be zero at infinite separation. With $U=-GMm/r$ we have
= K=\frac{GMm}{2r},\quad E=K+U=-\frac{GMm}{2r}
A larger circular orbit has lower speed and kinetic energy but greater, less negative total energy. To move outward and settle into another circular orbit the satellite needs a net energy input. A single change of speed generally leads to an ellipse.
~ orbit
## Predict speed changes in an ellipse
At nearest and farthest approach velocity is perpendicular to the radius. Angular momentum conservation gives $mr_{\rm near}v_{\rm near}=mr_{\rm far}v_{\rm far}$. The satellite moves fastest near the planet, consistent with the fall in potential energy. Elsewhere use just the transverse component of velocity in $L=mr v_\perp$.
In a short time the line from the planet sweeps a thin triangle of base $v_\perp\Delta t$ and height $r$. Its area is $L\Delta t/(2m)$. Equal times sweep equal areas even when the speed varies.
## Use both ends of the ellipse
Let the closest and farthest radii be $r_p$ and $r_a$ with $r_p<r_a$. Equating total energies at the two ends and dividing by mass gives
= v_p^2-v_a^2=2GM\left(\frac1{r_p}-\frac1{r_a}\right).
Replace $v_a$ by $v_p r_p/r_a$. The left becomes $v_p^2(r_a-r_p)(r_a+r_p)/r_a^2$. Cancel $r_a-r_p$ from both sides to obtain
= v_p^2=\frac{2GM r_a}{r_p(r_a+r_p)}.
Substituting this speed into the energy at closest approach gives $E=-GMm/(r_a+r_p)$. The semi-major axis $a$ is half this sum of radii, so $E=-GMm/(2a)$. Letting the two radii approach the same value recovers the circular result.
## Find the least speed for escape
Just escaping means reaching arbitrarily large distance with vanishing speed. The final energy is zero. In the ideal two-body model set the initial energy equal to that value.
= \tfrac12 mv_{\rm esc}^2-\frac{GMm}{r}=0,\qquad v_{\rm esc}=\sqrt{\frac{2GM}{r}}
This is $\sqrt2$ times circular speed at the same radius. The formula presumes no drag, further propulsion or collision with the planet.
@ Why a higher circular orbit needs energy
A small satellite moves in a circular orbit of radius $r$ about a planet of mass $M$. A series of thrusts places it in a circular orbit of radius $2r$. Compare its initial and final kinetic, potential and total energies. Find the net work supplied per unit satellite mass, treating its mass as constant.
Use a circular force balance at each endpoint. The path between the two circles need not be circular. Set the gravitational potential zero at infinity.
**Begin with one circle.** Gravity changes the direction of motion. At radius $s$, $GMm/s^2=mv^2/s$ gives $v^2=GM/s$. Substitute this into kinetic energy.
= K(s)=\frac{GMm}{2s},\qquad U(s)=-\frac{GMm}{s}
**Compare the endpoints.** Write $A=GMm/(2r)$, a positive amount. Initially $K_i=A$, $U_i=-2A$ and $E_i=-A$. At twice the radius, $K_f=A/2$, $U_f=-A$ and $E_f=-A/2$.
The satellite has lost $A/2$ in kinetic energy while gaining $A$ in gravitational energy. The net gain must come from the thrusts.
= \frac{W_{\rm thrust}}{m}=\frac{E_f-E_i}{m}=\frac{GM}{4r}
The positive work is consistent with a lower final speed. Gravity does negative work during the outward transfer, removing more kinetic energy than the thrusts add.
? A satellite’s farthest distance is three times its nearest distance. Compare the speeds and kinetic energies there. | At both endpoints $L=mrv$. Tripling distance divides speed by three, so kinetic energy at the far point is one ninth of its value at the near point. A circular speed formula at each endpoint would give the wrong ratio for an ellipse.
`);

addLessons('physics-1', 7, String.raw`
# Recognizing simple harmonic motion
Push a cart attached to a spring and let go. It crosses the place where the spring is relaxed, turns around and returns. To predict the motion, ask what the net force does at several different positions.
^ How to test for a direct proportion
A straight line through the origin has a constant ratio of vertical value to horizontal value wherever the horizontal value is nonzero. Try two positive displacements with the force directed back toward zero. At 0.02 m the force is $-0.60$ N and at 0.05 m it is $-1.50$ N.
= \frac{-0.60}{0.02}=\frac{-1.50}{0.05}=-30\ \mathrm{N/m}
These readings agree with the same negative slope. Also check the origin and negative displacements. A force that points back toward zero at every position can still have a changing ratio, so its direction alone cannot establish proportionality.
## Measure from equilibrium
Equilibrium is a position where the net force is zero. A small displacement from a stable equilibrium produces a force back toward it. That force speeds the cart up on the way in. At equilibrium its acceleration is zero, but it still has velocity and crosses to the other side. The force now acts against the velocity and slows the cart.
A motion that repeats after equal time intervals is periodic. A special case is **simple harmonic motion** (SHM). For an ideal one-dimensional oscillator, displacement $x$ from equilibrium and net force satisfy
= F_{\rm net}=-kx,\qquad a=-\frac{k}{m}x.
Here $k$ is a positive stiffness in N/m. The negative sign gives the restoring direction. Doubling the displacement doubles the restoring force. This linearity is stronger than the requirement that the force merely point back.
## Read the graphs
On a net force versus displacement graph the straight line passes through the origin and has slope $-k$. On an acceleration versus displacement graph the slope is $-k/m$. If the coordinate origin is elsewhere, find the zero crossing $x_0$ and write $F=-k(x-x_0)$.
Suppose a cart experiences $-1.2$ N at $x=+0.030$ m and $+2.4$ N at $x=-0.060$ m. The line through these points has slope $-40$ N/m. For $m=0.50$ kg an 8 cm displacement produces acceleration of magnitude $40(0.08)/0.50=6.4$ m/s².
~ restoring
The graph uses centimeters along its horizontal axis, so its numerical slope is $-0.40$ N/cm. Dividing a newton by a centimeter gives 100 times as many newtons per meter. At the 14 cm mark the **displacement** is $14-10=4$ cm or $0.040$ m. Then $F=-40(0.040)=-1.6$ N. Using 14 cm directly would place the equilibrium at the wrong mark.
## Distinguish motion from a force graph
At any given position, the graph gives the same force whether the cart is passing left or right. It cannot tell which way the cart is moving. A cart passing the 14 cm mark toward the left is speeding up. The same cart moving right there is slowing down. Measure a second position a short time later to distinguish the two.
## Know what can break the model
Real springs may stretch permanently, drag can remove energy and a driving force can add it. A bouncing ball can repeat a cycle with a nearly constant acceleration between collisions. Its acceleration does not grow in proportion to displacement. Look for the force law before assigning a sinusoidal motion.
@ Locate a hidden equilibrium
A 0.50 kg cart is on a horizontal track. Sensors give a net force of $+6.0$ N at the 10 cm mark and $-2.0$ N at the 30 cm mark. The force graph is straight over the entire range of motion. Is this simple harmonic motion? Find the equilibrium coordinate and the acceleration at the 20 cm mark.
The coordinate printed on a ruler need not be the displacement from equilibrium. Find the point on the force line where the force vanishes.
**Read the slope.** Convert centimeters to meters. The force changes by $-8.0$ N over a change of $+0.20$ m.
= \frac{\Delta F}{\Delta x}=\frac{-2.0-6.0}{0.30-0.10}=-40\ \mathrm{N/m}
**Locate the zero.** Starting from 6.0 N requires a further $6.0/40=0.15$ m to bring the force down to zero. The equilibrium mark is $0.10+0.15=0.25$ m.
**Measure from that point.** Let $s=x-0.25$ in meters. Then $F=-40s$ and $a=F/m=-80s$ in SI units, the defining form of simple harmonic motion. At the 20 cm mark, $s=-0.050$ m and the acceleration is **4.0 m/s² rightward**, taking increasing marks to the right. The restoring direction is consistent with an equilibrium farther right.
? A force varies as $-cx^3$ with $c>0$. Is the equilibrium stable? Is the motion simple harmonic? | For positive displacement the force is negative and for negative displacement it is positive, so it pushes back toward a stable equilibrium. Doubling the displacement increases the force magnitude eightfold. The force lacks the linear dependence required for exact SHM.

# Deriving the period of a spring
A mass oscillates between $-A$ and $+A$. The amplitude $A$ is the largest distance from equilibrium. To understand why a cosine describes the motion, imagine the shadow of a small marker moving around a circle.
^ Connecting cycles, radians and seconds
Frequency counts complete cycles per second. Angular frequency counts radians of phase per second. A full cycle advances the phase by $2\pi$ radians, so multiply the number of cycles by $2\pi$ to find the phase change.
= \omega=2\pi f,\qquad T=\frac{2\pi}{\omega}
If an oscillator completes 12 cycles in 6 s, it has $f=2$ Hz, $\omega=4\pi$ rad/s and $T=0.50$ s. Multiplying $\omega$ by the period must give $2\pi$. A quarter of that period advances the phase by $\pi/2$, from a maximum to the next zero.
## Project a circle onto a line
A marker travels on a circle of radius $A$ at steady angular speed $\omega$. The horizontal coordinate is the adjacent side of a right triangle, so $x=A\cos\theta$. The inward acceleration has magnitude $\omega^2 A$ and points opposite the radius. Its horizontal component is
= a_x=-\omega^2 A\cos\theta=-\omega^2x.
The marker’s shadow therefore follows the same acceleration rule as a spring if $\omega^2=k/m$. Release the mass from $+A$ at $t=0$. The matching shadow starts at the rightmost point of its circle.
= x(t)=A\cos(\omega t),\qquad \omega=\sqrt{\frac{k}{m}}
The cart travels along a line. The circular motion is a way to construct a solution. The angular frequency tells us how fast the phase advances in radians per second.
~ projectedCircle
Move the marker through equal steps of angle. Those steps represent equal times. Near the rightmost edge, a step changes the marker’s height considerably and its horizontal coordinate only a little. Near the top of the circle nearly all the motion is horizontal. This explains why the cart spends more time near its turning points even though the marker on the imaginary circle has constant speed.
## Turn phase into time
One complete oscillation means a phase increase of $2\pi$ radians. Thus $\omega T=2\pi$. The period $T$ is time per cycle and frequency $f$ is cycles per second.
= T=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1T=\frac{\omega}{2\pi}
A stiffer spring pulls harder at a given displacement, shortening the cycle. Increasing the mass lowers acceleration at every position and lengthens it. A larger amplitude causes proportionally stronger acceleration, compensating for the longer trip. The ideal period is independent of amplitude.
~ spring
## Make a quantitative prediction
With a 0.50 kg cart and a 20 N/m spring, $\omega=\sqrt{40}\approx6.32$ rad/s and $T\approx0.993$ s. A cart of mass 2.0 kg on the same spring has twice the period. The units agree since N/m is kg/s².
## Use a measured restoring force directly
A physical spring is only one way to create the acceleration law. If a measurement of $a$ against $x$ gives a straight line through equilibrium with slope $-25$ in SI units, the slope has units $(\mathrm{m/s^2})/\mathrm m=\mathrm{s^{-2}}$. Match it to $-\omega^2$. Taking the positive square root gives $\omega=5$ rad/s and $T=2\pi/5\approx1.26$ s. This method works without knowing the mass separately.
@ Weigh a cart using only a stopwatch
An empty cart on a horizontal spring completes 10 cycles in 8.0 s. With 0.45 kg added it completes 10 cycles in 10.0 s. Determine the cart mass and spring stiffness. Ignore the spring’s moving mass and use the same spring in both trials.
Squaring the period makes it proportional to total oscillating mass. A ratio of two squared periods removes the unknown spring constant.
**Convert the readings to periods.** Each timing covers ten cycles, giving $T_1=0.80$ s and $T_2=1.00$ s. From the acceleration law $a=-(k/m)x$, the phase advances at $\sqrt{k/m}$ radians per second. One cycle advances $2\pi$, giving $T^2=4\pi^2m/k$.
**Use what stayed fixed.** Divide the loaded expression by the empty one. Denote the added mass by $\Delta m$.
= \frac{T_2^2}{T_1^2}=\frac{m+\Delta m}{m}=1+\frac{\Delta m}{m}
= m=\frac{0.45}{(1.00/0.80)^2-1}=0.80\ \mathrm{kg}
**Recover stiffness.** Use the first period to find $k=4\pi^2m/T_1^2\approx49.3$ N/m. Substituting the loaded mass of 1.25 kg back into the period equation gives 1.00 s. The longer period is consistent with greater inertia under the same restoring force.
? A student wants to double frequency with the same cart. What spring is needed? | Frequency is proportional to $\sqrt{k}$ at fixed mass. A factor of two in frequency requires four times the stiffness. Doubling stiffness would raise the frequency by only $\sqrt2$.

# Displacement, velocity and acceleration graphs
A camera observing one oscillation records where the object is. The slope and curvature of that record reveal how fast it is moving and which way the force points. Mark the equilibrium line before interpreting any graph.
^ Identifying the phase from a graph
On a unit circle the horizontal coordinate is $\cos\phi$ and the vertical coordinate is $\sin\phi$. A horizontal coordinate of $1/2$ occurs twice in one cycle, at $\pi/3$ and $5\pi/3$.
An increasing phase moves counterclockwise. At $\pi/3$ the horizontal coordinate is decreasing, while at $5\pi/3$ it is increasing. You can see the slope signs from the identity
= \cos(\phi+\pi/2)=-\sin\phi.
For a cosine displacement with a known amplitude, divide the observed displacement by the amplitude first. Then use the motion’s direction to decide which of the two possible phases applies.
## Follow one cycle
Start at $+A$ and release. At time zero the object is at rest, with its largest negative acceleration. A quarter-period later it passes equilibrium moving in the negative direction at maximum speed. Acceleration is zero there.
At $T/2$ it reaches $-A$ and momentarily stops. Acceleration has its largest positive value. At $3T/4$ it crosses equilibrium toward positive $x$ at maximum speed. At $T$ it returns to its original position with the original velocity. Merely returning to a position can take less than one cycle.
## Derive the phase relationships
For the circular model, speed around the circle is $A\omega$. A tangent turned $90^\circ$ from the radius has horizontal component $-A\omega\sin\theta$. Inward acceleration projects as $-\omega^2x$. An initial phase $\phi$ allows the clock to start anywhere in the cycle.
= x=A\cos(\omega t+\phi)
= v=-A\omega\sin(\omega t+\phi)
= a=-A\omega^2\cos(\omega t+\phi)
Velocity extrema occur one quarter-cycle away from position extrema. Acceleration extrema coincide with opposite position extrema. For an initial equilibrium crossing toward positive $x$, choose $\phi=-\pi/2$, giving $x=A\sin(\omega t)$. Check that the initial slope points up.
~ phaseGraph
## Choose between two possible phases
At $t=0$ a cart might be at $x=A/2$ and moving to the right. Cosine equals $1/2$ at both $\pi/3$ and $-\pi/3$. To make the velocity positive, the sine in $-A\omega\sin\phi$ must be negative. Choose $\phi=-\pi/3$.
It takes a further $\pi/3$ of phase to reach the right turning point. Since one turn of $2\pi$ takes time $T$, this happens after $T/6$. If the measured velocity were negative, the other choice would put the cart on its way back toward equilibrium. Position and direction together locate the instant in the cycle.
## Recover a motion from a graph
A graph has peaks of $+0.080$ m at 0.20 s and 1.00 s, with troughs of $-0.080$ m. The period is 0.80 s and $\omega=2\pi/0.80\approx7.85$ rad/s. A convenient model is $x=0.080\cos[7.85(t-0.20)]$ in meters. Maximum speed is about 0.628 m/s and maximum acceleration magnitude is 4.93 m/s².
@ Recover position from a velocity graph
An oscillator’s velocity graph has a positive peak of 0.60 m/s at $t=0$ and the next positive peak at 1.20 s. Find the displacement from equilibrium, velocity and acceleration at 0.40 s. Take the motion to be simple harmonic.
At maximum positive velocity, the mass crosses equilibrium in the positive direction. Which trigonometric function starts at zero with a positive slope?
**Establish the clock.** Equal positive peaks are one full cycle apart. The angular frequency is $\omega=2\pi/1.20\approx5.24$ rad/s. Since $v_{\max}=A\omega$, the amplitude is $A=0.60/\omega\approx0.115$ m.
**Choose a phase.** At zero time $x=0$ and $v>0$. The pair $x=A\sin(\omega t)$ and $v=A\omega\cos(\omega t)$ has those initial values. At 0.40 s the oscillator has completed exactly one third of a cycle, a phase of $2\pi/3$.
= x=A\frac{\sqrt3}{2}\approx+0.0992\ \mathrm m
= v=0.60(-1/2)=-0.30\ \mathrm{m/s}
Finally $a=-\omega^2x\approx-2.72$ m/s². The mass has already passed the positive turning point at 0.30 s and is returning to equilibrium. Its velocity and acceleration are both negative, so its speed is increasing.
? A mass is to the left of equilibrium and moving to the left. What are the signs of velocity and acceleration, and is it speeding up? | With right positive, $v<0$ and $x<0$. Since $a=-\omega^2x$, acceleration is positive. The object slows down as it approaches the left turning point.

# Energy throughout an oscillation
Energy gives the speed at any position without finding the time first. For a horizontal ideal spring oscillator use the relaxed position as the zero of spring potential energy and neglect friction.
^ Taking a square root without losing a direction
If a calculation gives $v^2=9\ \mathrm{m^2/s^2}$, both $+3$ and $-3$ m/s work. The square root of $v^2$ is the nonnegative magnitude $|v|$.
= v^2=C(A^2-x^2),\qquad |v|=\sqrt{C(A^2-x^2)}
For positive $C$, a real velocity is possible only when $|x|\le A$. At either endpoint the speed vanishes. In the interior, the direction of travel decides the sign. For example, the same point on a spring’s path can be visited while the mass is traveling right and again when it travels left.
## Total energy fixes the amplitude
Stretching a spring from zero to $x$ requires an increasing applied force. The triangular area under its force versus extension graph is $\frac12 kx^2$. The same energy is stored for equal compression. At either turning point $|x|=A$ and speed is zero, so
= E=\tfrac12 kA^2=\tfrac12 kx^2+\tfrac12 mv^2.
Rearrange to isolate kinetic energy and then speed.
= K=\tfrac12 k(A^2-x^2),\qquad |v|=\sqrt{\frac{k}{m}(A^2-x^2)}
At equilibrium the speed is $\omega A$. The energy relation gives the same speed at $+x$ and $-x$. Either direction of velocity is possible at an interior point. Use a motion history or the slope of $x(t)$ to choose.
## Read energy fractions
Divide each energy by $\frac12 kA^2$. The potential fraction is $(x/A)^2$, leaving $1-(x/A)^2$ for kinetic energy. At $x=A/2$, a quarter of the energy is stored and three quarters is kinetic. Equal partition occurs at $|x|=A/\sqrt2$.
On a potential energy versus position graph, draw a horizontal line at $E$. Its intersections with the parabola give the turning positions. The vertical gap between that line and the parabola is kinetic energy. During a full cycle there are two visits to equilibrium and two turning points. Each energy graph repeats after $T/2$.
~ springEnergy
## Start away from a turning point
A 0.50 kg cart on a 50 N/m spring has $x=0.030$ m and $v=0.40$ m/s. Its energy is $0.0225+0.040=0.0625$ J. Since $A=\sqrt{2E/k}$, the amplitude is 0.050 m. The maximum speed is 0.50 m/s.
## Predict the time average
Start at $+A$, so displacement is $A\cos(\omega t)$. Substitution into the energy expressions gives
= U=E\cos^2(\omega t),\qquad K=E\sin^2(\omega t).
An instant one quarter-period later adds $\pi/2$ to the phase. The values of the two squared functions exchange places. Pair every instant in the first quarter with its partner in the second and repeat for the other half-cycle. Over a complete period each form must average $E/2$. At an individual instant either form can still contain the entire energy.
@ When are the two energies equal?
A horizontal mass–spring oscillator is released from rest 12 cm to the right of equilibrium. Its period is 2.4 s. Find the first position and time at which kinetic energy equals elastic potential energy. How many times does this happen per cycle?
Use the total energy at release. Equal sharing means the square of the displacement has a particular fraction of the square of the amplitude.
**Find the positions.** The release energy $E=\tfrac12 kA^2$ stays fixed. Equality means each part is $E/2$, so
= \frac{U}{E}=\frac{x^2}{A^2}=\frac12
Both $x=+A/\sqrt2$ and $x=-A/\sqrt2$ work. Starting at the right endpoint, the mass first reaches **8.49 cm right of center**.
**Place the event on the clock.** The initial position is a positive maximum, so $x=A\cos(2\pi t/T)$. The first phase with cosine $1/\sqrt2$ is $\pi/4$. That is one eighth of a full $2\pi$ turn.
= t=\frac{T}{8}=0.30\ \mathrm s
During a complete cycle the mass passes each of the two positions in both directions. The four equality times are 0.30, 0.90, 1.50 and 2.10 s. At half the amplitude only one quarter of the energy would be elastic, because displacement is squared.
? If amplitude is tripled on the same spring with the same mass, what happens to maximum speed and total energy? | The maximum speed $\omega A$ triples. Energy depends on $A^2$, so it increases by a factor of nine. The period stays fixed for the assumed linear force law.

# Vertical springs and coupled springs
A hanging mass stretches a spring before any oscillation begins. Separating the equilibrium stretch from the changing displacement prevents us from counting gravity twice.
^ Combining two reciprocal stiffnesses
Suppose an expression contains $1/k_1+1/k_2$. Multiply each fraction by the other denominator divided by itself. This gives a single fraction whose reciprocal is easy to take.
= \frac1{k_1}+\frac1{k_2}=\frac{k_1+k_2}{k_1k_2}
If the sum equals $1/k_{\rm eff}$, then $k_{\rm eff}=k_1k_2/(k_1+k_2)$. For 30 N/m and 60 N/m, the result is 20 N/m. Check the units. The numerator contains stiffness squared and the denominator contains one stiffness, leaving N/m. For positive inputs this result is smaller than either one.
## Shift the origin
Let $y$ be extension measured downward from the relaxed length. For a mass $m$ at rest, the upward spring force balances the weight. Call the equilibrium extension $y_0$.
= ky_0=mg,\qquad y_0=\frac{mg}{k}
Now displace the mass a further $x$ downward. Its total extension is $y_0+x$. The downward net force is
= F_{\rm net}=mg-k(y_0+x)=-kx.
The weight cancels the force already supplied at equilibrium. Thus $T=2\pi\sqrt{m/k}$ just as for a horizontal spring. If the same setup moves to a region with smaller $g$, its equilibrium extension shrinks but its ideal period stays the same.
The combined potential is $\tfrac12 ky^2-mgy$ up to a constant. Completing the square gives $\frac12 k(y-y_0)^2$ plus another constant. You can use $\tfrac12 kx^2$ for potential measured from equilibrium. It includes the gravitational effect.
## Release at the relaxed length
Attach a mass to an unstretched vertical spring and release it from rest. The net force initially equals the weight. The relaxed point is $y_0$ **above** equilibrium. With no losses it is a turning point, so the amplitude measured about equilibrium is $y_0$. The lowest point is another $y_0$ below equilibrium.
An energy calculation verifies this result. From release to the bottom both endpoint speeds vanish. A fall through $y$ loses gravitational energy $mgy$ and stores $\tfrac12ky^2$ in the spring. Solving $mgy=\tfrac12ky^2$ gives the release position $y=0$ and the other turning point $y=2mg/k$. The static extension lies halfway between them.
## Two springs acting together
Attach a cart between two fixed walls with a spring on each side. A rightward displacement $x$ increases the leftward pull on one side and reduces the rightward pull on the other. Both changes restore the cart.
= F_{\rm net}=-(k_1+k_2)x
For springs acting in parallel, the extensions match and the restoring forces add. In series, with a massless connector, the forces match and the extensions add. A pull $F$ produces $x=F/k_1+F/k_2$, so
= \frac1{k_{\rm eq}}=\frac1{k_1}+\frac1{k_2}.
Two identical springs of stiffness $k$ give $2k$ in parallel and $k/2$ in series. For the same suspended mass the series period is twice the parallel period.
~ springs
@ Add a mass to a hanging spring
A 0.30 kg mass hangs at rest on a spring of stiffness 60 N/m. A second 0.10 kg mass is gently attached while the first is held still. Release both together from that position. Find the amplitude, period and greatest extension below natural length. Use $g=10\ \mathrm{m/s^2}$.
Mark two equilibrium positions on a vertical ruler. The release point was the old equilibrium, and the oscillation takes place about the new one.
**Mark the extensions from natural length.** At either equilibrium the spring force equals the supported weight, so the extension is $mg/k$. The original extension was $3.0/60=0.050$ m. The new mass of 0.40 kg requires $4.0/60=0.0667$ m.
**Reset the coordinate.** Take down as positive and put zero at the new equilibrium. The release point is $0.050-0.0667=-0.0167$ m. Both masses start at rest, so that point is a turning point. The amplitude is **1.67 cm**.
At an additional displacement $x$, the constant part of the spring force cancels the combined weight. The surviving force $-kx$ accelerates both masses together.
= T=2\pi\sqrt{\frac{0.40}{60}}\approx0.513\ \mathrm s
At the bottom the spring extends 1.67 cm beyond the new equilibrium, giving a total extension of about **8.33 cm**. The two extreme extensions lie equally far from the new center.
? A mass stretches a vertical spring 0.10 m at rest. Estimate the period of small oscillations without measuring the mass. | From equilibrium $m/k=y_0/g$. Substitute into $T=2\pi\sqrt{m/k}$ to obtain $2\pi\sqrt{0.10/9.8}\approx0.635$ s. This uses the equilibrium extension measured from the relaxed spring length.

# Pendulums and experimental tests
A pendulum bob does not travel on a straight line. Measure displacement along its arc to find when a pendulum can still be treated as a simple harmonic oscillator.
^ Estimating the error in a small-angle model
Convert degrees to radians by multiplying by $\pi/180$. At $10^\circ$ the radian angle is about 0.17453 and its sine is about 0.17365. To judge the replacement of sine by angle, divide the difference by the value you are approximating.
= \frac{0.17453-0.17365}{0.17365}\approx0.0051
That is a 0.51% overestimate of the sine. At $60^\circ$, the angle is about 1.047 radians and its sine about 0.866, so the relative error rises to about 21%. These percentages compare restoring terms at one angle. The error in an entire period is a different calculation.
## Resolve the forces
Use a pointlike bob of mass $m$ on a light string of length $L$. Let $\theta$ be the signed angle from the downward vertical. Tension points along the string and has no tangential component. Gravity supplies a tangential restoring force $-mg\sin\theta$. Its radial component and tension together provide the inward acceleration.
For a small angle measured in radians, $\sin\theta\approx\theta$. The signed arc displacement is $s=L\theta$. Substituting gives
= ma_t=-mg\sin\theta\approx-\frac{mg}{L}s.
Compare $a_t\approx-(g/L)s$ with $a=-\omega^2x$. Thus
= T\approx2\pi\sqrt{\frac{L}{g}}.
Increasing mass strengthens gravity and increases inertia equally. The mass cancels. At larger angles $\sin\theta$ has smaller magnitude than $\theta$. The restoring force is weaker than the linear model predicts and the actual period grows.
~ pendulum
## Use energy for finite angles
Release from rest at $\theta_0$. The bob initially lies a height $L(1-\cos\theta_0)$ above its lowest point. Tension is perpendicular to the motion, so gravity alone changes kinetic energy. At the bottom,
= v^2=2gL(1-\cos\theta_0),\qquad F_T-mg=\frac{mv^2}{L}.
These relations hold even when the small-angle period formula is inaccurate, provided the string stays taut.
## Compare the lowest point with the turning point
At an intermediate angle $\theta$, the height lost since release is $L(\cos\theta-\cos\theta_0)$. Gravity supplies the corresponding kinetic energy. At that same angle the radial force equation reads $F_T-mg\cos\theta=mv^2/L$. Substitute the speed found from energy to obtain
= F_T=mg(3\cos\theta-2\cos\theta_0).
At release from $60^\circ$, the speed is zero and tension is $mg/2$. At the bottom it is $2mg$. Tangential acceleration vanishes at the bottom while the inward acceleration is large. Confusing these two components would give the wrong tension.
## Measure local gravity
Measure $L$ from the pivot to the bob’s center. Use the same small release angle for several lengths. Time ten complete cycles, counting crossings in the same direction, and divide by ten. Repeat trials. A graph of $T^2$ vertically against $L$ horizontally should have slope $4\pi^2/g$.
If the fitted slope is $4.05$ s²/m, then $g=4\pi^2/4.05\approx9.75$ m/s². An intercept significantly above zero can indicate lengths were systematically recorded too short.
@ A pendulum with a misread length
A class measures pendulum length to the top of the bob. Two points on the best-fit line of $T^2$ versus that length are $(0.40,1.68)$ and $(0.90,3.68)$ in meters and seconds squared. Estimate local $g$ and the distance from the bob’s top to its center. Treat the bob as a point mass at its center.
Call the missing length $d$ and keep it the same for every trial. Substitute $L_{\rm measured}+d$ into the small-angle period equation.
**Predict the graph.** At small amplitude the restoring acceleration along the arc is $-(g/L)s$. This gives $T=2\pi\sqrt{L/g}$. Writing $x$ for the recorded length, squaring gives a straight line.
= T^2=\frac{4\pi^2}{g}x+\frac{4\pi^2}{g}d
**Read the slope and intercept.** The slope is $(3.68-1.68)/(0.90-0.40)=4.00$ s²/m. The vertical intercept is $1.68-4.00(0.40)=0.080$ s².
= g=\frac{4\pi^2}{4.00}\approx9.87\ \mathrm{m/s^2}
The intercept is the slope multiplied by $d$, so $d=0.080/4.00=0.020$ m. Adding **2.0 cm** to every measured length would bring the ideal line through the origin. A separate ruler measurement of the bob’s radius can test this explanation of the intercept.
? How could you measure an unknown spring stiffness with a similar experiment? | Vary the attached mass, measure several cycles per trial and plot $T^2$ against total oscillating mass. The slope is $4\pi^2/k$, so divide $4\pi^2$ by the fitted slope. Include the hanger mass and look for a nonzero intercept from unaccounted moving mass.
`);

addLessons('physics-1', 8, String.raw`
# Density and pressure
A thumbtack pierces a board at its sharp end, while the same push at its broad end barely dents your thumb. The effect of a normal force depends on how much area shares it. In a fluid this leads to a useful local quantity called pressure.
^ Converting a density one dimension at a time
A cubic centimeter is a cube one centimeter on each side. Express all three lengths in meters before multiplying. The volume is $(10^{-2})^3=10^{-6}$ cubic meters. A gram is $10^{-3}$ kilograms.
= 1\ \frac{\mathrm g}{\mathrm{cm^3}}=\frac{10^{-3}\ \mathrm{kg}}{10^{-6}\ \mathrm{m^3}}
Dividing powers of ten subtracts the exponents. Here $-3-(-6)=3$, giving $1000$ kg/m³. The numerical density increases upon conversion because a cubic meter contains a million cubic centimeters, while a kilogram contains only a thousand grams.
## Mass per volume
A fluid is a material that flows, such as a liquid or gas. For a uniform sample its density is $\rho=m/V$. For a hollow object, use total mass divided by the full exterior volume to find its overall average density. A steel ship can have a much lower average density than solid steel.
One cubic centimeter is $(10^{-2}\ \mathrm m)^3=10^{-6}$ m³. Thus $1$ g/cm³ equals $10^3$ kg/m³, approximately the density of fresh water. A liter is $10^{-3}$ m³. Its water mass is about 1 kg.
## Measure density without knowing the shape
Weigh a dry irregular stone. Lower it fully into a graduated cylinder and subtract the initial water level reading from the final one. For a 54 g stone raising the reading from 35 to 55 mL, the displaced volume is 20 mL or 20 cm³. Thus $\rho=54/20=2.7$ g/cm³. Trapped air increases the apparent displaced volume and makes the density estimate too small.
For several samples of one material, plot mass vertically against volume. The slope gives the material density. If a container with the same mass was included in every measurement, its contribution would appear as a positive intercept. The ratio of one uncorrected mass to volume would then overestimate the density.
## Force distributed over a surface
Pressure is the normal force per unit area. A small flat patch of area $A$ under uniform pressure $P$ experiences a perpendicular force of magnitude
= P=\frac{F_\perp}{A},\qquad F_\perp=PA.
The pascal (Pa) is one N/m². At a point in a fluid at rest, the pressure is the same in every direction. Otherwise an arbitrarily small fluid element would have unbalanced forces and begin to move. Pressure is scalar. The surface orientation determines the force direction. A fluid pushes sideways on a tank wall and upward on the bottom of a submerged object.
~ contactArea
The pressure calculation requires area in square meters for a result in pascals. With 120 N distributed over 100 cm², the area is $100(10^{-2})^2=0.010$ m². The pressure is $120/0.010=12{,}000$ Pa or 12 kPa. Doubling both side lengths makes the area four times as large, reducing the same load’s pressure to 3 kPa.
## Account for both sides
Atmospheric pressure near sea level is about $1.01\times10^5$ Pa. Absolute pressure is measured from a vacuum. Gauge pressure gives the excess over local atmospheric pressure, $P_{\rm gauge}=P_{\rm abs}-P_{\rm atm}$. A gauge can read below zero.
If the pressures on the two sides of a 0.020 m² flat hatch are uniform and differ by 5000 Pa, the net pressure force is $(5000)(0.020)=100$ N toward the lower-pressure side. Counting the absolute force on only one side would give a misleading result.
@ Pressure on a small hatch
A sealed chamber has a flat circular hatch of diameter 20 cm. Air inside exerts 120 kPa while the air outside exerts 100 kPa. Find the net force from the air on the hatch. What changes if both pressures rise by 15 kPa?
Draw one arrow normal to each face. The two areas are equal and the forces oppose one another. Convert the diameter to a radius in meters.
**Find the exposed area.** With $r=0.10$ m, the circular area is $A=\pi r^2\approx0.0314$ m². The inside pressure pushes outward on this area while outside pressure pushes inward.
**Combine the pushes.** For uniform pressure on a flat face, $P=F/A$ means $F=PA$. Take outward as positive and factor out the common area.
= F_{\rm net}=(P_{\rm in}-P_{\rm out})\pi r^2
The pressure difference is 20 kPa, or $2.0\times10^4$ N/m². Thus
= F_{\rm net}=2.0\times10^4\pi(0.10)^2\approx628\ \mathrm N
It points outward. Adding the same 15 kPa to each side leaves their difference unchanged, so the net force stays **628 N outward**. Doubling the diameter at the original pressures would multiply the area and force by four.
? A 60 kg person stands on two shoes with total contact area 300 cm². Estimate the average extra pressure on the floor. | Convert the area to $300(10^{-2})^2=0.030$ m². The weight is about 588 N. Dividing by area gives $1.96\times10^4$ Pa. Balancing on one identical shoe would double the average pressure.

# Pressure with depth and hydraulic systems
A diver feels increasing pressure as water above them gets deeper. We can find the increase by balancing forces on a column of fluid that stays at rest.
^ Canceling a common pressure
Suppose the total pressures at two points are $P_A=P_0+p_A$ and $P_B=P_0+p_B$. Subtraction removes the common background.
= P_A-P_B=(P_0+p_A)-(P_0+p_B)=p_A-p_B
If the totals are 140 and 110 kPa and the background is 100 kPa, the difference is 30 kPa using either the totals or the excess values. A ratio behaves differently. The total-pressure ratio is $140/110$ while the excess-pressure ratio is $40/10$. Before dividing two readings, determine whether they are measured from vacuum or from the surrounding pressure.
## Isolate a column
Select a vertical column of constant density $\rho$, cross-sectional area $A$ and height $h$. The surrounding fluid pushes inward on the sides. Those forces are horizontal. The bottom pressure pushes up, the top pressure pushes down and the column’s weight is $\rho Ahg$.
= P_{\rm bottom}A-P_{\rm top}A-\rho Ahg=0
= P_{\rm bottom}=P_{\rm top}+\rho gh
The area cancels. At equal elevations in one connected static fluid the pressure is equal. A tall thin vessel can give the same bottom pressure as a wide one. Sloping walls can exert vertical forces, so the bottom force alone need not equal the total water weight.
At 3.0 m below an open pool’s surface, the pressure increase is $1000(9.8)(3.0)=29{,}400$ Pa. Absolute pressure is about $1.30\times10^5$ Pa. In a stack of immiscible fluids add each layer’s $\rho gh$ as you move down and subtract it when you move up.
## Find the force on a vertical wall
A rectangular window extends from the surface to depth $H$ and has width $b$. Air at atmospheric pressure is on the other side. Gauge pressure at the top is zero and at the bottom it is $\rho gH$. Using the bottom pressure for the entire window would overestimate the force.
Divide the surface into horizontal strips of equal area. Pressure increases linearly, so a strip near the top and its partner equally far from the bottom have mean pressure $\rho gH/2$. This is the average for the whole rectangle. Multiply by $bH$ to find the net horizontal force.
= F=\tfrac12\rho gbH^2
Doubling depth while keeping the top at the surface doubles both the area and the average pressure. Together they quadruple the force.
## Read a U-shaped tube
A gas presses on one side of a U-tube filled with water. The other side is open to air. Starting at the open surface, move down to the height of the lower surface on the gas side. Add $\rho g\Delta h$. Move across at fixed height in the same water. That pressure equals the gas pressure. If the gas-side water level is higher, the gas pressure is lower than atmospheric.
## Use Pascal’s principle
An extra pressure applied to a confined fluid at rest is transmitted throughout it. For ideal pistons at equal elevation with the same outside pressure,
= \frac{F_1}{A_1}=\frac{F_2}{A_2},\qquad A_1d_1=A_2d_2.
The second relation follows from volume conservation for an incompressible fluid. A piston with ten times the area delivers ten times the force but moves one tenth the distance. Ideal input and output work agree.
~ hydraulics
@ A U-tube with water and oil
Water fills the lower part of a U-shaped tube. A 12 cm column of oil of density 800 kg/m³ floats on the water in the left arm. Both arms are open to the air. How much higher is the oil’s top surface than the water surface on the right? Use water density 1000 kg/m³.
Draw a horizontal line from the oil–water interface to the right arm. Compare the pressures at that one elevation in the connected water.
**Choose a shared level.** At the left interface, atmospheric pressure acts through the top of the oil and the oil column adds $\rho_o g h_o$. The right side has water of unknown height $h_w$ above the same horizontal line.
**Match pressures.** A persistent difference at this level in the connected water would cause flow, contradicting equilibrium.
= P_{\rm atm}+\rho_o g h_o=P_{\rm atm}+\rho_w g h_w
The same atmosphere and gravity act on both columns. Cancel those common terms and solve.
= h_w=\frac{\rho_o}{\rho_w}h_o=\frac{800}{1000}(12\ \mathrm{cm})=9.6\ \mathrm{cm}
The top of the oil is **2.4 cm higher** than the water surface. The less dense liquid needs a taller column to exert the same additional pressure. If the densities were equal, the two free surfaces would be level.
? Both piston faces are circular. If the output piston has three times the diameter, how far does it move for a 9 cm input stroke? | Its area is nine times greater because area scales with diameter squared. Equal displaced volumes require it to move $9/9=1$ cm. At equal heights it can balance nine times the input force.

# Buoyancy and Archimedes’ principle
A submerged rock pulls less strongly on a spring scale than it does in air. Its gravitational force barely changes. A net upward force comes from the different pressures on its surface.
^ What a submerged fraction measures
A fraction is a part divided by its whole. If $300\ \mathrm{cm^3}$ of a $500\ \mathrm{cm^3}$ object is below the waterline, the fraction is $300/500=0.60$. For a block with the same horizontal area $A$ at every height, volumes factor into area times height.
= \frac{V_{\rm below}}{V_{\rm total}}=\frac{Ah_{\rm below}}{Ah}=\frac{h_{\rm below}}h
Only the constant area makes this cancellation possible. A cone can have half its height underwater and much less than half its volume submerged if the narrow tip points down. Draw the shape before replacing volume fractions with height fractions.
## Derive the force for a box
Take a fully submerged box of horizontal area $A$ and height $h$. Side forces cancel in pairs. The pressure at the bottom exceeds that at the top by $\rho_f gh$, where $\rho_f$ is fluid density. Hence
= F_B=(P_{\rm bottom}-P_{\rm top})A=\rho_f gAh.
The product $Ah$ is the volume occupied by the box. For an irregular shape, imagine replacing just its underwater portion with the original fluid. This imaginary fluid would be at rest, so the surrounding pressure forces would balance its weight. Restoring the object leaves those pressure forces unchanged.
= F_B=\rho_f gV_{\rm displaced}
This is Archimedes’ principle. Use the volume below the surface for a floating object. A fully submerged rigid object in a fluid of constant density displaces the same volume at each depth. Increasing depth raises pressure everywhere without changing its net upward contribution.
## Predict floating and sinking
For free floating with no other vertical forces, set $F_B=mg$. Replace mass by the average object density times the full volume.
= \frac{V_{\rm submerged}}{V_{\rm total}}=\frac{\rho_{\rm object}}{\rho_f}
A result above one means even complete submersion cannot support the weight. A ratio of one permits neutral buoyancy when submerged. In a denser liquid the same object floats higher while the force still equals its weight.
~ buoyancy
## Weigh an object under water
An object weighs 12 N in air and needs an upward tension of 7 N to stay submerged in water. Equilibrium gives $F_B=12-7=5$ N. The object volume is $5/(1000g)$ m³. Dividing mass $12/g$ by this volume gives $2400$ kg/m³. This assumes water contacts the underside, the object does not absorb water and air buoyancy is negligible.
## Predict the reading under the tank
Suspend the rock from a separate stand with a scale under the water container. The water pushes up on the rock with 5 N. Newton’s third law says the rock pushes down on the water with 5 N. If no water spills and the rock stays clear of the bottom, the container scale gains 5 N of load while the upper scale loses 5 N.
Set the rock gently on a submerged open grate supported by the tank. Water can still reach its underside. The grate now supplies the remaining 7 N, so the lower scale supports the full extra 12 N. The buoyant interaction is internal when the tank, water and rock are all on the same scale.
@ A block floats across two liquids
A uniform block of density 900 kg/m³ floats at the boundary between oil of density 800 kg/m³ and water of density 1000 kg/m³. The top of the block remains below the oil surface. What fraction of the block’s volume is in water?
Call the fraction in water $f$. The rest of the volume displaces oil, so both liquids contribute to the upward force.
**Imagine replacing the block with fluid.** The surrounding pressures would support a volume $fV$ of water and a volume $(1-f)V$ of oil. The same pressures act on the actual block. Their resultant is the total weight of that displaced fluid.
= F_B=\rho_w gfV+\rho_o g(1-f)V
**Set the buoyant force equal to the weight.** Divide by the common factor $gV$ to obtain $\rho_b=\rho_o+f(\rho_w-\rho_o)$. Solving for the fraction gives
= f=\frac{\rho_b-\rho_o}{\rho_w-\rho_o}=\frac{900-800}{1000-800}=0.50
Half the volume is in water. Using just the water contribution would miss the mass of displaced oil. The result has useful limits. If the block density approached the oil density from above, the fraction in water would approach zero. Above the density of water the equation would demand $f>1$, signaling that floating here is impossible.
? A floating block carries a small coin. The coin is removed and sinks separately. Does the water level rise or fall? | While carried, the coin adds displacement $m_c/\rho_f$ to support its weight. When sunk it displaces its own volume $m_c/\rho_c$. Since $\rho_c>\rho_f$, the second displacement is smaller and the level falls.

# Flow rate and the continuity equation
Narrow the outlet of a hose and the outgoing stream can move faster. Follow a parcel of fluid through a pipe to see what has to stay the same and which assumptions matter.
^ Converting a volume rate into a speed
A liter is the volume of a 10 cm cube. That makes one liter $0.001$ m³. A pipe carrying 3 L/s therefore carries $0.003$ m³/s. Suppose its area is 15 cm², or $0.0015$ m².
= \frac{0.003\ \mathrm{m^3/s}}{0.0015\ \mathrm{m^2}}=2\ \mathrm{m/s}
The cubic and square meters cancel to leave a length. In one second, a slice with this cross section must be 2 m long to contain the 3 L that pass. If a pipe diameter is supplied, halve it before computing the circular area.
## Count volume crossing a plane
Suppose fluid travels perpendicular to a cross section of area $A$ at uniform speed $v$. In time $\Delta t$ the material crossing that section fills a cylinder of length $v\Delta t$. Its volume is $Av\Delta t$. The volume flow rate is
= Q=\frac{\Delta V}{\Delta t}=Av.
In a real pipe velocity may vary across the section. In that case $v$ represents the area-averaged normal speed. Flow rate is measured in m³/s, while mass per second is $\rho Q$.
## Conserve mass
Select a section of pipe between two cross sections. For steady flow without leaks, mass inside this region stays constant. The mass entering per second equals the mass leaving per second.
= \rho_1 A_1v_1=\rho_2 A_2v_2
For an incompressible liquid with the same density throughout, this reduces to $A_1v_1=A_2v_2$. If a pipe branches, the sum of incoming volume rates equals the sum of outgoing rates for that same fluid. Accumulation in a filling tank changes this balance.
## Use areas, then check the result
Water travels at 0.50 m/s through a circular pipe of radius 2.0 cm. Its flow rate is $\pi(0.020)^2(0.50)\approx6.28\times10^{-4}$ m³/s, or 0.628 L/s. Where the radius narrows to 1.0 cm, area is a quarter of its original value. The speed there must be 2.0 m/s in steady operation.
This compares two locations at the same time. Changing an outlet can also change the total flow drawn from the supply. Continuity alone cannot predict that new flow rate. We need information about pressures, heights and energy losses too.
~ pipe
## Track accumulation in a tank
Water enters a tank at 4 L/s and leaves through a second pipe at 1.5 L/s. The difference, 2.5 L/s, remains inside. With constant horizontal area $A_T$, a rise of $\Delta h$ stores $A_T\Delta h$ of volume. Conservation gives
= A_T\frac{\Delta h}{\Delta t}=Q_{\rm in}-Q_{\rm out}.
For $A_T=0.50$ m², convert 2.5 L/s to $0.0025$ m³/s before dividing by area. The level rises at $0.0050$ m/s, or half a centimeter each second. If the outlet flow depends on water depth, this is an instantaneous rate and will have to be updated as the level changes.
@ How thin does a falling stream become?
Water leaves a circular faucet of diameter 12 mm at 1.0 m/s. Find the diameter of the continuous stream after it has fallen 0.40 m. Use $g=10\ \mathrm{m/s^2}$ and neglect air resistance, surface tension and breakup.
Follow a parcel of water to find its new speed. Then compare how much water passes the upper and lower cross sections during the same second.
**Find the speed change.** Atmospheric pressure surrounds the jet. A falling parcel exchanges gravitational energy for kinetic energy, so $\tfrac12 m(v_2^2-v_1^2)=mgh$.
= v_2=\sqrt{1.0^2+2(10)(0.40)}=3.0\ \mathrm{m/s}
**Conserve flow.** In a steady stream the same volume must pass each level per second. Since that volume rate equals cross-sectional area times speed, $A_1v_1=A_2v_2$. The lower area must be one third the upper area.
For a circle, $A=\pi d^2/4$, so the diameter changes by the square root of the area ratio.
= d_2=d_1\sqrt{\frac{v_1}{v_2}}=\frac{12}{\sqrt3}\ \mathrm{mm}
The stream is about **6.9 mm wide**. A diameter of 4 mm would reduce the area to one ninth, requiring a speed nine times as large to keep the same flow.
? A 6 L/s stream enters a junction. One branch carries 2 L/s. The other branch has area 20 cm². Find the speed there. | The remaining branch carries 4 L/s, or $0.004$ m³/s. Its area is $20\times10^{-4}=0.002$ m². From $v=Q/A$, its mean speed is 2 m/s.

# Bernoulli’s equation from pressure work
The inlet of a narrow horizontal pipe has higher pressure than the fast-moving throat in ideal steady flow. Where did the fluid gain the extra kinetic energy? The pressure difference does work.
^ Seeing energy per volume in three forms
A pascal is a newton per square meter. Multiply that fraction by one in the form of a meter over a meter. The numerator then contains a newton-meter of work.
= \frac{\mathrm N}{\mathrm{m^2}}=\frac{\mathrm{N\,m}}{\mathrm{m^3}}=\frac{\mathrm J}{\mathrm{m^3}}
Density times speed squared has the same units because $\mathrm{kg\,m^2/s^2}$ is a joule. The product of density, gravitational acceleration and height has them too. Thus a pressure difference of 800 Pa corresponds to 800 J of pressure work per cubic meter, or just 0.80 J per liter moved.
## Move equal volumes
Consider steady, incompressible flow along a streamline with negligible viscosity. In a short interval a volume $\Delta V$ enters at end 1 and an equal volume exits at end 2. The flow pattern in the region between stays the same. The inlet pressure pushes with force $P_1A_1$ through a distance $\Delta V/A_1$, doing work $P_1\Delta V$.
The fluid must also push the material ahead of it at the outlet. That removes $P_2\Delta V$ of energy. With no pump, turbine or dissipation between the locations, net pressure work equals the change in kinetic and gravitational energy carried by mass $\rho\Delta V$.
= {(P_1-P_2)}\Delta V=\tfrac12\rho\Delta V{(v_2^2-v_1^2)}+\rho g\Delta V{(y_2-y_1)}
Divide through by volume and collect the terms associated with each point.
= P_1+\tfrac12\rho v_1^2+\rho gy_1=P_2+\tfrac12\rho v_2^2+\rho gy_2
Each term is energy per volume, measured in J/m³ or Pa. Use a common elevation reference and either all absolute pressures or all pressures relative to the same reference.
## Test two limits
If both speeds vanish, pressure increases by $\rho gh$ on descending a height $h$, recovering the static result. At equal elevations a rise in speed requires a fall in pressure. When both height and speed change, compare all three terms before choosing which pressure is higher.
For water going from 1 m/s to 3 m/s at equal height, $P_1-P_2=\tfrac12(1000)(9-1)=4000$ Pa. If the outlet also rises 0.5 m, add $1000(9.8)(0.5)=4900$ Pa to the required difference.
~ flowEnergy
## Predict flow from a pressure reading
In a level pipe whose narrow section has half the upstream area, continuity requires $v_2=2v_1$. Substituting into Bernoulli’s equation gives $P_1-P_2=\tfrac32\rho v_1^2$. A measured pressure difference of 6000 Pa in water therefore implies
= v_1=\sqrt{\frac{2(P_1-P_2)}{3\rho}}=2\ \mathrm{m/s}.
The throat speed is 4 m/s. Multiply either speed by its own cross-sectional area to get the volume flow rate. This is how the pressure difference across a narrowing can serve as a flow measurement. A change of elevation would contribute to the reading and would need to be included.
> A real long pipe can lose pressure at constant height and constant speed because viscosity converts mechanical energy into thermal energy. In such a pipe a loss term is necessary.
@ A narrower pipe runs downhill
A water pipe of area 12 cm² narrows to 4.0 cm² while dropping 2.0 m. The upstream speed is 2.0 m/s and gauge pressure is 80 kPa. Predict the downstream gauge pressure for steady ideal flow. Use $\rho=1000\ \mathrm{kg/m^3}$ and $g=10\ \mathrm{m/s^2}$.
The drop and the narrowing have competing effects on the pressure. Determine the speed before making a pressure prediction.
**Use continuity.** The downstream area is one third as large, so $v_2=(A_1/A_2)v_1=6.0$ m/s. A faster stream needs more kinetic energy per unit volume.
**Balance energy per volume.** Pressure work and the loss of gravitational potential energy together provide that kinetic energy. Rearrange Bernoulli’s equation to isolate the change in pressure.
= {P_2-P_1}=\rho g{(y_1-y_2)}-\tfrac12\rho{(v_2^2-v_1^2)}
The drop frees $1000(10)(2)=20{,}000$ J/m³. Speeding up requires $\tfrac12(1000)(36-4)=16{,}000$ J/m³. Since 1 J/m³ equals 1 Pa, the pressure rises by 4.0 kPa.
= P_2=80\ \mathrm{kPa}+4\ \mathrm{kPa}=84\ \mathrm{kPa}
Both speed and pressure increase in this example because the drop supplies more than the kinetic energy gain. With equal elevations, the same change of speed would require a pressure decrease.
? Water flows steadily down a pipe of uniform diameter. How do the speed and pressure change in the ideal model? | Continuity keeps the speed constant. As elevation decreases the gravitational term falls. The pressure must increase by $\rho g$ times the drop in elevation to keep the energy per volume constant.

# Jets, timing and testing a fluid model
A tiny opening in the side of a large open tank sends water horizontally into the air. Use energy to predict the exit speed, then use projectile motion to predict where the stream lands.
^ Finding a maximum by completing a square
Consider a product $h(H-h)$ where $H$ is fixed and $h$ ranges from zero to $H$. Near either end one factor is tiny. To prove where the product is largest, expand it and insert the quantity $H^2/4$ with both signs.
= Hh-h^2=\frac{H^2}{4}-\left(h-\frac H2\right)^2
The square being subtracted is never negative. It vanishes when $h=H/2$, so the maximum is $H^2/4$. Equal departures above and below the midpoint give identical products. Taking a square root preserves their ordering because all these products are nonnegative.
## Find the exit speed
Choose point 1 at the large free surface and point 2 in the jet just outside the hole. Both experience atmospheric pressure. By continuity, the speed of the falling surface is the exit speed multiplied by the hole area divided by the much larger tank area. Treat the surface as nearly stationary. Let $h$ be the water depth above the hole.
= P_{\rm atm}+\rho gh\approx P_{\rm atm}+\tfrac12\rho v^2
= v\approx\sqrt{2gh}
This is Torricelli’s result. The speed matches that of a particle dropped through $h$. Density cancels. As the level falls the speed decreases, so use a short trial or maintain a steady water level.
## Combine the vertical and horizontal motion
Let $y$ be the height of the hole above a flat landing surface. The initial vertical speed is zero. Neglecting air resistance, the fall time obeys $y=gt^2/2$. The horizontal distance is
= x=vt=\sqrt{2gh}\sqrt{\frac{2y}{g}}=2\sqrt{hy}.
For a total water-surface height $H=h+y$, we have $x^2=4y(H-y)=H^2-4(y-H/2)^2$. This is largest at $y=H/2$. Holes symmetrically above and below that midpoint have the same ideal range for different reasons.
~ jet
## Test the prediction
Use one small hole at fixed height $y$ and change the surface level. Mark the center of the landing region for each depth and repeat. Plot $x^2$ against $h$. The predicted slope is $4y$ and the intercept is zero. Measure height from the hole center. Spread in the splash pattern limits precision.
If the measured exit speed is consistently a fraction $c$ of the ideal speed, the slope becomes $4yc^2$. A smaller slope could indicate energy loss or a jet leaving at a downward angle. Inspect the launch angle before attributing the entire difference to drag.
## Check the large-tank approximation
Suppose the hole area is $a$ and the tank area is $A$. In a short, approximately steady interval, continuity makes the surface speed $u=(a/A)v$. Include the kinetic-energy term of that surface in Bernoulli’s equation to obtain $2gh=v^2-u^2$. Substitute for $u$ and solve.
= v\approx\sqrt{\frac{2gh}{1-(a/A)^2}}
If $a/A=0.10$, the correction multiplies the familiar exit speed by $1/\sqrt{0.99}\approx1.005$. This small change helps justify ignoring the surface speed for a tiny opening. For comparable areas the tank empties rapidly and the nearly steady flow assumption itself needs examination.
@ Infer energy loss from a water jet
A small horizontal hole is 0.50 m above the floor. A class changes the depth $h$ of water above it and measures the jet’s range $x$. A plot of $x^2$ against $h$ has slope 1.62 m and negligible intercept. What fraction of the ideal exit speed does the measured jet reach? What fraction of the available energy becomes exit kinetic energy?
First express range as speed times fall time. If the actual speed is a factor $c$ times the ideal speed, decide which power of $c$ appears in the graph.
**Link the two parts of the motion.** In a broad open tank the ideal speed is $\sqrt{2gh}$. Let the actual horizontal speed be $c\sqrt{2gh}$. The drop from the hole to the ground is $y=0.50$ m, so the flight time is $\sqrt{2y/g}$.
= x=c\sqrt{2gh}\sqrt{2y/g}=2c\sqrt{hy}
**Compare the measured slope.** Squaring gives $x^2=(4yc^2)h$. The ideal slope $4y$ is 2.00 m. The ratio of measured to ideal slopes is
= c^2=\frac{1.62}{2.00}=0.81
The jet reaches **90 percent of the ideal speed**. Because kinetic energy depends on speed squared, 81 percent of the available energy becomes exit kinetic energy. Before attributing the rest to internal friction, check the launch direction and height. A downward tilt would shorten the flight and mimic a lower speed.
? The hole is 0.45 m above the ground with 0.20 m of water above it. What range do you expect? | Use the two distinct heights. The exit speed is about 1.98 m/s and the flight time about 0.303 s. Their product is $2\sqrt{0.20(0.45)}=0.60$ m.
`);
