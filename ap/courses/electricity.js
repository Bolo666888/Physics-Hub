
addLessons('electricity', 8, String.raw`
# Charge, conductors and Coulomb’s law
A charged particle can push or pull another without contact. Start by tracking the signed amount of charge, then use a vector law for the interaction. This course builds continuous charge distributions by adding many such interactions.
^ Why a vector formula can contain a cube
If $\vec R$ points from a source to an observation point, then $R=|\vec R|$ is a distance. The unit vector $\hat R=\vec R/R$ gives direction without adding a factor of length. Substitute it into an inverse-square vector law.
= \frac{\hat R}{R^2}=\frac{\vec R}{R^3}
For $\vec R=(3,4,0)$ m the vector on the right has components $(3,4,0)/125$ in inverse square meters. Its magnitude is $5/125=1/25$, exactly $1/R^2$. The numerator carries one power of length. Counting only the denominator would predict the wrong distance dependence.
## Count and conserve charge
The elementary charge magnitude is $e\approx1.602\times10^{-19}$ C. A proton has charge $+e$, an electron $-e$. An ordinary isolated object has net charge $q=ne$ for an integer $n$ that may be positive, negative or zero. A deficit of electrons leaves positive net charge. A closed system conserves total charge through contact, redistribution and particle reactions.
A conductor has mobile carriers that redistribute readily. In an insulator charges can shift locally while remaining bound. Bring a charged rod close to a neutral conductor. Opposite charge gathers nearer the rod and like charge farther away. The attraction can dominate because the closer charges experience a stronger field. A similar local separation within bound material is called polarization.
Grounding a conductor gives charge a path to or from Earth. If a negative rod is held nearby, electrons can leave through the ground. Disconnect the ground before removing the rod and a positive charge remains. This is charging by induction.
## Use a vector separation
Let $q_1$ at $\vec r_1$ be the source and $q_2$ at $\vec r_2$ the particle experiencing the force. Set $\vec R=\vec r_2-\vec r_1$, $R=|\vec R|$ and $\hat R=\vec R/R$. In vacuum Coulomb’s law is
= \vec F_{1\to2}=\frac{1}{4\pi\epsilon_0}\frac{q_1q_2}{R^2}\hat R=k_e q_1q_2\frac{\vec R}{R^3}.
The constant $k_e\approx8.99\times10^9$ N·m²/C² and $\epsilon_0\approx8.85\times10^{-12}$ C²/(N·m²). The cube in the vector denominator includes the normalization of $\vec R$. Like charges give a positive coefficient and repulsion. Opposite charges give attraction. Reversing source and target reverses $\vec R$ and hence the force.
~ coulomb
## Superpose interactions
Draw every contribution on the target separately. Add the $x$ components, $y$ components and $z$ components. Find the magnitude after the sum. Check limiting cases, such as removing one source or moving it far away.
## Locate a point where two repulsions balance
Put $+Q$ at $x=0$ and $+4Q$ at $x=L$. A small positive charge outside the interval experiences two forces in the same direction. Between the sources the two forces oppose. Equate their magnitudes, cancel the common factors and use the positive distances $x$ and $L-x$.
= \frac1{x^2}=\frac4{(L-x)^2},\qquad L-x=2x
Thus $x=L/3$, closer to the weaker source. The stronger charge needs twice the distance to give the same force. Replacing the test charge with a negative one reverses both arrows, so the balance point stays in place. A small shift along the line now draws the negative charge toward the nearer source, away from the balance point.
@ Balance the forces at the corners of a square
Four identical positive point charges $q$ occupy the corners of a square of side $a$. What charge $Q$ at the center makes the net force on each corner charge zero? Is the central charge also in force balance?
Focus on one corner. Combine the two equal perpendicular forces from the neighboring corners before adding the interaction across the diagonal. Measure the center distance carefully.
**Choose a direction by symmetry.** At the upper-right corner, the neighboring charges push right and up. Each force has magnitude $F_0=k_eq^2/a^2$. Together they give $\sqrt2 F_0$ along the outward diagonal. The opposite corner is $\sqrt2 a$ away, adding another $F_0/2$ along that same direction.
**Cancel the sum.** The central charge must pull inward, so it is negative. Its distance to the corner is half a diagonal, $a/\sqrt2$. Equating magnitudes gives
= \frac{2k_eq|Q|}{a^2}=\left(\sqrt2+\frac12\right)\frac{k_eq^2}{a^2}
= Q=-q\left(\frac{1}{\sqrt2}+\frac14\right)
The result is independent of the square’s size because every force scales as $1/a^2$. Symmetry extends the balance to the other three corners. At the center, forces from opposite corners cancel in pairs for any $Q$. This verifies equilibrium at the stated positions. Stability after a disturbance is a separate question.
? A charge $-q$ lies at $(3,4)$ m and a charge $+Q$ at the origin, with $q,Q>0$. In what direction is the force on the negative charge? | The distance is 5 m. The unit vector from the positive to the negative charge is $(3/5,4/5)$. The product of charges is negative, so the force points along $(-3/5,-4/5)$ toward the origin with magnitude $k_eQq/(5\ \mathrm m)^2$.

# Electric fields, test charges and dipoles
Instead of attaching a different force law to each possible target particle, define the force per positive unit charge at every observation point. This separates the sources of a field from the motion of an object placed in it.
^ Estimating the difference of two nearby terms
For a smooth function, the tangent approximation gives $f(x+h)\approx f(x)+hf'(x)$ and $f(x-h)\approx f(x)-hf'(x)$. Subtracting cancels the common value.
= f(x-h)-f(x+h)\approx-2hf'(x)
For $f(x)=1/x^2$ with $x$ positive and much larger than $h$, the derivative is $-2/x^3$. The difference is approximately $4h/x^3$. Each separate term falls as an inverse square at large distance. Their near cancellation leaves a result with one additional inverse power of distance, a characteristic feature of a dipole.
## Construct a vector field
For a negligibly small test charge $q_t$, define $\vec E=\vec F/q_t$ with units N/C. For fixed point sources $q_i$ at $\vec r_i$, dividing Coulomb’s law by the target charge gives
= \vec E(\vec r)=k_e\sum_i q_i\frac{\vec r-\vec r_i}{|\vec r-\vec r_i|^3}.
At each location the field line tangent gives direction. The density of lines in a consistent drawing indicates strength. Field lines leave positive charge and enter negative charge or continue to infinity. They cannot cross at a point with a unique nonzero field. A field line is generally different from a particle trajectory because velocity depends on initial conditions.
A particle of charge $q$ obeys $m\ddot{\vec r}=q\vec E$ if electricity is the only force. In a uniform field it has constant acceleration. A negative charge accelerates against the field. It need not move that way initially.
## Add a dipole’s fields
A dipole consists of charges $-q$ and $+q$ separated by distance $d$. Define $\vec p=q\vec d$ from negative to positive. Place the charges at $x=-a$ and $+a$ with $d=2a$. At an axial point $x>a$, the positive charge is closer.
= E_x=k_eq\left[\frac1{(x-a)^2}-\frac1{(x+a)^2}\right]=\frac{4k_eqax}{(x^2-a^2)^2}
For $x\gg a$ the denominator approaches $x^4$, giving $E_x\approx2k_ep/x^3$. Opposite charges cancel the leading inverse-square terms. At a point on the perpendicular bisector the perpendicular components cancel while the components opposite $\vec p$ add.
~ dipoleAxis
## Quantify the accuracy of the distant-field estimate
The exact expression and the approximation both contain $4k_eqa$. Take their ratio and cancel the common factors.
= \frac{E_{\rm far}}{E_{\rm exact}}=\frac{(x^2-a^2)^2}{x^4}=\left(1-\frac{a^2}{x^2}\right)^2.
At $x=2a$ the estimate is only $9/16$ of the exact field. At $x=8a$ it is about 97 percent of the exact value. To understand the scale, expand the square. The leading fractional shortfall is $2a^2/x^2$ when $a/x$ is small. Doubling a sufficiently large observation distance cuts that relative error roughly to a quarter while cutting the field itself roughly to an eighth.
## Place the dipole in a uniform field
The two forces are equal and opposite, so net force is zero. Their net torque is $\vec\tau=\vec p\times\vec E$, with magnitude $pE\sin\theta$. The torque tends to align $\vec p$ with $\vec E$. A nonuniform field can produce a net force because the two charges sample different field values.
@ The field across a dipole
A dipole has charges $-q$ at $(-a,0)$ and $+q$ at $(a,0)$. Derive its field at $(0,y)$ for $y>0$. At large distance compare its magnitude and direction with the field equally far away on the positive dipole axis.
The two source distances are identical, so their vector contributions share a denominator. Keep the charge signs in the numerator and add the displacement vectors with those signs.
**Write the source-to-point displacements.** From $+q$ the displacement is $(-a,y)$, and from $-q$ it is $(a,y)$. Both have length $\sqrt{a^2+y^2}$. Coulomb’s law with a vector numerator gives
= \vec E=\frac{k_eq}{(a^2+y^2)^{3/2}}\big[(-a,y)-(a,y)\big]
The $y$ components cancel, leaving a field along negative $x$. Since $\vec p=2aq\,\hat{\imath}$,
= \vec E(0,y)=-\frac{k_e\vec p}{(a^2+y^2)^{3/2}}
**Compare distant points.** For $r=y\gg a$, the denominator approaches $r^3$. The perpendicular-bisector field is approximately $-k_e\vec p/r^3$. The axial field at $x=r$ is approximately $+2k_e\vec p/r^3$. It points the other way and has twice the magnitude.
At $y=0$ the exact expression gives $-2k_eq\,\hat{\imath}/a^2$, agreeing with the two equal leftward contributions at the midpoint.
? What is the field at the midpoint of this dipole? | Each charge is distance $a$ away. At the midpoint the positive charge repels a positive test particle left and the negative charge attracts it left. The fields reinforce, giving $\vec E=-(2k_eq/a^2)\hat{\imath}$. Zero total source charge does not imply zero local field.

# From point charges to a charged rod
A wire carrying a static excess charge can contain too many individual particles to sum one at a time. Replace the collection by a continuous density and integrate contributions from small pieces. The key step is keeping source and observation coordinates distinct.
^ Distinguishing source and observation coordinates
Suppose a line of charge lies between coordinates 0 and $L$ and the field is measured at $x>L$. Use $s$ for the moving source coordinate. The separation $x-s$ decreases as $s$ moves right. In the integral below, $x$ is fixed.
= \int_0^L\frac{ds}{(x-s)^2}=\left[\frac{1}{x-s}\right]_0^L
Differentiate the proposed antiderivative with respect to $s$ to check its sign. The minus sign from the reciprocal cancels the minus sign from differentiating $x-s$. The result $1/(x-L)-1/x$ is positive and becomes small far from the rod.
## Choose a differential charge
For line charge density $\lambda$ measured in C/m, a short segment $ds$ carries $dq=\lambda\,ds$. For a surface use $dq=\sigma\,dA$ with $\sigma$ in C/m². For a volume use $dq=\rho\,dV$ with $\rho$ in C/m³. In each case $Q=\int dq$. A nonuniform density stays inside the integral.
For a source element at $\vec r\,'$ and a fixed observation point $\vec r$, write
= d\vec E=k_e\,dq\,\frac{\vec r-\vec r\,'}{|\vec r-\vec r\,'|^3}.
Sum components separately. The direction of $d\vec E$ can change from one source element to the next. Symmetry may let some components cancel before doing any integration.
## A point beyond the end of a rod
A uniform rod occupies $0\leq x'\leq L$. Find the field on its axis at $x=L+a$, where $a>0$. For positive density, every contribution points in $+x$. The distance is $L+a-x'$. Thus
= E_x=k_e\lambda\int_0^L\frac{dx'}{(L+a-x')^2}
= k_e\lambda\left(\frac1a-\frac1{a+L}\right)=\frac{k_eQ}{a(a+L)}.
Check $a\gg L$. The denominator tends to $a^2$ and the rod looks like a point charge. For $a\to0$ the ideal thin rod gives a divergent field. A finite thickness and the true distribution become important very close to the end.
~ rod
## Predict the effect of using only a few pieces
A single midpoint piece replaces the whole rod by a point charge at its center. For the graph’s 1 nC rod the distance from that point is 1.0 m, predicting 8.99 N/C. The exact integral gives $8.99/(0.50\times1.50)\approx11.99$ N/C. Why does the approximation fall short?
For $f(x')=1/(L+a-x')^2$, two differentiations give $f''=6/(L+a-x')^4>0$. The graph curves upward. Moving a small piece closer to the observation point increases its contribution more than moving an equal piece the same distance away decreases it. Each midpoint estimate misses that increase. Finer subdivisions reduce the error, especially near the closer end.
## Change the density
Suppose $\lambda(x')=cx'$ instead. From $Q=cL^2/2$, find $c=2Q/L^2$. The integral becomes $k_e(2Q/L^2)\int_0^L x'\,dx'/(L+a-x')^2$. Substitution $u=L+a-x'$ turns the integrand into terms proportional to $u^{-2}$ and $u^{-1}$. The larger density near the observation point makes the field stronger at the same total positive charge.
@ Complete the field integral for a nonuniform rod
A thin rod from $x'=0$ to $L$ has total charge $Q>0$ and density $\lambda(x')=cx'$. Find the electric field at $x=L+a$ for $a>0$. When $a=L$, compare with the uniform rod of the same charge.
Use $u=L+a-x'$ for the distance to each tiny source. Replace $x'$ in the numerator too. The nearer end then corresponds to a smaller integration variable.
**Normalize the source.** The charge is $Q=\int_0^L cx'\,dx'=cL^2/2$, so $c=2Q/L^2$. All contributions point right. Write $D=L+a$ to shorten the field integral.
= E_x=\frac{2k_eQ}{L^2}\int_0^L\frac{x'}{(D-x')^2}\,dx'
**Change variables.** With $u=D-x'$, $dx'=-du$ and $x'=D-u$. The limits $0,L$ become $D,a$. The minus sign reverses them.
= \int_a^D\left(\frac D{u^2}-\frac1u\right)du
= \left[-\frac D u-\ln\left(\frac ua\right)\right]_a^D
The ratio inside the logarithm is dimensionless. Evaluating gives $D/a-1-\ln(D/a)$. Substitute back.
= E_x=\frac{2k_eQ}{L^2}\left[\frac La-\ln\left(1+\frac La\right)\right]
At $a=L$, the coefficient of $k_eQ/L^2$ is $2(1-\ln2)\approx0.614$. The uniform rod gives $1/2$. Moving more charge toward the near end has increased the field by about 23 percent, consistent with the stronger weight given to small separations.
? A rod has density $\lambda(x)=\lambda_0(1+x/L)$ from 0 to $L$. Express $\lambda_0$ in terms of total charge. | Integrate $Q=\lambda_0[x+x^2/(2L)]_0^L=3\lambda_0L/2$. Thus $\lambda_0=2Q/(3L)$. The units are C/m as required. Replacing the density by $Q/L$ inside a position-dependent field integral would erase the redistribution.

# Using symmetry for a line, ring and disk
Symmetry can cancel an entire component of a vector integral. Draw two source elements related by a reflection and compare their contributions at the observation point before attempting the full calculation.
^ Building a disk from annuli
A ring between radii $s$ and $s+ds$ has area $2\pi s\,ds$ to first order. Suppose its contribution contains a factor $s/(s^2+z^2)^{3/2}$. Along the integral, $z$ is fixed. Choose $u=s^2+z^2$ so $du=2s\,ds$.
= \int \frac{s\,ds}{(s^2+z^2)^{3/2}}=\frac12\int u^{-3/2}\,du
The power rule gives $-u^{-1/2}+C$. To integrate from the center to the outer radius $R$, change the limits to $z^2$ and $R^2+z^2$ before evaluating. At the lower limit $\sqrt{z^2}=|z|$, important when comparing points on opposite sides.
## Perpendicular bisector of a rod
Put a uniform rod on $-a\leq x\leq a$ and observe at $(0,y)$ with $y>0$. A pair at $x$ and $-x$ gives opposite horizontal contributions. Vertical components point the same way. Distance is $\sqrt{x^2+y^2}$, and projecting each field multiplies its magnitude by $y/\sqrt{x^2+y^2}$.
= E_y=k_e\lambda\int_{-a}^a\frac{y\,dx}{(x^2+y^2)^{3/2}}
Differentiate $x/[y\sqrt{x^2+y^2}]$ to check the antiderivative. Evaluation gives $E_y=2k_e\lambda a/[y\sqrt{a^2+y^2}]$. In the infinite-line limit $a\gg y$, this becomes $2k_e\lambda/y=\lambda/(2\pi\epsilon_0 y)$.
## Axis of a ring
A ring of radius $R$ carries total charge $Q$ uniformly. Every element lies distance $\sqrt{R^2+z^2}$ from a point at axial coordinate $z$. Transverse components cancel around the circle. The common axial projection is $z/\sqrt{R^2+z^2}$. Pull all common factors outside $\int dq=Q$.
= E_z=\frac{k_eQz}{(R^2+z^2)^{3/2}}
At the center the field vanishes, while far away it approaches the point-charge result. The sign reverses across the ring plane.
~ ringAxis
## Build a disk from rings
For a uniformly charged disk of radius $R$, use rings of variable radius $s$ and charge $dq=2\pi\sigma s\,ds$. For $z>0$,
= E_z=2\pi k_e\sigma z\int_0^R\frac{s\,ds}{(s^2+z^2)^{3/2}}
Substitution $u=s^2+z^2$ gives the integral $1/z-1/\sqrt{R^2+z^2}$. Thus
= E_z=\frac{\sigma}{2\epsilon_0}\left(1-\frac{z}{\sqrt{R^2+z^2}}\right).
An extremely large disk gives the constant field of an infinite sheet on this side. For a point below the disk reverse the field direction by symmetry.
## Show that a distant disk looks like a point charge
When $z\gg R$, the two terms in parentheses in the disk formula are nearly equal. Replacing the ratio by one immediately would lose the small difference that gives the field. Instead multiply by the conjugate to write
= 1-\frac{z}{\sqrt{R^2+z^2}}=\frac{R^2}{\sqrt{R^2+z^2}(\sqrt{R^2+z^2}+z)}.
Now approximate each square root in the denominator by $z$ for a distant point above the disk. The field becomes $\sigma R^2/(4\epsilon_0 z^2)$. Since $Q=\pi R^2\sigma$, this is exactly the leading point-charge expression $k_eQ/z^2$. Near the disk center, $z\ll R$ gives the sheet limit instead.
@ Where is a ring’s axial field strongest?
A uniformly charged thin ring of radius $R$ has positive total charge $Q$. On its positive symmetry axis, locate the point of maximum field and find the field strength there. Explain why the field is weak both very close to the center and very far away.
Each element’s contribution has a distance factor and a projection onto the axis. Keep both when differentiating the field with respect to axial position.
**Build the axial expression.** At height $z$ every source element is distance $\sqrt{R^2+z^2}$ away. Transverse parts cancel in opposite pairs, while each axial part contains the projection $z/\sqrt{R^2+z^2}$. Adding $dq$ gives
= E_z=k_eQz(R^2+z^2)^{-3/2}
**Differentiate the product.** Differentiating $z$ gives the first term. Differentiating the power gives a factor $(-3/2)(2z)$ multiplied by the original $z$.
= \frac{dE_z}{dz}=k_eQ\frac{R^2+z^2-3z^2}{(R^2+z^2)^{5/2}}
The numerator changes from positive to negative at $z=R/\sqrt2$, the positive-axis maximum. Substitution gives
= E_{\max}=\frac{2k_eQ}{3\sqrt3\,R^2}
Near the center the elements pull or push mostly sideways, so very little survives the vector cancellation. Far from the ring, projection is nearly complete but the distance factor reduces the field to approximately $k_eQ/z^2$.
? Why does integrating only the magnitudes of all ring contributions give the wrong answer for its axial field? | Each point charge on the ring produces a field tilted relative to the axis. The sideways components cancel and only a fraction $z/\sqrt{R^2+z^2}$ of each signed radial contribution points along the axis. At $z=0$ the actual field is zero even though each individual field magnitude is nonzero.
`);

