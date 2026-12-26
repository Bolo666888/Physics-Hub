Feynman.add('1-22', 'lessons', [
 {
  "id": "1",
  "title": "Addition and multiplication",
  "page": 4,
  "groups": [
   {
    "body": "<p>An operation takes allowed inputs and returns an output. Addition on integers assigns <i>a+b</i> to an ordered pair <i>(a,b)</i>. Multiplication assigns <i>ab</i>. Their familiar laws include</p><span class=\"fl-display\">a+b=b+a,\\quad ab=ba</span><span class=\"fl-display\">(a+b)+c=a+(b+c),\\quad (ab)c=a(bc)</span><p>and</p><span class=\"fl-display\">a(b+c)=ab+ac</span><p>The first pair expresses commutativity, the second associativity, and the third distributivity. These are not merely typographical conveniences. They justify rearranging a calculation without changing its result.</p><p>Closure must be named with a set. Integers are closed under addition and multiplication because sums and products of integers remain integers. Positive integers are not closed under subtraction: <i>3-5</i> leaves the set. Rational numbers are closed under division only when the divisor is nonzero.</p><p>The additive identity <i>0</i> satisfies <i>a+0=a</i>. The multiplicative identity <i>1</i> satisfies <i>a·1=a</i>. An additive inverse of <i>a</i> is <i>-a</i>, while a multiplicative inverse of nonzero <i>a</i> is <i>1/a</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-05-22.webp\" alt=\"a + b · addition · ab · multiplication · elements · same set · closure, identity, inverse, distributivity · Algebra studies operations and the rules they satisfy\"></button><figcaption>Addition and multiplication share structural laws but have different identities, inverses, and domain restrictions.</figcaption></figure>",
    "heading": "Operations and their laws"
   },
   {
    "body": "<p><b>Problem.</b> Justify the transformation <i>7(x+3)=7x+21</i>.</p><p><b>Work.</b> Apply distributivity:</p><span class=\"fl-display\">7(x+3)=7x+7\\cdot3=7x+21</span><p><b>Interpretation.</b> The step is valid in any structure where multiplication distributes over addition and the symbols have compatible meaning.</p><p><b>Check.</b> At <i>x=2</i>, both forms equal <i>35</i>. A numerical check supports but does not prove the general identity; the law supplies the proof.</p>",
    "heading": "Worked Example 1 - Name the law",
    "kind": "example"
   },
   {
    "body": "<p>For positive integers, <i>na</i> can be introduced as <i>a</i> added <i>n</i> times. That interpretation becomes inadequate when <i>n</i> is negative, fractional, irrational, complex, a matrix, or an operator. Algebra extends multiplication by preserving structural laws and continuity where appropriate.</p><p>For example, multiplying a vector by <i>1/2</i> is not repeating the vector a half-integer number of times. It scales magnitude. Matrix multiplication composes linear transformations and is generally not commutative:</p><span class=\"fl-display\">\\mathbf A\\mathbf B\\ne\\mathbf B\\mathbf A</span><p>Thus one must not transfer every property of real-number multiplication to every operation that uses a multiplication symbol.</p>",
    "heading": "Repeated addition is not the whole meaning of multiplication"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf A=\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix},\\quad \\mathbf B=\\begin{pmatrix}1&amp;0\\\\1&amp;1\\end{pmatrix}</span><p>Then</p><span class=\"fl-display\">\\mathbf A\\mathbf B=\\begin{pmatrix}2&amp;1\\\\1&amp;1\\end{pmatrix},\\quad \\mathbf B\\mathbf A=\\begin{pmatrix}1&amp;1\\\\1&amp;2\\end{pmatrix}</span><p>The products differ.</p><p><b>Interpretation.</b> Performing a shear in one direction and then another need not equal reversing their order.</p><p><b>Check.</b> Both products remain associative with a third compatible matrix even though commutativity fails.</p>",
    "heading": "Worked Example 2 - A noncommutative product",
    "kind": "example"
   },
   {
    "body": "<p>Does associativity imply commutativity?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>No. Associativity lets us replace <span class=\"fl-inline\">(AB)C</span> by <span class=\"fl-inline\">A(BC)</span> without swapping factors. For an example where order matters, double a number and then add one. Starting from <span class=\"fl-inline\">3</span> gives <span class=\"fl-inline\">7</span>. Adding one and then doubling gives <span class=\"fl-inline\">8</span>. Function composition is associative, yet these functions do not commute.</p>"
   },
   {
    "body": "<p>Physical quantities carry dimensions. Terms may be added only when they have the same dimensions. Multiplication combines dimensions:</p><span class=\"fl-display\">[F][x]=(\\mathrm{kg\\,m\\,s^{-2}})(\\mathrm m)=\\mathrm{kg\\,m^2\\,s^{-2}}</span><p>the dimension of energy. An equation such as <i>v+t</i> is not physically meaningful because velocity and time cannot be added.</p><p>Dimension checking is a structural algebra test, not a substitute for the physical law. Two wrong expressions can share dimensions, but expressions with inconsistent dimensions cannot represent the same physical quantity.</p>",
    "heading": "Algebra with units"
   },
   {
    "body": "<p>From <i>T=2π√(m/k)</i>, solve for <i>k</i>:</p><span class=\"fl-display\">\\frac T{2\\pi}=\\sqrt{\\frac mk},\\quad \\frac{T^2}{4\\pi^2}=\\frac mk,\\quad k=\\frac{4\\pi^2m}{T^2}</span><p>Since <i>[m/T<sup>2</sup>]=kg s<sup>−2</sup>=N m<sup>−1</sup></i>, the result has stiffness units.</p><p><b>Check.</b> Larger <i>k</i> should shorten <i>T</i>, and the inverse-square dependence is consistent.</p>",
    "heading": "Worked Example 3 - Dimension-preserving rearrangement",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Inverse operations",
  "page": 7,
  "groups": [
   {
    "body": "<p>Subtraction reverses addition:</p><span class=\"fl-display\">(a+b)-b=a</span><p>Division reverses multiplication when the multiplier is nonzero:</p><span class=\"fl-display\">\\frac{ab}b=a,\\quad b\\ne0</span><p>The condition matters. Division by zero cannot be defined consistently as an ordinary inverse because <i>0x=0</i> for every <i>x</i>. If <i>1/0</i> were a number <i>q</i>, multiplication would require <i>0q=1</i>, contradicting <i>0q=0</i>.</p><p>Inverse operations support equation solving only when applied to both sides and when their restrictions are satisfied. Adding the same quantity to both sides is reversible. Squaring both sides is not one-to-one over the reals and can introduce extraneous solutions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-07-18.webp\" alt=\"input x output y recover x · f f inverse · An inverse undoes an operation on its permitted domain\"></button><figcaption>Operation arrows are reversed by subtraction, division, roots, and logarithms only on domains where the inverse is defined.</figcaption></figure>",
    "heading": "Undoing an operation"
   },
   {
    "body": "<p>Solve <i>√(x+1)=x-1</i> over the reals.</p><p>The square root requires <i>x≥-1</i>, and the right side must be nonnegative, so <i>x≥1</i>. Squaring gives</p><span class=\"fl-display\">x+1=(x-1)^2=x^2-2x+1</span><p>so</p><span class=\"fl-display\">x^2-3x=0,\\quad x=0\\text{ or }x=3</span><p>The domain condition rejects <i>x=0</i>. Substitution confirms <i>x=3</i>:</p><span class=\"fl-display\">\\sqrt4=2=3-1</span><p><b>Interpretation.</b> Squaring produced a candidate that did not satisfy the original equation.</p>",
    "heading": "Worked Example 4 - Reversible and irreversible steps",
    "kind": "example"
   },
   {
    "body": "<p>The reciprocal of a nonzero number <i>a</i> is <i>1/a</i>. The reciprocal of a function value is <i>1/f(x)</i>. An inverse function <i>f<sup>−1</sup></i>, when it exists on a chosen domain, reverses input and output:</p><span class=\"fl-display\">f^{-1}(f(x))=x</span><p>These are different. If <i>f(x)=2x+3</i>, then</p><span class=\"fl-display\">f^{-1}(y)=\\frac{y-3}2</span><p>whereas</p><span class=\"fl-display\">\\frac1{f(x)}=\\frac1{2x+3}</span><p>An inverse function requires one-to-one behavior on the selected domain. The function <i>x<sup>2</sup></i> is not one-to-one over all real numbers, but its restriction to <i>x≥0</i> has inverse <i>√(x)</i>.</p>",
    "heading": "Reciprocal versus inverse function"
   },
   {
    "body": "<p><b>Problem.</b> Find the inverse of <span class=\"fl-inline\">f(x)=x^2-4</span> for <span class=\"fl-inline\">x\\ge0</span>. Which values can be inputs to the inverse?</p><p><b>Solution.</b> Set <span class=\"fl-inline\">y=x^2-4</span>, then add four to obtain <span class=\"fl-inline\">x^2=y+4</span>. The original domain excludes a negative <span class=\"fl-inline\">x</span>, so use the nonnegative square root.</p><span class=\"fl-display\">x=\\sqrt{y+4}</span><p>The expression under the root must be nonnegative. Thus the range of the original function becomes the domain of the inverse.</p><span class=\"fl-display\">f^{-1}(y)=\\sqrt{y+4},\\quad y\\ge-4</span><p><b>Check.</b> Starting at <span class=\"fl-inline\">x=3</span> gives <span class=\"fl-inline\">f(3)=5</span> and then <span class=\"fl-inline\">f^{-1}(5)=3</span>. Without the domain restriction, <span class=\"fl-inline\">-3</span> would also map to <span class=\"fl-inline\">5</span> and the inverse could not choose between them.</p>",
    "heading": "Worked Example 5 - Invert with a domain",
    "kind": "example"
   },
   {
    "body": "<p>Why is taking a square root not a globally single-valued inverse of squaring over all reals?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Squaring maps <i>x</i> and <i>-x</i> to the same result. An inverse cannot know which preimage was intended unless the original domain is restricted or both roots are treated as a multivalued solution set.</p>"
   },
   {
    "body": "<p>A sensor reports <span class=\"fl-inline\">y=ax+b</span> for a displacement <span class=\"fl-inline\">x</span>. A calibration with the sensor at rest tells you <span class=\"fl-inline\">b</span>. Subtract that offset first, then divide by the sensitivity <span class=\"fl-inline\">a</span>.</p><span class=\"fl-display\">x=\\frac{y-b}{a},\\qquad \\Delta x=\\frac{\\Delta y}{a}.</span><p>The second relation follows by subtracting the estimates for two readings. If <span class=\"fl-inline\">a=0</span>, every displacement produces the same output and inversion is impossible. If <span class=\"fl-inline\">a</span> is small but nonzero, the inverse exists, yet a tiny reading error produces a large displacement error. This is why an experiment needs a well-chosen response range even when the algebra has a unique answer.</p>",
    "heading": "Inverting a measurement"
   },
   {
    "body": "<p>An <i>n</i>th root reverses an <i>n</i>th power on a suitable domain. A logarithm reverses an exponential:</p><span class=\"fl-display\">b^{\\log_b x}=x,\\quad x&gt;0,\\quad b&gt;0,\\quad b\\ne1</span><p>The laws</p><span class=\"fl-display\">\\log_b(xy)=\\log_b x+\\log_b y</span><p>and</p><span class=\"fl-display\">\\log_b(x^r)=r\\log_b x</span><p>translate multiplication and powers into addition and scalar multiplication. Historically, this translation made long numerical calculations much easier. Structurally, it is an isomorphism between positive multiplication and real addition.</p>",
    "heading": "Roots and logarithms"
   }
  ]
 },
 {
  "id": "3",
  "title": "Abstraction and generalization",
  "page": 10,
  "groups": [
   {
    "body": "<p>Abstraction ignores irrelevant material details while preserving relations. Real numbers, complex numbers, vectors, matrices, functions, rotations, and logical operations can each support operations with some familiar laws.</p><p>An additive group has a closed associative operation, an identity, and inverses. If its operation is also commutative, it is an abelian group. A field, such as the rational, real, or complex numbers, supports addition and multiplication with the usual field laws and multiplicative inverses for every nonzero element.</p><p>One need not master formal abstract algebra vocabulary to use its discipline: state the set, define the operation, and check which laws actually hold.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-10-23.webp\" alt=\"numbers · + and x · vectors · + and scaling · functions · composition · shared structural laws · Different objects can realize the same abstract algebra\"></button><figcaption>Numbers, vectors, matrices, functions, and transformations share selected algebraic laws without sharing every property.</figcaption></figure>",
    "heading": "Keep the laws, vary the objects"
   },
   {
    "body": "<p>Let <i>f(t)</i> and <i>g(t)</i> be solutions of <i>y''+4y=0</i>. Their sum and constant multiples are also solutions. The zero function is an additive identity, and <i>-f</i> is an additive inverse. The solution set is closed under addition and scalar multiplication.</p><p><b>Interpretation.</b> A set of functions can have vector-space structure even though its elements are not arrows.</p><p><b>Check.</b> Multiplying two solutions is not part of the required vector-space operation and generally leaves the solution set.</p>",
    "heading": "Worked Example 6 - Functions form a vector space",
    "kind": "example"
   },
   {
    "body": "<p><b>Start with a positive integer exponent.</b> Repeated multiplication defines <span class=\"fl-inline\">a^n</span>. For <span class=\"fl-inline\">a\\ne0</span> the rule <span class=\"fl-inline\">a^u a^v=a^{u+v}</span> requires <span class=\"fl-inline\">a^0a^n=a^n</span>. Cancel the nonzero factor to get <span class=\"fl-inline\">a^0=1</span>. Applying the same rule to opposite exponents gives</p><span class=\"fl-display\">a^{-n}a^n=a^{-n+n}=a^0=1</span><p>This identifies the negative power as the reciprocal.</p><span class=\"fl-display\">a^{-n}=\\frac1{a^n}</span><p>The restriction on <span class=\"fl-inline\">a</span> matters because <span class=\"fl-inline\">0^n</span> has no multiplicative inverse.</p><p><b>Choose a consistent root.</b> Let <span class=\"fl-inline\">a&gt;0</span>, let <span class=\"fl-inline\">p</span> be an integer and let <span class=\"fl-inline\">q</span> be a positive integer. To preserve <span class=\"fl-inline\">(a^u)^v=a^{uv}</span> we need</p><span class=\"fl-display\">(a^{p/q})^q=a^p</span><p>Selecting the positive real root gives</p><span class=\"fl-display\">a^{p/q}=\\sqrt[q]{a^p}</span><p>For example,</p><span class=\"fl-display\">(a^{3/5})^5=a^3,\\quad a^{3/5}=\\sqrt[5]{a^3}</span><p>At <span class=\"fl-inline\">a=32</span> the fifth root is <span class=\"fl-inline\">2</span>, so the result is <span class=\"fl-inline\">2^3=8</span>. Raising <span class=\"fl-inline\">8</span> to the fifth power gives <span class=\"fl-inline\">32^3</span>, as required. When <span class=\"fl-inline\">p&lt;0</span> the reciprocal rule combines with the root rule to give</p><span class=\"fl-display\">a^{p/q}=\\frac1{a^{(-p)/q}}=\\frac1{\\sqrt[q]{a^{-p}}}</span><p>For a negative real base, a rational exponent in lowest terms with odd denominator can be given a real interpretation. Even roots of a negative number are not real. Keeping <span class=\"fl-inline\">a&gt;0</span> lets us use all rational exponents with one consistent choice of positive root.</p>",
    "heading": "Extending exponents by preserving the power laws"
   },
   {
    "body": "<p>The symbol <i>i</i> is defined by</p><span class=\"fl-display\">i^2=-1</span><p>Once addition and multiplication are defined consistently, consequences follow. Similarly, a matrix symbol gains meaning from its entries and multiplication rule. Algebraic manipulation is valid because of stated rules, not because a symbol resembles a familiar number.</p><p>Generalization must preserve consistency. Adding a new object cannot make <i>1=0</i> while retaining ordinary arithmetic; that collapse would make every number equal. The complex extension avoids contradiction by representing <i>a+bi</i> as an ordered pair with well-defined operations.</p>",
    "heading": "Symbols acquire meaning from rules"
   },
   {
    "body": "<p>On positive real numbers define</p><span class=\"fl-display\">a\\star b=ab</span><p>If this operation is renamed \"addition\" in a new representation, its identity is <i>1</i>, not <i>0</i>, and the inverse of <i>a</i> is <i>1/a</i>. Applying <i>ln</i> maps it to ordinary addition:</p><span class=\"fl-display\">\\ln(a\\star b)=\\ln a+\\ln b</span><p><b>Interpretation.</b> Identity and inverse belong to an operation, not to a symbol such as <i>+</i> by itself.</p>",
    "heading": "Worked Example 7 - An operation with a new identity",
    "kind": "example"
   },
   {
    "body": "<p>If an operation is called multiplication, must it commute?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Names suggest analogies but do not establish laws. Matrix multiplication, composition of rotations about different axes, and operator multiplication can fail to commute.</p>"
   },
   {
    "body": "<p>Algebraic structure lets one equation cover many systems. The linear combination principle applies to displacements, electric fields, wave amplitudes, and quantum states when the underlying equations are linear. Conservation laws often express invariance under transformations. Tensor and operator algebra preserve coordinate-independent meaning across representations.</p><p>The gain comes with a responsibility: do not generalize past hypotheses. Superposition fails for nonlinear equations. Division by an operator requires invertibility and boundary conditions. Canceling a vector factor is usually invalid because vectors do not support ordinary division.</p>",
    "heading": "Generalization in physics"
   },
   {
    "heading": "Self-check · Which root preserves the exponent?",
    "kind": "check",
    "body": "<p>Evaluate <span class=\"fl-inline\">16^{-3/4}</span> as a positive real power. Check the result by raising it to the fourth power. Would the fourth-power check alone detect an incorrect minus sign?</p>",
    "answer": "<p>The positive fourth root of <span class=\"fl-inline\">16</span> is <span class=\"fl-inline\">2</span>. Cube it, then take the reciprocal.</p><span class=\"fl-display\">16^{-3/4}=2^{-3}=\\frac18,\\qquad</span><span class=\"fl-display\">\\left(\\frac18\\right)^4=\\frac1{4096}=16^{-3}.</span><p>The value <span class=\"fl-inline\">-1/8</span> would pass the fourth-power check too. Positivity fixes the choice. The negative exponent requests a reciprocal.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Approximating irrational numbers",
  "page": 13,
  "groups": [
   {
    "body": "<p>An irrational number cannot be expressed as a ratio of integers, but it can be approximated to any desired finite precision by rational numbers. Decimal notation supplies nested intervals. For example,</p><span class=\"fl-display\">1.414&lt;\\sqrt2&lt;1.415</span><p>because</p><span class=\"fl-display\">1.414^2=1.999396&lt;2,\\quad 1.415^2=2.002225&gt;2</span><p>The interval width bounds the uncertainty due solely to truncation. More digits can be generated by systematic algorithms rather than guesswork.</p>",
    "heading": "Irrational does not mean unknowable"
   },
   {
    "body": "<p><b>Problem.</b> Bracket <span class=\"fl-inline\">\\sqrt3</span> using only comparisons of squares. How many bisections guarantee a bracket narrower than <span class=\"fl-inline\">0.001</span> starting with <span class=\"fl-inline\">[1,2]</span>?</p><p><b>Solution.</b> For <span class=\"fl-inline\">f(x)=x^2-3</span>, the endpoints have opposite signs and <span class=\"fl-inline\">f</span> is increasing on the bracket. The first midpoint gives <span class=\"fl-inline\">1.5^2=2.25&lt;3</span>, so keep <span class=\"fl-inline\">[1.5,2]</span>. The next midpoint gives <span class=\"fl-inline\">1.75^2=3.0625&gt;3</span>, so keep <span class=\"fl-inline\">[1.5,1.75]</span>.</p><p>Each step halves the width while retaining the root. After <span class=\"fl-inline\">n</span> steps the width is <span class=\"fl-inline\">2^{-n}</span>. Compare the powers of two on either side of <span class=\"fl-inline\">1000</span>.</p><span class=\"fl-display\">2^9=512&lt;1000&lt;1024=2^{10}.</span><p>Ten steps suffice. Carrying out the comparisons gives</p><span class=\"fl-display\">\\frac{1773}{1024}&lt;\\sqrt3&lt;\\frac{1774}{1024}.</span><p>The midpoint of this final bracket has error below <span class=\"fl-inline\">1/2048</span>. The bracket controls the error even when the decimal expansion of the root is unknown.</p>",
    "heading": "Worked Example 8 - Bisection for the square root of three",
    "kind": "example"
   },
   {
    "body": "<p>To solve <i>x<sup>2</sup>=N</i>, apply Newton's method to <i>f(x)=x<sup>2</sup>-N</i>:</p><span class=\"fl-display\">x_{n+1}=x_n-\\frac{x_n^2-N}{2x_n}=\\frac12\\left(x_n+\\frac N{x_n}\\right)</span><p>If <i>x<sub>n</sub></i> is too large, <i>N/x<sub>n</sub></i> is too small; their average balances the two estimates. Near the root, the number of correct digits roughly doubles each iteration.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-14-17.webp\" alt=\"iteration n · estimate · √4 = 2 · Newton iteration rapidly improves a square-root estimate\"></button><figcaption>Newton's square-root iteration averages an estimate with its reciprocal partner and rapidly closes on the fixed point.</figcaption></figure>",
    "heading": "Newton's square-root iteration"
   },
   {
    "body": "<p>Take <i>x<sub>0</sub>=3</i>. Then</p><span class=\"fl-display\">x_1=\\frac12\\left(3+\\frac{10}3\\right)\\approx3.1666667</span><p>Next,</p><span class=\"fl-display\">x_2\\approx\\frac12\\left(3.1666667+\\frac{10}{3.1666667}\\right)\\approx3.1622807</span><p>One more iteration gives</p><span class=\"fl-display\">x_3\\approx3.162277660</span><p>Squaring the last value returns <i>10</i> to the displayed precision.</p><p><b>Limitation.</b> A finite decimal is still an approximation. Convergence claims depend on arithmetic precision and a suitable nonzero starting value.</p>",
    "heading": "Worked Example 9 - Compute √(10)",
    "kind": "example"
   },
   {
    "body": "<p><b>Build the factors.</b> Begin with base <span class=\"fl-inline\">10</span> and repeatedly take square roots.</p><span class=\"fl-display\">10^{1/2},\\quad 10^{1/4},\\quad 10^{1/8},\\quad 10^{1/16},\\quad \\dots</span><p>Multiplying selected entries adds their exponents. For a target <span class=\"fl-inline\">1\\le y&lt;10</span>, start with product <span class=\"fl-inline\">1</span> and exponent <span class=\"fl-inline\">0</span>. Include a factor when the new product is at most <span class=\"fl-inline\">y</span>. Otherwise keep the old product and try the next, smaller factor. For other positive targets first factor out an integer power of ten.</p><p><b>Try <span class=\"fl-inline\">y=2</span>.</b> The initial factor <span class=\"fl-inline\">\\sqrt{10}</span> exceeds <span class=\"fl-inline\">2</span>. Accept <span class=\"fl-inline\">10^{1/4}\\simeq1.7783</span>. Multiplying by <span class=\"fl-inline\">10^{1/8}</span> would give <span class=\"fl-inline\">10^{3/8}\\simeq2.371</span>, so reject that step. The next two trial values are</p><span class=\"fl-display\">10^{1/4+1/16}\\simeq2.0535&gt;2,</span><span class=\"fl-display\">10^{1/4+1/32}\\simeq1.9110&lt;2.</span><p>Thus reject the sixteenth and include the thirty-second. The sum of the selected exponents is now <span class=\"fl-inline\">9/32</span>, while the rejected <span class=\"fl-inline\">5/16</span> is an upper bound.</p><span class=\"fl-display\">\\frac9{32}&lt;\\log_{10}2&lt;\\frac{10}{32}.</span><p>Each decision fixes one binary digit of the exponent. Continuing the comparisons gives</p><span class=\"fl-display\">\\log_{10}2\\approx0.30103</span><p>This construction explains the logarithm's addition rule directly. Multiplication of the table entries is recorded by addition of their exponent weights.</p>",
    "heading": "Successive roots build logarithms"
   },
   {
    "body": "<p><b>Problem.</b> Starting with <span class=\"fl-inline\">10^0=1</span>, which successive roots of ten should we multiply to approach <span class=\"fl-inline\">2</span> from below? Use the approximate factors</p><span class=\"fl-display\">10^{1/4}\\approx1.77828,\\quad 10^{1/16}\\approx1.15478,\\quad 10^{1/32}\\approx1.07461,\\quad 10^{1/64}\\approx1.03663</span><p>and <span class=\"fl-inline\">10^{1/8}\\approx1.33352</span>. Keep a running product <span class=\"fl-inline\">P</span> and exponent <span class=\"fl-inline\">r</span> so that <span class=\"fl-inline\">P=10^r</span> before rounding.</p><p><b>Solution.</b> Skip <span class=\"fl-inline\">\\sqrt{10}</span> because it already exceeds <span class=\"fl-inline\">2</span>. Accept <span class=\"fl-inline\">10^{1/4}</span>, giving <span class=\"fl-inline\">P\\approx1.77828</span> and <span class=\"fl-inline\">r=1/4</span>. Test the next two factors separately against that same accepted product.</p><span class=\"fl-display\">1.77828(1.33352)\\approx2.37137&gt;2,</span><span class=\"fl-display\">1.77828(1.15478)\\approx2.05352&gt;2.</span><p>Reject both <span class=\"fl-inline\">1/8</span> and <span class=\"fl-inline\">1/16</span>. The <span class=\"fl-inline\">1/32</span> trial now gives <span class=\"fl-inline\">1.91096&lt;2</span>, so keep it and increase <span class=\"fl-inline\">r</span> to <span class=\"fl-inline\">0.28125</span>. The <span class=\"fl-inline\">1/64</span> trial gives <span class=\"fl-inline\">1.98096&lt;2</span>. Keeping it yields</p><span class=\"fl-display\">r=\\frac14+\\frac1{32}+\\frac1{64}=0.296875.</span><p><b>Check.</b> The rejected <span class=\"fl-inline\">1/16</span> trial bounds the answer above by <span class=\"fl-inline\">1/4+1/16=0.3125</span>. The known value <span class=\"fl-inline\">\\log_{10}2\\approx0.30103</span> falls inside the interval, consistent with <span class=\"fl-inline\">10^{0.3}\\approx1.995</span>.</p>",
    "heading": "Worked Example 10 - Finding the first binary digits of the base-ten logarithm of 2",
    "kind": "example"
   },
   {
    "body": "<p>Successive square roots reveal more than a logarithm table. Let</p><span class=\"fl-display\">s_n=2^{-n},\\quad u_n=10^{s_n},\\quad c_n=\\frac{u_n-1}{s_n}</span><p>The entries <i>u<sub>n</sub></i> come only from repeated square roots. Calculate the slope before rounding the power. The subtraction of one amplifies the effect of rounding when the exponent is small.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><span class=\"fl-inline\">s_n</span></th><th scope=\"col\"><span class=\"fl-inline\">10^{s_n}</span></th><th scope=\"col\"><span class=\"fl-inline\">(10^{s_n}-1)/s_n</span></th></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1</span></th><td>10.00000000</td><td>9.00000</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/2</span></th><td>3.16227766</td><td>4.32456</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/4</span></th><td>1.77827941</td><td>3.11312</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/8</span></th><td>1.33352143</td><td>2.66817</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/16</span></th><td>1.15478198</td><td>2.47651</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/32</span></th><td>1.07460783</td><td>2.38745</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/64</span></th><td>1.03663293</td><td>2.34451</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/128</span></th><td>1.01815172</td><td>2.32342</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/256</span></th><td>1.00903504</td><td>2.31297</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/512</span></th><td>1.00450736</td><td>2.30777</td></tr><tr><th scope=\"row\"><span class=\"fl-inline\">1/1024</span></th><td>1.00225115</td><td>2.30518</td></tr></table></div><p>The squaring relation explains the orderly approach. Since <i>u<sub>n</sub>=u<sub>n+1</sub><sup>2</sup></i> and <i>s<sub>n+1</sub>=s<sub>n</sub>/2</i>,</p><span class=\"fl-display\">1+c_ns_n=\\left(1+c_{n+1}\\frac{s_n}2\\right)^2</span><p>After expanding and dividing by <i>s<sub>n</sub></i>,</p><span class=\"fl-display\">c_n=c_{n+1}+\\frac{c_{n+1}^2s_n}4</span><p>The correction shrinks as the exponent is halved. Extrapolating the successive-root data gives the historically attainable value</p><span class=\"fl-display\">\\lim_{s\\to0}\\frac{10^s-1}s\\approx2.3025</span><p>The table approaches through positive <i>s</i>. The reciprocal identity <i>10<sup>−s</sup>=1/10<sup>s</sup></i> gives the same limiting slope from negative <i>s</i>. In modern notation the exact limit is <i>ln 10 = 2.302585…</i> The constructive table therefore supplies the local rule</p><span class=\"fl-display\">10^s\\approx1+2.3025s</span><p>for sufficiently small real <i>s</i>. This is numerical evidence with a clear limiting pattern; the later series and differential-equation treatments provide the modern analytic framework.</p><p>The same slope identifies a natural base. Define <i>e</i> so that its small powers obey</p><span class=\"fl-display\">e^h\\approx1+h</span><p>If <i>e=10<sup>1/c</sup></i> with <i>c≈2.3025</i>, then</p><span class=\"fl-display\">e^h=10^{h/c}\\approx1+c\\frac hc=1+h</span><p>Thus</p><span class=\"fl-display\">e=10^{1/c},\\quad \\frac1c\\approx0.43431</span><p>The root table can construct this number rather than merely name it. On a denominator of <i>1024</i>,</p><span class=\"fl-display\">0.43431\\approx\\frac{444.73}{1024}=\\frac{256+128+32+16+8+4+0.73}{1024}</span><p>Accordingly, multiply the already computed factors carrying weights</p><span class=\"fl-display\">\\frac14,\\ \\frac18,\\ \\frac1{32},\\ \\frac1{64},\\ \\frac1{128},\\ \\frac1{256}</span><p>and use <i>1+c(0.73/1024)</i> for the tiny remaining exponent. The product is about</p><span class=\"fl-display\">e\\approx2.7184</span><p>The modern value <i>2.7182818…</i> shows the accuracy and the limitation of the rounded constructive table. Conceptually, <i>e</i> is not introduced by a mysterious decimal: it is the rescaled exponential base whose tangent slope at exponent zero is one.</p>",
    "heading": "The small-exponent slope and a constructive route to e"
   },
   {
    "body": "<p>Why can products of successive square-root factors approximate arbitrary positive powers of the base?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Their exponent labels are <i>1/2,1/4,1/8,..</i> Finite selected sums lie in <i>[0,1)</i> and are dense in <i>[0,1]</i> as more binary places are allowed. Multiplying factors adds those fractional exponent labels. To approximate an arbitrary real exponent <i>r</i>, first write <i>r=m+f</i> with integer <i>m</i> and <i>0≤ f&lt;1</i>; use the root factors for <i>f</i>, multiply by <i>10<sup>m</sup></i>, and use a reciprocal when the integer part is negative.</p>"
   },
   {
    "body": "<p>Use the information your algorithm supplies. If a bisection bracket has width <span class=\"fl-inline\">w</span>, its midpoint is at most <span class=\"fl-inline\">w/2</span> from the enclosed root. For a positive trial <span class=\"fl-inline\">x_n</span> for <span class=\"fl-inline\">\\sqrt N</span>, factor the residual.</p><span class=\"fl-display\">|x_n^2-N|=|x_n-\\sqrt N|\\,(x_n+\\sqrt N).</span><p>A known positive lower bound <span class=\"fl-inline\">a\\le\\sqrt N</span> therefore gives <span class=\"fl-inline\">|x_n-\\sqrt N|\\le |x_n^2-N|/(x_n+a)</span>. This can check a Newton iterate even if displayed digits appear to stop changing. For a logarithm, keep both bounding exponents. Report enough digits to show the verified accuracy and account for any uncertainty in the inputs.</p>",
    "heading": "Error and stopping rules"
   },
   {
    "heading": "Self-check - How far can a rejected digit move the estimate?",
    "kind": "check",
    "body": "<p>After the <span class=\"fl-inline\">1/64</span> step the exponent interval is <span class=\"fl-inline\">[0.296875,0.3125)</span>. The next trial product is about <span class=\"fl-inline\">2.017</span>. Which endpoint changes, and what is the new uncertainty in the lower estimate?</p>",
    "answer": "<p>The <span class=\"fl-inline\">1/128</span> trial exceeds <span class=\"fl-inline\">2</span>, so the lower estimate stays fixed. The trial exponent sets the new upper bound <span class=\"fl-inline\">0.296875+1/128=0.3046875</span>. The remaining error is less than <span class=\"fl-inline\">1/128=0.0078125</span>, half the old interval width.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Complex numbers",
  "page": 18,
  "groups": [
   {
    "body": "<p>A complex number is</p><span class=\"fl-display\">z=a+bi,\\quad i^2=-1</span><p>with real part <i>a</i> and imaginary part <i>b</i>. Addition is componentwise:</p><span class=\"fl-display\">(a+bi)+(c+di)=(a+c)+(b+d)i</span><p>Multiplication follows distributivity and <i>i<sup>2</sup>=-1</i>:</p><span class=\"fl-display\">(a+bi)(c+di)=(ac-bd)+(ad+bc)i</span><p>The conjugate is <span class=\"fl-inline\">z^*=a-bi</span>, and</p><span class=\"fl-display\">zz^*=a^2+b^2</span><p>For nonzero <i>z</i>,</p><span class=\"fl-display\">\\frac1z=\\frac{z^*}{zz^*}=\\frac{a-bi}{a^2+b^2}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-19-16.webp\" alt=\"real · imaginary z = a + ib · Magnitude and phase give polar coordinates for a complex number\"></button><figcaption>A complex number is a plane vector with rectangular components, modulus, argument, conjugate, and multiplication geometry.</figcaption></figure>",
    "heading": "Arithmetic in rectangular form"
   },
   {
    "body": "<p><b>Problem.</b> Multiply and divide <span class=\"fl-inline\">z=3+4i</span> and <span class=\"fl-inline\">w=1-2i</span>. Check the quotient by multiplying it by <span class=\"fl-inline\">w</span>.</p><p><b>Solution.</b> Distribute the factors and use <span class=\"fl-inline\">i^2=-1</span>. The product of the two imaginary terms therefore contributes a positive real number.</p><span class=\"fl-display\">zw=3-6i+4i-8i^2=11-2i</span><p>For division, multiply top and bottom by the conjugate <span class=\"fl-inline\">\\bar w=1+2i</span>. This leaves the quotient unchanged while giving a real denominator <span class=\"fl-inline\">w\\bar w=|w|^2=5</span>.</p><span class=\"fl-display\">\\frac zw=\\frac{(3+4i)(1+2i)}{1^2+2^2}=\\frac{-5+10i}5=-1+2i</span><p><b>Check.</b> Multiplying the quotient by <span class=\"fl-inline\">w</span> gives <span class=\"fl-inline\">(-1+2i)(1-2i)=-1+4i-4i^2=3+4i</span>, recovering <span class=\"fl-inline\">z</span>.</p>",
    "heading": "Worked Example 11 - Multiply and divide",
    "kind": "example"
   },
   {
    "body": "<p>In the complex plane, <i>z=a+bi</i> is represented by point <i>(a,b)</i>. Its modulus is</p><span class=\"fl-display\">|z|=\\sqrt{a^2+b^2}</span><p>and an argument <i>θ</i> satisfies</p><span class=\"fl-display\">a=|z|\\cos\\theta,\\quad b=|z|\\sin\\theta</span><p>Thus</p><span class=\"fl-display\">z=r(\\cos\\theta+i\\sin\\theta)</span><p>Arguments differing by <i>2π n</i> represent the same nonzero number. Multiplication multiplies moduli and adds arguments. Division divides moduli and subtracts arguments.</p>",
    "heading": "Geometry and polar form"
   },
   {
    "body": "<p>First multiply <span class=\"fl-inline\">a+ib</span> by <span class=\"fl-inline\">i</span>. The result <span class=\"fl-inline\">-b+ia</span> moves the point <span class=\"fl-inline\">(a,b)</span> through a counterclockwise quarter turn. A general unit complex number <span class=\"fl-inline\">u=\\cos\\theta+i\\sin\\theta</span> has a similar interpretation. Collect real and imaginary parts of <span class=\"fl-inline\">u(a+ib)</span>.</p><span class=\"fl-display\">a'=a\\cos\\theta-b\\sin\\theta,</span><span class=\"fl-display\">b'=a\\sin\\theta+b\\cos\\theta.</span><p>These are the coordinates of a rotation. Squaring and adding cancels the two cross terms and returns <span class=\"fl-inline\">a^2+b^2</span>, so a unit factor preserves length. A factor <span class=\"fl-inline\">ru</span> also stretches the length by <span class=\"fl-inline\">r</span>. Applying two such operations in succession explains the polar multiplication rule and why repeated multiplication represents a steadily advancing phase.</p>",
    "heading": "Why multiplication adds angles"
   },
   {
    "body": "<p>Take <i>z<sub>1</sub>=2(cos30°+isin30°)</i> and <i>z<sub>2</sub>=3(cos80°+isin80°)</i>. Their product has modulus <i>6</i> and argument <i>110°</i>:</p><span class=\"fl-display\">z_1z_2=6(\\cos110^\\circ+i\\sin110^\\circ)</span><p><b>Check.</b> The product modulus equals <i>|z<sub>1</sub>||z<sub>2</sub>|</i>, a property also verified from conjugates.</p>",
    "heading": "Worked Example 12 - Polar product",
    "kind": "example"
   },
   {
    "body": "<p>De Moivre's relation gives</p><span class=\"fl-display\">[r(\\cos\\theta+i\\sin\\theta)]^n=r^n[\\cos(n\\theta)+i\\sin(n\\theta)]</span><p>for integer <i>n</i>. Roots require all possible argument branches. The <i>n</i>th roots of <i>re<sup>iθ</sup></i> have modulus <i>r<sup>1/n</sup></i> and arguments</p><span class=\"fl-display\">\\frac{\\theta+2\\pi k}n,\\quad k=0,1,\\ldots,n-1</span>",
    "heading": "Powers and roots"
   },
   {
    "body": "<p>Solve <i>z<sup>3</sup>=1</i>. Write <i>1</i> with arguments <i>2π k</i>. The three roots have unit modulus and arguments <i>0,2π/3,4π/3</i>:</p><span class=\"fl-display\">1,\\quad -\\frac12+\\frac{\\sqrt3}2i,\\quad -\\frac12-\\frac{\\sqrt3}2i</span><p><b>Check.</b> Their sum is zero, consistent with the missing <i>z<sup>2</sup></i> coefficient in <i>z<sup>3</sup>-1</i>.</p>",
    "heading": "Worked Example 13 - Cube roots of unity",
    "kind": "example"
   },
   {
    "body": "<p>Why does <i>√(z)</i> have two values for nonzero complex <i>z</i>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Halving the argument branches produces angles separated by <i>π</i>. The two roots are negatives of each other, and squaring either gives <i>z</i>.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Imaginary exponents",
  "page": 21,
  "groups": [
   {
    "body": "<p>The real successive-root table found the small-exponent rule</p><span class=\"fl-display\">10^\\varepsilon\\approx1+c\\varepsilon,\\quad c\\approx2.3025</span><p>As a constructive bridge into complex powers, extend this local rule to a small imaginary exponent. This is an assumption to be justified by the modern series or differential-equation definition that follows:</p><span class=\"fl-display\">10^{i/1024}\\approx1+i\\frac{2.3025}{1024}\\approx1+0.0022485i</span><p>Call this approximation <i>z<sub>0</sub>=x<sub>0</sub>+iy<sub>0</sub></i>. Squaring doubles the exponent:</p><span class=\"fl-display\">z_{k+1}=z_k^2=(x_k^2-y_k^2)+i(2x_ky_k)\\approx10^{i2^{k+1}/1024}</span><p>Thus one small seed constructs <i>10<sup>i/512</sup></i>, <i>10<sup>i/256</sup></i>, and onward through <i>10<sup>i</sup></i> by successive squaring. Guard digits matter because a tiny error in the first seed is amplified. In exact arithmetic,</p><span class=\"fl-display\">10^{is}10^{-is}=1</span><p>If conjugation sends <i>10<sup>is</sup>=x+iy</i> to <i>10<sup>−is</sup>=x-iy</i>, then</p><span class=\"fl-display\">x^2+y^2=1</span><p>The computed points should therefore lie on the unit circle; drift from unit modulus measures accumulated approximation error.</p><p>The stored squared powers can be multiplied, or conjugated to subtract a power, just as the real root factors were combined to construct logarithms. A rounded historical-scale calculation selects the exponent units</p><span class=\"fl-display\">512+128+64-4-2+0.20=698.20</span><p>out of <i>1024</i>. It makes the real part nearly zero and the imaginary part nearly one:</p><span class=\"fl-display\">10^{i(698.20/1024)}\\approx i</span><p>Therefore that constructive table reports</p><span class=\"fl-display\">\\log_{10}(i)\\approx0.68184i</span><p>This value records the accuracy of the rounded seed and repeated-squaring arithmetic. With modern definitions, the principal value is</p><span class=\"fl-display\">\\operatorname{Log}_{10}(i)=\\frac{i\\pi/2}{\\ln10}\\approx0.682188i</span><p>The full complex logarithm has branches</p><span class=\"fl-display\">\\log_{10}(i)=\\frac{i(\\pi/2+2\\pi k)}{\\ln10},\\quad k\\in\\mathbb Z</span><p>The constructive <i>0.68184i</i> is therefore a faithful approximation to the principal branch, not an exact identity and not the only complex logarithm.</p><p>Successive multiplication also reveals periodicity before trigonometric notation is introduced. Once some exponent <i>is<sub>0</sub></i> produces approximately <i>i</i>, four copies produce approximately <i>i<sup>4</sup>=1</i>, so the powers repeat after roughly <i>4s<sub>0</sub></i>. Rescale the horizontal coordinate by</p><span class=\"fl-display\">\\theta=cs,\\quad 10^{is}=e^{i\\theta}</span><p>The real and imaginary parts trace a unit circle and acquire the addition laws of cosine and sine. The constructive route discovers the geometry numerically; the next derivation explains it analytically.</p>",
    "heading": "A constructive route by successive squaring"
   },
   {
    "body": "<p>The exponential series is</p><span class=\"fl-display\">e^x=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots</span><p>Substitute <i>x=iθ</i>:</p><span class=\"fl-display\">e^{i\\theta}=1+i\\theta-\\frac{\\theta^2}{2!}-i\\frac{\\theta^3}{3!}+\\frac{\\theta^4}{4!}+\\cdots</span><p>Group real and imaginary powers:</p><span class=\"fl-display\">e^{i\\theta}=\\left(1-\\frac{\\theta^2}{2!}+\\frac{\\theta^4}{4!}-\\cdots\\right)+i\\left(\\theta-\\frac{\\theta^3}{3!}+\\frac{\\theta^5}{5!}-\\cdots\\right)</span><p>The parentheses are the cosine and sine series, so</p><span class=\"fl-display\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span><p>This is Euler's relation. It derives periodic complex exponentials from the same exponential series used for real growth.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-22T-23-18.webp\" alt=\"theta · exp(i theta) · Imaginary exponents trace the unit circle\"></button><figcaption>As the imaginary exponent advances, Euler's relation traces the unit circle periodically while real exponentials change magnitude.</figcaption></figure>",
    "heading": "Derivation from power series"
   },
   {
    "body": "<p>Because sine and cosine repeat after <i>2π</i>,</p><span class=\"fl-display\">e^{i(\\theta+2\\pi n)}=e^{i\\theta}</span><p>for every integer <i>n</i>. Unlike <i>e<sup>x</sup></i> on the real axis, the magnitude of <i>e<sup>iθ</sup></i> is always one:</p><span class=\"fl-display\">|e^{i\\theta}|^2=e^{i\\theta}e^{-i\\theta}=1</span><p>The derivative is</p><span class=\"fl-display\">\\frac d{d\\theta}e^{i\\theta}=ie^{i\\theta}</span><p>Multiplication by <i>i</i> rotates a complex number by one quarter turn, so the derivative is tangent to the unit circle.</p>",
    "heading": "Periodicity"
   },
   {
    "body": "<p><b>Problem.</b> Locate <span class=\"fl-inline\">e^{i\\pi}</span>, <span class=\"fl-inline\">e^{i\\pi/2}</span> and <span class=\"fl-inline\">e^{-i\\pi/2}</span> in the complex plane.</p><p><b>Solution.</b> Euler’s formula <span class=\"fl-inline\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span> puts the result on the unit circle. Start at <span class=\"fl-inline\">1</span> and turn counterclockwise by half a revolution.</p><span class=\"fl-display\">e^{i\\pi}=\\cos\\pi+i\\sin\\pi=-1</span><p>Moving the result to the left gives the familiar identity</p><span class=\"fl-display\">e^{i\\pi}+1=0</span><p>A positive quarter turn instead lands on the upper imaginary axis. A negative quarter turn lands on the lower one.</p><span class=\"fl-display\">e^{i\\pi/2}=i,\\quad e^{-i\\pi/2}=-i</span><p>The two quarter-turn results are complex conjugates. Their product is one, consistent with adding their opposite angles. These directions belong to the complex plane and need not represent spatial directions.</p>",
    "heading": "Worked Example 14 - Euler values",
    "kind": "example"
   },
   {
    "body": "<p>A real sinusoid can be represented as the real part of a complex exponential:</p><span class=\"fl-display\">A\\cos(\\omega t-\\phi)=\\operatorname{Re}[Ae^{i(\\omega t-\\phi)}]</span><p>Differentiation becomes multiplication by <i>iω</i>. Same-frequency addition becomes ordinary complex addition of amplitudes. After calculation, take the real part because the physical displacement or voltage being modeled is real.</p>",
    "heading": "Harmonic calculation"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">z(t)=Ce^{i\\omega t}</span><p>Then</p><span class=\"fl-display\">z'=i\\omega Ce^{i\\omega t},\\quad z''=-\\omega^2 Ce^{i\\omega t}</span><p>Taking real parts reproduces the quarter-cycle velocity shift and the opposite acceleration of harmonic motion.</p><p><b>Check.</b> The magnitude of <i>z</i> stays <i>C</i>; multiplication by <i>i</i> changes direction, not magnitude.</p>",
    "heading": "Worked Example 15 - Differentiate with a complex amplitude",
    "kind": "example"
   },
   {
    "body": "<p>Does using a complex exponential mean the measured displacement is complex?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Complex notation stores two real coefficients and simplifies phase algebra. The modeled observable is recovered as a real part, imaginary part, or another explicitly defined real quantity.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<ul><li>1 <b>Every operation called multiplication commutes.</b> The law must be checked; matrices and transformation composition provide counterexamples.</li><li>2 <b>Closure is a property of an operation alone.</b> Closure is relative to both an operation and a set.</li><li>3 <b>Dividing both sides is always safe.</b> The divisor may be zero or may exclude solutions.</li><li>4 <b>Squaring is reversible without checking.</b> It can introduce extraneous roots.</li><li>5 <i>f<sup>−1</sup></i> <b>means</b> <i>1/f</i><b>.</b> Inverse function and reciprocal are different constructions.</li><li>6 <b>Irrational numbers cannot be calculated.</b> They can be approximated with rigorous error bounds.</li><li>7 <b>More displayed digits always mean more accuracy.</b> Precision is limited by input, method, rounding, and model.</li><li>8 <b>The successive-root method is arbitrary table work.</b> It builds binary exponent sums and thereby constructs logarithms.</li><li>9 <b>The imaginary part of a complex representation is physically imaginary in the everyday sense.</b> It is a real coefficient multiplying a defined algebraic unit.</li><li>10 <b>Arguments are unique.</b> They differ by integer multiples of <i>2π</i>.</li><li>11 <b>Taking a complex root gives only one answer.</b> All argument branches must be included.</li><li>12 <b>Euler's relation is a mnemonic.</b> It follows from convergent series or the defining differential equation.</li><li>13 <i>e<sup>iθ</sup></i> <b>grows like a real exponential.</b> Its magnitude stays one and its phase rotates.</li><li>14 <b>Complex notation changes the real physical prediction.</b> It reorganizes calculation; the final observable remains defined by the model.</li></ul>",
    "heading": "Common misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>Algebra studies operations, inverse processes, and structural laws.</li><li>Closure and inverse statements require an explicit domain.</li><li>Addition and multiplication on ordinary numbers are associative and commutative, with identities <i>0</i> and <i>1</i>, and multiplication distributes over addition.</li><li>Other products, such as matrix multiplication, need not commute.</li><li>Inverse steps can have restrictions or introduce extra candidates.</li><li>Abstraction preserves relations while changing the nature of the objects.</li><li>Preserving the power laws forces <i>a<sup>−n</sup>=1/a<sup>n</sup></i> and, for <i>a&gt;0</i>, <i>a<sup>p/q</sup>=√[q](a<sup>p</sup>)</i>.</li><li>Irrational numbers admit rational approximation with controlled error.</li><li>Newton iteration rapidly approximates square roots.</li><li>Successive square roots of a base create binary exponent factors; selecting their products constructs logarithms.</li><li>The successive-root slope approaches <i>ln10≈2.3025</i>, which constructs the natural base as <i>e=10<sup>1/ln10</sup></i>.</li><li>Complex numbers extend real arithmetic consistently.</li><li>Conjugation makes division and modulus calculations systematic.</li><li>Polar multiplication adds arguments and multiplies moduli.</li><li>Powers multiply arguments; roots require all branches.</li><li>A small imaginary-power seed and successive squaring construct <i>10<sup>is</sup></i>; rounded historical arithmetic gives <i>log<sub>10</sub>(i)≈0.68184i</i>.</li><li>Euler's relation gives <i>e<sup>iθ</sup>=cosθ+isinθ</i>.</li><li>Imaginary exponentials are periodic and have unit modulus.</li><li>Complex exponentials efficiently represent real harmonic quantities.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">a(b+c)=ab+ac</span><span class=\"fl-display\">a^{-n}=\\frac1{a^n},\\quad a^{p/q}=\\sqrt[q]{a^p}\\quad(a&gt;0,\\ q&gt;0)</span><span class=\"fl-display\">f^{-1}(f(x))=x</span><p>on a domain where <i>f</i> is one-to-one.</p><span class=\"fl-display\">x_{n+1}=\\frac12\\left(x_n+\\frac N{x_n}\\right)</span><p>for the positive square root of <i>N</i>.</p><span class=\"fl-display\">\\log_b(xy)=\\log_b x+\\log_b y</span><span class=\"fl-display\">\\lim_{s\\to0}\\frac{10^s-1}s=\\ln10\\approx2.302585,\\quad e=10^{1/\\ln10}</span><span class=\"fl-display\">(a+bi)(c+di)=(ac-bd)+(ad+bc)i</span><span class=\"fl-display\">z^*=a-bi,\\quad |z|=\\sqrt{zz^*}</span><span class=\"fl-display\">\\frac1z=\\frac{z^*}{|z|^2},\\quad z\\ne0</span><span class=\"fl-display\">z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}</span><span class=\"fl-display\">(re^{i\\theta})^n=r^ne^{in\\theta}</span><span class=\"fl-display\">z_k=r^{1/n}e^{i(\\theta+2\\pi k)/n},\\quad k=0,\\ldots,n-1</span><span class=\"fl-display\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span><span class=\"fl-display\">10^{is}=e^{is\\ln10},\\quad \\operatorname{Log}_{10}(i)=\\frac{i\\pi}{2\\ln10}</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Abstraction:</b> Preservation of selected relations while ignoring irrelevant details.</li><li><b>Argument:</b> Angle of a nonzero complex number, defined modulo <i>2π</i>.</li><li><b>Associative:</b> Grouping can change without changing the result.</li><li><b>Branch:</b> One consistent choice among multivalued inverse values.</li><li><b>Closure:</b> Operation on elements of a set returns an element of that set.</li><li><b>Commutative:</b> Input order can change without changing the result.</li><li><b>Complex conjugate:</b> Number obtained by reversing the imaginary-part sign.</li><li><b>Complex number:</b> Ordered real pair written <i>a+bi</i> with <i>i<sup>2</sup>=-1</i>.</li><li><b>Distributive:</b> Multiplication interacts with addition through <i>a(b+c)=ab+ac</i>.</li><li><b>Extraneous solution:</b> Candidate introduced by a nonreversible step that fails the original equation.</li><li><b>Identity:</b> Element that leaves another element unchanged under an operation.</li><li><b>Inverse:</b> Element or operation that reverses another operation on a stated domain.</li><li><b>Irrational number:</b> Real number not expressible as an integer ratio.</li><li><b>Logarithm:</b> Inverse of an exponential on a stated positive domain.</li><li><b>Modulus:</b> Nonnegative distance of a complex number from the origin.</li><li><b>Newton iteration:</b> Tangent-based root-refinement algorithm.</li><li><b>Polar form:</b> Modulus-argument representation of a complex number.</li><li><b>Reciprocal:</b> Multiplicative inverse <i>1/a</i> of nonzero <i>a</i>.</li><li><b>Residual:</b> Difference between a computed/model value and target/data value.</li><li><b>Successive-root construction:</b> Logarithm method using factors labeled by binary fractional exponents.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 26,
  "groups": [
   {
    "heading": "Algebra laboratory: structure, computation, and evidence",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Long solutions become safer when every line records whether it is equivalent to the previous line or only implied by it. An equivalence arrow means the solution sets are identical under stated domains. A one-way implication means later candidates may need checking.</p><p>Consider</p><span class=\"fl-display\">\\frac{x-1}{x+2}=3</span><p>The original domain excludes <i>x=-2</i>. Multiplying by <i>x+2</i> is reversible on that domain:</p><span class=\"fl-display\">x-1=3x+6</span><p>so <i>x=-7/2</i>, which is allowed. If the multiplier had contained the unknown and its possible zero had not been excluded, cancellation could lose a case.</p><p>Now consider</p><span class=\"fl-display\">(x-1)(x+2)=0</span><p>The zero-product rule gives <i>x=1</i> or <i>x=-2</i>. Dividing both sides by <i>x+2</i> would produce <i>x=1</i> but silently discard <i>x=-2</i>. The visual presence of a common factor does not authorize division until its zero case has been separated.</p><p>Radicals create another ledger entry. From <i>√(u)=v</i>, one may infer <i>u=v<sup>2</sup></i>, but the reverse also needs <i>v≥0</i> and <i>u≥0</i>. Logarithms require positive arguments in real algebra. Multiplying an inequality by an unknown-sign quantity may reverse its direction. Applying cosine to two equal angles preserves equality, but taking inverse cosine afterward returns a principal branch rather than every possible angle.</p><p>A well-written solution can annotate lines:</p><ul><li>equivalent because a nonzero constant was added, subtracted, multiplied, or divided;</li><li>implication only because a many-to-one operation was applied;</li><li>equivalent on a restricted domain;</li><li>candidate generation followed by original-equation verification.</li></ul><p>This ledger is not pedantry. It separates algebraic transformation from logical equivalence and makes extraneous or lost solutions traceable.</p>",
    "heading": "Laboratory 1 - An equation-solving ledger"
   },
   {
    "body": "<p><b>Problem.</b> Solve <span class=\"fl-inline\">a(x-2)=x-2</span> for <span class=\"fl-inline\">x</span>, considering all real <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> Subtract the right side and factor out the common term <span class=\"fl-inline\">x-2</span>.</p><span class=\"fl-display\">(a-1)(x-2)=0</span><p>A product vanishes when either factor is zero. If <span class=\"fl-inline\">a\\ne1</span>, only the second factor can vanish, giving <span class=\"fl-inline\">x=2</span>. For <span class=\"fl-inline\">a=1</span> the first factor vanishes for <b>every</b> real <span class=\"fl-inline\">x</span>.</p><p><b>Check.</b> With <span class=\"fl-inline\">x=2</span> the original equation reads <span class=\"fl-inline\">0=0</span> for any <span class=\"fl-inline\">a</span>. With <span class=\"fl-inline\">a=1</span> it reads <span class=\"fl-inline\">x-2=x-2</span> even for <span class=\"fl-inline\">x=7</span>. Dividing by <span class=\"fl-inline\">a-1</span> at the start would discard that entire second case.</p>",
    "heading": "Worked Example 16 - A parameter and a lost case",
    "kind": "example"
   },
   {
    "body": "<p>When is canceling a common factor from two sides safe?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> When the factor is known nonzero on the domain, or after its zero case has been analyzed separately. Cancellation is multiplication by an inverse, so the inverse must exist.</p>"
   },
   {
    "body": "<p>Each familiar number system answers questions that an earlier one could not answer while preserving established arithmetic.</p><p>Natural numbers count. The equation <i>x+5=2</i> has no natural-number solution. Integers add negative numbers and solve it with <i>x=-3</i>. The equation <i>3x=1</i> has no integer solution; rational numbers add ratios and give <i>x=1/3</i>. The equation <i>x<sup>2</sup>=2</i> has no rational solution; real completion includes <i>√(2)</i>. The equation <i>x<sup>2</sup>=-1</i> has no real solution; complex numbers add <i>i</i>.</p><p>Extension does not mean earlier distinctions vanish. Integers sit inside rationals, rationals inside reals, and reals inside complex numbers. Operations agree on the shared elements. A calculation of <i>2+3</i> remains <i>5</i> in every extension.</p><p>Why not simply invent a symbol for every unsolved equation without rules? Consistency requires operations among new elements, distributivity, identities, inverses where promised, and agreement with the old system. Complex numbers achieve this by ordered pairs:</p><span class=\"fl-display\">(a,b)+(c,d)=(a+c,b+d)</span><span class=\"fl-display\">(a,b)(c,d)=(ac-bd,ad+bc)</span><p>Identify <i>(a,0)</i> with real <i>a</i> and <i>i=(0,1)</i>. Then</p><span class=\"fl-display\">i^2=(0,1)(0,1)=(-1,0)</span><p>This concrete model shows that the extension need not produce contradiction. It also proves that complex addition and multiplication inherit associativity, commutativity, and distributivity from real pair arithmetic.</p><p>Some extensions sacrifice a familiar law to gain other structure. Matrices preserve associativity and distributivity but not general commutativity. Quaternions extend complex-like rotation algebra and are noncommutative. The proper question is not \"Does the new object behave exactly like a real number?\" but \"Which axioms define the intended structure, and are they mutually consistent?\"</p>",
    "heading": "Laboratory 2 - Number-system extensions as solved inverse problems"
   },
   {
    "body": "<p>Writing <i>√(2)≈1.414</i> states a decimal but not how it was obtained or what its error is. A defensible approximation has four components:</p><ul><li>1 a defining relation, such as <i>x<sup>2</sup>=2</i>;</li><li>2 an algorithm that generates candidates;</li><li>3 an error indicator or bracket;</li><li>4 a stopping rule connected to the intended use.</li></ul><p>Bisection supplies a bracket. Newton iteration supplies a small residual and rapid local convergence. Continued fractions can supply exceptionally good rational approximations. Series can supply explicit remainder bounds. Different methods answer different operational needs.</p><p>Residual and error are not identical. If <i>x<sup>2</sup>-N</i> is small, the root error is approximately</p><span class=\"fl-display\">\\delta x\\approx\\frac{x^2-N}{2\\sqrt N}</span><p>near the positive root. The derivative converts a function residual into an input error. Near a flat root, a small residual can correspond to a larger input error, so context matters.</p><p>Finite arithmetic also matters. Suppose successive Newton estimates agree to every stored digit. The method may have converged to the nearest representable value, but the displayed digits are not all justified if <i>N</i> itself was measured with limited uncertainty. If <i>N=7.00±0.02</i>, uncertainty propagation gives a root uncertainty near</p><span class=\"fl-display\">u_{\\sqrt N}\\approx\\frac{u_N}{2\\sqrt N}</span><p>far larger than machine rounding. Computational precision cannot create experimental information.</p>",
    "heading": "Laboratory 3 - Approximation is a theorem plus an algorithm"
   },
   {
    "body": "<p>An estimate <i>x=1.4142</i> gives</p><span class=\"fl-display\">x^2-2=-3.836\\times10^{-5}</span><p>Using derivative <i>2x≈2.8284</i>,</p><span class=\"fl-display\">\\delta x\\approx\\frac{-3.836\\times10^{-5}}{2.8284}\\approx-1.36\\times10^{-5}</span><p>Thus the corrected estimate is about <i>1.4142136</i>, consistent with <i>√(2)</i>.</p><p><b>Check.</b> The correction is smaller than the last displayed <i>10<sup>−4</sup></i> place, as expected.</p>",
    "heading": "Worked Example 17 - Residual to root error",
    "kind": "example"
   },
   {
    "body": "<p>The factor table</p><span class=\"fl-display\">R_n=10^{1/2^n}</span><p>obeys <i>R<sub>n+1</sub><sup>2</sup>=R<sub>n</sub></i>. A calculation can generate it from repeated square roots without already knowing logarithms. Choose binary digits <i>b<sub>n</sub>∈{0,1}</i>. Then</p><span class=\"fl-display\">\\prod_{n=1}^N R_n^{b_n}=10^{\\sum_{n=1}^N b_n/2^n}</span><p>Let</p><span class=\"fl-display\">r_N=\\sum_{n=1}^N\\frac{b_n}{2^n}</span><p>The include/exclude algorithm chooses the largest binary fraction whose power does not exceed target <i>y</i>. It maintains</p><span class=\"fl-display\">10^{r_N}\\le y</span><p>The remaining binary tail after place <i>N</i> is</p><span class=\"fl-display\">\\sum_{n=N+1}^\\infty\\frac1{2^n}=\\frac1{2^N}</span><p>Therefore the exponent lies in a bracket no wider than <i>2<sup>−N</sup></i>, provided decisions are made without rounding mistakes. This supplies a clean stopping rule for <i>log<sub>10</sub>y</i>.</p><p>For <i>y</i> outside <i>1≤ y&lt;10</i>, first extract an integer power of ten:</p><span class=\"fl-display\">y=10^q u,\\quad 1\\le u&lt;10</span><p>Then</p><span class=\"fl-display\">\\log_{10} y=q+\\log_{10}u</span><p>Targets below one use a negative integer part or a reciprocal. Thus one successive-root table supports all positive inputs after scaling.</p><p>The method also illuminates historical logarithm tables. A table does not mysteriously assign additive numbers to products. It records the exponent coordinate in a multiplicative structure. Modern calculators use different algorithms, but the structural reason logarithms work is the same.</p>",
    "heading": "Laboratory 4 - The successive-root logarithm as a binary search in exponent space"
   },
   {
    "body": "<p>After <i>12</i> include/exclude decisions, the remaining binary exponent width is at most</p><span class=\"fl-display\">2^{-12}\\approx0.00024414</span><p>For base ten, a small exponent error <i>δ r</i> changes relative product by approximately</p><span class=\"fl-display\">\\frac{\\delta y}y\\approx(\\ln10)\\delta r</span><p>The worst local relative scale is therefore about <i>0.056%</i>. More places reduce it by another factor of two each.</p><p><b>Interpretation.</b> Exponent accuracy and product accuracy are related but not numerically identical.</p>",
    "heading": "Worked Example 18 - Exponent-width guarantee",
    "kind": "example"
   },
   {
    "body": "<p>Take <i>z=re<sup>iθ</sup></i> and <i>w=se<sup>iφ</sup></i>. Their product is</p><span class=\"fl-display\">zw=rse^{i(\\theta+\\phi)}</span><p>Thus multiplication by fixed <i>w</i> scales every modulus by <i>s</i> and rotates every argument by <i>φ</i>. This is a linear transformation of the plane that preserves angles when <i>s&gt;0</i>.</p><p>Several familiar operations follow. Multiplication by <i>i=e<sup>iπ/2</sup></i> rotates by <i>90°</i>. Multiplication by <i>-1=e<sup>iπ</sup></i> rotates by <i>180°</i>. Conjugation is reflection, not multiplication by one universal complex constant, because it reverses orientation and changes <i>θ</i> to <i>-θ</i>.</p><p>Division by nonzero <i>w</i> reverses the scale and rotation:</p><span class=\"fl-display\">\\frac zw=\\frac rs e^{i(\\theta-\\phi)}</span><p>Powers repeat one transformation; roots ask for transformations whose repetition produces the target. Multiple root branches arise because rotations differing by full turns become identical after exponentiation.</p>",
    "heading": "Laboratory 5 - Complex multiplication is scale plus rotation"
   },
   {
    "body": "<p>Find all <i>z</i> such that <i>z<sup>2</sup>=8i</i>. Write</p><span class=\"fl-display\">8i=8e^{i(\\pi/2+2\\pi k)}</span><p>Square roots have modulus <i>2√(2)</i> and arguments <i>π/4+π k</i>. Thus</p><span class=\"fl-display\">z=2+2i\\quad\\text{or}\\quad z=-2-2i</span><p>Squaring either gives <i>8i</i>.</p><p><b>Check.</b> Roots differ by a half turn, as every nonzero square-root pair must.</p>",
    "heading": "Worked Example 19 - Solve a rotation equation",
    "kind": "example"
   },
   {
    "body": "<p>Euler periodicity means the exponential is many-to-one:</p><span class=\"fl-display\">e^{i(\\theta+2\\pi k)}=e^{i\\theta}</span><p>Consequently, a complex logarithm is multivalued. For <i>z=re<sup>iθ</sup></i>,</p><span class=\"fl-display\">\\log z=\\ln r+i(\\theta+2\\pi k)</span><p>A principal branch chooses an interval for argument, commonly <i>-π&lt;θ≤π</i>, but this convention does not erase the other values.</p><p>Noninteger complex powers inherit the choice:</p><span class=\"fl-display\">z^a=e^{a\\log z}</span><p>If <i>a</i> is not an integer, different log branches can produce different values. Even real-looking rules such as <i>(zw)<sup>a</sup>=z<sup>a</sup>w<sup>a</sup></i> need branch qualifications in complex arithmetic.</p><p>The source chapter builds powers before this modern branch language becomes formal. The essential discipline is already present: inverse operations require domains and sometimes multiple answers. Complex logarithms are the same lesson at a deeper level.</p>",
    "heading": "Laboratory 6 - Complex logarithms and powers need branch care"
   },
   {
    "body": "<p>Why does the real exponential have a single-valued inverse on positive numbers while the complex exponential does not have a global single-valued inverse?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The real exponential is one-to-one. The complex exponential repeats whenever its imaginary argument changes by <i>2π i</i>, so infinitely many inputs share an output. A branch restriction is needed.</p>"
   },
   {
    "body": "<p>Define <i>z(θ)</i> by</p><span class=\"fl-display\">\\frac{dz}{d\\theta}=iz,\\quad z(0)=1</span><p>Write <i>z=x+iy</i>. Then</p><span class=\"fl-display\">x'+iy'=ix-y</span><p>so</p><span class=\"fl-display\">x'=-y,\\quad y'=x</span><p>Differentiating again gives</p><span class=\"fl-display\">x''=-x,\\quad y''=-y</span><p>Initial conditions are <i>x(0)=1,y(0)=0,x'(0)=0,y'(0)=1</i>. Therefore</p><span class=\"fl-display\">x=\\cos\\theta,\\quad y=\\sin\\theta</span><p>Hence</p><span class=\"fl-display\">z=\\cos\\theta+i\\sin\\theta</span><p>But the solution of <i>z'=iz,z(0)=1</i> is <i>e<sup>iθ</sup></i>, yielding Euler's relation. This derivation complements the power-series argument and shows why imaginary exponential change produces rotation rather than growth.</p><p>The modulus stays constant:</p><span class=\"fl-display\">\\frac{d}{d\\theta}|z|^2=\\frac{d}{d\\theta}(z^*z)=(-iz^*)z+z^*(iz)=0</span><p>Starting at modulus one, the path remains on the unit circle. Its tangent <i>iz</i> is perpendicular to its radius. Periodicity then follows from completing full rotations.</p>",
    "heading": "Laboratory 7 - Derive Euler's relation from a differential equation"
   },
   {
    "body": "<p>Using multiplication,</p><span class=\"fl-display\">e^{i(\\alpha+\\beta)}=e^{i\\alpha}e^{i\\beta}</span><p>Insert Euler forms and compare real and imaginary parts:</p><span class=\"fl-display\">\\cos(\\alpha+\\beta)=\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta</span><span class=\"fl-display\">\\sin(\\alpha+\\beta)=\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta</span><p><b>Interpretation.</b> Trigonometric addition laws are encoded in exponential multiplication.</p>",
    "heading": "Worked Example 20 - Exponential solves angle addition",
    "kind": "example"
   },
   {
    "body": "<p>Algebraic manipulation is often the bridge between a measured quantity and a target parameter. That bridge must preserve units, correlations, and model assumptions.</p><p>Suppose period measurements estimate stiffness through</p><span class=\"fl-display\">k=\\frac{4\\pi^2m}{T^2}</span><p>The inverse square makes timing bias important. If every measured period is high by <i>1%</i>, inferred stiffness is low by about <i>2%</i>. Repeating the same biased measurement reduces random scatter but not the bias. Algebra reveals sensitivity; experimental design must address calibration.</p><p>Taking logarithms can linearize a power law:</p><span class=\"fl-display\">y=Cx^n</span><p>becomes</p><span class=\"fl-display\">\\ln y=\\ln C+n\\ln x</span><p>The slope estimates <i>n</i>, but only if <i>x,y&gt;0</i>, errors are treated appropriately, and the power-law model is credible. Ordinary least squares after log transformation changes the error model; equal errors in <i>y</i> do not become equal errors in <i>ln y</i>.</p><p>Complex amplitudes similarly reorganize phase data. A fitted complex response stores in-phase and quadrature coefficients. Sensor-channel delay rotates the fitted complex number, while gain error scales its modulus. Calibration can therefore be interpreted as an inverse complex transformation.</p><p>The universal lesson is that every inverse step carries conditions. Solving for a parameter is not the same as establishing that the model applies. Report the equation, domain, parameter sensitivity, measurement uncertainty, and at least one independent check.</p>",
    "heading": "Laboratory 8 - Algebra in experimental reasoning"
   },
   {
    "body": "<p>Many algebraic proofs reuse a small number of patterns. To prove two expressions equal, transform each to a common form or transform one through justified equivalences. To prove a universal claim false, one valid counterexample is enough. To prove uniqueness, assume two candidates and show their difference must vanish. To prove an inverse formula, check both compositions. To prove an algorithm converges, identify an invariant and show an error measure shrinks.</p><p>For example, the conjugate product law follows directly:</p><span class=\"fl-display\">(zw)^*=z^*w^*</span><p>Write <i>z=a+bi,w=c+di</i>, multiply, and conjugate, or use the fact that conjugation preserves addition and reverses <i>i</i>'s sign. This proof pattern establishes a structure-preserving map.</p><p>The modulus product law then follows:</p><span class=\"fl-display\">|zw|^2=(zw)(zw)^*=zz^*ww^*=|z|^2|w|^2</span><p>Because moduli are nonnegative,</p><span class=\"fl-display\">|zw|=|z||w|</span><p>This rectangular proof agrees with the polar scale-and-rotation interpretation. Two independent routes reinforce confidence and illuminate different aspects.</p><p>Inequalities use other patterns. The triangle inequality</p><span class=\"fl-display\">|z+w|\\le|z|+|w|</span><p>expresses that a direct displacement is no longer than a two-segment route. Algebraically, square both nonnegative sides and use the real part of <span class=\"fl-inline\">zw^*</span> bounded by <i>|z||w|</i>. Geometrically, it is immediate from plane vectors. Choosing the appropriate representation can turn a long expansion into a visible fact.</p><p>Existence and construction must also be distinguished. The statement that a positive number has a square root can be established through completeness of the reals. Newton iteration then constructs approximations efficiently. A proof that an object exists does not automatically provide a stable computation, while a converging-looking computation needs a proof or bound to establish what it approaches.</p>",
    "heading": "Laboratory 9 - Proof patterns that travel well"
   },
   {
    "body": "<p>For nonzero complex <i>z,w</i>,</p><span class=\"fl-display\">\\frac1{zw}=\\frac1z\\frac1w</span><p>Multiply the right side by <i>zw</i>. Associativity and commutativity of complex multiplication give</p><span class=\"fl-display\">zw\\left(\\frac1z\\frac1w\\right)=\\left(z\\frac1z\\right)\\left(w\\frac1w\\right)=1</span><p>Thus the right side is the multiplicative inverse of <i>zw</i>. Nonzero hypotheses are essential.</p>",
    "heading": "Worked Example 21 - Prove a reciprocal identity",
    "kind": "example"
   },
   {
    "body": "<p>Algebraically equivalent formulas need not behave identically under finite-precision arithmetic. Consider</p><span class=\"fl-display\">p(x)=x^2-2x+1</span><p>and</p><span class=\"fl-display\">p(x)=(x-1)^2</span><p>They are exactly equal. For <i>x</i> very close to <i>1</i>, evaluating the expanded form subtracts nearly equal numbers and can lose significant digits. The factored form computes the small difference first and then squares it, often preserving relative accuracy better.</p><p>Similarly,</p><span class=\"fl-display\">\\sqrt{x+1}-\\sqrt x</span><p>for large <i>x</i> subtracts nearly equal square roots. Rationalization gives</p><span class=\"fl-display\">\\sqrt{x+1}-\\sqrt x=\\frac1{\\sqrt{x+1}+\\sqrt x}</span><p>which is algebraically equal but numerically more stable.</p><p>This does not mean one form is always superior. Factored form reveals roots; expanded form reveals coefficients; nested Horner form evaluates polynomials with fewer operations:</p><span class=\"fl-display\">a_0+a_1x+a_2x^2+a_3x^3=a_0+x[a_1+x(a_2+xa_3)]</span><p>Representation should match the goal: proof, interpretation, or computation.</p>",
    "heading": "Laboratory 10 - Polynomial evaluation and numerical stability"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <span class=\"fl-inline\">\\sqrt{x+1}-\\sqrt x</span> at <span class=\"fl-inline\">x=10^8</span>. Why might a calculator with too few digits return zero?</p><p><b>Solution.</b> The two square roots are both close to <span class=\"fl-inline\">10\\,000</span>. Rounding them before subtracting can erase their small difference. Multiply numerator and denominator by their sum.</p><span class=\"fl-display\">\\sqrt{x+1}-\\sqrt x</span><span class=\"fl-display\">=\\frac{(x+1)-x}{\\sqrt{x+1}+\\sqrt x}</span><span class=\"fl-display\">=\\frac1{\\sqrt{x+1}+\\sqrt x}.</span><p>Now the close quantities are added. At the stated <span class=\"fl-inline\">x</span> the result is approximately</p><span class=\"fl-display\">\\frac1{10000.00005+10000}\\approx 4.99999999\\times10^{-5}</span><p>The derivative <span class=\"fl-inline\">1/(2\\sqrt x)</span> times a unit increment gives <span class=\"fl-inline\">5\\times10^{-5}</span>. Since this derivative decreases as <span class=\"fl-inline\">x</span> increases, the exact increment should be slightly smaller, as found.</p>",
    "heading": "Worked Example 22 - Avoid cancellation",
    "kind": "example"
   },
   {
    "body": "<p>To build a reusable table for base <i>b&gt;1</i>, begin with <i>R<sub>0</sub>=b</i> and compute</p><span class=\"fl-display\">R_{n+1}=\\sqrt{R_n}</span><p>Store each factor with enough guard digits. To find <i>log<sub>b</sub> y</i>, first scale <i>y=b<sup>q</sup> u</i> so <i>1≤ u&lt;b</i>. Initialize <i>P=1,r=0</i>. For <i>n=1,2,..</i>, form trial <i>P R<sub>n</sub></i>. If the trial does not exceed <i>u</i>, accept it and update</p><span class=\"fl-display\">P\\gets PR_n,\\quad  r\\gets r+2^{-n}</span><p>Otherwise reject it. Return <i>q+r</i> with a bound based on the unassigned exponent tail.</p><p>If comparison is corrupted by rounded <i>P</i> and <i>R<sub>n</sub></i>, an include decision can be wrong and all later digits can be biased. Interval arithmetic addresses this by storing lower and upper bounds for each factor and product. Accept a factor only when the upper trial remains below the target; reject when the lower trial exceeds it; otherwise increase working precision.</p><p>The same logic can construct powers. Once exponent <i>r</i> is expressed in binary, multiply selected root factors to approximate <i>b<sup>r</sup></i>. Thus the root table implements both exponential and logarithmic maps.</p><p>One can choose other root sequences. Repeated cube roots generate ternary exponent places. Binary square roots are convenient because each operation and decision halves the remaining exponent interval.</p>",
    "heading": "Laboratory 11 - A complete successive-root table protocol"
   },
   {
    "body": "<p>To approximate <i>log<sub>10</sub>700</i>, write <i>700=10<sup>2</sup>·7</i>. Compute the fractional construction for <i>7</i>, then add <i>2</i>:</p><span class=\"fl-display\">\\log_{10}700=2+\\log_{10}7</span><p>Because <i>10<sup>0.8</sup>≈6.31</i> and <i>10<sup>0.9</sup>≈7.94</i>, the fractional part lies between <i>0.8</i> and <i>0.9</i>, providing an early check on binary decisions.</p>",
    "heading": "Worked Example 23 - Scaling a target",
    "kind": "example"
   },
   {
    "body": "<p>If a polynomial has real coefficients and <i>z</i> is a nonreal root, then <span class=\"fl-inline\">z^*</span> is also a root. This follows because conjugation preserves sums and products and leaves real coefficients unchanged:</p><span class=\"fl-display\">p(z)^*=p(z^*)</span><p>If <i>p(z)=0</i>, then <span class=\"fl-inline\">p(z^*)=0</span>. Complex roots of real polynomials therefore occur in conjugate pairs.</p><p>Roots also encode coefficients. For</p><span class=\"fl-display\">p(z)=z^2-sz+p</span><p>roots <i>r<sub>1</sub>,r<sub>2</sub></i> satisfy</p><span class=\"fl-display\">r_1+r_2=s,\\quad  r_1r_2=p</span><p>These are Vieta relations. For roots of unity, symmetry often makes sums vanish. The <i>n</i>th roots of unity form a regular polygon; rotating the complete set by <i>2π/n</i> leaves it unchanged, so any nonzero vector sum would have to rotate into itself, which is impossible unless it is zero.</p><p>Repeated roots require multiplicity. The polynomial <i>(z-1)<sup>3</sup></i> has one distinct root but degree three counting multiplicity. The statement that a degree-<i>n</i> complex polynomial has <i>n</i> roots therefore counts multiplicity.</p>",
    "heading": "Laboratory 12 - Root symmetry and polynomial information"
   },
   {
    "body": "<p>Find a real monic quadratic with root <i>2+3i</i>. Its conjugate <i>2-3i</i> must also be a root:</p><span class=\"fl-display\">[z-(2+3i)][z-(2-3i)]=(z-2)^2+9=z^2-4z+13</span><p><b>Check.</b> Substitution of <i>2+3i</i> gives zero.</p>",
    "heading": "Worked Example 24 - Build a real polynomial",
    "kind": "example"
   },
   {
    "body": "<p>A principal argument assigns one angle to each nonzero complex number except along a chosen cut where continuity must break. One cannot define a continuous argument around an entire loop enclosing the origin and return with the same value: phase increases by <i>2π</i>.</p><p>This topological fact underlies branch cuts for logarithm and fractional power. A principal square root is commonly chosen with argument in a half-sized interval. Crossing the negative real axis can change the chosen argument abruptly even when the complex number moves continuously. The complete two-valued square-root set remains continuous in a broader sense, but a single label must switch.</p><p>Physics applications often track phase continuously rather than forcing every sample into a principal interval. A measured phase sequence <i>170°,179°,-175°</i> is unwrapped to <i>170°,179°,185°</i>. The data did not jump backward <i>354°</i>; notation wrapped.</p><p>Branch choices can affect formulas. If <i>z=re<sup>iθ</sup></i>, one selected square root is <i>√(r) e<sup>iθ/2</sup></i>, but replacing <i>θ</i> by <i>θ+2π</i> yields its negative. Both are required for the equation <i>w<sup>2</sup>=z</i>.</p>",
    "heading": "Laboratory 13 - Branches as continuity choices"
   },
   {
    "body": "<p>Consider a traveling wave</p><span class=\"fl-display\">y(x,t)=A\\cos(kx-\\omega  t+\\phi )</span><p>Represent it as</p><span class=\"fl-display\">y=\\Re[Ae^{i\\phi }e^{i(kx-\\omega  t)}]</span><p>Spatial differentiation multiplies the complex representation by <i>ik</i>; time differentiation multiplies it by <i>-iω</i>. The wave equation</p><span class=\"fl-display\">\\frac{\\partial^2 y}{\\partial t^2}=v^2\\frac{\\partial^2 y}{\\partial x^2}</span><p>reduces to</p><span class=\"fl-display\">\\omega ^2=v^2k^2</span><p>Complex notation turns a differential equation into an algebraic relation while preserving phase. The real part at the end satisfies the same real linear equation.</p><p>Superposing two waves becomes complex-amplitude addition. Interference depends on phase difference. A detector measuring intensity may respond to squared magnitude rather than real instantaneous amplitude, so the map from complex representation to observable must match the instrument.</p>",
    "heading": "Laboratory 14 - Imaginary exponent and real waves"
   },
   {
    "body": "<p>A signal delay <i>Δ t</i> changes</p><span class=\"fl-display\">e^{i\\omega  t}\\to e^{i\\omega (t-\\Delta t)}=e^{-i\\omega \\Delta t}e^{i\\omega  t}</span><p>The complex amplitude is multiplied by unit-modulus factor <i>e<sup>−iωΔ t</sup></i>, a phase rotation. A fixed time delay produces phase proportional to frequency, an important calibration signature.</p>",
    "heading": "Worked Example 25 - Phase delay",
    "kind": "example"
   },
   {
    "body": "<p>Before accepting an algebraic result, ask five questions.</p><p><b>Objects:</b> What set or space contains each symbol? Are scalars, vectors, matrices, functions, and complex amplitudes being distinguished?</p><p><b>Operations:</b> Which operation is being used, and which laws has it been shown to satisfy? Does order matter?</p><p><b>Domains:</b> Are divisors nonzero, logarithm arguments positive in real work, inverse functions one-to-one, and root branches complete?</p><p><b>Approximation:</b> What algorithm generated the decimal, what residual or bracket supports it, and what precision do the inputs justify?</p><p><b>Interpretation:</b> If the algebra represents physics, are units consistent and is the map to the measured real quantity explicit?</p><p>This audit catches most chapter-level errors. It also scales to later work in differential equations, resonance, quantum mechanics, and linear transformations. Algebra is not a preliminary hurdle that disappears once formulas become advanced. It remains the language in which assumptions and consequences are kept distinct.</p>",
    "heading": "Laboratory 15 - A final audit framework"
   },
   {
    "body": "<p>The chapter's sections can be traversed as one inverse-operation map. Begin with addition on positive integers. Repeated addition motivates integer multiplication, but extending the multiplier requires a more general operation. Subtraction motivates negative integers. Division motivates rational numbers and the condition of a nonzero divisor. Root extraction motivates real completion, because rational approximations can converge to a value outside the rationals. Negative radicands motivate complex numbers. Exponential inversion motivates logarithms, and complex exponential periodicity motivates multiple logarithm branches.</p><p>At every stage ask three questions. Which earlier equations become solvable? Which earlier rules remain valid? Which new cautions appear? Integers solve additive inverse problems while preserving addition and multiplication. Rationals solve nonzero multiplicative inverse problems. Reals support limits needed for arbitrary positive roots. Complex numbers solve polynomial equations more completely, but arguments and logarithms become multivalued.</p><p>This map explains why algebraic restrictions are constructive rather than bureaucratic. The condition <i>b≠0</i> protects multiplication's inverse. The condition <i>x&gt;0</i> protects the real logarithm. A one-to-one domain protects an inverse function. An argument branch protects a single-valued convention while acknowledging other solutions.</p>",
    "heading": "Laboratory 16 - A worked map from arithmetic to complex exponentials"
   },
   {
    "body": "<p>Consider</p><span class=\"fl-display\">x^4+1=0</span><p>There are no real solutions because <i>x<sup>4</sup>≥0</i> for real <i>x</i>. Over complex numbers,</p><span class=\"fl-display\">x^4=-1=e^{i(\\pi+2\\pi k)}</span><p>Thus</p><span class=\"fl-display\">x=e^{i(\\pi/4+k\\pi/2)},\\quad  k=0,1,2,3</span><p>The four roots lie on the unit circle at <i>45°,135°,225°,315°</i>. They occur in conjugate pairs, as expected for a real-coefficient polynomial.</p><p><b>Check.</b> Raising each argument by a factor of four gives an odd multiple of <i>π</i>, so every fourth power is <i>-1</i>.</p>",
    "heading": "Worked Example 26 - Track one equation through extensions",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a root table has already approximated <i>log<sub>10</sub>2</i> and <i>log<sub>10</sub>3</i>. Product structure yields many other values:</p><span class=\"fl-display\">\\log_{10}6=\\log_{10}2+\\log_{10}3</span><span class=\"fl-display\">\\log_{10}12=2\\log_{10}2+\\log_{10}3</span><span class=\"fl-display\">\\log_{10}0.03=\\log_{10}3-2</span><p>The table turns multiplication, powers, and scale shifts into addition. Historical hand calculation benefited enormously because addition is less laborious and less error-prone than repeated long multiplication.</p><p>Interpolation needs care. A linear interpolation between tabulated logarithms approximates a smooth function but has curvature error. The derivative</p><span class=\"fl-display\">\\frac d{dx}\\log_{10}x=\\frac1{x\\ln10}</span><p>varies with <i>x</i>, so equal changes in <i>x</i> do not produce equal logarithm changes. A table should provide enough spacing or correction information for the intended accuracy.</p><p>The successive-root construction avoids assuming a logarithm table in the first place. It generates exponent coordinates from root operations. Once a few anchor values are established, log laws extend the table efficiently. Construction and reuse are therefore complementary.</p>",
    "heading": "Laboratory 17 - Estimating logarithms without concealing the algorithm"
   },
   {
    "body": "<p>If <i>log<sub>10</sub>2≈0.30103</i>, then</p><span class=\"fl-display\">\\log_{10}(2^{10})\\approx3.0103</span><p>Therefore <i>2<sup>10</sup></i> should be slightly above <i>10<sup>3</sup></i>. The exact integer value <i>1024</i> confirms the scale. The logarithm estimate gives a quick reasonableness check even before exact multiplication.</p>",
    "heading": "Worked Example 27 - Estimate a power from logarithms",
    "kind": "example"
   },
   {
    "body": "<p>Every equation in one complex variable can be rewritten as two coupled real equations. Let</p><span class=\"fl-display\">z'=az</span><p>with <i>a=α+iβ</i> and <i>z=x+iy</i>. Then</p><span class=\"fl-display\">x'=\\alpha x-\\beta y,\\quad  y'=\\beta x+\\alpha y</span><p>The real part <i>α</i> produces common exponential scaling, while imaginary part <i>β</i> produces rotation. The solution</p><span class=\"fl-display\">z(t)=z(0)e^{(\\alpha+i\\beta)t}=z(0)e^{\\alpha t}e^{i\\beta t}</span><p>separates growth or decay from oscillation.</p><p>This interpretation is widely useful. A damped sinusoid corresponds to negative <i>α</i> and nonzero <i>β</i>. A pure oscillator has <i>α=0</i>. An instability has positive <i>α</i>. Complex notation packages the two-dimensional real dynamics but does not remove either component.</p>",
    "heading": "Laboratory 18 - Complex representation versus two-component real algebra"
   },
   {
    "body": "<p>For</p><span class=\"fl-display\">z(t)=2e^{(-0.5+3i)t}</span><p>modulus is <i>2e<sup>−0.5t</sup></i> and argument is <i>3t</i>. The point spirals inward while rotating. Its real part is</p><span class=\"fl-display\">x(t)=2e^{-0.5t}\\cos 3t</span><p><b>Check.</b> After <i>2 s</i>, amplitude is <i>2/e</i>, while phase has advanced <i>6</i> radians.</p>",
    "heading": "Worked Example 28 - Spiral motion",
    "kind": "example"
   },
   {
    "body": "<p>A complete answer contains more than a transformed expression. For an equation, state the original domain, candidate set, and verified solution set. For an approximation, state algorithm, working precision, residual or bracket, and final rounding. For a complex result, state form, argument convention, and whether every branch is requested. For a physical formula, state units, model assumptions, and sensitivity to measured inputs.</p><p>Notation should reduce ambiguity. Use <span class=\"fl-inline\">z^*</span> or an explicitly defined bar for conjugation. Distinguish <i>arg z</i>, which can be multivalued, from a principal argument convention. Distinguish <i>f<sup>−1</sup></i> from <i>1/f</i>. Write matrix multiplication order exactly as transformations are applied.</p><p>These communication rules make peer checking possible. They also reveal missing reasoning to the original solver. If no one can tell whether a square root is principal or a full solution set, the calculation is unfinished even when one displayed number happens to be correct.</p>",
    "heading": "Laboratory 19 - Communicating a complete algebraic answer"
   },
   {
    "body": "<p>The chapter's topics look diverse only when algebra is treated as symbol pushing. A more coherent view is that an algebraic operation transforms information, and a responsible solver tracks what the transformation preserves. Addition by a known number is one-to-one and can be undone by subtraction. Squaring on all real numbers is not one-to-one, because it merges <i>x</i> and <i>-x</i>; an inverse requires either a restricted domain or a two-branch equation statement. Passing from a complex number to its modulus discards argument information. Rounding an irrational number discards an interval of possible values unless the rounding error is recorded. In each case, the symbols alone do not tell the whole story: domain, branch, and precision are part of the mathematical object being communicated.</p>",
    "heading": "Capstone inquiry: algebra as reversible information management",
    "major": true
   },
   {
    "body": "<p>Suppose a solver begins with</p><span class=\"fl-display\">\\sqrt{x+4}=x-2</span><p>and immediately reports <i>x<sup>2</sup>-5x=0</i>, hence <i>x=0</i> or <i>x=5</i>. The original equation first requires <i>x-2≥0</i>, so <i>x≥2</i>. Squaring gives</p><span class=\"fl-display\">x+4=(x-2)^2=x^2-4x+4</span><p>or <i>x(x-5)=0</i>. Only <i>x=5</i> lies in the required domain, and substitution gives <i>3=3</i>. The candidate <i>x=0</i> arose because squaring preserved every original solution but did not preserve the distinction between positive and negative right-hand sides. An audit names the nonreversible step, records the lost sign information, and checks the surviving candidate.</p>",
    "heading": "Worked Example 29 - Audit a chain of transformations",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>z=-1+i√(3)</i>. Rectangular form immediately gives</p><span class=\"fl-display\">|z|=\\sqrt{1+3}=2</span><p>while the signs place the point in quadrant II with argument <i>2π/3</i>. Thus <i>z=2e<sup>i2π/3</sup></i>. Cubing in polar form gives</p><span class=\"fl-display\">z^3=8e^{i2\\pi}=8</span><p>A rectangular expansion would reach the same result, but the polar representation exposes why the imaginary component cancels: tripling the argument completes a full turn. Converting representations is useful when the conversion preserves both modulus and a branch-aware argument.</p>",
    "heading": "Worked Example 30 - Transport a computation between representations",
    "kind": "example"
   },
   {
    "body": "<p>Apply one Newton step to estimate <i>√(10)</i> from <i>x<sub>0</sub>=3.2</i>:</p><span class=\"fl-display\">x_1=\\frac12\\left(3.2+\\frac{10}{3.2}\\right)=3.1625</span><p>The digits alone do not certify accuracy. Squaring gives <i>x<sub>1</sub><sup>2</sup>=10.00140625</i>, a residual of <i>0.00140625</i>. Because <i>3.162<sup>2</sup>=9.998244</i> and <i>3.163<sup>2</sup>=10.004569</i>, an independent bracket is</p><span class=\"fl-display\">3.162&lt;\\sqrt{10}&lt;3.163</span><p>The computed value lies inside the bracket and its residual has the expected small size. The pair of checks makes the numerical claim reproducible without pretending the decimal is exact.</p>",
    "heading": "Worked Example 31 - Pair an estimate with a certificate",
    "kind": "example"
   },
   {
    "body": "<p>Why is multiplying an equation by zero unlike multiplying it by a nonzero constant?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Multiplication by a nonzero constant is one-to-one and reversible by division. Multiplication by zero sends every possible side to zero, destroys all prior distinctions, and cannot be inverted.</p>"
   },
   {
    "body": "<p>A program returns the principal argument <i>-3π/4</i> for a complex number. Is <i>5π/4</i> a different direction?</p>",
    "heading": "Concept Check 10",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The arguments differ by <i>2π</i> and describe the same direction. They are different representatives of the same argument class, though a branch convention may prefer one.</p>"
   },
   {
    "body": "<p>What evidence should accompany the statement <i>log<sub>10</sub>2≈0.3010</i> when it comes from successive roots?</p>",
    "heading": "Concept Check 11",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Record the accepted and rejected binary exponent weights, the corresponding product bracket around <i>2</i>, and a bound from the unresolved exponent tail. That evidence connects the decimal exponent to the construction rather than to an unexplained display.</p><p>The inquiry suggests a final habit: after every transformation ask what information was preserved, what was discarded, and how the discarded information will be restored or bounded. This habit unifies elementary equation solving, abstract structures, numerical approximation, complex branches, and imaginary exponentials.</p>"
   }
  ]
 }
]);
