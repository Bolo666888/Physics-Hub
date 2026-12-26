Feynman.add('1-14', 'lessons', [
 {
  "id": "1",
  "title": "Work",
  "page": 6,
  "groups": [
   {
    "body": "<p>For a small displacement <i>d</i><b><i>r</i></b>, the incremental work done by force <b><i>F</i></b> is</p><span class=\"fl-display\">dW=\\mathbf F\\cdot d\\mathbf r</span><p>If <i>θ</i> is the angle between force and displacement,</p><span class=\"fl-display\">dW=F\\,dr\\cos\\theta</span><p>Only the parallel component contributes. A perpendicular force has zero dot product with the instantaneous displacement and therefore does no work on the particle at that instant.</p><p>For a finite curved path <i>C</i>,</p><span class=\"fl-display\">W_C=\\int_C\\mathbf F\\cdot d\\mathbf r</span><p>In Cartesian components,</p><span class=\"fl-display\">W_C=\\int_C(F_x\\,dx+F_y\\,dy+F_z\\,dz)</span><p>This is a line integral: the values of the force and the direction of each path element are accumulated along the actual curve.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-07-17.webp\" alt=\"F · F F · F · Work accumulates the component of force along each displacement\"></button><figcaption>Curved path segments show force projected onto each tangent displacement.</figcaption></figure>",
    "heading": "From a small displacement to a line integral",
    "major": true
   },
   {
    "body": "<p>If the force is constant,</p><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r=F\\Delta r\\cos\\theta</span><p>The work is positive when the force has a component along displacement, negative when it has a component opposite displacement, and zero when it is perpendicular.</p>",
    "heading": "Constant force",
    "major": true
   },
   {
    "body": "<p>A worker pulls a cart <i>12.0 m</i> horizontally with a constant <i>80.0 N</i> force directed <i>25.0°</i> above horizontal. Work by the pull is</p><span class=\"fl-display\">W_{\\mathrm{pull}}=F\\Delta x\\cos25.0^\\circ\\approx(80.0)(12.0)(0.9063)\\approx870\\ \\mathrm J</span><p>The vertical pull component does no work because the cart has no vertical displacement. If kinetic friction is <i>20.0 N</i>, its work is</p><span class=\"fl-display\">W_f=-(20.0)(12.0)=-240\\ \\mathrm J</span><p>Gravity and the normal force do zero work on the cart. Net work is</p><span class=\"fl-display\">W_{\\mathrm{net}}\\approx870-240=630\\ \\mathrm J</span><p>The signs match the geometry: the pull adds kinetic energy and friction reduces that gain.</p>",
    "heading": "Worked example 1: constant force at an angle",
    "kind": "example"
   },
   {
    "body": "<p>If a curve is described by <b><i>r</i></b><i>(t)</i> for <i>t<sub>a</sub>≤ t≤ t<sub>b</sub></i>, then</p><span class=\"fl-display\">d\\mathbf r=\\frac{d\\mathbf r}{dt}\\,dt</span><p>so</p><span class=\"fl-display\">W=\\int_{t_a}^{t_b}\\mathbf F(\\mathbf r(t),t)\\cdot \\frac{d\\mathbf r}{dt}\\,dt</span><p>The parameter need not be physical time, but if it is time then the integrand is instantaneous power:</p><span class=\"fl-display\">P=\\frac{dW}{dt}=\\mathbf F\\cdot \\mathbf v</span>",
    "heading": "Parametrizing a path",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf F(x,y)=[(2x)\\hat{\\mathbf i}+(3y^2)\\hat{\\mathbf j}]\\ \\mathrm N</span><p>and let the path be</p><span class=\"fl-display\">\\mathbf r(t)=(t\\hat{\\mathbf i}+t^2\\hat{\\mathbf j})\\ \\mathrm m,\\quad 0\\le t\\le2</span><p>Along the path,</p><span class=\"fl-display\">\\mathbf F(t)=2t\\hat{\\mathbf i}+3t^4\\hat{\\mathbf j}</span><p>and</p><span class=\"fl-display\">\\frac{d\\mathbf r}{dt}=\\hat{\\mathbf i}+2t\\hat{\\mathbf j}</span><p>Therefore</p><span class=\"fl-display\">\\mathbf F\\cdot \\frac{d\\mathbf r}{dt}=2t+6t^5</span><p>The work is</p><span class=\"fl-display\">W=\\int_0^2(2t+6t^5)\\,dt=[t^2+t^6]_0^2=4+64=68\\ \\mathrm J</span><p>Units check because force dotted with displacement gives newton-metres, or joules. A later conservative-force check will show that this field has potential energy <i>U=-x<sup>2</sup>-y<sup>3</sup>+C</i>.</p>",
    "heading": "Worked example 2: work along a curved path",
    "kind": "example"
   },
   {
    "body": "<p>If</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\mathbf F_1+\\mathbf F_2+\\cdots</span><p>then linearity gives</p><span class=\"fl-display\">W_{\\mathrm{net}}=W_1+W_2+\\cdots</span><p>Likewise, splitting a path at intermediate point <i>B</i> gives</p><span class=\"fl-display\">W_{A\\to C}=W_{A\\to B}+W_{B\\to C}</span><p>These facts allow gravity, springs, friction, and constraints to be analyzed separately without forgetting that the work-energy theorem uses net work.</p>",
    "heading": "Work is additive over forces and path segments",
    "major": true
   },
   {
    "body": "<p>For a particle,</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\Delta K=\\frac12mv_B^2-\\frac12mv_A^2</span><p>The theorem is local enough to work with variable force and curved motion. It is not itself an energy-conservation statement about a closed system; it relates net force work on one particle to that particle's kinetic-energy change.</p>",
    "heading": "Work and kinetic energy",
    "major": true
   },
   {
    "body": "<p>A <i>2.00 kg</i> block moves along <i>x</i> under net force</p><span class=\"fl-display\">F_x(x)=(6.00-2.00x)\\ \\mathrm N</span><p>from <i>x=0</i> to <i>x=2.00 m</i>. It begins at <i>v<sub>0</sub>=1.00 m s<sup>−1</sup></i>. Net work is</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\int_0^2(6.00-2.00x)\\,dx=[6.00x-x^2]_0^2=8.00\\ \\mathrm J</span><p>Initial kinetic energy is</p><span class=\"fl-display\">K_0=\\frac12(2.00)(1.00)^2=1.00\\ \\mathrm J</span><p>Thus</p><span class=\"fl-display\">K_f=9.00\\ \\mathrm J</span><p>and</p><span class=\"fl-display\">v_f=\\sqrt{\\frac{2K_f}m}=\\sqrt{\\frac{18.0}{2.00}}=3.00\\ \\mathrm{m\\,s^{-1}}</span><p>The force remains positive from <i>x=0</i> to <i>x=2</i>, so a speed increase is physically reasonable.</p>",
    "heading": "Worked example 3: variable force and final speed",
    "kind": "example"
   },
   {
    "body": "<p>Holding a stationary load gives</p><span class=\"fl-display\">d\\mathbf r=\\mathbf 0,\\quad W_{\\text{on load}}=0</span><p>Yet a person tires because biological muscle maintains tension through microscopic cycles, chemical reactions, heat production, and internal motion. The mechanical work on the external load is zero, while internal energy is converted and exported as heat. A table can support the same load without metabolic cycling.</p><p>The lecture sharpens the contrast with a physiological example. Voluntary skeletal, or striated, muscle maintains a static load through continuing activation and repeated microscopic contraction cycles, so chemical energy is consumed even when the load does not move. Slowly acting smooth or specialized \"catch\" muscle can maintain some loads with much lower continuing energy use, closer to a passive support that has settled into a load-bearing configuration. Modern muscle physiology is more detailed than this comparison, but the lesson remains exact: zero mechanical work on the external load does not imply zero internal energy conversion by the organism.</p>",
    "heading": "Mechanical work versus physiological effort",
    "major": true
   },
   {
    "body": "<p>A person holds a <span class=\"fl-inline\">150\\,\\mathrm N</span> object motionless for <span class=\"fl-inline\">30\\,\\mathrm s</span>. Does multiplying <span class=\"fl-inline\">150</span> by <span class=\"fl-inline\">30</span> give the work on the object?</p><p><b>Solution.</b> The product <span class=\"fl-inline\">4500\\,\\mathrm{N\\,s}</span> is the upward impulse from the hand. Gravity supplies an equal downward impulse. For work we need displacement, and the points of application are stationary.</p><span class=\"fl-display\">W_{\\rm hand}=\\int\\mathbf F_{\\rm hand}\\cdot d\\mathbf r=0,\\qquad W_g=0.</span><p>The object's kinetic energy is unchanged. Mechanical power delivered to it is also zero throughout, since <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf v=0</span>. The person may use chemical energy to maintain the grip. That expenditure lies outside the energy account for the object alone.</p>",
    "heading": "Worked example 4: identify the energy account",
    "kind": "example"
   },
   {
    "body": "<p>A magnetic force is perpendicular to a charged particle's instantaneous velocity. What is its instantaneous power?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>Power is the rate at which force transfers energy through motion. Only the component along the instantaneous velocity contributes.</p><span class=\"fl-display\">P=\\mathbf F\\cdot\\mathbf v=Fv\\cos90^\\circ=0.</span><p>The magnetic field can turn the velocity. With no other forces, the particle keeps the same speed and kinetic energy.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Constrained motion",
  "page": 11,
  "groups": [
   {
    "body": "<p>A track, smooth surface, or taut string restricts the allowed motion. For an ideal fixed frictionless constraint, the contact force or tension is perpendicular to the instantaneous allowed displacement. Therefore</p><span class=\"fl-display\">dW_{\\mathrm{constraint}}=\\mathbf F_{\\mathrm{constraint}}\\cdot d\\mathbf r=0</span><p>The constraint can be large and can radically bend the path while doing no work. Work depends on the force component along displacement, not on force magnitude alone.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-12-15.webp\" alt=\"normal · allowed motion · An ideal normal constraint can redirect motion without doing work\"></button><figcaption>A fixed smooth track gives tangent displacement and normal constraint force.</figcaption></figure>",
    "heading": "Fixed, frictionless constraints",
    "major": true
   },
   {
    "body": "<p>For a frictionless bead on a fixed track,</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf g+\\mathbf N</span><p>The work-energy theorem gives</p><span class=\"fl-display\">\\Delta K=W_g+W_N=W_g</span><p>because <i>W<sub>N</sub>=0</i>. Energy methods can therefore find speed without first solving the normal force. The normal force remains essential to the acceleration perpendicular to the path and to whether contact is maintained.</p>",
    "heading": "Gravity plus a normal force",
    "major": true
   },
   {
    "body": "<p>A <i>0.500 kg</i> bead starts from rest at height <i>h=3.00 m</i> and slides along a fixed frictionless track to height <i>h=0.500 m</i>. Gravity does work</p><span class=\"fl-display\">W_g=mg(h_i-h_f)=(0.500)(9.80)(2.50)=12.25\\ \\mathrm J</span><p>The normal force does zero work. Thus</p><span class=\"fl-display\">\\frac12mv_f^2=12.25\\ \\mathrm J</span><span class=\"fl-display\">v_f=\\sqrt{\\frac{2(12.25)}{0.500}}=7.00\\ \\mathrm{m\\,s^{-1}}</span><p>Mass cancels if the equation is written as <span class=\"fl-inline\">v_f=\\sqrt{2g(h_i-h_f)}</span>. The path shape does not enter the speed result, though it affects the normal force and travel time.</p>",
    "heading": "Worked example 5: speed on a smooth track",
    "kind": "example"
   },
   {
    "body": "<p>An ideal pendulum bob moves on a circle centered at the pivot. Its infinitesimal displacement is tangent to the circle, while tension points radially. Hence tension does no work. Gravity exchanges kinetic and potential energy.</p><p>If the string catches a fixed peg, the center and radius change, but the new tension remains perpendicular to the new circular motion. At the instant of an ideal catch, care is needed about impulses and string geometry, yet during each smooth arc the tension work remains zero.</p>",
    "heading": "Tension in a pendulum",
    "major": true
   },
   {
    "body": "<p>A pendulum bob is released from rest <i>0.800 m</i> above its lowest point. Neglect air drag and pivot friction. Conservation of mechanical energy gives</p><span class=\"fl-display\">mgh=\\frac12mv^2</span><p>Therefore</p><span class=\"fl-display\">v=\\sqrt{2gh}=\\sqrt{2(9.80)(0.800)}\\approx3.96\\ \\mathrm{m\\,s^{-1}}</span><p>Tension does not appear in the energy equation because it is perpendicular to displacement, but it is not absent physically: at the bottom it helps supply inward acceleration <i>v<sup>2</sup>/L</i>.</p>",
    "heading": "Worked example 6: pendulum speed from height",
    "kind": "example"
   },
   {
    "body": "<p>\"Constraint forces do no work\" requires both fixed geometry and frictionless idealization. A moving wall, accelerating platform, reel shortening a string, or rough surface can transfer energy. Even if a normal force is perpendicular to motion relative to the surface, the particle's displacement in the laboratory may have a component along the moving normal force.</p>",
    "heading": "When a constraint can do work",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">0.20\\,\\mathrm{kg}</span> ball travels right at <span class=\"fl-inline\">3.0\\,\\mathrm{m/s}</span>. A massive wall moves left at <span class=\"fl-inline\">1.0\\,\\mathrm{m/s}</span>. How much energy does the ball gain in a head-on elastic rebound?</p><p><b>Solution.</b> In the wall frame the incident velocity is <span class=\"fl-inline\">3-(-1)=4\\,\\mathrm{m/s}</span>. Reverse it and transform back. The ball leaves with laboratory velocity <span class=\"fl-inline\">-4+(-1)=-5\\,\\mathrm{m/s}</span>. Thus</p><span class=\"fl-display\">\\Delta K=\\tfrac12(0.20)(5^2-3^2)\\,\\mathrm J=1.6\\,\\mathrm J.</span><p>Check the energy transfer using the wall velocity. The impulse on the ball is <span class=\"fl-inline\">0.20(-5-3)=-1.6\\,\\mathrm{N\\,s}</span>. Multiplying by the constant wall velocity gives <span class=\"fl-inline\">+1.6\\,\\mathrm J</span> of work through the moving contact. The drive maintaining the wall's motion supplies this energy. A fixed elastic wall reverses the ball without increasing its speed.</p>",
    "heading": "Worked example 7: moving constraint transfers energy",
    "kind": "example"
   },
   {
    "body": "<p>Even in constrained motion,</p><span class=\"fl-display\">W_{\\mathrm{net}}=W_g+W_{\\mathrm{spring}}+W_{\\mathrm{constraint}}+\\cdots</span><p>Energy methods may omit a zero-work constraint term only after its geometry is justified. A normal force does not automatically do zero work in every context, and static friction can do work on a chosen subsystem when its contact point moves.</p>",
    "heading": "Splitting work by forces",
    "major": true
   },
   {
    "body": "<p>Can a force do zero work and still change a particle's momentum?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>Yes. In uniform circular motion a radial tension is perpendicular to the velocity, so its instantaneous power <span class=\"fl-inline\">\\mathbf F\\cdot\\mathbf v</span> vanishes. After half a turn the momentum points the other way,</p><span class=\"fl-display\">\\Delta\\mathbf p=(-\\mathbf p_i)-\\mathbf p_i=-2\\mathbf p_i.</span><p>The impulse has magnitude <span class=\"fl-inline\">2mv</span> even though the initial and final kinetic energies are equal. Work tracks the change in kinetic energy. Impulse tracks a vector change.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Conservative forces",
  "page": 14,
  "groups": [
   {
    "body": "<p>A force is conservative on a region if its work between any two points is independent of the path:</p><span class=\"fl-display\">\\int_{C_1,A\\to B}\\mathbf F\\cdot d\\mathbf r=\\int_{C_2,A\\to B}\\mathbf F\\cdot d\\mathbf r</span><p>An equivalent condition on a suitable region is zero work around every closed loop:</p><span class=\"fl-display\">\\oint_C\\mathbf F\\cdot d\\mathbf r=0</span><p>To see the connection, travel from <i>A</i> to <i>B</i> on one path and return from <i>B</i> to <i>A</i> along the reverse of another. The closed-loop work is the difference between the two forward-path works.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-15-14.webp\" alt=\"different paths · For a conservative force, endpoint work is path independent\"></button><figcaption>Two paths share endpoints; their difference forms a closed loop.</figcaption></figure>",
    "heading": "Path independence",
    "major": true
   },
   {
    "body": "<p>Choose an arbitrary reference point <i>P</i>. Define</p><span class=\"fl-display\">U(\\mathbf r)=-\\int_P^{\\mathbf r}\\mathbf F\\cdot d\\mathbf r</span><p>For a conservative force, the value is independent of the chosen path from <i>P</i> to <b><i>r</i></b>. Between points <i>A</i> and <i>B</i>,</p><span class=\"fl-display\">W_{A\\to B}^{\\mathrm{cons}}=U(A)-U(B)=-[U(B)-U(A)]</span><p>Therefore</p><span class=\"fl-display\">W_{\\mathrm{cons}}=-\\Delta U</span><p>The sign is physically sensible: when the force accelerates a particle and does positive work, potential energy falls.</p>",
    "heading": "Define potential energy and fix the sign",
    "major": true
   },
   {
    "body": "<p>Changing the reference point adds a constant:</p><span class=\"fl-display\">U'(\\mathbf r)=U(\\mathbf r)+C</span><p>Then</p><span class=\"fl-display\">\\Delta U'=\\Delta U</span><p>so work, force, and motion are unchanged. The zero of potential energy is a gauge choice. It should be stated for clarity, but it is not observable in ordinary mechanics by itself.</p>",
    "heading": "Potential-energy gauge",
    "major": true
   },
   {
    "body": "<p>Combine</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\Delta K</span><p>with</p><span class=\"fl-display\">W_{\\mathrm{cons}}=-\\Delta U</span><p>If only conservative forces do work,</p><span class=\"fl-display\">\\Delta K=-\\Delta U</span><span class=\"fl-display\">K+U=\\text{constant}</span><p>If other forces do work,</p><span class=\"fl-display\">\\Delta(K+U)=W_{\\mathrm{other}}</span><p>for a particle model, provided the \"other\" work and chosen potential energies are defined consistently.</p>",
    "heading": "Mechanical-energy conservation",
    "major": true
   },
   {
    "body": "<p>Move a mass <i>m</i> from <i>(0,0)</i> to <i>(L,H)</i> in a uniform gravitational field <b><i>F</i></b><i>=-mg</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>.</p><p>On a straight path <b><i>r</i></b><i>(t)=Lt</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>+Ht</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>, <i>0≤ t≤1</i>,</p><span class=\"fl-display\">d\\mathbf r=(L\\hat{\\mathbf i}+H\\hat{\\mathbf j})\\,dt</span><span class=\"fl-display\">W=\\int_0^1(-mg\\hat{\\mathbf j})\\cdot (L\\hat{\\mathbf i}+H\\hat{\\mathbf j})\\,dt=-mgH</span><p>On a horizontal-then-vertical path, the horizontal segment contributes zero and the upward segment contributes <i>-mgH</i>. Both agree. Therefore</p><span class=\"fl-display\">\\Delta U=mgH,\\quad W_g=-\\Delta U</span>",
    "heading": "Worked example 8: path independence in uniform gravity",
    "kind": "example"
   },
   {
    "body": "<p>Near Earth in uniform gravity,</p><span class=\"fl-display\">U_g(z)=mgz+C</span><p>For a linear spring with displacement <i>x</i> from equilibrium,</p><span class=\"fl-display\">U_s(x)=\\frac12kx^2+C</span><p>For two point masses,</p><span class=\"fl-display\">U_G(r)=-\\frac{GMm}r</span><p>when zero is chosen at infinity. For point charges,</p><span class=\"fl-display\">U_E(r)=\\frac1{4\\pi\\epsilon_0}\\frac{q_1q_2}r</span><p>The gravitational potential is always negative with the infinity-zero convention for positive masses. The electric sign depends on the product of charges.</p>",
    "heading": "Standard potential energies",
    "major": true
   },
   {
    "body": "<p>A <i>0.400 kg</i> block is released from rest after compressing a frictionless horizontal spring with <i>k=200 N m<sup>−1</sup></i> by <i>x=0.150 m</i>. Initially,</p><span class=\"fl-display\">U_s=\\frac12(200)(0.150)^2=2.25\\ \\mathrm J</span><p>At equilibrium <i>U<sub>s</sub>=0</i>, so</p><span class=\"fl-display\">\\frac12mv^2=2.25\\ \\mathrm J</span><p>Thus</p><span class=\"fl-display\">v=\\sqrt{\\frac{4.50}{0.400}}\\approx3.35\\ \\mathrm{m\\,s^{-1}}</span><p>The spring force does positive work while <i>U<sub>s</sub></i> decreases. Adding a constant to both initial and final <i>U<sub>s</sub></i> would cancel.</p>",
    "heading": "Worked example 9: spring launch",
    "kind": "example"
   },
   {
    "body": "<p>For a mass launched radially from a spherical body of mass <i>M</i> and radius <i>R</i>, the minimum escape condition has final speed approaching zero as <i>r→∞</i>. With <i>U(∞)=0</i>,</p><span class=\"fl-display\">\\frac12mv_{\\mathrm{esc}}^2-\\frac{GMm}R=0</span><p>Therefore</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}R}</span><p>Since <i>g=GM/R<sup>2</sup></i> at the surface,</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{2gR}</span><p>The mass of the escaping object cancels. Compared with near-surface circular speed <i>v<sub>orb</sub>=√(GM/R)</i>,</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt2\\,v_{\\mathrm{orb}}</span>",
    "heading": "Escape energy",
    "major": true
   },
   {
    "body": "<p>Using <i>g=9.81 m s<sup>−2</sup></i> and <i>R=6.37×10<sup>6</sup> m</i>,</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{2(9.81)(6.37\\times10^6)}\\approx1.12\\times10^4\\ \\mathrm{m\\,s^{-1}}=11.2\\ \\mathrm{km\\,s^{-1}}</span><p>This ideal result neglects atmosphere, Earth rotation, propulsion during ascent, and variation from the spherical model. It is a minimum energy-equivalent launch speed, not a recommended rocket trajectory.</p>",
    "heading": "Worked example 10: Earth escape estimate",
    "kind": "example"
   },
   {
    "body": "<p>A one-dimensional force follows from potential slope:</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}</span><p>At equilibrium,</p><span class=\"fl-display\">\\frac{dU}{dx}=0</span><p>A local minimum is stable because small displacements produce forces back toward equilibrium; a local maximum is unstable.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-20-14.webp\" alt=\"position x · potential U · stable barrier stable · Potential shape reveals equilibria, barriers, and accessible regions\"></button><figcaption>Potential curve marks equilibria, turning points, barriers, and force direction.</figcaption></figure><p>A useful model of molecular interaction is the Lennard-Jones form</p><span class=\"fl-display\">U(r)=4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12}-\\left(\\frac{\\sigma}{r}\\right)^6\\right]</span><p>The steep positive term models short-range repulsion, while the negative term models longer-range attraction. The minimum occurs at</p><span class=\"fl-display\">r_0=2^{1/6}\\sigma</span><p>where</p><span class=\"fl-display\">U(r_0)=-\\varepsilon</span><p>At large separation, the attractive term dominates, so <i>U(r)~-4εσ<sup>6</sup>/r<sup>6</sup></i>. Differentiation gives an inward force <i>F<sub>r</sub>~-24εσ<sup>6</sup>/r<sup>7</sup></i>, reproducing the lecture's inverse-seventh-power far-force and inverse-sixth-power potential relationship within this model.</p><p>The well depth <i>ε</i> is the energy needed to separate a resting pair from the minimum to infinity in this ideal model.</p>",
    "heading": "Potential landscapes and molecular wells",
    "major": true
   },
   {
    "body": "<p>A pair of particles has a smooth potential well centered at <span class=\"fl-inline\">r_0</span>. Is the force attractive wherever the potential is negative?</p><p><b>Solution.</b> Near an ordinary quadratic minimum write <span class=\"fl-inline\">U(r)=U_0+\\tfrac12 k(r-r_0)^2</span> with <span class=\"fl-inline\">k&gt;0</span>. Take the positive direction to be increasing separation.</p><span class=\"fl-display\">F_r=-\\frac{dU}{dr}=-k(r-r_0).</span><p>For <span class=\"fl-inline\">r&gt;r_0</span> the slope is positive, so the force pulls inward. For <span class=\"fl-inline\">r&lt;r_0</span> the slope is negative and the force pushes outward. At <span class=\"fl-inline\">r_0</span> the force vanishes.</p><p>For instance, with <span class=\"fl-inline\">k=20\\,\\mathrm{N/m}</span>, moving <span class=\"fl-inline\">1\\,\\mathrm{cm}</span> to either side gives forces of magnitude <span class=\"fl-inline\">0.20\\,\\mathrm N</span> in opposite directions. Changing <span class=\"fl-inline\">U_0</span> can put both potential values below zero without changing either force.</p>",
    "heading": "Worked example 11: force direction from a potential well",
    "kind": "example"
   },
   {
    "body": "<p>If conservative forces add,</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{tot}}=\\sum_i\\mathbf F_i</span><p>then associated potentials add:</p><span class=\"fl-display\">U_{\\mathrm{tot}}=\\sum_i U_i+C</span><p>For Newtonian point masses,</p><span class=\"fl-display\">U_{\\mathrm{grav}}=-\\sum_{i&lt;j}\\frac{Gm_im_j}{r_{ij}}</span><p>The condition <i>i&lt;j</i> counts each pair once. Molecular energy is not always exactly a sum of independent pair potentials; many-body terms can matter. The broader statement is that a configuration may possess a scalar potential energy even when a simple pairwise decomposition is only approximate.</p>",
    "heading": "Superposition and many-particle energy",
    "major": true
   },
   {
    "body": "<p>A vertical mass-spring system has upward coordinate <i>z</i>, spring extension <i>z</i> measured from its unstretched position, and</p><span class=\"fl-display\">U(z)=\\frac12kz^2+mgz</span><p>The equilibrium satisfies</p><span class=\"fl-display\">\\frac{dU}{dz}=kz+mg=0</span><p>so</p><span class=\"fl-display\">z_{\\mathrm{eq}}=-\\frac{mg}k</span><p>The second derivative is</p><span class=\"fl-display\">\\frac{d^2U}{dz^2}=k&gt;0</span><p>so the equilibrium is stable. The negative coordinate means the mass hangs below the unstretched reference. Differentiating gives</p><span class=\"fl-display\">F_z=-\\frac{dU}{dz}=-kz-mg</span><p>matching the spring-plus-gravity force.</p>",
    "heading": "Worked example 12: combined gravity and spring energy",
    "kind": "example"
   },
   {
    "body": "<p>A conservative force does <span class=\"fl-inline\">+8\\,\\mathrm J</span> of work as a particle moves from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span>. What is <span class=\"fl-inline\">U_B-U_A</span>?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>The work done by the conservative force equals the decrease in its potential energy. With the final-minus-initial convention,</p><span class=\"fl-display\">U_B-U_A=-W_{A\\to B}=-8\\,\\mathrm J.</span><p>For a trip back to <span class=\"fl-inline\">A</span>, that same force would do <span class=\"fl-inline\">-8\\,\\mathrm J</span>. The two legs give zero total work.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Nonconservative forces",
  "page": 23,
  "groups": [
   {
    "body": "<p>A force is nonconservative when its work cannot be represented by a single-valued potential-energy difference for the situations under study. Equivalently, its work can depend on the path, and its work around at least one closed path is not zero. Kinetic friction is the standard macroscopic example. If a block slides a distance <i>L</i> while the friction magnitude <i>f<sub>k</sub></i> is constant and opposite the displacement, then</p><span class=\"fl-display\">W_f=-f_k L</span><p>Two routes connecting the same endpoints can have different lengths and therefore different friction work. A round trip of total length <i>L<sub>loop</sub></i> gives</p><span class=\"fl-display\">\\oint\\mathbf f_k\\cdot d\\mathbf r=-f_k L_{\\mathrm{loop}}</span><p>not zero. No single function of endpoint position alone can reproduce that result.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-23-15.webp\" alt=\"Friction around a closed loop converts mechanical energy to thermal energy\"></button><figcaption>Rough paths differ in length; lost mechanical energy becomes internal energy.</figcaption></figure><p>The label does not mean that total energy fails to be conserved. It means that the reduced mechanical description <i>K+U</i>, using only the selected macroscopic coordinates, is not closed.</p>",
    "heading": "What \"nonconservative\" means",
    "major": true
   },
   {
    "body": "<p>It is useful to keep three related statements separate.</p><p>For a particle, the work-kinetic-energy theorem is always</p><span class=\"fl-display\">\\Delta K=W_{\\mathrm{net}}</span><p>If the net work is split into conservative and other work,</p><span class=\"fl-display\">\\Delta K=W_{\\mathrm{cons}}+W_{\\mathrm{nc}}</span><p>and <i>W<sub>cons</sub>=-Δ U</i>, then</p><span class=\"fl-display\">\\Delta(K+U)=W_{\\mathrm{nc}}</span><p>Here <i>W<sub>nc</sub></i> means work on the selected particle or mechanical subsystem by forces not represented in <i>U</i>. This form is convenient but can hide where energy goes.</p><p>For a broader system that includes the rubbing surfaces and their microscopic motion, one may write</p><span class=\"fl-display\">\\Delta K_{\\mathrm{macro}}+\\Delta U+\\Delta E_{\\mathrm{int}}=W_{\\mathrm{ext}}+Q_{\\mathrm{other}}</span><p><i>Δ E<sub>int</sub></i> can include random molecular kinetic energy, deformation, sound eventually thermalized, chemical change, or other unresolved degrees of freedom. <i>Q<sub>other</sub></i> denotes any heat transfer not already included as mechanical boundary work. A convention that folds heat into a single general energy-transfer term is equally valid, provided every term is defined consistently.</p><p>For an isolated expanded system,</p><span class=\"fl-display\">\\Delta K_{\\mathrm{macro}}+\\Delta U+\\Delta E_{\\mathrm{int}}=0</span><p>Thus a negative change in visible mechanical energy has a matching positive change elsewhere. \"Mechanical energy is not conserved\" and \"total energy is conserved\" can both be true because they refer to different accounts.</p>",
    "heading": "Three compatible energy statements",
    "major": true
   },
   {
    "body": "<p>Suppose a block slides on a table. If the system is the block alone, kinetic friction is an external force and does negative work on the block. If the system is block plus table, friction is internal. The macroscopic kinetic energy still falls, while the combined internal energy rises. If the table is thermally connected to the room, energy may later cross the enlarged boundary as heat.</p><p>The choice of system does not change observations. It changes which processes are called transfer across the boundary and which are called conversion inside the system.</p>",
    "heading": "Friction and the system boundary",
    "major": true
   },
   {
    "body": "<p>A <i>3.00 kg</i> block initially moves at <i>8.00 m s<sup>−1</sup></i> on a horizontal surface. A constant <i>6.00 N</i> kinetic-friction force brings it to rest.</p><p>Initial kinetic energy is</p><span class=\"fl-display\">K_i=\\frac12(3.00)(8.00)^2=96.0\\ \\mathrm J</span><p>For the block alone,</p><span class=\"fl-display\">\\Delta K=W_f=-f_kd</span><p>Because <i>K<sub>f</sub>=0</i>,</p><span class=\"fl-display\">-96.0=-(6.00)d,\\quad d=16.0\\ \\mathrm m</span><p>The friction work on the block is <i>-96.0 J</i>. For the block-plus-surface system, neglecting sound and heat loss to the room during the stop,</p><span class=\"fl-display\">\\Delta E_{\\mathrm{int}}=+96.0\\ \\mathrm J</span><p>The equal magnitudes are a conservation check. A stopping distance of <i>16.0 m</i> is also consistent with constant deceleration <i>a=-2.00 m s<sup>−2</sup></i>.</p>",
    "heading": "Worked example 13: stopping by friction",
    "kind": "example"
   },
   {
    "body": "<p>A <i>2.00 kg</i> block starts from rest and slides <i>5.00 m</i> down an incline whose vertical drop is <i>2.00 m</i>. Kinetic friction has magnitude <i>4.00 N</i>. Take <i>g=9.80 m s<sup>−2</sup></i>.</p><p>Gravity does work</p><span class=\"fl-display\">W_g=mgh=(2.00)(9.80)(2.00)=39.2\\ \\mathrm J</span><p>Friction does work</p><span class=\"fl-display\">W_f=-f_kL=-(4.00)(5.00)=-20.0\\ \\mathrm J</span><p>The normal force does no work because the incline is fixed and the normal is perpendicular to the tangential displacement. The separate tangential friction force does negative work. Net work is</p><span class=\"fl-display\">W_{\\mathrm{net}}=39.2-20.0=19.2\\ \\mathrm J</span><p>Thus</p><span class=\"fl-display\">\\frac12mv_f^2=19.2\\ \\mathrm J</span><span class=\"fl-display\">v_f=\\sqrt{\\frac{2(19.2)}{2.00}}\\approx4.38\\ \\mathrm{m\\,s^{-1}}</span><p>In a potential-energy account,</p><span class=\"fl-display\">\\Delta(K+U_g)=W_f=-20.0\\ \\mathrm J</span><p>In an enlarged block-plus-incline system, the missing <i>20.0 J</i> of mechanical energy is primarily an internal-energy increase. The frictionless comparison would give <i>v=√(2gh)=6.26 m s<sup>−1</sup></i>, so the lower result is sensible.</p>",
    "heading": "Worked example 14: rough incline",
    "kind": "example"
   },
   {
    "body": "<p>Fluid drag, rolling resistance, inelastic deformation, and electrical resistance are also often treated as nonconservative at the macroscopic level. Their forces may depend on velocity, history, contact state, or microscopic variables not included in a simple coordinate <i>q</i>. For linear drag,</p><span class=\"fl-display\">\\mathbf F_d=-b\\mathbf v</span><p>the instantaneous power is</p><span class=\"fl-display\">P_d=\\mathbf F_d\\cdot \\mathbf v=-bv^2\\le0</span><p>Mechanical energy continuously enters the fluid's internal motion. Because the force depends on velocity, a position-only potential <i>U(</i><b><i>r</i></b><i>)</i> cannot reproduce it.</p><p>At a deeper microscopic description, atoms interact through forces that can often be modeled conservatively over relevant intervals. Yet tracking every molecular coordinate is impractical. The macroscopic nonconservative description is a deliberate coarse-graining: it trades microscopic detail for a useful energy-transfer law.</p>",
    "heading": "Drag, deformation, and coarse-graining",
    "major": true
   },
   {
    "body": "<p>A small object moves through a fluid with speed</p><span class=\"fl-display\">v(t)=v_0 e^{-t/\\tau}</span><p>and experiences <b><i>F</i></b><i><sub>d</sub>=-b</i><b><i>v</i></b>. The energy delivered from the object's macroscopic motion to the fluid from <i>t=0</i> to <i>t=T</i> is the negative of the drag work:</p><span class=\"fl-display\">E_{\\text{to fluid}}=-\\int_0^T P_d\\,dt=\\int_0^T bv_0^2 e^{-2t/\\tau}\\,dt</span><p>Therefore</p><span class=\"fl-display\">E_{\\text{to fluid}}=\\frac{bv_0^2\\tau}2(1-e^{-2T/\\tau})</span><p>If the exponential law follows from <i>m dv/dt=-bv</i>, then <i>τ=m/b</i>. Taking <i>T</i> very large gives</p><span class=\"fl-display\">E_{\\text{to fluid}}=\\frac12mv_0^2</span><p>exactly the object's initial kinetic energy. The dimensional check is <i>b v<sub>0</sub><sup>2</sup>τ</i>, which has units of energy.</p>",
    "heading": "Worked example 15: energy dissipated by linear drag",
    "kind": "example"
   },
   {
    "body": "<p>A block returns to its starting point after sliding around a rough closed track. Must its potential energy return to its original value?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>Must its kinetic energy?</p><p><b>Answer:</b> A position-based potential energy returns to its original value. The kinetic energy need not: friction can reduce it, with the difference entering internal energy. The closed-loop work of friction is generally negative.</p>"
   },
   {
    "heading": "Self-check · Compare half the speed with half the energy",
    "kind": "check",
    "body": "<p>In the linear-drag example, let drag be the only horizontal force so <span class=\"fl-inline\">v(t)=v_0 e^{-t/\\tau}</span> with <span class=\"fl-inline\">\\tau=m/b</span>. At what time has the fluid received half the initial kinetic energy? What fraction has it received by the time the speed halves?</p>",
    "answer": "<p>Divide the kinetic energy at time <span class=\"fl-inline\">t</span> by its initial value. The mass cancels, leaving the square of the speed ratio.</p><span class=\"fl-display\">\\frac{K(t)}{K(0)}=e^{-2t/\\tau},\\qquad t_{\\rm half\\ energy}=\\frac{\\tau}{2}\\ln2</span><p>At <span class=\"fl-inline\">t=\\tau\\ln2</span> the speed is half its initial value. The object retains only a quarter of its initial kinetic energy, so the fluid has received three quarters. The energy transfer rate depends on <span class=\"fl-inline\">v^2</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Potentials and fields",
  "page": 28,
  "groups": [
   {
    "body": "<p>Potential energy belongs to an interaction between a source and a test object. It is often useful to divide out a property of the test object.</p><p>For gravity, write</p><span class=\"fl-display\">\\mathbf F=m\\mathbf g</span><p>and</p><span class=\"fl-display\">U=m\\Phi</span><p>where <b><i>g</i></b> is gravitational field and <i>Φ</i> is gravitational potential, measured in joules per kilogram. Some texts use <i>Ψ</i> for the same quantity. For point source masses,</p><span class=\"fl-display\">\\Phi(\\mathbf r)=-\\sum_i\\frac{GM_i}{r_i}</span><p>where <i>r<sub>i</sub></i> is distance from the field point to source <i>i</i>.</p><p>For electrostatics,</p><span class=\"fl-display\">\\mathbf F=q\\mathbf E,\\quad U=q\\phi</span><p>where <i>φ</i> is electric potential in volts. A potential difference is voltage:</p><span class=\"fl-display\">\\phi_B-\\phi_A=-\\int_A^B\\mathbf E\\cdot d\\mathbf r</span><p>when the electric field is electrostatic.</p><p>Both potentials are scalars. Their contributions add algebraically, which is usually simpler than adding vector fields component by component.</p>",
    "heading": "From potential energy to potential",
    "major": true
   },
   {
    "body": "<p>In one dimension,</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}</span><p>In three dimensions,</p><span class=\"fl-display\">\\mathbf F=-\\nabla U</span><p>with</p><span class=\"fl-display\">\\nabla U=\\frac{\\partial U}{\\partial x}\\hat{\\mathbf i}+\\frac{\\partial U}{\\partial y}\\hat{\\mathbf j}+\\frac{\\partial U}{\\partial z}\\hat{\\mathbf k}</span><p>The field versions are</p><span class=\"fl-display\">\\mathbf g=-\\nabla\\Phi,\\quad \\mathbf E=-\\nabla\\phi</span><p>The gradient points in the direction of steepest increase of a scalar. The minus sign says a conservative force points downhill in potential energy. Dimensions confirm the relationship:</p><span class=\"fl-display\">\\frac{\\mathrm J}{\\mathrm m}=\\mathrm N,\\quad \\frac{\\mathrm{J\\,kg^{-1}}}{\\mathrm m}=\\mathrm{m\\,s^{-2}},\\quad \\frac{\\mathrm V}{\\mathrm m}=\\mathrm{N\\,C^{-1}}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-14T-30-15.webp\" alt=\"position x · potential U · Force points downhill in potential: F = -dU/dx\"></button><figcaption>Potential contours show gradient uphill and force downhill, normal to equipotentials.</figcaption></figure><p>An equipotential curve or surface has constant <i>U</i>, <i>Φ</i>, or <i>φ</i>. A displacement tangent to an equipotential gives zero potential change. Consequently the conservative field is perpendicular to equipotentials wherever the gradient is nonzero.</p>",
    "heading": "Force and field from a gradient",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">U(x,y)=3x^2+2xy-4y^2</span><p>with coefficients carrying the units needed to make <i>U</i> joules when <i>x</i> and <i>y</i> are metres. Then</p><span class=\"fl-display\">\\frac{\\partial U}{\\partial x}=6x+2y,\\quad \\frac{\\partial U}{\\partial y}=2x-8y</span><p>Therefore</p><span class=\"fl-display\">\\mathbf F=-(6x+2y)\\hat{\\mathbf i}-(2x-8y)\\hat{\\mathbf j}</span><p>At <i>(x,y)=(1.00,2.00) m</i>,</p><span class=\"fl-display\">\\mathbf F=(-10.0\\hat{\\mathbf i}+14.0\\hat{\\mathbf j})\\ \\mathrm N</span><p>A small step <i>d</i><b><i>r</i></b> parallel to this force produces</p><span class=\"fl-display\">dU=-\\mathbf F\\cdot d\\mathbf r&lt;0</span><p>so the force indeed points toward decreasing <i>U</i>. The units of each derivative are joules per metre, or newtons.</p>",
    "heading": "Worked example 16: recover a two-dimensional force",
    "kind": "example"
   },
   {
    "body": "<p>A scalar potential can be nonzero where its vector field vanishes. That is not a contradiction: field depends on spatial variation, not on the chosen value of the potential.</p>",
    "heading": "Scalar superposition and cancellation",
    "major": true
   },
   {
    "body": "<p>Place masses <i>M<sub>1</sub>=4.00×10<sup>10</sup> kg</i> at <i>x=0</i> and <i>M<sub>2</sub>=9.00×10<sup>10</sup> kg</i> at <i>x=10.0 m</i>. Consider <i>x=4.00 m</i>, between them.</p><p>The gravitational accelerations point oppositely:</p><span class=\"fl-display\">g_1=\\frac{GM_1}{(4.00)^2}\\approx0.1669\\ \\mathrm{m\\,s^{-2}}</span><p>toward the left, and</p><span class=\"fl-display\">g_2=\\frac{GM_2}{(6.00)^2}\\approx0.1669\\ \\mathrm{m\\,s^{-2}}</span><p>toward the right. They cancel, so <b><i>g</i></b><i>=</i><b><i>0</i></b>.</p><p>The scalar potential is instead</p><span class=\"fl-display\">\\Phi=-G\\left(\\frac{M_1}{4.00}+\\frac{M_2}{6.00}\\right)</span><span class=\"fl-display\">\\Phi=-(6.6743\\times10^{-11})(1.00\\times10^{10}+1.50\\times10^{10})</span><span class=\"fl-display\">\\Phi\\approx-1.67\\ \\mathrm{J\\,kg^{-1}}</span><p>The potential is nonzero because the two negative scalar contributions add. Only the first derivative cancels at this point. A small displacement changes that derivative, so the equilibrium need not be stable.</p>",
    "heading": "Worked example 17: zero field but nonzero gravitational potential",
    "kind": "example"
   },
   {
    "body": "<p>For a thin spherical shell of total mass <i>M</i> and radius <i>a</i>, choosing zero potential at infinity gives</p><span class=\"fl-display\">\\Phi(r)=\\begin{cases}-GM/r,&amp;r\\ge a\\\\-GM/a,&amp;0\\le r&lt;a\\end{cases}</span><p>Outside, the shell acts as if all its mass were concentrated at its center. Inside, the potential is constant, so</p><span class=\"fl-display\">\\mathbf g=-\\nabla\\Phi=\\mathbf 0</span><p>The potential is continuous at <i>r=a</i>, even though the radial derivative, and hence the field, changes abruptly in the ideal infinitely thin-shell model. For a shell with finite thickness, the transition is smooth.</p>",
    "heading": "The potential of a spherical shell",
    "major": true
   },
   {
    "body": "<p>A thin spherical shell has</p><span class=\"fl-display\">M=6.00\\times10^{20}\\ \\mathrm{kg},\\quad a=2.00\\times10^6\\ \\mathrm m</span><p>At any interior point,</p><span class=\"fl-display\">\\Phi=-\\frac{GM}a=-\\frac{(6.6743\\times10^{-11})(6.00\\times10^{20})}{2.00\\times10^6}</span><span class=\"fl-display\">\\Phi\\approx-2.00\\times10^4\\ \\mathrm{J\\,kg^{-1}}</span><p>The gravitational field is zero, so a test mass has no gravitational acceleration due to the shell. Yet the potential is not zero. Moving a test mass between two interior points changes no potential energy; moving it from the interior to infinity requires positive external work. This distinguishes a function's value from its slope.</p>",
    "heading": "Worked example 18: inside a massive shell",
    "kind": "example"
   },
   {
    "body": "<p>For a uniform electric field,</p><span class=\"fl-display\">\\phi_B-\\phi_A=-\\mathbf E\\cdot (\\mathbf r_B-\\mathbf r_A)</span><p>Between oppositely charged parallel plates, ignoring edge effects,</p><span class=\"fl-display\">E=\\frac{\\sigma}{\\epsilon_0}</span><p>so the magnitude of the voltage difference for plate separation <i>d</i> is</p><span class=\"fl-display\">|\\Delta\\phi|=Ed=\\frac{\\sigma d}{\\epsilon_0}</span><p>The potential decreases in the field direction. For a charge <i>q</i>,</p><span class=\"fl-display\">\\Delta U=q\\Delta\\phi,\\quad W_{\\mathrm{electric}}=-\\Delta U</span><p>For a negative charge, <i>U=qφ</i> reverses the relation between high electric potential and high potential energy. Never infer the force direction from <i>φ</i> alone without including the sign of <i>q</i>.</p>",
    "heading": "Voltage and uniform electric fields",
    "major": true
   },
   {
    "body": "<p>A uniform electric field of magnitude</p><span class=\"fl-display\">E=2.00\\times10^4\\ \\mathrm{V\\,m^{-1}}</span><p>points from plate A to plate B. The separation is <i>d=1.50 cm=0.0150 m</i>.</p><p>The potential difference is</p><span class=\"fl-display\">\\phi_B-\\phi_A=-Ed=-(2.00\\times10^4)(0.0150)=-300\\ \\mathrm V</span><p>A positive charge <i>q=3.00 μC</i> moving from A to B has</p><span class=\"fl-display\">\\Delta U=q\\Delta\\phi=(3.00\\times10^{-6})(-300)=-9.00\\times10^{-4}\\ \\mathrm J</span><p>Electric work is</p><span class=\"fl-display\">W_e=-\\Delta U=+9.00\\times10^{-4}\\ \\mathrm J</span><p>The sign makes sense: the positive charge moves with the electric force and gains kinetic energy if no other force acts.</p>",
    "heading": "Worked example 19: plate voltage and electric work",
    "kind": "example"
   },
   {
    "body": "<p>The magnetic part of the Lorentz force on a point charge is</p><span class=\"fl-display\">\\mathbf F_B=q\\mathbf v\\times\\mathbf B</span><p>It is perpendicular to <b><i>v</i></b>. Its instantaneous power is therefore</p><span class=\"fl-display\">P_B=\\mathbf F_B\\cdot \\mathbf v=q(\\mathbf v\\times\\mathbf B)\\cdot \\mathbf v=0</span><p>A magnetic field can change the direction of velocity and momentum, but not the speed or kinetic energy of an isolated point charge through the magnetic force alone.</p>",
    "heading": "Why magnetic force does no work",
    "major": true
   },
   {
    "body": "<p>A positive charge enters a uniform magnetic field with velocity perpendicular to the field. The magnetic force magnitude is</p><span class=\"fl-display\">F_B=|q|vB</span><p>It supplies centripetal acceleration:</p><span class=\"fl-display\">|q|vB=\\frac{mv^2}R,\\quad R=\\frac{mv}{|q|B}</span><p>Along the circular trajectory, every displacement is tangent while the force is radial. Thus</p><span class=\"fl-display\">W_B=\\int\\mathbf F_B\\cdot d\\mathbf r=0</span><p>and <i>v</i> stays constant. If <i>B</i> doubles, the orbit radius halves while the kinetic energy remains unchanged. Magnetic devices can nevertheless exchange energy with matter through induced electric fields, moving conductors, or power supplies; the zero-work statement applies specifically to <i>q</i><b><i>v</i></b><i>×</i><b><i>B</i></b>.</p>",
    "heading": "Worked example 20: circular magnetic deflection",
    "kind": "example"
   },
   {
    "body": "<p>For a conservative force,</p><span class=\"fl-display\">U_B-U_A=-\\int_A^B\\mathbf F\\cdot d\\mathbf r</span><p>This formula can be used in either direction:</p><ul><li>integrate a known force to obtain potential differences;</li><li>differentiate a known potential to obtain force;</li><li>compare endpoints to determine kinetic-energy changes;</li><li>inspect equipotentials to infer field direction.</li></ul>",
    "heading": "Potential differences and line integrals",
    "major": true
   },
   {
    "body": "<p>A <i>0.500 kg</i> particle moves in</p><span class=\"fl-display\">U(x)=2.00x^2\\ \\mathrm J</span><p>with <i>x</i> in metres. At <i>x=1.00 m</i>, it moves toward increasing <i>x</i> at <i>4.00 m s<sup>−1</sup></i>.</p><p>Its total mechanical energy is</p><span class=\"fl-display\">E=\\frac12mv^2+U=\\frac12(0.500)(4.00)^2+2.00(1.00)^2=4.00+2.00=6.00\\ \\mathrm J</span><p>At the turning point <i>K=0</i>, so</p><span class=\"fl-display\">2.00x_t^2=6.00,\\quad x_t=\\sqrt{3.00}\\approx1.73\\ \\mathrm m</span><p>The force is</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}=-4.00x</span><p>At positive <i>x</i>, it points toward the origin, so slowing on the outward trip is reasonable. The negative turning point is also energetically allowed, though it occurs later if the particle oscillates.</p>",
    "heading": "Worked example 21: one-dimensional potential and turning point",
    "kind": "example"
   },
   {
    "body": "<p>Can the electric potential be zero at a point where the electric field is nonzero?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. Potential has an arbitrary additive constant, and contributions from sources can cancel at a point even when their gradients do not. The field is determined by <i>-</i><b><i>∇</i></b><i>φ</i>, not by <i>-φ</i>.</p>"
   },
   {
    "body": "<p>Does a zero gravitational field at a point imply zero gravitational potential there?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The field measures spatial slope. Example 17 has zero net field and a negative potential. Inside a spherical shell the field is zero throughout, while the constant potential is generally nonzero relative to infinity.</p>"
   },
   {
    "heading": "Worked Example 21A · Test stability at the gravitational balance point",
    "kind": "example",
    "body": "<p>Return to the two fixed masses <span class=\"fl-inline\">M_1=4.00\\times10^{10}\\,\\mathrm{kg}</span> and <span class=\"fl-inline\">M_2=9.00\\times10^{10}\\,\\mathrm{kg}</span> at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=10.0\\,\\mathrm m</span>. Their fields cancel at <span class=\"fl-inline\">x=4.00\\,\\mathrm m</span>. What happens to a test mass displaced slightly along the line joining them?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">D</span> be the distance between the fixed sources. Between them the first attraction is leftward and the second rightward.</p><span class=\"fl-display\">g_x(x)=-\\frac{GM_1}{x^2}+\\frac{GM_2}{(D-x)^2}</span><p>The derivatives have the same sign because moving right weakens the leftward attraction and strengthens the rightward one.</p><span class=\"fl-display\">g_x'(x)=\\frac{2GM_1}{x^3}+\\frac{2GM_2}{(D-x)^3}</span><p>At the balance point <span class=\"fl-inline\">g_x'\\simeq0.139\\,\\mathrm{s^{-2}}</span>. A <span class=\"fl-inline\">1.0\\,\\mathrm{cm}</span> displacement to the right gives an initial acceleration of about <span class=\"fl-inline\">1.39\\times10^{-3}\\,\\mathrm{m/s^2}</span> to the right. The displacement grows, showing instability along this line.</p>"
   },
   {
    "heading": "Self-check · Move sideways instead",
    "kind": "check",
    "body": "<p>Keep <span class=\"fl-inline\">x=4.00\\,\\mathrm m</span> and displace the test mass slightly along positive <span class=\"fl-inline\">y</span>. What is the sign of the new <span class=\"fl-inline\">y</span> acceleration? Is the potential a local maximum, minimum or saddle in the full space?</p>",
    "answer": "<p>Each attraction has a component back toward the line. The source distances change only to second order in the sideways displacement. With <span class=\"fl-inline\">x_0=4.00\\,\\mathrm m</span> the leading term is</p><span class=\"fl-display\">g_y\\simeq-G\\left(\\frac{M_1}{x_0^3}+\\frac{M_2}{(D-x_0)^3}\\right)y=-\\tfrac12 g_x'(x_0)y.</span><p>The transverse force is restoring, while the longitudinal one is destabilizing. Since <span class=\"fl-inline\">\\mathbf g=-\\nabla\\Phi</span>, the potential curves upward sideways and downward along the line. The balance point is a saddle.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 36,
  "groups": [
   {
    "heading": "A practical method for solving work-energy problems",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>State whether the system is a particle, a block, block plus surface, or a larger collection. The choice controls whether friction is external work or internal conversion.</p>",
    "heading": "Step 1: choose the object or system",
    "major": true
   },
   {
    "body": "<p>Record positions, speeds, spring extensions, heights, and any internal-energy information. If the actual path matters, record its shape or length.</p>",
    "heading": "Step 2: mark initial and final states",
    "major": true
   },
   {
    "body": "<p>Classify each interaction:</p><ul><li>conservative and represented by <i>U</i>;</li><li>external work;</li><li>constraint doing zero work under the ideal assumptions;</li><li>nonconservative transfer or internal conversion.</li></ul><p>Avoid counting one interaction twice. If gravity is represented through <i>Δ U<sub>g</sub></i>, do not also add <i>W<sub>g</sub></i> on the same side of the equation.</p>",
    "heading": "Step 3: inventory forces and energy stores",
    "major": true
   },
   {
    "body": "<p>Common choices are</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\Delta K</span><span class=\"fl-display\">K_i+U_i+W_{\\mathrm{nc}}=K_f+U_f</span><p>or</p><span class=\"fl-display\">\\Delta K_{\\mathrm{macro}}+\\Delta U+\\Delta E_{\\mathrm{int}}=W_{\\mathrm{ext}}</span>",
    "heading": "Step 4: choose the shortest valid equation",
    "major": true
   },
   {
    "body": "<p>Write</p><span class=\"fl-display\">W_{\\mathrm{cons}}=-\\Delta U</span><p>before substituting numbers. Define positive coordinate directions. For electric problems, retain the sign of charge in <i>U=qφ</i>.</p>",
    "heading": "Step 5: preserve signs symbolically",
    "major": true
   },
   {
    "body": "<p>Check units, limiting cases, signs, and scale. A conservative force doing positive work must correspond to falling <i>U</i>. Friction opposing sliding should do negative work on the moving object. A normal force can change direction without changing speed.</p>",
    "heading": "Step 6: check",
    "major": true
   },
   {
    "heading": "Measurement, computation, and model limits",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>If force and position are sampled experimentally, approximate the line integral by</p><span class=\"fl-display\">W\\approx\\sum_k\\frac{\\mathbf F_{k+1}+\\mathbf F_k}2\\cdot (\\mathbf r_{k+1}-\\mathbf r_k)</span><p>This vector trapezoidal rule uses the force projected along each measured displacement. Finer sampling reduces discretization error when the force and path vary smoothly. Sensor bias can accumulate along a long path, so repeat runs and a closed-loop check are valuable.</p><p>For a proposed conservative force, compare work along several paths with the same endpoints or evaluate a closed loop. Agreement within experimental uncertainty supports, but never mathematically proves, the model.</p>",
    "heading": "Measuring work from data",
    "major": true
   },
   {
    "body": "<p>On a rectangular grid, a central-difference estimate is</p><span class=\"fl-display\">\\frac{\\partial U}{\\partial x}\\approx\\frac{U(x+h,y,z)-U(x-h,y,z)}{2h}</span><p>Very large <i>h</i> blurs local structure; very small <i>h</i> amplifies rounding or measurement noise. The inferred force <i>-</i><b><i>∇</i></b> <i>U</i> should be tested for convergence as the grid is refined.</p>",
    "heading": "Computing gradients",
    "major": true
   },
   {
    "body": "<p>Several claims have conditions:</p><ul><li>A constraint force does zero work only for an ideal fixed frictionless constraint whose force is perpendicular to the allowed displacement.</li><li>A scalar position-only potential describes conservative forces in a suitable domain. A region with excluded singularities or nontrivial topology may require extra care.</li><li>The electrostatic relation <b><i>E</i></b><i>=-</i><b><i>∇</i></b><i>φ</i> assumes a time-independent electromagnetic setting. A time-varying magnetic field can produce a circulating electric field for which a single-valued electrostatic potential alone is insufficient.</li><li>The Newtonian gravitational potential is an excellent weak-field, low-speed model. General relativity gives the modern theory for strong gravitational fields and global spacetime effects.</li><li>A pair potential for molecules is a model; orientation, electronic structure, and many-body interactions may matter.</li></ul><p>These qualifications refine the model rather than weakening the core energy reasoning.</p>",
    "heading": "Limits of the chapter's idealizations",
    "major": true
   },
   {
    "heading": "Deeper connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Choose a reference point <i>R</i>. If the work of a force is independent of path, define</p><span class=\"fl-display\">U(\\mathbf r)=-\\int_R^{\\mathbf r}\\mathbf F\\cdot d\\mathbf r'+C</span><p>Because every route from <i>R</i> to <b><i>r</i></b> gives the same work, this definition is single-valued. For a tiny displacement <i>d</i><b><i>r</i></b>,</p><span class=\"fl-display\">dU=-\\mathbf F\\cdot d\\mathbf r</span><p>But the differential of any smooth scalar is also</p><span class=\"fl-display\">dU=\\frac{\\partial U}{\\partial x}\\,dx+\\frac{\\partial U}{\\partial y}\\,dy+\\frac{\\partial U}{\\partial z}\\,dz</span><p>Because the equality holds for arbitrary small <i>dx</i>, <i>dy</i>, and <i>dz</i>, comparison of coefficients gives</p><span class=\"fl-display\">F_x=-\\frac{\\partial U}{\\partial x},\\quad F_y=-\\frac{\\partial U}{\\partial y},\\quad F_z=-\\frac{\\partial U}{\\partial z}</span><p>Thus the line-integral definition and the gradient rule are two views of one structure.</p><p>Conversely, if <b><i>F</i></b><i>=-</i><b><i>∇</i></b> <i>U</i>, then along any path</p><span class=\"fl-display\">\\int_A^B\\mathbf F\\cdot d\\mathbf r=-\\int_A^B dU=U_A-U_B</span><p>Only endpoints remain. Traversing a closed loop makes the endpoints identical and the integral zero. This is the multidimensional analogue of the fundamental theorem of calculus.</p>",
    "heading": "Why path independence implies a potential",
    "major": true
   },
   {
    "body": "<p>For a sufficiently smooth force on a simply connected region, a useful test is</p><span class=\"fl-display\">\\nabla\\times\\mathbf F=\\mathbf 0</span><p>In two dimensions this includes</p><span class=\"fl-display\">\\frac{\\partial F_y}{\\partial x}=\\frac{\\partial F_x}{\\partial y}</span><p>The test is local, whereas the existence of a single-valued global potential can depend on the region's topology. If a singular point is removed, a loop may encircle it even though the local curl vanishes everywhere the field is defined. The safest operational definition for this chapter remains path independence over all allowed paths in the stated domain.</p>",
    "heading": "Local curl test and its caution",
    "major": true
   },
   {
    "body": "<p>Starting with</p><span class=\"fl-display\">m\\frac{d\\mathbf v}{dt}=\\mathbf F_{\\mathrm{net}}</span><p>dot both sides with <b><i>v</i></b>:</p><span class=\"fl-display\">m\\frac{d\\mathbf v}{dt}\\cdot \\mathbf v=\\mathbf F_{\\mathrm{net}}\\cdot \\mathbf v</span><p>The left side is</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac12mv^2\\right)</span><p>and the right side is <i>dW<sub>net</sub>/dt</i>. Integrating in time yields</p><span class=\"fl-display\">\\Delta K=W_{\\mathrm{net}}</span><p>This derivation reveals why a perpendicular force can change acceleration and direction but not speed: its dot product with velocity vanishes, so it cannot change <i>v<sup>2</sup></i>.</p>",
    "heading": "Work-energy from Newton's law",
    "major": true
   },
   {
    "body": "<p>Near a smooth stable equilibrium <i>x<sub>0</sub></i>, expand the potential:</p><span class=\"fl-display\">U(x)\\approx U(x_0)+\\frac12\\left.\\frac{d^2U}{dx^2}\\right|_{x_0}(x-x_0)^2</span><p>The linear term vanishes because <i>dU/dx=0</i> at equilibrium. If</p><span class=\"fl-display\">k_{\\mathrm{eff}}=\\left.\\frac{d^2U}{dx^2}\\right|_{x_0}&gt;0</span><p>then</p><span class=\"fl-display\">F\\approx-k_{\\mathrm{eff}}(x-x_0)</span><p>so many systems behave approximately like harmonic oscillators for sufficiently small displacements. This is why potential wells are more than pictures: their curvature predicts local stiffness and, for mass <i>m</i>, approximate angular frequency</p><span class=\"fl-display\">\\omega\\approx\\sqrt{\\frac{k_{\\mathrm{eff}}}m}</span><p>If the second derivative is negative, the stationary point is a local maximum and small displacements grow rather than oscillate. If it is zero, higher-order terms must be examined.</p>",
    "heading": "Energy landscapes and small oscillations",
    "major": true
   },
   {
    "body": "<p>Energy often gives speed as a function of position without giving direction, elapsed time, or the constraint force. On a smooth three-dimensional surface, the same value of <i>K</i> can correspond to many velocity directions. Even in one dimension, the equation</p><span class=\"fl-display\">v=\\pm\\sqrt{\\frac2m(E-U(x))}</span><p>contains a sign choice. Initial conditions and equations of motion supply the missing information. Energy is powerful because it removes unnecessary detail, but the removed detail may still matter for timing, contact, and trajectory geometry.</p>",
    "heading": "Energy conservation does not determine the whole trajectory",
    "major": true
   },
   {
    "body": "<p>Use these short prompts as a final closed-book check. A strong answer should include an equation, a physical explanation, and one condition on the claim.</p><ul><li>Explain how a force can change momentum but do no work. Use a smooth track or magnetic field as an example, and distinguish velocity direction from speed.</li><li>Starting from two equal endpoint path integrals, construct a closed loop and show why its work is zero. Then reverse the argument.</li><li>Explain the minus sign in <i>W<sub>cons</sub>=-Δ U</i> without merely quoting the formula. Connect it to kinetic-energy increase.</li><li>Compare the statements \"friction did <i>-20 J</i> of work on the block\" and \"friction produced <i>+20 J</i> of internal energy in block plus surface.\" State why they do not conflict.</li><li>Describe a point where potential is nonzero but field is zero, and a point where potential is zero but field is nonzero. Identify the gauge role in each description.</li><li>Explain why scalar superposition can be computationally easier, yet a derivative is needed before predicting force direction.</li><li>Derive the escape threshold from an initial and a final energy state. State why the launched object's mass cancels and why atmospheric drag would change the practical launch speed.</li><li>Defend the statement \"the magnetic force does no work\" while also explaining how an electromagnetic device can transfer energy. Separate magnetic force from induced electric force and source work.</li></ul><p>If any answer relies on a slogan such as \"normal forces never work\" or \"energy was lost,\" revise it until the geometry, system boundary, and destination of energy are explicit.</p>",
    "heading": "Oral mastery prompts"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 42,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Work always equals force times distance.\"</b> That shortcut applies only to a constant force with a fixed angle to displacement. In general, use <i>∫</i><b><i>F</i></b><i>· d</i><b><i>r</i></b>.</li><li>2 <b>\"A large force must do large work.\"</b> A large force perpendicular to displacement does zero work. The normal force in smooth fixed-track motion can be large while doing none.</li><li>3 <b>\"Any applied force does positive work.\"</b> The sign is set by the dot product. A force opposite displacement does negative work.</li><li>4 <b>\"Net work is the work of the most obvious force.\"</b> Net work is the sum over all forces. Gravity, friction, springs, applied forces, and constraints must each be considered.</li><li>5 <b>\"Zero net work means no forces act.\"</b> It means kinetic energy is unchanged. Forces may cancel in work or may be perpendicular to motion.</li><li>6 <b>\"Holding a load proves the definition of work is wrong.\"</b> Mechanical work on a stationary load is zero, while the body still converts chemical energy internally.</li><li>7 <b>\"A normal force never does work.\"</b> It does no work for a fixed frictionless constraint with perpendicular displacement. A moving surface or deforming constraint can transfer energy.</li><li>8 <b>\"Tension never does work.\"</b> Ideal tension does no work on a pendulum bob with fixed string length, but can do work if the endpoint moves or the string length changes.</li><li>9 <b>\"Potential energy is defined at each point without a convention.\"</b> Only differences are fixed physically; adding a constant changes no force or motion.</li><li>10 <b>\"Positive conservative work means positive</b> <i>Δ U</i><b>.\"</b> The correct relation is <i>W<sub>cons</sub>=-Δ U</i>. Positive work means potential energy decreases.</li><li>11 <b>\"Path independence and zero closed-loop work are unrelated tests.\"</b> They are equivalent in the usual connected domain. Two unequal path works would form a nonzero closed loop.</li><li>12 <b>\"A negative potential energy is unphysical.\"</b> The zero is conventional. Negative point-gravity energy with <i>U(∞)=0</i> indicates a bound state when total energy is negative.</li><li>13 <b>\"Escape speed depends on the launch object's mass.\"</b> The mass cancels between kinetic and gravitational potential energy, neglecting atmosphere and rotation.</li><li>14 <b>\"A particle is stable wherever</b> <i>U=0</i><b>.\"</b> Equilibrium requires zero slope. Stability requires a local minimum, independent of the chosen zero.</li><li>15 <b>\"Friction destroys energy.\"</b> Friction commonly converts macroscopic mechanical energy into internal energy and transfers energy across chosen boundaries.</li><li>16 <b>\"Mechanical-energy loss and total-energy loss are the same.\"</b> <i>K+U</i> can decrease while total energy of a sufficiently inclusive isolated system remains constant.</li><li>17 <b>\"The potential itself points in a direction.\"</b> Potential is scalar. Its gradient is vectorial; force or field points opposite that gradient.</li><li>18 <b>\"Zero potential means zero field.\"</b> A chosen zero value says nothing about slope. The field can be nonzero at a zero-potential point.</li><li>19 <b>\"Zero field means zero potential.\"</b> A constant nonzero potential has zero field. The interior of a spherical shell illustrates this.</li><li>20 <b>\"Electric potential energy always decreases toward lower voltage.\"</b> For <i>q&gt;0</i>, yes; for <i>q&lt;0</i>, <i>U=qφ</i> increases when <i>φ</i> decreases.</li><li>21 <b>\"Magnetic fields cannot affect motion because they do no work.\"</b> They can change momentum direction and trajectory while keeping speed constant.</li><li>22 <b>\"Magnetic devices can never transfer energy.\"</b> The magnetic part <i>q</i><b><i>v</i></b><i>×</i><b><i>B</i></b> does no point-charge work, but induced electric fields, moving boundaries, and sources can transfer energy.</li><li>23 <b>\"Every curl-free-looking force has a global potential automatically.\"</b> Domain and singularities matter. A potential must be single-valued over the region of interest.</li><li>24 <b>\"Potentials are merely mathematical conveniences.\"</b> Potential differences provide experimentally measurable predictions, including speed changes and voltage; the arbitrary additive constant does not reduce their utility.</li></ul>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Work by a force along path <i>C</i> is <i>W<sub>C</sub>=∫<sub>C</sub></i><b><i>F</i></b><i>· d</i><b><i>r</i></b>. Only the component parallel to displacement contributes.</li><li>Net work on a particle equals its kinetic-energy change: <i>W<sub>net</sub>=Δ K</i>.</li><li>An ideal fixed frictionless constraint force is perpendicular to allowed motion and does zero work, although it can change velocity direction.</li><li>A conservative force has endpoint-only work. Equivalently, its work around every allowed closed loop is zero.</li><li>Potential-energy change is the negative of conservative work: <i>Δ U=-W<sub>cons</sub></i>.</li><li>Adding a constant to potential energy has no observable dynamical effect.</li><li>With only conservative work, <i>K+U</i> is constant.</li><li>Standard potentials include <i>mgy</i>, <span class=\"fl-inline\">\\tfrac12kx^2</span>, <i>-GMm/r</i>, and <span class=\"fl-inline\">q_1q_2/(4\\pi\\epsilon_0 r)</span>.</li><li>Escape speed follows from the zero-energy threshold <i>v<sub>esc</sub>=√(2GM/R)</i>.</li><li>Potential landscapes encode force through slope, equilibrium through stationary points, stability through local minima, and binding through energy relative to the escape level.</li><li>Friction is path dependent in a macroscopic description. It reduces mechanical energy while increasing internal energy or transferring energy beyond the system boundary.</li><li>Gravitational and electric potentials are scalar quantities whose source contributions superpose.</li><li>A spherical shell has potential <i>-GM/r</i> outside and constant potential <i>-GM/a</i> inside; the interior field is zero.</li><li>Force is recovered from potential energy by <b><i>F</i></b><i>=-</i><b><i>∇</i></b> <i>U</i>. Likewise, <b><i>g</i></b><i>=-</i><b><i>∇</i></b><i>Φ</i> and, electrostatically, <b><i>E</i></b><i>=-</i><b><i>∇</i></b><i>φ</i>.</li><li>Equipotentials are perpendicular to the associated conservative field.</li><li>Magnetic force on a point charge has zero instantaneous power because it is perpendicular to velocity.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">dW=\\mathbf F\\cdot d\\mathbf r,\\quad W_C=\\int_C\\mathbf F\\cdot d\\mathbf r</span><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r=F\\Delta r\\cos\\theta\\quad\\text{for constant }\\mathbf F</span><span class=\"fl-display\">P=\\frac{dW}{dt}=\\mathbf F\\cdot \\mathbf v,\\quad W_{\\mathrm{net}}=\\Delta K</span>",
    "heading": "Work and power",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">W_{\\mathrm{cons},A\\to B}=U_A-U_B=-\\Delta U</span><span class=\"fl-display\">\\oint\\mathbf F_{\\mathrm{cons}}\\cdot d\\mathbf r=0</span><span class=\"fl-display\">\\mathbf F=-\\nabla U,\\quad K_i+U_i=K_f+U_f</span><p>when only conservative forces do work.</p>",
    "heading": "Conservative forces and mechanical energy",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">U_g=mgy\\quad\\text{near Earth}</span><span class=\"fl-display\">U_s=\\frac12kx^2</span><span class=\"fl-display\">U_{\\mathrm{grav}}=-\\frac{GMm}r</span><span class=\"fl-display\">U_{\\mathrm{electric}}=\\frac1{4\\pi\\epsilon_0}\\frac{q_1q_2}r</span>",
    "heading": "Common potential energies",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}R}=\\sqrt{2gR},\\quad v_{\\mathrm{orbit}}=\\sqrt{\\frac{GM}R}</span>",
    "heading": "Escape and circular orbit",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\Delta(K+U)=W_{\\mathrm{nc}}</span><span class=\"fl-display\">\\Delta K_{\\mathrm{macro}}+\\Delta U+\\Delta E_{\\mathrm{int}}=W_{\\mathrm{ext}}</span><p>for a convention in which all relevant boundary transfer is included in <i>W<sub>ext</sub></i>.</p>",
    "heading": "Nonconservative energy accounting",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">U=m\\Phi,\\quad \\mathbf g=-\\nabla\\Phi</span><span class=\"fl-display\">U=q\\phi,\\quad \\mathbf E=-\\nabla\\phi\\quad\\text{in electrostatics}</span><span class=\"fl-display\">\\Phi(\\mathbf r)=-\\sum_i\\frac{GM_i}{r_i},\\quad \\Delta\\phi=-\\int_A^B\\mathbf E\\cdot d\\mathbf r</span>",
    "heading": "Potentials and fields",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_B=q\\mathbf v\\times\\mathbf B,\\quad P_B=\\mathbf F_B\\cdot \\mathbf v=0</span>",
    "heading": "Magnetic power",
    "major": true
   },
   {
    "body": "<p><b>Binding energy:</b> Energy required to move a bound system from its state to a chosen separated reference, commonly infinity.</p><p><b>Closed-loop work:</b> Work integrated around a path whose final point equals its initial point.</p><p><b>Conservative force:</b> Force whose work depends only on endpoints, permitting a position-dependent potential energy.</p><p><b>Constraint force:</b> Force that enforces a geometrical restriction on motion, such as a track normal or ideal string tension.</p><p><b>Electric field:</b> Force per unit positive test charge, <b><i>E</i></b><i>=</i><b><i>F</i></b><i>/q</i>.</p><p><b>Electric potential:</b> Electrostatic potential energy per unit test charge, <i>φ=U/q</i>.</p><p><b>Equipotential:</b> Curve or surface on which a scalar potential is constant.</p><p><b>Escape speed:</b> Minimum launch speed needed to reach infinity with zero remaining speed in the ideal gravitational model.</p><p><b>Gauge choice:</b> Choice of the arbitrary additive constant in a potential.</p><p><b>Gradient:</b> Vector of spatial partial derivatives pointing toward steepest scalar increase.</p><p><b>Gravitational field:</b> Force per unit test mass, <b><i>g</i></b><i>=</i><b><i>F</i></b><i>/m</i>.</p><p><b>Gravitational potential:</b> Gravitational potential energy per unit test mass, <i>Φ=U/m</i>.</p><p><b>Internal energy:</b> Energy stored in unresolved microscopic motion, interactions, deformation, chemical state, and related degrees of freedom.</p><p><b>Line integral:</b> Integral that accumulates a field's tangential component along a specified curve.</p><p><b>Mechanical energy:</b> In this chapter, the selected sum <i>K+U</i>.</p><p><b>Nonconservative force:</b> Force whose work in the reduced description is path dependent and cannot be represented by a single position-only potential difference.</p><p><b>Potential energy:</b> Scalar function of configuration whose negative change equals work by the associated conservative force.</p><p><b>Power:</b> Rate of energy transfer by work; for a particle, <i>P=</i><b><i>F</i></b><i>·</i><b><i>v</i></b>.</p><p><b>Superposition:</b> Rule that total potential or field is the sum of contributions from sources when the underlying theory is linear.</p><p><b>System boundary:</b> Conceptual surface separating the objects and energy stores being tracked from their surroundings.</p><p><b>Turning point:</b> Position where kinetic energy momentarily vanishes at the boundary of energetically allowed motion.</p><p><b>Voltage:</b> Electric-potential difference.</p><p><b>Work:</b> Energy transfer calculated from the force-displacement line integral.</p><p><b>Work-energy theorem:</b> Statement that net work on a particle equals its kinetic-energy change.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