addLessons('electricity', 8, String.raw`
# Electric flux and Gauss’s law
Imagine a flat frame in a uniform stream. Turning the frame from face-on to edge-on reduces the projected area the stream passes through. Electric flux uses the same geometry to measure the normal component of a field across a surface.
^ Understanding the area vector
A small flat patch has area $dA$ and a chosen perpendicular direction $\hat n$. Together they form $d\vec A=\hat n\,dA$. Taking a dot product selects the component crossing the patch.
= \vec E\cdot d\vec A=(\vec E\cdot\hat n)dA
For a face of area 2 m² with outward normal $+\hat x$ in a uniform field $(3,4,0)$ N/C, the flux is $3(2)=6$ N·m²/C. The opposite face has normal $-\hat x$ and flux $-6$ N·m²/C. The $y$ component runs along both faces. On a curved surface the normal varies from patch to patch.
## Define an oriented area
Choose a unit normal $\hat n$ perpendicular to a flat surface patch. Define the area vector $d\vec A=\hat n\,dA$. The contribution to electric flux is
= d\Phi_E=\vec E\cdot d\vec A=E\cos\theta\,dA.
Here $\theta$ is the angle to the normal. A field parallel to the surface gives zero flux. A uniform field through a flat area gives $EA\cos\theta$. For curved surfaces or varying fields divide into small patches and integrate. For a closed surface always use outward normals. Outward flux is positive and inward flux negative. The unit is N·m²/C.
~ fluxAngle
## From a point charge to a closed surface
Center a sphere of radius $r$ on a charge $q$. The field is radial. Its signed normal component is $k_eq/r^2$ everywhere. The sphere’s area cancels the inverse square.
= \Phi_E=\frac{k_eq}{r^2}(4\pi r^2)=\frac q{\epsilon_0}.
For a distorted surface enclosing the charge, a small patch at distance $r$ subtends signed solid angle $d\Omega=dA\cos\theta/r^2$ measured from the source. The flux is $k_eq\,d\Omega$. All outward directions together span $4\pi$ steradians. For a source outside a closed surface, entering and leaving crossings of the same narrow cone cancel. Superposition then gives the general result.
= \oint_S\vec E\cdot d\vec A=\frac{Q_{\rm enclosed}}{\epsilon_0}
The circle on the integral denotes the complete closed surface. External charges can contribute to the field at individual patches while contributing zero net flux.
## Recognize what the law determines
An arbitrary closed surface always obeys Gauss’s law. Extracting a local field strength from the integral requires enough symmetry to know where the field is normal, tangent or constant in magnitude. A convenient imaginary surface does not itself create symmetry in the charge distribution.
## Zoom in on a small box
Take a rectangular box with side lengths $\Delta x,\Delta y,\Delta z$. The two faces normal to $x$ have outward directions of opposite sign. If the field is smooth, their combined flux is approximately
= [E_x(x+\Delta x)-E_x(x)]\Delta y\Delta z
= \frac{\partial E_x}{\partial x}\Delta V\quad\text{to first order},
where $\Delta V$ is the box volume. Repeat for the other two pairs of faces. Set the total equal to $\rho\Delta V/\epsilon_0$, divide by volume and shrink the box.
= \frac{\partial E_x}{\partial x}+\frac{\partial E_y}{\partial y}+\frac{\partial E_z}{\partial z}=\frac{\rho}{\epsilon_0}
The sum on the left is the divergence of the field. A large constant field produces zero divergence. The local change of field components reveals the volume charge density.
@ Net flux in a field that varies across a cube
A cube of side $L$ occupies $0\le x,y,z\le L$. The field is $\vec E=ax^2\hat{\imath}+by\hat{\jmath}+E_0\hat k$. Find the net outward flux and enclosed charge. How does adding a constant field change the answer?
Pair opposite faces. On each face only the field component normal to that face contributes. The outward normal reverses between the lower and upper coordinate faces.
**Count the two faces perpendicular to each axis.** At $x=L$, $E_x=aL^2$ is constant over area $L^2$. The $x=0$ face has zero $x$ component, giving $\Phi_x=aL^4$. Likewise the two $y$ faces give $\Phi_y=(bL-0)L^2=bL^3$.
**Account for the constant term.** At the top, the flux is $+E_0L^2$. At the bottom it is $-E_0L^2$ because the outward normal points down. These contributions cancel.
= \Phi_{\rm net}=aL^4+bL^3
= Q_{\rm enc}=\epsilon_0(aL^4+bL^3)
Gauss’s law fixes the enclosed charge from this total. A constant field in any direction adds equal and opposite contributions on each pair of faces. It can change the field at every point and leave the net flux unchanged. Multiplying one arbitrary corner’s field strength by the cube’s total area would miss both direction and variation.
? A point charge is at the center of a cube. How much flux passes through one face? What if the charge moves off center while remaining inside? | Initially all six faces are equivalent by symmetry, so each has flux $q/(6\epsilon_0)$. After the move the total remains $q/\epsilon_0$, but the individual faces generally have different fluxes. Even for the centered charge the field varies across a flat face.

# Spherical symmetry and enclosed charge
A spherically symmetric charge distribution is unchanged by any rotation about its center. No particular tangent direction can be preferred. The field must be radial and have equal magnitude at all points of the same radius.
^ Integrating a volume density
Suppose a sphere has charge density $\rho(s)=Cs^2$ for $0\le s\le R$. Its shells have volume $4\pi s^2\,ds$. The enclosed charge at an interior radius $r$ is
= Q(r)=4\pi C\int_0^r s^4\,ds=\frac{4\pi C r^5}{5}.
One factor of $s^2$ came from geometry and the other from density. Dividing by the total at $R$ gives $Q(r)/Q(R)=(r/R)^5$. At half radius the enclosed fraction is $1/32$. A uniform volume density would instead give $1/8$. Outside the charged sphere the integral stops at its physical edge.
## Choose a Gaussian sphere
Center an imaginary sphere of radius $r$ on the distribution. Write $\vec E=E_r(r)\hat r$, letting $E_r$ carry the sign. Since $E_r$ is constant over the surface,
= E_r(r)\,4\pi r^2=\frac{Q_{\rm enc}(r)}{\epsilon_0},\qquad E_r=\frac{k_eQ_{\rm enc}(r)}{r^2}.
A thin shell of total charge $Q$ at radius $R$ encloses no charge for $r<R$. Symmetry then gives zero interior field. For $r>R$ the full charge is enclosed and the field equals that of a central point charge. A zero inside depends on both symmetry and the absence of enclosed charge.
## Integrate a volume distribution
For a solid insulating sphere with uniform volume charge density $\rho$, a thin shell at radius $s$ carries $dq=4\pi s^2\rho\,ds$. The Gaussian radius $r$ is fixed during this integration. If $r<R$,
= Q_{\rm enc}=\int_0^r 4\pi\rho s^2\,ds=\frac{4\pi\rho r^3}{3}=Q\frac{r^3}{R^3}.
Hence $E_r=k_eQr/R^3$ inside and $k_eQ/r^2$ outside. The field rises linearly from the center and joins continuously at the boundary because no separate surface charge layer has been placed there.
~ gauss
## Generalize to a changing density
If $\rho(s)=cs$ instead, integrate $4\pi c s^3$ to get $\pi cr^4$. Thus the interior field grows like $r^2$. Use $Q=\pi cR^4$ to eliminate $c$. For a hollow distribution beginning at radius $a$, set the lower integration limit to $a$ within the material and use zero enclosed charge in an empty concentric cavity.
> For an insulating sphere the charge distribution can be fixed throughout the volume. For a conducting sphere at electrostatic equilibrium mobile excess charge redistributes to the surface.
## Work backward from a measured field
For spherical symmetry, Gauss’s law gives $Q_{\rm enc}=4\pi\epsilon_0r^2E_r$. Increase the radius by $dr$. The added shell has volume $4\pi r^2dr$ and carries charge $dQ_{\rm enc}=\rho(r)\,4\pi r^2dr$. Differentiating the enclosed-charge expression and equating the two gives
= \rho(r)=\frac{\epsilon_0}{r^2}\frac{d}{dr}\left(r^2E_r\right).
A linear field $E_r=Ar$ gives constant density $3\epsilon_0A$. In a region where $E_r=B/r^2$, the quantity $r^2E_r$ is constant, so the local density is zero even when the field is strong. This last conclusion applies at regular points in that region. It does not rule out a point charge at the origin.
@ A hollow insulating sphere with a varying density
An insulating spherical layer has inner radius $a$ and outer radius $b$. Its volume charge density is $\rho(s)=c/s$ within the material, where $c>0$. There is no other charge. Derive the field in the cavity, within the layer and outside.
At each observation radius draw a new Gaussian sphere. Its area is always $4\pi r^2$, but the upper limit in the enclosed-charge integral stops changing once $r$ passes the outer radius.
**Cavity.** For $r<a$ there is no enclosed charge. Spherical symmetry forces the field to be radial and constant in magnitude over each Gaussian sphere, so zero flux implies zero field here.
**Inside the material.** A shell of thickness $ds$ contributes $(c/s)4\pi s^2ds$. The first charged shell is at $a$, so
= Q_{\rm enc}(r)=4\pi c\int_a^r s\,ds=2\pi c(r^2-a^2)
Divide by $\epsilon_0$ and the Gaussian area to obtain the outward component for $a<r<b$.
= E_r=\frac{c}{2\epsilon_0}\left(1-\frac{a^2}{r^2}\right)
**Outside.** The charged region ends at $b$. Replace the upper integration limit by $b$ while keeping the area at observation radius $r$.
= E_r=\frac{c(b^2-a^2)}{2\epsilon_0r^2}
At $r=a$ the material expression vanishes. At $r=b$ it matches the exterior expression. The field is continuous at both boundaries because there are no additional surface sheets of charge.
? A uniform insulating sphere has surface field magnitude $E_s$. Compare the fields at $R/2$ and $2R$. | Inside the field scales directly with radius, so the first value is $E_s/2$. Outside the enclosed charge is fixed and the inverse-square law gives $E_s/4$. The interior point has twice the field magnitude of the exterior one.

# Cylindrical and planar Gaussian surfaces
The surface area through which a field spreads determines how its magnitude changes with distance. A point source spreads over spheres, a long line over cylinders and an infinite sheet over parallel planes.
^ Choosing the contributing cylinder area
A cylinder with radius $r$ and length $L$ has two disk-shaped ends of area $\pi r^2$ each. Cutting the curved side along a vertical line and unrolling it gives a rectangle of width $2\pi r$ and length $L$.
= A_{\rm side}=2\pi rL,\qquad A_{\rm ends}=2\pi r^2
For a purely radial field around the axis, the end normals are perpendicular to the field. For a field along the axis the side normals are perpendicular instead. If the field reverses across a central sheet, compare its direction with the **outward** normal separately at each end before adding the signed terms.
## Long line of charge
A uniform infinite line has translation symmetry along its length and rotational symmetry about it. Reflection rules out axial and tangential field components. Choose a coaxial cylinder of radius $r$ and length $\ell$. On the curved side the field is radial and constant in magnitude. On the two end caps it is parallel to the surface, so their flux vanishes.
= E_r(2\pi r\ell)=\frac{\lambda\ell}{\epsilon_0},\qquad E_r=\frac{\lambda}{2\pi\epsilon_0r}.
The arbitrary length cancels. This agrees with direct integration of a very long rod. For a solid cylinder of radius $R$ with uniform volume density, an interior surface encloses $\rho\pi r^2\ell$. Therefore $E_r=\rho r/(2\epsilon_0)$ inside. Outside use $\lambda=\rho\pi R^2$.
## One sheet and two sheets
For an infinite uniform nonconducting sheet in the absence of other sources, symmetry gives equal-magnitude opposite normal fields on the two sides. Use a short cylindrical pillbox centered on the sheet with cap area $A$ parallel to it. The side contributes no flux. For positive surface density $\sigma$, both caps give outward flux.
= 2EA=\frac{\sigma A}{\epsilon_0},\qquad E=\frac{\sigma}{2\epsilon_0}.
A negative sheet reverses the directions. Superpose two sheets of equal and opposite density. Outside the pair the fields cancel. Between them both point from positive to negative, giving $E=|\sigma|/\epsilon_0$. This approximates wide capacitor plates in the central region.
~ planeFields
## Keep the signs when the sheets are unequal
Let right be positive and assign the sheets signed surface densities $\sigma_1$ and $\sigma_2$ from left to right. Each contributes its density divided by $2\epsilon_0$ on its right and the negative of that on its left. The signed fields in the three regions satisfy
= 2\epsilon_0 E_L=-\sigma_1-\sigma_2
= 2\epsilon_0 E_M=\sigma_1-\sigma_2
= 2\epsilon_0 E_R=\sigma_1+\sigma_2.
If $\sigma_2=-2\sigma_1$ with $\sigma_1>0$, the two exterior fields point inward toward the pair. The middle field points right and has three times the magnitude of either exterior field. Subtracting the first equation from the second isolates $\sigma_1$ alone. That difference leads to a general rule for crossing a charged surface.
## Recognize a boundary condition
A tiny pillbox across a surface layer with charge density $\sigma$ has negligible side flux as its thickness tends to zero. The two cap normals oppose, giving $E_{\rm above,n}-E_{\rm below,n}=\sigma/\epsilon_0$ using a common upward component convention. At a conducting surface the field on the metal side is zero, leaving an exterior normal field $\sigma/\epsilon_0$ with outward-positive sign.
@ The field of a thick insulating slab
An infinite slab fills $-a<z<a$ with charge density $\rho(z)=\rho_0(1-z^2/a^2)$, where $\rho_0>0$. Find the field everywhere. Show that the exterior field agrees with a thin sheet carrying the same total charge per area.
Use a pillbox with equal-area caps at $+z$ and $-z$. Work first with $z>0$. Symmetry makes the two outward fluxes add even though the two field directions are opposite.
**Inside the slab.** Translation parallel to the faces and reflection across the midplane leave only a normal field with $E_z(-z)=-E_z(z)$. The side of the pillbox contributes zero flux. For cap area $A$ and $0<z<a$,
= 2AE_z(z)=\frac{2A\rho_0}{\epsilon_0}\int_0^z(1-s^2/a^2)\,ds
= E_z(z)=\frac{\rho_0}{\epsilon_0}\left(z-\frac{z^3}{3a^2}\right)
**Outside.** Once the cap reaches $a$, increasing its height adds no charge. Thus $E_z=2\rho_0a/(3\epsilon_0)$ above the slab. The field below has the opposite sign. The inside expression already has the correct odd symmetry, including zero at the midplane.
**Check the sheet limit.** The total charge per unit area is $\sigma=2\int_0^a\rho(s)\,ds=4\rho_0a/3$. An infinite sheet with this density gives $\sigma/(2\epsilon_0)=2\rho_0a/(3\epsilon_0)$ on the upper side, exactly the exterior result.
? Why does a single conductor surface give a different factor from one isolated uniform sheet in free space? | For a symmetric free sheet both caps carry equal outward flux and share the required total. At a conductor in electrostatic equilibrium the interior cap has zero field. The exterior cap alone carries the full flux required by the local surface charge.
`);

addLessons('electricity', 9, String.raw`
# Work, voltage and a reference potential
A small positive charge moving in the direction of an electric field gains kinetic energy if no other force does work. The field does that work at the expense of electric potential energy. Dividing out the test charge produces a quantity that describes the source configuration.
^ The sign from reversing a line integral
Imagine traveling from $A$ to $B$ along a route made from short straight pieces. Reversing the trip reverses every displacement vector while the electrostatic field at each location stays fixed. Every dot product therefore changes sign.
= \int_B^A\vec E\cdot d\vec\ell=-\int_A^B\vec E\cdot d\vec\ell
For a uniform field of 5 N/C to the right, moving 2 m right gives an integral of $+10$ V. The potential change is its negative, $-10$ V. The reverse trip has integral $-10$ V and potential change $+10$ V. Keep the order of the endpoints separate from the minus sign in the definition of voltage.
## Define a potential difference
For fixed electrostatic sources, $\vec F=q\vec E$. A displacement $d\vec\ell$ receives work $q\vec E\cdot d\vec\ell$. Electrostatic forces are conservative. Between points A and B, the work is independent of the route, and the potential energy change is its negative.
= V_B-V_A=\frac{U_B-U_A}{q}=-\int_A^B\vec E\cdot d\vec\ell
One volt is one joule per coulomb. The potential can be positive or negative depending on a chosen zero. Adding the same constant at every point leaves all measurable potential differences unchanged. Integrating the electrostatic field around a closed path gives zero.
## Evaluate a uniform field
If $\vec E$ is uniform, it factors out of the integral. Sum the displacement vectors along the entire path to get $\Delta\vec r$.
= \Delta V=-\vec E\cdot\Delta\vec r
For a field $200\hat{\imath}$ N/C, a displacement $0.030\hat{\imath}+0.040\hat{\jmath}$ m gives a change of $-6.0$ V. The perpendicular displacement contributes nothing. Moving a charge of $-2.0$ μC through this route raises potential energy by $12$ μJ, so the field does $-12$ μJ of work.
~ referenceVoltage
## Calculate the potential change along both routes
The slanted route is 5 cm long. Only the component along the rightward field matters. Its direction cosine is $3/5$, giving $-200(0.050)(3/5)=-6$ V. On the orange route the horizontal leg contributes $-200(0.030)=-6$ V and the vertical leg contributes zero. Returning along the other route changes the sign, so the complete loop gives zero.
Choosing $V_A=8$ V gives $V_B=2$ V. Choosing $V_A=0$ V gives $V_B=-6$ V. Both assignments predict the same 12 μJ rise for a $-2$ μC charge. The freedom to choose a reference removes one unknown constant without altering any force or energy change.
## Account for kinetic energy
If the electric field alone does work on a particle, $\Delta K=-q\Delta V$. A positive particle released from rest accelerates toward lower potential. A negative one accelerates toward higher potential. If an external agent moves a charge slowly with negligible kinetic energy change, $W_{\rm ext}=q\Delta V$. Signs reverse when switching between work by the field and work by the agent.
@ Voltage across a field that changes direction
Along a line the electrostatic field is $E_x=E_0(1-2x/L)$, where $E_0,L>0$. Take $V(0)=0$. Find the potential at $L/2$ and $L$. Can a positive charge released from rest at zero move through the midpoint even though the field there vanishes?
Voltage change is the negative signed area under the field graph. Use the area up to the midpoint to find the energy gained before the field changes direction.
**Integrate from the reference point.** With a temporary coordinate $s$ along the line,
= V(x)=-E_0\int_0^x(1-2s/L)\,ds
= V(x)=-E_0x+\frac{E_0x^2}{L}
At the midpoint $V=-E_0L/4$. At the far end $V=0$. The equal positive and negative triangular areas cancel only after the whole interval has been traversed.
**Use the energy change.** Let the particle have charge $q>0$ and mass $m$. From rest it gains kinetic energy $-q[V(L/2)-V(0)]=qE_0L/4$. Its speed there is
= v_{\rm mid}=\sqrt{\frac{qE_0L}{2m}}
Zero field at the midpoint gives zero instantaneous acceleration, while the preceding positive field has already supplied speed. The particle passes through, then the negative field slows it. It comes to rest at $L$, where the field points back toward the midpoint.
? The field in a region is $E_x=ax^2$ and all other components vanish. Find $V(x)$ if $V(0)=V_0$. | Integrate along the $x$ axis using a temporary coordinate $s$. The result is $V(x)=V_0-\int_0^x as^2\,ds=V_0-ax^3/3$. Differentiating and reversing the sign recovers $E_x=ax^2$.

# Potential of point charges and energy of an assembly
For a finite collection of charges a convenient reference is zero potential infinitely far away. A radial integral gives the point-charge potential, and scalar addition then handles complicated arrangements.
^ Summing scalars with signed sources
A signed scalar has one numerical value at a point. Suppose two source terms at a point enter the potential in the combination $2q/r-q/(r/2)$. The closer negative charge contributes twice the magnitude it would at distance $r$.
= \frac{2q}{r}-\frac{q}{r/2}=\frac{2q}r-\frac{2q}r=0
Rotating either source around the observation point at the same distance leaves these two scalar terms unchanged. Its vector field direction rotates, so the vector sum can change. A zero of the potential with a chosen reference tells you the value of a scalar function. To infer a zero field, you need information about its local slopes.
## Integrate an inverse-square field
A point charge $Q$ produces field $k_eQ\hat r/r^2$. Along a radial path $d\vec\ell=\hat r\,ds$ where $s$ measures distance outward. Change the endpoint from infinity to the desired radius.
= V(r)=-\int_\infty^r\frac{k_eQ}{s^2}\,ds=\frac{k_eQ}{r}
A path that includes sideways portions gives the same result because only the radial projection contributes. For several charges the integral of the vector sum is the sum of the individual integrals, giving $V=\sum k_eq_i/r_i$. A negative charge contributes a negative potential. Field direction does not enter this scalar sum.
~ field
## Assemble a system from infinity
Bring in a first charge $q_1$ with no other charges present. This introduces no pair energy. Bringing in $q_2$ at separation $r_{12}$ requires $q_2V_1=k_e q_1q_2/r_{12}$ of external work for a slow transfer. A third charge interacts with both earlier ones.
= U_{\rm system}=k_e\sum_{i<j}\frac{q_iq_j}{r_{ij}}=\frac12\sum_i q_i V_{\rm others}(\vec r_i).
The restriction $i<j$ counts each pair once. The second form counts each twice before halving. Exclude the infinite self-potential of an ideal point charge. A particle in an already fixed external potential has interaction energy $qV_{\rm ext}$ with that external distribution, with no extra half factor.
## Evaluate a configuration
Place $+q,+q,-2q$ at the corners of an equilateral triangle of side $a$. In units of $k_eq^2/a$ the three pair energies are $+1,-2,-2$. The sum is $-3$. Separating all three quasistatically to infinity requires positive external work $3k_eq^2/a$. The net charge of zero does not make the interaction energy zero.
## Recover a force from the energy of one pair
Hold charge $q_1$ fixed and let $q_2$ move radially outward. The only changing pair energy is $U(r)=k_e q_1q_2/r$ if there are no other charges. Taking its negative derivative gives the signed radial force.
= F_r=-\frac{dU}{dr}=\frac{k_e q_1q_2}{r^2}
For like charges $U$ decreases as they separate, so the field does positive work on the outgoing charge. For opposite charges $U$ rises toward zero, so separation requires an energy supply if the particle starts at rest. In a larger assembly, differentiate only terms that depend on the coordinate being varied. The energy of pairs held at fixed separation contributes nothing to that force.
@ Remove a charge from an alternating square
Four charges at the corners of a square of side $a$ alternate $+q,-q,+q,-q$ around the perimeter. Find the energy required to assemble the arrangement slowly from infinity. Then find the external work to remove one positive charge to infinity with the others held fixed.
There are four sides and two diagonals. Each is one distinct interaction pair. For removal, compare just the three pairs containing the departing charge.
**Build the system one pair at a time.** Each side joins opposite charges at distance $a$, contributing $-k_eq^2/a$. The diagonals join like charges at distance $\sqrt2a$. The signed work of slow assembly equals the final potential energy relative to infinite separation.
= U_i=\frac{k_eq^2}{a}\left(-4+\frac{2}{\sqrt2}\right)
The negative sign means the external agent must remove energy during assembly to keep the charges nearly stationary.
**Remove one corner.** It is attracted by two neighbors and repelled by its diagonal partner. Its three initial interaction terms have sum
= U_{\rm linked}=\frac{k_eq^2}{a}\left(-2+\frac1{\sqrt2}\right)
Each of these terms becomes zero at infinity. The other three pairs are unchanged, so $W_{\rm ext}=-U_{\rm linked}=(2-1/\sqrt2)k_eq^2/a$, a positive amount. The departing charge accounts for half the original pair energy by symmetry. Counting the whole system’s energy as its removal cost would also remove interactions that still exist.
? At the midpoint of two identical positive charges $Q$ separated by $2a$, find the work required to bring a small third charge $q>0$ slowly from infinity. | The two potentials have the same sign and each contributes $k_eQ/a$. Thus $W_{\rm ext}=2k_eQq/a$. The midpoint field vanishes by vector cancellation. That local zero says nothing about the work accumulated along the entire approach.
`);

