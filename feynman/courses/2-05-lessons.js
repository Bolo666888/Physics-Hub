Feynman.add('2-05', 'lessons', [
 {
  "id": "1",
  "title": "Electrostatics is Gauss' law plus ...",
  "page": 6,
  "groups": [
   {
    "body": "<p>Understand why Gauss' source equation must be combined with zero curl and boundary data to determine an electrostatic field.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Gauss' law identifies where field lines begin and end. The curl equation prevents static field lines from circulating with nonzero work. Boundaries encode electrodes, conductors, and behavior at infinity. All three are parts of one problem statement.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In electrostatics we need a source law, a circulation law and boundary conditions. The local field equations in vacuum are</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 },\\quad \\nabla \\times\\mathbf E=\\mathbf 0</span><p>Where a single-valued potential exists, write <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. The curl condition then holds for smooth <span class=\"fl-inline\">\\phi</span>. The divergence equation becomes Poisson's equation,</p><span class=\"fl-display\">\\nabla^2\\phi=-\\frac{\\rho}{\\epsilon_0}.</span><p>Suppose two potentials solve this equation for the same charge density in a bounded connected region. Their difference <span class=\"fl-inline\">u=\\phi_1-\\phi_2</span> obeys <span class=\"fl-inline\">\\nabla^2u=0</span>. Apply the product rule to <span class=\"fl-inline\">u\\nabla u</span> and integrate over the region.</p><span class=\"fl-display\">\\nabla\\cdot(u\\nabla u)=|\\nabla u|^2+u\\nabla^2u</span><span class=\"fl-display\">\\int_V|\\nabla u|^2\\,dV=\\oint_{\\partial V}u\\,\\partial_n u\\,dA</span><p>If the two potentials agree everywhere on the boundary, the surface term vanishes. The nonnegative integrand must then vanish throughout the region, so <span class=\"fl-inline\">u</span> is constant. Its boundary value fixes that constant to zero. The argument assumes sufficient smoothness for the divergence theorem.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>This viewpoint explains why a Gaussian surface is powerful in high symmetry but insufficient for a lopsided charge distribution. The integral flux may be known while the field varies around the surface in an undetermined way.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Saying 'Gauss' law gives the field' without demonstrating symmetry, zero curl, and the needed boundary behavior.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Compare a point charge alone with the same point charge plus an externally imposed uniform field. Explain why the two configurations have identical divergence away from boundaries but different physical fields.</p><p><b>Solution.</b> A constant field <span class=\"fl-inline\">\\mathbf E_0</span> has zero divergence and curl. Adding it to the Coulomb field leaves both local equations intact and leaves the flux through every closed surface unchanged. To see the physical difference, compare the potentials.</p><span class=\"fl-display\">\\phi_1=\\frac{q}{4\\pi\\epsilon_0r},\\qquad \\phi_2=\\phi_1-\\mathbf E_0\\cdot\\mathbf r.</span><p>The extra term changes the force on a probe everywhere. Only the first field tends to zero at infinity. The other can model a region between large external electrodes. Boundary data specify which experiment is being described.</p>",
    "heading": "Worked Example 1 - Electrostatics is Gauss' law plus ...",
    "kind": "example"
   },
   {
    "body": "<p>In a charge-free rectangular box two proposed potentials are <span class=\"fl-inline\">\\phi_1=0</span> and <span class=\"fl-inline\">\\phi_2=Ax</span>, with nonzero constant <span class=\"fl-inline\">A</span>. Do either the divergence or curl equations reject the second solution? What if all six walls are grounded?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both potentials are harmonic and generate curl-free fields. The second corresponds to a uniform field <span class=\"fl-inline\">-A\\hat{\\mathbf x}</span>. Grounding requires zero potential at every point of every wall. The function <span class=\"fl-inline\">Ax</span> fails there, and uniqueness selects the zero solution. The local equations alone leave room for a field produced by sources outside the box.</p>"
   },
   {
    "heading": "Self-check · Equal normal fields instead of equal voltages",
    "kind": "check",
    "body": "<p>Two smooth solutions in the same bounded connected region have identical charge densities and the same normal electric field everywhere on the boundary. Must their electric fields agree inside? Must their potentials have the same numerical values? What extra condition fixes the ambiguity?</p>",
    "answer": "<p>For their potential difference <span class=\"fl-inline\">u</span>, equal normal fields give <span class=\"fl-inline\">\\partial_nu=0</span>. The same surface integral vanishes, so <span class=\"fl-inline\">\\nabla u=\\mathbf0</span> and the two fields agree. The potentials may differ by a common additive constant. A single reference potential fixes it. The specified normal field must also be compatible with the enclosed charge,</p><span class=\"fl-display\">\\oint_{\\partial V}E_n\\,dA=\\frac{Q_{\\rm enc}}{\\epsilon_0}.</span><p>For instance a nonzero total charge and a zero normal field on every boundary patch would admit no solution.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Equilibrium in an electrostatic field",
  "page": 9,
  "groups": [
   {
    "body": "<p>Distinguish mechanical equilibrium of a charge from electrostatic field conditions and analyze stability using potential energy.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A zero field is analogous to a level tangent on an energy landscape. It can be a minimum, maximum, or saddle. Forces from gravity, springs, constraints, or material stresses may shift the equilibrium without changing the electric field law.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A bead with charge <span class=\"fl-inline\">q</span> is in equilibrium when all the forces on it balance.</p><span class=\"fl-display\">\\mathbf F=q\\mathbf E+\\mathbf F_{\\mathrm{other}}=\\mathbf 0</span><p>With only an electric force and <span class=\"fl-inline\">q\\ne0</span>, this requires <span class=\"fl-inline\">\\mathbf E=\\mathbf0</span>. For a constrained bead test the force along the allowed direction of motion. A support can balance a transverse component.</p><p>For one conservative coordinate <span class=\"fl-inline\">x</span> near an equilibrium <span class=\"fl-inline\">x_0</span>, put <span class=\"fl-inline\">\\xi=x-x_0</span>. The linear term in the energy expansion vanishes because <span class=\"fl-inline\">U'(x_0)=0</span>.</p><span class=\"fl-display\">U(x_0+\\xi)=U(x_0)+\\tfrac12 U''(x_0)\\xi^2+O(\\xi^3)</span><span class=\"fl-display\">F_x=-U''(x_0)\\xi+O(\\xi^2)</span><p>Positive curvature produces a linear restoring force. Negative curvature drives a perturbation farther away. If the curvature vanishes, inspect higher orders. With several freely moving coordinates a minimum along one slice is insufficient. A downhill direction can escape the test altogether.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Equilibrium analysis underlies levitation, traps, and charge motion near electrodes. Pure static electric fields cannot generally create a stable three-dimensional trap for a free point charge in a charge-free region; time dependence, magnetic fields, or other forces can change that conclusion.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>A zero electric field identifies a candidate equilibrium for a freely moving charge. Include every other force and test what a displacement does in each accessible direction before calling the equilibrium stable.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Near <span class=\"fl-inline\">x=0</span> a bead's total potential energy is <span class=\"fl-inline\">U(x)=U_0+ax^2+bx^4</span>. Classify the equilibrium for <span class=\"fl-inline\">a&gt;0</span>, <span class=\"fl-inline\">a&lt;0</span>, and <span class=\"fl-inline\">a=0</span> with <span class=\"fl-inline\">b&gt;0</span>.</p><p><b>Solution.</b> Differentiate the total energy to find the force, then displace the bead slightly to the right.</p><span class=\"fl-display\">F_x=-\\frac{dU}{dx}=-2ax-4bx^3.</span><p>For <span class=\"fl-inline\">a&gt;0</span> the linear term points back toward zero for either sign of a sufficiently small displacement. For <span class=\"fl-inline\">a&lt;0</span> it points away. If <span class=\"fl-inline\">a=0</span> and <span class=\"fl-inline\">b&gt;0</span>, the cubic force still points back on both sides. This last minimum has zero curvature at its center, so a test using only the second derivative would miss it.</p>",
    "heading": "Worked Example 2 - Testing a flat equilibrium",
    "kind": "example"
   },
   {
    "body": "<p>A bead has <span class=\"fl-inline\">U(x)=U_0+bx^4</span> with <span class=\"fl-inline\">b&gt;0</span>. You double its small initial displacement and release it. By what factor does the initial restoring force grow, and can one assign a nonzero amplitude-independent small-oscillation frequency from the local curvature?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The force is <span class=\"fl-inline\">-4bx^3</span>. Doubling the displacement multiplies the magnitude by eight. At the origin <span class=\"fl-inline\">U''=0</span>, so the linearized equation has no restoring term. Stability comes from the cubic force, and the oscillation period depends on amplitude.</p>"
   },
   {
    "heading": "Worked Example 2A · A finite period with no linear restoring term",
    "kind": "example",
    "body": "<p>For the quartic well <span class=\"fl-inline\">U=bx^4</span> with <span class=\"fl-inline\">b&gt;0</span>, release a bead of mass <span class=\"fl-inline\">m</span> from rest at <span class=\"fl-inline\">x=A&gt;0</span>. Does it return to its starting point in finite time, and how does the period depend on <span class=\"fl-inline\">A</span>?</p><p><b>Solution.</b> The energy is <span class=\"fl-inline\">bA^4</span>. On the way down the speed is</p><span class=\"fl-display\">|\\dot x|=\\sqrt{\\frac{2b}{m}}\\sqrt{A^4-x^4}.</span><p>The time to reach the center is one quarter period by symmetry. Substitute <span class=\"fl-inline\">u=x/A</span> in the time integral.</p><span class=\"fl-display\">T=4\\sqrt{\\frac m{2b}}\\int_0^A\\frac{dx}{\\sqrt{A^4-x^4}}</span><span class=\"fl-display\">=\\frac4A\\sqrt{\\frac m{2b}}\\int_0^1\\frac{du}{\\sqrt{1-u^4}}.</span><p>Near <span class=\"fl-inline\">u=1</span> the integrand behaves as <span class=\"fl-inline\">1/(2\\sqrt{1-u})</span>, which has a finite integral. The dimensionless integral is about <span class=\"fl-inline\">1.311</span>. Every nonzero release amplitude gives a finite period proportional to <span class=\"fl-inline\">1/A</span>. The period grows without bound as <span class=\"fl-inline\">A</span> tends to zero, consistent with the absence of a nonzero linear oscillation frequency.</p>"
   },
   {
    "heading": "Self-check · Energy, speed and period in a quartic well",
    "kind": "check",
    "body": "<p>Repeat the release in <span class=\"fl-inline\">U=bx^4</span> with the same bead but twice the initial amplitude. Compare the total energy, maximum speed and period with the original motion.</p>",
    "answer": "<p>At a turning point <span class=\"fl-inline\">E=bA^4</span>. At the center that same energy is <span class=\"fl-inline\">mv_{\\max}^2/2</span>. Thus <span class=\"fl-inline\">E</span> increases by <span class=\"fl-inline\">2^4=16</span> and <span class=\"fl-inline\">v_{\\max}</span> by <span class=\"fl-inline\">\\sqrt{16}=4</span>.</p><p>For the period, write <span class=\"fl-inline\">x=Au</span> in the quarter-cycle time integral. With <span class=\"fl-inline\">m,b</span> fixed,</p><span class=\"fl-display\">\\frac{T}{4}=\\sqrt{\\frac{m}{2b}}\\frac1A\\int_0^1\\frac{du}{\\sqrt{1-u^4}}.</span><p>The remaining integral is independent of amplitude. Doubling the amplitude therefore halves the period, consistent with traveling twice the distance at four times the speed for each corresponding part of the cycle.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Equilibrium with conductors",
  "page": 11,
  "groups": [
   {
    "body": "<p>Derive the central properties of ideal conductors in electrostatic equilibrium.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Excess charge resides on surfaces because mobile charge rearranges until the interior force vanishes. This is an equilibrium conclusion for an ideal conductor, not a statement that conductors never contain microscopic charges or currents during transients.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"438\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-pillbox.svg\" alt=\"A box straddles the charged surface. Field arrows are normal to the surface outside and the field inside the conductor vanishes. The electric flux through the top is the only contribution.\"></button><figcaption>The blue box straddles a conductor’s surface. The field is tangent to the box sides and zero at its lower face. The surface charge enclosed sets the flux through its top.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A macroscopic electric field inside a homogeneous ideal conductor would keep driving its mobile charges. After electrostatic equilibrium is established, the field in the metal vanishes. Integrating along any path in one connected piece gives zero potential difference, and Gauss's law gives zero net bulk charge density.</p><span class=\"fl-display\">\\mathbf E=\\mathbf 0,\\quad \\phi =\\text{constant},\\quad \\rho _{\\mathrm{bulk}}=0</span><p>At a smooth surface facing vacuum, take the unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to point from metal into vacuum. A very thin pillbox with cap area <span class=\"fl-inline\">A</span> encloses surface charge <span class=\"fl-inline\">\\sigma A</span>. A very thin loop across the same interface compares the two tangential fields.</p><span class=\"fl-display\">E_{n,\\rm out}-E_{n,\\rm in}=\\frac{\\sigma}{\\epsilon_0},\\qquad E_{t,\\rm out}=E_{t,\\rm in}</span><p>Both inner components vanish, leaving</p><span class=\"fl-display\">\\mathbf E_{\\rm out}=\\frac{\\sigma}{\\epsilon_0}\\hat{\\mathbf n}.</span><p>Negative <span class=\"fl-inline\">\\sigma</span> means the exterior field points into the metal. Two disconnected conductors can each be equipotential and still have different voltages.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>These rules predict equipotential electrodes, electrostatic shielding, and large fields where surface charge concentrates. They are also boundary conditions for solving Laplace's equation in the surrounding vacuum.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using <i>E=0</i> everywhere including just outside, or claiming that constant potential must equal zero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A smooth conductor surface carries local density <i>σ&gt;0</i>. Use a pillbox and a small loop to determine the immediately exterior normal and tangential field components.</p><p><b>Solution.</b> Place one face of a thin pillbox just outside the surface and the other inside. The inner field is zero and the side area shrinks with the height. If the face area is <span class=\"fl-inline\">A</span>, Gauss’s law leaves</p><span class=\"fl-display\">E_{\\perp,\\rm out}A=\\frac{\\sigma A}{\\epsilon_0}.</span><p>Next shrink a rectangular loop across the same surface. Only its long sides parallel to the surface can contribute. Zero circulation requires equal tangential fields on the two sides. The inner one vanishes, so the field just outside is purely normal, <span class=\"fl-inline\">\\mathbf E_{\\rm out}=(\\sigma/\\epsilon_0)\\hat{\\mathbf n}</span>.</p>",
    "heading": "Worked Example 3 - Equilibrium with conductors",
    "kind": "example"
   },
   {
    "body": "<p>An isolated metal sphere has positive surface charge. A small amount of negative charge is added while the sphere remains net positive. Which quantities change after the system settles, the internal electric field, the surface potential relative to infinity, or both?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The field in the metal returns to zero after the charge redistributes. For an isolated sphere with no external sources the exterior potential is proportional to the net charge. Taking the potential at infinity to be zero,</p><span class=\"fl-display\">\\Delta\\phi(R)=\\frac{\\Delta Q}{4\\pi\\epsilon_0 R}&lt;0.</span><p>The whole metal remains at one potential, now lower but still positive. Its exterior normal field <span class=\"fl-inline\">Q/(4\\pi\\epsilon_0R^2)</span> also decreases. A zero interior field specifies a constant potential inside without fixing the value of that constant.</p>"
   },
   {
    "heading": "Worked Example 3A · Charges on two connected spheres",
    "kind": "example",
    "body": "<p>Two isolated conducting spheres have radii <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">3a</span>. Initially all the positive charge <span class=\"fl-inline\">Q</span> is on the smaller sphere. Join them by a thin conducting wire and let the system settle. Suppose the spheres are very far apart and the wire stores negligible charge. Which sphere ends with more charge? Which has the stronger field at its surface?</p><p><b>Solution.</b> The spheres and wire form one conductor at a common potential. Neglect each sphere's contribution to the potential of the other compared with its own. For final charges <span class=\"fl-inline\">Q_s,Q_l</span>,</p><span class=\"fl-display\">\\frac{Q_s}{a}=\\frac{Q_l}{3a},\\qquad Q_s+Q_l=Q.</span><p>Thus <span class=\"fl-inline\">Q_s=Q/4</span> and <span class=\"fl-inline\">Q_l=3Q/4</span>. The large sphere holds three times as much charge. Compare the two surface fields using the squared radii.</p><span class=\"fl-display\">\\frac{E_s}{E_l}=\\frac{Q_s/a^2}{Q_l/(3a)^2}=3.</span><p>The small sphere has the stronger surface field and three times the surface charge density to this accuracy. At closer spacing the potentials are still equal, but the charge distribution on each sphere becomes nonuniform.</p>"
   },
   {
    "heading": "Self-check · Disconnecting after equilibration",
    "kind": "check",
    "body": "<p>After disconnecting the spheres in this model, double their already large separation. Do the individual net charges remain fixed? Do their potentials have to stay equal? Which conclusion required an electrical connection?</p>",
    "answer": "<p>Once disconnected, each isolated sphere retains its net charge. Only the connection enforced equality of potential. The leading approximation <span class=\"fl-inline\">\\phi_i\\simeq Q_i/(4\\pi\\epsilon_0R_i)</span> still gives nearly equal values at large separations. At finite distance <span class=\"fl-inline\">D</span> a contribution of order <span class=\"fl-inline\">Q_j/(4\\pi\\epsilon_0D)</span> from the other sphere changes as <span class=\"fl-inline\">D</span> changes. Since the two charges differ, these changes need not be equal.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Stability of atoms",
  "page": 14,
  "groups": [
   {
    "body": "<p>Explain why classical electrostatic equilibrium cannot by itself account for stable atoms and identify the role of quantum physics.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The failure is informative: electrostatic attraction is real, but a complete atomic model requires quantum states, wave behavior, and uncertainty. Stability arises from the spectrum and structure of quantum mechanics, not a hidden classical static balance.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In a charge-free neighborhood, <span class=\"fl-inline\">\\nabla^2\\phi=0</span>. The three principal curvatures sum to zero. If one is positive, another must be negative, ruling out a minimum. What if all three vanish? A function such as <span class=\"fl-inline\">x^4</span> shows why zero second derivatives alone cannot settle the question.</p><p>Average the potential on a sphere of radius <span class=\"fl-inline\">r</span> about a proposed trap. Write that average as <span class=\"fl-inline\">\\bar\\phi(r)</span>. Increase the radius at fixed angular directions. The rate of change of each sample is the outward derivative <span class=\"fl-inline\">-E_r</span>, giving</p><span class=\"fl-display\">\\frac{d\\bar\\phi}{dr}=-\\frac{1}{4\\pi r^2}\\oint\\mathbf E\\cdot d\\mathbf a=0.</span><p>Gauss’s law gives the last equality for every sphere lying completely within the charge-free neighborhood. As <span class=\"fl-inline\">r</span> tends to zero the average approaches the center value. Thus every such sphere averages to the center value. A strict minimum would require all nearby values to be larger, and a strict maximum would require all of them to be smaller. Both contradict this result.</p><p>This rules out a purely electrostatic, three-dimensional restoring trap for either sign of a point test charge. A classical orbit also faces a different difficulty. The accelerating electron radiates and loses mechanical energy.</p>",
    "heading": "Why a flat minimum needs a stronger test",
    "major": true
   },
   {
    "body": "<p>Earnshaw-type reasoning helps identify when feedback, time-varying fields, diamagnetism, or quantum constraints are essential in traps and matter. It also teaches the danger of forcing a classical model beyond its scale of validity.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Concluding that Coulomb's law is false because classical atoms are unstable, or invoking centrifugal force as a permanent classical cure despite radiation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Use Laplace's equation to explain why a charge-free electrostatic potential cannot have a strict isolated minimum, then state why that result does not rule out quantum bound states.</p><p><b>Solution.</b> Laplace’s equation gives the spherical-average property derived above. At a strict isolated minimum, any sufficiently small sphere would have a larger average potential than its center. This contradicts the property even when curvature vanishes.</p><p>A quantum electron occupies a spatial state. Confinement to a size <span class=\"fl-inline\">a</span> gives a momentum scale <span class=\"fl-inline\">\\hbar/a</span>, so the kinetic term <span class=\"fl-inline\">p^2/(2m)</span> grows as <span class=\"fl-inline\">1/a^2</span>. Attraction to one proton contributes an energy of order <span class=\"fl-inline\">-e^2/(4\\pi\\epsilon_0a)</span>. Together these give the estimate</p><span class=\"fl-display\">E(a)\\sim\\frac{\\hbar^2}{2ma^2}-\\frac{e^2}{4\\pi\\epsilon_0a}.</span><p>Let <span class=\"fl-inline\">C=e^2/(4\\pi\\epsilon_0)</span> and use the displayed estimate as a model function of the size <span class=\"fl-inline\">a</span>. Differentiate to locate the minimum.</p><span class=\"fl-display\">E'(a)=-\\frac{\\hbar^2}{ma^3}+\\frac C{a^2}</span><span class=\"fl-display\">a_*=\\frac{\\hbar^2}{mC},\\qquad E''(a_*)=\\frac{C}{a_*^3}&gt;0.</span><p>The attractive contribution dominates for large <span class=\"fl-inline\">a</span>, but the confinement cost grows faster when <span class=\"fl-inline\">a</span> becomes small. This estimate predicts a finite size for a bound spatial state. The coefficients of an actual ground-state calculation depend on the wavefunction and the Hamiltonian.</p>",
    "heading": "Worked Example 4 - From the electrostatic stability test to an atomic length",
    "kind": "example"
   },
   {
    "body": "<p>Near a proposed trap, <span class=\"fl-inline\">\\phi=A(x^2+y^2-2z^2)</span> with <span class=\"fl-inline\">A&gt;0</span>. A positive charge displaced slightly along <span class=\"fl-inline\">x</span> returns toward the origin. Why can it escape in three dimensions?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The curvatures are <span class=\"fl-inline\">2A,2A,-4A</span>, which sum to zero. Along <span class=\"fl-inline\">z</span> the field is <span class=\"fl-inline\">E_z=4Az</span>, pointing away from the origin for either displacement sign. The energy therefore rises in the transverse plane and falls along the axis. A stable-looking slice through a saddle can conceal an unstable direction.</p>"
   },
   {
    "heading": "Self-check · Compressing the estimated bound state",
    "kind": "check",
    "body": "<p>In the model <span class=\"fl-inline\">E(a)=\\hbar^2/(2ma^2)-C/a</span>, what happens to each contribution when you reduce the minimizing size <span class=\"fl-inline\">a_*</span> to <span class=\"fl-inline\">a_*/2</span>? Does the stronger attraction make this a more tightly bound state?</p>",
    "answer": "<p>At the minimum <span class=\"fl-inline\">\\hbar^2/m=Ca_*</span>. The two terms there are <span class=\"fl-inline\">C/(2a_*)</span> and <span class=\"fl-inline\">-C/a_*</span>, giving <span class=\"fl-inline\">E(a_*)=-C/(2a_*)</span>. Halving the size multiplies the kinetic estimate by four and the attraction by two.</p><span class=\"fl-display\">E(a_*/2)=\\frac{2C}{a_*}-\\frac{2C}{a_*}=0.</span><p>The smaller state has higher estimated energy. The result describes the chosen energy model and does not predict a sharp ionization radius.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The field of a line charge",
  "page": 17,
  "groups": [
   {
    "body": "<p>Use cylindrical symmetry and a coaxial Gaussian surface to obtain the field of an ideal infinite line charge.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The field spreads across cylindrical area proportional to distance, so it falls as <i>1/s</i>, more slowly than a point field. An infinite line has no finite potential reference at infinity, so potential differences are the natural quantities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"455\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-line.svg\" alt=\"A charged line runs on the axis of a cylinder of radius s and length L. The field is normal to the curved wall and parallel to each flat end, so only the wall contributes.\"></button><figcaption>A coaxial cylinder surrounds a positive line charge. The field crosses its curved wall, while flux through each flat end vanishes.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>An isolated infinite line of uniform charge density <span class=\"fl-inline\">\\lambda</span> is unchanged by translation along itself or rotation about itself. Reflection symmetry rules out an axial or azimuthal field. Use a cylinder of perpendicular radius <span class=\"fl-inline\">s</span> and length <span class=\"fl-inline\">L</span> coaxial with the line.</p><p>The radial field is tangent to the end caps and has one common normal component on the curved wall. Gauss's law gives</p><span class=\"fl-display\">E_s(2\\pi sL)=\\frac{\\lambda L}{\\epsilon_0}.</span><p>Cancel <span class=\"fl-inline\">L</span> and integrate <span class=\"fl-inline\">-E_s</span> from one radius to another. Since <span class=\"fl-inline\">\\int ds/s=\\ln s+\\text{constant}</span> in fixed units, the potential difference involves a dimensionless ratio.</p><span class=\"fl-display\">\\mathbf E(s)=\\frac{\\lambda }{2\\pi\\epsilon_0 s}\\hat{\\mathbf s},\\quad \\phi (s_2)-\\phi (s_1)=-\\frac{\\lambda }{2\\pi\\epsilon_0 }\\ln\\frac{s_2}{s_1}</span><p>For a positive line the potential decreases as <span class=\"fl-inline\">s</span> increases. The logarithm diverges at infinity, so choose a finite reference radius. The electric field itself approaches zero at large radius.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Long wires, coaxial cables away from their ends, and charged filaments can be approximated by the ideal line. End effects break translational symmetry and require a finite-line integral or numerical solution.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using spherical area and obtaining <i>1/s<sup>2</sup></i>, or setting the infinite-line potential to zero at infinity without noticing the logarithmic divergence.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> An infinite line has <span class=\"fl-inline\">\\lambda=2.0\\,\\mathrm{nC/m}</span>. Derive the field magnitude, evaluate it at <span class=\"fl-inline\">s=5.0\\,\\mathrm{cm}</span>, and predict the change when the distance doubles. Take <span class=\"fl-inline\">\\epsilon_0=8.85\\times10^{-12}\\,\\mathrm{F/m}</span>.</p><p><b>Solution.</b> A coaxial cylinder has no flux through its ends. Its curved area is <span class=\"fl-inline\">2\\pi sL</span> and its enclosed charge is <span class=\"fl-inline\">\\lambda L</span>. The arbitrary length <span class=\"fl-inline\">L</span> cancels, giving</p><span class=\"fl-display\">E=\\frac{|\\lambda|}{2\\pi\\epsilon_0s}.</span><p>At <span class=\"fl-inline\">s=0.050\\,\\mathrm m</span>, substitute the given line density in coulombs per meter.</p><span class=\"fl-display\">E=\\frac{2.0\\times10^{-9}}{2\\pi(8.85\\times10^{-12})(0.050)}\\approx720\\,\\mathrm{V/m}.</span><p>The field points radially outward for this positive line. At twice the distance the same flux crosses twice the area, so the field falls to about <span class=\"fl-inline\">360\\,\\mathrm{V/m}</span>.</p>",
    "heading": "Worked Example 5 - Measuring the field of a long charged line",
    "kind": "example"
   },
   {
    "body": "<p>A positive infinite line creates a potential drop of 12 V between radii 1 cm and 2 cm. How large is the drop between 2 cm and 4 cm? Why is the answer compatible with a weaker field farther out?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The potential drop is proportional to <span class=\"fl-inline\">\\ln(s_2/s_1)</span>. Each interval has the same radius ratio, two, so both drops are 12 V. At corresponding points in the second interval the field is half as strong, while every corresponding path element is twice as long. The product in the voltage integral is unchanged.</p>"
   },
   {
    "heading": "Self-check · Reading a radial voltage graph",
    "kind": "check",
    "body": "<p>A long positive line produces a measured drop of <span class=\"fl-inline\">12\\,\\mathrm V</span> between radii <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">2\\,\\mathrm{cm}</span>. What is the estimated charge per unit length? If you plot potential against <span class=\"fl-inline\">\\ln(s/s_0)</span> for some finite <span class=\"fl-inline\">s_0</span>, which part of the graph changes when you reset the meter's voltage zero?</p>",
    "answer": "<p>Insert the positive drop <span class=\"fl-inline\">\\phi(s)-\\phi(2s)</span> and solve for the line density.</p><span class=\"fl-display\">\\lambda=\\frac{2\\pi\\epsilon_0(12\\,\\mathrm V)}{\\ln2}</span><span class=\"fl-display\">\\simeq9.63\\times10^{-10}\\,\\mathrm{C/m}.</span><p>The slope against <span class=\"fl-inline\">\\ln(s/s_0)</span> is <span class=\"fl-inline\">-12/\\ln2\\simeq-17.3\\,\\mathrm V</span>. Changing the voltage zero shifts the intercept. It cannot change the inferred line charge.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "A sheet of charge; two sheets",
  "page": 19,
  "groups": [
   {
    "body": "<p>Use planar symmetry to find fields of one infinite sheet and of parallel sheet pairs.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>The ideal single-sheet field is independent of distance because the available planar area does not spread. The infinite energy and nonvanishing far field warn that an infinite sheet is an approximation to a finite plate near its center.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"415\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-sheets.svg\" alt=\"A positive plane sends field equally outward on both sides. With an equal negative sheet below, the outward contributions cancel outside and reinforce downward between the sheets.\"></button><figcaption>The two fields reinforce between equal and opposite sheets. Outside, they point in opposite directions with equal magnitude.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>Place a single uniform infinite sheet of surface charge <span class=\"fl-inline\">\\sigma</span> in vacuum. Reflection symmetry makes the field normal to the sheet with equal magnitudes on the two sides. For <span class=\"fl-inline\">\\sigma&gt;0</span> the field points outward through both caps of a straddling pillbox of cap area <span class=\"fl-inline\">A</span>. Thus <span class=\"fl-inline\">2EA=\\sigma A/\\epsilon_0</span>. For either sign the magnitude is</p><span class=\"fl-display\">|\\mathbf E|=\\frac{|\\sigma |}{2\\epsilon_0 }</span><p>For two sheets let <span class=\"fl-inline\">\\sigma_t</span> be the signed upper density and <span class=\"fl-inline\">\\sigma_b</span> the signed lower density. Take <span class=\"fl-inline\">+z</span> upward. For each sheet the contribution just above is <span class=\"fl-inline\">\\sigma_i/(2\\epsilon_0)</span> and below it is <span class=\"fl-inline\">-\\sigma_i/(2\\epsilon_0)</span>. Add these signed components in each region.</p><span class=\"fl-display\">E_z=\\frac{1}{2\\epsilon_0}\\begin{cases}\\sigma_t+\\sigma_b &amp; \\text{above},\\\\-\\sigma_t+\\sigma_b &amp; \\text{between},\\\\-\\sigma_t-\\sigma_b &amp; \\text{below}.\\end{cases}</span><p>The field immediately above a sheet minus the field immediately below equals that sheet's density divided by <span class=\"fl-inline\">\\epsilon_0</span>. Opposite equal densities cancel outside, and equal like densities cancel between the sheets. These results assume no additional externally imposed field.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Parallel-plate capacitors exploit cancellation outside and addition inside. Fringing near edges becomes important when separation is not small compared with plate dimensions.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Forgetting that a nonconducting sheet has fields on both sides, or multiplying by two twice when combining opposite plates.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Two infinite sheets at <i>z=± d/2</i> carry <i>+σ</i> and <i>-σ</i>. Determine the field in all three regions and the potential difference from the negative to positive plate.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">+\\sigma</span> on top at <span class=\"fl-inline\">z=d/2</span> and <span class=\"fl-inline\">-\\sigma</span> on the bottom. Each sheet supplies field magnitude <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span>, directed away from positive surface charge and toward negative surface charge. Above both sheets and below both sheets the directions oppose and the sum vanishes. Between them both contributions point down.</p><span class=\"fl-display\">\\mathbf E_{\\rm gap}=-\\frac{\\sigma}{\\epsilon_0}\\hat{\\mathbf z}.</span><p>Going upward through the gap from the negative to the positive plate raises the potential.</p><span class=\"fl-display\">\\phi_+-\\phi_-=-\\int_{-d/2}^{d/2} E_z\\,dz=\\frac{\\sigma d}{\\epsilon_0}.</span>",
    "heading": "Worked Example 6 - A sheet of charge; two sheets",
    "kind": "example"
   },
   {
    "body": "<p>Two large parallel sheets carry densities <span class=\"fl-inline\">+\\sigma</span> above and <span class=\"fl-inline\">-\\sigma/2</span> below. Ignoring edge effects, what field remains above both sheets and what field is present between them?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Above both sheets, the positive one contributes <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span> upward and the negative one contributes <span class=\"fl-inline\">\\sigma/(4\\epsilon_0)</span> downward. The net is <span class=\"fl-inline\">\\sigma/(4\\epsilon_0)</span> upward. In the gap both contributions point down, so the field there has magnitude <span class=\"fl-inline\">3\\sigma/(4\\epsilon_0)</span>. Exact outside cancellation required equal charge magnitudes.</p>"
   },
   {
    "heading": "Worked Example 6A · Recovering two charge densities from three field readings",
    "kind": "example",
    "body": "<p>In a two-sheet experiment with no extra background field, the vertical fields above, between and below are <span class=\"fl-inline\">+2.0</span>, <span class=\"fl-inline\">-6.0</span> and <span class=\"fl-inline\">-2.0\\,\\mathrm{kV/m}</span>, respectively. Find the charge density on each sheet. Which observation tests the no-background assumption?</p><p><b>Solution.</b> Cross each sheet upward and subtract the reading below it from the reading above it. At the top sheet the jump is <span class=\"fl-inline\">+8.0\\,\\mathrm{kV/m}</span>. At the bottom sheet it is <span class=\"fl-inline\">-4.0\\,\\mathrm{kV/m}</span>. Therefore</p><span class=\"fl-display\">\\sigma_t=\\epsilon_0(8000\\,\\mathrm{V/m})\\simeq+70.8\\,\\mathrm{nC/m^2},</span><span class=\"fl-display\">\\sigma_b=\\epsilon_0(-4000\\,\\mathrm{V/m})\\simeq-35.4\\,\\mathrm{nC/m^2}.</span><p>The two exterior measurements sum to zero as the isolated-sheet model predicts. The gap field points down, from the positive sheet to the negative one.</p>"
   },
   {
    "heading": "Self-check · An extra uniform field",
    "kind": "check",
    "body": "<p>Add an upward background of <span class=\"fl-inline\">1.0\\,\\mathrm{kV/m}</span> while keeping the sheet charges fixed. What are the three new readings? Can you still recover the two densities from the jumps?</p>",
    "answer": "<p>Superposition gives <span class=\"fl-inline\">+3.0</span>, <span class=\"fl-inline\">-5.0</span> and <span class=\"fl-inline\">-1.0\\,\\mathrm{kV/m}</span> from top to bottom. Both differences are unchanged.</p><span class=\"fl-display\">3-(-5)=8,\\qquad -5-(-1)=-4</span><p>The common offset cancels across each sheet. The average of the two exterior readings now gives the uniform background, <span class=\"fl-inline\">[3+(-1)]/2=1.0\\,\\mathrm{kV/m}</span> upward.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "A sphere of charge; a spherical shell",
  "page": 22,
  "groups": [
   {
    "body": "<p>Apply Gauss' law to conducting and nonconducting spheres and distinguish field from potential inside a shell.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A conductor and a prescribed uniform surface shell share this spherical result, although their charge behavior under perturbation differs. Zero interior field does not mean zero potential; it means spatially constant potential.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"427\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-shell.svg\" alt=\"Inside radius R, the field vanishes while potential is constant. Outside, field and potential fall as the inverse square and inverse radius respectively. Each plot uses its own exterior surface value as one.\"></button><figcaption>For a positive shell, each graph uses its own value just outside the surface as the unit. The interior potential is constant and the field vanishes. Potential is zero at infinity.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>A uniform spherical shell of radius <span class=\"fl-inline\">R</span> carries fixed total charge <span class=\"fl-inline\">Q</span>. By rotational symmetry the field is radial, with one signed normal component at each radius. For a centered Gaussian sphere strictly inside, the enclosed charge vanishes. Outside it is <span class=\"fl-inline\">Q</span>. Applying Gauss's law on the two sides gives</p><span class=\"fl-display\">\\mathbf E=\\mathbf 0\\ (r&lt;R),\\quad \\mathbf E=\\frac Q{4\\pi\\epsilon_0r^2}\\hat{\\mathbf r}\\ (r&gt;R)</span><p>The limiting normal field has a jump <span class=\"fl-inline\">Q/(4\\pi\\epsilon_0R^2)</span>, consistent with <span class=\"fl-inline\">\\sigma/\\epsilon_0</span> for <span class=\"fl-inline\">\\sigma=Q/(4\\pi R^2)</span>. Choose the potential to vanish at infinity and integrate inward.</p><span class=\"fl-display\">\\phi(r)=\\frac{Q}{4\\pi\\epsilon_0}\\begin{cases}1/R &amp; r\\le R,\\\\1/r &amp; r\\ge R.\\end{cases}</span><p>The potential is continuous. Its slope changes abruptly at the ideal sheet. The interior has a constant potential set by all the charges outside the observation point.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Spherical shells model shielding and isolate the distinction between local field and energy reference. Nested shells can be solved region by region using superposition.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Setting the interior potential to zero automatically, or applying the outside point-charge formula at radii inside the shell.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A thin shell of radius <i>R</i> carries <i>Q</i>. Find the work required to move a test charge <i>q</i> from the center to just inside the surface.</p><p><b>Solution.</b> Treat the test charge as small enough to leave the uniform shell unchanged. Every centered Gaussian sphere strictly inside encloses zero charge. Spherical symmetry then gives <span class=\"fl-inline\">E_r=0</span> at every interior radius. The entire displacement is through a region of zero field.</p><span class=\"fl-display\">W_{\\rm ext}=q[\\phi(R^-)-\\phi(0)]=0.</span><p>With the reference at infinity both endpoints have potential <span class=\"fl-inline\">Q/(4\\pi\\epsilon_0R)</span>. A move from infinity to the shell would generally require work even though this interior move does not.</p>",
    "heading": "Worked Example 7 - A sphere of charge; a spherical shell",
    "kind": "example"
   },
   {
    "body": "<p>A hollow spherical shell and a uniformly charged solid sphere have the same positive <span class=\"fl-inline\">Q</span> and radius <span class=\"fl-inline\">R</span>. Which has the higher potential at the center relative to infinity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both have the same exterior field and surface potential. Inside the shell the potential stays constant. Inside the solid sphere an inward step goes against the outward field, so the potential rises. Its extra rise is</p><span class=\"fl-display\">\\phi(0)-\\phi(R)=\\int_0^R\\frac{Qr}{4\\pi\\epsilon_0R^3}\\,dr=\\frac{Q}{8\\pi\\epsilon_0R}.</span><p>The solid sphere’s central potential is therefore 1.5 times the shell’s.</p>"
   },
   {
    "heading": "Worked Example 7A · Zero exterior field, finite interior voltage",
    "kind": "example",
    "body": "<p>A shell of radius <span class=\"fl-inline\">a</span> carries uniform charge <span class=\"fl-inline\">+Q</span>. A concentric shell of radius <span class=\"fl-inline\">2a</span> carries <span class=\"fl-inline\">-Q</span>. Find the field and potential in all three regions, with zero potential at infinity.</p><p><b>Solution.</b> A Gaussian sphere encloses zero charge for <span class=\"fl-inline\">r&lt;a</span>, <span class=\"fl-inline\">+Q</span> for <span class=\"fl-inline\">a&lt;r&lt;2a</span> and zero for <span class=\"fl-inline\">r&gt;2a</span>. With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the only nonzero field is in the gap, where <span class=\"fl-inline\">E_r=kQ/r^2</span>. The exterior potential stays zero down to <span class=\"fl-inline\">r=2a</span>.</p><p>In the gap integrate inward from that boundary.</p><span class=\"fl-display\">\\phi(r)=\\int_r^{2a}\\frac{kQ}{s^2}\\,ds=kQ\\left(\\frac1r-\\frac1{2a}\\right)</span><p>At the inner shell this reaches <span class=\"fl-inline\">kQ/(2a)</span>. With zero slope inside, the same value holds all the way to the center. Adding the two constant interior shell potentials, <span class=\"fl-inline\">kQ/a</span> and <span class=\"fl-inline\">-kQ/(2a)</span>, gives the same result.</p>"
   },
   {
    "heading": "Self-check · Moving only the outer shell",
    "kind": "check",
    "body": "<p>Keep both charges fixed and increase the radius of the outer shell to <span class=\"fl-inline\">3a</span>. Does the field at <span class=\"fl-inline\">r=1.5a</span> change? How much does the potential at the center change?</p>",
    "answer": "<p>The same charge <span class=\"fl-inline\">+Q</span> lies inside the observation radius, so its field stays <span class=\"fl-inline\">kQ/(1.5a)^2</span> outward. The negative shell contributes a less negative constant throughout its interior.</p><span class=\"fl-display\">\\Delta\\phi(0)=-\\frac{kQ}{3a}+\\frac{kQ}{2a}=\\frac{kQ}{6a}.</span><p>The potential at the observation point rises by that same amount. Potential differences between any two fixed points inside the old outer shell remain unchanged.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Is the field of a point charge exactly 1/r2?",
  "page": 25,
  "groups": [
   {
    "body": "<p>Connect the inverse-square law to flux conservation and explain how experiments constrain possible deviations.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Experimental confirmation always has a scale range and uncertainty. 'Exactly' is a claim about the physical law; measurements bound deviation parameters rather than proving a real-number exponent with infinite precision.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"424\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-exponent.svg\" alt=\"The flux ratio for spheres of radii 2R and R falls as 2 to the power minus delta. It is one at zero, about 1.15 at minus 0.2 and about 0.87 at plus 0.2.\"></button><figcaption>Vary the power of the radial decay by a small amount. A positive change makes the outer sphere’s flux smaller. The inverse-square law gives equal fluxes.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>For a radial field due to one isolated point source the flux is <span class=\"fl-inline\">\\Phi(r)=4\\pi r^2 E_r(r)</span>. In charge-free space between two spheres Gauss's law makes this flux independent of radius. Solving for <span class=\"fl-inline\">E_r</span> then gives the inverse-square law.</p><p>One test model replaces the power by <span class=\"fl-inline\">2+\\delta</span>. A different model gives the potential a length scale <span class=\"fl-inline\">\\ell</span>. To compare them at a reference radius <span class=\"fl-inline\">r_0</span>, write</p><span class=\"fl-display\">E_{\\rm power}(r)=E_0\\left(\\frac{r_0}{r}\\right)^{2+\\delta},\\qquad</span><span class=\"fl-display\">\\phi_{\\rm screen}(r)=\\frac{K}{r}e^{-r/\\ell}.</span><p>In the power model <span class=\"fl-inline\">E_0=E_{\\rm power}(r_0)</span> and the flux ratio depends only on the ratio of radii. In the screened model <span class=\"fl-inline\">K</span> sets the strength and the absolute scale <span class=\"fl-inline\">r/\\ell</span> matters. Differentiate the <b>potential</b> before predicting a flux measurement.</p><p>Small residual signals in shielding experiments can test specified models of departures from the inverse-square law. The geometry, stray charges and instrument response must be included before inferring a change in the field law.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Null experiments are powerful because the standard theory predicts zero. Geometry, leakage, patch potentials, and detector calibration must be controlled so a systematic offset is not mistaken for new physics.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Claiming one finite-precision experiment proves the exponent exactly, or assuming inverse-square behavior is independent of spatial dimension.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> Suppose <span class=\"fl-inline\">E_r(r)=Cr^{-(2+\\delta)}</span> for a point source. Derive the ratio of fluxes through spheres of radii <span class=\"fl-inline\">2R</span> and <span class=\"fl-inline\">R</span>, then expand for small <span class=\"fl-inline\">\\delta</span>.</p><p><b>Solution.</b> Each spherical flux is the field strength times the area. Taking a ratio removes the unknown constant <span class=\"fl-inline\">C</span> and any shared calibration factor.</p><span class=\"fl-display\">\\frac{\\Phi(2R)}{\\Phi(R)}=\\frac{4\\pi(2R)^2E(2R)}{4\\pi R^2E(R)}=2^{-\\delta}.</span><p>Use <span class=\"fl-inline\">2^{-\\delta}=\\exp(-\\delta\\ln2)</span>. For <span class=\"fl-inline\">|\\delta|\\ll1</span> the ratio is approximately <span class=\"fl-inline\">1-\\delta\\ln2</span>. A positive <span class=\"fl-inline\">\\delta</span> makes the outer flux smaller. A measurement consistent with one within tolerance <span class=\"fl-inline\">\\eta</span> constrains <span class=\"fl-inline\">|\\delta|</span> to about <span class=\"fl-inline\">\\eta/\\ln2</span> under this model.</p>",
    "heading": "Worked Example 8 - Using a flux ratio to test the exponent",
    "kind": "example"
   },
   {
    "body": "<p>In the power-law model the outer-to-inner spherical flux ratio for a doubling of radius is <span class=\"fl-inline\">0.9993</span>. Estimate the sign and size of <span class=\"fl-inline\">\\delta</span>. What must be checked before interpreting the reading as a change in the force law?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The flux decreases outward, so the field falls slightly faster than inverse square. The first-order estimate gives <span class=\"fl-inline\">\\delta\\simeq0.0007/\\ln2\\approx0.0010</span>. Stray charge between the spheres, radius errors and unequal calibration can also cause a discrepancy. The model inference depends on controlling those effects and estimating measurement uncertainty.</p>"
   },
   {
    "heading": "Worked Example 8A · Does a screened potential give the same flux ratio?",
    "kind": "example",
    "body": "<p>For <span class=\"fl-inline\">\\phi(r)=K e^{-r/\\ell}/r</span> with <span class=\"fl-inline\">K,\\ell&gt;0</span>, find the electric field and flux. When <span class=\"fl-inline\">r\\ll\\ell</span>, does the fractional loss of flux start at first or second order in <span class=\"fl-inline\">r/\\ell</span>?</p><p><b>Solution.</b> Differentiate both factors. The derivative of the exponential supplies a term in addition to the usual inverse square.</p><span class=\"fl-display\">E_r=-\\frac{d\\phi}{dr}=\\frac{K}{r^2}e^{-r/\\ell}\\left(1+\\frac r\\ell\\right)</span><p>With <span class=\"fl-inline\">x=r/\\ell</span> the flux is <span class=\"fl-inline\">\\Phi=4\\pi K(1+x)e^{-x}</span>. Expand at small <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">\\frac{\\Phi}{4\\pi K}=(1+x)\\left(1-x+\\frac{x^2}{2}+\\cdots\\right)</span><span class=\"fl-display\">=1-\\frac{x^2}{2}+O(x^3)</span><p>The linear terms cancel. Multiplying a Coulomb field by the exponential alone would predict the wrong leading dependence.</p>"
   },
   {
    "heading": "Self-check · Repeat the doubling at a larger radius",
    "kind": "check",
    "body": "<p>Compare <span class=\"fl-inline\">\\Phi(2R)/\\Phi(R)</span> with <span class=\"fl-inline\">\\Phi(4R)/\\Phi(2R)</span> when <span class=\"fl-inline\">R=0.10\\ell</span> in the screened model. Would a single constant power correction <span class=\"fl-inline\">\\delta</span> reproduce both ratios exactly?</p>",
    "answer": "<p>Insert <span class=\"fl-inline\">x=0.10</span> and then <span class=\"fl-inline\">x=0.20</span> in the ratio <span class=\"fl-inline\">(1+2x)e^{-x}/(1+x)</span>.</p><span class=\"fl-display\">\\frac{\\Phi(2R)}{\\Phi(R)}=\\frac{1.20}{1.10}e^{-0.10}\\approx0.9871</span><span class=\"fl-display\">\\frac{\\Phi(4R)}{\\Phi(2R)}=\\frac{1.40}{1.20}e^{-0.20}\\approx0.9552</span><p>A constant exponent predicts <span class=\"fl-inline\">2^{-\\delta}</span> for both doublings. Fitting one ratio would miss the other. Distinguishing the models in data would require uncertainties smaller than the change being tested.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "The fields of a conductor",
  "page": 27,
  "groups": [
   {
    "body": "<p>Relate conductor surface geometry, surface charge density, exterior field, and electrostatic pressure.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>Surface charge generally becomes larger where curvature is sharp because the equipotential boundary must turn the surrounding potential rapidly. The normal field is correspondingly large, encouraging corona and breakdown.</p>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>The tangential field at a smooth conductor in electrostatic equilibrium vanishes because the surface is equipotential. A thin pillbox with one face in the metal gives <span class=\"fl-inline\">\\epsilon_0 E_n\\,dA=\\sigma\\,dA</span> in vacuum. The normal points out of the metal. Write <span class=\"fl-inline\">E</span> for the exterior field magnitude.</p><span class=\"fl-display\">\\mathbf E=\\frac{\\sigma }{\\epsilon_0 }\\hat{\\mathbf n},\\quad  u_E=\\frac{\\epsilon_0 E^2}2,\\quad  p_{\\mathrm{elec}}=\\frac{\\sigma ^2}{2\\epsilon_0 }=\\frac{\\epsilon_0 E^2}2</span><p>The pressure equals the local electric energy per volume. The factor of one-half comes from excluding the force of a patch on itself. Its sheet field reverses across the surface, so averaging the two limiting fields isolates the field acting on that patch. The same pressure follows by tracking energy as a sphere expands.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Electrostatic pressure estimates stresses on charged droplets and capacitor plates. High curvature explains lightning rods and field emission, while the constant-potential condition helps map unknown surface charge distributions.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using the full exterior field as the force-producing field on the same surface patch and thereby missing the one-half factor.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A conductor surface has local density <i>σ</i>. Derive the outward force per area by separating the patch's own field from the field produced by the rest of the conductor.</p><p><b>Solution.</b> Locally approximate a very small, smooth patch by a flat sheet. Its own field points to opposite sides with signed outward components <span class=\"fl-inline\">\\pm\\sigma/(2\\epsilon_0)</span>. The field from the remaining charges varies continuously across the patch. The average of the limiting fields cancels the patch’s own contribution.</p><span class=\"fl-display\">E_{\\rm other}=\\frac{E_{\\rm out}+E_{\\rm in}}{2}=\\frac{\\sigma}{2\\epsilon_0}.</span><p>Multiply by the patch charge <span class=\"fl-inline\">\\sigma\\,dA</span> and divide by its area. The pressure is <span class=\"fl-inline\">\\sigma^2/(2\\epsilon_0)</span> outward for either sign. Using the full exterior field would count a force of the patch on itself.</p>",
    "heading": "Worked Example 9 - The fields of a conductor",
    "kind": "example"
   },
   {
    "body": "<p>If the surface charge density on a conductor patch changes from <span class=\"fl-inline\">+\\sigma</span> to <span class=\"fl-inline\">-2\\sigma</span>, how do the exterior field and the mechanical pressure change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The signed exterior normal field is proportional to <span class=\"fl-inline\">\\sigma</span>. It reverses and doubles in magnitude. Pressure is proportional to <span class=\"fl-inline\">\\sigma^2</span> because both the charge on the patch and the field due to the remaining charges reverse. The pressure is four times larger and still points outward.</p>"
   },
   {
    "heading": "Worked Example 9A · Inflate a charged sphere",
    "kind": "example",
    "body": "<p>A flexible conducting sphere of radius <span class=\"fl-inline\">R</span> carries fixed charge <span class=\"fl-inline\">Q</span> in vacuum. Find its outward electric pressure from the work done during a small uniform expansion.</p><p><b>Solution.</b> Charge the sphere at fixed radius. At intermediate charge <span class=\"fl-inline\">q</span> its potential relative to infinity is <span class=\"fl-inline\">q/(4\\pi\\epsilon_0 R)</span>. Integrate the work needed to bring each increment from infinity.</p><span class=\"fl-display\">U=\\int_0^Q\\frac{q\\,dq}{4\\pi\\epsilon_0 R}=\\frac{Q^2}{8\\pi\\epsilon_0 R}</span><p>Now disconnect the source. For a small increase <span class=\"fl-inline\">dR</span>, the field does work <span class=\"fl-inline\">p(4\\pi R^2)\\,dR</span> as its energy decreases. Hence</p><span class=\"fl-display\">p=-\\frac{1}{4\\pi R^2}\\left(\\frac{\\partial U}{\\partial R}\\right)_Q</span><span class=\"fl-display\">=\\frac{Q^2}{32\\pi^2\\epsilon_0 R^4}=\\frac{\\sigma^2}{2\\epsilon_0}.</span><p>Opposite patches push in opposite directions. The vector sum of all forces vanishes even though the outward pressure can stretch the sphere.</p>"
   },
   {
    "heading": "Self-check · Leave the voltage source connected",
    "kind": "check",
    "body": "<p>Hold the potential at <span class=\"fl-inline\">V</span> during expansion. With <span class=\"fl-inline\">C=4\\pi\\epsilon_0 R</span>, the field energy <span class=\"fl-inline\">\\tfrac12 CV^2</span> now increases. Does this reverse the pressure?</p>",
    "answer": "<p>The source supplies charge <span class=\"fl-inline\">dQ=V\\,dC</span> and work <span class=\"fl-inline\">V\\,dQ</span>. Subtract the increase in stored energy to find the mechanical work.</p><span class=\"fl-display\">p\\,4\\pi R^2\\,dR=V^2dC-\\tfrac12 V^2dC</span><span class=\"fl-display\">p=\\frac{\\epsilon_0 V^2}{2R^2}</span><p>This is still outward. At the same radius and charge, substituting <span class=\"fl-inline\">V=Q/(4\\pi\\epsilon_0 R)</span> recovers the fixed-charge result.</p>"
   }
  ]
 },
 {
  "id": "10",
  "title": "The field in a cavity of a conductor",
  "page": 30,
  "groups": [
   {
    "body": "<p>Analyze empty and charged cavities inside conductors using equilibrium, Gauss' law, and uniqueness.</p>",
    "heading": "Learning focus",
    "major": true
   },
   {
    "body": "<p>A closed conductor shields an empty cavity from external static fields. With an internal charge the cavity field need not be zero and depends on geometry, but the surrounding conducting material remains field-free in equilibrium.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"460\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii05-cavity.svg\" alt=\"A positive point charge at the center of a spherical cavity induces minus q on the cavity wall and plus q outside a neutral isolated conductor. The green Gaussian surface lies in the metal.\"></button><figcaption>The dashed surface lies in field-free metal and encloses zero total charge. The cavity charge and the induced inner charge cancel. The conductor itself remains neutral.</figcaption></figure>",
    "heading": "Physical picture",
    "major": true
   },
   {
    "body": "<p>In electrostatic equilibrium the entire wall of a closed, empty cavity in one conductor is at a common potential <span class=\"fl-inline\">V_0</span>. The constant function <span class=\"fl-inline\">\\phi=V_0</span> satisfies Laplace’s equation and the boundary condition. Uniqueness then gives</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{cavity}}=\\mathbf 0</span><p>External charges can change <span class=\"fl-inline\">V_0</span> on a floating conductor without creating a field in the empty cavity. Inserting an isolated charge <span class=\"fl-inline\">q</span> changes the interior problem. Surround that cavity alone with a Gaussian surface in the metal. The flux vanishes there, so</p><span class=\"fl-display\">0=\\epsilon_0\\oint\\mathbf E\\cdot d\\mathbf A=q+Q_{\\rm wall}.</span><p>This fixes the total wall charge even for an irregular cavity. The distribution along the wall depends on its geometry and the position of <span class=\"fl-inline\">q</span>. A separate condition, such as the total charge on the conductor or its connection to ground, fixes the exterior problem.</p>",
    "heading": "Mathematical development",
    "major": true
   },
   {
    "body": "<p>Faraday cages, shielded cables, and sensitive instruments exploit this boundary property. Apertures, finite conductivity, changing fields, and seams limit real shielding and introduce frequency dependence.</p>",
    "heading": "How to use the result",
    "major": true
   },
   {
    "body": "<p>Using Gauss' law alone to claim the field in a charged or asymmetric cavity is zero, or forgetting that induced inner-surface charge has net <i>-q</i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p><b>Problem.</b> A neutral isolated conductor contains a cavity. A point charge <i>q</i> is placed inside without touching. Find the net induced charges on the inner and outer surfaces.</p><p><b>Solution.</b> Surround the cavity with a closed surface lying entirely in metal. The field on it vanishes, so Gauss’s law requires zero enclosed charge.</p><span class=\"fl-display\">q+Q_{\\rm inner}=0.</span><p>The inserted charge stays separate from the metal. The initially neutral, isolated conductor still has zero total charge.</p><span class=\"fl-display\">Q_{\\rm outer}=-Q_{\\rm inner}=+q.</span><p>These two statements use different information. The first follows from the equilibrium field in the metal, and the second from isolation. Moving the charge off center redistributes charge on the cavity wall while keeping its sum fixed.</p>",
    "heading": "Worked Example 10 - The field in a cavity of a conductor",
    "kind": "example"
   },
   {
    "body": "<p>A conductor initially carrying total charge <span class=\"fl-inline\">-3q</span> has an empty cavity. A separate charge <span class=\"fl-inline\">+q</span> is lowered inside without contact. What are the new net charges on the two surfaces?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A Gaussian surface in the metal around the cavity requires <span class=\"fl-inline\">Q_{\\rm inner}=-q</span>. The metal retains its initial total charge, so the outer surface holds <span class=\"fl-inline\">-3q-(-q)=-2q</span>. The exterior therefore need not be neutral even though the field in the metal vanishes.</p>"
   },
   {
    "heading": "Self-check · Ground a conductor with two cavities",
    "kind": "check",
    "body": "<p>An isolated neutral conductor has two closed cavities containing separate charges <span class=\"fl-inline\">+3q</span> and <span class=\"fl-inline\">-q</span>. Find the net charge on each wall and on the exterior. The conductor is then grounded, with no external sources and zero potential at infinity. How much charge arrives from ground?</p>",
    "answer": "<p>A Gaussian surface in metal around each cavity separately gives wall charges <span class=\"fl-inline\">-3q</span> and <span class=\"fl-inline\">+q</span>. Initially their sum of <span class=\"fl-inline\">-2q</span> must be balanced by <span class=\"fl-inline\">+2q</span> on the exterior. Grounding fixes the exterior boundary and infinity at zero potential. The unique exterior solution is <span class=\"fl-inline\">\\phi=0</span>, so the exterior charge drops to zero.</p><span class=\"fl-display\">\\Delta Q_{\\rm metal}=(-3q+q+0)-0=-2q</span><p>The ground supplies net negative charge for <span class=\"fl-inline\">q&gt;0</span>. Neither wall needs to change its total charge.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>The chapter's official sequence is: Electrostatics is Gauss' law plus ...; Equilibrium in an electrostatic field; Equilibrium with conductors; Stability of atoms; The field of a line charge; A sheet of charge; two sheets; A sphere of charge; a spherical shell; Is the field of a point charge exactly <i>1/r<sup>2</sup></i>?; The fields of a conductor; The field in a cavity of a conductor. Together these sections connect sources, fields, potentials, integral laws, local equations, and boundary behavior. The most reliable problem-solving hierarchy is: identify the electrostatic region; exploit symmetry; choose field, potential, flux, or energy as the representation; impose all source and boundary data; then check dimensions, direction, continuity, and limiting behavior.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\rho (\\mathbf r')\\frac{\\mathbf r-\\mathbf r'}{|\\mathbf r-\\mathbf r'|^3}\\,d^3r',\\quad \\phi (\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho (\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,d^3r'</span><span class=\"fl-display\">\\mathbf E=-\\nabla \\phi ,\\quad \\nabla \\cdot \\mathbf E=\\frac{\\rho }{\\epsilon_0 },\\quad \\nabla \\times\\mathbf E=\\mathbf 0,\\quad \\oint\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{enc}}}{\\epsilon_0 }</span><p>Use only the formulas whose assumptions match the problem. A formula sheet is a retrieval aid, not a substitute for a model.</p>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Boundary condition:</b> information prescribed on the edge of a solution region. <b>Electric field:</b> force per unit positive test charge. <b>Electric flux:</b> oriented surface integral of the normal field. <b>Electrostatics:</b> the regime of time-independent charge and field configurations. <b>Equipotential:</b> a surface on which potential is constant. <b>Gaussian surface:</b> an imaginary closed surface used with Gauss' law. <b>Potential:</b> electrostatic potential energy per unit charge. <b>Source point:</b> a location at which charge density is integrated. <b>Superposition:</b> linear addition of fields or potentials from separate sources. <b>Uniqueness:</b> the property that suitable field equations plus boundary data allow at most one solution.</p>",
    "heading": "Glossary",
    "major": true
   },
   {
    "body": "<ul><li>Zero potential does not imply zero field; only zero spatial gradient does.</li><li>Zero net flux does not imply zero field at every point of a surface.</li><li>Gauss' law is always true, but it is algebraically useful only when symmetry controls the integral.</li><li>Field lines are visualization tools, not material threads or particle trajectories.</li><li>A conductor in electrostatic equilibrium can carry surface charge even though its interior field is zero.</li><li>An image charge is a mathematical construction outside the physical solution region, not a hidden real charge.</li></ul>",
    "heading": "Misconceptions to retire",
    "major": true
   }
  ]
 }
]);
