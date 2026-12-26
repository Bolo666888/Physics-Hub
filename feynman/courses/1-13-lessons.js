Feynman.add('1-13', 'lessons', [
 {
  "id": "1",
  "title": "Energy of a falling body",
  "page": 6,
  "groups": [
   {
    "body": "<p>Take vertical coordinate <i>h</i> positive upward. Near Earth's surface, ideal uniform gravity exerts</p><span class=\"fl-display\">F_h=-mg</span><p>For constant mass,</p><span class=\"fl-display\">T=\\frac12mv^2</span><p>Differentiate with respect to time:</p><span class=\"fl-display\">\\frac{dT}{dt}=mv\\frac{dv}{dt}</span><p>In one-dimensional vertical motion, <i>m dv/dt=F<sub>h</sub>=-mg</i> and <i>v=dh/dt</i>. Therefore</p><span class=\"fl-display\">\\frac{dT}{dt}=-mg\\frac{dh}{dt}=-\\frac{d}{dt}(mgh)</span><p>Rearranging,</p><span class=\"fl-display\">\\frac{d}{dt}(T+mgh)=0</span><p>so</p><span class=\"fl-display\">\\frac12mv^2+mgh=\\text{constant}</span><p>under the stated assumptions. The result is not an independent miracle added to Newtonian mechanics. It is a compact integral consequence of the equation of motion.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-07-19.webp\" alt=\"high U, low K · U becomes K · low U, high K · constant total energy\"></button><figcaption>Kinetic energy rises as gravitational potential falls; total energy stays constant.</figcaption></figure><p>The reference height is arbitrary. Replacing <i>h</i> with <i>h-h<sub>0</sub></i> changes every <i>U=mgh</i> by the same constant <i>-mgh<sub>0</sub></i>, but differences <span class=\"fl-inline\">U_2-U_1</span>, forces, and predicted speeds are unchanged.</p>",
    "heading": "From Newton's law to the falling-energy constant",
    "major": true
   },
   {
    "body": "<p>A <i>0.50 kg</i> ball is released from rest <i>12.0 m</i> above the chosen zero level. Neglect air resistance and take <i>g=9.81 m/s<sup>2</sup></i>.</p><p>Initial and final energy give</p><span class=\"fl-display\">0+mg(12.0)=\\frac12mv_f^2+0</span><p>Mass cancels:</p><span class=\"fl-display\">v_f=\\sqrt{2g(12.0)}=\\sqrt{235.44}\\approx15.3\\ \\mathrm{m\\,s^{-1}}</span><p>The initial potential energy is</p><span class=\"fl-display\">U_i=(0.50)(9.81)(12.0)\\approx58.9\\ \\mathrm J</span><p>which becomes <i>58.9 J</i> of kinetic energy.</p><p><b>Assumptions:</b> uniform gravitational field, constant mass, no drag, and the final point at the chosen zero height.</p><p><b>Interpretation:</b> In this ideal model the final speed does not depend on the ball's mass.</p><p><b>Reasonableness check:</b> Constant-acceleration kinematics gives <i>v<sub>f</sub><sup>2</sup>=2gΔ h</i>, the same result.</p>",
    "heading": "Worked example 1 - Dropping from a balcony",
    "kind": "example"
   },
   {
    "body": "<p>The source next asks whether the result survives if a body is constrained to a curved frictionless track. Let <i>s</i> be distance along the track and let <i>F<sub>t</sub></i> be the tangential component of the net force. Only this component changes speed:</p><span class=\"fl-display\">\\frac{dT}{dt}=mv\\frac{dv}{dt}=F_tv</span><p>Because <i>v=ds/dt</i> and the tangential component of weight is</p><span class=\"fl-display\">F_t=-mg\\frac{dh}{ds}</span><p>we obtain</p><span class=\"fl-display\">F_t\\frac{ds}{dt}=-mg\\frac{dh}{ds}\\frac{ds}{dt}=-mg\\frac{dh}{dt}</span><p>Thus <i>T+mgh</i> stays constant even though the path curves and the velocity direction changes. The fixed track's normal force is perpendicular to the instantaneous displacement:</p><span class=\"fl-display\">\\mathbf N\\cdot d\\mathbf r=0</span><p>It can redirect momentum without transferring energy to the particle. \"A force acts\" does not imply \"that force does work.\"</p>",
    "heading": "Curved motion under gravity",
    "major": true
   },
   {
    "body": "<p>A small <i>0.20 kg</i> bead starts from rest at height <i>H=5.0 m</i> and reaches a point at height <i>h=1.8 m</i> on a fixed frictionless track.</p><span class=\"fl-display\">mgH=\\frac12mv^2+mgh</span><p>Therefore</p><span class=\"fl-display\">v=\\sqrt{2g(H-h)}=\\sqrt{2(9.81)(3.2)}\\approx7.92\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation:</b> The result depends only on the height difference, not the track's length or shape.</p><p><b>Reasonableness check:</b> The speed is smaller than the speed after falling the full <i>5.0 m</i>, <i>√(2gH)=9.90 m/s</i>.</p><p><b>Limitation:</b> The track must remain fixed and frictionless. A moving constraint can do work, and a bead may lose contact if the normal-force requirement cannot be met.</p>",
    "heading": "Worked example 2 - Speed on a frictionless loop-shaped track",
    "kind": "example"
   },
   {
    "body": "<p>In three dimensions,</p><span class=\"fl-display\">T=\\frac12m(v_x^2+v_y^2+v_z^2)=\\frac12m\\mathbf v\\cdot \\mathbf v</span><p>Using the derivative of a dot product,</p><span class=\"fl-display\">\\frac d{dt}(\\mathbf a\\cdot \\mathbf b)=\\frac{d\\mathbf a}{dt}\\cdot \\mathbf b+\\mathbf a\\cdot \\frac{d\\mathbf b}{dt}</span><p>gives</p><span class=\"fl-display\">\\frac{dT}{dt}=m\\frac{d\\mathbf v}{dt}\\cdot \\mathbf v=\\mathbf F_{\\mathrm{net}}\\cdot \\mathbf v</span><p>This is the power form of the work-energy theorem:</p><span class=\"fl-display\">\\frac{dT}{dt}=\\mathcal P_{\\mathrm{net}}=\\mathbf F_{\\mathrm{net}}\\cdot \\mathbf v</span><p>The dot product selects the component of force parallel to velocity. A force parallel to motion delivers positive power; an antiparallel force delivers negative power; a perpendicular force delivers zero instantaneous power.</p><p>Multiplying by <i>dt</i> gives</p><span class=\"fl-display\">dT=\\mathbf F_{\\mathrm{net}}\\cdot d\\mathbf r</span><p>Integrating between states yields</p><span class=\"fl-display\">T_B-T_A=\\int_A^B\\mathbf F_{\\mathrm{net}}\\cdot d\\mathbf r=W_{\\mathrm{net}}</span><p>This theorem does not require the force to be conservative. It is a kinetic-energy balance for the net force. Potential energy enters only when part of the work integral can be represented as an endpoint difference.</p>",
    "heading": "Three-dimensional kinetic-energy rate",
    "major": true
   },
   {
    "body": "<p>A tug pulls a cart with force magnitude <i>400 N</i> at <i>30°</i> above the horizontal. The cart's velocity is horizontal at <i>3.0 m/s</i>.</p><span class=\"fl-display\">\\mathcal P=\\mathbf F\\cdot \\mathbf v=Fv\\cos30^\\circ\\approx(400)(3.0)(0.866)\\approx1.04\\times10^3\\ \\mathrm W</span><p>The vertical component does zero work because the cart has no vertical displacement.</p><p><b>Interpretation:</b> The tug delivers about <i>1.04 kW</i> to the cart at that instant.</p><p><b>Reasonableness check:</b> The value is less than <i>Fv=1200 W</i>, as it must be for a nonzero angle.</p>",
    "heading": "Worked example 3 - Force at an angle and instantaneous power",
    "kind": "example"
   },
   {
    "body": "<p>For a constant force over straight displacement <i>Δ</i><b><i>r</i></b>,</p><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r=F\\Delta r\\cos\\theta</span><p>For a changing force or curved path, divide the path into small displacements and take the line-integral limit. Work is a scalar, but its sign records whether the force tends to increase or decrease kinetic energy.</p><p>Power describes rate rather than total transfer. A machine may do the same work slowly or quickly; higher power completes it in less time. Electrical billing commonly uses kilowatt-hours:</p><span class=\"fl-display\">1\\ \\mathrm{kWh}=(1000\\ \\mathrm W)(3600\\ \\mathrm s)=3.6\\times10^6\\ \\mathrm J</span><p>Torque also has the unit <i>N m</i>, but it is not energy. Unit equality does not mean conceptual identity; torque is not a path-integrated scalar transfer.</p>",
    "heading": "Work, power, and units",
    "major": true
   },
   {
    "body": "<p>A <i>75 kg</i> climber ascends <i>6.0 m</i> vertically in <i>8.0 s</i> at nearly constant speed.</p><p>The climber's kinetic-energy change is negligible. The minimum mechanical work done against gravity is</p><span class=\"fl-display\">W=mgh=(75)(9.81)(6.0)=4414.5\\ \\mathrm J\\approx4.41\\times10^3\\ \\mathrm J</span><p>Average mechanical power is</p><span class=\"fl-display\">\\overline{\\mathcal P}=\\frac W{\\Delta t}=\\frac{4414.5}{8.0}\\approx552\\ \\mathrm W</span><p><b>Interpretation:</b> Metabolic power must be larger because muscles are not perfectly efficient.</p><p><b>Reasonableness check:</b> A time under ten seconds for several kilojoules implies several hundred watts.</p>",
    "heading": "Worked example 4 - Climbing power",
    "kind": "example"
   },
   {
    "body": "<p>A sliding block stops because kinetic friction does negative work on the block:</p><span class=\"fl-display\">W_f=-f_kd=\\Delta T</span><p>If the system is the block alone, energy also crosses its boundary through heating by the floor. If the system includes block and floor, the decrease in macroscopic kinetic energy appears mainly as increased internal energy. Total energy is conserved even though <i>T+U<sub>mechanical</sub></i> is not.</p><p>The lecture contrasts this with an ideal pendulum. During the upward swing, gravity opposes displacement and does negative work; during the downward return over the same heights, gravity does equal positive work. The closed gravitational work is zero, so the bob returns to the bottom with its original speed if the pivot is fixed and resistance is absent. A real pendulum's shrinking amplitude records energy transferred to air, pivot heating, sound, and internal deformation-not a failure of the complete conservation law.</p>",
    "heading": "Friction and the complete energy inventory",
    "major": true
   },
   {
    "body": "<p>A <i>4.0 kg</i> crate slides at <i>5.0 m/s</i> on a level floor and stops after <i>8.0 m</i>.</p><span class=\"fl-display\">T_i=\\frac12(4.0)(5.0)^2=50\\ \\mathrm J,\\quad T_f=0</span><p>The net horizontal work is <i>-50 J</i>. If friction is approximately constant,</p><span class=\"fl-display\">-f_k(8.0)=-50</span><p>so</p><span class=\"fl-display\">f_k=6.25\\ \\mathrm N</span><p>For the crate-floor system, the internal-energy increase is approximately <i>50 J</i>.</p><p><b>Reasonableness check:</b> Negative friction work equals the decrease in kinetic energy; no energy has vanished.</p>",
    "heading": "Worked example 5 - Frictional stopping and thermal energy",
    "kind": "example"
   },
   {
    "body": "<p>The work-energy theorem uses the net work:</p><span class=\"fl-display\">\\Delta T=\\sum_\\alpha W_\\alpha</span><p>Individual forces may do positive, negative, or zero work while their sum produces the observed kinetic-energy change. When a crane raises a load at constant speed, the cable does positive work and gravity does equal negative work; net work and <i>Δ T</i> are zero. The cable has nevertheless transferred energy into gravitational potential. When a person lowers a load slowly, gravity does positive work while the person does negative work, often transferring energy into internal biochemical and thermal processes.</p><p>This distinction prevents a common contradiction. \"Net work is zero\" does not mean \"no energy transfer occurred.\" It means the total work of all forces on the particle is zero, so its kinetic energy is unchanged. Energy may still move between stores or cross a boundary through equal opposing work contributions.</p><p>For a force that varies with one coordinate, a force-versus-position graph is an energy-transfer graph:</p><span class=\"fl-display\">W_{x_1\\to x_2}=\\int_{x_1}^{x_2}F_x(x)\\,dx</span><p>Area above the position axis is positive work; area below is negative. Unlike a force-time graph, whose area is impulse, a force-position graph's area is work.</p>",
    "heading": "Net work versus work by individual forces",
    "major": true
   },
   {
    "body": "<p>A force along <i>x</i> rises linearly from <i>0</i> at <i>x=0</i> to <i>12 N</i> at <i>x=3.0 m</i>, then remains at <i>12 N</i> until <i>x=5.0 m</i>. The work is a triangular area plus a rectangular area:</p><span class=\"fl-display\">W=\\frac12(3.0)(12)+(2.0)(12)=18+24=42\\ \\mathrm J</span><p>If a <i>2.0 kg</i> object starts at <i>2.0 m/s</i> and this is the net work,</p><span class=\"fl-display\">T_f=T_i+W=\\frac12(2.0)(2.0)^2+42=46\\ \\mathrm J</span><p>so</p><span class=\"fl-display\">v_f=\\sqrt{\\frac{2T_f}m}=\\sqrt{46}\\approx6.78\\ \\mathrm{m\\,s^{-1}}</span><p><b>Reasonableness check:</b> Positive net work increases speed, and the units under the square root reduce to <i>m<sup>2</sup>/s<sup>2</sup></i>.</p>",
    "heading": "Worked example 5A - Work from a piecewise force graph",
    "kind": "example"
   },
   {
    "body": "<p>In a laboratory, energy conservation is tested through measured masses, positions, speeds, and model parameters. A cart-spring experiment might compute</p><span class=\"fl-display\">E_j=\\frac12mv_j^2+\\frac12kx_j^2</span><p>at many times <i>t<sub>j</sub></i>. Random scatter about a constant within propagated uncertainty supports the ideal model. A monotonic decline larger than uncertainty suggests friction, air drag, internal damping, sensor bias, or energy leaving an incomplete system. A monotonic increase can signal a tilted track, external drive, or a numerical differentiation bias in measured velocity.</p><p>One should not tune <i>k</i> separately at every time to force conservation. Calibrate parameters independently, state uncertainty, and then use energy as a prediction. Conservation is a constraint to test, not a curve-fitting guarantee.</p>",
    "heading": "Experimental energy tests",
    "major": true
   },
   {
    "body": "<p>A satellite in a circular orbit is pulled continuously by gravity. Does gravity do work on it?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> At every instant the gravitational force is radial and the velocity is tangential, so <b><i>F</i></b><i>·</i><b><i>v</i></b><i>=0</i>. Its speed and kinetic energy remain constant even though its velocity direction changes.</p>"
   },
   {
    "heading": "Worked Example 5B · Is the speed enough to stay on the track?",
    "kind": "example",
    "body": "<p>A small sliding block starts from rest and enters the inside of a vertical circular loop of radius <span class=\"fl-inline\">R</span> on a fixed, smooth track. The track can push the block inward but cannot pull it. How high above the bottom must the starting point be for the block just to maintain contact through the top?</p><p><b>Solution.</b> At the top, take inward to be downward. Weight and the normal force both point inward. The required acceleration is <span class=\"fl-inline\">v_{\\rm top}^2/R</span>.</p><span class=\"fl-display\">mg+N=\\frac{mv_{\\rm top}^2}{R},\\qquad N\\ge0</span><p>The smallest admissible speed at the top obeys <span class=\"fl-inline\">v_{\\rm top}^2=gR</span>. The track does no work. Use energy conservation from release height <span class=\"fl-inline\">H</span> to the top at height <span class=\"fl-inline\">2R</span>.</p><span class=\"fl-display\">mgH=2mgR+\\tfrac12m v_{\\rm top}^2,\\qquad H_{\\min}=\\frac52 R</span><p>The block moves faster below the top and the inward component of weight is smaller there, so those points require a larger positive reaction. The top sets the limiting condition.</p>"
   },
   {
    "heading": "Self-check · An energy answer with an impossible contact force",
    "kind": "check",
    "body": "<p>Suppose the same block starts at <span class=\"fl-inline\">H=2.20R</span>. Energy conservation along the track predicts a positive kinetic energy at the top. Does it reach the top while following the track?</p>",
    "answer": "<p>At that height the assumed motion would give <span class=\"fl-inline\">v_{\\rm top}^2=2g(2.20R-2R)=0.40gR</span>. The required normal force would then be</p><span class=\"fl-display\">N=m(0.40g-g)=-0.60mg.</span><p>The track cannot exert that outward pull, so the block loses contact before reaching the top. The energy equation still holds during the subsequent free motion, but the circular constraint no longer applies.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Work done by gravity",
  "page": 14,
  "groups": [
   {
    "body": "<p>Uniform <i>mgh</i> is a near-surface approximation. Far from a spherical source mass <i>M</i>, Newtonian gravity on test mass <i>m</i> is</p><span class=\"fl-display\">\\mathbf F(r)=-\\frac{GMm}{r^2}\\hat{\\mathbf r}</span><p>For radial motion from <i>r<sub>1</sub></i> to <i>r<sub>2</sub></i>,</p><span class=\"fl-display\">W_g=\\int_{r_1}^{r_2}-\\frac{GMm}{r^2}\\,dr=GMm\\left(\\frac1{r_2}-\\frac1{r_1}\\right)</span><p>Because <span class=\"fl-inline\">W_g=T_2-T_1</span>,</p><span class=\"fl-display\">T_2-\\frac{GMm}{r_2}=T_1-\\frac{GMm}{r_1}</span><p>Choosing gravitational potential energy to approach zero at infinite separation gives</p><span class=\"fl-display\">U(r)=-\\frac{GMm}r</span><p>and</p><span class=\"fl-display\">W_g=U_1-U_2=-\\Delta U</span><p>Negative <i>U</i> does not mean \"negative stored stuff.\" It reflects the chosen zero at infinity: positive external work must be supplied to separate an initially bound pair to infinity with zero final speed.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-15-20.webp\" alt=\"mg · mg · mg · mg · Gravity&#x27;s work depends on vertical displacement, not ramp length\"></button><figcaption>Radial gravity does endpoint-dependent work; tangential displacement does none.</figcaption></figure>",
    "heading": "Inverse-square work and gravitational potential energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A spacecraft falls radially from rest at <span class=\"fl-inline\">r_1=2R_E</span> to <span class=\"fl-inline\">r_2=R_E</span>. Neglect the atmosphere and other bodies. Take <span class=\"fl-inline\">\\mu_E=GM_E=3.986\\times10^{14}\\,\\mathrm{m^3/s^2}</span> and <span class=\"fl-inline\">R_E=6.371\\times10^6\\,\\mathrm m</span>. Find the arrival speed.</p><p><b>Solution.</b> The gravitational potential per unit mass is <span class=\"fl-inline\">-\\mu_E/r</span>. Since the initial kinetic energy is zero, the initial potential energy equals the final sum.</p><span class=\"fl-display\">-\\frac{\\mu_E}{2R_E}=\\tfrac12v_2^2-\\frac{\\mu_E}{R_E}.</span><p>Move the final potential to the left to isolate the gain in kinetic energy per unit mass.</p><span class=\"fl-display\">\\frac12v_2^2=\\mu_E\\left(\\frac1{R_E}-\\frac1{2R_E}\\right)=\\frac{\\mu_E}{2R_E}</span><p>The speed is the positive square root after multiplying both sides by two.</p><span class=\"fl-display\">v_2=\\sqrt{\\frac{\\mu_E}{R_E}}=\\sqrt{\\frac{3.986\\times10^{14}}{6.371\\times10^6}}\\approx7.91\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>The speed happens to equal that of a circular orbit at the surface. The falling spacecraft moves radially while a circular orbit needs a tangential velocity. Both speeds are smaller than the surface escape speed of roughly <span class=\"fl-inline\">11.2\\,\\mathrm{km/s}</span>.</p>",
    "heading": "Worked example 6 - Falling between two radii",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>r=R+h</i> with <i>h≪ R</i>. The potential-energy difference from the surface is</p><span class=\"fl-display\">\\Delta U=GMm\\left(\\frac1R-\\frac1{R+h}\\right)</span><p>Using <i>1/(R+h)≈1/R-h/R<sup>2</sup></i>,</p><span class=\"fl-display\">\\Delta U\\approx\\frac{GMm}{R^2}h=mgh</span><p>where <i>g=GM/R<sup>2</sup></i>. Thus <i>mgh</i> and <i>-GMm/r</i> are not competing formulas. The first is the local linear approximation to the second, with a different reference zero.</p>",
    "heading": "Recovering mgh near a planet's surface",
    "major": true
   },
   {
    "body": "<p>At height <i>h=10.0 km</i> above Earth,</p><span class=\"fl-display\">\\frac{\\Delta U_{\\mathrm{exact}}}m=\\mu_E\\left(\\frac1{R_E}-\\frac1{R_E+h}\\right)=\\frac{\\mu_Eh}{R_E(R_E+h)}</span><p>The local approximation is <span class=\"fl-inline\">gh=\\mu_E h/R_E^2</span>. Their ratio is</p><span class=\"fl-display\">\\frac{\\Delta U_{\\mathrm{exact}}}{mgh}=\\frac{R_E}{R_E+h}=\\frac{6371}{6381}\\approx0.99843</span><p>The constant-<i>g</i> estimate is high by about <i>0.157%</i>.</p><p><b>Reasonableness check:</b> Ten kilometers is only about <i>0.157%</i> of Earth's radius, so a correction of the same order is expected.</p>",
    "heading": "Worked example 7 - Accuracy of the mgh approximation",
    "kind": "example"
   },
   {
    "body": "<p>Gravity from a fixed point mass is a central conservative force. Along a circular arc centered on <i>M</i>, <i>d</i><b><i>r</i></b> is perpendicular to <b><i>F</i></b>, so the work is zero. Along a radial segment, work depends only on the endpoint radii. Any loop built from alternating radial and circular pieces has cancelling radial endpoint terms:</p><span class=\"fl-display\">\\oint\\mathbf F_g\\cdot d\\mathbf r=0</span><p>The source then refines the argument for a smooth curve. Approximate it with many tiny radial-and-tangential notches. Over a sufficiently small element the force is nearly constant, and replacing two perpendicular steps by their diagonal does not change <b><i>F</i></b><i>·Δ</i><b><i>r</i></b>, because the dot product selects the same projection. In the limit, the work along an arbitrary path depends only on its endpoints.</p><p>Equivalent statements in a simply connected region are:</p><span class=\"fl-display\">W_{A\\to B}\\text{ is path independent}</span><span class=\"fl-display\">\\oint\\mathbf F\\cdot d\\mathbf r=0</span><span class=\"fl-display\">\\mathbf F=-\\nabla U</span><p>and, for a sufficiently smooth field,</p><span class=\"fl-display\">\\nabla\\times\\mathbf F=\\mathbf 0</span><p>The curl statement is a modern compact test, but global topology and singularities matter. A local zero curl does not automatically justify crossing an excluded singular point.</p>",
    "heading": "Path independence and closed gravitational loops",
    "major": true
   },
   {
    "body": "<p>In Cartesian coordinates,</p><span class=\"fl-display\">\\mathbf F=-\\nabla U=-\\frac{\\partial U}{\\partial x}\\hat{\\mathbf i}-\\frac{\\partial U}{\\partial y}\\hat{\\mathbf j}-\\frac{\\partial U}{\\partial z}\\hat{\\mathbf k}</span><p>This relationship follows from an infinitesimal conservative work:</p><span class=\"fl-display\">dW=\\mathbf F\\cdot d\\mathbf r=-dU</span><p>Since</p><span class=\"fl-display\">dU=\\frac{\\partial U}{\\partial x}\\,dx+\\frac{\\partial U}{\\partial y}\\,dy+\\frac{\\partial U}{\\partial z}\\,dz</span><p>matching coefficients gives the gradient rule. The force points in the direction of most rapid decrease of potential energy. It is perpendicular to equipotential surfaces because motion tangent to an equipotential has <i>dU=0</i> and hence receives zero conservative work.</p><p>For a central potential <i>U(r)</i>,</p><span class=\"fl-display\">\\mathbf F=-\\frac{dU}{dr}\\hat{\\mathbf r}</span><p>Applying this to <i>U=-GMm/r</i> gives</p><span class=\"fl-display\">\\frac{dU}{dr}=\\frac{GMm}{r^2},\\quad \\mathbf F=-\\frac{GMm}{r^2}\\hat{\\mathbf r}</span><p>confirming the inward sign. Applying it to <span class=\"fl-inline\">U_s=\\tfrac12kx^2</span> gives <i>F<sub>x</sub>=-kx</i>.</p>",
    "heading": "A Reading force from a multidimensional potential",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">U(x,y)=\\alpha x^2+\\beta y^2</span><p>with <i>α=3.0 J/m<sup>2</sup></i> and <i>β=5.0 J/m<sup>2</sup></i>. At <i>(x,y)=(2.0,-1.0) m</i>,</p><span class=\"fl-display\">\\mathbf F=-(2\\alpha x)\\hat{\\mathbf i}-(2\\beta y)\\hat{\\mathbf j}=(-12\\hat{\\mathbf i}+10\\hat{\\mathbf j})\\ \\mathrm N</span><p>The force magnitude is</p><span class=\"fl-display\">|\\mathbf F|=\\sqrt{12^2+10^2}\\approx15.6\\ \\mathrm N</span><p>If the instantaneous velocity is <i>(0.50,0.20) m/s</i>, power is</p><span class=\"fl-display\">\\mathcal P=\\mathbf F\\cdot \\mathbf v=(-12)(0.50)+(10)(0.20)=-4.0\\ \\mathrm W</span><p><b>Interpretation:</b> Kinetic energy is decreasing at <i>4.0 J/s</i>, while potential energy increases at the same rate.</p><p><b>Reasonableness check:</b> The force points generally back toward the potential minimum at the origin.</p>",
    "heading": "Worked example 8A - Force from a two-dimensional potential",
    "kind": "example"
   },
   {
    "body": "<p>A position-dependent force in two dimensions can do net work on a closed path. Consider</p><span class=\"fl-display\">\\mathbf F=(-Cy)\\hat{\\mathbf i}+(Cx)\\hat{\\mathbf j}</span><p>Parameterize a counterclockwise circle by <span class=\"fl-inline\">\\mathbf r=R(\\cos\\theta,\\sin\\theta)</span>. The two components of the force are <span class=\"fl-inline\">CR(-\\sin\\theta,\\cos\\theta)</span>. The differential displacement has the same angular factors, giving</p><span class=\"fl-display\">d\\mathbf r=R(-\\sin\\theta,\\cos\\theta)\\,d\\theta</span><span class=\"fl-display\">\\mathbf F\\cdot d\\mathbf r=CR^2\\,d\\theta.</span><p>Integrate from zero to <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">\\oint\\mathbf F\\cdot d\\mathbf r=2\\pi CR^2</span><p>For <span class=\"fl-inline\">R&gt;0</span> and <span class=\"fl-inline\">C\\ne0</span>, the result is nonzero. Reversing the traversal reverses its sign. A single-valued potential <span class=\"fl-inline\">U</span> would give zero total change on returning to the starting point, so this field cannot equal <span class=\"fl-inline\">-\\nabla U</span> throughout the plane.</p>",
    "heading": "A position-dependent force with nonzero circulation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> mass moves from radius <span class=\"fl-inline\">3R</span> to <span class=\"fl-inline\">2R</span> around a fixed mass <span class=\"fl-inline\">M</span>. Compare a direct radial path with a path including circular arcs at the initial and final radii.</p><p><b>Solution.</b> Radial gravity is perpendicular to the tangent at each point of either arc. Only the radial segment contributes. Subtract final gravitational energy from initial gravitational energy. For the two paths we get the same work,</p><span class=\"fl-display\">W_g=GMm\\left(\\frac1{2R}-\\frac1{3R}\\right)=\\frac{GMm}{6R}.</span><p>Substituting <span class=\"fl-inline\">m=2.0\\,\\mathrm{kg}</span> gives</p><span class=\"fl-display\">W_g=\\frac{GM}{3R}(1.0\\,\\mathrm{kg}).</span><p>Moving inward gives <span class=\"fl-inline\">\\Delta U&lt;0</span> and <span class=\"fl-inline\">W_g&gt;0</span> regardless of the lengths of the arcs.</p>",
    "heading": "Worked example 8 - Two paths, one gravitational work",
    "kind": "example"
   },
   {
    "body": "<p>For a Hooke's-law force</p><span class=\"fl-display\">F_x=-kx</span><p>work done by the spring from <i>x<sub>1</sub></i> to <i>x<sub>2</sub></i> is</p><span class=\"fl-display\">W_s=\\int_{x_1}^{x_2}-kx\\,dx=\\frac12kx_1^2-\\frac12kx_2^2</span><p>Therefore</p><span class=\"fl-display\">U_s(x)=\\frac12kx^2</span><p>when <i>U<sub>s</sub>=0</i> at equilibrium <i>x=0</i>. In an ideal mass-spring oscillator,</p><span class=\"fl-display\">\\frac12mv^2+\\frac12kx^2=E</span><p>is constant. At turning points <i>v=0</i>, so all mechanical energy is spring potential. At equilibrium <i>x=0</i>, speed is maximal and all mechanical energy is kinetic.</p>",
    "heading": "Spring potential energy",
    "major": true
   },
   {
    "body": "<p>A <i>0.80 kg</i> block on a frictionless surface is attached to a spring of constant <i>k=200 N/m</i>. It is released from rest at amplitude <i>A=0.15 m</i>. Find its speed at <i>x=0.090 m</i>.</p><span class=\"fl-display\">\\frac12kA^2=\\frac12mv^2+\\frac12kx^2</span><p>Thus</p><span class=\"fl-display\">v=\\sqrt{\\frac km(A^2-x^2)}=\\sqrt{\\frac{200}{0.80}(0.15^2-0.090^2)}\\approx1.90\\ \\mathrm{m\\,s^{-1}}</span><p><b>Reasonableness check:</b> The maximum speed at <i>x=0</i> is <i>A√(k/m)=2.37 m/s</i>, so the intermediate speed is plausible.</p>",
    "heading": "Worked example 9 - Spring speed at an intermediate position",
    "kind": "example"
   },
   {
    "body": "<p>For motion around a fixed spherical mass,</p><span class=\"fl-display\">E=\\frac12mv^2-\\frac{GMm}r</span><p>Dividing by test mass defines specific mechanical energy,</p><span class=\"fl-display\">\\varepsilon=\\frac Em=\\frac12v^2-\\frac{GM}r</span><p>measured in <i>J/kg=m<sup>2</sup>/s<sup>2</sup></i>. Specific energy is convenient because ideal gravitational acceleration does not depend on test mass. It should not be confused with gravitational potential <i>Φ=-GM/r</i>: <i>ε</i> includes kinetic energy per mass as well as potential per mass. Two spacecraft at the same position can have the same <i>Φ</i> but different <i>ε</i> because their speeds differ.</p><p>The cancellation of test mass assumes it is dynamically negligible relative to the source. For two comparable bodies, the system energy still has the pair term <i>-Gm<sub>1</sub>m<sub>2</sub>/r</i>, but both kinetic energies must be included. Using \"per unit satellite mass\" while holding the central body fixed is then only an approximation.</p><p>At the same radius, the same total energy implies the same speed magnitude regardless of direction. This is why a path can be altered by ideal frictionless constraints without changing the speed when the object returns to the same radius.</p><p>For a circular orbit, <i>v<sub>c</sub><sup>2</sup>=GM/r</i>, so</p><span class=\"fl-display\">E_{\\mathrm{circ}}=\\frac12m\\frac{GM}r-\\frac{GMm}r=-\\frac{GMm}{2r}</span><p>Escape with zero speed at infinity requires <i>E=0</i>, giving</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}r}=\\sqrt2\\,v_c</span><p>Energy is also a diagnostic for numerical integration. In an ideal conservative simulation, computed <i>E</i> should stay constant. A systematic drift may reveal a time step that is too large, a nonsymplectic method over long intervals, arithmetic error, or an incorrect force. Small bounded fluctuations can still arise from discretization; conservation should be compared with the intended accuracy.</p>",
    "heading": "Orbit energy, escape, and numerical checks",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At one radius <span class=\"fl-inline\">r</span>, take <span class=\"fl-inline\">\\mu/r=4.00\\times10^7\\,\\mathrm{m^2/s^2}</span> with <span class=\"fl-inline\">\\mu=GM</span>. Compare the speeds and energies of a circular orbit and a marginal escape trajectory.</p><p><b>Solution.</b> For a circular orbit the centripetal acceleration <span class=\"fl-inline\">v_c^2/r</span> equals <span class=\"fl-inline\">\\mu/r^2</span>. Solving for speed gives</p><span class=\"fl-display\">v_c=\\sqrt{\\frac\\mu r}\\approx6.32\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>For escape with vanishing speed at infinity, the kinetic energy per unit mass must offset the entire magnitude of the local potential, so <span class=\"fl-inline\">v_{\\rm esc}^2/2=\\mu/r</span>.</p><span class=\"fl-display\">v_{\\mathrm{esc}}=\\sqrt2\\,v_c\\approx8.94\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>The circular orbit instead has only half that kinetic energy per unit mass. Add the potential <span class=\"fl-inline\">-\\mu/r</span> to find</p><span class=\"fl-display\">\\varepsilon_{\\mathrm{circ}}=-\\frac\\mu{2r}=-2.00\\times10^7\\ \\mathrm{J/kg}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-19-20.webp\" alt=\"Gravitational potential energy approaches the dashed zero-energy line from below with increasing radius.\"></button><figcaption>Read the dashed line as zero. At any finite radius <span class=\"fl-inline\">U=-GMm/r</span> is negative for both bound and escaping trajectories. The sign of <span class=\"fl-inline\">K+U</span> distinguishes them.</figcaption></figure><p>At this radius both spacecraft have potential energy per unit mass <span class=\"fl-inline\">-4.00\\times10^7\\,\\mathrm{J/kg}</span>. Only the circular one has negative <b>total</b> energy. The escaping one reaches exactly the zero-energy threshold.</p>",
    "heading": "Worked example 10 - Circular orbit and escape at one radius",
    "kind": "example"
   },
   {
    "body": "<p>In one-dimensional conservative motion, the kinetic energy sets a first test of where a particle can go.</p><span class=\"fl-display\">T=E-U(x)\\ge0</span><p>Positions with <span class=\"fl-inline\">U(x)&gt;E</span> are excluded. Where <span class=\"fl-inline\">U(x)=E</span>, the speed is zero. To decide whether the particle actually reverses direction there, look at the slope of the potential.</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}</span><p>At an ordinary turning point <span class=\"fl-inline\">x_t</span>, the slope is nonzero. The acceleration points back into the allowed region. The velocity changes sign as the particle passes through rest, while the acceleration can keep the same sign throughout the turn.</p><p>If the slope vanishes as well, a particle placed exactly at rest there stays in equilibrium. A trajectory with just enough energy to reach the top of a smooth barrier may take an infinite time to approach it.</p><p><b>Small oscillations.</b> At a stationary point <span class=\"fl-inline\">x_0</span> of a smooth potential, the linear term in the Taylor expansion vanishes. When the curvature is nonzero, the leading change is quadratic.</p><span class=\"fl-display\">U(x)\\approx U(x_0)+\\frac12U''(x_0)(x-x_0)^2</span><p>Positive curvature gives a restoring force <span class=\"fl-inline\">F_x\\simeq-U''(x_0)(x-x_0)</span>. This is Hooke's law with spring constant <span class=\"fl-inline\">U''(x_0)</span>. Negative curvature gives an unstable maximum, where a small displacement pushes the particle farther away. Zero curvature calls for another test. For example, <span class=\"fl-inline\">U=ax^4</span> with <span class=\"fl-inline\">a&gt;0</span> has a stable minimum at the origin because the potential rises on both sides.</p>",
    "heading": "Energy landscapes and turning points",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> particle has total energy <span class=\"fl-inline\">E=4.0\\,\\mathrm J</span> in the potential</p><span class=\"fl-display\">U(x)=ax^4</span><p>where <span class=\"fl-inline\">a=2.0\\,\\mathrm{J/m^4}</span>. Find the turning points and the speed at <span class=\"fl-inline\">x=1.00\\,\\mathrm m</span>.</p><p><b>Solution.</b> At either end of the allowed interval the kinetic energy falls to zero. Solve for both real roots.</p><span class=\"fl-display\">ax^4=E</span><span class=\"fl-display\">x=\\pm\\left(\\frac Ea\\right)^{1/4}=\\pm(2.0)^{1/4}\\approx\\pm1.19\\ \\mathrm m</span><p>The force <span class=\"fl-inline\">-4ax^3</span> is nonzero at each root and points back toward the origin. Both endpoints are ordinary turns.</p><p>At <span class=\"fl-inline\">x=1.00\\,\\mathrm m</span> subtract the stored potential energy to find the kinetic energy.</p><span class=\"fl-display\">T=E-U=4.0-2.0=2.0\\ \\mathrm J</span><p>Its positive value agrees with the position lying between the turns. Take the positive root for speed.</p><span class=\"fl-display\">v=\\sqrt{\\frac{2T}m}=2.0\\ \\mathrm{m\\,s^{-1}}</span><p>The velocity there may have either sign depending on which way the particle is moving.</p>",
    "heading": "Worked example 10A - Turning points in a quartic well",
    "kind": "example"
   },
   {
    "body": "<p>A planet is at the same radius on two possible trajectories but has different velocity directions. If its speed magnitudes are equal, are its total mechanical energies equal?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. In a central gravitational potential, <i>U</i> depends only on radius and <i>T</i> depends only on speed magnitude. Direction affects angular momentum and future path, but not energy at that instant.</p>"
   },
   {
    "body": "<p>Can potential energy be negative while kinetic energy is positive?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. With <i>U(∞)=0</i>, attractive gravitational potential energy is negative. A bound orbit can have <i>T&gt;0</i>, <i>U&lt;0</i>, and total <i>E&lt;0</i>.</p>"
   },
   {
    "heading": "Worked example 10B - Does a particle reach the top of the barrier?",
    "kind": "example",
    "body": "<p>Near a hilltop take <span class=\"fl-inline\">U(x)=-kx^2/2</span>, with <span class=\"fl-inline\">k=4.0\\,\\mathrm{N/m}</span>. A <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> particle starts at <span class=\"fl-inline\">x_0=0.50\\,\\mathrm m</span> with <span class=\"fl-inline\">v_0=-1.0\\,\\mathrm{m/s}</span>. How long does it take to reach <span class=\"fl-inline\">x=0.050\\,\\mathrm m</span>? Does it reverse at the origin?</p><p><b>Solution.</b> Initially <span class=\"fl-inline\">T=0.50\\,\\mathrm J</span> and <span class=\"fl-inline\">U=-0.50\\,\\mathrm J</span>. Thus <span class=\"fl-inline\">E=0</span>, equal to the potential at the top. On the incoming branch <span class=\"fl-inline\">x&gt;0</span> and <span class=\"fl-inline\">v&lt;0</span>, so energy conservation gives</p><span class=\"fl-display\">\\tfrac12 mv^2=\\tfrac12 kx^2</span><span class=\"fl-display\">\\frac{dx}{dt}=-\\sqrt{k/m}\\,x.</span><p>Writing <span class=\"fl-inline\">\\omega=\\sqrt{k/m}=2.0\\,\\mathrm{s^{-1}}</span>, separate variables and integrate.</p><span class=\"fl-display\">\\ln(x/x_0)=-\\omega t</span><span class=\"fl-display\">t=\\frac{\\ln 10}{\\omega}\\simeq1.15\\,\\mathrm s.</span><p>Each further tenfold reduction takes another <span class=\"fl-inline\">1.15\\,\\mathrm s</span>. The solution <span class=\"fl-inline\">x=x_0e^{-\\omega t}</span> remains positive at every finite time. The origin satisfies <span class=\"fl-inline\">U=E</span>, yet the incoming particle never reaches it to turn around.</p>"
   },
   {
    "heading": "Self-check - A flat bottom and two steep sides",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">U(x)=ax^4</span> with <span class=\"fl-inline\">a&gt;0</span>, a particle is released from rest at <span class=\"fl-inline\">x=b&gt;0</span>. Is the origin stable even though <span class=\"fl-inline\">U''(0)=0</span>? Where does the particle next reverse direction?</p>",
    "answer": "<p><b>Answer.</b> The force <span class=\"fl-inline\">F_x=-4ax^3</span> points toward the origin from both sides, so the minimum is stable. The release energy is <span class=\"fl-inline\">ab^4</span>. At <span class=\"fl-inline\">x=0</span> all that energy is kinetic, and the particle crosses with speed <span class=\"fl-inline\">b^2\\sqrt{2a/m}</span>. The other root of <span class=\"fl-inline\">ax^4=ab^4</span> is <span class=\"fl-inline\">x=-b</span>. There the positive force brings the leftward motion to a stop and starts the return.</p>"
   },
   {
    "heading": "Self-check · Can a spacecraft escape from negative potential?",
    "kind": "check",
    "body": "<p>At the radius in Worked Example 10 a spacecraft moves radially outward at <span class=\"fl-inline\">10.0\\,\\mathrm{km/s}</span>. What is its total energy per unit mass? With no thrust or drag, what speed remains at infinity?</p>",
    "answer": "<p>Convert the launch speed to <span class=\"fl-inline\">1.00\\times10^4\\,\\mathrm{m/s}</span>. Its kinetic energy per unit mass is <span class=\"fl-inline\">5.00\\times10^7\\,\\mathrm{J/kg}</span>. The negative potential removes only part of this amount.</p><span class=\"fl-display\">\\varepsilon=(5.00-4.00)\\times10^7\\,\\mathrm{J/kg}</span><span class=\"fl-display\">=1.00\\times10^7\\,\\mathrm{J/kg}.</span><p>The positive remainder is all kinetic at infinity. Thus <span class=\"fl-inline\">v_\\infty=\\sqrt{2\\varepsilon}\\simeq4.47\\,\\mathrm{km/s}</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Summation of energy",
  "page": 24,
  "groups": [
   {
    "body": "<p>For <span class=\"fl-inline\">N</span> particles interacting by Newtonian gravity, let <span class=\"fl-inline\">m_i</span>, <span class=\"fl-inline\">\\mathbf r_i</span> and <span class=\"fl-inline\">\\mathbf v_i</span> denote mass, position and velocity. First calculate the distance between the two members of each pair.</p><span class=\"fl-display\">r_{ij}=|\\mathbf r_i-\\mathbf r_j|</span><p>Kinetic energy contains one term for each particle in the chosen frame.</p><span class=\"fl-display\">T=\\sum_{i=1}^N\\frac12m_iv_i^2</span><p>Potential energy contains one term per unordered pair. Set the reference to zero when all separations become infinite.</p><span class=\"fl-display\">U=-\\sum_{i&lt;j}\\frac{Gm_im_j}{r_{ij}}</span><p>The restriction <span class=\"fl-inline\">i&lt;j</span> counts each pair once. If we sum over all <span class=\"fl-inline\">i\\ne j</span>, then both <span class=\"fl-inline\">(i,j)</span> and <span class=\"fl-inline\">(j,i)</span> occur. Dividing that sum by two removes the duplicate contributions.</p><span class=\"fl-display\">U=-\\frac12\\sum_i\\sum_{j\\ne i}\\frac{Gm_im_j}{r_{ij}}</span><p>The total mechanical energy is</p><span class=\"fl-display\">E=\\sum_i\\frac12m_iv_i^2-\\sum_{i&lt;j}\\frac{Gm_im_j}{r_{ij}}</span><p>This quantity is constant for an isolated system of point masses interacting only by Newtonian gravity. Giving every mass its own full share of the pair potential would overcount the interactions.</p>",
    "heading": "Many particles and one total",
    "major": true
   },
   {
    "body": "<p>Differentiate the kinetic energy:</p><span class=\"fl-display\">\\frac{dT}{dt}=\\sum_i m_i\\frac{d\\mathbf v_i}{dt}\\cdot \\mathbf v_i=\\sum_i\\mathbf F_i\\cdot \\mathbf v_i</span><p>The gravitational force on <i>i</i> is the sum of pair forces:</p><span class=\"fl-display\">\\mathbf F_i=-\\sum_{j\\ne i}\\frac{Gm_im_j}{r_{ij}^3}(\\mathbf r_i-\\mathbf r_j)</span><p>For one pair <i>i,j</i>, the combined power delivered to its two particles is</p><span class=\"fl-display\">\\mathbf F_{j\\to i}\\cdot \\mathbf v_i+\\mathbf F_{i\\to j}\\cdot \\mathbf v_j=\\mathbf F_{j\\to i}\\cdot (\\mathbf v_i-\\mathbf v_j)</span><p>The separation rate is</p><span class=\"fl-display\">\\frac{dr_{ij}}{dt}=\\frac{\\mathbf r_i-\\mathbf r_j}{r_{ij}}\\cdot (\\mathbf v_i-\\mathbf v_j)</span><p>Substitution shows that the pair's kinetic-energy rate contribution is</p><span class=\"fl-display\">-\\frac{Gm_im_j}{r_{ij}^2}\\frac{dr_{ij}}{dt}=-\\frac{d}{dt}\\left(-\\frac{Gm_im_j}{r_{ij}}\\right)</span><p>Adding over pairs gives</p><span class=\"fl-display\">\\frac{dT}{dt}=-\\frac{dU}{dt}</span><p>and therefore</p><span class=\"fl-display\">\\frac d{dt}(T+U)=0</span><p>This proof makes the bookkeeping transparent: an ordered force sum contains two contributions per pair because a pair acts on two particles, whereas the potential-energy sum contains one stored interaction energy per pair.</p>",
    "heading": "Why the pair sum is conserved",
    "major": true
   },
   {
    "body": "<p>There is a second way to understand the pair sum. Imagine all particles initially separated infinitely far apart and at rest, so every pair potential is assigned zero. Bring particle 1 into its final position; no other particle is present, so no gravitational assembly work is associated with it. Bring particle 2 from infinity; the configuration gains</p><span class=\"fl-display\">U_{12}=-\\frac{Gm_1m_2}{r_{12}}</span><p>Bring particle 3. Because gravity superposes, its interaction energy is the sum</p><span class=\"fl-display\">U_{13}+U_{23}</span><p>Continue particle by particle. Every new arrival creates one interaction with each already placed particle, so each unordered pair appears exactly once. The final assembly energy is independent of arrival order because the gravitational force is conservative.</p><p>The negative sign means energy is released as the configuration assembles under attraction. To build the same configuration quasistatically, an external agent typically removes energy. To disperse a bound configuration to infinity, positive work at least equal to the binding-energy magnitude must be supplied, provided the final constituents have zero kinetic energy.</p>",
    "heading": "Assembly from infinity",
    "major": true
   },
   {
    "body": "<p>Three identical masses <i>m</i> occupy the vertices of an equilateral triangle of side <i>a</i>. There are</p><span class=\"fl-display\">{}^3C_2=3</span><p>unordered pairs, each with energy <i>-Gm<sup>2</sup>/a</i>. Therefore</p><span class=\"fl-display\">U=-\\frac{3Gm^2}a</span><p>If all three are initially at rest, <i>E=U&lt;0</i>.</p><p><b>Interpretation:</b> Writing <i>-6Gm<sup>2</sup>/a</i> would double-count ordered pairs.</p><p><b>Reasonableness check:</b> Three objects create exactly the three connections <i>12</i>, <i>13</i>, and <i>23</i>.</p>",
    "heading": "Worked example 11 - Three masses at an equilateral triangle",
    "kind": "example"
   },
   {
    "body": "<p>Masses <i>m<sub>1</sub>=2.0 kg</i>, <i>m<sub>2</sub>=3.0 kg</i>, and <i>m<sub>3</sub>=5.0 kg</i> have separations <i>r<sub>12</sub>=1.0 m</i>, <i>r<sub>13</sub>=2.0 m</i>, and <i>r<sub>23</sub>=2.5 m</i>. First check that these distances form a triangle. The third separation must be between 1.0 m and 3.0 m for a nondegenerate triangle. A value of 4.0 m would put the two endpoints farther apart than a path between them via mass 1. Now count each pair once.</p><span class=\"fl-display\">U=-G\\Big(\\frac{(2.0)(3.0)}{1.0}+\\frac{(2.0)(5.0)}{2.0}+\\frac{(3.0)(5.0)}{2.5}\\Big)</span><p>The bracket is</p><span class=\"fl-display\">6.0+5.0+6.0=17.0\\ \\mathrm{kg^2/m}</span><p>Thus</p><span class=\"fl-display\">U=-(6.67430\\times10^{-11})(17.0)\\ \\mathrm J\\approx-1.13\\times10^{-9}\\ \\mathrm J</span><p><b>Interpretation:</b> The small value reflects laboratory-scale masses; gravity is extremely weak at this scale.</p><p><b>Reasonableness check:</b> All pair terms are negative because every gravitational interaction is attractive and the zero is at infinite separation.</p>",
    "heading": "Worked example 12 - Unequal three-body configuration",
    "kind": "example"
   },
   {
    "body": "<p>Mechanical energy can change even when the total energy is constant. When gravitating bodies collide and deform, a possible division into distinct contributions is</p><span class=\"fl-display\">E_{\\mathrm{total}}=T+U_g+E_{\\mathrm{thermal}}+E_{\\mathrm{deformation}}+E_{\\mathrm{radiation}}+\\cdots</span><p>For an isolated system this complete sum remains constant. If radiation leaves a boundary around the matter, subtract that outgoing energy from the energy inside. If a thruster operates, include the changing chemical energy and account for energy carried away in the exhaust.</p><p>The potential <span class=\"fl-inline\">-Gm_1m_2/r</span> belongs to the configuration of the two masses. Assigning that whole amount to each mass separately would count it twice.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-25-22.webp\" alt=\"Gravitational energy becomes motion, spring compression and finally thermal energy.\"></button><figcaption>A descending cart can compress a spring. When damping brings the cart to rest at the relaxed spring position, the energy has passed into microscopic motion in the cart and track.</figcaption></figure>",
    "heading": "Energy transfers and the system boundary",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A cloud's gravitational potential energy changes from <span class=\"fl-inline\">-2.0\\times10^{30}\\,\\mathrm J</span> to <span class=\"fl-inline\">-7.0\\times10^{30}\\,\\mathrm J</span>. Its bulk kinetic energy increases by <span class=\"fl-inline\">1.5\\times10^{30}\\,\\mathrm J</span>. Neglect radiation and other transfers. Find the increase in the cloud's internal energy.</p><p><b>Solution.</b> Subtract the initial gravitational energy from the final value. It becomes more negative as the cloud contracts.</p><span class=\"fl-display\">\\Delta U=-5.0\\times10^{30}\\ \\mathrm J,\\quad \\Delta T=+1.5\\times10^{30}\\ \\mathrm J</span><p>Only part of the released energy appears in the bulk motion. The three changes must sum to zero, so the remaining energy goes into the cloud's microscopic degrees of freedom.</p><span class=\"fl-display\">\\Delta E_{\\mathrm{internal}}=-(\\Delta T+\\Delta U)=-[(+1.5)+(-5.0)]\\times10^{30}\\ \\mathrm J=+3.5\\times10^{30}\\ \\mathrm J</span><p>The increases add to <span class=\"fl-inline\">(1.5+3.5)\\times10^{30}\\,\\mathrm J</span>, which is exactly the energy released. If some energy had escaped as radiation while the two given changes stayed fixed, the internal increase would be smaller.</p>",
    "heading": "Worked example 13 - Collapse with thermal conversion",
    "kind": "example"
   },
   {
    "body": "<p>When nonconservative external agents act, one convenient balance is</p><span class=\"fl-display\">\\Delta(T+U)=W_{\\text{external, nonconservative}}</span><p>if the system's relevant internal thermal and chemical changes are either absent or placed on the right as transfers. A more explicit accounting is</p><span class=\"fl-display\">\\begin{aligned}\\Delta E_{\\mathrm{system}}&amp;=W_{\\mathrm{ext}}+Q_{\\mathrm{in}}\\\\&amp;\\quad+E_{\\mathrm{matter,in}}-E_{\\mathrm{matter,out}}\\\\&amp;\\quad+E_{\\mathrm{radiation,in}}-E_{\\mathrm{radiation,out}}\\end{aligned}</span><p>The particular labels depend on course level, but the principle is stable: conservation is not \"initial mechanical energy equals final mechanical energy\" regardless of circumstances. It is a balance for a declared boundary with a complete set of stores and transfers.</p>",
    "heading": "External work and generalized bookkeeping",
    "major": true
   },
   {
    "body": "<p>Potential energy is defined up to an additive constant. For a single conservative coordinate, replacing <i>U</i> by <i>U+C</i> changes neither <i>-∇ U</i> nor any energy difference. In a fixed-<i>N</i> many-body system, adding the same constant to each pair changes total <i>U</i> by <i>C N(N-1)/2</i>, again a constant that does not affect motion.</p><p>Care is needed when particle number changes or when comparing reaction channels: reference conventions must be consistent across the compared states, and rest energy or binding energy of newly identified composites may matter. Within this Newtonian chapter, particle masses and identities are fixed, so the standard zero at infinite separation is unambiguous and especially convenient.</p><p>The pair potential also assumes instantaneous Newtonian interaction. In a relativistic field theory, energy resides in fields and propagates locally. The Newtonian pair sum is an accurate low-speed, weak-field approximation for the systems considered, not the universal microscopic form of gravitational energy.</p>",
    "heading": "Reference shifts and pair potentials",
    "major": true
   },
   {
    "body": "<p>Energy formulas should be challenged before they are trusted. For gravitational pair energy,</p><span class=\"fl-display\">\\left[\\frac{Gm_im_j}r\\right]=\\frac{\\mathrm{m^3}}{\\mathrm{kg\\,s^2}}\\frac{\\mathrm{kg^2}}{\\mathrm m}=\\mathrm{kg\\,m^2/s^2}=\\mathrm J</span><p>As <i>r→∞</i>, <span class=\"fl-inline\">-Gm_i m_j/r\\to0</span>, matching the chosen reference. As <i>r</i> decreases, the value becomes more negative, so attractive assembly releases energy. If either mass tends to zero, the pair contribution tends to zero. These checks expose a missing mass, wrong power of distance, or wrong sign.</p><p>For a calculated speed from <i>T=E-U</i>, the requirement <i>E-U≥0</i> identifies allowed motion. A negative value under the square root is not an invitation to discard a sign; it means the proposed state is inaccessible with the stated total energy or that the model inventory is incomplete. Conservation laws are therefore diagnostic as well as computational.</p><p>A final scale check compares a result with nearby energies. At laboratory scales, mutual gravity between kilogram masses separated by meters is roughly <i>10<sup>−10</sup> J</i>, usually negligible beside terrestrial weight, springs, or friction. For planetary masses, the same formula becomes enormous. A correct equation can still describe an irrelevant interaction, so modeling judgment must accompany algebra.</p>",
    "heading": "Dimensional and limiting-case checks",
    "major": true
   },
   {
    "body": "<p>Four particles interact gravitationally. How many terms belong in the unordered pair-potential sum?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>Label the particles 1 through 4. Particle 1 contributes pairs 12, 13 and 14. Particle 2 adds 23 and 24. Only 34 remains. That gives <span class=\"fl-inline\">3+2+1=6</span> distinct terms. Counting every particle’s three neighbors would count each interaction twice, so the general count is <span class=\"fl-inline\">N(N-1)/2</span>.</p>"
   },
   {
    "heading": "Worked Example 13A · A cart, a spring and a damper",
    "kind": "example",
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> cart descends from rest through <span class=\"fl-inline\">0.80\\,\\mathrm m</span> and engages a relaxed spring of stiffness <span class=\"fl-inline\">400\\,\\mathrm{N/m}</span> on the level track. Take <span class=\"fl-inline\">g=10\\,\\mathrm{m/s^2}</span> and neglect friction and wheel inertia. A damper switches on at maximum compression. Find that compression and the eventual thermal energy increase when the cart settles with the spring relaxed.</p><p><b>Solution.</b> By the time the cart reaches the spring it has gained <span class=\"fl-inline\">mgh=8.0\\,\\mathrm J</span> of kinetic energy. At the first stop the same amount is stored in the spring because the damper has yet to act.</p><span class=\"fl-display\">\\tfrac12kx_{\\rm max}^2=mgh</span><span class=\"fl-display\">x_{\\rm max}=\\sqrt{\\frac{2mgh}{k}}=0.20\\,\\mathrm m.</span><p>After the damper engages, each oscillation leaves less mechanical energy. At final rest both the spring energy and kinetic energy are zero. In the absence of outward transfers the damper and surrounding parts have gained <span class=\"fl-inline\">8.0\\,\\mathrm J</span> internally. The kinetic and spring energies were successive forms of the same eight joules.</p>"
   },
   {
    "heading": "Self-check · Energy dissipated before compression",
    "kind": "check",
    "body": "<p>The cart in Worked Example 13A now loses <span class=\"fl-inline\">3.5\\,\\mathrm J</span> to a rough patch <b>before</b> reaching the spring. How far does it compress the spring? How much energy does the damper eventually dissipate?</p>",
    "answer": "<p>Subtract the frictional transfer first. The cart delivers <span class=\"fl-inline\">8.0-3.5=4.5\\,\\mathrm J</span> to the spring.</p><span class=\"fl-display\">x_{\\rm max}=\\sqrt{\\frac{2(4.5\\,\\mathrm J)}{400\\,\\mathrm{N/m}}}</span><span class=\"fl-display\">=0.15\\,\\mathrm m.</span><p>The damper dissipates <span class=\"fl-inline\">4.5\\,\\mathrm J</span>. Together the rough patch and damper still account for all <span class=\"fl-inline\">8.0\\,\\mathrm J</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Gravitational field of large objects",
  "page": 30,
  "groups": [
   {
    "body": "<p>For an extended body with density <i>ρ(</i><b><i>r</i></b><i>')</i>, a small source element <i>dm=ρ(</i><b><i>r</i></b><i>') d<sup>3</sup>r'</i> contributes gravitational potential</p><span class=\"fl-display\">d\\Phi=-\\frac{G\\,dm}{|\\mathbf r-\\mathbf r'|}</span><p>Potentials add as scalars:</p><span class=\"fl-display\">\\Phi(\\mathbf r)=-G\\int\\frac{\\rho(\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><p>The gravitational field is then</p><span class=\"fl-display\">\\mathbf g=-\\nabla\\Phi</span><p>Direct field integration requires vector components; potential integration often avoids angle bookkeeping and is the source lecture's chosen route for the spherical shell.</p>",
    "heading": "From particles to continuous mass",
    "major": true
   },
   {
    "body": "<p>Consider an ideal infinite sheet with surface mass density <i>σ<sub>m</sub></i>. At a point a perpendicular distance <i>a</i> from the sheet, symmetry cancels components parallel to the sheet. Divide the sheet into rings of radius <i>ρ</i> and width <i>dρ</i> centered below the point. Ring mass is</p><span class=\"fl-display\">dm=2\\pi\\rho\\sigma_m\\,d\\rho</span><p>Its perpendicular field component is</p><span class=\"fl-display\">dg_\\perp=-G\\frac{dm}{r^2}\\frac ar=-2\\pi G\\sigma_m a\\frac{\\rho\\,d\\rho}{(\\rho^2+a^2)^{3/2}}</span><p>where <i>r<sup>2</sup>=ρ<sup>2</sup>+a<sup>2</sup></i>. Letting <i>r dr=ρ dρ</i>,</p><span class=\"fl-display\">g_\\perp=-2\\pi G\\sigma_m a\\int_a^\\infty\\frac{dr}{r^2}=-2\\pi G\\sigma_m</span><p>The magnitude</p><span class=\"fl-display\">g=2\\pi G\\sigma_m</span><p>is independent of distance. The inverse-square weakening of each element is exactly offset by the increasing amount of sheet intercepted in a fixed cone. Crossing the sheet reverses the field direction.</p><p>Because the field magnitude is constant on either side, the potential difference between two points on the same side is linear in perpendicular distance:</p><span class=\"fl-display\">\\Phi(x_2)-\\Phi(x_1)=2\\pi G\\sigma_m(x_2-x_1)</span><p>when <i>x&gt;0</i> is measured away from the sheet. Unlike the point-mass potential, an infinite sheet's potential cannot be assigned zero at infinity: a constant nonzero field integrated over infinite distance gives an unbounded potential difference. One instead chooses a finite reference such as <i>Φ(0)=0</i>, leading to</p><span class=\"fl-display\">\\Phi(x)=2\\pi G\\sigma_m|x|</span><p>This is another reminder that the zero of potential is conventional but must be compatible with the source geometry.</p>",
    "heading": "Infinite uniform plane sheet",
    "major": true
   },
   {
    "body": "<p>An ideal sheet has <i>σ<sub>m</sub>=8.0×10<sup>8</sup> kg/m<sup>2</sup></i>. Its field magnitude is</p><span class=\"fl-display\">g=2\\pi(6.67430\\times10^{-11})(8.0\\times10^8)\\approx0.335\\ \\mathrm{m\\,s^{-2}}</span><p>A <i>3.0 kg</i> test mass experiences</p><span class=\"fl-display\">F=mg\\approx(3.0)(0.33549)\\approx1.01\\ \\mathrm N</span><p>toward the sheet, whether it is <i>1 m</i> or <i>10 m</i> away within the infinite-sheet idealization.</p><p><b>Limitation:</b> Any real sheet is finite, so the constant-field approximation works only when distance from the sheet and observation region are small compared with its lateral dimensions.</p>",
    "heading": "Worked example 14 - Field of an ideal mass sheet",
    "kind": "example"
   },
   {
    "body": "<p>The mathematical superposition resembles electrostatics. An isolated infinite sheet of charge with surface charge density <i>σ<sub>q</sub></i> produces</p><span class=\"fl-display\">E=\\frac{|\\sigma_q|}{2\\epsilon_0}</span><p>on either side. Two oppositely charged ideal sheets give zero field outside and</p><span class=\"fl-display\">E=\\frac{\\sigma_q}{\\epsilon_0}</span><p>between them. Gravity differs physically because ordinary mass has one sign and always attracts; charge can be positive or negative.</p><p>The analogy is useful but limited. The chapter's gravitational derivations are Newtonian and static. Electromagnetic fields have their own energy and momentum and obey relativistic field equations.</p>",
    "heading": "Electrical analogy",
    "major": true
   },
   {
    "body": "<p>Take a uniform thin shell of radius <i>a</i>, total mass <i>M</i>, and surface density</p><span class=\"fl-display\">\\sigma_m=\\frac M{4\\pi a^2}</span><p>Let the field point <i>P</i> lie a distance <i>R&gt;a</i> from the center. A narrow spherical zone of axial width <i>dx</i> has area <i>2π a dx</i>, so</p><span class=\"fl-display\">dm=2\\pi a\\sigma_m\\,dx</span><p>All mass in that zone lies the same distance <i>s</i> from <i>P</i>. Geometry gives</p><span class=\"fl-display\">s^2=a^2+R^2-2Rx</span><p>so</p><span class=\"fl-display\">2s\\,ds=-2R\\,dx,\\quad \\frac{dx}s=-\\frac{ds}R</span><p>The test-mass potential energy contribution is</p><span class=\"fl-display\">dU=-\\frac{Gm\\,dm}s</span><p>As <i>x</i> runs from <i>-a</i> to <i>+a</i>, <i>s</i> runs from <i>R+a</i> to <i>R-a</i>. Integration yields</p><span class=\"fl-display\">U(R)=-\\frac{GMm}R</span><p>Thus the exterior potential and field are exactly those of a point mass <i>M</i> at the center:</p><span class=\"fl-display\">\\Phi_{\\mathrm{out}}(R)=-\\frac{GM}R,\\quad \\mathbf g_{\\mathrm{out}}(R)=-\\frac{GM}{R^2}\\hat{\\mathbf r}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-34-17.webp\" alt=\"A uniform spherical shell produces zero net field everywhere inside\"></button><figcaption>A spherical shell acts as a point mass outside and has zero field inside.</figcaption></figure>",
    "heading": "Uniform thin spherical shell: exterior potential",
    "major": true
   },
   {
    "body": "<p>For an interior point <i>R&lt;a</i>, the same zone integration changes its endpoint geometry and gives</p><span class=\"fl-display\">\\Phi_{\\mathrm{in}}(R)=-\\frac{GM}a</span><p>independent of <i>R</i>. Therefore</p><span class=\"fl-display\">\\mathbf g_{\\mathrm{in}}=-\\nabla\\Phi_{\\mathrm{in}}=\\mathbf 0</span><p>The near side of the shell pulls more strongly per unit mass element, but the far side includes more area in the corresponding solid angle; exact cancellation follows. At the shell surface, potential is continuous:</p><span class=\"fl-display\">\\Phi(a^-)=\\Phi(a^+)=-\\frac{GM}a</span><p>The field jumps from zero just inside to <i>-GM/a<sup>2</sup></i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span> just outside because an ideal thin shell has a surface mass-density discontinuity.</p>",
    "heading": "Inside a uniform shell",
    "major": true
   },
   {
    "body": "<p>A uniform shell has <i>M=5.0×10<sup>12</sup> kg</i> and radius <i>a=1000 m</i>.</p><p>At any interior point,</p><span class=\"fl-display\">\\Phi_{\\mathrm{in}}=-\\frac{GM}a=-\\frac{(6.67430\\times10^{-11})(5.0\\times10^{12})}{1000}\\approx-0.3337\\ \\mathrm{J/kg}</span><p>and <i>g=0</i>.</p><p>At <i>R=2000 m</i>,</p><span class=\"fl-display\">\\Phi=-\\frac{GM}R\\approx-0.1669\\ \\mathrm{J/kg}</span><span class=\"fl-display\">g=\\frac{GM}{R^2}\\approx8.34\\times10^{-5}\\ \\mathrm{m\\,s^{-2}}</span><p>toward the center.</p><p><b>Reasonableness check:</b> Moving outward makes the negative potential rise toward zero.</p>",
    "heading": "Worked example 15 - Test mass inside and outside a shell",
    "kind": "example"
   },
   {
    "body": "<p>If the field is zero everywhere inside a uniform shell, must the potential also be zero there?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Zero field means the potential has zero spatial gradient, so it is constant. With zero potential at infinity, the interior constant is <i>-GM/a</i>, not zero.</p>"
   },
   {
    "body": "<p>A spherically symmetric body can be decomposed into thin concentric shells. For a point outside the entire body, each shell acts as if its mass were at the common center, so the complete body does too:</p><span class=\"fl-display\">\\Phi(r)=-\\frac{GM}r,\\quad \\mathbf g(r)=-\\frac{GM}{r^2}\\hat{\\mathbf r},\\quad r\\ge R</span><p>For a point inside, every shell at radius greater than <i>r</i> contributes a constant potential and zero field. Only enclosed mass contributes to the field:</p><span class=\"fl-display\">\\mathbf g(r)=-\\frac{GM({&lt;}r)}{r^2}\\hat{\\mathbf r}</span><p>This result assumes spherical symmetry. An irregular body generally cannot be replaced by a point mass at its center at nearby exterior points, though far away its leading field approaches the point-mass form.</p>",
    "heading": "Spherically symmetric bodies",
    "major": true
   },
   {
    "body": "<p>For a sphere of radius <i>R</i>, total mass <i>M</i>, and constant volume density</p><span class=\"fl-display\">\\rho=\\frac{3M}{4\\pi R^3}</span><p>the enclosed mass at radius <i>r&lt;R</i> is</p><span class=\"fl-display\">M({&lt;}r)=\\rho\\frac{4\\pi r^3}3=M\\frac{r^3}{R^3}</span><p>Therefore</p><span class=\"fl-display\">\\mathbf g_{\\mathrm{in}}(r)=-\\frac{GM}{R^3}\\mathbf r</span><p>The magnitude grows linearly from zero at the center to <i>GM/R<sup>2</sup></i> at the surface. Outside, it falls as <i>1/r<sup>2</sup></i>. Both branches meet continuously at <i>r=R</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-13T-37-16.webp\" alt=\"radius r · field magnitude g · surface R · inside: proportional to r · outside: inverse square\"></button><figcaption>Field rises linearly inside a uniform sphere and falls by inverse square outside.</figcaption></figure><p>To find interior potential, integrate the field while matching the exterior surface value. Since <i>g<sub>r</sub>=-dΦ/dr</i>,</p><span class=\"fl-display\">\\frac{d\\Phi}{dr}=\\frac{GM}{R^3}r</span><p>Starting from <i>Φ(R)=-GM/R</i>,</p><span class=\"fl-display\">\\Phi(r)-\\Phi(R)=\\int_R^r \\frac{GM}{R^3}r'\\,dr'=\\frac{GM}{2R^3}(r^2-R^2)</span><p>Thus</p><span class=\"fl-display\">\\Phi_{\\mathrm{in}}(r)=-\\frac{GM}{2R}\\left(3-\\frac{r^2}{R^2}\\right)</span><p>At the center,</p><span class=\"fl-display\">\\Phi(0)=-\\frac{3GM}{2R}</span><p>which is more negative than the surface value <i>-GM/R</i>. The field is zero at the center because the potential has a smooth minimum there, not because the potential is zero.</p>",
    "heading": "Uniform solid sphere",
    "major": true
   },
   {
    "body": "<p>At <i>r=R/2</i> inside a uniform sphere,</p><span class=\"fl-display\">g(R/2)=\\frac{GM}{R^3}\\frac R2=\\frac12\\frac{GM}{R^2}=\\frac12g_{\\mathrm{surface}}</span><p>The potential is</p><span class=\"fl-display\">\\Phi(R/2)=-\\frac{GM}{2R}\\left(3-\\frac14\\right)=-\\frac{11}8\\frac{GM}R</span><p>At the surface it is <i>-GM/R</i>, and at the center it is <i>-12GM/(8R)</i>, so the halfway value <i>-11GM/(8R)</i> lies between them.</p><p><b>Reasonableness check:</b> The field increases linearly with <i>r</i>, while potential is quadratic and has zero slope at the center.</p>",
    "heading": "Worked example 16 - Field and potential halfway to the center",
    "kind": "example"
   },
   {
    "body": "<p>Inside the uniform sphere, a test mass obeys</p><span class=\"fl-display\">m\\frac{d^2\\mathbf r}{dt^2}=-\\frac{GMm}{R^3}\\mathbf r</span><p>This has the form of simple harmonic motion with</p><span class=\"fl-display\">\\omega=\\sqrt{\\frac{GM}{R^3}}=\\sqrt{\\frac{g_s}R}</span><p>where <i>g<sub>s</sub>=GM/R<sup>2</sup></i>. Along a frictionless evacuated tunnel through the center, an object released from the surface would accelerate toward the center, pass it at maximum speed, slow toward the opposite surface, and repeat in the uniform nonrotating idealization.</p>",
    "heading": "Ideal tunnel through a uniform sphere",
    "major": true
   },
   {
    "body": "<p>Using <i>g<sub>s</sub>=9.81 m/s<sup>2</sup></i> and <i>R=6.371×10<sup>6</sup> m</i>,</p><span class=\"fl-display\">\\omega=\\sqrt{\\frac{9.81}{6.371\\times10^6}}\\approx1.241\\times10^{-3}\\ \\mathrm s^{-1}</span><p>The period is</p><span class=\"fl-display\">\\tau=\\frac{2\\pi}\\omega\\approx5.06\\times10^3\\ \\mathrm s\\approx84.4\\ \\mathrm{min}</span><p>Surface to center takes one-quarter period, about <i>21.1 min</i>.</p><p><b>Limitations:</b> Real Earth is not uniform, does rotate, contains an atmosphere and pressure, and cannot sustain such an empty unsupported tunnel. The calculation is a structural consequence of the linear interior field, not an engineering proposal.</p>",
    "heading": "Worked example 17 - Tunnel period in the uniform-Earth model",
    "kind": "example"
   },
   {
    "body": "<p>For a spherically symmetric but nonuniform density <i>ρ(r)</i>,</p><span class=\"fl-display\">M({&lt;}r)=4\\pi\\int_0^r\\rho(s)s^2\\,ds</span><span class=\"fl-display\">g_r(r)=-\\frac{GM({&lt;}r)}{r^2}</span><p>The potential with <i>Φ(∞)=0</i> can be written</p><span class=\"fl-display\">\\Phi(r)=-\\frac{GM({&lt;}r)}r-4\\pi G\\int_r^\\infty\\rho(s)s\\,ds</span><p>where the second term represents exterior shells, each contributing a constant interior potential. If the body ends at <i>R</i>, the upper limit becomes <i>R</i>.</p><p>This formula clarifies a subtle point: exterior shells make no field contribution at <i>r</i>, but they do contribute to the potential value. Field concerns spatial slope; potential accumulates constants from every shell.</p>",
    "heading": "Potential of arbitrary spherical density",
    "major": true
   },
   {
    "body": "<p>The pairwise assembly idea applies to continuous matter. Build a uniform sphere by adding thin shells from the center outward. When radius <i>r</i> has enclosed mass</p><span class=\"fl-display\">M(r)=\\frac{4\\pi\\rho r^3}3</span><p>add a shell</p><span class=\"fl-display\">dM=4\\pi\\rho r^2\\,dr</span><p>The shell's interaction with already assembled interior mass is</p><span class=\"fl-display\">dU=-\\frac{GM(r)\\,dM}r</span><p>Substitution gives</p><span class=\"fl-display\">dU=-\\frac Gr\\left(\\frac{4\\pi\\rho r^3}3\\right)(4\\pi\\rho r^2\\,dr)=-\\frac{16\\pi^2 G\\rho^2}3r^4\\,dr</span><p>Integrating from <i>0</i> to <i>R</i>,</p><span class=\"fl-display\">U_{\\mathrm{self}}=-\\frac{16\\pi^2G\\rho^2}3\\frac{R^5}5</span><p>Using <i>ρ=3M/(4π R<sup>3</sup>)</i> simplifies this to</p><span class=\"fl-display\">U_{\\mathrm{self}}=-\\frac{3GM^2}{5R}</span><p>This is the gravitational binding energy of a uniform sphere in the Newtonian continuum model. It counts interactions between distinct mass elements once. It is not found by multiplying the potential at one point by total mass; potential varies throughout the sphere, and naive multiplication double-counts pairs.</p>",
    "heading": "A Self-binding energy of a uniform sphere",
    "major": true
   },
   {
    "body": "<p>Model Earth as a uniform sphere with <i>M=5.972×10<sup>24</sup> kg</i> and <i>R=6.371×10<sup>6</sup> m</i>. Then</p><span class=\"fl-display\">U_{\\mathrm{self}}=-\\frac{3GM^2}{5R}\\approx-2.24\\times10^{32}\\ \\mathrm J</span><p><b>Interpretation:</b> At least this magnitude of energy would be required to disperse the uniform Newtonian model quasistatically to infinite separation with zero final kinetic energy.</p><p><b>Limitations:</b> Real Earth is radially stratified, and relativistic corrections are small but the uniform-density assumption is not realistic. The value is an instructive scale, not a precision geophysical result.</p><p><b>Reasonableness check:</b> The scale is <i>GM<sup>2</sup>/R</i>; the coefficient <i>3/5</i> is dimensionless and below one.</p>",
    "heading": "Worked example 18A - Binding energy scale of a uniform planet",
    "kind": "example"
   },
   {
    "body": "<p>Interior potential at <i>r=R</i> is</p><span class=\"fl-display\">\\Phi_{\\mathrm{in}}(R)=-\\frac{GM}{2R}(3-1)=-\\frac{GM}R</span><p>Exterior potential at <i>r=R</i> is</p><span class=\"fl-display\">\\Phi_{\\mathrm{out}}(R)=-\\frac{GM}R</span><p>Interior field magnitude at the surface is</p><span class=\"fl-display\">g_{\\mathrm{in}}(R)=\\frac{GM}{R^3}R=\\frac{GM}{R^2}</span><p>matching the exterior value. Both potential and field are continuous for a uniform <i>solid</i> sphere because its volume density is finite; the field discontinuity belongs to an ideal infinitesimally thin surface sheet.</p>",
    "heading": "Worked example 18 - Continuity test at a uniform sphere's surface",
    "kind": "example"
   },
   {
    "body": "<p>The exterior point-mass result requires spherical symmetry, not uniform density. Any set of concentric spherical shells can have different densities and still act externally like their total mass at the center. The interior zero-field result, however, applies to the cavity inside an individual uniform spherical shell. Inside a solid sphere, inner mass remains and the field is generally nonzero away from the center.</p><p>The theorem is Newtonian. In general relativity, a spherical exterior vacuum spacetime has an analogous powerful result, but the concepts and equations differ. For the weak, slowly varying fields treated here, Newtonian energy and potential are exceptionally accurate and far simpler.</p>",
    "heading": "What the shell theorem does and does not say",
    "major": true
   },
   {
    "heading": "Worked Example 18B · Compare two straight tunnels in a uniform sphere",
    "kind": "example",
    "body": "<p>Take the same nonrotating uniform sphere and a frictionless straight guide along a chord whose midpoint is distance <span class=\"fl-inline\">b&lt;R</span> from the center. Neglect the mass removed for the tunnel. If a particle starts at rest at one surface endpoint, how long does it take to reach the other relative to a diameter tunnel?</p><p><b>Solution.</b> Measure <span class=\"fl-inline\">s</span> along the chord from its midpoint. Resolve the radius vector as <span class=\"fl-inline\">\\mathbf r=\\mathbf b+s\\hat{\\mathbf t}</span>, where <span class=\"fl-inline\">\\mathbf b\\cdot\\hat{\\mathbf t}=0</span>. The guide balances the perpendicular part of gravity. Project the linear interior field along the guide.</p><span class=\"fl-display\">\\ddot s=-\\frac{GM}{R^3}\\mathbf r\\cdot\\hat{\\mathbf t}=-\\frac{GM}{R^3}s</span><p>The endpoint is at <span class=\"fl-inline\">s_0=\\sqrt{R^2-b^2}</span>. With zero initial velocity,</p><span class=\"fl-display\">s(t)=s_0\\cos(\\omega t),\\qquad \\omega=\\sqrt{GM/R^3}.</span><p>Reaching <span class=\"fl-inline\">-s_0</span> takes <span class=\"fl-inline\">\\pi/\\omega</span>, half a period, for every such chord. A shorter path comes with a smaller maximum speed. The equality depends on the linear field of uniform density.</p>"
   },
   {
    "heading": "Self-check · Compare maximum speeds on two chords",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">b=\\sqrt3R/2</span>, what fraction of the diameter tunnel’s maximum speed does the particle reach? What fraction of the diameter tunnel’s maximum kinetic energy does it attain for the same mass?</p>",
    "answer": "<p>The half-chord length is <span class=\"fl-inline\">s_0=R/2</span>. The angular frequency is the same as for the diameter, and the maximum speed is <span class=\"fl-inline\">\\omega s_0</span>.</p><span class=\"fl-display\">\\frac{v_{\\max,\\rm chord}}{v_{\\max,\\rm diameter}}=\\frac12,\\qquad \\frac{K_{\\max,\\rm chord}}{K_{\\max,\\rm diameter}}=\\frac14</span><p>The chord’s midpoint is its closest approach to the center. The smaller potential drop explains the smaller kinetic energy despite equal transit times.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 42,
  "groups": [
   {
    "body": "<p><b>Misconception 1: A force always does work whenever it acts.</b> Work requires a displacement component parallel to the force. A fixed track's normal force and gravity in a circular orbit can act continuously while doing zero work.</p><p><b>Misconception 2: Work equals force times distance in every situation.</b> The general expression is <i>∫</i><b><i>F</i></b><i>· d</i><b><i>r</i></b>. The shortcut <i>Fd</i> requires constant force parallel to a straight displacement.</p><p><b>Misconception 3: Potential energy belongs entirely to one object.</b> It belongs to an interaction or configuration. Pairwise language prevents double counting in many-body systems.</p><p><b>Misconception 4: Negative potential energy is unphysical.</b> Only differences and the chosen reference matter. Gravitational <i>U&lt;0</i> naturally represents a bound state when <i>U(∞)=0</i>.</p><p><b>Misconception 5: If mechanical energy decreases, energy was destroyed.</b> Friction and deformation move energy into thermal and internal stores. Expand the system and inventory.</p><p><b>Misconception 6: Path independence means every path has zero work.</b> Different endpoints can have nonzero work. It is work around a closed loop that is zero for a conservative force.</p><p><b>Misconception 7:</b> <i>mgh</i> <b>is exact everywhere.</b> It is the near-surface approximation to <i>-GMm/r</i> for height changes small compared with planetary radius.</p><p><b>Misconception 8: Every force has a potential energy.</b> A single-valued position-only potential is available for conservative forces. Friction generally depends on path and converts energy internally.</p><p><b>Misconception 9: A double sum over</b> <span class=\"fl-inline\">i\\ne j</span> <b>counts pair energy correctly.</b> It counts each unordered pair twice unless multiplied by one-half.</p><p><b>Misconception 10: Zero gravitational field means zero potential.</b> Zero field means constant potential. Inside a shell, <i>Φ=-GM/a</i> with the conventional zero at infinity.</p><p><b>Misconception 11: The shell theorem says gravity is zero everywhere inside Earth.</b> It says an exterior spherical shell contributes zero interior field. At an interior point of a solid Earth, the mass enclosed at smaller radii contributes.</p><p><b>Misconception 12: Any extended body acts exactly like a point mass at its center.</b> The exact exterior result requires spherical symmetry. Irregular bodies approach point-mass behavior only far away at leading order.</p>",
    "heading": "Common misconceptions and repairs"
   },
   {
    "body": "<ul><li>Differentiating <span class=\"fl-inline\">T=\\tfrac12mv^2</span> and using Newton's second law gives <i>dT/dt=</i><b><i>F</i></b><i>·</i><b><i>v</i></b>.</li><li><b><i>F</i></b><i>·</i><b><i>v</i></b> is instantaneous power, and <i>∫</i><b><i>F</i></b><i>· d</i><b><i>r</i></b> is work.</li><li>Net work equals the change in kinetic energy, whether or not the forces are conservative.</li><li>Near Earth's surface, constant gravity leads to conservation of <i>T+mgh</i>.</li><li>A perpendicular fixed constraint force redirects motion without doing work.</li><li>Conservative-force work depends only on endpoints and is <i>-Δ U</i>.</li><li>With <i>U(∞)=0</i>, two-body gravitational potential energy is <i>-GMm/r</i>.</li><li>The local <i>mgh</i> formula is the small-height approximation to the inverse-radius potential.</li><li>Gravitational work around a closed path is zero in the fixed-source Newtonian model.</li><li>Hooke's law <i>F=-kx</i> corresponds to <span class=\"fl-inline\">U_s=\\tfrac12kx^2</span>.</li><li>Negative total gravitational mechanical energy indicates a bound state under the chosen reference.</li><li>For many gravitating particles, kinetic energies sum over particles and potential energies sum once over unordered pairs.</li><li>Pair energy can be understood as the work released when assembling a configuration from infinity.</li><li>Complete total-energy inventories can include thermal, deformation, chemical, radiation, and field stores.</li><li>An ideal infinite sheet produces distance-independent gravitational field magnitude <i>2π Gσ<sub>m</sub></i>.</li><li>A uniform thin spherical shell acts externally like a point mass at its center.</li><li>Inside a uniform thin shell, potential is constant and field is zero.</li><li>For any spherical mass distribution, the field at radius <i>r</i> depends only on enclosed mass.</li><li>Inside a uniform solid sphere, field magnitude grows linearly with radius.</li><li>The uniform-sphere potential is quadratic inside and joins continuously to <i>-GM/r</i> outside.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">T=\\frac12mv^2</span><span class=\"fl-display\">\\frac{dT}{dt}=\\mathbf F_{\\mathrm{net}}\\cdot \\mathbf v</span><span class=\"fl-display\">W_{A\\to B}=\\int_A^B\\mathbf F\\cdot d\\mathbf r</span><span class=\"fl-display\">\\Delta T=W_{\\mathrm{net}}</span><span class=\"fl-display\">\\mathcal P=\\frac{dW}{dt}=\\mathbf F\\cdot \\mathbf v</span>",
    "heading": "Kinetic energy, work, and power",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">U_g=mgh</span><span class=\"fl-display\">F_s=-kx,\\quad U_s=\\frac12kx^2</span>",
    "heading": "Near-surface gravity and springs",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_g=-\\frac{GMm}{r^2}\\hat{\\mathbf r}</span><span class=\"fl-display\">U_g=-\\frac{GMm}r,\\quad \\Phi=-\\frac{GM}r</span><span class=\"fl-display\">W_g=U_i-U_f=GMm\\left(\\frac1{r_f}-\\frac1{r_i}\\right)</span><span class=\"fl-display\">v_c=\\sqrt{\\frac{GM}r},\\quad v_{\\mathrm{esc}}=\\sqrt{\\frac{2GM}r}</span>",
    "heading": "Point-mass gravity",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">E=\\sum_i\\frac12m_iv_i^2-\\sum_{i&lt;j}\\frac{Gm_im_j}{r_{ij}}</span>",
    "heading": "Many-body gravity",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">g_{\\mathrm{sheet}}=2\\pi G\\sigma_m</span>",
    "heading": "Infinite sheet",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\Phi(r)=\\begin{cases}-GM/r,&amp;r\\ge a\\\\-GM/a,&amp;r&lt;a\\end{cases}</span><span class=\"fl-display\">g(r)=\\begin{cases}GM/r^2,&amp;r&gt;a\\\\0,&amp;r&lt;a\\end{cases}</span>",
    "heading": "Thin spherical shell",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">g(r)=\\begin{cases}GMr/R^3,&amp;r\\le R\\\\GM/r^2,&amp;r&gt;R\\end{cases}</span><span class=\"fl-display\">\\Phi(r)=\\begin{cases}-\\frac{GM}{2R}\\left(3-\\frac{r^2}{R^2}\\right),&amp;r\\le R\\\\-\\frac{GM}r,&amp;r&gt;R\\end{cases}</span>",
    "heading": "Uniform solid sphere",
    "major": true
   },
   {
    "body": "<p><b>Binding energy:</b> Positive energy required to disperse a bound configuration to the chosen zero-energy state.</p><p><b>Conservative force:</b> Force whose work between two points is path independent and can be written as <i>-Δ U</i>.</p><p><b>Equipotential:</b> Set of points with the same potential; displacement along it receives zero work from the associated conservative force.</p><p><b>Gravitational field:</b> Force per unit test mass, <b><i>g</i></b><i>=</i><b><i>F</i></b><i>/m=-∇Φ</i>.</p><p><b>Gravitational potential:</b> Potential energy per unit mass, <i>Φ=U/m</i>.</p><p><b>Internal energy:</b> Microscopic energy associated with molecular motion, deformation, excitation, and other internal degrees of freedom.</p><p><b>Joule:</b> SI unit of work and energy, equal to one newton-meter.</p><p><b>Kinetic energy:</b> Scalar energy of motion, <span class=\"fl-inline\">T=\\tfrac12mv^2</span> Newtonianly.</p><p><b>Line integral:</b> Limit of summed dot products <b><i>F</i></b><i>·Δ</i><b><i>r</i></b> along a path.</p><p><b>Mechanical energy:</b> Selected sum of kinetic and potential energies.</p><p><b>Pair sum:</b> Sum containing one term for each unordered interacting pair.</p><p><b>Path independence:</b> Property that work depends only on initial and final positions.</p><p><b>Potential energy:</b> Configuration-dependent energy defined for a conservative interaction up to an additive constant.</p><p><b>Power:</b> Rate of work or energy transfer, measured in watts.</p><p><b>Shell theorem:</b> Spherical-symmetry result that a thin uniform shell acts externally as a central point mass and produces zero field in its cavity.</p><p><b>Superposition:</b> Rule that net field, force, or potential equals the sum of contributions from sources.</p><p><b>Watt:</b> SI unit of power, equal to one joule per second.</p><p><b>Work:</b> Energy transferred by a force through displacement, <i>∫</i><b><i>F</i></b><i>· d</i><b><i>r</i></b>.</p><p><b>Work-energy theorem:</b> Statement that net work on a particle equals its kinetic-energy change.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