addLessons('electricity', 9, String.raw`
# Continuous sources and scalar integration
A potential integral can be simpler than a field integral because every source element contributes a number. Once the potential is known as a function of position, differentiating can recover a field component.
^ Recognizing a logarithm in a source integral
The antiderivative of $1/u$ is $\ln|u|$ away from zero. A definite integral between positive distances gives a difference of logarithms, which combines into the logarithm of a ratio.
= \int_a^b\frac{du}{u}=\ln b-\ln a=\ln\frac ba
The ratio is dimensionless. If the distance to the nearest source element is $a$ and the farthest is $a+L$, the logarithm can be written $\ln(1+L/a)$. For a short rod far away, $L/a$ is small and the tangent approximation $\ln(1+x)\approx x$ gives a quick check of the limiting form.
## Write a source-element integral
With the potential zero at infinity for a localized source, a small charge element contributes $dV=k_e\,dq/s$, where $s$ is its distance from the observation point. The integral is
= V(\vec r)=k_e\int\frac{dq}{|\vec r-\vec r\,'|}.
Use $dq=\lambda\,d\ell$, $\sigma\,dA$ or $\rho\,dV_{\rm volume}$ as appropriate. The symbol $V$ for voltage must be distinguished from a volume element. The sign of each contribution comes from its charge density. No sine or cosine projection is necessary.
## A rod and a logarithm
A uniform rod spans $0\leq x'\leq L$. Observe on the axis at coordinate $x>L$. The separation is $x-x'$. At fixed $x$,
= V(x)=k_e\lambda\int_0^L\frac{dx'}{x-x'}=k_e\lambda\ln\frac{x}{x-L}.
The logarithm contains a dimensionless ratio. Differentiate with respect to the observation coordinate $x$ and reverse the sign to get $E_x=k_e\lambda[1/(x-L)-1/x]$, matching direct integration. Far from the rod the logarithm is approximately $L/x$ and the potential approaches $k_eQ/x$.
## Ring and disk potentials
At an axial coordinate $z$ every part of a thin ring is $\sqrt{R^2+z^2}$ away. Thus
= V(z)=\frac{k_eQ}{\sqrt{R^2+z^2}},\qquad E_z=-\frac{dV}{dz}=\frac{k_eQz}{(R^2+z^2)^{3/2}}.
~ ringV
A disk of radius $R$ is a sequence of rings of radius $s$ with $dq=2\pi\sigma s\,ds$. Integrate their potentials. The antiderivative of $s/\sqrt{s^2+z^2}$ is $\sqrt{s^2+z^2}$.
= V(z)=2\pi k_e\sigma\left(\sqrt{R^2+z^2}-|z|\right)
The absolute value comes from $\sqrt{z^2}$. It makes the potential symmetric above and below the disk. Its derivative changes sign across the sheet.
## Why the disk potential has a corner
Differentiate the absolute value on each side separately. For $z>0$, $d|z|/dz=1$. For $z<0$, it is $-1$. Take the negative derivative of the disk potential and approach the center from each side.
= E_z(0^+)=2\pi k_e\sigma,\qquad E_z(0^-)=-2\pi k_e\sigma
Their difference is $4\pi k_e\sigma=\sigma/\epsilon_0$, exactly the field jump predicted by a Gaussian pillbox. Meanwhile $V(0^+)=V(0^-)=2\pi k_e\sigma R$. Integrating a bounded field over a vanishing distance gives a vanishing voltage change, even though the field itself is discontinuous. Keeping the absolute value is essential to obtaining both sides.
@ The potential above a charged annulus
An insulating flat annulus has inner radius $a$, outer radius $b$ and uniform positive surface charge density $\sigma$. Find the potential on the axis at height $z$ with zero at infinity. Differentiate to obtain the field and check the center of the opening.
Build the annulus from thin circular rings. Every point on one ring is the same distance from the observation point, so its scalar contribution needs no direction factor.
**Choose an element.** A ring of radius $s$ and width $ds$ has area $2\pi s\,ds$ and charge $2\pi\sigma s\,ds$. Every bit of it is distance $\sqrt{s^2+z^2}$ from the axis point. The opening removes the interval from zero to $a$.
= V(z)=2\pi k_e\sigma\int_a^b\frac{s\,ds}{\sqrt{s^2+z^2}}
Use $u=s^2+z^2$, with $du=2s\,ds$. The antiderivative with respect to $s$ is $\sqrt{s^2+z^2}$.
= V=2\pi k_e\sigma\left(\sqrt{b^2+z^2}-\sqrt{a^2+z^2}\right)
**Recover the field.** Symmetry removes transverse components. Differentiate each square root with respect to $z$ and include the negative sign.
= E_z=2\pi k_e\sigma z\left(\frac1{\sqrt{a^2+z^2}}-\frac1{\sqrt{b^2+z^2}}\right)
At $z=0$ the field is zero but the potential is $2\pi k_e\sigma(b-a)>0$. Opposite pieces cancel as vectors while their scalar potentials add. For positive $z$ the field points upward, away from the positive charge.
? On the axis of a positively charged ring, where is the potential largest and what is the field there? | The denominator $\sqrt{R^2+z^2}$ is smallest at $z=0$. The axial potential is then $k_eQ/R$. Its derivative vanishes, giving zero axial field. The transverse components also cancel by symmetry. This is an axial maximum and does not establish a maximum in every direction.

# The gradient and equipotential maps
A potential map contains the field even where no arrows are drawn. Recovering the field requires a local rate of change, including the direction along which the change is measured.
^ Estimating a change along any direction
Suppose the gradient of a potential is $(3,-4)$ V/m. An infinitesimal displacement $(dx,dy)$ changes the potential by $dV=3\,dx-4\,dy$. For a small step of length $ds$ in the direction $(4/5,3/5)$, substitute $dx=(4/5)ds$ and $dy=(3/5)ds$.
= \frac{dV}{ds}=3\frac45-4\frac35=0
That direction is tangent to an equipotential curve at the point. A step along the gradient’s own unit direction $(3/5,-4/5)$ would instead give a slope of $5$ V/m. Normalize a direction vector before using it to determine the rate per unit length.
## Derive the component rule
From $dV=-\vec E\cdot d\vec\ell$ take a tiny displacement in the $x$ direction while holding $y$ and $z$ fixed. Then $dV=-E_xdx$ and $E_x=-\partial V/\partial x$. The partial derivative symbol means that the other coordinates are held fixed. Repeat along the remaining directions.
= \vec E=-\nabla V=-\left(\frac{\partial V}{\partial x}\hat{\imath}+\frac{\partial V}{\partial y}\hat{\jmath}+\frac{\partial V}{\partial z}\hat k\right)
The gradient points toward the most rapid increase of potential. The electric field points toward the steepest decrease. For motion along a unit vector $\hat u$, $dV/ds=-\vec E\cdot\hat u$. This reveals one projection of the field. A constant potential measured along a line does not imply zero field perpendicular to it.
## Read contours and units
Along an equipotential $dV=0$. Every tangent vector to an ordinary equipotential surface is perpendicular to $\vec E$. Where equal voltage steps are closer together the field is stronger. Estimate $E\approx|\Delta V|/\Delta s$ using the separation measured normally between neighboring contours. Units of V/m equal N/C.
If the 12 V and 9 V contours are 0.020 m apart in the normal direction, the average component toward the 9 V side is about 150 V/m. A densely measured local tangent gives a better estimate than widely separated contours if the field varies appreciably.
~ equipotential
## Differentiate a two-dimensional potential
Let $V(x,y)=3x^2-4xy+2y$ in SI units. Differentiation holding $y$ fixed gives $\partial V/\partial x=6x-4y$. Holding $x$ fixed gives $\partial V/\partial y=-4x+2$.
= \vec E=(4y-6x)\hat{\imath}+(4x-2)\hat{\jmath}
At $(1,2)$ m the field is $(2,2)$ V/m. A positive charge there initially accelerates equally toward positive $x$ and $y$ if no other force acts.
## Predict a change along a diagonal
At $(1,2)$ m the field points northeast. Take a small step of length $ds$ along $\hat u=(\hat{\imath}+\hat{\jmath})/\sqrt2$. Because both coordinates change, the potential change uses both partial derivatives.
= \frac{dV}{ds}=-\vec E\cdot\hat u=-\frac{2+2}{\sqrt2}=-2\sqrt2\ \mathrm{V/m}
For a step in the perpendicular direction $(\hat{\imath}-\hat{\jmath})/\sqrt2$, the first-order change is zero. A **finite** straight step tangent to an equipotential can still change the potential if the contour curves. To stay at exactly the same potential, continuously update the direction to follow the contour.
@ Move along an equipotential
Suppose $V(x,y)=a(x^2-y^2)$ with $a=2.0$ V/m². Find the electric field at $(3,2)$ m, the local direction of steepest voltage decrease and a unit vector tangent to the equipotential there. How much work does the field do on a charge moving along that contour?
Find both partial derivatives. A small displacement along a contour has $dV=0$, so its direction is perpendicular to the gradient.
**Take the partial derivatives.** Differentiate with respect to $x$ at fixed $y$, then to $y$ at fixed $x$. The field is the negative gradient.
= \vec E=(-2ax,2ay)=(-12,8)\ \mathrm{V/m}
A small step along $\vec E$ produces the fastest decrease in potential per meter because $dV=-\vec E\cdot d\vec r$. Divide the field by its length $4\sqrt{13}$ V/m to get the unit direction $(-3,2)/\sqrt{13}$.
**Find a perpendicular direction.** Here $dV=12\,dx-8\,dy$ in SI units. A tangent displacement must satisfy $dy/dx=3/2$. One unit tangent is
= \hat t=\frac{(2,3)}{\sqrt{13}}
Its dot product with $\vec E$ vanishes. Every point on the same contour has potential $2(9-4)=10$ V. Thus the field does **zero work** along the contour, even if the path curves. A long straight step along the initial tangent may leave the contour, so use the local direction only locally.
? Measurements give $V(x,0)=5$ V all along the $x$ axis. Which components of $\vec E$ must vanish there? | Only the component along the measured line is fixed to zero, $E_x=0$. For example $V=5+3y$ has the required measured values but a nonzero field $E_y=-3$ V/m. A full three-dimensional region of constant potential would give zero field throughout that region.

# Piecewise potential from symmetric fields
Inside and outside a charge distribution the field can follow different expressions. Split the potential integral at every boundary. A value calculated at the boundary supplies the integration constant for the next region.
^ Matching two formulas at a boundary
A piecewise function can have different formulas on either side of a boundary. Suppose the outer potential is $A/r$ for $r\ge R$ and the inner potential has the form $C-Br^2$ for $r<R$. For continuity the two values at $R$ must agree.
= C-BR^2=\frac AR,\qquad C=\frac AR+BR^2
This determines the missing constant in the inner formula. The slopes at the surface are $-2BR$ from inside and $-A/R^2$ from outside. Continuity of the value alone does not make these slopes equal. A sheet of surface charge can produce a jump in the normal field.
## A charged spherical shell
For a shell of radius $R$ and charge $Q$, the outside field is $k_eQ/r^2$ radial. With $V(\infty)=0$, the exterior potential is $k_eQ/r$. The interior field is zero. Integrating a zero field from $R$ to any interior point leaves the boundary value unchanged.
= V(r)=\begin{cases}k_eQ/R & r\leq R\\ k_eQ/r & r\geq R\end{cases}
The potential is continuous at the surface. Its derivative jumps because the electric field changes there. A conductor at electrostatic equilibrium has a constant interior potential which can differ from zero.
## A uniformly charged solid insulator
The outside value at $R$ is again $k_eQ/R$. Inside, Gauss’s law gives $E_r=k_eQr/R^3$. Continue inward from the known boundary and remember that the upper limit is smaller than the lower limit.
= V(r)=\frac{k_eQ}{R}-\int_R^r\frac{k_eQs}{R^3}\,ds
= \frac{k_eQ}{2R}\left(3-\frac{r^2}{R^2}\right)\qquad (r\leq R)
The central value is $3k_eQ/(2R)$. At the surface the interior and exterior values and their first derivatives match for this volume distribution. Differentiate to check. Setting the potential to zero at the center as well as infinity would assign two incompatible references.
~ sphereVoltage
## Reproduce the center value by adding shells
Divide the uniform solid sphere into thin shells of radius $s$. A shell carries $dq=4\pi\rho s^2ds$. Every patch on that shell is the same distance $s$ from the central observation point. The entire shell contributes $k_e\,dq/s$ at the center.
= V(0)=4\pi k_e\rho\int_0^R s\,ds=2\pi k_e\rho R^2
Use $\rho=3Q/(4\pi R^3)$ to recover $3k_eQ/(2R)$. The integrand is finite as $s$ approaches zero because each smaller shell contains less charge. Opposite patches cancel in the vector field at the center, while their scalar potential contributions have the same sign.
## Choose finite references for infinite sources
For an infinitely long uniform line, $E_r=\lambda/(2\pi\epsilon_0r)$. Integrate between two finite radii.
= V(b)-V(a)=-\frac{\lambda}{2\pi\epsilon_0}\ln\frac ba
As $b$ tends to infinity the logarithm diverges. Setting $V(\infty)=0$ is unsuitable for this ideal source. Set a finite reference radius instead. An ideal infinite plane also calls for a finite reference because its field does not decrease with distance.
@ Set the voltage inside a coaxial cable
A long solid conducting cylinder of radius $a$ carries positive charge per length $\lambda$. A concentric metal shell extends from $b$ to $c$ with $a<b<c$ and carries $-\lambda$ per length. With $V(b)=0$, derive $V(r)$ for the inner conductor, gap, shell and exterior. Neglect end effects.
First identify every region with zero field. In the gap use a cylindrical Gaussian surface. Integrate from a known boundary voltage, enforcing continuity across each surface.
**Determine the field.** Within either metal the electrostatic field vanishes. A coaxial Gaussian cylinder of length $\ell$ in the gap encloses $\lambda\ell$. The curved surface carries all the flux.
= E_r(2\pi r\ell)=\frac{\lambda\ell}{\epsilon_0}
Outside the shell the total enclosed charge per length is zero, giving zero exterior field by symmetry. The shell and exterior therefore share the reference potential zero.
**Move inward from the shell.** In the gap $E_r=\lambda/(2\pi\epsilon_0 r)$ points outward. Reversing the integration limits when moving inward makes the potential rise.
= V(r)=-\int_b^r\frac{\lambda}{2\pi\epsilon_0s}\,ds
= V(r)=\frac{\lambda}{2\pi\epsilon_0}\ln\frac br,\qquad a<r<b
Inside the solid conductor and on its surface, $V$ equals $\lambda\ln(b/a)/(2\pi\epsilon_0)$. Potential is continuous at $a$ and $b$. Its radial slope changes abruptly at the charge layers, which is how the field can jump without a jump in voltage.
? A small positive charge starts at the center of a fixed uniformly charged positive insulating sphere. How much work would the field do in taking it to the surface along a narrow ideal passage? | The potential drop is $3k_eQ/(2R)-k_eQ/R=k_eQ/(2R)$, giving $W_{\rm field}=k_eqQ/(2R)$. Exactly at the center the field vanishes, so a particle precisely at rest there would need a perturbation to begin moving.

# Potential energy, dipole orientation and stability
Potential is a property of a source arrangement at a point. Potential energy also depends on the object placed there. This distinction is essential for predicting stability and the direction of a force.
^ Classifying equilibrium by a second derivative
Take an angular energy $U=-C\cos\theta$ with $C>0$. Its first derivative is $C\sin\theta$, so stationary orientations occur at integer multiples of $\pi$. To distinguish them, differentiate again.
= U''(\theta)=C\cos\theta
At zero the second derivative is positive, giving a local minimum. At $\pi$ it is negative, giving a local maximum. For a small angular displacement $\delta$ around an equilibrium $\theta_0$, the energy change begins with $\tfrac12 U''(\theta_0)\delta^2$ when this coefficient is nonzero. The sign tells whether a small rotation in either direction raises or lowers the energy.
## Determine force from a particle’s energy
For a test charge $q$ in a fixed field, $U=qV$. Then $\vec F=-\nabla U=-q\nabla V=q\vec E$. Along a constrained line an equilibrium requires $dU/dx=0$. A local minimum is stable against small displacements along that line. A maximum is unstable. For $q<0$ a potential maximum corresponds to a potential-energy minimum.
For the axis of a positively charged ring, $V(z)=k_eQ/\sqrt{R^2+z^2}$. The axial field near $z=0$ is approximately $k_eQz/R^3$. A negative charge constrained to that axis therefore feels $F_z\approx-|q|k_eQz/R^3$. This is a restoring force and gives small oscillations of angular frequency $\sqrt{|q|k_eQ/(mR^3)}$. This test addresses motion along the axis only.
## Rotate a dipole in a uniform field
Let the dipole moment $\vec p$ make angle $\theta$ with the field. Each force on the two opposite charges has magnitude $qE$, and their lines of action are separated by $d\sin\theta$. The torque component in the direction of increasing $\theta$ is $-pE\sin\theta$.
= U(\theta)-U(\pi/2)=-\int_{\pi/2}^{\theta}(-pE\sin u)\,du
Setting $U(\pi/2)=0$ gives $U=-pE\cos\theta=-\vec p\cdot\vec E$. Aligned dipoles minimize energy. An antiparallel dipole also has zero torque but is at a maximum. A slight angular disturbance drives it away.
~ tiltDipole
## Verify the torque by adding the two potential energies
Take the field along $+x$ and put the center at $x=0$. The charges lie at $x_+=d\cos\theta/2$ and $x_-=-d\cos\theta/2$. In a uniform field $V(x)=V_0-Ex$. Multiply the potential at each position by its charge and add.
= U=qV(x_+)-qV(x_-)=-qEd\cos\theta
The arbitrary $V_0$ cancels because the dipole has zero total charge. The mutual interaction of its charges is also constant for fixed separation, so it contributes no torque. Finally $-dU/d\theta=-pE\sin\theta$, the same signed moment obtained directly from the forces. Where the energy graph is steepest, the turning effect is largest.
## Move through a nonuniform field
For a small aligned dipole with fixed magnitude $p$ in a slowly varying field $E(x)$ along $x$, the energy is approximately $-pE(x)$. The axial force is $p\,dE/dx$. The two opposite charges no longer feel equal force magnitudes and the dipole tends toward greater field strength.
@ A dipole oscillates about alignment
A rigid electric dipole of magnitude $p$ can turn without friction about its center on a fixed axis perpendicular to a uniform field $E$. The dipole rotates in the plane containing the field. Its rotational inertia is $I$. Derive the small-angle period and the maximum angular speed after release from rest at angle $\theta_0$ with $0<\theta_0<\pi$.
Use the field torque to find the small-angle equation. For the greatest speed, use the full angular potential energy without expanding the cosine.
**Choose the stable orientation.** The potential $U=-pE\cos\theta$ is lowest at alignment. The minus derivative gives the restoring torque $-pE\sin\theta$. Therefore
= I\ddot\theta=-pE\sin\theta
For $|\theta|\ll1$ in radians, $\sin\theta\approx\theta$. Comparison with $\ddot\theta+\omega_0^2\theta=0$ gives $\omega_0^2=pE/I$ and
= T\approx2\pi\sqrt{\frac{I}{pE}}
**Keep the exact energy for a finite release.** The angular speed is largest at minimum potential. The loss in potential energy from the release angle to zero is $pE(1-\cos\theta_0)$.
= \omega_{\max}=\sqrt{\frac{2pE}{I}(1-\cos\theta_0)}
For small release angles, $1-\cos\theta_0\approx\theta_0^2/2$, giving $\omega_{\max}\approx\theta_0\omega_0$. This agrees with differentiating the small-oscillation solution. The energy calculation for maximum speed also works at larger angles where the simple period estimate becomes inaccurate.
? A dipole is turned slowly from parallel to antiparallel in a uniform field. How much work must an external agent supply? | Its energy rises from $-pE$ to $+pE$. For negligible kinetic energy change the required work is $\Delta U=2pE$. The net electric force is zero throughout the turn, but the agent must oppose the electric torque.
`);

