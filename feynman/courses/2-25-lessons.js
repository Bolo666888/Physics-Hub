Feynman.add('2-25', 'lessons', [
 {
  "id": "1",
  "title": "Four-vectors",
  "page": 4,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-04-11.webp\" alt=\"Spacetime Event · four-vector · Lorentz transformations preserve the spacetime scalar product\"></button><figcaption>Original schematic for 25-1 Four-vectors.</figcaption></figure>"
   },
   {
    "body": "<p>Relativity is easiest to audit when events, four-velocity, and four-momentum are treated as geometric objects whose components change together between inertial frames.</p><p>The chapter adopts inertial coordinates and begins from the experimentally established equivalence of uniformly moving laboratories. A law is not relativistic merely because it contains a factor called gamma. Its two sides must have compatible transformation character. In three-dimensional rotations, vector equations retain their form because all vector components rotate together. A Lorentz boost mixes time with the spatial coordinate parallel to the boost, so the analogous object has four components. We use the modern event vector <i>x<sup>μ</sup>=(ct,</i> <b><i>x</i></b> <i>)</i>, while noting that the lecture temporarily sets <i>c=1</i>. For a boost of speed <i>v</i> along <i>x</i>, <i>β=v/c</i> and <i>γ=(1-β<sup>2</sup>)<sup>−1/2</sup></i>. The transformation is <i>ct'=γ(ct-β x)</i>, <i>x'=γ(x-β ct)</i>, with <i>y'=y</i> and <i>z'=z</i>. Every claimed four-vector must transform by the same linear rule.</p><p>Ordinary velocity is not the spatial part of a four-vector paired with the number one. The denominator <i>dt</i> changes between frames, so <i>(1,</i> <b><i>v</i></b> <i>)</i> does not have the required behavior. Proper time repairs the asymmetry. Along a massive particle worldline, <i>dτ=dt/γ</i> is invariant, and differentiation of the event vector gives <i>U<sup>μ</sup>=dx<sup>μ</sup>/dτ=γ(c,</i> <b><i>v</i></b> <i>)</i>. Its invariant square is <i>U<sup>μ</sup></i></p><p><i>U<sub>μ</sub>=c<sup>2</sup></i> for the metric signature <i>(+,-,-,-)</i>. Multiplication by invariant rest mass produces four-momentum <i>P<sup>μ</sup>=mU<sup>μ</sup>=(E/c,</i> <b><i>p</i></b> <i>)</i>. The relations <i>E=γ mc<sup>2</sup></i> and <b><i>p</i></b> <i>=γ m</i> <b><i>v</i></b> are therefore two parts of one statement, not independent corrections.</p><p>A component equation can look different in different frames while the geometric equation remains unchanged. For example, conservation <span class=\"fl-inline\">\\sum P^\\mu_{\\rm in}=\\sum P^\\mu_{\\rm out}</span> simultaneously expresses energy and three-momentum conservation. The time component cannot be conserved in one frame while the spatial components fail in another. This unified ledger is especially useful in collision thresholds, where the center-of-momentum frame simplifies the final state and an invariant carries the result back to the laboratory. The method is not mystical: declare the frame, assemble genuine four-vectors, form an invariant or a four-vector equation, evaluate it where easiest, and translate the answer into the requested frame.</p><p>Four-vector notation is a discipline rather than decoration. A collection of four numbers is not automatically a four-vector, and multiplying a non-vector by a scalar does not cure it. Rest mass, charge, and proper time are invariant scalars; coordinate time and three-speed are not. Dimensional consistency also matters. If <i>ct</i> is used as the time coordinate, all four event components have length units and <i>E/c</i> has momentum units. In <i>c=1</i> notation those dimensions are hidden, so they must be restored before numerical work.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Lorentz boost.</b></p><span class=\"fl-display\">ct'=\\gamma (ct-\\beta  x),\\quad x'=\\gamma (x-\\beta  ct),\\quad\\gamma =\\frac1{\\sqrt{1-\\beta ^2}}</span><p>The transverse coordinates are unchanged for an <i>x</i>-directed boost.</p><p><b>Four-velocity.</b></p><span class=\"fl-display\">U^\\mu =\\frac{dx^\\mu }{d\\tau }=\\gamma (c,\\mathbf v),\\quad U^\\mu  U_\\mu =c^2</span><p>Proper-time differentiation makes the object covariant.</p><p><b>Four-momentum.</b></p><span class=\"fl-display\">P^\\mu =mU^\\mu =\\left(\\frac Ec,\\mathbf p\\right),\\quad E^2-p^2c^2=m^2c^4</span><p>The invariant mass shell is the geometric length of four-momentum.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> An event in the laboratory has <span class=\"fl-inline\">ct=10\\,\\mathrm m</span> and <span class=\"fl-inline\">x=6\\,\\mathrm m</span>. A second frame moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.60c</span>, with origins coinciding at <span class=\"fl-inline\">t=t'=0</span>. Find <span class=\"fl-inline\">ct'</span> and <span class=\"fl-inline\">x'</span>.</p><p><b>Solution.</b> The dimensionless speed is <span class=\"fl-inline\">\\beta=0.60</span> and the Lorentz factor is <span class=\"fl-inline\">1.25</span>. Expressing the time coordinate as a length lets the boost mix two quantities with the same units.</p><span class=\"fl-display\">\\begin{aligned}ct'&amp;=\\gamma(ct-\\beta x)\\\\&amp;=1.25(10-0.60\\times6)\\,\\mathrm m=8\\,\\mathrm m,\\\\x'&amp;=\\gamma(x-\\beta ct)\\\\&amp;=1.25(6-0.60\\times10)\\,\\mathrm m=0.\\end{aligned}</span><p>The event lies at the moving origin because <span class=\"fl-inline\">x=vt</span>. The squared interval from the shared origin is <span class=\"fl-inline\">10^2-6^2=64</span> in square metres in the laboratory and <span class=\"fl-inline\">8^2-0^2=64</span> in the moving frame. Reversing the sign of the boost restores the original pair.</p>",
    "heading": "Worked Example 1 - Boosting an event",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A particle moves at <span class=\"fl-inline\">0.80c</span> along <span class=\"fl-inline\">+x</span>. Compute its four-velocity and squared norm with signature <span class=\"fl-inline\">(+---)</span>.</p><p><b>Solution.</b> Proper time advances by <span class=\"fl-inline\">d\\tau=dt\\sqrt{1-0.80^2}=0.60\\,dt</span>. Each component of <span class=\"fl-inline\">U^\\mu</span> is a coordinate increment divided by that same proper-time increment.</p><span class=\"fl-display\">U^\\mu=\\gamma(c,v,0,0)=\\left(\\tfrac53 c,\\tfrac43 c,0,0\\right).</span><p>Take the Minkowski scalar product using a minus sign on the spatial component.</p><span class=\"fl-display\">U^\\mu U_\\mu=\\left(\\frac{25}{9}-\\frac{16}{9}\\right)c^2=c^2.</span><p>In the rest frame <span class=\"fl-inline\">U^\\mu=(c,0,0,0)</span> gives exactly the same norm. The pair <span class=\"fl-inline\">(c,\\mathbf v)</span> by itself would have squared norm <span class=\"fl-inline\">c^2-v^2</span>, which changes with the observer.</p>",
    "heading": "Worked Example 2 - Four-velocity normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is <i>(c,</i> <b><i>v</i></b> <i>)</i> not a four-vector?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Because division by coordinate time is frame dependent. Differentiating <i>x<sup>μ</sup></i> with respect to invariant proper time gives <i>γ(c,</i> <b><i>v</i></b> <i>)</i>, which does transform as a four-vector.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The scalar product",
  "page": 7,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-07-11.webp\" alt=\"Four Vector Geometry · four-vector · Lorentz transformations preserve the spacetime scalar product\"></button><figcaption>Original schematic for 25-2 The scalar product.</figcaption></figure>"
   },
   {
    "body": "<p>The Minkowski scalar product supplies frame-independent numbers, classifies spacetime separations, and turns complicated threshold problems into short invariant calculations.</p><p>Euclidean length is preserved by spatial rotations, but Lorentz boosts preserve a different quadratic form. With signature <i>(+,-,-,-)</i>, the scalar product is <i>A· B=A<sup>0</sup>B<sup>0</sup>-</i> <b><i>A</i></b> <i>·</i> <b><i>B</i></b>. The interval between two events is <i>s<sup>2</sup>=c<sup>2</sup>Δ t<sup>2</sup>-|Δ</i> <b><i>x</i></b> <i>|<sup>2</sup></i>. Its sign is invariant: timelike intervals have <i>s<sup>2</sup>&gt;0</i>, lightlike intervals have <i>s<sup>2</sup>=0</i>, and spacelike intervals have <i>s<sup>2</sup>&lt;0</i>. This classification is physical. Timelike-related events can be joined by a subluminal signal and have a frame in which they occur at the same place; spacelike-related events have a frame in which they are simultaneous, but no causal influence can connect them without exceeding <i>c</i>.</p><p>The minus signs are not optional typographic choices. Some books use the opposite signature, but every formula must then change consistently. Mixing a <i>+---</i> scalar product with a <i>-+++</i> mass-shell equation creates sign errors that may survive several algebraic steps. The safest practice is to write the metric convention at the top of the page and test the rest frame. For a particle at rest, <i>P<sup>μ</sup>=(mc,</i> <b><i>0</i></b> <i>)</i>, so <i>P<sup>2</sup>=m<sup>2</sup>c<sup>2</sup></i> in momentum units or <i>E<sup>2</sup>-p<sup>2</sup>c<sup>2</sup>=m<sup>2</sup>c<sup>4</sup></i> in energy units.</p><p>Scalar products also compare two different four-vectors. If one particle has four-momentum <i>P<sub>a</sub></i> and another <i>P<sub>b</sub></i>, then <i>(P<sub>a</sub>+P<sub>b</sub>)<sup>2</sup>=P<sub>a</sub><sup>2</sup>+2P<sub>a</sub>· P<sub>b</sub>+P<sub>b</sub><sup>2</sup></i> is the squared invariant mass of the system. At a production threshold, the final products have no relative kinetic energy in the center-of-momentum frame. That condition minimizes the required invariant energy. For proton plus stationary proton producing three protons and one antiproton, the final invariant mass is <i>4m<sub>p</sub></i>. In the laboratory, <i>P<sub>b</sub>=(m<sub>p</sub>c,</i> <b><i>0</i></b> <i>)</i>, so the invariant equation gives a total beam energy <i>E<sub>a</sub>=7m<sub>p</sub>c<sup>2</sup></i>, or kinetic energy <i>6m<sub>p</sub>c<sup>2</sup></i>. Simply adding four rest energies in the lab would miss the momentum that must also be conserved.</p><p>The invariant method always requires a physical threshold argument. Above threshold, the products carry relative kinetic energy, increasing the invariant mass available to their internal motion. At threshold, they may move together in the lab, but they are at rest relative to one another in their common center-of-momentum frame. This distinction repairs the common misconception that every final particle is stationary in the laboratory. It also illustrates why an invariant is useful: it can be evaluated using different component data on its two sides without changing its value.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Minkowski product.</b></p><span class=\"fl-display\">A\\cdot B=A^\\mu B_\\mu=A^0B^0-\\mathbf A\\cdot \\mathbf B</span><p>The product is a Lorentz scalar even though individual components change.</p><p><b>Interval.</b></p><span class=\"fl-display\">s^2=c^2\\Delta t^2-\\Delta x^2-\\Delta y^2-\\Delta z^2</span><p>The sign, not each separate term, is invariant.</p><p><b>System invariant mass.</b></p><span class=\"fl-display\">M_\\mathrm{sys}^2c^2=\\left(\\sum_i P_i^\\mu \\right)\\left(\\sum_j P_{j\\mu }\\right)</span><p>Evaluate the same scalar in whichever frame makes the components simplest.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> Two events have <span class=\"fl-inline\">\\Delta t=3.0\\,\\mu\\mathrm s</span> and <span class=\"fl-inline\">\\Delta x=600\\,\\mathrm m</span> with no transverse displacement. Classify their separation and find a frame in which they occur at the same place.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">c\\simeq3.0\\times10^8\\,\\mathrm{m/s}</span> to express the time separation as <span class=\"fl-inline\">c\\Delta t=900\\,\\mathrm m</span>. With signature <span class=\"fl-inline\">(+---)</span>,</p><span class=\"fl-display\">\\begin{aligned}\\Delta s^2&amp;=(900^2-600^2)\\,\\mathrm{m^2}\\\\&amp;=4.5\\times10^5\\,\\mathrm{m^2}&gt;0.\\end{aligned}</span><p>The separation is timelike. A frame moving at <span class=\"fl-inline\">v=\\Delta x/\\Delta t=2.0\\times10^8\\,\\mathrm{m/s}</span> has <span class=\"fl-inline\">\\Delta x'=\\gamma(\\Delta x-v\\Delta t)=0</span>. This speed is below <span class=\"fl-inline\">c</span>, so a material particle could connect the events.</p><p>In that frame the time gap is <span class=\"fl-inline\">\\sqrt{\\Delta s^2}/c\\simeq2.24\\,\\mu\\mathrm s</span>. There is no frame moving below light speed in which these two events are simultaneous.</p>",
    "heading": "Worked Example 3 - Classifying an interval",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proton strikes a proton initially at rest. For <span class=\"fl-inline\">p+p\\to p+p+p+\\bar p</span>, find both the total and kinetic energy required of the incident proton at threshold. Call the proton mass <span class=\"fl-inline\">m</span>.</p><p><b>Solution.</b> At threshold the four products have no relative motion in their center-of-momentum frame. The smallest total invariant mass is <span class=\"fl-inline\">4m</span>. The outgoing four-momentum squared is therefore <span class=\"fl-inline\">(4mc)^2</span> in every inertial frame.</p><p>For incident total energy <span class=\"fl-inline\">E_a</span> and target four-momentum <span class=\"fl-inline\">(mc,\\mathbf0)</span> the scalar product of the incoming four-momenta is <span class=\"fl-inline\">P_a\\cdot P_b=mE_a</span>. Use four-momentum conservation to write</p><span class=\"fl-display\">\\begin{aligned}(P_a+P_b)^2&amp;=2m^2c^2+2mE_a\\\\&amp;=16m^2c^2.\\end{aligned}</span><p>Solving gives <span class=\"fl-inline\">E_a=7mc^2</span>. Subtract the beam particle's own rest energy to get <span class=\"fl-inline\">K_a=6mc^2</span>. Only <span class=\"fl-inline\">2mc^2</span> of new rest energy is created. The extra requirement comes from the final system carrying the incident momentum in the laboratory.</p>",
    "heading": "Worked Example 4 - Antiproton threshold",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a spacelike interval become timelike after a boost?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The value and therefore the sign of the Minkowski interval are Lorentz invariant.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The four-dimensional gradient",
  "page": 10,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-10-13.webp\" alt=\"Minkowski Scalar Product · four-vector · Lorentz transformations preserve the spacetime scalar product\"></button><figcaption>Original schematic for 25-3 The four-dimensional gradient.</figcaption></figure>"
   },
   {
    "body": "<p>Differentiation must transform covariantly too: the four-gradient carries metric signs, its divergence yields continuity, and its square is the wave operator.</p><p>A naive list <i>(∂<sub>t</sub>,</i> ∇ <i>)</i> does not transform like the event coordinates because derivatives transform oppositely to coordinate increments. The invariant differential <i>dΦ=∂<sub>μ</sub>Φ dx<sup>μ</sup></i> exposes the correct structure. For <i>x<sup>μ</sup>=(ct,</i> <b><i>x</i></b> <i>)</i>, define the covector <i>∂<sub>μ</sub>=(c<sup>−1</sup>∂<sub>t</sub>,</i> ∇ <i>)</i> and the raised operator <i>∂<sup>μ</sup>=(c<sup>−1</sup>∂<sub>t</sub>,-</i> ∇ <i>)</i> under the <i>+---</i> metric. The official lecture writes the equivalent <i>c=1</i> object as a time derivative followed by negative spatial derivatives. Index position records where the metric signs enter.</p><p>Applying the four-gradient to a Lorentz scalar produces a four-covector. Contracting it with a four-vector produces a scalar divergence. For four-current <i>J<sup>μ</sup>=(cρ,</i> <b><i>J</i></b> <i>)</i>, the contraction <i>∂<sub>μ</sub> J<sup>μ</sup></i> is <i>∂ρ/∂ t+</i> ∇ <i>·</i> <b><i>J</i></b>. Thus local charge conservation is the compact invariant equation <i>∂<sub>μ</sub> J<sup>μ</sup>=0</i>. If it is true in one inertial frame, it is true in every inertial frame because the entire expression is a scalar.</p><p>The same four-current transformation reproduces the moving-wire example from the lecture. For a boost at speed <i>v</i> along a wire carrying longitudinal current density <i>J<sub>x</sub></i>,</p><span class=\"fl-display\">\\rho '=\\gamma \\left(\\rho -\\frac{vJ_x}{c^2}\\right),\\quad J_x'=\\gamma (J_x-v\\rho )</span><p>Thus a wire that is neutral in the unprimed frame, <i>ρ=0</i>, has <i>ρ'=-γ vJ<sub>x</sub>/c<sup>2</sup></i> in the primed frame. Charge density and current density are frame-dependent components of one four-current; their mixing is not a failure of charge conservation.</p><p>Applying the gradient twice yields the d'Alembertian. With the declared signature, <i>D=∂<sub>μ</sub>∂<sup>μ</sup>=c<sup>−2</sup>∂<sub>t</sub><sup>2</sup>-</i> ∇ <i><sup>2</sup></i>. Some sources define the opposite sign, so the symbol alone is insufficient; its component definition must be stated. Plane waves provide a quick audit. Acting on <i>exp[i(</i> <b><i>k</i></b> <i>·</i> <b><i>x</i></b> <i>-ω t)]</i> gives <i>(- ω<sup>2</sup>/c<sup>2</sup>+k<sup>2</sup>)</i> for the common wave-equation operator ∇ <i><sup>2</sup>-c<sup>−2</sup>∂<sub>t</sub><sup>2</sup></i>, or its negative for <i>D</i>. The source-free condition becomes <i>ω<sup>2</sup>=c<sup>2</sup>k<sup>2</sup></i> regardless of the overall convention.</p><p>Differential covariance does not eliminate boundary data. The equation <i>DΦ=0</i> permits incoming, outgoing, standing, and superposed solutions. Lorentz form tells how a valid solution transforms; initial and boundary conditions select the physical solution. Likewise, continuity constrains admissible charge-current histories but does not determine them. The power of four-dimensional notation is to expose compatibility and transformation structure, not to replace physical modeling.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Four-gradient.</b></p><span class=\"fl-display\">\\partial _\\mu =\\left(\\frac1c\\frac{\\partial }{\\partial t},\\nabla \\right),\\quad\\partial ^\\mu =\\left(\\frac1c\\frac{\\partial }{\\partial t},-\\nabla \\right)</span><p>Raising the index inserts the spatial minus signs for the chosen metric.</p><p><b>Charge continuity.</b></p><span class=\"fl-display\">\\partial _\\mu  J^\\mu =0\\iff\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot \\mathbf J=0</span><p>This is a local, Lorentz-scalar conservation law.</p><p><b>Wave operator.</b></p><span class=\"fl-display\">\\mathcal D=\\partial _\\mu \\partial ^\\mu =\\frac1{c^2}\\frac{\\partial ^2}{\\partial t^2}-\\nabla ^2</span><p>An opposite overall sign is acceptable only when used consistently.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> Expand <span class=\"fl-inline\">\\partial_\\mu J^\\mu=0</span> using <span class=\"fl-inline\">J^\\mu=(c\\rho,\\mathbf J)</span> and <span class=\"fl-inline\">x^0=ct</span>. Interpret the result for a fixed box.</p><p><b>Solution.</b> The time derivative <span class=\"fl-inline\">\\partial_0</span> is <span class=\"fl-inline\">c^{-1}\\partial_t</span>. It acts on <span class=\"fl-inline\">c\\rho</span>, so the factors of <span class=\"fl-inline\">c</span> cancel. The three remaining derivatives of matching spatial components add to the ordinary divergence.</p><span class=\"fl-display\">\\partial_\\mu J^\\mu=\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0.</span><p>Integrate over the box and apply the divergence theorem, taking the normal outward.</p><span class=\"fl-display\">\\frac{dQ_{\\rm box}}{dt}=-\\oint_{\\partial V}\\mathbf J\\cdot d\\mathbf a.</span><p>An outward current of <span class=\"fl-inline\">2\\,\\mathrm A</span> with no inflow decreases the enclosed charge by <span class=\"fl-inline\">2\\,\\mathrm C</span> each second. In a steady state the net outward current is zero even if current flows in through one face and out through another.</p>",
    "heading": "Worked Example 5 - Continuity from four-divergence",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply <span class=\"fl-inline\">D=c^{-2}\\partial_t^2-\\partial_x^2</span> to a plane wave <span class=\"fl-inline\">f=e^{i(kx-\\omega t)}</span>. What relation between frequency and wave number makes this a free wave?</p><p><b>Solution.</b> Each time derivative multiplies <span class=\"fl-inline\">f</span> by <span class=\"fl-inline\">-i\\omega</span> and each spatial derivative multiplies it by <span class=\"fl-inline\">ik</span>. Squaring produces a negative sign in both cases.</p><span class=\"fl-display\">Df=\\left(k^2-\\frac{\\omega^2}{c^2}\\right)f.</span><p>Both terms in the coefficient have units of inverse length squared. Since <span class=\"fl-inline\">f</span> never vanishes, the source-free equation <span class=\"fl-inline\">Df=0</span> demands <span class=\"fl-inline\">\\omega^2=c^2k^2</span>. For <span class=\"fl-inline\">k\\ne0</span> the two signs of <span class=\"fl-inline\">\\omega/k</span> correspond to propagation at speed <span class=\"fl-inline\">c</span> in opposite directions. Reversing the overall sign of <span class=\"fl-inline\">D</span> leaves this conclusion unchanged.</p>",
    "heading": "Worked Example 6 - Plane-wave operator audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the four-gradient carry spatial minus signs when its index is raised?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The <i>+---</i> metric changes the sign of spatial components. Index placement records this metric action.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Electrodynamics in four-dimensional notation",
  "page": 13,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-13-17.webp\" alt=\"Four Gradient · space-time derivative · one geometric object · four-potential / current · one geometric object · covariant field law · one geometric object · components change between frames; the tensor equation does not\"></button><figcaption>Original schematic for 25-4 Electrodynamics in four-dimensional notation.</figcaption></figure>"
   },
   {
    "body": "<p>Scalar and vector potentials form one four-potential, sources form one four-current, and the Lorenz-gauge wave equations become a single covariant statement.</p><p>The scalar potential and vector potential are not unrelated conveniences. In SI-compatible coordinates they combine as <i>A<sup>μ</sup>=(φ/c,</i> <b><i>A</i></b> <i>)</i>, while the charge and current combine as <i>J<sup>μ</sup>=(cρ,</i> <b><i>J</i></b> <i>)</i>. Units matter: all components of each four-vector must share a common unit. The electric and magnetic fields are reconstructed by <b><i>E</i></b> <i>=-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t</i> and <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>. These definitions automatically satisfy magnetic Gauss law and Faraday's law.</p><p>Gauge freedom remains. The transformation <b><i>A</i></b> <i>maps to</i> <b><i>A</i></b> <i>+</i> ∇ <i>χ</i>, <i>φ maps to φ-∂<sub>t</sub>χ</i> leaves <b><i>E</i></b> and <b><i>B</i></b> unchanged. The Lorenz condition <i>∂<sub>μ</sub> A<sup>μ</sup>=0</i>, or <i>c<sup>−2</sup>∂<sub>t</sub>φ+</i> ∇ <i>·</i> <b><i>A</i></b> <i>=0</i>, is especially useful because it is Lorentz invariant. In that gauge, Maxwell's equations reduce to sourced wave equations for every component of <i>A<sup>μ</sup></i>. With our <i>D=c<sup>−2</sup>∂<sub>t</sub><sup>2</sup>-</i> ∇ <i><sup>2</sup></i> convention, the equation is <i>D A<sup>μ</sup>=μ<sub>0</sub>J<sup>μ</sup></i>. If the opposite wave-operator sign is chosen, the source sign changes too.</p><p>Taking the four-divergence of the potential equation gives <i>D(∂<sub>μ</sub> A<sup>μ</sup>)=μ<sub>0</sub>∂<sub>μ</sub> J<sup>μ</sup></i>. A conserved source is therefore required for compatibility, and residual gauge functions satisfying <i>Dχ=0</i> preserve the Lorenz condition. This is a powerful audit: an arbitrary specified charge density and current density cannot be inserted independently. They must satisfy continuity, or no exact Maxwell solution exists.</p><p>The compact equation does not make potentials unique and does not by itself encode retarded behavior. Retarded, advanced, and homogeneous solutions can solve the same differential equation. Causal source preparation and radiation boundary conditions select the retarded solution used in ordinary emission problems. After solving for potentials, one should reconstruct <b><i>E</i></b> <i>,</i> <b><i>B</i></b>, verify all four Maxwell equations, and compute gauge-invariant observables. Covariance is a structural guarantee, not a substitute for this verification.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Four-potential and four-current.</b></p><span class=\"fl-display\">A^\\mu =\\left(\\frac\\phi  c,\\mathbf A\\right),\\quad J^\\mu =(c\\rho ,\\mathbf J)</span><p>Each pair transforms together under boosts.</p><p><b>Lorenz condition.</b></p><span class=\"fl-display\">\\partial _\\mu  A^\\mu =\\frac1{c^2}\\frac{\\partial \\phi }{\\partial t}+\\nabla \\cdot \\mathbf A=0</span><p>The name honors Ludvig Lorenz and is distinct from Lorentz transformations.</p><p><b>Potential wave equation.</b></p><span class=\"fl-display\">\\mathcal D A^\\mu =\\mu_0 J^\\mu ,\\quad\\partial _\\mu  J^\\mu =0</span><p>The pair exposes both dynamics and source compatibility.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> Show why a nonconserved prescribed current cannot satisfy <i>D A<sup>μ</sup>=μ<sub>0</sub>J<sup>μ</sup></i> together with Lorenz gauge.</p><p><b>Solution.</b> Take <i>∂<sub>μ</sub></i>: the left side is <i>D(∂<sub>μ</sub> A<sup>μ</sup>)=0</i>, while the right side is <i>μ<sub>0</sub>∂<sub>μ</sub> J<sup>μ</sup></i>. Compatibility therefore requires <i>∂<sub>μ</sub> J<sup>μ</sup>=0</i>.</p><p><b>Verification and extension.</b> The contradiction is structural, not a numerical approximation error. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 7 - Lorenz-gauge compatibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the three-potential convention <b><i>A</i></b> <i>→</i> <b><i>A</i></b> <i>+</i> ∇ <i>χ</i>, <i>φ→φ-∂<sub>t</sub>χ</i>, what condition preserves Lorenz gauge?</p><p><b>Solution.</b> In four-vector form this convention is <i>A<sup>μ</sup>→ A<sup>μ</sup>-∂<sup>μ</sup>χ</i>, so the new divergence is <i>∂<sub>μ</sub> A<sup>μ</sup>-Dχ</i>. Starting in Lorenz gauge, require <i>Dχ=0</i>.</p><p><b>Verification and extension.</b> Fields remain unchanged because mixed derivatives cancel in <i>F<sup>μν</sup></i>. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 8 - Residual gauge freedom",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does Lorenz gauge make the potentials unique?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Residual transformations generated by functions satisfying the homogeneous wave equation remain possible, and boundary data are still required.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The four-potential of a moving charge",
  "page": 16,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-16-17.webp\" alt=\"Four Potential Current · space-time derivative · one geometric object · four-potential / current · one geometric object · covariant field law · one geometric object · components change between frames; the tensor equation does not\"></button><figcaption>Original schematic for 25-5 The four-potential of a moving charge.</figcaption></figure>"
   },
   {
    "body": "<p>A uniformly moving charge is simplest in its rest frame; Lorentz-transforming the Coulomb four-potential produces both scalar and vector potentials in the laboratory.</p><p>In the charge rest frame <i>S'</i>, a point charge at the origin has <i>φ'=q/(4πε<sub>0</sub>r')</i> and <b><i>A</i></b> <i>'=</i> <b><i>0</i></b>. Because <i>A<sup>μ</sup></i> is a four-vector, a boost immediately supplies the laboratory potentials. For motion along <i>x</i>, <i>φ=γφ'</i> and <i>A<sub>x</sub>=vφ/c<sup>2</sup></i>, with transverse vector-potential components zero. The rest-frame distance must then be expressed using the laboratory event: <i>x'=γ(x-vt)</i>, <i>y'=y</i>, <i>z'=z</i>. The resulting scalar potential is anisotropic in coordinates measured from the charge's present position.</p><p>This calculation is a controlled shortcut, not evidence of instantaneous action. For uniform motion extending indefinitely, the retarded position and present position are related deterministically, so the retarded solution can be rewritten in terms of the present displacement. Acceleration breaks that simplification and introduces radiation terms. One must not apply the uniform-velocity formula to an abruptly started charge without accounting for the propagating change in the field.</p><p>The relation <b><i>A</i></b> <i>=</i> <b><i>v</i></b> <i>φ/c<sup>2</sup></i> has the correct dimensions and points along the charge velocity. Differentiating the potentials gives the electric and magnetic fields discussed in the next chapter, including <b><i>B</i></b> <i>=</i> <b><i>v</i></b> <i>×</i> <b><i>E</i></b> <i>/c<sup>2</sup></i> for constant velocity. It is essential to include both <i>-</i> ∇ <i>φ</i> and <i>-∂<sub>t</sub></i> <b><i>A</i></b> in the electric field. Keeping only the scalar-potential gradient produces a wrong longitudinal factor and violates covariance.</p><p>Several checks make the result trustworthy. As <i>v→0</i>, <i>γ→1</i>, <i>r'→ r</i>, the vector potential vanishes, and the Coulomb potential returns. Along the direction of motion and transverse to it, the coordinate dependence changes differently, anticipating the compressed field pattern. Gauge transformations can alter the displayed potentials but not the derived fields. Finally, the Lorenz condition should hold away from the point source, with the source itself treated distributionally.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Rest-frame potential.</b></p><span class=\"fl-display\">\\phi '=\\frac q{4\\pi\\epsilon_0r'},\\quad\\mathbf A'=\\mathbf 0</span><p>The source is static in this frame.</p><p><b>Boosted potentials.</b></p><span class=\"fl-display\">\\phi =\\gamma \\phi ',\\quad\\mathbf A=\\frac{\\mathbf v}{c^2}\\phi</span><p>The relation assumes uniform motion and a compatible gauge.</p><p><b>Rest-frame radius in lab coordinates.</b></p><span class=\"fl-display\">r'^2=\\gamma ^2(x-vt)^2+y^2+z^2</span><p>The same observation event must be transformed before evaluating the rest-frame Coulomb expression.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> A charge moves uniformly along <i>x</i>. Starting from its rest-frame Coulomb potential, state the laboratory vector potential.</p><p><b>Solution.</b> The inverse boost gives <i>φ=γφ'</i> and <i>A<sub>x</sub>=γ vφ'/c<sup>2</sup>=vφ/c<sup>2</sup></i>, with <i>A<sub>y</sub>=A<sub>z</sub>=0</i>.</p><p><b>Verification and extension.</b> The scalar and vector parts must be evaluated at the same transformed event. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 9 - Moving-charge potentials",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Take <i>v/c→0</i> in the uniformly moving charge potentials.</p><p><b>Solution.</b> Then <i>γ→1</i>, <i>r'→|</i> <b><i>x</i></b> <i>-</i> <b><i>v</i></b> <i>t|</i>, <i>φ</i> approaches the instantaneous-looking Coulomb form for uniform motion, and <b><i>A</i></b> is order <i>v/c<sup>2</sup></i>.</p><p><b>Verification and extension.</b> This limit does not justify instantaneous fields for arbitrary accelerated motion. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 10 - Nonrelativistic limit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why may a uniform-motion retarded field be written relative to the charge's present position?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The entire trajectory is fixed, so the retarded event can be eliminated algebraically. This special rewrite fails for general acceleration.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The invariance of the equations of electrodynamics",
  "page": 19,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-25T-19-17.webp\" alt=\"Covariant Maxwell · space-time derivative · one geometric object · four-potential / current · one geometric object · covariant field law · one geometric object · components change between frames; the tensor equation does not\"></button><figcaption>Original schematic for 25-6 The invariance of the equations of electrodynamics.</figcaption></figure>"
   },
   {
    "body": "<p>Maxwell electrodynamics is Lorentz covariant: potentials, currents, derivatives, and gauge conditions combine so every inertial observer writes the same physical equations.</p><p>Covariance means that after a Lorentz transformation the equations have the same structural form with primed components. It does not mean that every observer measures the same electric field, charge density, or potential. Those are components that mix. What all observers agree on is the geometric relation among the transformed objects and on scalar observables such as charge, proper time, invariant mass, and appropriate field invariants.</p><p>In Lorenz gauge, the compact pair <i>D A<sup>μ</sup>=μ<sub>0</sub>J<sup>μ</sup></i> and <i>∂<sub>μ</sub> J<sup>μ</sup>=0</i> displays the invariance directly. The d'Alembertian is a scalar operator, <i>A<sup>μ</sup></i> and <i>J<sup>μ</sup></i> are four-vectors, and the gauge condition is a scalar. A boost of a solution therefore produces another solution with the transformed source. The notation has not added a new empirical law; it has exposed a symmetry that component equations can hide.</p><p>Mere brevity is not the same as physical simplicity. To make that point, imagine writing every law as a residual <i>R<sub>i</sub>=0</i>, squaring the residuals, and defining <i>U=Σ<sub>i</sub> R<sub>i</sub><sup>2</sup></i>. The single equation <i>U=0</i> would then contain all the original laws, because a sum of real squares vanishes only when every residual vanishes. Nothing has been explained; all complexity has simply been hidden in the definition of <i>U</i>. Covariant notation is valuable because it exposes Lorentz transformation structure, not merely because it occupies fewer lines.</p><p>A fuller bridge uses the antisymmetric field tensor <i>F<sup>μν</sup>=∂<sup>μ</sup> A<sup>ν</sup>-∂<sup>ν</sup> A<sup>μ</sup></i>. Its components contain <b><i>E</i></b> and <b><i>B</i></b>, which explains why those two three-vectors mix under boosts rather than each acquiring a single fourth component. Maxwell's sourced equations become <i>∂<sub>μ</sub> F<sup>μν</sup>=μ<sub>0</sub>J<sup>ν</sup></i>, and the homogeneous equations follow from the cyclic derivative identity. This tensor language is developed more explicitly in the next chapter; here it serves as a synthesis showing that the potential formulation and field formulation describe the same covariant physics.</p><p>A sound invariance audit has several layers. First declare metric, coordinate, and unit conventions. Second verify that every term has the same tensor character and dimensions. Third test a simple frame, such as a charge rest frame. Fourth reconstruct fields and check measurable predictions. Fifth retain source continuity, initial data, and boundary conditions. Elegant notation can make an invalid source history look concise, but it cannot make it physical.</p><p>Relativity also clarifies what is not invariant. Simultaneity, separation into electric and magnetic parts, and energy versus momentum components depend on frame. Conservation and causal structure do not. The purpose of the notation is therefore operational: it prevents frame-dependent bookkeeping from being mistaken for a change in the law.</p>",
    "heading": "Central structure"
   },
   {
    "body": "<p><b>Covariant potential system.</b></p><span class=\"fl-display\">\\mathcal D A^\\mu =\\mu_0 J^\\mu ,\\quad\\partial _\\mu  A^\\mu =0,\\quad\\partial _\\mu  J^\\mu =0</span><p>All three statements retain their form under inertial Lorentz transformations.</p><p><b>Field tensor.</b></p><span class=\"fl-display\">F^{\\mu \\nu}=\\partial ^\\mu  A^\\nu-\\partial ^\\nu A^\\mu</span><p>Antisymmetry packages six independent electric-magnetic components.</p><p><b>Sourced Maxwell equation.</b></p><span class=\"fl-display\">\\partial _\\mu  F^{\\mu \\nu}=\\mu_0 J^\\nu</span><p>The time and spatial values of <i>ν</i> reproduce Gauss and Ampere-Maxwell laws.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> How many independent components does antisymmetric <i>F<sup>μν</sup></i> have?</p><p><b>Solution.</b> A four-by-four array has sixteen entries. Four diagonal entries vanish and twelve off-diagonal entries occur in opposite-sign pairs, leaving six independent values: three electric and three magnetic components.</p><p><b>Verification and extension.</b> The count explains why separate four-vectors for <b><i>E</i></b> and <b><i>B</i></b> are inappropriate. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 11 - Tensor component count",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proposed equation sets a four-vector equal to a frame-dependent scalar times a fixed spatial vector. Diagnose it.</p><p><b>Solution.</b> The two sides do not share transformation character. Unless the scalar is invariant and the spatial vector belongs to a defined four-vector or tensor contraction, the equation cannot retain its form under a boost.</p><p><b>Verification and extension.</b> Component agreement in one frame is not sufficient evidence of covariance. Reverse the boost or evaluate the same invariant in a second frame. Confirm dimensions after restoring <i>c</i>, and identify the assumption that would fail for an accelerated source, a noninertial observer, or inconsistent boundary data.</p>",
    "heading": "Worked Example 12 - Covariance audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does covariance mean all observers measure identical <b><i>E</i></b> and <b><i>B</i></b>?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Field components mix under boosts. Covariance means the transformed quantities satisfy equations of the same form.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p><b>Misconception 1: any four numbers make a four-vector.</b> A four-vector is defined by its Lorentz transformation law. Test the boost behavior.</p><p><b>Misconception 2:</b> <i>(c,</i> <b><i>v</i></b> <i>)</i> <b>is four-velocity.</b> Coordinate time is not invariant. The correct object is <i>γ(c,</i> <b><i>v</i></b> <i>)</i>.</p><p><b>Misconception 3: all four-vector squares are positive.</b> Minkowski geometry permits positive, zero, and negative squared lengths.</p><p><b>Misconception 4: a threshold final state is at rest in the laboratory.</b> It is at rest internally in the center-of-momentum frame and generally moves in the lab.</p><p><b>Misconception 5: the four-gradient is just time derivative plus ordinary gradient.</b> Index placement and metric signature control the spatial signs.</p><p><b>Misconception 6:</b> <i>D</i> <b>has one universal printed sign.</b> Authors use opposite definitions. Expand the operator before comparing equations.</p><p><b>Misconception 7: Lorenz gauge is a measured constraint.</b> It is a covariant gauge choice with residual freedom.</p><p><b>Misconception 8: the potential equation accepts arbitrary independent</b> <i>ρ</i> <b>and</b> <b><i>J</i>.</b> Source continuity is required for compatibility.</p><p><b>Misconception 9: the present-position formula for a moving charge is instantaneous action.</b> Uniform motion lets retarded information be rewritten algebraically; acceleration does not.</p><p><b>Misconception 10: covariance means all observers measure the same components.</b> Components differ, while the geometric law retains its form.</p>",
    "heading": "Misconceptions and repairs",
    "major": true
   },
   {
    "body": "<p>Four-vectors generalize rotational vector reasoning to Lorentz transformations. Proper time produces four-velocity, and rest mass turns it into four-momentum. The Minkowski scalar product provides invariant intervals and system masses, enabling efficient threshold calculations. The four-gradient and d'Alembertian make differential equations covariant, while four-divergence expresses local charge conservation. Scalar and vector potentials form a four-potential; charge and current form a four-current. In Lorenz gauge their sourced wave equations collapse into one covariant equation. A rest-frame Coulomb potential can be boosted to obtain the potentials of a uniformly moving charge. Tensor notation then explains why electric and magnetic fields mix and why Maxwell's equations retain their form in every inertial frame.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\gamma =(1-\\beta ^2)^{-1/2},\\quad ct'=\\gamma (ct-\\beta  x),\\quad x'=\\gamma (x-\\beta  ct)</span><span class=\"fl-display\">U^\\mu =\\gamma (c,\\mathbf v),\\quad P^\\mu =(E/c,\\mathbf p),\\quad E^2-p^2c^2=m^2c^4</span><span class=\"fl-display\">A\\cdot  B=A^0B^0-\\mathbf A\\cdot \\mathbf B,\\quad s^2=c^2\\Delta t^2-|\\Delta\\mathbf x|^2</span><span class=\"fl-display\">\\partial _\\mu =(c^{-1}\\partial _t,\\nabla ),\\quad\\partial ^\\mu =(c^{-1}\\partial _t,-\\nabla ),\\quad\\mathcal D=c^{-2}\\partial _t^2-\\nabla ^2</span><span class=\"fl-display\">J^\\mu =(c\\rho ,\\mathbf J),\\quad A^\\mu =(\\phi /c,\\mathbf A),\\quad\\partial _\\mu  J^\\mu =0</span><span class=\"fl-display\">\\partial _\\mu  A^\\mu =0,\\quad\\mathcal D A^\\mu =\\mu_0 J^\\mu ,\\quad F^{\\mu \\nu}=\\partial ^\\mu  A^\\nu-\\partial ^\\nu A^\\mu</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Boost:</b> Lorentz transformation between inertial frames with relative velocity.</p><p><b>Covariance:</b> preservation of an equation's geometric form under a change of frame.</p><p><b>Four-vector:</b> four-component object transforming like spacetime displacement.</p><p><b>Proper time:</b> invariant time measured along a massive particle's worldline.</p><p><b>Four-velocity:</b> derivative of spacetime position with respect to proper time.</p><p><b>Four-momentum:</b> energy-momentum vector <i>P<sup>μ</sup>=(E/c,</i> <b><i>p</i></b> <i>)</i>.</p><p><b>Minkowski scalar product:</b> Lorentz-invariant contraction using the spacetime metric.</p><p><b>Timelike, null, spacelike:</b> interval classes determined by the sign of <i>s<sup>2</sup></i>.</p><p><b>Invariant mass:</b> scalar length of a system's total four-momentum.</p><p><b>Four-gradient:</b> spacetime derivative object with metric-dependent index signs.</p><p><b>Four-divergence:</b> scalar contraction of a four-gradient with a four-vector field.</p><p><b>d'Alembertian:</b> Lorentz-invariant wave operator.</p><p><b>Four-current:</b> <i>J<sup>μ</sup>=(cρ,</i> <b><i>J</i></b> <i>)</i>.</p><p><b>Four-potential:</b> <i>A<sup>μ</sup>=(φ/c,</i> <b><i>A</i></b> <i>)</i>.</p><p><b>Lorenz condition:</b> covariant gauge condition <i>∂<sub>μ</sub> A<sup>μ</sup>=0</i>.</p><p><b>Field tensor:</b> antisymmetric tensor packaging electric and magnetic fields.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
