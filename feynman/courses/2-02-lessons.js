Feynman.add('2-02', 'lessons', [
 {
  "id": "1",
  "title": "Understanding physics",
  "page": 5,
  "groups": [
   {
    "body": "<p>A differential equation may encode a theory exactly, yet knowing its symbols is not the same as predicting what a real arrangement will do. Physical understanding includes identifying dominant terms, anticipating symmetry, estimating scales, knowing which approximation is controlled, and recognizing how boundary and initial data shape solutions. Pictures such as field lines can support that understanding, but they remain secondary to equations when the picture's assumptions fail. The productive strategy alternates between exact mathematics and qualitative checks.</p><p>The central claim is <b>physical understanding combines exact field equations with qualitative control of scales,</b> <b>symmetry, limits, and characteristic solution behavior</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>law+boundary data+physical estimates→testable behavior.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A law constrains a family of possible fields; sources, boundaries, and initial conditions select one member. Understanding includes knowing whether solutions smooth, spread, oscillate, decay, or preserve a quantity without solving every case in closed form.</p>",
    "heading": "Equations and solution character"
   },
   {
    "body": "<p>Contours, field lines, circuit analogies, and small-box arguments isolate structure that may be hidden in components. A good picture identifies invariants and limitations rather than replacing the law.</p>",
    "heading": "Pictures as controlled models"
   },
   {
    "body": "<p>Before calculating, list the field, source, material constants, and data imposed on boundaries or at the initial time. Estimate a characteristic length and time. Predict symmetry and sign. After calculation, compare the result with those predictions and with at least one limit. If the result disagrees, decide whether the algebra, the approximation, or the initial intuition needs revision.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A mode amplitude obeys <i>dA/dt=-A/τ</i>. Without solving first, predict sign, equilibrium, and timescale; then solve.</p><p><b>Plan.</b> Use the derivative sign and fixed point before separating variables.</p><p><b>Solution.</b> For positive <i>A</i>, the derivative is negative; <i>A=0</i> is stable and <i>τ</i> sets the decay scale. Integration gives <i>A(t)=A<sub>0</sub>e<sup>−t/τ</sup></i>.</p><p><b>Interpretation.</b> The equation's character was visible before exact integration; the solution supplies quantitative detail.</p><p><b>Check.</b> At <i>t=τ</i>, the amplitude is <i>A<sub>0</sub>/e</i>, and the units require <i>τ</i> to be time.</p>",
    "heading": "Worked Example 1 - Reading a decay equation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A temperature feature of width <i>L</i> evolves with thermal diffusivity <i>D</i>, whose units are <i>m<sup>2</sup> s<sup>−1</sup></i>. Estimate the spreading time.</p><p><b>Plan.</b> Build a time from (L) and (D) by dimensional analysis.</p><p><b>Solution.</b> The combination with time units is <i>t<sub>d</sub>~ L<sup>2</sup>/D</i>. Doubling feature width makes diffusion about four times slower.</p><p><b>Interpretation.</b> A scale estimate can guide numerical time steps and reveal implausible exact answers.</p><p><b>Check.</b> Metres squared divided by metres squared per second gives seconds.</p>",
    "heading": "Worked Example 2 - Scaling before solving diffusion",
    "kind": "example"
   },
   {
    "body": "<p>If two different boundary conditions are applied to the same differential equation, must the solutions be the same?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The law fixes local relations, while boundary and initial data select a particular solution. Ignoring those data confuses an equation with a fully posed physical problem.</p>"
   },
   {
    "body": "<p>Physical intuition is not permission to ignore equations, and formal exactness is not permission to ignore physical meaning. The two constrain each other. A useful intuition produces falsifiable sign, scale, and symmetry predictions; a useful calculation is audited against them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-07-12.webp\" alt=\"Scalar Vector Fields · + · direction is tangent; density represents magnitude\"></button><figcaption>Scalar contours and vector arrows show complementary field information and physical questions.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "2",
  "title": "Scalar and vector fields-T and h",
  "page": 7,
  "groups": [
   {
    "body": "<p>A nonuniform solid provides two fields with distinct transformation behavior. Temperature (T(x,y,z)) is scalar: changing axes changes its coordinate formula but not the measured number at a point. Heat-flow density <b><i>h</i></b> <i>(x,y,z)</i> is vector: it points with energy transport and its magnitude is power crossing a perpendicular unit area. For an oblique surface only the normal projection crosses. Isothermal surfaces organize the scalar field, while arrows organize the flux field.</p><p>The central claim is <b>temperature assigns one scalar to each point while heat-flow density assigns a vector whose</b> <b>normal component measures power per area</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>(d(Q)/dt)/Δ a=</i> <b><i>h</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A level surface <i>T=constant</i> joins points of equal temperature. Closely spaced levels signal rapid spatial change, while tangent motion along one level produces no first-order temperature change.</p>",
    "heading": "Scalar contours"
   },
   {
    "body": "<p>The dot product <b><i>h</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> is signed thermal power per area through a patch. Changing the surface orientation changes the measured crossing rate without changing the field.</p>",
    "heading": "Heat-flow vector"
   },
   {
    "body": "<p>Name the physical quantity and its units before classifying it. For a scalar, draw level sets. For a vector, draw an arrow and the surface normal, then take the dot product. Decide which side of the surface counts positive. Multiply a flux density by area only when it is uniform or when an average is explicitly justified.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform <b><i>h</i></b> <i>=600</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i> W m<sup>−2</sup></i> meets a <i>0.020 m<sup>2</sup></i> patch whose unit normal is <i>(</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>)/√(2)</i>. Find signed power.</p><p><b>Plan.</b> Project onto the normal and multiply by area.</p><p><b>Solution.</b> The normal component is <i>600/√(2) W m<sup>−2</sup></i>, so <i>(d(Q)/dt)=(600/√(2))(0.020)=8.49 W</i>.</p><p><b>Interpretation.</b> The oblique patch passes less power per area than a perpendicular patch.</p><p><b>Check.</b> Reversing the normal changes the sign but not the physical magnitude crossing the patch.</p>",
    "heading": "Worked Example 3 - Oblique heat-flow measurement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two temperature maps use contour intervals of <i>5 K</i>. In region A adjacent contours are <i>1 cm</i> apart; in B they are <i>4 cm</i> apart. Compare gradient magnitudes qualitatively.</p><p><b>Plan.</b> Approximate normal change divided by normal distance.</p><p><b>Solution.</b> Region A has about <i>5 K/0.01 m=500 K m<sup>−1</sup></i>; B has about <i>125 K m<sup>−1</sup></i>. A is four times steeper.</p><p><b>Interpretation.</b> The level value interval must be considered together with spatial spacing.</p><p><b>Check.</b> If both maps used the same interval, closer contours must mean larger gradient magnitude.</p>",
    "heading": "Worked Example 4 - Reading contour spacing",
    "kind": "example"
   },
   {
    "body": "<p>Is heat-flow density a velocity?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It has units of power per area and represents energy transport rate density. A material may be stationary while conducting heat.</p>"
   },
   {
    "body": "<p>A component such as (<i>h<sub>x</sub></i>) is not heat flow through every surface. It is the flow density through a surface with normal along (+x). An arbitrarily tilted surface requires <b><i>h</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>, and a finite nonuniform surface requires integration.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-09-14.webp\" alt=\"Gradient Contours · steepest increase · position\"></button><figcaption>Gradient arrows cross scalar contours normally and point toward fastest increase.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "3",
  "title": "Derivatives of fields-the gradient",
  "page": 9,
  "groups": [
   {
    "body": "<p>A scalar changes differently in different directions, so one coordinate derivative cannot describe its spatial variation invariantly. The three Cartesian partial derivatives transform together as a vector: the gradient. Its dot product with a small displacement gives the first-order scalar change. Consequently its projection along a unit direction is the directional derivative, its direction is steepest ascent, and it is normal to level surfaces.</p><p>The central claim is <b>the gradient packages all first spatial derivatives of a scalar into a vector that points toward</b> <b>steepest increase</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>T=(∂ T/∂ x)</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+(∂ T/∂ y)</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>+(∂ T/∂ z)</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span><i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For unit vector <span class=\"fl-inline\">\\hat{\\mathbf{s}}</span>, the rate of change along that direction is <i>dT/ds=</i> ∇ <i>T·</i> <span class=\"fl-inline\">\\hat{\\mathbf{s}}</span>. The maximum projection is <i>|</i> ∇ <i>T|</i>.</p>",
    "heading": "Directional derivative"
   },
   {
    "body": "<p>Because every tangent displacement on a level surface has <i>dT=0</i>, the gradient is perpendicular to that surface. Its sign points toward increasing values, not toward heat flow unless a separate constitutive law supplies a minus sign.</p>",
    "heading": "Gradient geometry"
   },
   {
    "body": "<p>Differentiate the scalar with respect to each coordinate while holding the others fixed. Assemble components with basis vectors. Evaluate at the requested point. For change along a direction, normalize the direction before taking a dot product. Check that gradient units equal scalar units divided by length and that the vector is perpendicular to an independently drawn level curve.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>T=x<sup>2</sup>+2xy+3z</i>, find ∇ <i>T</i> at <i>(1,-1,2)</i>.</p><p><b>Plan.</b> Differentiate componentwise before substituting coordinates.</p><p><b>Solution.</b> ∇ <i>T=(2x+2y)</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+2x</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>+3</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>. At the point this is <i>0</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+2</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>+3</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>.</p><p><b>Interpretation.</b> The scalar value's dependence on (z) is linear, so the (z)-slope is constant.</p><p><b>Check.</b> A small step <i>d</i> <b><i>r</i></b> predicts <i>dT=2dy+3dz</i> at this point.</p>",
    "heading": "Worked Example 5 - Polynomial gradient",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a point ∇ <i>T=(6</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>-2</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>) K m<sup>−1</sup></i>. Find the derivative along direction <i>3</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+4</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>.</p><p><b>Plan.</b> Normalize the direction, then project.</p><p><b>Solution.</b> The unit direction is <i>(3</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+4</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>)/5</i>. Thus <i>dT/ds=(6)(3/5)+(-2)(4/5)=2.0 K m<sup>−1</sup></i>.</p><p><b>Interpretation.</b> Although the path has a positive (y)-component, the negative (y)-gradient partly cancels the (x) increase.</p><p><b>Check.</b> The magnitude <i>2.0</i> is below <i>|</i> ∇ <i>T|=√(40)</i>, as every projection must be.</p>",
    "heading": "Worked Example 6 - Directional slope",
    "kind": "example"
   },
   {
    "body": "<p>Could a nonzero gradient be tangent to a contour of the same scalar field?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No, not at a smooth regular point. Motion tangent to a contour produces zero first-order scalar change, so the tangent is perpendicular to the gradient.</p>"
   },
   {
    "body": "<p>The gradient is not 'the derivative' without qualification; it is the vector that generates every directional derivative by projection. Also, ∇ <i>T</i> points uphill in temperature, while ordinary conductive heat flow points downhill and therefore carries a negative material coefficient.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-11-20.webp\" alt=\"Nabla Operations Tree · Nabla · input · Operations · relation · Tree · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>The nabla operator produces gradient, divergence, curl, and Laplacian with different outputs.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "4",
  "title": "The operator ∇",
  "page": 11,
  "groups": [
   {
    "body": "<p>Writing the three derivative operators as ∇ is an abstraction with great power and one danger. It transforms like a vector in Cartesian coordinates, so familiar dot and cross notation organizes invariant derivatives. Yet it is hungry: until it acts on a field to its right, it remains an operator rather than a measured vector. Multiplication order matters because derivatives also act on spatially varying coefficients through the product rule.</p><p>The central claim is <b>nabla is a vector differential operator whose right-hand operand and ordering determine what</b> <b>gets differentiated</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>=</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i> ∂<sub>x</sub>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i> ∂<sub>y</sub>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span><i> ∂<sub>z</sub>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The expression ∇ <i>T</i> is a vector field; <i>T</i> ∇ remains an operator waiting to act. Ordinary commutation fails because ∇ <i>(Tf)=T</i> ∇ <i>f+f</i> ∇ <i>T</i>.</p>",
    "heading": "Operator versus value"
   },
   {
    "body": "<p>The component derivatives mix under rotations in the same way vector components do, which is why ∇ <i>T</i>, ∇ <i>·</i> <b><i>A</i></b>, and ∇ <i>×</i> <b><i>A</i></b> have invariant scalar or vector character.</p>",
    "heading": "Coordinate invariance"
   },
   {
    "body": "<p>Place parentheses around the exact operand of every differential operator. Expand into components before rearranging. Apply product rules whenever a multiplier varies in space. Only after differentiation may ordinary scalar and vector algebra be used on the resulting values. When changing coordinates, use the correct coordinate form of the operator rather than copying the Cartesian component formula blindly.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>T=x<sup>2</sup></i> and <i>f=x<sup>3</sup></i> in one dimension. Compare <i>T(df/dx)</i> with <i>d(Tf)/dx</i>.</p><p><b>Plan.</b> Evaluate the two operator orderings explicitly.</p><p><b>Solution.</b> <i>T(df/dx)=x<sup>2</sup>(3x<sup>2</sup>)=3x<sup>4</sup></i>, while <i>d(Tf)/dx=d(x<sup>5</sup>)/dx=5x<sup>4</sup></i>. The missing <i>2x<sup>4</sup></i> is <i>f(dT/dx)</i>.</p><p><b>Interpretation.</b> A variable coefficient cannot be commuted through differentiation without a product-rule correction.</p><p><b>Check.</b> If (T) were constant, the two expressions would agree.</p>",
    "heading": "Worked Example 7 - Order matters",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A field has ∇ <i>T=5</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i> K m<sup>−1</sup></i>. Axes rotate so <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>'=(</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>)/√(2)</i>. Find the (x')-derivative.</p><p><b>Plan.</b> Project the geometric gradient onto the new unit axis.</p><p><b>Solution.</b> <i>∂ T/∂ x'=</i> ∇ <i>T·</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>'=5/√(2) K m<sup>−1</sup></i>.</p><p><b>Interpretation.</b> Components change while the underlying gradient vector remains the same geometric object.</p><p><b>Check.</b> The squared components in a complete rotated basis still sum to <i>25 K<sup>2</sup> m<sup>−2</sup></i>.</p>",
    "heading": "Worked Example 8 - Rotated directional derivative",
    "kind": "example"
   },
   {
    "body": "<p>Why does <i>T</i> ∇ not mean the same thing as ∇ <i>T</i>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The first is a scalar times an unsatisfied differential operator; the second is the result of differentiating (T). If another field follows, product rules make the ordering difference observable.</p>"
   },
   {
    "body": "<p>The resemblance of ∇ to a vector licenses useful notation, not every step of ordinary vector algebra. It cannot be canceled like a number, and its placement relative to variable coefficients cannot be changed without tracking what it differentiates.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "5",
  "title": "Operations with ∇",
  "page": 13,
  "groups": [
   {
    "body": "<p>Two first derivatives of a vector field have especially direct meanings. Divergence is scalar and measures signed net outflow from a vanishingly small box per volume. Curl is axial vector and measures signed circulation per area in the plane normal to its direction. A source-like field can have positive divergence, a sink negative divergence, and an incompressible flow zero divergence. Rigid rotation has nonzero curl even though material does not flow outward.</p><p>The central claim is <b>dotting nabla with a vector gives local source strength, while crossing nabla with a vector gives</b> <b>local circulation density</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>·</i> <b><i>A</i></b> <i>=∂<sub>x</sub>A<sub>x</sub>+∂<sub>y</sub>A<sub>y</sub>+∂<sub>z</sub>A<sub>z</sub>,</i> ∇ <i>×</i> <b><i>A</i></b> <i>=(∂<sub>y</sub>A<sub>z</sub>-∂<sub>z</sub>A<sub>y</sub>)</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+(∂<sub>z</sub>A<sub>x</sub>-∂<sub>x</sub>A<sub>z</sub>)</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>+(∂<sub>x</sub>A<sub>y</sub>-∂<sub>y</sub>A<sub>x</sub>)</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span><i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The sum of like-coordinate component derivatives compares what leaves opposite faces of a tiny box. Positive ∇ <i>·</i> <b><i>A</i></b> means more field flux leaves than enters locally.</p>",
    "heading": "Divergence"
   },
   {
    "body": "<p>The curl component along a normal equals limiting circulation per area with right-hand orientation. Cross derivatives compare tangential field values on opposite sides of a small loop.</p>",
    "heading": "Curl"
   },
   {
    "body": "<p>Write all vector components as functions. For divergence, differentiate each component with respect to its matching coordinate and add. For curl, expand the determinant carefully and check cyclic signs. Interpret at the requested point: source or sink for divergence; axis and sense for curl. Verify output type-divergence scalar, curl vector-and units of field per length.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=2x</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>-y</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>+4z</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, find divergence and curl.</p><p><b>Plan.</b> Differentiate matching components for divergence and cross components for curl.</p><p><b>Solution.</b> ∇ <i>·</i> <b><i>A</i></b> <i>=2-1+4=5</i>. All cross derivatives vanish, so ∇ <i>×</i> <b><i>A</i></b> <i>=</i> <b><i>0</i></b>.</p><p><b>Interpretation.</b> The field has uniform source strength but no local circulation density.</p><p><b>Check.</b> Both results are position independent because the field is linear with diagonal component dependence.</p>",
    "heading": "Worked Example 9 - Source-like linear field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>v</i></b> <i>=</i> <b><i>Ω</i></b> <i>×</i> <b><i>r</i></b> with <b><i>Ω</i></b> <i>=Ω</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, compute divergence and curl.</p><p><b>Plan.</b> Write <b><i>v</i></b> <i>=-Ω y</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+Ω x</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>.</p><p><b>Solution.</b> The divergence is zero. The curl is <i>2Ω</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>.</p><p><b>Interpretation.</b> Rigid rotation has no local expansion, yet a paddle wheel rotates with angular velocity <i>Ω</i>; curl is twice that angular velocity.</p><p><b>Check.</b> The result vanishes when <i>Ω=0</i> and has inverse-time units.</p>",
    "heading": "Worked Example 10 - Rigid rotation",
    "kind": "example"
   },
   {
    "body": "<p>Can a field have zero divergence and nonzero curl at the same point?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Rigid rotation is the standard example: no net flow leaves a tiny volume, but there is definite local circulation.</p>"
   },
   {
    "body": "<p>Divergence is not the derivative of vector magnitude, and curl is not merely whether drawn lines look curved. Both depend on specific component derivatives. A radial inverse-square field has straight field lines yet can have nontrivial divergence at its singular source.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-15-13.webp\" alt=\"Divergence Source Sink · + · direction is tangent; density represents magnitude\"></button><figcaption>Tiny boxes distinguish positive divergence, negative divergence, and balanced through-flow.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "6",
  "title": "The differential equation of heat flow",
  "page": 15,
  "groups": [
   {
    "body": "<p>Heat conduction links a scalar field to a vector flux: thermal energy flows down temperature, so <b><i>h</i></b> <i>=-κ</i> ∇ <i>T</i> for an isotropic homogeneous material. Conservation then links divergence of that flux to the local rate of stored thermal energy. With volumetric heat capacity (<i>c<sub>V</sub></i>), the result is the diffusion equation. Curvature, not temperature alone, controls local time change: a hot point can initially stay unchanged if its nearby profile is exactly linear.</p><p>The central claim is <b>Fourier's downhill heat flow combined with local energy conservation yields the diffusion</b> <b>equation</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <b><i>h</i></b> <i>=-κ</i> ∇ <i>T, ∂ T/∂ t=D</i> ∇ <i><sup>2</sup>T, D=κ/c<sub>V</sub>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Positive conductivity <i>κ</i> makes heat flow opposite the temperature gradient. This is a material relation, not a geometric identity.</p>",
    "heading": "Constitutive law and minus sign"
   },
   {
    "body": "<p>Energy balance gives <i>c<sub>V</sub>∂<sub>t</sub>T=-</i> ∇ <i>·</i> <b><i>h</i></b>. Substituting Fourier's law gives <i>∂<sub>t</sub>T=D</i> ∇ <i><sup>2</sup>T</i>. A local maximum has negative Laplacian and cools.</p>",
    "heading": "Conservation and curvature"
   },
   {
    "body": "<p>State the control volume and outward normal. Write storage rate equals minus outward heat flux plus any source. Insert the constitutive relation only after the conservation sign is secure. For constant material properties, simplify to <i>D</i> ∇ <i><sup>2</sup>T</i>. Test a local maximum, a local minimum, and a linear profile to verify the sign.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In one dimension <i>T(x,0)=T<sub>0</sub>-Ax<sup>2</sup></i> near <i>x=0</i>, with <i>A&gt;0</i>. Find the initial rate at the origin.</p><p><b>Plan.</b> Use <i>∂<sub>t</sub>T=D∂<sub>x</sub><sup>2</sup>T</i>.</p><p><b>Solution.</b> The second derivative is <i>-2A</i>, so <i>∂<sub>t</sub>T(0,0)=-2DA</i>.</p><p><b>Interpretation.</b> The local maximum cools because more heat leaves than enters.</p><p><b>Check.</b> The sign reverses for a local minimum (<i>T<sub>0</sub></i>+<i>Ax<sup>2</sup></i>).</p>",
    "heading": "Worked Example 11 - Cooling at a local maximum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <i>T(x,t)=T<sub>b</sub>+A(t)cos(kx)</i>. Find the amplitude equation and solution.</p><p><b>Plan.</b> Insert the separated form into the one-dimensional heat equation.</p><p><b>Solution.</b> Because <i>∂<sub>x</sub><sup>2</sup>T=-k<sup>2</sup>Acos(kx)</i>, matching coefficients gives <i>dA/dt=-Dk<sup>2</sup>A</i>, so <i>A=A<sub>0</sub></i><span class=\"fl-inline\">e^{-Dk^2t}</span>.</p><p><b>Interpretation.</b> Short wavelengths with large (k) decay fastest, explaining smoothing.</p><p><b>Check.</b> The decay time (1/(<i>Dk<sup>2</sup></i>)) has time units and is positive.</p>",
    "heading": "Worked Example 12 - Sinusoidal smoothing",
    "kind": "example"
   },
   {
    "body": "<p>Can heat flow be nonzero while temperature at a point is not changing?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. In a steady linear temperature profile, heat flows through at a constant rate, but equal inflow and outflow give zero flux divergence and therefore zero local storage change.</p>"
   },
   {
    "body": "<p>The gradient controls flux; the Laplacian controls the local rate of temperature change. Confusing them predicts that every sloped temperature profile evolves, even when the same heat current simply passes through each small volume.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-17-19.webp\" alt=\"Curl Paddlewheel · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>A tiny paddle wheel reveals curl direction and twice the local rigid-rotation rate.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "7",
  "title": "Second derivatives of vector fields",
  "page": 17,
  "groups": [
   {
    "body": "<p>Applying spatial derivatives twice generates several apparent possibilities, but output type and smoothness restrict them. The divergence of a gradient is the scalar Laplacian. The curl of a gradient vanishes for a smooth single-valued scalar because mixed partial derivatives cancel. The divergence of a curl likewise vanishes. Curl of curl remains meaningful and can be rewritten as gradient of divergence minus the vector Laplacian. These identities are local statements and must be treated cautiously at singularities or across discontinuities.</p><p>The central claim is <b>successive nabla operations produce the Laplacian and constrained vector combinations, with</b> <b>identities set by smooth mixed derivatives</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i><sup>2</sup>ψ=</i> ∇ <i>·</i> ∇ <i>ψ,</i> ∇ <i>×</i> ∇ <i>ψ=</i> <b><i>0</i></b> <i>,</i> ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For a scalar, ∇ <i><sup>2</sup>ψ</i> measures summed curvature. In Cartesian coordinates the vector Laplacian applies the scalar Laplacian to each component, but that component shortcut changes in curvilinear bases.</p>",
    "heading": "Scalar and vector Laplacians"
   },
   {
    "body": "<p>Equality of continuous mixed partial derivatives makes ∇ <i>×</i> ∇ <i>ψ=0</i> and ∇ <i>·</i> ∇ <i>×</i> <b><i>A</i></b> <i>=0</i>. The identity ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b> reorganizes field equations.</p>",
    "heading": "Derivative identities"
   },
   {
    "body": "<p>Track the output after each operator: scalar to gradient vector, vector to divergence scalar or curl vector. Parenthesize the inner operation. Expand components to verify signs. Before invoking mixed-derivative cancellation, check that the field is smooth and single-valued throughout the domain under discussion.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>ψ=x<sup>2</sup>+2y<sup>2</sup>-3z<sup>2</sup></i>, compute ∇ <i><sup>2</sup>ψ</i>.</p><p><b>Plan.</b> Take the second derivative with respect to each coordinate and add.</p><p><b>Solution.</b> The three contributions are <i>2</i>, <i>4</i>, and <i>-6</i>, so ∇ <i><sup>2</sup>ψ=0</i>.</p><p><b>Interpretation.</b> Zero Laplacian means positive and negative curvatures balance; it does not mean the scalar is constant.</p><p><b>Check.</b> The gradient <i>2xx̂+4yŷ-6zẑ</i> has zero divergence, confirming the result.</p>",
    "heading": "Worked Example 13 - A scalar Laplacian",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <i>ψ=xyz</i>. Compute ∇ <i>×(</i> ∇ <i>ψ)</i>.</p><p><b>Plan.</b> Find the gradient, then cross-differentiate.</p><p><b>Solution.</b> ∇ <i>ψ=yzx̂+xzŷ+xyẑ</i>. Every curl component is a difference of equal mixed derivatives, so the result is <b><i>0</i></b>.</p><p><b>Interpretation.</b> The cancellation reflects path-independent scalar differences.</p><p><b>Check.</b> The polynomial is smooth everywhere, so the mixed-derivative identity applies without exception.</p>",
    "heading": "Worked Example 14 - Curl of a gradient",
    "kind": "example"
   },
   {
    "body": "<p>Does ∇ <i><sup>2</sup>ψ=0</i> imply ∇ <i>ψ=0</i>?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A linear scalar and many nontrivial harmonic functions have zero Laplacian but nonzero gradient. The Laplacian measures summed curvature, not slope.</p>"
   },
   {
    "body": "<p>The notation ∇ <i><sup>2</sup></i> does not mean ∇ <i>·</i> ∇ can be manipulated as an ordinary squared number in every expression. The operator must act on a specified field, and vector Laplacians require attention to coordinate bases.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-19-21.webp\" alt=\"Heat Diffusion Curvature · steepest increase · position\"></button><figcaption>Temperature curvature controls local heating or cooling while linear profiles carry steady heat.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "8",
  "title": "Pitfalls",
  "page": 20,
  "groups": [
   {
    "body": "<p>Compact notation invites compact mistakes. Nabla looks like a vector but differentiates everything in its declared scope. Cartesian formulas are not automatically valid in cylindrical or spherical coordinates because basis vectors vary. Mixed derivatives may fail at singularities or discontinuities. A zero divergence or curl is a local statement and does not by itself settle global topology. Units and output type remain strong defenses against invalid algebra.</p><p>The central claim is <b>vector-operator identities are reliable only when operand order, coordinate basis,</b> <b>differentiability, domain, and units are explicit</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>(f</i> <b><i>A</i></b> <i>)=product-rule terms, not merely f</i> ∇ <b><i>A</i></b> <i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Every varying factor inside an operator contributes. For example, ∇ <i>·(f</i> <b><i>A</i></b> <i>)=</i> ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b>. Parentheses define scope.</p>",
    "heading": "Scope and product rules"
   },
   {
    "body": "<p>Identities assume sufficient smoothness on the domain. Coordinate formulas carry scale factors. A field may look regular away from an excluded point yet possess a concentrated source there.</p>",
    "heading": "Domains, coordinates, and singularities"
   },
   {
    "body": "<p>Box the operand; note the coordinate system; list excluded points and interfaces; check smoothness; then expand. Confirm output type and units. Test with a constant field, a linear field, and one singular example. If two routes disagree, locate whether a boundary, product-rule term, or coordinate scale factor was omitted.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>f=x</i> and <b><i>A</i></b> <i>=x</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+y</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>, compute ∇ <i>·(f</i> <b><i>A</i></b> <i>)</i> directly and by product rule.</p><p><b>Plan.</b> Use both routes as a consistency check.</p><p><b>Solution.</b> Directly, <i>f</i> <b><i>A</i></b> <i>=x<sup>2</sup>x̂+xyŷ</i>, so divergence is (2x+x=3x). The product rule gives ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b> <i>=x+x(2)=3x</i>.</p><p><b>Interpretation.</b> The omitted gradient-of-(f) term would lose one third of the result.</p><p><b>Check.</b> Both independent routes agree and preserve field-per-length units.</p>",
    "heading": "Worked Example 15 - Product-rule rescue",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>/r<sup>2</sup></i>, the divergence is zero for <i>r&gt;0</i>. Explain why this does not imply zero flux through a sphere centered at the origin.</p><p><b>Plan.</b> Separate the regular domain from the excluded source point.</p><p><b>Solution.</b> On a sphere, <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>=(1/r<sup>2</sup>)r<sup>2</sup>dΩ=dΩ</i>, so flux is <i>4π</i>. The origin is singular and not part of the region where the pointwise zero-divergence calculation applied.</p><p><b>Interpretation.</b> A concentrated source can be encoded at a singularity even when ordinary divergence vanishes everywhere else.</p><p><b>Check.</b> A sphere not enclosing the origin has zero net flux, consistent with the domain-sensitive statement.</p>",
    "heading": "Worked Example 16 - A singular radial field",
    "kind": "example"
   },
   {
    "body": "<p>May one use the Cartesian divergence formula on spherical components without modification?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Spherical basis vectors and coordinate scale factors vary with position. One must use the correct spherical-coordinate operator or transform the full field to Cartesian components first.</p>"
   },
   {
    "body": "<p>Memorized identities are not magic erasers for singularities, boundaries, or topology. Always state where the field is smooth and which region is included. A local derivative result and a global integral can appear contradictory only when their domains or hypotheses have been mismatched.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 31,
  "groups": [
   {
    "body": "<p>Scalar fields assign numbers; vector fields assign geometric vectors. The gradient is the vector of steepest scalar increase and generates directional derivatives by projection. Nabla is an ordered vector differential operator. Divergence is local outward flux density, curl is local circulation density, and the Laplacian is divergence of a gradient. Fourier conduction <b><i>h</i></b> <i>=-κ</i> ∇ <i>T</i> plus energy conservation yields <i>∂<sub>t</sub>T=D</i> ∇ <i><sup>2</sup>T</i>. Smooth mixed derivatives imply curl of a gradient and divergence of a curl vanish. Operator order, product rules, coordinate basis, units, differentiability, singularities, and domain topology must be checked before using compact identities.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">dT=\\nabla  T\\cdot  d\\mathbf r</span><p>First-order scalar change under a small displacement.</p><span class=\"fl-display\">\\nabla  T=\\partial _xT\\hat{\\mathbf x}+\\partial _yT\\hat{\\mathbf y}+\\partial _zT\\hat{\\mathbf z}</span><p>Cartesian gradient.</p><span class=\"fl-display\">D_{\\hat{\\mathbf s}}T=\\nabla  T\\cdot \\hat{\\mathbf s}</span><p>Directional derivative along a unit direction.</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=\\partial _xA_x+\\partial _yA_y+\\partial _zA_z</span><p>Divergence in Cartesian coordinates.</p><span class=\"fl-display\">\\nabla \\times\\mathbf A=(\\partial _yA_z-\\partial _zA_y)\\hat{\\mathbf x}+(\\partial _zA_x-\\partial _xA_z)\\hat{\\mathbf y}+(\\partial _xA_y-\\partial _yA_x)\\hat{\\mathbf z}</span><p>Curl in Cartesian coordinates.</p><span class=\"fl-display\">\\nabla ^2T=\\partial _x^2T+\\partial _y^2T+\\partial _z^2T</span><p>Scalar Laplacian in Cartesian coordinates.</p><span class=\"fl-display\">\\mathbf h=-\\kappa\\nabla  T</span><p>Fourier heat-conduction law for an isotropic material.</p><span class=\"fl-display\">\\frac{\\partial  T}{\\partial  t}=D\\nabla ^2T</span><p>Heat or diffusion equation for constant properties and no internal source.</p><span class=\"fl-display\">\\nabla \\times\\nabla \\psi=\\mathbf 0,\\quad \\nabla \\cdot (\\nabla \\times\\mathbf A)=0</span><p>Smooth-field vector identities.</p>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>scalar field:</b> One coordinate-independent number assigned to every point.</li><li><b>vector field:</b> A geometric vector assigned to every point.</li><li><b>level surface:</b> Set of points with one scalar-field value.</li><li><b>gradient:</b> Vector of steepest scalar increase.</li><li><b>directional derivative:</b> Rate of scalar change along a specified unit direction.</li><li><b>nabla:</b> Vector differential operator whose operand and order matter.</li><li><b>divergence:</b> Scalar local net outward flux per volume.</li><li><b>curl:</b> Vector local circulation per area, directed by right-hand orientation.</li><li><b>Laplacian:</b> Sum of same-coordinate second derivatives; divergence of a gradient.</li><li><b>thermal conductivity:</b> Material coefficient connecting temperature gradient to heat-flow density.</li><li><b>diffusivity:</b> Coefficient setting the rate at which spatial variations smooth.</li><li><b>singularity:</b> Point or set where a field or its ordinary derivatives are not defined.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