addLessons('electricity', 10, String.raw`
# Electrostatic equilibrium and shielding
A metal contains mobile electrons. A static electric field inside its conducting material would drive those electrons. They rearrange in response to applied fields until there is no net interior field in electrostatic equilibrium.
^ Combining a ratio with a fixed total
If two quantities satisfy $Q_1/R_1=Q_2/R_2$ and their sum is known, define the common ratio as $k$. Then $Q_1=kR_1$ and $Q_2=kR_2$. Adding the two equations gives
= k=\frac{Q_{\rm total}}{R_1+R_2}.
For radii in the ratio $2:5$ and total charge $-14$ nC, the shares are $2/7$ and $5/7$ of the total, giving $-4$ and $-10$ nC. Equal charge-to-radius ratios model connected spherical conductors when each one’s own potential dominates the contribution from the other.
## Derive three surface properties
First, $\vec E=0$ throughout the conducting material in equilibrium. The potential difference between any two points connected through that material is $-\int\vec E\cdot d\vec\ell=0$. A connected conductor therefore occupies a single potential, which may differ from ground.
Second, a small Gaussian surface completely inside the material has zero flux and encloses zero net charge. Any excess charge in an ordinary homogeneous solid conductor at equilibrium resides on surfaces. This does not remove the positive and negative charges that already balance inside the metal.
Third, an electric field component tangent to the surface would move charges along it. The exterior electrostatic field must be normal to the surface. A pillbox just crossing the boundary has no flux through its metal cap. Taking its thickness to zero gives
= E_{{\rm out},n}A=\frac{\sigma A}{\epsilon_0},\qquad \vec E_{\rm out}=\frac{\sigma}{\epsilon_0}\hat n.
Here $\hat n$ points out of the conductor and $\sigma$ can be negative. High-curvature tips can accumulate large charge density. For two widely separated conducting spheres held at the same potential, $k_eQ_1/R_1\approx k_eQ_2/R_2$. The smaller sphere carries less total charge but larger $Q/(4\pi R^2)$.
~ metalPair
## Calculate how much charge crosses the wire
Give the pair total charge $Q$. Equilibrium requires a common potential $V$ and charge conservation requires $Q_1+Q_2=Q$. Since $Q_i\approx VR_i/k_e$, substitution gives
= V\approx\frac{k_eQ}{R_1+R_2},\qquad Q_1\approx Q\frac{R_1}{R_1+R_2}.
If the 5 cm sphere began with all 12 nC and the other radius is 10 cm, the first sphere ends with 4 nC. Electrons carrying a total charge of $-8$ nC moved from the larger sphere to the smaller. The net force on a mobile carrier in the wire now vanishes. At the two surfaces the approximate fields $V/R_i$ still differ.
## Explain an empty cavity
The wall of an enclosed cavity is at the conductor’s one potential. In a cavity with no internal charges, the electrostatic solution is that same constant potential throughout. Thus the cavity has zero electric field even if outside sources polarize the outer surface. An external field can affect the conductor’s overall potential without producing a static field in a closed empty cavity.
Grounding makes the conductor share a reference potential with Earth and allows charge exchange. An isolated conductor instead retains its total charge while its potential can change.
@ A neutral metal slab in a uniform field
A wide neutral conducting slab extends from $z=0$ to $z=t$. Distant fixed sources would produce a uniform upward field $E_0\hat k$ without the slab. Ignoring edges, derive the induced charge density on each face and compare the potentials of the two faces.
The metal must stay neutral and its internal static field must be zero. Model the induced charges as two opposite sheets and superpose their fields with the original field.
**Locate the negative charge.** The applied field pushes mobile electrons downward. Call the lower face density $-\sigma$ and the upper density $+\sigma$. Equal face areas and zero net charge require equal magnitudes.
**Cancel the internal field.** Each widely extended sheet produces magnitude $\sigma/(2\epsilon_0)$ on either side. Inside the slab both contributions point down. Above and below the slab the induced contributions cancel each other.
= E_{\rm metal}=E_0-\frac{\sigma}{\epsilon_0}=0
Hence $\sigma_{\rm top}=+\epsilon_0E_0$ and $\sigma_{\rm bottom}=-\epsilon_0E_0$. The exterior field remains upward with magnitude $E_0$ under the ideal sheet assumptions.
**Compare the faces.** Along a path through the metal the voltage change is
= V(t)-V(0)=-\int_0^tE_{\rm metal}\,dz=0
Opposite induced charges can occupy the faces of one equipotential conductor. The electric field of those charges cancels the applied field inside. Omitting the distant sources would give a different voltage prediction.
? Far apart, two initially neutral spheres of radii $R$ and $3R$ share a wire and are given total charge $+8$ nC. The wire is removed. The larger sphere alone is grounded, then isolated. Estimate each final charge. | The connected spheres share charge in the ratio $1:3$, so their charges are initially $+2$ nC and $+6$ nC. Once the wire is removed the smaller sphere has no path to exchange charge and retains $+2$ nC. Ground supplies electrons to the larger sphere until its potential is zero. Neglecting the distant smaller sphere’s influence, its final charge is approximately zero.

# Charge inside a conducting shell
A point charge sits in a cavity surrounded by metal. The field inside the metal is zero, yet the field in the cavity can be large. Distinguish the cavity, the conductor itself and the exterior before applying Gauss’s law.
^ Keeping separate totals for nested regions
Suppose a cavity contains charge $q$, the surrounding conductor has net charge $Q$, and its two surfaces hold $a$ and $b$. The charge inside a closed surface drawn entirely in the metal around the cavity is $q+a$. The net charge belonging to the metal itself is $a+b$.
If the first sum vanishes and the second equals $Q$, solve them in order.
= a=-q,\qquad b=Q-a=Q+q
A surface outside everything encloses $q+a+b=q+Q$. This check still works for negative values. Write down exactly which charges each surface encloses before substituting any signs.
## Find induced charges without symmetry
Let the charge inside the cavity be $q$ and the conducting shell have total charge $Q_s$. Draw a closed Gaussian surface entirely within the metal surrounding the cavity. Since the field is zero there, the total enclosed charge vanishes.
= q+Q_{\rm inner}=0,\qquad Q_{\rm inner}=-q
The isolated conductor retains its total charge, so $Q_{\rm outer}=Q_s-Q_{\rm inner}=Q_s+q$. These totals hold even if the point charge is off center. The inner surface distribution generally becomes nonuniform near an off-center charge. A spherical Gaussian surface in the cavity cannot then give the local field by simply dividing the flux by its area.
~ shielding
## Solve the concentric case
Place $+q$ at the center of an initially neutral spherical shell with inner radius $a$ and outer radius $b$. With no other sources the configuration is spherically symmetric. In the cavity $E_r=k_eq/r^2$. In the metal $a<r<b$ the field vanishes. Outside $r>b$ the total enclosed charge is $q$, giving $E_r=k_eq/r^2$ again.
Integrate from infinity. Exterior potential is $k_eq/r$. The metal has constant potential $k_eq/b$. In the cavity continue the integral from radius $a$.
= V(r)=\frac{k_eq}{b}+k_eq\left(\frac1r-\frac1a\right),\qquad 0<r<a
The shell contributes a constant offset to the cavity potential. Its derivative there is zero in this concentric geometry.
## Check the field jumps at both surfaces
For the neutral shell the inner surface carries density $-q/(4\pi a^2)$ and the outer one $q/(4\pi b^2)$. Use the same increasing radial direction on both sides of each boundary. Just before $a$ the field is $k_eq/a^2$. Just after it, in the metal, the field is zero. Thus
= E_r(a^+)-E_r(a^-)=-\frac{k_eq}{a^2}=\frac{\sigma_a}{\epsilon_0}.
At $b$ the field jumps back up by $k_eq/b^2$. The jumps differ in magnitude because the same charge magnitude is spread over two different areas. The potential remains continuous through both jumps. Only its radial slope changes abruptly.
## Ground the shell
If the shell is connected to ground with no external sources, its potential is set to zero. Charge flows until the exterior field vanishes. The inner surface still carries $-q$ to cancel the enclosed charge inside the metal. The outer surface now carries zero charge, and the conductor has acquired net charge $-q$.
@ One conductor with two separate cavities
An isolated conductor of net charge $+3$ nC has a spherical exterior of radius 0.30 m and two closed cavities. A charge $+8$ nC sits in one cavity and $-2$ nC in the other. Neither touches the metal. Find the charge on each cavity wall, the total outer charge and the conductor voltage relative to infinity. Assume no external charges and use $k_e=9.0\times10^9$ in SI units.
Draw a closed Gaussian surface in the metal around each cavity separately. Then conserve the charge belonging to the conductor alone. The exterior is a sphere at one potential.
**Enclose one cavity at a time.** The field on a Gaussian surface in the metal is zero. Its enclosed charge must therefore vanish. The first inner wall carries $-8$ nC and the second $+2$ nC, even if the charges are off center.
**Conserve the metal’s charge.** Let $Q_o$ be the total on the outer surface. In nanocoulombs,
= -8+2+Q_o=3,\qquad Q_o=+9
The two internal point charges are separate from this accounting. From outside, the total enclosed charge of the entire object is $3+8-2=9$ nC, providing an independent check.
**Find the potential.** The spherical equipotential exterior and absence of outside sources give the same exterior field as a central 9 nC charge. Integrating to the surface yields
= V_{\rm metal}=\frac{k_e Q_o}{R}=\frac{(9.0\times10^9)(9.0\times10^{-9})}{0.30}
The conductor is at **270 V** throughout. The cavity fields can still be highly nonuniform. The surface totals alone cannot specify their local distributions.
? An isolated shell initially carries $-3$ nC. A positive 5 nC charge is placed in an internal cavity without touching the wall. Find both surface totals. | A Gaussian surface in the metal requires an inner charge of $-5$ nC. The shell’s own charge must remain $-3$ nC, so the outside carries $-3-(-5)=+2$ nC. The inner and outer charges do not individually have to match the original net charge.

# Capacitance from field geometry
A capacitor stores separated charge on two conductors. Its capacitance measures how much charge is needed to establish a given voltage difference. For a fixed geometry in a linear material, field is proportional to charge and voltage is an integral of field, so the ratio $C=Q/\Delta V$ is constant.
^ Estimating a logarithm for a narrow gap
For radii $a$ and $b=a+d$, a logarithmic factor becomes $\ln(b/a)=\ln(1+d/a)$. The integral representation of the logarithm explains its small-gap limit.
= \ln(1+x)=\int_0^x\frac{du}{1+u}
For a small positive $x$, the integrand stays close to one, so the area is near $x$. If $d/a=0.01$, the exact logarithm is about 0.00995, close to 0.01. Replacing it by $d/a$ helps compare concentric conductors with locally flat plates. Check that the gap is small compared with the radius before using this approximation.
## Use a repeatable procedure
Assign charges $+Q$ and $-Q$. Obtain the field between conductors from symmetry and Gauss’s law. Integrate the field from the positive conductor to the negative one to find the positive voltage drop $V_+-V_-$. Divide $Q$ by that drop. If the geometry and permittivity are fixed, $Q$ should cancel. The capacitance unit is the farad, one coulomb per volt.
For wide vacuum plates of area $A$ separated by $d$, edge fields are small when $d$ is much less than the plate dimensions. Opposite sheets combine to give $E=Q/(\epsilon_0 A)$. The drop is $Ed$, hence
= C_{\rm plates}=\frac{\epsilon_0 A}{d}.
## Concentric spherical conductors
For inner radius $a$ and outer conductor’s inner radius $b>a$, a Gaussian sphere between them gives $E_r=Q/(4\pi\epsilon_0r^2)$. Integrate along the gap.
= V_a-V_b=\int_a^b\frac{Q}{4\pi\epsilon_0r^2}\,dr=\frac{Q}{4\pi\epsilon_0}\left(\frac1a-\frac1b\right)
= C_{\rm spherical}=4\pi\epsilon_0\frac{ab}{b-a}
Let $b\to\infty$ to obtain the capacitance of an isolated sphere relative to infinity, $4\pi\epsilon_0a$. If $b-a$ is small compared with $a$, the result approaches $\epsilon_0(4\pi a^2)/(b-a)$, the locally flat formula.
## Coaxial cylinders
For a long coaxial pair of length $\ell$, neglect ends and use a cylindrical Gaussian surface to obtain $E_r=Q/(2\pi\epsilon_0\ell r)$ between radii $a$ and $b$. Integrating $1/r$ gives
= V_a-V_b=\frac{Q}{2\pi\epsilon_0\ell}\ln\frac ba,\qquad C=\frac{2\pi\epsilon_0\ell}{\ln(b/a)}.
All three formulas have units of permittivity in F/m times length. Each predicts an increase in capacitance as the gap shrinks.
~ coaxGap
## Locate the point halfway down the voltage drop
Measure outward from the inner cylinder. The fraction of the total voltage already lost at radius $r$ is
= \frac{V_a-V(r)}{V_a-V_b}=\frac{\ln(r/a)}{\ln(b/a)}.
For half the voltage, set $2\ln(r/a)=\ln(b/a)$. Combining logarithms gives $r^2=ab$, so the halfway radius is the geometric mean $\sqrt{ab}$. With radii 1 mm and 4 mm, this is 2 mm. Half the voltage drops across the first 1 mm of gap, while the other half drops across the next 2 mm. This reflects the stronger field near the inner conductor.
@ Insert a floating conductor into a spherical capacitor
A capacitor has concentric conducting boundaries at radii $a$ and $b$. An isolated neutral conducting shell occupies $c<r<d$, with $a<c<d<b$. Derive the new capacitance in vacuum. How does it compare with the empty capacitor?
Assign the inner electrode $+Q$. Determine the field separately in the two vacuum gaps and the metal. Add the voltage drops before dividing charge by voltage.
**Find the induced charges.** A Gaussian sphere in the floating metal has zero flux. The surface at $c$ must carry $-Q$, leaving $+Q$ at $d$ because the shell stays neutral. A Gaussian sphere in either vacuum gap then encloses the same net charge $+Q$.
**Sum the two drops.** The field is $k_eQ/r^2$ in each vacuum gap and zero inside the inserted metal.
= V_a-V_b=k_eQ\left(\int_a^c\frac{dr}{r^2}+\int_d^b\frac{dr}{r^2}\right)
Use the antiderivative $-1/r$ and cancel the common $Q$ in $C=Q/(V_a-V_b)$.
= C=\frac{4\pi\epsilon_0}{1/a-1/c+1/d-1/b}
For the same charge, the voltage drop that would have occurred from $c$ to $d$ has disappeared. The voltage is smaller and the capacitance is larger. In the limit of zero shell thickness $d\to c$, the two new reciprocal terms cancel, recovering the original spherical capacitance.
? Both radii of a long coaxial capacitor double while its length stays fixed. How does capacitance change if end effects remain negligible? | The potential difference depends on $\ln(b/a)$. Doubling both radii leaves this ratio unchanged. The capacitance is therefore unchanged. The increasing surface area and growing separation compensate in this geometry.

# Field energy and forces on capacitor plates
Moving a small amount of charge onto a nearly uncharged capacitor requires little work. Moving the last portion against its full voltage requires more. Integrating the rising voltage gives the stored energy.
^ Differentiating while holding a variable fixed
A derivative with a subscript specifies a constraint. If $U(Q,d)=Q^2d/(2K)$, holding $Q$ fixed gives
= \left(\frac{\partial U}{\partial d}\right)_Q=\frac{Q^2}{2K}.
Suppose instead a device maintains $V=Qd/K$ as $d$ changes. Substitute $Q=KV/d$ first. The stored energy becomes $KV^2/(2d)$, whose derivative at fixed $V$ is $-KV^2/(2d^2)$. The opposite signs describe two different paths through the same variables. In the second case the device also exchanges energy with the field, so its work belongs in a force calculation.
## Accumulate the charging work
At an intermediate charge $q$ the potential difference is $q/C$. An external source transferring $dq$ quasistatically with negligible losses must supply work $(q/C)dq$. Hold geometry fixed during this integration.
= U_C=\int_0^Q\frac qC\,dq=\frac{Q^2}{2C}=\tfrac12 QV=\tfrac12 CV^2
The factor one half arises from the changing voltage. A constant-voltage battery that charges an initially empty capacitor through a resistor transfers $QV$ in total. The difference from the final stored energy is dissipated in the circuit.
## Locate energy in the field
For wide plates in vacuum substitute $C=\epsilon_0A/d$ and $V=Ed$. The result is $U=\tfrac12\epsilon_0E^2Ad$. The field occupies volume $Ad$, so its energy per volume is
= u_E=\tfrac12\epsilon_0 E^2,\qquad U=\int u_E\,dV_{\rm volume}.
This energy density applies locally in vacuum even for nonuniform fields. For a spherical capacitor the volume element is $4\pi r^2dr$. Integrating $\tfrac12\epsilon_0[k_eQ/r^2]^2$ times that element from $a$ to $b$ gives $Q^2(1/a-1/b)/(8\pi\epsilon_0)$, matching $Q^2/(2C)$.
## Recover the capacitance of a coaxial pair from energy
For a long coaxial capacitor of length $\ell$, the vacuum field between radii $a$ and $b$ is $Q/(2\pi\epsilon_0\ell r)$. A thin cylindrical shell of field has volume $2\pi r\ell\,dr$. Multiply that volume by the energy density.
= dU=\frac{Q^2}{4\pi\epsilon_0\ell}\frac{dr}{r}
= U=\frac{Q^2}{4\pi\epsilon_0\ell}\ln\frac ba
Equating this to $Q^2/(2C)$ gives $C=2\pi\epsilon_0\ell/\ln(b/a)$. The logarithm appears because the field squared decreases as $1/r^2$, while shell volume per unit radial distance increases as $r$. Equal ratios of radii enclose equal amounts of energy.
~ plates
## Derive the attraction
For an isolated parallel-plate capacitor $Q$ is fixed. With separation $d$ the energy is $U=Q^2d/(2\epsilon_0 A)$. The force component along increasing separation is
= F_d=-\left.\frac{\partial U}{\partial d}\right|_Q=-\frac{Q^2}{2\epsilon_0 A}.
The negative sign means attraction. The pressure magnitude is $|F|/A=\tfrac12\epsilon_0 E^2$. A second check is to multiply the charge on one plate by the field of the other plate alone, $E_{\rm other}=|\sigma|/(2\epsilon_0)$. A plate cannot exert a net force on itself.
@ Pull plates apart with the battery connected
Parallel vacuum plates of area $A$ stay connected to an ideal source of voltage $V$. A hand slowly increases the gap from $d$ to $2d$. Derive the hand’s work, the field energy change and the energy returned to the battery. Neglect fringing and circuit losses.
At an instantaneous gap $s$, use the field of the opposite plate to calculate the attraction. The constant voltage means the free charge must change as the gap increases.
**Find the changing pull.** The total field is $V/s$ and the charge magnitude is $\epsilon_0AV/s$. The opposite plate contributes half the total field. The hand must oppose an attractive force of magnitude $\epsilon_0AV^2/(2s^2)$.
= W_{\rm hand}=\frac{\epsilon_0AV^2}{2}\int_d^{2d}\frac{ds}{s^2}
= W_{\rm hand}=\frac{\epsilon_0AV^2}{4d}
**Track the stored energy.** From $U=CV^2/2$ and $C=\epsilon_0A/s$, doubling the separation halves the energy. It falls by exactly the positive amount of work just supplied by the hand.
**Follow the charge.** The charge magnitude falls from $\epsilon_0AV/d$ to half that value. The battery takes back energy
= E_{\rm returned}=V(Q_i-Q_f)=\frac{\epsilon_0AV^2}{2d}
Half of the returned energy comes from the hand and half from the decrease of field energy. This energy exchange explains why differentiating the field energy at fixed voltage without including the battery can give the wrong force sign.
? Why can differentiating only $\tfrac12CV^2$ at fixed battery voltage predict a misleading force direction? | Changing the gap changes $C$ and therefore $Q=CV$. The battery exchanges energy $V\,dQ$ during the motion. The capacitor field alone is an open energy system at fixed voltage. Include battery work or calculate the force from the opposite plate’s field to obtain attraction.
`);

addLessons('electricity', 10, String.raw`
# Capacitor networks and charge sharing
A complicated set of capacitors can often be understood by labeling nodes, then asking which conductors share a potential and which isolated groups must keep a fixed net charge.
^ Solving a floating-node equation
Let an isolated metal junction have potential $v$. Two plates belonging to the junction face fixed potentials $V_A$ and $V_B$ through capacitances $C_A$ and $C_B$. The net charge on those junction plates is $q_0$. Expand the two signed charge expressions.
= q_0=C_A(v-V_A)+C_B(v-V_B)
= v=\frac{q_0+C_AV_A+C_BV_B}{C_A+C_B}
For $q_0=0$ this is a weighted average, so $v$ lies between the two terminal potentials. The larger capacitance pulls the junction potential closer to its terminal value. If the junction starts charged, keep $q_0$ in the numerator.
## Parallel and series connections
Parallel capacitors connect across the same pair of nodes and have the same potential difference $V$. The supplied charge is the sum of positive-side charges.
= Q_{\rm total}=\sum_i C_iV,\qquad C_{\rm parallel}=\sum_i C_i
For two capacitors in series, an initially neutral floating junction links the negative plate of the first to the positive plate of the second. Charge conservation at that junction forces equal charge magnitudes. The voltage drops add.
= V_{\rm total}=\sum_i\frac{Q}{C_i},\qquad \frac1{C_{\rm series}}=\sum_i\frac1{C_i}
The smaller capacitance in series has the larger voltage difference. For a junction with nonzero initial net charge, apply conservation of that charge explicitly. The equal-charge shortcut requires initial neutrality.
## Find an unknown junction potential
A floating node at $V_x$ connects by $C_1$ to a node at $V_1$ and by $C_2$ to a node at $V_2$. The signed charges on its two plates sum to the fixed node charge $Q_x$.
= C_1(V_x-V_1)+C_2(V_x-V_2)=Q_x
If $C_1=2$ μF, $C_2=4$ μF, $V_1=12$ V, $V_2=0$ and $Q_x=0$, then $6V_x=24$ using μF and μC. The node settles at 4 V. The two capacitor voltages are 8 V and 4 V, both giving 16 μC.
## Share an initial charge
Disconnect two initially charged capacitors from all sources and connect like-polarity terminals in pairs. The common final voltage after settling is $V_f=(C_1V_1+C_2V_2)/(C_1+C_2)$. Take a reversed orientation as a negative initial voltage. Subtract final stored energy from initial stored energy to find
= U_i-U_f=\frac{C_1C_2}{2(C_1+C_2)}(V_1-V_2)^2.
The difference is nonnegative. Real resistance and electromagnetic effects account for the energy during redistribution. An ideal lossless circuit with inductance need not settle on its own.
~ sharingLoss
## Locate the energy transfer in the algebra
Before contact, $2U_i=C_1V_1^2+C_2V_2^2$. After contact the stored energy satisfies $2U_f=(C_1V_1+C_2V_2)^2/(C_1+C_2)$. Multiply the difference by $C_1+C_2$ and expand the square. The two terms containing $C_1^2$ or $C_2^2$ disappear.
= 2(C_1+C_2)(U_i-U_f)=C_1C_2(V_1^2-2V_1V_2+V_2^2)
The remaining square explains why only equal **signed** voltages give zero loss. In the model, setting the second capacitor to $-6$ V makes the facing connections carry $+24$ μC and $-24$ μC before contact on the plates that will be joined. The final voltage is zero, so all 216 μJ of initial field energy leaves the capacitors.
@ A junction that starts with trapped charge
An isolated metal node connects to one plate of each of three capacitors. The other plates connect to 12 V through 2 μF, to 3 V through 4 μF and to 0 V through 6 μF. The floating node carries a net $+12$ μC. Find its potential and the signed charge on each of its three plates.
Use the node as the first terminal in every capacitor voltage difference. The sum of its three signed plate charges must equal the charge already on that isolated conductor.
**Set the unknown potential.** A capacitor with one plate at $V_x$ and the other at $V_i$ carries charge $C_i(V_x-V_i)$ on the first plate. A positive result means the first plate is at the higher potential. In microfarads and volts the result comes out in microcoulombs.
= 2{(V_x-12)}+4{(V_x-3)}+6{(V_x-0)}=12
**Solve one linear equation.** Collecting terms gives $12V_x-36=12$, hence $V_x=4.0$ V. Now evaluate each contribution with its own sign.
= Q_1=2(4-12)=-16\ \mathrm{\mu C}
= Q_2=4(4-3)=+4\ \mathrm{\mu C}
= Q_3=6(4-0)=+24\ \mathrm{\mu C}
The total is $-16+4+24=12$ μC. The first plate is negative even though the junction as a whole is positive. If the junction had started neutral, solving the same equation with zero on the right would have given 3 V.
? One capacitor $C$ initially at $V$ shares charge with an identical uncharged capacitor. How much stored energy remains? | The total charge $CV$ now occupies combined capacitance $2C$, so $V_f=V/2$. Final field energy is $\tfrac12(2C)(V/2)^2=CV^2/4$, half the initial energy. Total charge is conserved throughout.

# Dielectrics and energy with a battery attached
A dielectric is an insulating material whose charges can shift microscopically in response to a field. Bound surface charge created by polarization partly opposes the field due to the free charges on the plates.
^ Adding thicknesses with different weights
Suppose two layers have thicknesses $d_1,d_2$ and relative permittivities $\kappa_1,\kappa_2$. A calculation for layers stacked along the field can contain the sum $d_1/\kappa_1+d_2/\kappa_2$. Define an equivalent value by asking for the same result at total thickness $d$.
= \frac{1}{\kappa_{\rm eff}}=\frac{d_1/d}{\kappa_1}+\frac{d_2/d}{\kappa_2}
For equal thicknesses with relative permittivities 2 and 6, the right side is $1/4+1/12=1/3$, giving $\kappa_{\rm eff}=3$. The ordinary arithmetic mean would be 4. The placement of the layers determines which quantity is averaged.
## Derive the change in capacitance
For a linear homogeneous material filling a parallel gap, the permittivity is $\epsilon=\kappa\epsilon_0$. At fixed free surface charge density the field falls to $E=\sigma_{\rm free}/\epsilon$. The drop becomes $Ed$, giving $C=\kappa\epsilon_0 A/d$. For the same free charge the voltage is smaller, so the capacitance is larger.
If the plates remain isolated, $Q$ is fixed. Multiplying $C$ by $\kappa$ divides $V$, $E$ and $U=Q^2/(2C)$ by $\kappa$. When dielectric material slides in under electrical attraction, decreasing field energy can supply mechanical work.
~ dielectric
## Account for the battery
An ideal attached battery holds voltage constant. Inserting a dielectric fully at fixed separation then leaves the field $V/d$ unchanged while charge increases to $\kappa Q_i$. The stored energy becomes $\kappa U_i$. For a small increase $dC$, the battery supplies $dW_{\rm batt}=V\,dQ=V^2dC$. The field energy increases by only $\tfrac12V^2dC$. The other half is available as mechanical work for quasistatic insertion.
If $x$ measures insertion distance and capacitance increases as the material enters, the electric force toward greater insertion is $F_x=\tfrac12V^2\,dC/dx$ at fixed $V$. The force points inward in both the isolated and connected cases, although their stored energies change differently.
## Model a partly filled gap
When a slab fills the full gap over part of the plate area, the regions have the same voltage and act in parallel. For dielectric area $A_1$ and air area $A_2$,
= C=\frac{\epsilon_0}{d}(\kappa A_1+A_2).
If it instead covers the entire area but fills only thickness $t$, the regions lie along the field direction. In the absence of free charge at the interface they have equal normal electric displacement. Their voltage drops add as in series.
= C=\frac{\epsilon_0 A}{(d-t)+t/\kappa}
## Compare equal volumes of insulating material
Fill a fraction $f$ of the volume with a dielectric of constant $\kappa$. Let $C_0=\epsilon_0A/d$. Covering fraction $f$ of the area through the whole thickness gives $C_{\rm side}/C_0=1+f(\kappa-1)$. Covering all the area to depth $fd$ gives
= \frac{C_{\rm layer}}{C_0}=\frac{1}{1-f+f/\kappa}.
For $f=1/3$ and $\kappa=4$ these factors are 2 and $4/3$, respectively. In the layered arrangement every route across the gap includes some air. For the same free charge per area, the air has the larger field and consumes more voltage per metre. The geometry matters even when the material and total volume are identical.
@ Pull a dielectric sideways into a capacitor
A rectangular capacitor has width $w$, length $L$ and gap $d$. A dielectric of relative permittivity $\kappa>1$ fills the entire gap for an insertion length $x$. Derive the inward force for fixed voltage and compare it with that for fixed charge. Ignore changes in edge corrections away from either end.
The filled and empty regions connect to the same plates and share a voltage. Treat their capacitances as parallel contributions. Identify the energy source in each case.
**Start with geometry.** The areas are $wx$ and $w(L-x)$. Adding the capacitances gives
= C(x)=\frac{\epsilon_0 w}{d}[L+(\kappa-1)x]
= C'(x)=\frac{\epsilon_0 w(\kappa-1)}{d}>0
**Hold voltage fixed.** For an inward displacement $dx$, the battery supplies $V\,dQ=V^2dC$. Half of this increases the field energy $CV^2/2$. The rest is mechanical work $F_x\,dx$.
= F_x=\tfrac12 V^2 C'(x)=\frac{\epsilon_0 w(\kappa-1)V^2}{2d}
**Isolate the plates.** Now the stored energy is $Q^2/[2C(x)]$ and there is no battery. The minus derivative gives
= F_x=\frac{Q^2}{2C(x)^2}C'(x)
Both forces point inward. At equal instantaneous voltage $Q/C$ the two expressions agree. During fixed-charge insertion the voltage decreases, so the force decreases. For a battery maintaining the same voltage, the idealized force stays constant.
? A dielectric with $\kappa=3$ fills half the gap thickness across the whole area. What is the ratio to the empty capacitance? | The effective air-equivalent thickness is $d/2+(d/2)/3=2d/3$. Thus $C/C_0=d/(2d/3)=1.5$. Filling half the area through the entire thickness would instead give the parallel result $(1+3)/2=2$.
`);

addLessons('electricity', 11, String.raw`
# Charge flow, drift and current density
A circuit transports charge across each wire cross section. Use a current to describe the total rate and a current density to describe how that rate is distributed over the area.
^ Averaging a function over a disk
A current density may vary with distance from the center. At radius $r$, a narrow annulus of width $dr$ occupies the fraction $2\pi r\,dr/(\pi R^2)$ of a disk. Outer strips of the same width cover more area. For $J(r)=J_0r/R$, the area average is
= \overline J=\frac{2J_0}{R^3}\int_0^R r^2\,dr=\frac{2J_0}{3}.
A simple average of the center and edge values gives $J_0/2$, which underweights the larger outer rings. Multiplying the area average by $\pi R^2$ recovers the total current when the density is normal to the entire disk.
## Count charge crossing a surface
Let $q_{\rm through}(t)$ be the net positive charge transported through an oriented surface by time $t$. The instantaneous current is $I=dq_{\rm through}/dt$. Current is positive for positive charge moving along the chosen normal or negative charge moving oppositely. An ampere is one coulomb per second.
= \Delta q_{\rm through}=\int_{t_1}^{t_2} I(t)\,dt
A pulse $I(t)=I_0e^{-t/\tau}$ for $t\geq0$ transports $I_0\tau$ over all time. Its initial current need not persist for a whole time constant. The integral accounts for every part of the tail.
## Derive the drift expression
For carrier number density $n$, signed charge per carrier $q_c$ and mean drift velocity $\vec v_d$, carriers within a distance $v_d\,dt$ of a perpendicular cross section move through it in time $dt$. The signed charge carried through area $A$ in the direction of drift is $nq_c A v_d\,dt$. Define
= \vec J=nq_c\vec v_d,\qquad I=\int_S\vec J\cdot d\vec A.
A metal’s mobile electrons have negative $q_c$, so current density points opposite the electron drift. Its units are A/m². For uniform normal flow $I=JA$. If a wire narrows without branches, steady current stays fixed and current density increases.
## Integrate a nonuniform current
A cylindrical wire of radius $R$ has axial density $J(r)=J_0(1-r^2/R^2)$. A ring of radius $r$ and width $dr$ has area $2\pi r\,dr$. Since the field is normal to the chosen cross section,
= I=2\pi J_0\int_0^R{(r-r^3/R^2)}\,dr=\frac{\pi J_0R^2}{2}.
The average density is half the central value. Using the central value throughout the wire would double the current.
~ currentRings
## Distinguish current inside a radius from current at a radius
Repeat the ring integral with the upper limit $r$ instead of $R$. The enclosed current is $\pi J_0[r^2-r^4/(2R^2)]$. Divide by the full current and let $u=r/R$.
= \frac{I_{\rm enc}}{I}=2u^2-u^4
The inner half-radius encloses 25 percent of the area and 43.75 percent of the current. To compare thin rings of **equal width**, differentiate. The current per unit radius is proportional to $u-u^3$, whose derivative $1-3u^2$ vanishes at $u=1/\sqrt3$. The ring carrying the most current per unit width is away from the center. At the center the local density is greatest but a ring’s circumference is vanishingly small.
@ Where does half the current flow?
A round wire of radius $R$ has axial current density $J(s)=J_0s/R$ at distance $s$ from its axis. Find the total current and the radius enclosing half of it. Compare the result with a uniform current distribution.
The area of a circular ring increases with its radius. Include the area factor when weighting the local density. Find current within an arbitrary radius before setting the radius to $R$.
**Slice the cross section.** A ring of radius $s$ and thickness $ds$ has area $2\pi s\,ds$. Current is parallel to the area normal. The contribution is $dI=J(s)2\pi s\,ds$. Both density and circumference grow with $s$.
= I(r)=\frac{2\pi J_0}{R}\int_0^r s^2\,ds=\frac{2\pi J_0r^3}{3R}
The total at $r=R$ is $2\pi J_0R^2/3$. Dividing by the whole area gives mean density $2J_0/3$, less than its surface value.
**Solve the fraction condition.** Taking a ratio cancels the unknown scale $J_0$.
= \frac{I(r)}{I(R)}=\left(\frac rR\right)^3=\frac12
Thus $r=R/2^{1/3}\approx0.794R$. For uniform density the current fraction would be the area fraction $(r/R)^2$, giving $r\approx0.707R$. More of this wire’s current travels near its outside, so we must include a larger radius to capture half of it.
? In a steady unbranched conductor, the carrier density triples and area halves from one section to another with the same carrier charge. How does drift speed change? | Current magnitude $n|q_c|Av_d$ stays fixed. The factor $nA$ increases by $3/2$, so drift speed becomes $2/3$ of its original value. Individual carriers move slowly even though a circuit’s field can change rapidly.

# Resistance from a microscopic model
An electric field accelerates charge carriers between interactions with the lattice. Scattering prevents the mean drift velocity from growing indefinitely. With approximately constant scattering conditions the response is linear.
^ Changing variables from position to radius
Suppose a long wire has radius $r(x)=a+bx$ with $a>0$ and $b>0$. Integrating $1/r(x)^2$ along its length is easier if the radius itself is the variable. Let $u=a+bx$. Then $du=b\,dx$, with endpoints $a$ and $a+bL$.
= \int_0^L\frac{dx}{(a+bx)^2}=\frac1b\left(\frac1a-\frac1{a+bL}\right)
Combining the fractions cancels $b$, leaving $L/[a(a+bL)]$. Letting $b$ approach zero now recovers $L/a^2$ for the uniform wire. It would have been difficult to see this limit in the unsimplified expression.
## Connect field to current density
In a simple relaxation model the characteristic time for momentum loss is $\tau_c$. Acceleration from the electric field is $q_c\vec E/m_c$. Average drift velocity is modeled as $\vec v_d=(q_c\tau_c/m_c)\vec E$. Substituting into $\vec J=nq_c\vec v_d$ gives
= \vec J=\sigma_c\vec E,\qquad \sigma_c=\frac{nq_c^2\tau_c}{m_c}.
Conductivity $\sigma_c$ is positive for either carrier sign. Resistivity is $\rho=1/\sigma_c$ in $\Omega\cdot\mathrm m$. This model explains an ohmic range. Heating can change scattering rates and a device’s voltage–current graph may become nonlinear.
## Build the steady drift from a time-dependent model
Take one component along the wire. The field adds momentum at rate $q_cE$. Suppose scattering removes the average drift momentum $m_cv_d$ at a rate equal to that momentum divided by $\tau_c$. Then
= \frac{dv_d}{dt}=\frac{q_c E}{m_c}-\frac{v_d}{\tau_c}.
Set the derivative to zero to recover the stated steady value $v_\infty=q_c E\tau_c/m_c$. To see how it develops, subtract that constant and write $d(v_d-v_\infty)/dt=-(v_d-v_\infty)/\tau_c$. With zero initial drift this yields $v_d=v_\infty(1-e^{-t/\tau_c})$. It describes the **mean** velocity. Individual electrons still have a much larger range of microscopic velocities.
## Derive resistance for uniform and tapered wires
For a uniform straight conductor of length $L$, cross section $A$ and constant resistivity, $J=I/A$ and $E=\rho I/A$. Integrating the field along the wire gives a voltage drop $V=EL$, hence $R=V/I=\rho L/A$.
If the wire tapers gradually and each short piece can be treated as carrying approximately uniform axial current, its drop is $dV_{\rm drop}=I\rho(x)dx/A(x)$. The pieces are in series.
= R=\int_0^L\frac{\rho(x)}{A(x)}\,dx
Let radius change linearly from $a$ to $b$ with constant resistivity. Then $r(x)=a+(b-a)x/L$. Substitute $u=r(x)$ into the integral.
= R=\frac{\rho L}{\pi(b-a)}\int_a^b\frac{du}{u^2}=\frac{\rho L}{\pi ab}
The expression approaches $\rho L/(\pi a^2)$ as $b\to a$. Thin parts contribute disproportionately to resistance.
~ wire
## Determine resistivity from measurements
Measure the sample’s current in series and its potential difference in parallel. A graph of voltage versus current gives $R$ as the slope in an ohmic region. Repeat with different lengths of uniform wire. Plot $R$ against $L$ to separate the slope $\rho/A$ from a fixed contact resistance in the intercept. Keep temperature stable.
@ Resistance between the walls of a cylinder
A conducting material of uniform resistivity $\rho$ fills the space between coaxial metal cylinders of radii $a$ and $b>a$ and length $L$. A steady current flows radially from inner to outer cylinder. Find the resistance when the ends are insulated and the metal cylinders are equipotentials.
At each radius the current crosses the curved side of a cylindrical surface. The differential length along the flow is $dr$, and the area normal to that flow depends on $r$.
**Identify the current area.** In steady flow every coaxial cylindrical surface carries the full current $I$. At radius $r$ that current spreads over circumference times length, $2\pi rL$. Thus
= J(r)=\frac{I}{2\pi rL},\qquad E(r)=\rho J(r)
**Add voltage drops.** The inner cylinder is at higher potential. Integrating the radial field through the material gives the drop in the current direction.
= V_a-V_b=\frac{\rho I}{2\pi L}\int_a^b\frac{dr}{r}
= R=\frac{V_a-V_b}{I}=\frac{\rho}{2\pi L}\ln\frac ba
The logarithm has a dimensionless argument. Resistivity divided by length has units of ohms. Increasing length places more radial paths side by side and reduces the resistance. For a thin gap $b=a+h$ with $h\ll a$, $\ln(1+h/a)\approx h/a$. Then $R\approx\rho h/(2\pi aL)$, the familiar uniform-slab estimate.
? Two wires have equal length and resistivity. The radius of one is 20 percent smaller. What is its resistance relative to the other? | Area scales with radius squared. Its area ratio is $(0.80)^2=0.64$, so its resistance is $1/0.64\approx1.56$ times as large. The same current would produce a greater electric field in the thinner wire.

# Sources, internal resistance and power
A source maintains a potential difference by doing work on charge. Inside a chemical battery, nonelectrostatic processes transport charge toward higher electric potential. An external resistor converts that energy into thermal motion.
^ Locating a maximum in a rational function
For $f(x)=x/(1+x)^2$ with $x\ge0$, rewrite it as $x(1+x)^{-2}$. Apply the product and chain rules.
= f'(x)=(1+x)^{-2}-2x(1+x)^{-3}
= f'(x)=\frac{1-x}{(1+x)^3}
The denominator is positive. The derivative changes from positive to negative at $x=1$, so that point is a maximum. The function is zero at the origin and tends to zero for large $x$. This shape appears in a power calculation when $x$ is a resistance divided by another fixed positive resistance.
## Connect microscopic and circuit power
An amount of charge $dq$ traveling through a voltage drop $V$ delivers $V\,dq$ of energy. Divide by $dt$ to find $P=VI$. For an ohmic resistor,
= P=VI=I^2R=\frac{V^2}{R}.
At the material level a small volume $A\,dx$ receives power $I E\,dx$ for uniform aligned current and field. Divide by the volume to obtain power density $JE$. In vector form it is $\vec J\cdot\vec E=\rho J^2$ for an isotropic ohmic material. This explains why a thin region with larger current density can heat strongly.
## Add the local heating over a wire
A steady current $I$ flows along a slowly tapered wire. In a short slice $dx$ with approximately uniform current density $J=I/A(x)$, multiply the heating per volume by $A(x)dx$.
= dP=\rho\left(\frac{I}{A(x)}\right)^2A(x)\,dx
= P=I^2\int_0^L\frac{\rho\,dx}{A(x)}=I^2R
Compare two sections of the same material carrying the same current, with one having half the radius. Its current density is four times as large, giving sixteen times the heating per volume. For equal lengths its volume is only a quarter as large. The total heating per length therefore increases by a factor of four, in agreement with the resistance formula.
## Find terminal voltage
Model a battery as ideal emf $\mathcal E$ in series with resistance $r$. Across an external load $R$, conservation of energy per charge gives $\mathcal E=I(R+r)$. Terminal voltage during discharge is $V_{\rm term}=IR=\mathcal E-Ir$. The supply power $\mathcal E I$ equals $I^2R+I^2r$. A graph of measured terminal voltage versus discharge current has negative slope $-r$ and intercept $\mathcal E$.
## Maximize power at the load
Substitute the current into the load power formula. Differentiate with respect to $R$ at fixed $\mathcal E,r>0$.
= P_R=\frac{\mathcal E^2R}{(R+r)^2},\qquad \frac{dP_R}{dR}=\frac{\mathcal E^2(r-R)}{(R+r)^3}
The derivative changes from positive to negative at $R=r$. The maximum delivered power is $\mathcal E^2/(4r)$. The efficiency there is $P_R/(\mathcal E I)=R/(R+r)=1/2$.
~ loadpower
As $R$ increases far beyond $r$, the current becomes tiny. The fraction of source power reaching the load approaches one, yet the power itself approaches zero. The best resistance depends on the quantity being optimized.
@ Two loads draw the same power
A 12 V ideal emf has internal resistance 2.0 Ω. Two different load resistances each receive 16 W. Find them and compare the efficiencies. Which load, if either, maximizes the delivered power?
Use the entire series resistance to find current. Use only the load resistance to calculate useful power. A quadratic in the load resistance should emerge.
**Write the power curve.** The current is $I=\mathcal E/(R+r)$. The load receives $I^2R$. Setting this equal to 16 W with resistances in ohms gives
= 16=\frac{144R}{(R+2)^2}
Divide by 16, multiply by $(R+2)^2$ and rearrange. Then $R^2-5R+4=(R-1)(R-4)=0$. The possible loads are **1 Ω and 4 Ω**.
**Compare internal losses.** At 1 Ω the current is 4 A. The emf supplies 48 W, so efficiency is $16/48=1/3$. At 4 Ω the current is 2 A and the emf supplies 24 W, giving $16/24=2/3$. The larger resistance wastes less energy inside the battery for this same delivered power.
**Test the maximum.** The derivative of $\mathcal E^2R/(R+r)^2$ changes sign from positive to negative at $R=r$. Here that is 2 Ω, with current 3 A and delivered power 18 W. The two 16 W loads lie on opposite sides of the peak.
? A battery of emf 12 V supplies 2 A while its terminals measure 10 V. Find internal resistance and the fraction of its power delivered externally. | The internal drop is 2 V, so $r=2/2=1\ \Omega$. Total supplied power is $12(2)=24$ W and external power is $10(2)=20$ W. The fraction is $20/24=5/6$, about 83 percent.

# Networks, junctions and loop equations
A network of resistors is constrained by charge conservation at nodes and by energy conservation on closed routes. Label each uninterrupted ideal wire with one potential. Most circuit mistakes become easier to see once the nodes are named.
^ Solving two simultaneous loop equations
Suppose signed loop currents obey $5I_1-2I_2=8$ and $-2I_1+4I_2=2$ in SI units. Double the first equation so its second term cancels the second term in the other equation. Add the equations.
= 8I_1=18,\qquad I_1=2.25\ \mathrm A
Insert this result in the second equation to get $I_2=1.625$ A. In the first equation, $5(2.25)-2(1.625)=8$ as required. If the two chosen loop directions oppose along a common branch, the physical current in that branch is their difference, here $0.625$ A in the direction assigned to the first loop.
## Derive the rules
A small region around a junction accumulates charge at a rate equal to current entering minus current leaving. If the connecting node stores negligible charge,
= \sum I_{\rm in}=\sum I_{\rm out}.
For a quasistatic lumped circuit with no unaccounted changing magnetic flux, potential differences around a complete loop sum to zero. Walking across a resistor along conventional current gives $-IR$. Traversing against it gives $+IR$. Crossing a source from negative to positive adds $\mathcal E$. Choose arrows for unknown currents and keep them throughout the equations. A negative solution reverses the physical direction.
In series, equal current and additive drops give $R_s=\sum R_i$. In parallel, shared voltage and additive currents give $1/R_p=\sum1/R_i$. Components with a branching node between them generally do not share the same current.
## Solve by node voltages
A node $V$ connects through 2 Ω to a 10 V terminal, through 3 Ω to a 4 V terminal and through 6 Ω to ground. Choose current leaving the node as positive. Ohm’s law and the junction rule give
= \frac{V-10}{2}+\frac{V-4}{3}+\frac V6=0.
Multiplying by six gives $3V-30+2V-8+V=0$, so $V=19/3$ V. Current arrives from the 10 V branch at $11/6$ A. The other branches carry $7/9$ A and $19/18$ A away. Their sum equals $11/6$ A.
## Predict a node voltage before solving
Let a node at $V$ connect to several fixed terminals at potentials $V_i$ through positive resistances $R_i$. With no other branch supplying current, sum the outward currents $(V-V_i)/R_i$ and set the result to zero. Solving for $V$ gives
= V=\frac{\sum_i V_i/R_i}{\sum_i 1/R_i}.
This is a weighted average. A branch of small resistance has a large weight because a small difference from its terminal voltage produces a large current. The node must lie between the smallest and largest terminal potentials. In the example, multiplying all conductances $1/R_i$ by six gives weights 3, 2 and 1. The average is $[3(10)+2(4)+1(0)]/6=19/3$ V.
~ junction
## Understand measuring instruments
An ideal ammeter has zero resistance and is inserted in series. An ideal voltmeter has infinite resistance and connects across two nodes. A real voltmeter of resistance $R_V$ placed across a resistor $R$ changes that branch to $RR_V/(R+R_V)$. This effect becomes appreciable when $R_V$ is comparable to $R$. Include the meter in the circuit diagram to estimate measurement bias.
@ Solve an unbalanced resistor bridge
A supply holds the top rail at 14 V and the bottom rail at 0 V. From top to bottom, the left branch has 2 Ω then 4 Ω and the right branch has 4 Ω then 2 Ω. A 2 Ω link connects left midpoint A to right midpoint B. Find the link current and total source current.
Label the midpoint voltages before assigning current arrows. Count signed currents leaving each midpoint. Each link term appears twice with opposite signs because it joins both nodes.
**Write the junction equations.** Use $A$ and $B$ for the two voltages in volts. At A the three outward currents sum to zero. Do the same at B.
= \frac{A-14}{2}+\frac{A}{4}+\frac{A-B}{2}=0
= \frac{B-14}{4}+\frac{B}{2}+\frac{B-A}{2}=0
**Solve together.** Multiplying by four gives $5A-2B=28$ and $5B-2A=14$. Adding eliminates the internal link terms in the original equations and gives $A+B=14$. Subtracting gives $7(A-B)=14$, hence $A=8$ V and $B=6$ V.
**Recover the currents.** The link carries $(8-6)/2=1$ A from A to B. The two top resistors carry $(14-8)/2=3$ A and $(14-6)/4=2$ A, so the source delivers **5 A**.
At the lower rail, $8/4+6/2=5$ A returns. That independent junction check also shows why treating each side as an isolated series divider would fail.
? A bridge joins the midpoints of two identical voltage dividers across the same battery. What current flows through the bridge resistor? | The unconnected midpoint potentials are equal by symmetry. Adding a resistor between equal potentials gives $I=(V_1-V_2)/R=0$ and leaves those node potentials unchanged. If a divider ratio changes, the branch must be included in the node equations.
`);

addLessons('electricity', 11, String.raw`
# Solving the RC differential equation
Connect a capacitor to a source through a resistor. As charge accumulates, the capacitor’s growing voltage leaves less voltage across the resistor. The rate at which charge changes is itself controlled by the charge already present.
^ Why a logarithm of the remaining gap appears
Let $y$ approach a constant $A$ according to $\dot y=(A-y)/\tau$. Introduce $z=A-y$. Since $A$ is fixed, $\dot z=-\dot y=-z/\tau$. On an interval with nonzero gap, division by $z$ and integration give
= \ln\left|\frac{z(t)}{z(0)}\right|=-\frac t\tau.
The gap keeps its original sign and its magnitude decays. Therefore $y(t)=A+[y(0)-A]e^{-t/\tau}$. This form works whether the initial value is above or below the final one. If $y(0)=A$, the constant solution also satisfies the original equation.
## Form the equation and separate variables
Let $q$ be signed charge on the plate connected toward the battery’s positive terminal. Let $I=dq/dt$ be positive when that plate gains charge. The loop equation for a simple circuit is
= \mathcal E-R\frac{dq}{dt}-\frac qC=0.
The steady solution is $q_f=C\mathcal E$. Write $dq/dt=(q_f-q)/(RC)$ and integrate from $q(0)=q_0$. For $q_0\ne q_f$,
= \int_{q_0}^{q(t)}\frac{du}{q_f-u}=\int_0^t\frac{ds}{RC}
= \ln\left|\frac{q_f-q_0}{q_f-q(t)}\right|=\frac{t}{RC}.
The difference from equilibrium preserves its sign as its magnitude decays. Solve and differentiate.
= q(t)=q_f+(q_0-q_f)e^{-t/(RC)}
= I(t)=\frac{q_f-q_0}{RC}e^{-t/(RC)}
The formula also covers a capacitor that begins at equilibrium, which gives zero current. Units of $RC$ reduce to seconds. This time constant is the time for the gap from equilibrium to shrink by a factor of $e$.
~ rc
## Discharge as a special case
For a charged capacitor discharging only through $R$, take $\mathcal E=0$. Then $q=q_0e^{-t/(RC)}$ and $I=-q_0e^{-t/(RC)}/(RC)$. The minus sign reflects the original charging convention. Voltage and charge share the same time constant. Stored energy scales with the square, $U=U_0e^{-2t/(RC)}$.
## Read experimental data
Plot $\ln(V_C/V_0)$ vertically against time for a discharge. The predicted slope is $-1/(RC)$. For charging from zero, plot $\ln[(\mathcal E-V_C)/\mathcal E]$ instead. A finite-resistance voltmeter can create an additional discharge path. Measurements very close to the final value can have large fractional errors in the voltage difference being logged.
## Predict how the measuring device changes the result
A charged capacitor discharges through $R$ while a voltmeter of finite resistance $R_V$ is connected across it. Both paths draw current. With $V$ the instantaneous capacitor voltage, charge conservation gives
= C\frac{dV}{dt}=-\frac VR-\frac{V}{R_V}.
Thus a plot of $\ln(V/V_0)$ has slope $-(1/R+1/R_V)/C$. For $R_V=9R$, the equivalent resistance is $0.90R$, and the observed time constant is 10 percent shorter than $RC$. Dividing that measured time constant by $R$ alone would underestimate capacitance by 10 percent. To correct the result, divide by the parallel combination or make $R_V$ very large compared with $R$.
@ Reverse the source on a charged capacitor
A 100 μF capacitor initially has signed voltage $+6.0$ V. At $t=0$ a switch connects it through 20 kΩ to a source that would eventually hold it at $-6.0$ V. Find the voltage function, time of zero charge and initial current into the initially positive plate.
Keep the original voltage polarity throughout. Measure the deviation from the new final voltage. That deviation, even when the final voltage is negative, decays exponentially.
**Set the initial value.** A finite resistor keeps current finite, so voltage cannot jump. With $V(0)=+6.0$ V and the opposite source at $-6.0$ V, the signed current into the chosen plate is
= C\frac{dV}{dt}=\frac{-6.0-V}{R}
Define $w=V+6.0$ in volts. Then $dw/dt=-w/(RC)$, with $w(0)=12.0$ V. Separating gives $\ln[w(t)/w(0)]=-t/(RC)$. Here $RC=2.0$ s.
= V(t)=-6.0+12.0e^{-t/(2.0\ \mathrm s)}\quad\mathrm{V}
**Locate the zero.** When $V=0$, the decaying term has fallen from 12 V to 6 V, giving $t=(2.0\ \mathrm s)\ln2\approx1.39$ s. Charging in the opposite polarity continues afterward.
Initially $I=(-6-6)/20{,}000=-0.60$ mA. The negative sign means conventional current leaves the plate that was initially positive. At the zero crossing the current is still $-0.30$ mA, consistent with a changing voltage.
? A 200 μF capacitor discharges through 5.0 kΩ. When does its energy reach half the initial value? | The time constant is $(5000)(200\times10^{-6})=1.0$ s. Set $e^{-2t/(RC)}=1/2$. This gives $t=(RC/2)\ln2\approx0.347$ s, half the time for the charge to reach half its initial value.

# Switching networks and energy in an RC circuit
A capacitor connected to several resistors still has a single exponential response when it is the only independent energy storage element in a linear resistive network with constant sources. The trick is to find the voltage it approaches and the resistance controlling the rate.
^ Integrating a squared exponential
If $I(t)=I_0e^{-t/\tau}$, then $I^2=I_0^2e^{-2t/\tau}$. Squaring the entire expression doubles the exponent. To integrate the second factor over a complete decay, substitute $u=2t/\tau$.
= \int_0^\infty e^{-2t/\tau}\,dt=\frac{\tau}{2}\int_0^\infty e^{-u}\,du=\frac\tau2
The last dimensionless integral equals one because $-e^{-u}$ rises from $-1$ to zero. Thus the area under the squared-current curve is $I_0^2\tau/2$. Multiplying by resistance gives energy with units $\mathrm{A^2\,\Omega\,s}$, equal to joules. The factor of two is easy to miss if you integrate current before squaring.
## Identify three pieces of information
First find the pre-switch voltage $V_0$. A finite current cannot transfer finite charge instantaneously because $\Delta q=\int I\,dt$. The capacitor voltage therefore starts unchanged when switching through finite resistances. Represent an initially uncharged capacitor at that first instant by zero voltage. A precharged one imposes its own initial voltage.
Next find the final voltage $V_\infty$. In a steady direct-current state the ideal capacitor branch carries no current. Remove that branch for the steady calculation and compute the voltage difference between its terminals. Other branches may continue to carry current.
Finally find $R_{\rm seen}$ looking into the capacitor terminals after the switch changes. For circuits with independent ideal sources, replace voltage sources by zero-voltage wires and current sources by open circuits for this resistance calculation only. The law is
= V_C(t)=V_\infty+(V_0-V_\infty)e^{-t/(R_{\rm seen}C)}.
## Derive a divider response directly
A 12 V source feeds a 2 kΩ resistor to a node with 4 kΩ and 30 μF in parallel to ground. Let $V$ be the node voltage. Current balance gives
= \frac{12-V}{2000}=\frac{V}{4000}+C\frac{dV}{dt}.
The steady solution is 8 V. The coefficient multiplying $V$ after combining currents is $1/2000+1/4000$, the reciprocal of the parallel resistance. Thus $R_{\rm seen}=1333.3$ Ω and $\tau=0.040$ s. Starting from zero, $V=8(1-e^{-t/0.040})$ with time in seconds.
~ dividerRC
## Explain the initial tangent
Differentiate the general voltage function at the switching instant. For $\tau=R_{\rm seen}C$ the initial slope is $(V_\infty-V_0)/\tau$. If that initial rate continued, the voltage would reach $V_\infty$ in one time constant. This gives a geometric way to estimate $\tau$ by extending the tangent to the final level when $V_0\ne V_\infty$.
In the actual circuit the gap shrinks as the capacitor changes voltage. After one time constant the remaining gap is $1/e$ of the starting value. At $V_0=8$ V the two levels coincide and no transient occurs. The 2 mA supplied through the first resistor flows entirely through the second. Zero capacitor current is compatible with an active circuit.
## Integrate dissipated energy
For a single resistor charging an empty capacitor from emf $\mathcal E$, current is $(\mathcal E/R)e^{-t/(RC)}$. The resistor dissipates
= \int_0^\infty I^2R\,dt=\frac{\mathcal E^2}{R}\frac{RC}{2}=\tfrac12 C\mathcal E^2.
The battery supplies $\int\mathcal E I\,dt=\mathcal E(C\mathcal E)$. Half remains in the capacitor and half heats the resistor. Changing $R$ alters the timing and peak power while leaving these totals unchanged in the model.
@ Where does the energy go when capacitors share charge?
Capacitors $C_1$ and $C_2$ share a common lower terminal. Their upper terminals begin at $V_0>0$ and zero, respectively, then are connected through resistance $R$. Derive the current and the total thermal energy produced. Assume ideal capacitors and no external source.
The resistor sees the voltage difference between the two upper plates. Current leaves one capacitor at exactly the rate it enters the other. Differentiate the voltage difference.
**Choose current from 1 toward 2.** Let $D=V_1-V_2$. Then $I=D/R$, $C_1\dot V_1=-I$ and $C_2\dot V_2=+I$. Subtract the two voltage rates.
= \dot D=-\frac{D}{R}\left(\frac1{C_1}+\frac1{C_2}\right)
Write $C_* = C_1C_2/(C_1+C_2)$ so that $\dot D=-D/(RC_*)$. With $D(0)=V_0$, the current is
= I(t)=\frac{V_0}{R}e^{-t/(RC_*)}
**Integrate the heating power.** Squaring the current doubles the exponential decay rate. The integral of $e^{-2t/(RC_*)}$ from zero to infinity is $RC_*/2$.
= E_{\rm th}=\int_0^\infty I^2R\,dt=\tfrac12 C_*V_0^2
The resistance sets the time scale and peak power but cancels from the total. Charge conservation gives final common voltage $C_1V_0/(C_1+C_2)$. Subtracting the two capacitors’ final energy from the initial $C_1V_0^2/2$ gives the same thermal energy.
? In the divider example a 10 V precharged capacitor is connected with the same polarity. What is its initial rate of voltage change? | The capacitor begins at 10 V and tends toward 8 V with $\tau=0.040$ s. The derivative is $(V_\infty-V_0)/\tau$ initially, giving $-2/0.040=-50$ V/s. It discharges toward a nonzero voltage even though a battery remains connected.
`);

addLessons('electricity', 12, String.raw`
# The magnetic field and the Lorentz force
A compass needle turns near a current-carrying wire. A beam of electrons bends between magnet poles. The connection is the magnetic field $\vec B$, a vector that acts on moving charges and magnetic moments.
^ Computing a cross product by components
For two vectors $\vec a$ and $\vec b$, use the cyclic order $x,y,z,x,y$. To find a component of $\vec a\times\vec b$, start at that axis and multiply the next two components in order. Then subtract their reversed pairing.
= c_x=a_y b_z-a_z b_y,\quad c_y=a_z b_x-a_x b_z,\quad c_z=a_x b_y-a_y b_x
For $\vec a=(2,1,0)$ and $\vec b=(0,0,3)$ this gives $\vec c=(3,-6,0)$. Its dot product with each original vector is zero, confirming perpendicularity. Reversing the order changes every sign. Multiplying by a negative charge reverses the direction once more.
## Orient the field
The north-seeking end of a small compass aligns with the local field. Outside a bar magnet the field runs from north to south and continues inside to form closed lines. Dots on a diagram indicate vectors toward you, crosses vectors away. Opposite magnetic poles attract, like poles repel. Cutting the magnet gives smaller dipoles. In the classical field description,
= \oint_S\vec B\cdot d\vec A=0.
Net magnetic flux through a closed surface is zero. A surface may have strong incoming and outgoing fields. An open loop can have nonzero magnetic flux. This distinction will matter for induction.
## Evaluate the force as a cross product
The measured electromagnetic force on charge $q$ with velocity $\vec v$ in fields $\vec E,\vec B$ is
= \vec F=q(\vec E+\vec v\times\vec B).
For the magnetic part, point right-hand fingers along $\vec v$ and curl toward $\vec B$. The thumb gives the positive-charge force direction. Reverse for $q<0$. Its magnitude is $|q|vB\sin\theta$, where $\theta$ is the angle between velocity and field. A tesla is one N/(A·m). The magnetic contribution vanishes for a charge at rest or moving parallel to $\vec B$.
In Cartesian components $(\vec v\times\vec B)_x=v_yB_z-v_zB_y$. Cycle $x\to y\to z\to x$ for the other two. For motion along $+x$ in a field along $+z$, the cross product points toward $-y$.
~ lorentzAngle
## Recover the right-angle turn from components
In the model let $\phi$ be the direction of the velocity relative to $+x$. The field points out of the page along $+z$, so with $\vec v=(v\cos\phi,v\sin\phi,0)$ the force is
= \vec F_B=qvB(\sin\phi,-\cos\phi,0).
The two entries equal $\cos(\phi-\pi/2)$ and $\sin(\phi-\pi/2)$ after the common factor is removed. For positive charge the force therefore points a quarter turn clockwise from the velocity. Its magnitude is $(2\times10^{-6})(3000)(0.50)=0.003$ N. Reversing either the charge sign or field direction reverses that quarter turn. Reversing **both** leaves the original force unchanged.
## Decide what changes energy
Dot the force with velocity. The cross product is perpendicular to both of its inputs, so
= \frac{dK}{dt}=\vec F\cdot\vec v=q\vec E\cdot\vec v.
A purely magnetic force on a point particle can change direction and momentum without changing speed. Electric fields, including those produced by a changing magnetic environment, can alter the kinetic energy.
@ Separate the force from the rate of energy transfer
At one instant a particle of charge $-2.0$ μC has velocity $(3000,4000,0)$ m/s. The electric field is $(1000,0,0)$ V/m and the magnetic field is $(0,0,0.50)$ T. Find the total force and instantaneous rate of change of kinetic energy.
Compute the cross product before multiplying by the signed charge. Use the dot product of force with velocity to measure the transfer of energy per second.
**Compute the magnetic term.** With only $B_z$ nonzero, $\vec v\times\vec B=(v_yB_z,-v_xB_z,0)$. It evaluates to $(2000,-1500,0)$ N/C. Add the electric field and multiply by the negative charge.
= \vec F={(-2.0\times10^{-6})}(3000,-1500,0)\ \mathrm N
The result is $(-6.0,3.0,0)$ mN. The force is neither parallel nor perpendicular to the velocity.
**Measure the energy transfer.** Dot each matching component and add.
= \frac{dK}{dt}=(-0.006)(3000)+(0.003)(4000)=-6.0\ \mathrm W
The particle is slowing at this instant. The electric force alone is $(-0.002,0,0)$ N, giving the same $-6.0$ W. The remaining magnetic force changes direction but contributes zero power because $(\vec v\times\vec B)\cdot\vec v=0$. Field strengths may both affect the trajectory even when only one field transfers energy.
? A negative charge moves along $+y$ with $\vec B$ into the page. Which way is its magnetic acceleration? | The field is $-B\hat k$. For positive charge $\hat{\jmath}\times(-\hat k)=-\hat{\imath}$. The negative charge reverses this to $+\hat{\imath}$, toward the right. This acceleration is perpendicular to the original velocity.

# Charged-particle trajectories and selectors
A uniform magnetic field can convert a directed beam into circular or helical trajectories. The radius carries information about momentum per unit charge, while the period depends on mass per unit charge in the low-speed model.
^ Reducing coupled velocity equations
Suppose two velocity components satisfy $\dot v_x=kv_y$ and $\dot v_y=-kv_x$ for constant $k$. Differentiate the first equation once more and then replace $\dot v_y$ using the second.
= \ddot v_x=k\dot v_y=-k^2v_x
The same operation gives $\ddot v_y=-k^2v_y$. For initial components $(v_0,0)$, try $v_x=v_0\cos(kt)$ and $v_y=-v_0\sin(kt)$. Substitution verifies both original equations. Squaring and adding shows that the speed is constant. Changing the sign of $k$ leaves the frequency magnitude unchanged and reverses the initial sign of $\dot v_y$.
## Derive the orbit from the force
Resolve initial velocity into components parallel and perpendicular to $\vec B$. The parallel component experiences no magnetic force and remains constant. The perpendicular component turns at constant magnitude because the magnetic force is perpendicular to velocity.
= |q|v_\perp B=\frac{mv_\perp^2}{r},\qquad r=\frac{mv_\perp}{|q|B}
For nonzero transverse speed the angular frequency and period follow from $v_\perp=r|\omega|$.
= |\omega|=\frac{|q|B}{m},\qquad T=\frac{2\pi m}{|q|B}
~ magnetic
If $v_\parallel$ is nonzero the pitch, or signed axial advance per turn, is $v_\parallel T$. If only parallel velocity is present, the motion is straight. A particle with larger perpendicular speed makes a larger circle in the same time for fixed $q,m,B$ in this nonrelativistic regime.
## Confirm with differential equations
Take $\vec B=B\hat k$. The cross product gives $m\dot v_x=qBv_y$ and $m\dot v_y=-qBv_x$. Differentiate the first and substitute the second.
= \ddot v_x=-\left(\frac{qB}{m}\right)^2v_x
Thus $v_x$ oscillates with angular frequency $|q|B/m$. The $y$ velocity is a quarter-cycle away in phase. Their vector sum has constant magnitude. The sign of $q$ controls rotation sense.
## Locate the orbit center
Take $B>0$ and introduce a signed rate $\Omega=qB/m$. Begin at the origin with $v_x(0)=u>0$ and $v_y(0)=0$. The coupled equations give $v_x=u\cos(\Omega t)$ and $v_y=-u\sin(\Omega t)$. Integrating each component from zero,
= x=\frac{u}{\Omega}\sin(\Omega t),\qquad y=\frac{u}{\Omega}[\cos(\Omega t)-1].
Rearrange the second expression, square both, and add. The result $x^2+(y+u/\Omega)^2=(u/\Omega)^2$ describes a circle centered at $(0,-u/\Omega)$. The radius uses the magnitude of the signed rate. The center lies below the initial heading for a positive particle and above it for a negative one, consistent with the initial force.
## Select speed and measure mass
In crossed uniform electric and magnetic fields, arrange $\vec E=-\vec v\times\vec B$ for a selected velocity perpendicular to both fields. Forces cancel when $v=E/B_s$. Send the undeflected particles into a second region with only magnetic field $B_a$ perpendicular to their velocity. The radius gives
= \frac{m}{|q|}=\frac{rB_a}{v}=\frac{rB_aB_s}{E}.
If instead the particle was accelerated from rest through a voltage of magnitude $V$ before magnetic analysis, use $|q|V=mv^2/2$ to get $m/|q|=B_a^2r^2/(2V)$.
@ Read a helical particle track
A positive ion moves in a uniform 0.20 T field along $+z$. The helix has radius 0.10 m and advances 0.30 m along $+z$ per revolution. One turn takes 2.0 μs. Find the mass-to-charge ratio, both velocity component magnitudes and the angle to the field.
Separate the circular projection in the perpendicular plane from uniform motion along the field. Both components share the same time for one turn.
**Use the period to identify the particle ratio.** In the perpendicular plane, magnetic force supplies the inward acceleration. The equation $qv_\perp B=mv_\perp^2/r$ gives $v_\perp/r=qB/m$. One turn corresponds to $2\pi$ radians, so
= \frac mq=\frac{BT}{2\pi}=\frac{0.20(2.0\times10^{-6})}{2\pi}
This gives about $6.37\times10^{-8}$ kg/C. The period alone determines this ratio when the field is known and motion is nonrelativistic.
**Use the two distances traveled per turn.** The circular projection covers a circumference and the axial projection covers the pitch $p$.
= v_\perp=\frac{2\pi r}{T}\approx3.14\times10^5\ \mathrm{m/s}
= v_\parallel=\frac{p}{T}=1.50\times10^5\ \mathrm{m/s}
The pitch angle from the field obeys $\tan\theta=v_\perp/v_\parallel=2\pi r/p$. It is about **64.5°**. The axial component remains constant because a magnetic force always has zero component parallel to its own field.
? A particle completes a semicircle in a uniform field. What happens to its time of travel and entrance-to-exit distance if its initial speed doubles? | For perpendicular motion radius doubles while the period remains $2\pi m/(|q|B)$. The semicircle takes half the unchanged period, and the straight-line separation of entry and exit is the diameter, which doubles.

# Forces on wires, loops and magnetic dipoles
The force on a current-carrying conductor follows from the magnetic forces on its drifting charges. A closed loop in a uniform field can have zero total force and still experience a torque.
^ The direction of an element on a wire
A current path from $A$ to $B$ can be parametrized by $\vec r(u)$. The directed segment is $d\vec\ell=\vec r\,'(u)\,du$ in the direction of conventional current. Integrating its components returns the total displacement.
= \int_A^B d\vec\ell=\vec r_B-\vec r_A
For a quarter circle from $(R,0)$ to $(0,R)$, this integral is $(-R,R)$. The scalar path length is $\pi R/2$. These quantities answer different questions. In a spatially uniform field you can use the directed displacement in the force integral. For a varying field retain the direction and field together inside the integral.
## Sum the carrier forces
Consider a short straight length $d\ell$ with area $A$, carrier density $n$ and drift velocity $\vec v_d$. The magnetic force on the directed motion of its $nA\,d\ell$ carriers is their number times $q_c\vec v_d\times\vec B$. The relation $\vec J=nq_c\vec v_d$ lets us write
= d\vec F=I\,d\vec\ell\times\vec B,\qquad \vec F=I\int d\vec\ell\times\vec B.
The line element points along conventional current. The field here is the external field. For uniform $\vec B$ and constant current, integration reduces the line elements to the endpoint displacement. For a closed loop $\oint d\vec\ell=0$, so the net force in a uniform field is zero.
## Compute a force in a nonuniform field
A straight wire carries current $I$ along $+x$ from 0 to $L$ in $\vec B=bx\hat k$. Since $\hat{\imath}\times\hat k=-\hat{\jmath}$,
= \vec F=-Ib\hat{\jmath}\int_0^L x\,dx=-\tfrac12 IbL^2\hat{\jmath}.
This equals the force from the average field $bL/2$ in this simple linear example. For a curved wire or changing field direction, integrate each vector component.
## Derive loop torque
For a rectangular loop in a uniform field, two opposite sides can be chosen perpendicular to the field. Each feels force $I\ell B$ in opposite directions. If the loop’s area normal makes angle $\theta$ with $\vec B$, the lines of action of this pair are separated by $w\sin\theta$, where $w$ is the distance between sides. Their torque is $I\ell wB\sin\theta$.
For $N$ turns, define magnetic moment $\vec\mu=NIA\hat n$, with fingers curling along current and thumb along $\hat n$. Then $\vec\tau=\vec\mu\times\vec B$. Integrating the restoring torque gives $U=-\vec\mu\cdot\vec B$ for a fixed moment in an external field. Alignment is stable.
~ loopCouple
## Calculate the signed moment in the edge view
The uniform field points along $+x$. Current toward the observer runs along $+z$, so the force on that side points up. Current away gives an equal downward force. If the side length is $\ell$ and the loop width is $w$, the upward force acts at $x=-(w/2)\sin\theta$ and the downward one at the opposite coordinate. For one turn,
= \tau_z=-2\left(\frac w2\sin\theta\right)I\ell B=-IAB\sin\theta.
At $90^\circ$ the two force lines are farthest apart and the torque is clockwise. At $180^\circ$ the forces lie on a common line, so the torque vanishes. A slight rotation to either side then takes the moment farther from that antiparallel position.
@ A rectangular loop beside a long wire
A long vertical wire carries $I_1$ upward. A rectangular loop lies in the page to its right. Its vertical sides have length $\ell$ and are at distances $a$ and $b>a$ from the wire. Current $I_2$ runs upward in the nearer side. Derive the net magnetic force on the loop.
Find the direction and strength of the wire’s field at each vertical side. The horizontal sides sample a changing field, but matching pieces have opposite current directions.
**Map the source field.** To the right of an upward current the field points into the page. Its magnitude $B(s)=\mu_0 I_1/(2\pi s)$ decreases with distance $s$. The nearer side carries current up, so $I_2\vec\ell\times\vec B$ points left, toward the wire. The farther side carries current down, giving force to the right.
**Check the horizontal pieces.** At every distance $s$ between $a$ and $b$, equal lengths on top and bottom encounter the same field. Their opposite current directions give equal and opposite forces, canceling even though the field varies along each piece.
**Subtract the vertical-side forces.** With right as positive,
= F_x=-I_2\ell B(a)+I_2\ell B(b)
= F_x=-\frac{\mu_0 I_1 I_2\ell}{2\pi}\left(\frac1a-\frac1b\right)
The loop is attracted toward the wire. Reversing only the loop current reverses the net force. Far from the wire, the field difference between the sides becomes small and so does the net force.
? A rectangular loop initially lies flat in the page with counterclockwise current. A uniform field points right. Which way is the torque vector? | Counterclockwise current gives $\vec\mu$ out of the page, $+\hat k$. The rightward field is $+\hat{\imath}$. Their cross product is $+\hat{\jmath}$, upward in the page. The loop tends to rotate its normal toward the right.

# The Biot–Savart law for straight conductors
A small piece of current produces a magnetic field perpendicular to both the current direction and the displacement toward the observation point. Add those contributions to find the field for a steady current of known geometry.
^ Checking a finite-wire antiderivative
For a fixed positive distance $a$, a wire integral may contain $a/(a^2+x^2)^{3/2}$. To find a primitive, try differentiating $x/\sqrt{a^2+x^2}$. The product rule gives
= \frac{1}{\sqrt{a^2+x^2}}-\frac{x^2}{(a^2+x^2)^{3/2}}=\frac{a^2}{(a^2+x^2)^{3/2}}.
The numerator is one factor of $a$ too large, so divide the trial expression by $a$. The required antiderivative is $x/[a\sqrt{a^2+x^2}]$. It is odd in $x$. Subtracting its value at $-L$ from its value at $+L$ therefore doubles the positive endpoint value.
## Define the source and displacement
Let $d\vec\ell$ point along conventional current at a source point, and let $\vec R$ run from that point to the observation location. The Biot–Savart law in vacuum is
= d\vec B=\frac{\mu_0 I}{4\pi}\frac{d\vec\ell\times\hat R}{R^2}
with $\mu_0\approx4\pi\times10^{-7}$ T·m/A. This is a field due to a source current. The force on a different current element would involve that second element crossed with the resulting field. Distinguish these two cross products.
## Integrate a finite straight segment
A wire runs along the $x$ axis from $-a$ to $a$ with current in $+x$. Observe at $(0,b)$ with $b>0$. Then $d\vec\ell=dx\hat{\imath}$ and $\vec R=-x\hat{\imath}+b\hat{\jmath}$. The cross product $d\vec\ell\times\vec R=b\,dx\hat k$ points out of the page for every segment.
= B_z=\frac{\mu_0I}{4\pi}\int_{-a}^a\frac{b\,dx}{(x^2+b^2)^{3/2}}
Check the antiderivative by differentiating $x/(b\sqrt{x^2+b^2})$. Evaluating gives
= B_z=\frac{\mu_0 I}{2\pi b}\frac{a}{\sqrt{a^2+b^2}}.
For $a\gg b$ the last factor approaches one. This recovers the field $\mu_0 I/(2\pi b)$ around a long straight wire. The other parts of the circuit must be included if their fields are appreciable.
~ finiteSegment
## Handle a point away from the midpoint
Let the endpoints now have signed coordinates $x_1<x_2$ with zero at the foot of the perpendicular from the observation point. Define $\theta_i$ by $\tan\theta_i=x_i/b$. The geometry gives $\sin\theta_i=x_i/\sqrt{x_i^2+b^2}$. The same antiderivative evaluated at unequal limits yields
= B_z=\frac{\mu_0I}{4\pi b}(\sin\theta_2-\sin\theta_1).
For endpoints equally spaced about zero the first sine is negative, so the magnitudes add. If both endpoints lie on one side of the perpendicular, their sines have the same sign and the smaller magnitude must be subtracted. A wire extending from zero to positive infinity supplies half the infinite-wire field at this point.
## Combine several wires
With the right thumb along current, fingers curl in the field direction around a long wire. At a point between two equal parallel currents their contributions oppose. Outside the pair they reinforce. Reversing one current exchanges those conclusions. The field strength contributions must be weighted by their own distances.
@ Integrate the field of a square current loop
A square loop of side $2a$ carries counterclockwise current $I$ as seen from above. Derive the field at the center. How does it compare with a circular loop of radius $a$ carrying the same current?
Each side is a finite wire whose perpendicular distance to the center is $a$. Write the integral for one side. The right-hand rule determines whether the other sides add or cancel.
**Take the lower side.** Put the center at the origin and let current on the lower side run in $+x$ at $y=-a$. The vector toward the center is $(-x,a,0)$. Its cross product with the current element, in the order $d\vec\ell\times\vec R$, contributes $a\,dx$ in $+z$.
= B_1=\frac{\mu_0 I}{4\pi}\int_{-a}^a\frac{a\,dx}{(x^2+a^2)^{3/2}}
An antiderivative is $x/[a\sqrt{x^2+a^2}]$. At the endpoints its values are $\pm1/(a\sqrt2)$. Their difference is $\sqrt2/a$.
**Use fourfold symmetry.** All four contributions point out of the page toward the observer, giving
= B_{\rm square}=4B_1=\frac{\sqrt2\,\mu_0 I}{\pi a}
A circle of radius $a$ gives $B_{\rm circle}=\mu_0 I/(2a)$. The ratio is $2\sqrt2/\pi\approx0.900$. The square sides touch the inscribed circle at their midpoints, but much of the square wire lies farther from the center.
? A long wire carries 5 A. Find the field magnitude 2 cm away and the effect of moving to 6 cm. | Substitute $b=0.020$ m into $\mu_0 I/(2\pi b)$ to get $5.0\times10^{-5}$ T. Tripling the distance gives a third of that value, about $1.67\times10^{-5}$ T. The inverse-distance scaling follows after integrating the pointwise inverse-square contributions.
`);

addLessons('electricity', 12, String.raw`
# Fields of arcs and circular coils
At the center of a circular arc, the direction from each small current segment to the observation point is perpendicular to that segment. This removes the changing sine factor from the Biot–Savart integral.
^ Integrating vectors around a circle
Use $\phi$ to label a point on a circle of radius $R$. Its position is $(R\cos\phi,R\sin\phi,0)$, so its directed length element for increasing angle is
= d\vec\ell=R(-\sin\phi,\cos\phi,0)\,d\phi.
Both $\sin\phi$ and $\cos\phi$ integrate to zero from 0 to $2\pi$. A constant component integrates to $2\pi$ times that component. This is the algebra behind cancellation of transverse contributions and reinforcement of an axial contribution for a full loop. On a partial arc, reconsider the limits. For example, $\int_0^\pi\sin\phi\,d\phi=2$.
## Integrate around the center
For a circular arc of radius $R$ carrying current $I$, the field contributions at its center point along the same axis for current running consistently around the arc. Their magnitudes are $\mu_0 I\,d\ell/(4\pi R^2)$. With $d\ell=R\,d\phi$ and total angle $\Delta\phi$ in radians,
= B=\frac{\mu_0 I}{4\pi R}\Delta\phi.
A complete loop gives $\mu_0 I/(2R)$ and a semicircle gives $\mu_0 I/(4R)$. Radial straight segments attached to an arc contribute zero at the center because $d\vec\ell$ and $\vec R$ are parallel or antiparallel there. A tangent lead would give a nonzero contribution.
## Move to the axis of a loop
For an observation point at axial coordinate $z$, each current segment lies distance $s=\sqrt{R^2+z^2}$ away. The tangent $d\vec\ell$ is perpendicular to that displacement. Every contribution has magnitude $\mu_0 I\,d\ell/(4\pi s^2)$. Transverse components cancel in pairs. The axial fraction is $R/s$, obtained from the triangle between the radial direction, the axis and the displacement.
= B_z=\frac{\mu_0 I}{4\pi}\frac{R}{(R^2+z^2)^{3/2}}\oint d\ell
= \frac{\mu_0 IR^2}{2(R^2+z^2)^{3/2}}
Take positive $z$ along the right-hand-rule normal. At $z=0$ this returns the central result. Far away it falls as $1/|z|^3$, as expected for a magnetic dipole. An $N$-turn closely wound coil multiplies the result by $N$.
## Check the geometry before integrating
A circular loop has equal axial field directions on both sides of its plane along its axis. In contrast, the axial electric field of a uniformly charged ring points oppositely on the two sides. The difference comes from the cross product in the magnetic law versus the radial direction in Coulomb’s law.
~ coilAndRing
## Explain the different distance dependences
Set $u=z/R$ and factor powers of $R$ from each denominator. With the displayed scales, the two curves reduce to
= \frac{B_z}{B_0}=\frac1{(1+u^2)^{3/2}}
= \frac{E_z}{k_eQ/R^2}=\frac{u}{(1+u^2)^{3/2}}.
The extra $u$ makes the electric field an odd function and forces it through zero at the origin. The magnetic field is even, with a maximum there. For large positive $u$ the denominator grows like $u^3$. The electric ring has nonzero net charge, so its distant field behaves like $1/u^2$. The closed current loop’s field falls one additional power of distance, as a dipole field does.
@ Make a nearly uniform field with two coils
Two identical circular coils of radius $R$, each with $N$ turns carrying current $I$ in the same sense, have a common axis and centers at $z=\pm a$. Which separation makes the axial field especially flat near $z=0$? Set the first and second derivatives there to zero.
Reflection symmetry already cancels the first derivative. Differentiate the one-coil expression twice, then add its values at the two equal and opposite offsets.
**Write one contribution.** With $K=\mu_0NIR^2/2$, the field of a coil at axial distance $s$ is $f(s)=K(R^2+s^2)^{-3/2}$. The total is $B(z)=f(z-a)+f(z+a)$. Because $f$ is even, $B(-z)=B(z)$ and $B'(0)=0$ for every spacing.
**Remove the leading curvature.** Differentiate once to get $f'(s)=-3Ks(R^2+s^2)^{-5/2}$. Applying the product rule again,
= f''(s)=\frac{3K(4s^2-R^2)}{(R^2+s^2)^{7/2}}
At the midpoint $B''(0)=2f''(a)$. For this to vanish we need $4a^2=R^2$, hence the full separation is **one coil radius**, $2a=R$.
**Check the midpoint value.** Add the two single-coil fields at $s=R/2$.
= B(0)=\frac{\mu_0NI}{R}\left(\frac45\right)^{3/2}
This is the Helmholtz coil arrangement. Odd powers in a local expansion cancel by symmetry and the quadratic term vanishes by the chosen spacing. The first remaining variation along the axis is of fourth order near the midpoint.
? Current follows one semicircle of radius $R$, goes radially outward, and returns around a concentric semicircle of radius $2R$ in the opposite sense. Find the central field magnitude. | The radial segments give zero. The arcs contribute opposite fields $\mu_0I/(4R)$ and $\mu_0I/(8R)$. Their difference is $\mu_0I/(8R)$, with the direction set by the smaller-radius arc.

# Ampère’s law and current inside a wire
Around a long straight current the field is tangent to circles centered on the wire. Its line integral, called circulation, depends on how much current passes through the loop. That fact provides a faster solution when the current distribution is highly symmetric.
^ Differentiating a product at the edge of a disk
If a circular region of radius $r$ encloses current $I(r)$, a small increase $dr$ includes a new annulus of area $2\pi r\,dr$. For a continuous current density depending only on radius,
= I'(r)=2\pi rJ(r).
If another relation gives $I(r)=CrB(r)$, use the product rule before dividing by the annulus factor.
= J(r)=\frac{C}{2\pi r}[B(r)+rB'(r)]
A constant field magnitude across a radial interval therefore need not imply zero current density there. At the central axis evaluate a limit before substituting zero into an expression containing $1/r$.
## Interpret the integral
For steady currents in vacuum, Ampère’s law is
= \oint_C\vec B\cdot d\vec\ell=\mu_0 I_{\rm enc}.
Choose a direction around the path $C$. Curl right-hand fingers that way and the thumb gives positive direction through a spanning surface. Count all penetrating currents with signs. Nearby currents outside the loop can affect local field values even when their contribution to the total circulation vanishes.
Where $\vec B$ is tangent to the path with constant magnitude, its contribution is $\pm B$ times length. Where perpendicular, it is zero. Without symmetry, the law fixes the integral but may be insufficient to isolate $B$ at one point.
## Inside a long uniform solid wire
A wire of radius $R$ carries steady total current $I$ uniformly over its cross section. On a coaxial circular path, symmetry makes $B$ tangential and constant in magnitude. For $r<R$, the enclosed current is $J\pi r^2=I r^2/R^2$.
= B(2\pi r)=\mu_0 I\frac{r^2}{R^2},\qquad B=\frac{\mu_0 I r}{2\pi R^2}.
Outside, all the current is enclosed and $B=\mu_0I/(2\pi r)$. Both values agree at $R$ and approach zero at the center and at very large distance.
~ ampere
## Account for nonuniform density
If $J(s)=cs$ along the wire, $I_{\rm enc}(r)=\int_0^r cs(2\pi s)\,ds=2\pi cr^3/3$. Divide by the loop circumference and multiply by $\mu_0$ to get $B=\mu_0cr^2/3$ inside. Never substitute the current density at the edge for the average unless it is constant.
## Infer current density from a magnetic field map
Under cylindrical symmetry the measured $B_\phi(r)$ gives $I_{\rm enc}=2\pi rB_\phi/\mu_0$ with signed circulation. Increase the radius slightly. The extra current through the thin annulus is $2\pi rJ_z(r)\,dr$. Equating this to the differential of the enclosed current gives
= J_z(r)=\frac1{\mu_0r}\frac{d}{dr}\left(rB_\phi\right).
If $B_\phi=Ar$, this formula gives $J_z=2A/\mu_0$, uniform across the wire. A region with $B_\phi=D/r$ has zero local axial current density because $rB_\phi$ is constant. The entire enclosed current is already inside the inner boundary of that region. This test requires the same long, symmetric geometry used to isolate $B$ in the first place.
A coaxial return conductor carrying the same total current oppositely can give zero field outside the full cable. The result uses both zero net enclosed current and cylindrical symmetry.
@ Trace the magnetic field through a coaxial cable
A long round inner conductor of radius $a$ carries current $I$ out of the page. A concentric outer conductor from $b$ to $c$, where $a<b<c$, carries equal current into the page. Each current is uniform over its own cross section. Derive the magnetic field in all four radial regions.
For each circular path add the signed currents through its interior. Within the outer conductor, only part of the return current is enclosed. Express that part as an annular area fraction.
**Use one orientation.** Choose counterclockwise circulation as positive, so an out-of-page current is positive. Cylindrical symmetry gives $B_\phi=\mu_0 I_{\rm enc}/(2\pi r)$ for every $r>0$.
**Core and gap.** For $r<a$ the enclosed fraction is $r^2/a^2$. For $a\le r\le b$ all of the positive current and none of the negative current is enclosed.
= B_\phi=\frac{\mu_0 I r}{2\pi a^2}\quad(r<a)
= B_\phi=\frac{\mu_0 I}{2\pi r}\quad(a\le r\le b)
**Return conductor.** At $b<r<c$, the fraction of returning current included is $(r^2-b^2)/(c^2-b^2)$. Subtract this fraction of $I$ from the full inner current.
= B_\phi=\frac{\mu_0 I}{2\pi r}\frac{c^2-r^2}{c^2-b^2}
At $r=c$ the expression falls to zero. Outside, the signed current is zero and symmetry gives zero field. The formulas match at $a$, $b$ and $c$ because there is no extra ideal sheet of current at any boundary.
? A circular path encloses two long wires carrying equal opposite currents and is centered on neither wire. Does the field vanish at every point of the path? | The circulation is zero because the signed enclosed currents cancel. The two local fields generally differ in magnitude and direction around the path. Without the needed symmetry, zero line integral does not imply zero local field.
`);

addLessons('electricity', 12, String.raw`
# Solenoids, toroids and parallel currents
A carefully selected integration path turns Ampère’s law into a simple product. The field geometry must justify every segment removed from the integral. Two important examples are a long coil and a coil bent into a closed ring.
^ Splitting a circulation into segments
A closed path integral is a sum over consecutive directed segments. Suppose a horizontal field points right with magnitude $B_1$ along the top and $B_2$ along the bottom of a rectangle. Traverse the top to the right and the bottom to the left. The two horizontal contributions have opposite signs.
= \oint\vec B\cdot d\vec\ell=B_1L-B_2L
The vertical segments contribute zero if the field is horizontal there. Reversing the path changes the sign of the result and the corresponding positive normal. If $B_1$ and $B_2$ agree, the circulation vanishes even though neither field needs to be zero.
## A long solenoid
A tightly wound solenoid has $N$ turns over length $L$, with turn density $n=N/L$. Curl right-hand fingers along the winding current. The thumb points along the interior field. Deep inside an ideal long solenoid the nearby turns reinforce to give an almost uniform axial field. Outside, fields from opposing parts nearly cancel.
Choose a rectangular path whose long interior side of length $\ell$ follows the field. The opposite long side is far outside where the ideal field is negligible. The two short sides are perpendicular to $\vec B$. The rectangle encloses $n\ell$ turns carrying current $I$ in the same crossing sense.
= B\ell\approx\mu_0(n\ell)I,\qquad B\approx\mu_0 nI
The approximation worsens near the ends of a finite device. For a field uniform only in a central region, restrict the calculation to that region or sum individual loop fields.
## Estimate the finite-length correction
Build a cylindrical solenoid of radius $R$ from closely spaced loops. A slice of thickness $dz$ at axial distance $z$ from the center contains $n\,dz$ turns. Add each loop’s axial field at the center.
= B_{\rm center}=\frac{\mu_0 nI}{2}\int_{-L/2}^{L/2}\frac{R^2\,dz}{(R^2+z^2)^{3/2}}
The antiderivative of the integrand is $z/\sqrt{R^2+z^2}$. Substituting both limits gives
= B_{\rm center}=\mu_0 nI\frac{L}{\sqrt{L^2+4R^2}}.
A coil ten radii long reaches about 98 percent of the infinite-solenoid value at the center. For a coil only two radii long the factor is about 0.707. This calculation estimates the effect of missing distant turns.
## Bend the winding into a toroid
For an ideal tightly wound toroid containing $N$ turns, the field in its interior follows circular paths around the central axis. A circular loop of radius $r$ within the winding region encloses $NI$ signed current.
= B(2\pi r)=\mu_0NI,\qquad B=\frac{\mu_0NI}{2\pi r}
Inside the central hole the path encloses no current. Outside the entire toroid, equal numbers of turns penetrate in opposite senses. With ideal symmetry the external field vanishes. Within a thick toroid the field is stronger near the inner radius.
## Predict forces between parallel wires
Wire 1 makes field $\mu_0 I_1/(2\pi d)$ at wire 2 a distance $d$ away. The field is perpendicular to the current of wire 2. Multiplying by $I_2$ gives force per length $\mu_0 I_1I_2/(2\pi d)$ for positive magnitude inputs. Apply the right-hand rule for the source field and then for the force on the second wire. Parallel currents attract. Antiparallel currents repel. The forces are equal and opposite.
~ throughWire
@ Flux through a thick toroid
An ideal air-core toroid has $N$ closely spaced turns carrying current $I$. Its rectangular cross section has height $h$, inner radius $a$ and outer radius $b$. Find the magnetic flux through one turn. Explain when using a single field value at the mean radius is accurate.
Draw an Amperian circle inside the winding. Its radius changes across the cross section, so divide the cross section into radial strips of area $h\,dr$.
**Obtain the local field.** An Amperian circle at $a<r<b$ links all $N$ turns. Symmetry makes the field tangential and of constant magnitude on that particular circle.
= B(r)2\pi r=\mu_0 NI
**Integrate across a turn.** In the rectangular cross section, field is perpendicular to the area and stronger at smaller radius. The narrow strip contributes $B(r)h\,dr$.
= \Phi=\frac{\mu_0 NIh}{2\pi}\int_a^b\frac{dr}{r}
= \Phi=\frac{\mu_0 NIh}{2\pi}\ln\frac ba
This is flux through one turn. Multiplying by $N$ would give the flux linkage of the entire winding.
**Test the thin limit.** If $b-a$ is small compared with the mean radius $r_m=(a+b)/2$, then $1/r$ changes little across the winding. The integral is approximately $(b-a)/r_m$, giving $\Phi\approx B(r_m)h(b-a)$. For a thick winding the logarithm retains the spatial variation lost by that approximation.
? A fixed number of turns on a long air-core solenoid is stretched to twice its original length at the same current. What happens to the central field? | The turn density $N/L$ halves. Since $B\approx\mu_0(N/L)I$, the central field halves as long as the winding remains sufficiently uniform and long. Holding turn density fixed instead would leave the ideal field unchanged.
`);

addLessons('electricity', 13, String.raw`
# Magnetic flux and Faraday’s law
Move a conducting loop across the edge of a magnetic field, vary the current in a neighboring coil, or rotate a loop in a steady field. Each can create an emf. What these examples share is a change in flux through the loop.
^ Differentiating a cosine with a phase shift
Write $\theta(t)=\omega t+\phi_0$ with $\omega$ constant. The chain rule gives a derivative of the outer cosine times the derivative of its argument. The constant phase influences the sine value, while its own derivative is zero.
= \frac d{dt}\cos(\omega t+\phi_0)=-\omega\sin(\omega t+\phi_0)
At a cosine maximum the slope vanishes. At a zero crossing its magnitude is $|\omega|$. If a graph gives ordinary frequency $f$ in cycles per second, convert to $\omega=2\pi f$ before differentiating. A separate minus sign in Faraday’s law must be applied after taking the flux derivative.
## Orient the surface first
Choose a positive direction along the closed wire. Curl the right-hand fingers in that sense. The thumb defines the positive surface normal. Each surface element has oriented area $d\vec A=\hat n\,dA$. Magnetic flux through a spanning surface is
= \Phi_B=\int_S\vec B\cdot d\vec A.
One weber (Wb) is one T·m². For a flat loop in a uniform field, $\Phi_B=BA\cos\theta$ with angle measured from the normal. The flux can be negative. For a nonuniform field integrate the signed component over area. Different spanning surfaces with the same oriented boundary give the same flux because their combination forms a closed surface with zero net magnetic flux.
## Differentiate flux linkage
Faraday’s induction law states that a coil’s emf is minus the time rate of change of its linked flux. For $N$ identical turns,
= \mathcal E=-N\frac{d\Phi_B}{dt}.
For a field uniform across a changing flat loop, the product rule gives
= \frac{d(BA)}{dt}=A\dot B+B\dot A,\qquad \frac{d(\cos\theta)}{dt}=-\dot\theta\sin\theta.
The dots mean time derivatives. Multiply the first derivative by $\cos\theta$ and the second by $BA$, add the two terms, then multiply by $-N$. This separates the changes in field and loop size from a change of orientation.
= \mathcal E=-N{(A\dot B+B\dot A)}\cos\theta+NBA\dot\theta\sin\theta.
Field magnitude, area and orientation can all contribute. A large steady flux creates no emf. An instantaneous flux of zero can occur at an instant of maximum slope. For a graph, read instantaneous emf from the tangent slope with the minus sign. Average emf uses the change divided by the elapsed time.
## Calculate the rotating-coil signal
For constant $A,B$ and $\theta=\omega t$, the flux per turn is $BA\cos(\omega t)$. Differentiate to obtain $\mathcal E=NBA\omega\sin(\omega t)$. Doubling the rotation rate doubles the peak emf and halves the period.
~ flux
## Recover flux from a measured voltage
Integrate Faraday’s law over the time interval of a pulse. For a fixed number of identical turns,
= \Phi_f-\Phi_i=-\frac1N\int_{t_i}^{t_f}\mathcal E(t)\,dt.
Suppose a 100-turn coil produces a positive triangular voltage pulse of height 2 V and duration 0.030 s. Its area is $\tfrac12(2)(0.030)=0.030$ V·s. The flux per turn decreased by $3.0\times10^{-4}$ Wb. If a second pulse has the same area below zero, the original flux returns even though current may have flowed during both intervals. Reconstructing the **absolute** flux requires an initial reading. The voltage record by itself supplies changes only.
@ A shrinking loop in a growing field
A flexible circular wire contracts with radius $r(t)=r_0(1-t/T)$ while a uniform outward magnetic field grows as $B(t)=B_0(1+4t/T)$ for $0\le t<T$. Find when the induced current reverses. Take outward flux and counterclockwise circulation as positive. Neglect self-inductance.
An increasing field and decreasing area compete. Differentiate the whole flux product and look for a change in the derivative’s sign inside the stated interval.
**Keep the radius squared.** Write $s=t/T$, so $ds/dt=1/T$. With field perpendicular to the plane, the outward flux is
= \Phi=\pi r_0^2B_0(1+4s)(1-s)^2
**Apply the product rule.** The derivative of $1+4s$ is 4. That of $(1-s)^2$ is $-2(1-s)$. Include the chain factor $1/T$ to get a rate per second.
= \frac{d\Phi}{dt}=\frac{\pi r_0^2B_0}{T}{(1-s)}[4{(1-s)}-2{(1+4s)}]
The bracket simplifies to $2-12s$. In the interval $0\le s<1$, the sign changes at $s=1/6$. Faraday’s law gives $\mathcal E=-d\Phi/dt$.
The current is clockwise initially, zero at $t=T/6$, and counterclockwise afterward. The field still grows after the reversal, but the shrinking area wins and the outward flux decreases. The vanishing area at $t=T$ lies outside the specified interval.
? A single loop’s outward flux is $\Phi_B=0.30t^2-0.10t$ Wb for seconds $t$. What is its signed emf at 0.50 s? | Differentiate first, $d\Phi_B/dt=0.60t-0.10$. At 0.50 s the rate is $+0.20$ Wb/s. The emf is $-0.20$ V relative to the chosen positive circulation. Its sign opposes the increasing outward flux.

# Lenz’s law and induced electric fields
The minus sign in Faraday’s law fixes a direction. An induced current in a passive resistive loop produces a field opposing the change in linked flux. This is Lenz’s law. It accounts for the mechanical resistance often felt when moving a magnet near a conductor.
^ Which area is changing?
Suppose a circular region of radius $R$ contains a uniform changing field and a concentric path has radius $r$. If the field is negligible outside radius $R$, count the overlap of the path’s disk with the field-filled region. Write the contributing area compactly as
= A_{\rm overlap}=\pi[\min(r,R)]^2.
For fixed $r$ and $R$, the rate of flux change is this area times the rate of field change. Doubling $r$ while remaining inside quadruples that rate. Doubling it entirely outside leaves the flux change fixed, although the circumference used to find a tangential field still doubles.
## Separate the field from its change
Choose the positive normal out of the page, so positive circulation is counterclockwise. If an outward field strengthens, flux increases. The emf is negative, driving clockwise current in a simple resistive loop and creating an inward field. If the same outward field weakens, the flux derivative is negative and the current is counterclockwise. Its outward field tends to maintain the original flux.
An approaching magnet can be repelled while a receding magnet is attracted. Both oppose relative motion. The external agent maintaining speed supplies the energy that becomes thermal energy in an ordinary conductor. Currents circulating within a bulk conductor, called eddy currents, can produce this damping even when no separate wire loop is visible.
## The field can exist without a wire
For a stationary loop, Faraday’s law can be expressed through the circulation of an induced electric field.
= \oint_C\vec E\cdot d\vec\ell=-\frac{d}{dt}\int_S\vec B\cdot d\vec A
A changing magnetic field can therefore create an electric field whose closed-path integral is nonzero. A single electrostatic potential difference cannot describe its work around the entire closed path. A wire allows mobile carriers to respond but is unnecessary for the induced field to exist.
## Apply circular symmetry
A long solenoid of radius $R$ creates nearly uniform axial field $B(t)$ inside and negligible field outside. For an ideal symmetric source, the induced electric field follows circles centered on the axis. Choose the axial positive normal along positive $B$. At radius $r<R$,
= 2\pi rE_\phi=-\pi r^2\dot B,\qquad E_\phi=-\frac r2\dot B.
For $r>R$ the linked area containing magnetic field stays $\pi R^2$. Thus $E_\phi=-R^2\dot B/(2r)$. An electric field exists outside even where the local magnetic field is negligible. Both expressions agree at $R$.
~ inducedCircle
## Compare the field with its circulation
With the numbers in the drawing, a path at 5 cm encloses one quarter of the changing magnetic region. Its field magnitude is $(0.050)(4)/2=0.10$ V/m. A path at 20 cm encloses the whole region. There the field is $(0.10)^2(4)/(2\times0.20)=0.10$ V/m too.
The two equal field magnitudes do not give equal emfs. The outer circumference is four times as long, so the integral of the tangential field is four times as large. The signed circulations are about $-31.4$ mV and $-125.7$ mV, respectively. The sign indicates that a positive charge moving clockwise would gain energy from this field.
@ A changing field confined to a circular region
An axially symmetric magnetic field points out of the page inside a circle of radius $R$. Its magnitude is $B(s,t)=bt(1-s^2/R^2)$ for $0\le s\le R$ with $b>0$ and $t\ge0$, and zero outside. Derive the induced tangential electric field at radius $r$ both inside and outside the region.
The magnetic field varies across the disk. Integrate the flux through thin rings before differentiating in time. The electric circulation still uses the whole circumference at radius $r$.
**Choose the positive loop.** Take counterclockwise as positive, with surface normal out of the page. Axial symmetry gives $\oint\vec E\cdot d\vec\ell=2\pi rE_\phi$. For $r\le R$ the time derivative of flux is
= \frac{d\Phi}{dt}=2\pi b\int_0^r\left(1-\frac{s^2}{R^2}\right)s\,ds
= 2\pi b\left(\frac{r^2}{2}-\frac{r^4}{4R^2}\right)
Divide the negative of this result by $2\pi r$.
= E_\phi=-b\left(\frac r2-\frac{r^3}{4R^2}\right)\quad(r\le R)
**Outside the magnetic region**, the flux integral stops at $R$ because no more changing field is enclosed. The circulation path continues to grow.
= E_\phi=-\frac{bR^2}{4r}\quad(r\ge R)
Both expressions give $-bR/4$ at the boundary. The negative sign denotes a clockwise induced field, opposing the increase in outward magnetic flux. A nonzero electric field exists outside the magnetic region even without a conducting loop.
? A loop surrounding the solenoid is cut open. Does the induced electric field outside disappear? | No. Its circulation follows from the changing magnetic flux produced by the solenoid. Breaking the wire prevents a sustained conduction current around that loop, but an induced emf and charge separation at the gap can still occur.

# Motional emf and moving boundaries
An isolated conducting rod moves across a steady magnetic field. Its mobile charges share the rod’s motion and feel a magnetic force. Charge separation builds an electric field. A closed conducting path can instead allow a sustained current while motion continues.
^ Differentiating an integral with a moving end
Let $S(t)=\int_0^{x(t)}f(s)\,ds$ with a fixed integrand. The fundamental theorem gives a derivative with respect to the upper limit, and the chain rule accounts for the upper limit’s own motion.
= \frac{dS}{dt}=f(x(t))\,\dot x(t)
For $f(s)=ks$ the integral is $kx^2/2$, which differentiates to $kx\dot x$ as predicted. A moving bar sweeps the field **at its location**. If the integrand also changes with time throughout the interior, its rate of change contributes a separate integral over the currently enclosed region.
## Calculate from the magnetic force
A rod moves at velocity $\vec u$. The magnetic force per charge associated with this motion is $\vec u\times\vec B$. Its line integral along the moving rod gives the motional emf contribution.
= \mathcal E_{\rm mot}=\int_{\rm rod}(\vec u\times\vec B)\cdot d\vec\ell
For mutually perpendicular velocity, magnetic field and rod of length $\ell$, the magnitude is $B\ell u$. For an isolated rod the balancing electric field is $-\vec u\times\vec B$ along it. In the familiar example of a vertical rod moving right through a field into the page, positive charge tends upward and the top becomes the higher-potential end.
## Connect to a changing area
Let the rod slide along fixed rails joined by a total resistance $R$. As it moves right, the loop area increases at rate $\ell u$. The growing inward flux gives counterclockwise current. Faraday’s law gives the same magnitude $B\ell u$. With negligible self-inductance the current is $I=B\ell u/R$.
The magnetic force on the current-carrying rod opposes the motion with magnitude $I\ell B$. Maintaining steady speed requires input power $I\ell Bu=I\mathcal E=I^2R$. The magnetic force on individual charges remains perpendicular to their actual velocities. Energy for heating comes from the mechanical work of moving the rod.
~ backEmf
## When speed varies along the conductor
A radial conducting rod rotates about one end in a perpendicular uniform field. A piece at distance $r$ moves at speed $\omega r$. All motional contributions point along the rod for a fixed sense of rotation, but their strengths vary.
= |\mathcal E|=\int_0^\ell B|\omega|r\,dr=\tfrac12 B|\omega|\ell^2
The factor one half reflects the linear velocity profile. Using the tip speed everywhere would double the result. A full rigid loop translating without changing orientation entirely within a uniform field has canceling motional contributions and zero net emf.
## Include a moving rod and a changing field together
Let the separation between the sliding rod and the fixed end be $x(t)$, and let inward magnetic field magnitude $B(t)$ vary with time. Choose the normal out of the page, so the flux through a loop of height $\ell$ is $-B\ell x$. The product rule gives
= \mathcal E=\ell x\frac{dB}{dt}+B\ell\frac{dx}{dt}.
The first term represents the electric field from a changing magnetic field. The second accounts for motion of the rod. If the rod moves right while the field weakens, the two contributions oppose. For $x\dot B=-B\dot x$ the total emf vanishes at that instant even though the rod is moving and the field is changing.
@ A loop travels through a field gradient
A rigid rectangular conducting loop of height $h$ and width $w$ in the page moves right at speed $u$. Its left edge is at $x=X(t)$. An outward static magnetic field varies as $B_z(x)=B_0+bx$ with $b>0$. Find the signed emf and magnetic drag force for total resistance $R$. Neglect self-inductance.
Use counterclockwise circulation as positive. Integrate the field between the two moving edges. Check the result by comparing the motional contributions on the vertical sides.
**Count the enclosed flux.** A narrow vertical strip contributes $hB_z(x)\,dx$. The entire flux is
= \Phi=h\int_X^{X+w}(B_0+bx)\,dx
= h\left(B_0w+bXw+\tfrac12bw^2\right)
Only $X$ changes with time. Since $\dot X=u$, the emf is $\mathcal E=-bhwu$. The outward flux is increasing, so the induced current is clockwise, of magnitude $I=bhwu/R$.
**Check with moving charges.** The vertical sides have opposite traversal directions. Their motional contributions add to $uh[B_z(X)-B_z(X+w)]=-bhwu$. The uniform part cancels.
**Calculate the drag.** On the right side current runs downward in the stronger field. On the left it runs upward in the weaker field. Their horizontal forces sum to
= F_x=-Ih{[B_z(X+w)-B_z(X)]}=-\frac{b^2h^2w^2u}{R}
The horizontal segments’ forces cancel each other. A pull keeping the loop at steady speed must supply $-F_xu=I^2R$, exactly the heating power.
? A moving rod of mass $m$ is released while completing the resistive rail circuit, with no mechanical friction. Find its speed as a function of time. | The magnetic braking force is $-B^2\ell^2u/R$. Therefore $m\,du/dt=-(B^2\ell^2/R)u$. Separate and integrate to obtain $u=u_0e^{-t/\tau}$ with $\tau=mR/(B^2\ell^2)$. The rod’s kinetic energy becomes resistive heating.
`);

addLessons('electricity', 13, String.raw`
# Self-inductance, mutual induction and transformers
A current creates a magnetic field. When the current changes, the changing field can produce an emf in the same winding or in another winding nearby. The geometry and material determine how strongly current and flux are linked.
^ How two turns ratios produce a square
Imagine an ideal device with voltage ratio $V_s/V_p=n$, where voltages are positive rms values. For a resistive load and lossless operation, $V_pI_p=V_sI_s$. Substituting the voltage ratio gives $I_p=nI_s$. Now compare the resistance seen by the source with the secondary resistance.
= \frac{V_p}{I_p}=\frac{V_s/n}{nI_s}=\frac{1}{n^2}\frac{V_s}{I_s}
One factor of $n$ comes from the voltage transformation and the other from the current transformation. A step-up ratio of three makes a 90 Ω secondary load appear as 10 Ω at the primary.
## Define self-inductance
For a fixed coil with a linear magnetic response, flux linkage is proportional to the current producing it. Define $L$ by $N\Phi_B=LI$. Differentiate with constant $L$ and use Faraday’s law.
= \mathcal E_{\rm self}=-L\frac{dI}{dt}
The unit of inductance is the henry, H = Wb/A = V·s/A. A rising current creates a self-induced emf opposing its rise. A falling current creates an emf helping it continue. With current entering the positive voltage-reference terminal, the passive voltage drop is $V_L=L\,dI/dt$. This is the drop used in loop equations.
## Derive a solenoid inductance
For a long air-core solenoid of length $\ell$, area $A$ and $N$ closely wound turns, the inner field is approximately $\mu_0 NI/\ell$. Each turn encloses $BA$ of flux. Multiplying by $N$ and dividing by current gives
= L=\frac{\mu_0N^2A}{\ell}.
One factor of $N$ comes from the number of turns making the field. The other comes from the number linking that field. Doubling the turns at fixed length and area quadruples the inductance if the ideal model remains valid.
## Couple two coils
For a second circuit receiving flux from current $I_1$, define mutual inductance by $N_2\Phi_{21}=MI_1$ for chosen orientations. The induced emf is $\mathcal E_2=-M\,dI_1/dt$. Stronger coupling means more of the source flux links the receiver. A constant source current gives no sustained induced voltage in stationary coils.
An ideal transformer shares the same changing flux per turn between two windings. Their voltage magnitudes have ratio $|V_2/V_1|=N_2/N_1$. With negligible losses input and output power agree, so current magnitudes have inverse ratio for an ideal resistive load. The shared flux must change for sustained transformer action.
~ idealTransformer
## Derive the resistance seen by the source
Let $n=N_2/N_1$. Use root-mean-square voltages and currents for a sinusoidal source and a purely resistive secondary load $R$. The shared flux gives $V_2=nV_1$. Ideal power balance $V_1I_1=V_2I_2$ then gives $I_1=nI_2$. Substitute $I_2=V_2/R$.
= I_1=\frac{n^2V_1}{R},\qquad R_{\rm in}=\frac{V_1}{I_1}=\frac{R}{n^2}
At twice as many secondary turns as primary turns, the 24 Ω load looks like 6 Ω to the source. The load receives 24 V and 1 A. The source supplies 12 V and 2 A. The voltage has doubled while both powers are 24 W. With a fixed load, changing the turns ratio can change the power drawn from the source.
@ Induce a pulse in a second coil
A long air-core solenoid with $n$ turns per meter carries $I_1(t)=I_0(1-e^{-t/\tau})$. A short coil of $N$ turns and area $A$ lies entirely inside it with their axes parallel. Find the mutual inductance, induced emf and net charge through the short coil if its resistance is $R$. Take positive flux along the source field and neglect the short coil’s self-inductance and back reaction.
Find the flux linked by all turns of the receiving coil first. Differentiate once for the voltage. To count total charge, integrate that voltage divided by resistance over the pulse.
**Form the flux linkage.** A long solenoid produces approximately uniform field $B=\mu_0n I_1$ inside. One small turn receives $BA$. All $N$ turns link
= N\Phi=N\mu_0 nA I_1=MI_1
Thus $M=\mu_0 nNA$ for the chosen orientations. It depends on geometry and material. Differentiating the current gives $(I_0/\tau)e^{-t/\tau}$, so
= \mathcal E_2=-\frac{MI_0}{\tau}e^{-t/\tau}
**Sum the charge.** In this resistive model $I_2=\mathcal E_2/R$. Integrate while the primary current grows from zero to $I_0$.
= Q_2=-\frac{MI_0}{R\tau}\int_0^\infty e^{-t/\tau}\,dt=-\frac{MI_0}{R}
The negative sign means the receiver’s current opposes the growing source flux. A larger $\tau$ lowers the peak voltage and lengthens the pulse. Those changes cancel in the signed charge because the net linked flux change remains the same.
? A 0.40 H inductor carries a current that decreases from 3.0 A to 1.0 A in 0.050 s. Find the mean self-induced emf relative to the original current direction. | The average rate is $(1.0-3.0)/0.050=-40$ A/s. Lenz’s law gives $-L\Delta I/\Delta t=+16$ V. The positive value drives in the original current sense as the current falls.
`);

addLessons('electricity', 13, String.raw`
# Transients in an RL circuit
Connect a battery, a resistor and an ideal inductor in series. A rapid rise of current produces a large opposing self-induced emf. The initial voltage distribution and the eventual steady state are therefore very different.
^ Restarting a clock at a switch
For a circuit that changes at time $t_s$, set $u=t-t_s$. An exponential response involving elapsed time then starts at $e^0=1$ at the switching instant.
= I(t)=I_f+(I_s-I_f)e^{-(t-t_s)/\tau}
Here $I_s$ is the current at the switch and $I_f$ the eventual current in the new configuration. At $t=t_s+\tau$, the gap from the final current has fallen to $1/e$ of its initial value. If $t_s=3$ s and $\tau=2$ s, this check belongs at clock time 5 s. Using $t$ alone in the exponent would change the initial condition.
## Solve for the rising current
Choose current from the positive battery terminal through the resistor and inductor. The loop equation is
= \mathcal E-IR-L\frac{dI}{dt}=0.
At long times the derivative vanishes, giving $I_\infty=\mathcal E/R$. Rearrange to $dI/dt=(R/L)(I_\infty-I)$. Separate variables and integrate from zero current.
= \int_0^{I(t)}\frac{du}{I_\infty-u}=\frac RL\int_0^t ds
= I(t)=\frac{\mathcal E}{R}(1-e^{-t/\tau}),\qquad \tau=\frac LR.
The time constant has units $(\mathrm{V\,s/A})/(\mathrm{V/A})=\mathrm s$. Initially the current is zero and the inductor’s voltage drop is $\mathcal E$. The initial slope is $\mathcal E/L$. At one time constant the current reaches about 63 percent of its steady value. At steady state an ideal inductor has zero voltage drop even with nonzero current.
~ inductor
## Change the switch configuration
The current in an ideal inductor cannot jump under finite voltage, since $\Delta I=\int V_L\,dt/L$. After a switch change use the current just before switching as the initial current in the new inductor path.
If the source is removed while a resistor completes a discharge loop, $L\,dI/dt=-RI$. Integration gives $I=I_0e^{-Rt/L}$. Current initially keeps its original direction through the inductor, and the terminal voltage reverses as it delivers stored energy. Interrupting the path abruptly can produce a large voltage because of the required change in current.
## Compare two circuit time constants
In a simple RC charging circuit the capacitor voltage is continuous and $\tau=RC$. A greater series resistance slows charge transfer. In a simple RL circuit the inductor current is continuous and $\tau=L/R$. A greater resistance gives a faster fractional approach to a smaller steady current for fixed emf.
## Predict a new transient without restarting the clock
A 12 V source has driven 4 Ω and 2 H in series for a long time. The current is 3 A. At $t=0$ the series resistance changes to 12 Ω with a complete current path maintained. The new steady current is 1 A, while the initial current remains 3 A. Subtract the new steady solution from the differential equation.
= \frac{d(I-1)}{dt}=-6(I-1),\qquad I(t)=1+2e^{-6t}
Here current is in amperes and time in seconds. Initially the resistor drops 36 V even though the source supplies 12 V. The inductor drop is $12-36=-24$ V. Its current is decreasing, so stored magnetic energy supplies the extra power temporarily.
@ Follow the energy after an inductor is switched
A 0.60 H ideal inductor carries 3.0 A. A switch removes the source while maintaining a closed path through 2.0 Ω and 4.0 Ω resistors in series. Find the current after switching and the energy dissipated in each resistor over the complete decay.
An ideal inductor with bounded voltage retains its initial current through the switching instant. Afterward both resistors carry the same decaying current. Integrate power separately for each.
**Apply the new loop equation.** In the original current direction $L\,dI/dt+(R_1+R_2)I=0$. Divide by $LI$ and integrate from $I_0$ at zero time to $I(t)$.
= \ln\frac{I(t)}{I_0}=-\frac{(R_1+R_2)t}{L}
The time constant is $0.60/6.0=0.10$ s, so $I(t)=(3.0\ \mathrm A)e^{-t/(0.10\ \mathrm s)}$. The current retains its direction as it decreases.
**Integrate each heating rate.** Squaring the current gives a decay factor $e^{-2t/\tau}$. With $j$ labeling a resistor,
= E_j=R_j I_0^2\int_0^\infty e^{-2t/\tau}dt=\frac12R_j I_0^2\tau
The 2.0 Ω resistor receives **0.90 J** and the 4.0 Ω resistor **1.80 J**. Their sum is 2.70 J, equal to the initial magnetic energy $LI_0^2/2$. The larger resistor dissipates twice as much at every instant because it carries the same current.
? A 6.0 V source drives 3.0 Ω and 0.60 H in series, initially with zero current. Find the current and inductor drop after 0.20 s. | The final current is 2.0 A and $\tau=L/R=0.20$ s. After one time constant $I=2(1-e^{-1})\approx1.26$ A. The resistor drops about 3.79 V and the remaining $6/e\approx2.21$ V is across the inductor.

# Magnetic energy and LC oscillations
An inductor can deliver energy after the source is gone. Its magnetic field stores that energy as current builds. Connect it to a charged capacitor and energy can alternate between magnetic and electric fields.
^ Why a squared sinusoid repeats twice as fast
An oscillation $q(t)=Q\cos(\omega t)$ changes sign after half a period. Squaring erases that sign. To see the frequency directly, use the double-angle identity $\cos(2u)=2\cos^2u-1$.
= \cos^2u=\frac{1+\cos(2u)}2,\qquad \sin^2u=\frac{1-\cos(2u)}2
The oscillating parts have opposite signs and double the original angular frequency. Their average over a cycle is zero, leaving a mean of one half for each square. This explains how energy in two stores can alternate twice per charge cycle while the total stays constant.
## Integrate the inductor power
For an ideal inductor with fixed $L$, the power received at the terminals is $P=IV_L=LI\,dI/dt$. Multiply by $dt$ and integrate from zero current.
= U_B=\int_0^I Li\,di=\tfrac12LI^2
For a long air-core solenoid substitute $L=\mu_0N^2A/\ell$ and $B=\mu_0NI/\ell$. The result is $U_B=B^2A\ell/(2\mu_0)$. Dividing by the field volume gives vacuum magnetic energy density $u_B=B^2/(2\mu_0)$. For a nonuniform field use $\int u_B\,dV$.
## Solve the ideal LC loop
Take $q$ as signed capacitor charge at a chosen terminal and define $I=dq/dt$ into that terminal. With consistent loop signs and no resistance,
= L\frac{dI}{dt}+\frac qC=0,\qquad \ddot q+\frac1{LC}q=0.
This has the same form as the ideal spring oscillator. For $q(0)=Q_0$ and $I(0)=0$,
= q=Q_0\cos(\omega t),\qquad I=-\omega Q_0\sin(\omega t)
= \omega=\frac1{\sqrt{LC}},\qquad T=2\pi\sqrt{LC}.
After one quarter-period the capacitor is empty and current magnitude is maximum. Half a period later than the start, the capacitor has reversed polarity and current is again zero. At one full period both charge and current return to their initial values.
## Verify energy conservation
Multiply the loop equation by current to see that the derivative of the following total vanishes.
= U_{\rm total}=\frac{q^2}{2C}+\frac12LI^2=\frac{Q_0^2}{2C}
Setting $q=0$ gives $I_{\max}=Q_0/\sqrt{LC}$. A series resistance adds the term $R\dot q$ to the charge equation and gives $dU_{\rm total}/dt=-RI^2$. Depending on resistance, the transient can oscillate with decaying amplitude or return without repeated reversals.
~ exchange
## Predict changes when a component is replaced
Start with the capacitor charged to voltage $V_0$ and zero current. Substitute $Q_0=CV_0$ into the maximum-current formula to get
= I_{\max}=V_0\sqrt{\frac CL}.
Suppose four times the capacitance is charged to the same voltage. The initial electric energy quadruples, so the maximum current doubles for the same inductor. The period also doubles. If the larger capacitor instead starts with the **same charge** as the original one, its initial energy $Q_0^2/(2C)$ falls to a quarter and the peak current halves. The period still doubles. The component values set the period while the initial energy sets the peak current.
@ An LC circuit starts with both forms of energy
In an ideal loop, $L=0.25$ H and $C=4.0$ μF. At $t=0$ the chosen capacitor plate carries $+12$ μC and the current into that plate is $+16$ mA. Find $q(t)$, its greatest charge magnitude and the conserved energy.
Choose $I=dq/dt$. Since both initial values are nonzero, retain both a cosine and a sine in the harmonic solution. Check the dimensions of the sine coefficient.
**Find the angular frequency.** The loop equation is $L\ddot q+q/C=0$, so $\omega=1/\sqrt{LC}=1000$ rad/s. Its general solution is $q=A\cos(\omega t)+B\sin(\omega t)$.
**Apply both initial conditions.** The cosine term alone contributes at zero time, so $A=12$ μC. Differentiate to get $I=-A\omega\sin(\omega t)+B\omega\cos(\omega t)$. Hence $B=I_0/\omega=16$ μC.
= q(t)={ [12\cos(1000t)+16\sin(1000t)]}\ \mathrm{\mu C}
Here $t$ is in seconds. Combining the two quadrature components gives $Q_{\max}=\sqrt{12^2+16^2}=20$ μC.
**Check the energy.** The initial electric energy $q_0^2/(2C)$ is 18 μJ and the initial magnetic energy $LI_0^2/2$ is 32 μJ. Together they give **50 μJ**. At maximum charge the derivative vanishes, so all 50 μJ should be electric. Indeed $(20\ \mathrm{\mu C})^2/(2C)=50$ μJ.
? An ideal LC circuit has $C=4.0$ μF, $L=0.25$ H and initial capacitor voltage 10 V. Find period and maximum current. | Here $\sqrt{LC}=0.0010$ s, so $T=2\pi(0.0010)\approx6.28$ ms. Initial charge is $Q_0=CV=40$ μC. Dividing by $\sqrt{LC}$ gives $I_{\max}=0.040$ A. At that instant all the initial $0.20$ mJ of energy is magnetic.

# Changing electric flux and electromagnetic waves
Ampère’s steady-current law encounters a puzzle near a charging capacitor. A circular path around a lead can bound a flat surface cutting the wire or a bulging surface passing between the plates. The conduction currents through those surfaces differ. A physical prediction for one loop cannot depend on the invented spanning surface.
^ Checking a wave speed by differentiation
A traveling profile has the form $E(x,t)=f(x-vt)$. Call the combination $u=x-vt$. Differentiating with respect to $x$ multiplies the derivative of $f$ by 1, while differentiating with respect to $t$ multiplies it by $-v$. Repeat each step twice.
= \frac{\partial^2 E}{\partial x^2}=f''(u),\qquad \frac{\partial^2 E}{\partial t^2}=v^2 f''(u)
If a field equation states $E_{xx}=C E_{tt}$, a curved profile satisfies it when $1=Cv^2$. The speed is $1/\sqrt C$ for positive $C$. The two signs of $v$ describe opposite directions of propagation.
## Find the missing contribution
For wide parallel vacuum plates, the field between them is $E=Q/(\epsilon_0 A)$. The changing electric flux through a surface spanning the active plate area is $\Phi_E=EA=Q/\epsilon_0$. Differentiate.
= \epsilon_0\frac{d\Phi_E}{dt}=\frac{dQ}{dt}=I
This quantity has current units. It is called displacement current. No conduction electrons need travel across the insulating gap. The general vacuum Ampère–Maxwell law includes both contributions with consistent surface orientation.
= \oint_C\vec B\cdot d\vec\ell=\mu_0 I_{\rm conduction}+\mu_0\epsilon_0\frac{d\Phi_E}{dt}
For the surface between plates, changing electric flux accounts for the magnetic circulation. For a surface cutting the ideal connecting wire the conduction term gives the same result in the quasistatic approximation.
## Examine the gap field
For round plates of radius $R$, assume a uniform changing field and negligible fringing. A circular loop of radius $r<R$ in the gap encloses fraction $r^2/R^2$ of the changing electric flux. Thus $B(2\pi r)=\mu_0 I r^2/R^2$. The magnetic field increases linearly with radius within the plate footprint, even though space between the plates carries no conduction current.
~ capacitorB
## Compare a loop inside the plate edge with one outside
For a larger loop with $r>R$ the enclosed rate of electric flux no longer grows with area. All of the ideal displacement current is already enclosed. In the symmetric model,
= B_\phi(r)=\frac{\mu_0 I}{2\pi}\begin{cases}r/R^2&r\le R\\1/r&r\ge R.\end{cases}
At $R/2$ and $2R$ the magnetic field has half the edge value. At the inner position the enclosed current is only a quarter of the total but the circumference is also smaller. At the outer position the current is unchanged and the circumference doubles. Reversing the charging current reverses the entire profile even if the electric field still points in its original direction while weakening.
## Connect induction to propagation
Faraday’s law relates a changing magnetic field to electric circulation. The displacement-current term relates a changing electric field to magnetic circulation. Together they allow field disturbances to propagate through vacuum. For a plane wave in empty space the fields are perpendicular to one another and to propagation. Their magnitudes satisfy $E=cB$ with $c=1/\sqrt{\mu_0\epsilon_0}$. The energy densities $\epsilon_0E^2/2$ and $B^2/(2\mu_0)$ are then equal.
@ Derive the wave speed from two field laws
A plane wave in vacuum has $\vec E=E_y(x,t)\hat{\jmath}$ and $\vec B=B_z(x,t)\hat k$. Use Faraday’s law and the displacement-current term to obtain a wave equation for $E_y$. For sinusoidal fields moving in $+x$, derive the amplitude ratio.
Apply each circulation law to a tiny rectangle with one side along $x$ and the other along the field whose circulation you want. Opposite sides sample slightly different field values. Divide by the area and let the rectangle shrink.
**Get the two local slopes.** For an $xy$ rectangle with normal $+z$, the two $y$ edges contribute $[E_y(x+dx)-E_y(x)]dy$ to circulation. Faraday’s law gives the negative time rate of magnetic flux through $dx\,dy$. For an $xz$ rectangle with normal $+y$, circulation of $B_z$ instead contributes $[B_z(x)-B_z(x+dx)]dz$. There is no conduction current.
= \frac{\partial E_y}{\partial x}=-\frac{\partial B_z}{\partial t}
= \frac{\partial B_z}{\partial x}=-\mu_0\epsilon_0\frac{\partial E_y}{\partial t}
**Eliminate the magnetic field.** Differentiate the first equation with respect to $x$. For smooth fields interchange the order of the two derivatives of $B_z$ and substitute the second equation.
= \frac{\partial^2 E_y}{\partial x^2}=\mu_0\epsilon_0\frac{\partial^2 E_y}{\partial t^2}
A shape $f(x-vt)$ has second derivatives $f''$ and $v^2 f''$ respectively. Thus $v=c=1/\sqrt{\mu_0\epsilon_0}$.
**Match the amplitudes.** Substitute $E_y=E_0\cos(kx-\omega t)$ and $B_z=B_0\cos(kx-\omega t)$ into the first slope equation. Matching sine coefficients gives $kE_0=\omega B_0$. Hence $E_0/B_0=\omega/k=c$, with $\vec E\times\vec B$ pointing along $+x$.
? A charging capacitor reaches a steady voltage and no leakage current flows. What happens to the magnetic field associated with charging in the gap? | A steady voltage gives a steady electric field in the gap. Its flux derivative becomes zero, so the displacement-current contribution disappears. The charging-related magnetic field vanishes even though the capacitor retains electric field energy.
`);
