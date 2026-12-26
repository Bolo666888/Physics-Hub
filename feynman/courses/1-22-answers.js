Feynman.add('1-22', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>In both expressions the terms occur in the order <span class=\"fl-inline\">a,b,c</span>. What changes is the pair added first. For instance,</p><span class=\"fl-display\">2+(3+4)=2+7=9,</span><span class=\"fl-display\">(2+3)+4=5+4=9.</span><p>This regrouping works for every triple of real numbers under addition. With subtraction the same numbers give <span class=\"fl-inline\">2-(3-4)=3</span> and <span class=\"fl-inline\">(2-3)-4=-5</span>.</p>",
  "other": {
   "A": "<p>Closure concerns whether the result stays in the set. The equation compares two ways to combine the same three inputs.</p>",
   "B": "<p>Commutativity exchanges operand order, as in <i>a+b=b+a</i>.</p>",
   "D": "<p>Distributivity connects two different operations, usually multiplication over addition.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>For any integers <span class=\"fl-inline\">a,b</span>, the additive inverse <span class=\"fl-inline\">-b</span> is also an integer. Adding two integers stays inside the set, so <span class=\"fl-inline\">a-b=a+(-b)</span> is an integer.</p><p>The single example <span class=\"fl-inline\">2-3=-1</span> takes both positive integers and positive rationals outside their respective sets. Subtracting <span class=\"fl-inline\">\\sqrt2</span> from itself gives the rational number zero, ruling out closure of the irrationals.</p>",
  "other": {
   "A": "<p>Equal positive integers give zero on subtraction. A smaller one minus a larger one even gives a negative integer.</p>",
   "C": "<p>Positive rationals can produce zero or a negative rational under subtraction.</p>",
   "D": "<p>For distinct inputs, <span class=\"fl-inline\">(1+\\sqrt2)-\\sqrt2=1</span> gives a rational result although both inputs are irrational.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>A multiplicative identity <span class=\"fl-inline\">e</span> must satisfy <span class=\"fl-inline\">ex=xe=x</span> for every real <span class=\"fl-inline\">x</span>. Test <span class=\"fl-inline\">x=1</span> to get <span class=\"fl-inline\">e=1</span>. Conversely <span class=\"fl-inline\">1x=x1=x</span> for every real number, including zero. This verifies both that one works and that no other number can do the same job.</p>",
  "other": {
   "B": "<p>Zero is the additive identity and annihilates ordinary products.</p>",
   "C": "<p>Multiplication by <i>-1</i> changes sign except for zero.</p>",
   "D": "<p>Multiplication by <i>i</i> rotates a complex number rather than leaving every real number fixed.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Matrix products represent composition. If <span class=\"fl-inline\">A(x,y)=(x,0)</span> projects onto the horizontal axis and <span class=\"fl-inline\">B(x,y)=(y,x)</span> swaps the coordinates, then</p><span class=\"fl-display\">AB(1,0)=(0,0),\\qquad BA(1,0)=(0,1).</span><p>Swapping order changes the result. Regrouping keeps the order fixed, since both <span class=\"fl-inline\">(AB)C</span> and <span class=\"fl-inline\">A(BC)</span> apply <span class=\"fl-inline\">C</span>, then <span class=\"fl-inline\">B</span>, then <span class=\"fl-inline\">A</span> to any input.</p>",
  "other": {
   "A": "<p>Projecting and swapping the axes in different orders gives different results. Keeping their order fixed allows regrouping with a third map.</p>",
   "B": "<p>Square matrices have an identity matrix of the same size.</p>",
   "C": "<p>Matrix multiplication distributes over matrix addition on both appropriate sides.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Multiplication distributes over addition when the outside factor multiplies each term of the sum once. For example,</p><span class=\"fl-display\">3(4+5)=3\\cdot4+3\\cdot5=27.</span><p>Reversing this step factors out the common multiplier. No reordering of the terms is required.</p>",
  "other": {
   "A": "<p>This exchanges addends and illustrates commutativity.</p>",
   "C": "<p>This changes grouping and illustrates associativity.</p>",
   "D": "<p>Adding zero leaves <span class=\"fl-inline\">a</span> unchanged. This identifies the neutral element for addition without combining addition and multiplication.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>Three copies of <span class=\"fl-inline\">x</span> explain <span class=\"fl-inline\">3x</span>. To make sense of half of <span class=\"fl-inline\">x</span>, require a number <span class=\"fl-inline\">y</span> whose double is <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">y+y=x,\\qquad y=x/2.</span><p>There is no whole-number count of identical <span class=\"fl-inline\">x</span> terms that gives this result for nonzero <span class=\"fl-inline\">x</span>. For matrices, multiplication can instead describe the composition of two transformations.</p>",
  "other": {
   "A": "<p>Addition is associative in ordinary number systems and can underlie repeated addition.</p>",
   "B": "<p>For positive integers <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>, a sum of <span class=\"fl-inline\">b</span> copies of <span class=\"fl-inline\">a</span> gives exactly their ordinary product.</p>",
   "D": "<p>Repeated addition of integers remains integer; it does not automatically create irrational numbers.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 4,
  "why": "<p>Express each pair in common units before adding. For work done by a force along a displacement, a newton-meter has precisely the units of a joule.</p><span class=\"fl-display\">1\\,\\mathrm{N\\,m}=1\\,\\mathrm{kg\\,m^2/s^2}=1\\,\\mathrm J.</span><p>The two work contributions therefore add to <span class=\"fl-inline\">7\\,\\mathrm J</span>. The physical quantity matters too. A torque can share these dimensions without being an energy contribution.</p>",
  "other": {
   "A": "<p>Length and time have different dimensions and cannot be added.</p>",
   "B": "<p>Mass and force are dimensionally different.</p>",
   "C": "<p>Velocity and displacement differ by a time dimension.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>Square the full relation and multiply by <span class=\"fl-inline\">k</span> to move the unknown out of the denominator.</p><span class=\"fl-display\">T^2k=4\\pi^2m,\\qquad k=\\frac{4\\pi^2m}{T^2}.</span><p>The result has units <span class=\"fl-inline\">\\mathrm{kg/s^2}=\\mathrm{N/m}</span>. For positive <span class=\"fl-inline\">m,k,T</span>, substitution recovers the starting period.</p>",
  "other": {
   "B": "<p>This places stiffness proportional to period squared, reversing the model's dependence.</p>",
   "C": "<p>It fails to square both the period factor and <i>2π</i>.</p>",
   "D": "<p>It puts mass in the denominator and has incorrect stiffness dimensions.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>To define <span class=\"fl-inline\">a/b</span> as a number <span class=\"fl-inline\">q</span>, require <span class=\"fl-inline\">bq=a</span> and a unique answer. At <span class=\"fl-inline\">b=0</span> the left side is always zero. For <span class=\"fl-inline\">a\\ne0</span> there is no solution, and for <span class=\"fl-inline\">a=0</span> every <span class=\"fl-inline\">q</span> works. Neither case defines a unique quotient. In particular, zero cannot have a reciprocal because <span class=\"fl-inline\">0q=1</span> is impossible.</p>",
  "other": {
   "A": "<p>Zero has no ordinary multiplicative reciprocal, not two.</p>",
   "B": "<p>Zero is rational and integer; classification as irrational is irrelevant.</p>",
   "D": "<p>Division by a nonzero quantity is precisely multiplication's inverse operation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 5,
  "why": "<p>Start with <span class=\"fl-inline\">x=-3</span>. Squaring produces <span class=\"fl-inline\">x^2=9</span>, which admits both <span class=\"fl-inline\">-3</span> and <span class=\"fl-inline\">+3</span>. Only <span class=\"fl-inline\">-3</span> satisfies the original equation. Squaring discards sign information, so any extra candidates must be checked in the original relation.</p>",
  "other": {
   "A": "<p>Addition of the same defined quantity is reversible by subtraction.</p>",
   "B": "<p>A known nonzero constant has a reciprocal, making the step reversible.</p>",
   "C": "<p>For an expression defined on the stated domain, adding it back recovers the original equality without a choice of sign.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 5,
  "why": "<p>Set <span class=\"fl-inline\">y=2x+3</span>. Undo the addition first, then divide out the multiplier.</p><span class=\"fl-display\">y-3=2x,\\qquad f^{-1}(y)=\\frac{y-3}{2}.</span><p>For a check, feed <span class=\"fl-inline\">x=4</span> through the original function to get <span class=\"fl-inline\">11</span>. The inverse returns <span class=\"fl-inline\">(11-3)/2=4</span>.</p>",
  "other": {
   "B": "<p>At <span class=\"fl-inline\">y=11</span> this gives <span class=\"fl-inline\">1/25</span>, the reciprocal of <span class=\"fl-inline\">f(11)</span>. The inverse must instead find the input that produced <span class=\"fl-inline\">11</span>.</p>",
   "C": "<p>It does not undo the original scaling and shift in reverse order.</p>",
   "D": "<p>The shift must be subtracted before dividing.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>Both <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">-3</span> give <span class=\"fl-inline\">9</span>. An inverse defined on the full range could not return a unique original input unless we first choose a branch.</p><span class=\"fl-display\">x\\ge0:\\quad x=\\sqrt y,\\qquad x\\le0:\\quad x=-\\sqrt y.</span><p>A domain restriction decides which inverse applies. The identity <span class=\"fl-inline\">\\sqrt{x^2}=|x|</span> shows where the sign would otherwise be lost.</p>",
  "other": {
   "A": "<p>Squaring produces all nonnegative real outputs.</p>",
   "C": "<p>The derivative exists everywhere, although it vanishes at zero.</p>",
   "D": "<p>Addition closure does not determine one-to-one behavior.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>Take <span class=\"fl-inline\">f(x)=2x</span> and compare the two operations at the same argument. The inverse function asks which input produces six. The reciprocal asks what multiplies the output at six to give one.</p><span class=\"fl-display\">f^{-1}(6)=3,\\qquad \\frac1{f(6)}=\\frac1{12}.</span><p>The first calculation uses a one-to-one function. The second only requires a nonzero output at the chosen point.</p>",
  "other": {
   "A": "<p>They coincide only in special accidental cases, not by definition.</p>",
   "B": "<p>A reciprocal reverses nonzero multiplication, not addition.</p>",
   "D": "<p>Non-one-to-one functions require domain restriction, and some mappings lack an inverse on the intended codomain.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 6,
  "why": "<p>The principal square root is nonnegative, so any solution requires <span class=\"fl-inline\">x\\ge2</span>. Squaring and factoring gives</p><span class=\"fl-display\">x=(x-2)^2,\\qquad (x-1)(x-4)=0.</span><p>Check both candidates in the original equation. At <span class=\"fl-inline\">x=1</span> the sides are <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">-1</span>, so this candidate fails. At <span class=\"fl-inline\">x=4</span> both sides are <span class=\"fl-inline\">2</span>, so <span class=\"fl-inline\">4</span> is the only solution.</p>",
  "other": {
   "A": "<p>The squared equation accepts <span class=\"fl-inline\">1</span> because it cannot distinguish <span class=\"fl-inline\">1</span> from <span class=\"fl-inline\">-1</span> after squaring.</p>",
   "B": "<p>The principal branch constrains the sign of the square root. It makes <span class=\"fl-inline\">x-2\\ge0</span> necessary and excludes the smaller root here.</p>",
   "C": "<p>Repeating an irreversible operation does not restore equivalence.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 6,
  "why": "<p>An exponential maps an exponent <span class=\"fl-inline\">r</span> to the positive number <span class=\"fl-inline\">b^r</span>. The logarithm runs this mapping backward.</p><span class=\"fl-display\">r=\\log_b x\\quad\\Longleftrightarrow\\quad b^r=x.</span><p>For example, <span class=\"fl-inline\">\\log_{1/2}8=-3</span> because <span class=\"fl-inline\">(1/2)^{-3}=8</span>. The rule works for bases between zero and one as well as for bases above one. Base one fails because every exponent gives the same output.</p>",
  "other": {
   "B": "<p>A reciprocal exponential is <i>b<sup>−x</sup></i>, not a logarithm.</p>",
   "C": "<p>A square root is one particular power and does not invert arbitrary exponentiation.</p>",
   "D": "<p>Remainders belong to division algorithms, not logarithmic inversion.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 7,
  "why": "<p>Write <span class=\"fl-inline\">x=b^u</span> and <span class=\"fl-inline\">y=b^v</span>. Multiplying these positive numbers adds the exponents, so</p><span class=\"fl-display\">\\log_b(xy)=\\log_b(b^{u+v})=u+v</span><span class=\"fl-display\">=\\log_b x+\\log_b y.</span><p>For example, if <span class=\"fl-inline\">x=y=b</span>, the two logs add to <span class=\"fl-inline\">2</span>, the exponent needed to produce <span class=\"fl-inline\">b^2</span>.</p>",
  "other": {
   "A": "<p>Logarithms do not turn addition inside an argument into addition of logarithms.</p>",
   "C": "<p>Multiplying logarithms has no general product-law basis.</p>",
   "D": "<p>Dividing <span class=\"fl-inline\">b^u</span> by <span class=\"fl-inline\">b^v</span> gives <span class=\"fl-inline\">b^{u-v}</span>. Taking the logarithm therefore subtracts the two exponents.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 7,
  "why": "<p>A displacement vector and a solution of a homogeneous linear differential equation look very different. Yet each can be added to another of its kind and scaled by a number. A proof using only the vector-space laws applies in both settings. Claims about spatial direction or length require further definitions.</p>",
  "other": {
   "A": "<p>Abstraction preserves selected differences and structures rather than declaring all objects identical.</p>",
   "B": "<p>Matrix products already give a counterexample. Projecting onto one axis and rotating can give different results when the order is exchanged.</p>",
   "C": "<p>Terminology organizes calculation but does not replace it.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 7,
  "why": "<p>The sum of two integers is an integer. Zero acts as the identity, and for every integer <span class=\"fl-inline\">n</span> the integer <span class=\"fl-inline\">-n</span> reverses the addition.</p><span class=\"fl-display\">n+0=n,\\qquad n+(-n)=0.</span><p>Addition also obeys associativity and commutativity, giving all the abelian group properties. The positive integers lose zero and the negative inverses.</p>",
  "other": {
   "A": "<p>Positive integers lack additive inverses and an additive identity within the set if zero is excluded.</p>",
   "C": "<p>Nonzero reals are not closed under addition because opposites sum to zero.</p>",
   "D": "<p>The singular matrices <span class=\"fl-inline\">\\operatorname{diag}(1,0)</span> and <span class=\"fl-inline\">\\operatorname{diag}(0,1)</span> add to the identity matrix, which is invertible. Their sum leaves the set.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 7,
  "why": "<p>Let <span class=\"fl-inline\">L</span> be the given linear differential operator on a common space of functions. Its zero set contains the zero function. If <span class=\"fl-inline\">L[f]=L[g]=0</span>, then for any constant scalars <span class=\"fl-inline\">a,b</span>,</p><span class=\"fl-display\">L[af+bg]=aL[f]+bL[g]=0.</span><p>This proves closure under linear combinations. The other vector-space laws follow from ordinary pointwise operations on functions, so no geometric arrow is needed.</p>",
  "other": {
   "B": "<p>Products of solutions commonly generate new frequencies and leave the solution set.</p>",
   "C": "<p>Vector-space elements need not be geometric arrows.</p>",
   "D": "<p>Division by a function is not a vector-space operation and may be undefined.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 8,
  "why": "<p>An identity <span class=\"fl-inline\">e</span> must leave every allowed input unchanged on both sides of the operation. In particular <span class=\"fl-inline\">2*e=2</span> here means <span class=\"fl-inline\">2e=2</span>, hence <span class=\"fl-inline\">e=1</span>. Substituting back gives <span class=\"fl-inline\">a*1=1*a=a</span> for every positive real <span class=\"fl-inline\">a</span>.</p>",
  "other": {
   "A": "<p>Zero is not in the positive-real set and would annihilate multiplication.</p>",
   "B": "<p>Multiplication by <i>-1</i> changes sign and leaves the set.</p>",
   "C": "<p>The imaginary unit is outside the specified set. Multiplying <span class=\"fl-inline\">1</span> by <span class=\"fl-inline\">i</span> would also fail the identity test.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 8,
  "why": "<p>Define a new operation on real numbers by <span class=\"fl-inline\">a\\star b=a+b+1</span>. It has identity <span class=\"fl-inline\">-1</span>, since</p><span class=\"fl-display\">a\\star(-1)=a-1+1=a=(-1)\\star a.</span><p>Using the same star to denote ordinary multiplication would instead give identity <span class=\"fl-inline\">1</span>. The operation rule and its domain determine which manipulations are valid.</p>",
  "other": {
   "A": "<p>Shape and typography do not establish algebraic behavior.</p>",
   "C": "<p>Symbols can denote vectors, functions, matrices, complex numbers, or operations.</p>",
   "D": "<p>A change of name alone leaves the operation's relation unchanged.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 8,
  "why": "<p>A cancellation requires an operation that can undo the multiplication. For example, <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf y}</span> equals <span class=\"fl-inline\">\\hat{\\mathbf x}\\times(\\hat{\\mathbf y}+\\hat{\\mathbf x})</span>, since the added parallel term contributes zero. Canceling <span class=\"fl-inline\">\\hat{\\mathbf x}</span> would wrongly identify two different vectors. By contrast, an invertible matrix can be canceled by applying its inverse on the correct side.</p>",
  "other": {
   "A": "<p>A known nonzero scalar has a reciprocal and can be canceled legitimately.</p>",
   "B": "<p>Vector addition has inverses, so subtracting the same vector is valid.</p>",
   "D": "<p>An invertible matrix has a two-sided inverse, though multiplication order must be preserved.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 8,
  "why": "<p>Test the proposed superposition rule on the nonlinear equation <span class=\"fl-inline\">x'=x^2</span>. On <span class=\"fl-inline\">t&gt;0</span> the function <span class=\"fl-inline\">x=-1/t</span> solves it. Add this solution to itself to get <span class=\"fl-inline\">y=-2/t</span>. Then</p><span class=\"fl-display\">y'=\\frac{2}{t^2},\\qquad y^2=\\frac4{t^2}.</span><p>The sum fails the equation. One counterexample defeats the claim that superposition always survives nonlinear terms.</p>",
  "other": {
   "B": "<p>For <span class=\"fl-inline\">L[x_1]=L[x_2]=0</span> with <span class=\"fl-inline\">L</span> linear, applying <span class=\"fl-inline\">L</span> to the sum gives <span class=\"fl-inline\">0+0=0</span>.</p>",
   "C": "<p>Constant scaling is also preserved by a homogeneous linear operator.</p>",
   "D": "<p>Preserving addition is part of the definition of linearity.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 9,
  "why": "<p>Squaring preserves order for positive numbers. Compare the squares of the endpoints directly with <span class=\"fl-inline\">2</span>.</p><span class=\"fl-display\">1.414^2=1.999396&lt;2,</span><span class=\"fl-display\">1.415^2=2.002225&gt;2.</span><p>Thus <span class=\"fl-inline\">1.414&lt;\\sqrt2&lt;1.415</span>. Reporting the midpoint <span class=\"fl-inline\">1.4145</span> gives an absolute error less than <span class=\"fl-inline\">0.0005</span> without needing more digits of the root.</p>",
  "other": {
   "A": "<p>The proposed upper endpoint has square <span class=\"fl-inline\">1.4^2=1.96</span>, so it is still below the root.</p>",
   "B": "<p>Even the upper endpoint gives <span class=\"fl-inline\">1.41^2=1.9881&lt;2</span>. The entire interval lies too low.</p>",
   "C": "<p>It is smaller than <i>1.415</i>, so this lower bound fails.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 9,
  "why": "<p>Given a sign-changing bracket <span class=\"fl-inline\">[a,b]</span> for a continuous function, test <span class=\"fl-inline\">m=(a+b)/2</span>. Unless this is an exact root, one of the two halves retains a sign change. Its width is</p><span class=\"fl-display\">m-a=b-m=\\frac{b-a}{2}.</span><p>After <span class=\"fl-inline\">n</span> such steps the width is <span class=\"fl-inline\">(b-a)/2^n</span>. The new midpoint is within half that width of a root in the retained interval.</p>",
  "other": {
   "A": "<p>Interval width changes linearly by a factor, not by squaring.</p>",
   "C": "<p>Decimal-digit improvement depends on how interval width aligns with base ten.</p>",
   "D": "<p>A finite number of bisections usually produces an approximation, not an exact irrational value.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 9,
  "why": "<p>Use <span class=\"fl-inline\">f(x)=x^2-N</span> and slope <span class=\"fl-inline\">f'(x)=2x</span>. The tangent at <span class=\"fl-inline\">x_n</span> crosses the horizontal axis at</p><span class=\"fl-display\">x_{n+1}=x_n-\\frac{x_n^2-N}{2x_n}</span><span class=\"fl-display\">=\\frac12\\left(x_n+\\frac N{x_n}\\right).</span><p>A positive starting value keeps both terms positive. When <span class=\"fl-inline\">x_n=\\sqrt N</span> the two terms agree and the estimate stays fixed.</p>",
  "other": {
   "A": "<p>At the exact root this rule gives zero. A correct Newton step at a simple root must leave the root fixed.</p>",
   "B": "<p>This scales the estimate rather than balancing it with a reciprocal partner.</p>",
   "D": "<p>This expression is the residual, not the next estimate.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 9,
  "why": "<p>A high positive estimate has a low reciprocal partner. Write <span class=\"fl-inline\">x_n=c\\sqrt N</span> with <span class=\"fl-inline\">c&gt;1</span>. Then <span class=\"fl-inline\">N/x_n=\\sqrt N/c&lt;\\sqrt N</span>. For example, with <span class=\"fl-inline\">N=9</span> and <span class=\"fl-inline\">x_n=4</span> the partner is <span class=\"fl-inline\">2.25</span>, on the other side of <span class=\"fl-inline\">3</span>.</p>",
  "other": {
   "B": "<p>Their product is fixed at <i>N</i>, placing them on opposite sides of the root.</p>",
   "C": "<p>Positive <i>N</i> divided by a finite positive estimate is not zero.</p>",
   "D": "<p>The condition <span class=\"fl-inline\">x_n&gt;\\sqrt N&gt;0</span> guarantees a strictly positive denominator, so <span class=\"fl-inline\">N/x_n</span> is defined.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 10,
  "why": "<p>A bracket <span class=\"fl-inline\">[a,b]</span> bounds the error of its midpoint by <span class=\"fl-inline\">(b-a)/2</span>. For a positive trial value <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">N&gt;0</span>, factoring the square-root residual also gives an explicit error test.</p><span class=\"fl-display\">|x-\\sqrt N|=\\frac{|x^2-N|}{x+\\sqrt N}.</span><p>A small residual must be interpreted using the scale of the denominator. Unchanged displayed digits alone can just reflect rounding.</p>",
  "other": {
   "A": "<p>Irrational real numbers are ordered and can be bracketed.</p>",
   "B": "<p>Decimal approximations are useful when their precision is stated.</p>",
   "C": "<p>Newton's method often converges rapidly from suitable starts.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 10,
  "why": "<p>A square root raises its argument to the power <span class=\"fl-inline\">1/2</span>. Applying it repeatedly to a power of ten therefore halves the current exponent at each step.</p><span class=\"fl-display\">10^{1/2}\\ \\longrightarrow\\ 10^{1/4}\\ \\longrightarrow\\ 10^{1/8}.</span><p>The third factor has weight <span class=\"fl-inline\">1/8</span>. Multiplying just the first and third factors gives exponent <span class=\"fl-inline\">1/2+1/8=5/8</span>.</p>",
  "other": {
   "A": "<p>Successive square roots halve exponents rather than creating thirds.</p>",
   "C": "<p><i>1/6</i> does not follow repeated halving.</p>",
   "D": "<p><i>3/2</i> is larger than one and not a successive-root exponent.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 10,
  "why": "<p>The factors share a base, so multiplication combines their exponent weights by addition. For example,</p><span class=\"fl-display\">10^{1/4}\\cdot10^{1/8}=10^{1/4+1/8}=10^{3/8}.</span><p>A running product of selected factors therefore equals <span class=\"fl-inline\">10^r</span>, where <span class=\"fl-inline\">r</span> is the sum of their binary weights.</p>",
  "other": {
   "B": "<p>Taking <span class=\"fl-inline\">a=b=1</span> gives <span class=\"fl-inline\">10+10=20</span> on the left and <span class=\"fl-inline\">10^2=100</span> on the right.</p>",
   "C": "<p>Square roots generate the factor table; the exponential product law performs the bookkeeping.</p>",
   "D": "<p>A factor is a numerical power of ten, not equal to its exponent label.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 10,
  "why": "<p>Each accepted factor adds its exponent to the running total <span class=\"fl-inline\">r</span>, giving a product <span class=\"fl-inline\">10^r</span>. If the product tends to <span class=\"fl-inline\">y&gt;0</span>, continuity of the logarithm gives <span class=\"fl-inline\">r\\to\\log_{10}y</span>. For instance, <span class=\"fl-inline\">10^{0.30103}\\approx2</span>.</p>",
  "other": {
   "A": "<p>Squaring the target is unrelated to the selected exponent total.</p>",
   "B": "<p>A reciprocal would require negating the logarithm, not summing positive selected weights.</p>",
   "D": "<p>Square root is one exponent operation, not the final exponent label.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 11,
  "why": "<p>Suppose the target is <span class=\"fl-inline\">2</span>. The first candidate <span class=\"fl-inline\">10^{1/2}\\simeq3.162</span> is too large, so set the first fractional bit to zero and keep the running product at one. The next candidate <span class=\"fl-inline\">10^{1/4}\\simeq1.778</span> fits and can be accepted.</p><p>Each decision preserves a product at or below the target. Later factors bring finer corrections because their exponents keep halving.</p>",
  "other": {
   "A": "<p>Including the same factor twice changes the intended binary digit and overshoots further.</p>",
   "B": "<p>The target defines the logarithm problem and should remain fixed.</p>",
   "C": "<p>Smaller factors can still refine the exponent after one factor is rejected.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 11,
  "why": "<p>Separate the integer part and let <span class=\"fl-inline\">0\\le r&lt;1</span> be the fractional remainder. After <span class=\"fl-inline\">n</span> binary places one can choose <span class=\"fl-inline\">j=\\lfloor2^n r\\rfloor</span>, giving</p><span class=\"fl-display\">\\frac{j}{2^n}\\le r&lt;\\frac{j+1}{2^n}.</span><p>The error is smaller than <span class=\"fl-inline\">2^{-n}</span>, which can be made arbitrarily small. This applies even when no finite number of binary digits represents <span class=\"fl-inline\">r</span> exactly.</p>",
  "other": {
   "B": "<p>Many real numbers have infinite, not finite, binary expansions.</p>",
   "C": "<p>Irrational numbers cannot equal integers or any finite binary fraction. A sequence of finer fractions can still converge to one.</p>",
   "D": "<p>Choosing base ten changes labels but does not remove finite-stage error.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 11,
  "why": "<p>Add the real coordinates of the two points, then add the signed imaginary coordinates.</p><span class=\"fl-display\">(3+2i)+(1-5i)=(3+1)+(2-5)i</span><span class=\"fl-display\">=4-3i.</span><p>In the complex plane the second term moves the first point one unit to the right and five units down.</p>",
  "other": {
   "A": "<p>It subtracts real parts and adds imaginary magnitudes incorrectly.</p>",
   "C": "<p>The imaginary parts have opposite signs and sum to <i>-3</i>, not <i>7</i>.</p>",
   "D": "<p>The real parts add rather than subtract.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 11,
  "why": "<p>Multiplication by <span class=\"fl-inline\">i</span> rotates the complex plane a quarter turn counterclockwise. Starting at <span class=\"fl-inline\">1</span>, the first multiplication reaches <span class=\"fl-inline\">i</span> and the second reaches <span class=\"fl-inline\">-1</span>. This is the defining relation <span class=\"fl-inline\">i^2=-1</span>.</p><span class=\"fl-display\">i^3=i^2 i=-i,\\qquad i^4=(i^2)^2=1.</span><p>Further powers follow the same four-step cycle.</p>",
  "other": {
   "A": "<p>Positive one is reached after four quarter turns. Two quarter turns put the point opposite its starting position.</p>",
   "B": "<p>One factor of <span class=\"fl-inline\">i</span> reaches the positive imaginary axis. A second factor rotates the point through another quarter turn.</p>",
   "D": "<p>The point <span class=\"fl-inline\">-i</span> is reached at the third power, after a rotation of <span class=\"fl-inline\">3\\pi/2</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 12,
  "why": "<p>Multiply each term in the first factor by each term in the second. Keep the signs until the powers of <span class=\"fl-inline\">i</span> are reduced.</p><span class=\"fl-display\">(2+i)(3-i)=6-2i+3i-i^2</span><span class=\"fl-display\">=6+1+(-2+3)i=7+i.</span><p>As a check, the squared moduli multiply to <span class=\"fl-inline\">(4+1)(9+1)=50</span>, matching <span class=\"fl-inline\">7^2+1^2</span>.</p>",
  "other": {
   "B": "<p>The final product <span class=\"fl-inline\">i(-i)=-i^2</span> adds one to the real part. Subtracting one gives the spurious value five.</p>",
   "C": "<p>The cross terms combine to <i>+i</i>, not <i>-i</i>.</p>",
   "D": "<p>Both the real correction and imaginary sign are wrong.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 12,
  "why": "<p>Reflect the point <span class=\"fl-inline\">(4,-3)</span> in the real axis. The real coordinate stays at four while the imaginary coordinate becomes positive three.</p><span class=\"fl-display\">\\overline{4-3i}=4+3i.</span><p>A check is that the product with the original value is real and positive, <span class=\"fl-inline\">(4-3i)(4+3i)=16+9=25</span>.</p>",
  "other": {
   "A": "<p>This is the negative <span class=\"fl-inline\">-(4-3i)</span>. Negation reverses both coordinates, whereas conjugation preserves the real coordinate.</p>",
   "C": "<p>This reflects the point in the imaginary axis by reversing only its real coordinate. Conjugation reflects it in the real axis.</p>",
   "D": "<p>The reciprocal is <span class=\"fl-inline\">(4+3i)/25</span>. Its length is <span class=\"fl-inline\">1/5</span>, while conjugation preserves the original length <span class=\"fl-inline\">5</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 12,
  "why": "<p>Plot the point <span class=\"fl-inline\">(3,4)</span> relative to the origin. The modulus is the hypotenuse of a right triangle with legs of lengths three and four.</p><span class=\"fl-display\">|3+4i|=\\sqrt{3^2+4^2}=\\sqrt{25}=5.</span><p>Equivalently, multiplying the number by its conjugate gives the squared length, which still requires a positive square root.</p>",
  "other": {
   "A": "<p>Adding component magnitudes ignores Euclidean geometry.</p>",
   "B": "<p>The product <span class=\"fl-inline\">(3+4i)(3-4i)=25</span> is the squared modulus. The length itself is the positive square root.</p>",
   "C": "<p>The number is not on the unit circle.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 12,
  "why": "<p>For a nonzero denominator <span class=\"fl-inline\">a+bi</span>, multiply both numerator and denominator by <span class=\"fl-inline\">a-bi</span>. The cross terms in the denominator cancel and leave <span class=\"fl-inline\">a^2+b^2&gt;0</span>. For example,</p><span class=\"fl-display\">\\frac{1}{2+i}=\\frac{2-i}{(2+i)(2-i)}=\\frac{2-i}{5}.</span><p>The quotient is unchanged because the multiplying fraction equals one.</p>",
  "other": {
   "B": "<p>Complex division can yield noninteger real and imaginary parts.</p>",
   "C": "<p>The method preserves and recombines both components rather than simply removing the real part.</p>",
   "D": "<p>Root branches require argument analysis, not merely conjugation.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 12,
  "why": "<p>Write <span class=\"fl-inline\">z_j=r_j e^{i\\theta_j}</span>. Group the two positive scale factors and use the product law for the exponentials.</p><span class=\"fl-display\">z_1z_2=(r_1r_2)e^{i(\\theta_1+\\theta_2)}.</span><p>The new length is <span class=\"fl-inline\">r_1r_2</span> and the angle is the sum modulo <span class=\"fl-inline\">2\\pi</span>. For example, multiplying by <span class=\"fl-inline\">2i</span> doubles a vector's length and rotates it through <span class=\"fl-inline\">\\pi/2</span>.</p>",
  "other": {
   "A": "<p>It reverses the correct roles of radial scale and angular phase.</p>",
   "B": "<p>Subtraction and division describe neither a general product nor its geometry.</p>",
   "D": "<p>Both modulus and argument generally change.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 13,
  "why": "<p>Write a cube root as <span class=\"fl-inline\">z=re^{i\\theta}</span>. Then <span class=\"fl-inline\">z^3=1</span> requires <span class=\"fl-inline\">r^3=1</span> and <span class=\"fl-inline\">3\\theta=2\\pi k</span> for some integer <span class=\"fl-inline\">k</span>. Thus <span class=\"fl-inline\">r=1</span> and</p><span class=\"fl-display\">\\theta_k=\\frac{2\\pi k}{3},\\qquad k=0,1,2.</span><p>These directions are equally spaced by <span class=\"fl-inline\">120^\\circ</span>, forming an equilateral triangle on the unit circle. Choosing <span class=\"fl-inline\">k=3</span> repeats the first direction.</p>",
  "other": {
   "A": "<p>The angle <span class=\"fl-inline\">\\pi/3</span> becomes <span class=\"fl-inline\">\\pi</span> on cubing. This point cubes to <span class=\"fl-inline\">-1</span>.</p>",
   "C": "<p>A root with argument <span class=\"fl-inline\">\\pi</span> would cube to a negative real number, because <span class=\"fl-inline\">3\\pi</span> also points along the negative real axis.</p>",
   "D": "<p>These are not equally spaced by <i>2π/3</i>.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">z=re^{i\\theta}</span> with <span class=\"fl-inline\">r&gt;0</span>. Each solution of <span class=\"fl-inline\">w^n=z</span> has length <span class=\"fl-inline\">r^{1/n}</span> and a direction obtained by dividing one of the arguments of <span class=\"fl-inline\">z</span> by <span class=\"fl-inline\">n</span>.</p><span class=\"fl-display\">w_k=r^{1/n}\\exp\\!\\left(i\\frac{\\theta+2\\pi k}{n}\\right).</span><p>The indices <span class=\"fl-inline\">0,\\ldots,n-1</span> give distinct directions, and <span class=\"fl-inline\">k+n</span> repeats <span class=\"fl-inline\">k</span>. If <span class=\"fl-inline\">r=0</span> the directions would collapse to one point, which explains the nonzero condition.</p>",
  "other": {
   "A": "<p>A principal root is a convention, not the complete solution set.</p>",
   "B": "<p>Squaring gives the familiar pair of roots. Cubing already gives three possible directions for any nonzero target.</p>",
   "C": "<p>Arguments differing by <i>2π n</i> collapse to the same <i>n</i> distinct root directions.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">z\\ne0</span>, its argument gives the direction of the ray from the origin through <span class=\"fl-inline\">z</span>. Adding any whole number of turns gives the same ray.</p><span class=\"fl-display\">re^{i(\\theta+2\\pi k)}=re^{i\\theta},\\qquad k\\in\\mathbb Z.</span><p>An interval such as <span class=\"fl-inline\">(-\\pi,\\pi]</span> selects one representative. Dividing the different arguments by an integer to find roots can give distinct directions.</p>",
  "other": {
   "B": "<p>For a nonzero number the modulus is a strictly positive length. The ambiguity is in how many full turns accompany the angle.</p>",
   "C": "<p>Conjugation reverses the argument sign and imaginary component.</p>",
   "D": "<p>The complex plane has ordinary plane angles.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 13,
  "why": "<p>Expand the exponential at an imaginary argument. Even powers of <span class=\"fl-inline\">i</span> alternate between <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">-1</span>, while the odd powers alternate between <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">-i</span>.</p><span class=\"fl-display\">e^{i\\theta}=\\left(1-\\frac{\\theta^2}{2!}+\\cdots\\right)</span><span class=\"fl-display\">\\quad+i\\left(\\theta-\\frac{\\theta^3}{3!}+\\cdots\\right).</span><p>The two series are the cosine and sine series. The real and imaginary coordinates therefore trace the unit circle.</p>",
  "other": {
   "A": "<p>A real exponential lacks the imaginary unit in the exponent and does not trace the unit circle.</p>",
   "B": "<p>Hyperbolic functions describe a different decomposition.</p>",
   "D": "<p>At <span class=\"fl-inline\">\\theta=1</span> the left side is <span class=\"fl-inline\">i</span> while the right side is real, so this equation cannot hold for every angle.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 14,
  "why": "<p>A phase of <span class=\"fl-inline\">\\pi</span> is a half turn from the positive real axis. Substitute the corresponding cosine and sine into Euler's formula.</p><span class=\"fl-display\">e^{i\\pi}=\\cos\\pi+i\\sin\\pi=-1+i\\,0=-1.</span><p>Moving this result to the left gives <span class=\"fl-inline\">e^{i\\pi}+1=0</span>.</p>",
  "other": {
   "A": "<p>Returning to <span class=\"fl-inline\">1</span> requires a full turn of <span class=\"fl-inline\">2\\pi</span>. Half a turn lands at the opposite point.</p>",
   "B": "<p>The positive imaginary unit is reached at <span class=\"fl-inline\">\\theta=\\pi/2</span>, halfway through the rotation in the question.</p>",
   "C": "<p>The real and imaginary parts cannot vanish together because their squares sum to one.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 14,
  "why": "<p>Compute the squared length of the point with coordinates <span class=\"fl-inline\">(\\cos\\theta,\\sin\\theta)</span>.</p><span class=\"fl-display\">|e^{i\\theta}|^2=\\cos^2\\theta+\\sin^2\\theta=1.</span><p>Taking the nonnegative square root gives modulus one for every real angle. Multiplying a complex amplitude by this factor changes only its phase.</p>",
  "other": {
   "B": "<p>The angle can be negative or zero. It specifies direction, while the modulus measures distance from the origin.</p>",
   "C": "<p>That is the magnitude behavior of a real exponential <i>e<sup>θ</sup></i>, not an imaginary exponent.</p>",
   "D": "<p>The exponential has the multiplicative inverse <span class=\"fl-inline\">e^{-i\\theta}</span>, so it can never equal zero.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 14,
  "why": "<p>Euler's formula gives the horizontal and vertical coordinates <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\sin\\theta</span>. Both return to their starting values after one full turn. The exponential product law gives the same result.</p><span class=\"fl-display\">e^{i(\\theta+2\\pi)}=e^{i\\theta}e^{2\\pi i}=e^{i\\theta}.</span><p>The point moves during the turn and returns after <span class=\"fl-inline\">2\\pi</span> radians. Only the value repeats, while the angle keeps increasing.</p>",
  "other": {
   "A": "<p>As the angle grows by <span class=\"fl-inline\">2\\pi</span>, the exponent changes by <span class=\"fl-inline\">2\\pi i</span>. The exponential of this increment is one.</p>",
   "C": "<p>Nonconstant real exponentials are not periodic.</p>",
   "D": "<p>Multiplication by <i>i</i> advances phase by a quarter turn rather than destroying it.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 14,
  "why": "<p>Apply the chain rule. The derivative of the exponent is <span class=\"fl-inline\">i\\omega</span>, so</p><span class=\"fl-display\">\\frac{d}{dt}e^{i\\omega t}=i\\omega e^{i\\omega t}.</span><p>For <span class=\"fl-inline\">\\omega&gt;0</span> the multiplier rotates the phasor by <span class=\"fl-inline\">+\\pi/2</span>. For <span class=\"fl-inline\">\\omega&lt;0</span> the rotation is <span class=\"fl-inline\">-\\pi/2</span>. In both cases the magnitude scales by <span class=\"fl-inline\">|\\omega|</span>. The derivative vanishes when <span class=\"fl-inline\">\\omega=0</span>.</p>",
  "other": {
   "A": "<p>It omits the imaginary unit from the chain-rule derivative.</p>",
   "B": "<p>This multiplier appears after two derivatives, since <span class=\"fl-inline\">(i\\omega)^2=-\\omega^2</span>. One derivative supplies just one factor of <span class=\"fl-inline\">i\\omega</span>.</p>",
   "C": "<p>Dividing by <span class=\"fl-inline\">i\\omega</span> gives an antiderivative for <span class=\"fl-inline\">\\omega\\ne0</span>. Differentiation multiplies by the same factor.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 15,
  "why": "<p>Let <span class=\"fl-inline\">\\theta=\\omega t-\\phi</span> and take <span class=\"fl-inline\">A</span> real. Euler's formula separates the real and imaginary parts.</p><span class=\"fl-display\">A e^{i\\theta}=A\\cos\\theta+iA\\sin\\theta.</span><p>Selecting the real part gives the specified cosine including its phase delay. Selecting the imaginary part would instead give a sine with the same argument.</p>",
  "other": {
   "B": "<p>For this exponential representation the modulus stays at <span class=\"fl-inline\">|A|</span> and loses the oscillation and phase.</p>",
   "C": "<p>The imaginary unit alone contains neither amplitude nor time dependence.</p>",
   "D": "<p>Setting time to zero discards the motion.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 15,
  "why": "<p>For the convention <span class=\"fl-inline\">e^{i\\omega t}</span>, store two real coefficients <span class=\"fl-inline\">a,b</span> in <span class=\"fl-inline\">Z=a-ib</span>. Restoring the time factor and taking the real part gives</p><span class=\"fl-display\">\\operatorname{Re}(Z e^{i\\omega t})=a\\cos\\omega t+b\\sin\\omega t.</span><p>For example, <span class=\"fl-inline\">Z=3-4i</span> gives <span class=\"fl-inline\">x(0)=3</span> and <span class=\"fl-inline\">\\dot x(0)=4\\omega</span>. Differentiating the complex expression amounts to multiplying <span class=\"fl-inline\">Z</span> by <span class=\"fl-inline\">i\\omega</span> before projecting back onto the real axis.</p>",
  "other": {
   "A": "<p>The measured displacement in this example is the real projection. The imaginary coordinate carries the companion sinusoid used in the calculation.</p>",
   "B": "<p>Phase convention remains essential for interpreting complex amplitudes.</p>",
   "D": "<p>Complex methods are especially effective for linear harmonic systems.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> Closure means that <span class=\"fl-inline\">a+b</span> is an integer whenever <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> are integers. For example, <span class=\"fl-inline\">3+(-5)=-2</span> stays in the set. Associativity concerns regrouping, as in <span class=\"fl-inline\">(3-5)+4=3+(-5+4)</span>. Commutativity concerns exchanging the inputs, as in <span class=\"fl-inline\">3+(-5)=(-5)+3</span>.</p><p><b>(b)</b> The identities satisfy <span class=\"fl-inline\">a+0=a</span> and <span class=\"fl-inline\">a\\cdot1=a</span>. Every integer has additive inverse <span class=\"fl-inline\">-a</span>. The integer solutions of <span class=\"fl-inline\">ab=1</span> are <span class=\"fl-inline\">(1,1)</span> and <span class=\"fl-inline\">(-1,-1)</span>, so only <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">-1</span> have multiplicative inverses in the integers.</p><p><b>(c)</b> For nonnegative <span class=\"fl-inline\">a</span>, add <span class=\"fl-inline\">a</span> copies of the sum <span class=\"fl-inline\">b+c</span>. Regrouping all the <span class=\"fl-inline\">b</span> terms and all the <span class=\"fl-inline\">c</span> terms works for signed integers too.</p><span class=\"fl-display\">\\sum_{i=1}^{a}(b+c)=\\sum_{i=1}^{a} b+\\sum_{i=1}^{a} c=ab+ac.</span><p>The empty sum covers <span class=\"fl-inline\">a=0</span>. For <span class=\"fl-inline\">a=-n&lt;0</span>, take the additive inverse of <span class=\"fl-inline\">n(b+c)=nb+nc</span> to obtain <span class=\"fl-inline\">(-n)(b+c)=(-n)b+(-n)c</span>.</p><p><b>(d)</b> The positive integers remain closed under addition and multiplication. These operations keep their associative and commutative laws, and multiplication still distributes over addition. The multiplicative identity <span class=\"fl-inline\">1</span> remains, but zero and all additive inverses are excluded. Subtraction can leave the set, as <span class=\"fl-inline\">2-3=-1</span> illustrates.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Three accurate definitions/examples (1 each).</li><li><b>(b), 3 points:</b> Both identities (1), additive inverse (1), integer reciprocal limitation (1).</li><li><b>(c), 3 points:</b> Coherent array/repeated-sum model (2), correct identity (1).</li><li><b>(d), 3 points:</b> Two preserved properties (1), two lost properties (2).</li></ul><p><b>Acceptable alternatives:</b> A set-partition or symbolic repeated-sum proof of distributivity is acceptable.</p><p><b>Common errors:</b> Confusing closure with associativity; claiming every nonzero integer has integer reciprocal; including zero among positive integers without saying so.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> Take rows of <span class=\"fl-inline\">\\mathbf A</span> against columns of <span class=\"fl-inline\">\\mathbf B</span>. The extra product <span class=\"fl-inline\">2\\cdot3</span> enters the top-left element, giving <span class=\"fl-inline\">1+6=7</span>.</p><span class=\"fl-display\">\\mathbf A\\mathbf B=\\begin{pmatrix}7&amp;2\\\\3&amp;1\\end{pmatrix}</span><p><b>(b)</b> Now use rows of <span class=\"fl-inline\">\\mathbf B</span> against columns of <span class=\"fl-inline\">\\mathbf A</span>. The term <span class=\"fl-inline\">3\\cdot2</span> moves to the bottom-right element.</p><span class=\"fl-display\">\\mathbf B\\mathbf A=\\begin{pmatrix}1&amp;2\\\\3&amp;7\\end{pmatrix}</span><p><b>(c)</b> The unequal products disprove commutativity. They say nothing against associativity, which compares <i>(</i><b><i>AB</i></b><i>)</i><b><i>C</i></b> with <b><i>A</i></b><i>(</i><b><i>BC</i></b><i>)</i> without changing order.</p><p><b>(d)</b> Matrices can represent successive shears; reversing their order changes the final transformation. Real-number cancellation and reordering cannot be imported unless an inverse exists and order is preserved.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Four correct entries with multiplication shown (3).</li><li><b>(b), 3 points:</b> Four correct entries with multiplication shown (3).</li><li><b>(c), 3 points:</b> Noncommutativity (1), defines associativity (1), distinguishes tests (1).</li><li><b>(d), 3 points:</b> Transformation interpretation (2), valid limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Acting on a test vector can demonstrate order dependence.</p><p><b>Common errors:</b> Entrywise multiplication; comparing groupings while reversing order; assuming every nonzero matrix is invertible.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> Divide by <span class=\"fl-inline\">2\\pi</span> and square to give <span class=\"fl-inline\">(T/2\\pi)^2=L/g</span>. Multiplying by <span class=\"fl-inline\">g</span> and dividing by the squared factor isolates the acceleration.</p><span class=\"fl-display\">g=\\frac{4\\pi^2L}{T^2}</span><p><b>(b)</b> The numerical factor <span class=\"fl-inline\">4\\pi^2</span> is dimensionless. Dividing a length by the square of a time gives acceleration with SI unit <span class=\"fl-inline\">\\mathrm{m/s^2}</span>.</p><p><b>(c)</b> Use the measured period in seconds and length in metres. Square the entire period and keep <span class=\"fl-inline\">\\pi</span> unrounded until the final evaluation.</p><span class=\"fl-display\">g=\\frac{4\\pi^2(0.950)}{1.96^2}\\,\\mathrm{m/s^2}\\approx9.76\\,\\mathrm{m/s^2}</span><p><b>(d)</b> For small changes, taking the differential of <span class=\"fl-inline\">\\ln g=\\ln(4\\pi^2)+\\ln L-2\\ln T</span> with quantities expressed in fixed units gives</p><span class=\"fl-display\">\\frac{\\delta g}{g}\\simeq\\frac{\\delta L}{L}-2\\frac{\\delta T}{T}.</span><p>Independent standard uncertainties combine through their variances, so the minus sign disappears when the timing sensitivity is squared.</p><span class=\"fl-display\">\\left(\\frac{u_g}g\\right)^2=(0.0020)^2+[2(0.0050)]^2</span><p>The square root gives <span class=\"fl-inline\">u_g/g\\simeq1.02\\%</span>, hence <span class=\"fl-inline\">u_g\\simeq0.10\\,\\mathrm{m/s^2}</span>. The period measurement dominates. A large swing amplitude would lengthen the period and bias this estimate of <span class=\"fl-inline\">g</span> downward, even for a very precise timer.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Isolates root (1), squares correctly (1), final formula (1).</li><li><b>(b), 3 points:</b> Dimensionless factors (1), dimension calculation (1), correct unit (1).</li><li><b>(c), 3 points:</b> Substitution (1), arithmetic (1), <i>9.76</i> with units (1).</li><li><b>(d), 3 points:</b> Sensitivity factors (1), <i>1.02%</i> or <i>0.10</i> (1), model limit (1).</li></ul><p><b>Acceptable alternatives:</b> Worst-case linear addition is acceptable if labeled rather than called standard uncertainty.</p><p><b>Common errors:</b> Forgetting the square on <i>T</i>; adding length and timing percentages without factor two; treating extra digits as accuracy.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> The real square root requires <span class=\"fl-inline\">x+4\\ge0</span>. Its value is nonnegative, so the right side must also satisfy <span class=\"fl-inline\">x-2\\ge0</span>. Together these conditions give <span class=\"fl-inline\">x\\ge2</span>.</p><p><b>(b)</b> Square both sides, keeping <span class=\"fl-inline\">x\\ge2</span> alongside the resulting equation.</p><span class=\"fl-display\">x+4=(x-2)^2=x^2-4x+4</span><p>Subtract <span class=\"fl-inline\">x+4</span> to obtain</p><span class=\"fl-display\">x^2-5x=x(x-5)=0.</span><p>The unrestricted quadratic has candidates <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">5</span>.</p><p><b>(c)</b> At <span class=\"fl-inline\">x=0</span> the two sides are <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">-2</span>. Their squares agree, but this candidate violates the sign condition. At <span class=\"fl-inline\">x=5</span> both sides equal <span class=\"fl-inline\">3</span>. The real solution set is <span class=\"fl-inline\">\\{5\\}</span>.</p><p><b>(d)</b> For unrestricted real values, <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span> have the same square. Taking a square root of the quadratic recovers <span class=\"fl-inline\">\\sqrt{x+4}=|x-2|</span>. Retaining <span class=\"fl-inline\">x\\ge2</span> makes <span class=\"fl-inline\">|x-2|=x-2</span>, so squaring is reversible on that restricted domain. Dropping the restriction admits the extra candidate. Absolute value is another many-to-one operation, since <span class=\"fl-inline\">|3|=|-3|</span>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Radical domain (1), sign condition (1), combined <i>x≥2</i> (1).</li><li><b>(b), 3 points:</b> Correct square (1), quadratic (1), both candidates (1).</li><li><b>(c), 3 points:</b> Rejects zero (1), verifies five (1), final set (1).</li><li><b>(d), 3 points.</b> Explain the loss of sign (1), show why the original restriction restores equivalence (1) and give a second many-to-one operation (1).</li></ul><p><b>Alternative.</b> Squaring is strictly increasing on the nonnegative reals. A solution that keeps the sign restriction throughout can exclude <span class=\"fl-inline\">0</span> as soon as the factors are found.</p><p><b>Common error.</b> Replacing <span class=\"fl-inline\">|x-2|</span> by <span class=\"fl-inline\">x-2</span> for every real <span class=\"fl-inline\">x</span> ignores the negative branch. The initial square-root domain alone would still allow <span class=\"fl-inline\">0</span>.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Solve <span class=\"fl-inline\">y=3x-5</span> for the original input by adding five and then dividing by three.</p><span class=\"fl-display\">f^{-1}(y)=\\frac{y+5}3</span><p>Check each composition in its own order.</p><span class=\"fl-display\">f^{-1}(f(x))=\\frac{(3x-5)+5}{3}=x,</span><span class=\"fl-display\">f(f^{-1}(y))=3\\frac{y+5}{3}-5=y.</span><p><b>(b)</b> Leave the input unchanged and take the reciprocal of the output. Remove any input for which the denominator vanishes.</p><span class=\"fl-display\">\\frac1{f(x)}=\\frac1{3x-5},\\quad  x\\ne5/3</span><p><b>(c)</b> An inverse reverses the mapping. A reciprocal multiplies the original nonzero output to give one. At input zero they give <span class=\"fl-inline\">f^{-1}(0)=5/3</span> and <span class=\"fl-inline\">1/f(0)=-1/5</span>. They also have different domains because the inverse exists at <span class=\"fl-inline\">5/3</span> while the reciprocal does not.</p><p><b>(d)</b> For <span class=\"fl-inline\">g(x)=x^2</span> the two inputs <span class=\"fl-inline\">-2</span> and <span class=\"fl-inline\">2</span> both produce 4. On <span class=\"fl-inline\">x\\ge0</span> the mapping becomes one-to-one and its inverse is <span class=\"fl-inline\">g^{-1}(y)=\\sqrt y</span> for <span class=\"fl-inline\">y\\ge0</span>. Restricting to <span class=\"fl-inline\">x\\le0</span> would give the other branch.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Derivation (1), formula (1), both compositions (1).</li><li><b>(b), 3 points:</b> Reciprocal formula (2), excluded point (1).</li><li><b>(c), 3 points:</b> Two correct definitions (2), distinction (1).</li><li><b>(d), 3 points:</b> Suitable function (1), valid restricted domain (1), inverse/range (1).</li></ul><p><b>Acceptable alternatives:</b> Any one-to-one restriction of a familiar many-to-one function is valid.</p><p><b>Common errors:</b> Using <i>(3x-5)<sup>−1</sup></i> ambiguously; omitting the reciprocal's pole; giving <i>±√(y)</i> as a single-valued inverse.</p>"
 },
 "FRQ-06": {
  "page": 22,
  "why": "<p><b>(a)</b> Let <i>p=log<sub>b</sub>x</i> and <i>q=log<sub>b</sub>y</i>. Then <i>x=b<sup>p</sup>,y=b<sup>q</sup></i>, so <i>xy=b<sup>p+q</sup></i>, giving <i>log<sub>b</sub>(xy)=p+q</i>.</p><p><b>(b)</b> Similarly <i>x/y=b<sup>p-q</sup></i>, so logs subtract. Also <i>x<sup>r</sup>=b<sup>pr</sup></i>, so <i>log<sub>b</sub>(x<sup>r</sup>)=rlog<sub>b</sub>x</i> when real domains permit.</p><p><b>(c)</b> Taking natural logarithms of both positive sides brings the exponent down as a factor. Divide by <span class=\"fl-inline\">\\ln 3</span>, then add one and divide by two.</p><span class=\"fl-display\">2x-1=\\frac{\\ln17}{\\ln3}\\approx2.5789,\\quad  x\\approx1.7895</span><p><b>(d)</b> Require <i>b&gt;0,b≠1,x&gt;0,y&gt;0</i>. In part (c), bases and exponential outputs are positive. Real <i>x<sup>r</sup></i> needs appropriate domain when <i>r</i> is not integer.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Defines exponents (1), product law (1), conclusion (1).</li><li><b>(b), 3 points:</b> Quotient law (1), power law (1), domain caveat (1).</li><li><b>(c), 3 points:</b> Log step (1), ratio (1), <i>x≈1.7895</i> (1).</li><li><b>(d), 3 points:</b> Base restrictions (1), argument restrictions (1), power-domain care (1).</li></ul><p><b>Acceptable alternatives:</b> Common logarithms produce the same result.</p><p><b>Common errors:</b> Applying a log to a sum termwise; omitting the <i>-1</i>; using a negative log argument; rounding the ratio too early.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> Identity is <i>1</i> because <i>a∗1=a</i>. The <i>∗</i>-inverse of <i>a&gt;0</i> is <i>1/a</i>.</p><p><b>(b)</b> <i>(a∗ b)∗ c=(ab)c=a(bc)=a∗(b∗ c)</i>, and <i>a∗ b=ab=ba=b∗ a</i>.</p><p><b>(c)</b> Write <span class=\"fl-inline\">a=e^u</span> and <span class=\"fl-inline\">b=e^v</span>. The operation produces <span class=\"fl-inline\">e^{u+v}</span>, so applying the natural logarithm recovers the sum of the original logarithms.</p><span class=\"fl-display\">\\ln(a\\star b)=\\ln(ab)=\\ln a+\\ln b</span><p>Thus logarithm maps positive multiplication to real addition.</p><p><b>(d)</b> The identity and inverse depend on the defined operation, not its printed symbol or informal name. Abstraction preserves a relation while changing representation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Identity with check (1), inverse (1), positive-domain note (1).</li><li><b>(b), 3 points:</b> Associativity proof (2), commutativity proof (1).</li><li><b>(c), 3 points:</b> Applies definition (1), log law (1), structural interpretation (1).</li><li><b>(d), 3 points:</b> Operation-specific meaning (2), abstraction lesson (1).</li></ul><p><b>Acceptable alternatives:</b> Base-<i>b</i> logarithm works equally well.</p><p><b>Common errors:</b> Choosing zero as identity; additive inverse <i>-a</i>; claiming the map is <i>ln(ab)=ln aln b</i>.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> If <i>L[y]=y''+9y</i>, then <i>L[af+bg]=aL[f]+bL[g]=0</i>. Therefore sums and scalar multiples remain in <i>V</i>.</p><p><b>(b)</b> The zero function solves the equation and is additive identity. The inverse of <i>f</i> is <i>-f</i>, also a solution.</p><p><b>(c)</b> Choose <i>f=g=cos3t</i>. Their product is</p><span class=\"fl-display\">\\cos^2(3t)=\\frac12 (1+\\cos6t)</span><p>which does not satisfy <i>y''+9y=0</i>.</p><p><b>(d)</b> \"Vector\" means an element of a vector space obeying addition and scalar laws. It need not be a spatial arrow; here it is an entire function.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Operator linearity (1), sum (1), scalar closure (1).</li><li><b>(b), 3 points:</b> Zero (1), inverse (1), verifies membership (1).</li><li><b>(c), 3 points:</b> Valid solution pair (1), product identity (1), failure check (1).</li><li><b>(d), 3 points:</b> Structural definition (2), function interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> <i>sin3tcos3t</i> or another explicit counterexample is acceptable.</p><p><b>Common errors:</b> Assuming products are required vector-space operations; calling zero a number rather than zero function; failing to test the product.</p>"
 },
 "FRQ-09": {
  "page": 24,
  "why": "<p><b>(a)</b> On <span class=\"fl-inline\">[2,3]</span>, squaring is increasing. If a midpoint's square exceeds <span class=\"fl-inline\">5</span>, keep the left half. Otherwise keep the right half unless the root has been found exactly.</p><span class=\"fl-display\">\\begin{aligned}2.5^2&amp;=6.25&gt;5,\\\\2.25^2&amp;=5.0625&gt;5.\\end{aligned}</span><p>These tests leave <span class=\"fl-inline\">[2,2.5]</span> and then <span class=\"fl-inline\">[2,2.25]</span>. The next two midpoints give</p><span class=\"fl-display\">\\begin{aligned}2.125^2&amp;=4.515625&lt;5,\\\\2.1875^2&amp;=4.78515625&lt;5.\\end{aligned}</span><p>The third bracket is <span class=\"fl-inline\">[2.125,2.25]</span>. The fourth raises the lower endpoint once more.</p><p><b>(b)</b> The root now lies in <span class=\"fl-inline\">[2.1875,2.25]</span>. The midpoint estimate is</p><span class=\"fl-display\">m=\\frac{2.1875+2.25}{2}=2.21875.</span><p><b>(c)</b> The interval width is <span class=\"fl-inline\">0.0625</span>. Each endpoint is half that distance from <span class=\"fl-inline\">m</span>, so the error <span class=\"fl-inline\">e=m-\\sqrt5</span> satisfies</p><span class=\"fl-display\">|e|\\le\\frac{2.25-2.1875}2=0.03125</span><p><b>(d)</b> After <span class=\"fl-inline\">n</span> steps the width is <span class=\"fl-inline\">2^{-n}</span> and the midpoint error is at most <span class=\"fl-inline\">2^{-(n+1)}</span>. The bound halves at every step, giving linear convergence of the bracket. A Newton step can be much faster near the root but can leave the original bracket. Bisection needs only a comparison and retains the guarantee after every step.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Four correct midpoints/tests (2), bracket updates (1).</li><li><b>(b), 3 points:</b> Final bracket (1), midpoint calculation (1), ordered result (1).</li><li><b>(c), 3 points:</b> Width (1), half-width logic (1), bound (1).</li><li><b>(d), 3 points:</b> Halving rate (1), robustness advantage (1), comparison (1).</li></ul><p><b>Acceptable alternatives:</b> Reporting the full-width bound is acceptable if explicitly conservative.</p><p><b>Common errors:</b> Selecting the wrong half; assuming midpoint is exact; giving decimal places without a bound.</p>"
 },
 "FRQ-10": {
  "page": 25,
  "why": "<p><b>(a)</b> For <i>f(x)=x<sup>2</sup>-7</i>, Newton gives</p><span class=\"fl-display\">x_{n+1}=x_n-\\frac{x_n^2-7}{2x_n}=\\frac12 \\left(x_n+\\frac7{x_n}\\right)</span><p><b>(b)</b> At each step average the old estimate and seven divided by that estimate. Keep the fractions exact for the next substitution to avoid rounding the residual away.</p><span class=\"fl-display\">x_1=\\frac83\\approx2.666666667</span><span class=\"fl-display\">x_2=\\frac12 \\left(\\frac83+\\frac{21}8\\right)=\\frac{127}{48}\\approx2.645833333</span><span class=\"fl-display\">x_3=\\frac12 \\left(\\frac{127}{48}+\\frac{336}{127}\\right)\\approx2.645751312</span><p><b>(c)</b> Carrying the exact iterate <i>x<sub>3</sub>=32257/12192</i> gives</p><span class=\"fl-display\">x_3^2-7=\\frac1{148644864}\\approx6.7274440104\\times10^{-9}</span><p>Thus the iterate satisfies the defining equation to a residual below <i>7×10<sup>−9</sup></i>. If only the displayed decimal <i>2.645751312</i> is squared, the final digits vary slightly because that decimal has already been rounded.</p><p><b>(d)</b> Newton is locally quadratic and much faster, but it lacks bisection's automatic bracket and can fail from poor starts in general problems. Stop when residual and successive change are below tolerances compatible with arithmetic precision.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> General formula (1), derivative (1), simplified update (1).</li><li><b>(b), 3 points:</b> Three accurate iterates (1 each).</li><li><b>(c), 3 points:</b> Squares estimate (1), residual scale (1), interpretation (1).</li><li><b>(d), 3 points:</b> Rate comparison (1), robustness caveat (1), stopping rule (1).</li></ul><p><b>Acceptable alternatives:</b> Nearby final digits from rounded intermediate arithmetic earn credit if method is clear.</p><p><b>Common errors:</b> Omitting the average factor; replacing <i>7/x<sub>n</sub></i> by <i>7x<sub>n</sub></i>; reporting stable digits without a residual.</p>"
 },
 "FRQ-11": {
  "page": 26,
  "why": "<p><b>(a)</b> Taking the square root of <span class=\"fl-inline\">10^u</span> gives <span class=\"fl-inline\">10^{u/2}</span>. Starting from <span class=\"fl-inline\">10</span>, the successive exponents are <span class=\"fl-inline\">1/2,1/4,1/8,\\ldots</span>. Multiplying selected factors adds their binary weights.</p><p><b>(b)</b> The first root <span class=\"fl-inline\">\\sqrt{10}</span> already exceeds <span class=\"fl-inline\">2</span>. Keep <span class=\"fl-inline\">10^{1/4}\\approx1.77828</span>. The next two trial products, about <span class=\"fl-inline\">2.37137</span> and <span class=\"fl-inline\">2.05352</span> with the supplied factors, both overshoot. After each rejection keep the previous product. Accept the last two factors in sequence.</p><span class=\"fl-display\">1.77828(1.07461)\\approx1.91096,</span><span class=\"fl-display\">1.91095747(1.03663)\\approx1.98096.</span><p><b>(c)</b> Sum the weights of just the accepted factors.</p><span class=\"fl-display\">\\frac14+\\frac1{32}+\\frac1{64}=0.296875</span><p>The difference from the comparison value is <span class=\"fl-inline\">0.30103-0.296875=0.004155</span>.</p><p><b>(d)</b> Each remaining digit halves the exponent interval. The total weight still available after <span class=\"fl-inline\">1/64</span> is the geometric tail <span class=\"fl-inline\">1/128+1/256+\\cdots=1/64</span>. In exact arithmetic the bound is</p><span class=\"fl-display\">0.296875\\le\\log_{10}2&lt;0.3125.</span><p>The upper endpoint corresponds to the rejected <span class=\"fl-inline\">1/4+1/16</span> trial. Continuing the decisions shrinks the interval to zero width.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Halving sequence (1), binary labels (1), product/exponent law (1).</li><li><b>(b), 3 points:</b> Correct decisions through <i>1/64</i> (2), running products (1).</li><li><b>(c), 3 points:</b> Weight sum (1), decimal (1), comparison (1).</li><li><b>(d), 3 points:</b> Refinement argument (1), convergence concept (1), valid upper-bound method (1).</li></ul><p><b>Acceptable alternatives:</b> Small differences in running products from rounded factors are acceptable.</p><p><b>Common errors:</b> Including an overshooting factor; adding numerical factors instead of multiplying; calling <i>0.296875</i> exact.</p>"
 },
 "FRQ-12": {
  "page": 26,
  "why": "<p><b>(a)</b> Start at <span class=\"fl-inline\">f_0=10</span> and compute <span class=\"fl-inline\">f_n=\\sqrt{f_{n-1}}</span> with guard digits. After <span class=\"fl-inline\">n</span> square roots the factor is <span class=\"fl-inline\">10^{2^{-n}}</span>. Since <span class=\"fl-inline\">1&lt;7&lt;10</span>, we need only the fractional part of the exponent.</p><p><b>(b)</b> Initialize <span class=\"fl-inline\">P=1</span> and <span class=\"fl-inline\">r=0</span>. At step <span class=\"fl-inline\">n</span> test <span class=\"fl-inline\">P f_n</span>. If it is at most <span class=\"fl-inline\">7</span>, replace <span class=\"fl-inline\">P</span> by this product and add <span class=\"fl-inline\">2^{-n}</span> to <span class=\"fl-inline\">r</span>. Otherwise leave both unchanged. The invariant in exact arithmetic is <span class=\"fl-inline\">P=10^r\\le7</span>. Each test chooses half of the previous exponent interval.</p><p><b>(c)</b> After <span class=\"fl-inline\">n</span> decisions the remaining weights sum to <span class=\"fl-inline\">2^{-n}</span>, hence</p><span class=\"fl-display\">r\\le\\log_{10}7&lt;r+2^{-n}.</span><p>For a lower estimate with error below <span class=\"fl-inline\">0.001</span>, ten steps suffice. The bracket is <span class=\"fl-inline\">[865/1024,866/1024)</span> and its width is <span class=\"fl-inline\">1/1024&lt;0.001</span>.</p><p><b>(d)</b> Here the positive products remain between <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">10</span>, so ordinary overflow and underflow are not the limiting errors. A factor near one can round to one, or a rounded product can put a trial on the wrong side of <span class=\"fl-inline\">7</span>. Use extra precision, verify both bracket endpoints by repeated roots and multiplication, and recompute close calls with tighter bounds. For inputs with extreme magnitudes, first separate an integer power of ten to keep the products in range. If the input is measured, repeat the bracket calculation at its uncertainty limits.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct root sequence (2), guard precision (1).</li><li><b>(b), 3 points:</b> Include/exclude rule (1), updates (1), invariant (1).</li><li><b>(c), 3 points:</b> Quantitative stopping criterion (2), ties to target accuracy (1).</li><li><b>(d), 3 points:</b> Two limitations (1), two checks/mitigations (2).</li></ul><p><b>Acceptable alternatives:</b> Maintaining both explicit lower and upper exponent bounds is equivalent.</p><p><b>Common errors:</b> Replacing multiplication by addition; stopping after one rejected factor; ignoring accumulated rounding; claiming more digits than the input supports.</p>"
 },
 "FRQ-13": {
  "page": 27,
  "why": "<p><b>(a)</b> Treat the real part and the coefficient of <span class=\"fl-inline\">i</span> as separate coordinates. Subtracting <span class=\"fl-inline\">w</span> changes both of its signs.</p><span class=\"fl-display\">z+w=1-2i,\\quad  z-w=3-8i</span><p><b>(b)</b> Distribute the product. The term <span class=\"fl-inline\">(-5i)(3i)=-15i^2</span> contributes <span class=\"fl-inline\">+15</span> to the real part, while the two mixed terms contribute <span class=\"fl-inline\">11i</span>.</p><span class=\"fl-display\">zw=(2-5i)(-1+3i)=13+11i</span><p><b>(c)</b> Multiply by <span class=\"fl-inline\">w^*=-1-3i</span>:</p><span class=\"fl-display\">\\frac zw=\\frac{(2-5i)(-1-3i)}{(-1)^2+3^2}=\\frac{-17-i}{10}=-1.7-0.1i</span><p><b>(d)</b> Multiply the proposed quotient by the original denominator. Recovering both coordinates of <span class=\"fl-inline\">z</span> checks the sign of the imaginary part.</p><span class=\"fl-display\">(-1.7-0.1i)(-1+3i)=2-5i=z</span>",
  "review": "<ul><li><b>(a), 3 points:</b> Sum (1), difference (1), component signs (1).</li><li><b>(b), 3 points:</b> Distribution (1), <i>i<sup>2</sup></i> reduction (1), <i>13+11i</i> (1).</li><li><b>(c), 3 points:</b> Conjugate method (1), real denominator (1), quotient (1).</li><li><b>(d), 3 points:</b> Product setup (1), arithmetic (1), recovers <i>z</i> (1).</li></ul><p><b>Acceptable alternatives:</b> Polar division earns full credit if conversion is accurate.</p><p><b>Common errors:</b> Using <i>i<sup>2</sup>=1</i>; conjugating only numerator; denominator <i>-8</i>; failing to verify.</p>"
 },
 "FRQ-14": {
  "page": 28,
  "why": "<p><b>(a)</b> The modulus is the distance to the origin. After computing it, inspect the signs of both coordinates before choosing a principal angle.</p><span class=\"fl-display\">r=\\sqrt{9+27}=6</span><p>The point is in quadrant II with reference angle <i>π/3</i>, so principal argument is <i>2π/3</i>.</p><p><b>(b)</b> Divide the coordinates by the modulus to get the cosine and sine of the angle. Euler's relation then puts the same number in exponential form.</p><span class=\"fl-display\">z=-3+3\\sqrt3\\,i=6[\\cos(2\\pi/3)+i\\sin(2\\pi/3)]=6e^{i2\\pi/3}</span><p><b>(c)</b> Raise the modulus to the fourth power and multiply the argument by four. Subtracting <span class=\"fl-inline\">2\\pi</span> from the new argument returns it to the principal range.</p><span class=\"fl-display\">z^4=6^4e^{i8\\pi/3}=1296e^{i2\\pi/3}=-648+648\\sqrt3\\,i</span><p><b>(d)</b> Conjugation reflects across the real axis: <span class=\"fl-inline\">z^*=-3-3\\sqrt3\\,i</span>. Then <span class=\"fl-inline\">zz^*=|z|^2=36</span>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Modulus (1), quadrant (1), argument (1).</li><li><b>(b), 3 points:</b> Three consistent forms (1 each).</li><li><b>(c), 3 points:</b> Modulus power (1), angle reduction (1), rectangular result (1).</li><li><b>(d), 3 points:</b> Reflection (1), conjugate (1), product (1).</li></ul><p><b>Acceptable alternatives:</b> Argument <i>-4π/3</i> is equivalent when labeled nonprincipal.</p><p><b>Common errors:</b> Choosing quadrant I; raising modulus only to two; forgetting angle periodicity; claiming conjugation changes modulus.</p>"
 },
 "FRQ-15": {
  "page": 29,
  "why": "<p><b>(a)</b> The negative real axis has argument <span class=\"fl-inline\">\\pi</span> modulo a full turn. Keep every integer <span class=\"fl-inline\">k</span> until after dividing the angle by four.</p><span class=\"fl-display\">-16=16e^{i(\\pi+2\\pi k)}</span><p><b>(b)</b> For <span class=\"fl-inline\">z=re^{i\\theta}</span>, equating moduli gives <span class=\"fl-inline\">r^4=16</span> and hence <span class=\"fl-inline\">r=2</span>. Equate the arguments <span class=\"fl-inline\">4\\theta=\\pi+2\\pi k</span>. The distinct arguments of <span class=\"fl-inline\">z</span> modulo <span class=\"fl-inline\">2\\pi</span> are</p><span class=\"fl-display\">\\frac{\\pi+2\\pi k}4=\\frac{\\pi}4+\\frac{k\\pi}2,\\quad  k=0,1,2,3</span><p><b>(c)</b> The four angles are <span class=\"fl-inline\">\\pi/4</span>, <span class=\"fl-inline\">3\\pi/4</span>, <span class=\"fl-inline\">5\\pi/4</span> and <span class=\"fl-inline\">7\\pi/4</span>. The absolute values of the sine and cosine are all <span class=\"fl-inline\">1/\\sqrt2</span>. Multiply by the radius <span class=\"fl-inline\">2</span> and use the signs in the four quadrants.</p><span class=\"fl-display\">\\sqrt2(1+i),\\quad \\sqrt2(-1+i),\\quad \\sqrt2(-1-i),\\quad \\sqrt2(1-i)</span><p><b>(d)</b> The angle advances by <span class=\"fl-inline\">\\pi/2</span> each time, so the points form a square on the circle of radius <span class=\"fl-inline\">2</span>. The next index repeats the first root. For <span class=\"fl-inline\">z=\\sqrt2(1+i)</span>, square twice to check the result directly.</p><span class=\"fl-display\">z^2=2(1+2i+i^2)=4i,</span><span class=\"fl-display\">z^4=(4i)^2=-16.</span>",
  "review": "<ul><li><b>(a), 3 points:</b> Modulus (1), branch arguments (2).</li><li><b>(b), 3 points:</b> Root modulus (1), formula (1), four angles (1).</li><li><b>(c), 3 points:</b> Four rectangular roots (2), signs/scale (1).</li><li><b>(d), 3 points:</b> Spacing (1), chosen-root power (1), returns <i>-16</i> (1).</li></ul><p><b>Acceptable alternatives:</b> Listing polar roots is acceptable if part (c) conversion is otherwise demonstrated.</p><p><b>Common errors:</b> Giving one principal root; using modulus <i>4</i>; dividing only <i>π</i> but not branch terms by four.</p>"
 },
 "FRQ-16": {
  "page": 29,
  "why": "<p><b>(a)</b> Since <span class=\"fl-inline\">z=1</span> is a root, divide the polynomial by <span class=\"fl-inline\">z-1</span>. The remaining quadratic has discriminant <span class=\"fl-inline\">-3</span>, so it splits into two conjugate factors over the complex numbers.</p><span class=\"fl-display\">z^3-1=(z-1)(z^2+z+1)</span><p><b>(b)</b> From <i>1=e<sup>i2π k</sup></i>, roots have arguments <i>0,2π/3,4π/3</i>:</p><span class=\"fl-display\">1,\\quad -\\frac12 +\\frac{\\sqrt3}2i,\\quad -\\frac12 -\\frac{\\sqrt3}2i</span><p><b>(c)</b> Their sum is <i>1-1/2-1/2=0</i>. The conjugate pair product is <i>1</i>, so total product is <i>1</i>, consistent with the polynomial coefficients.</p><p><b>(d)</b> They are equally spaced vertices of an equilateral triangle on the unit circle. Reporting only <i>1</i> confuses a principal convention with the complete cubic solution.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct factorization (2), multiplication check (1).</li><li><b>(b), 3 points:</b> Argument method (1), all roots (2).</li><li><b>(c), 3 points:</b> Sum (1), product (1), coefficient connection (1).</li><li><b>(d), 3 points:</b> Equal spacing (1), triangle/unit circle (1), completeness explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Quadratic formula for the nonreal pair is acceptable.</p><p><b>Common errors:</b> Omitting conjugate root; incorrect product sign; treating <i>2π</i> as a distinct point.</p>"
 },
 "FRQ-17": {
  "page": 30,
  "why": "<p><b>(a)</b> Expand about zero. The exponential has every power, while the cosine has only even powers and the sine only odd powers. This separation will identify the real and imaginary parts after substituting <span class=\"fl-inline\">ix</span>.</p><span class=\"fl-display\">e^x=\\sum_{n=0}^\\infty\\frac{x^n}{n!}</span><span class=\"fl-display\">\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots,\\quad \\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots</span><p><b>(b)</b> Use <span class=\"fl-inline\">i^{2k}=(-1)^k</span> and <span class=\"fl-inline\">i^{2k+1}=i(-1)^k</span>. Substitution into the exponential gives</p><span class=\"fl-display\">e^{i\\theta}=\\sum_{k=0}^\\infty\\frac{(-1)^k\\theta^{2k}}{(2k)!}</span><span class=\"fl-display\">\\quad+i\\sum_{k=0}^\\infty\\frac{(-1)^k\\theta^{2k+1}}{(2k+1)!}.</span><p><b>(c)</b> The two series reproduce the cosine and sine, respectively, for angles measured in radians.</p><span class=\"fl-display\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span><p>At <span class=\"fl-inline\">0</span> the result is <span class=\"fl-inline\">1</span>, at <span class=\"fl-inline\">\\pi/2</span> it is <span class=\"fl-inline\">i</span>, and at <span class=\"fl-inline\">\\pi</span> it is <span class=\"fl-inline\">-1</span>. The unit magnitude is a check for every real angle.</p><p><b>(d)</b> The ratio of successive absolute terms in the exponential series is <span class=\"fl-inline\">|\\theta|/(n+1)</span>, tending to zero at each finite argument. Absolute convergence permits separation into the two subseries. Since the series represent the functions at these arguments, matching the coefficients establishes the identity.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Three correct series (1 each).</li><li><b>(b), 3 points:</b> Powers of <i>i</i> (1), even grouping (1), odd grouping (1).</li><li><b>(c), 3 points:</b> Euler relation (1), three values (2).</li><li><b>(d), 3 points:</b> Convergence/regrouping (2), interpretation (1).</li></ul><p><b>Acceptable alternatives:</b> A differential-equation uniqueness derivation is acceptable.</p><p><b>Common errors:</b> Losing alternating signs; omitting <i>i</i> from odd terms; assuming the result rather than deriving it.</p>"
 },
 "FRQ-18": {
  "page": 31,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">\\theta=3t-\\pi/6</span> in Euler's formula and multiply both components by the modulus four.</p><span class=\"fl-display\">\\operatorname{Re}z=4\\cos(3t-\\pi/6),\\quad  \\operatorname{Im}z=4\\sin(3t-\\pi/6)</span><p><b>(b)</b> Each time derivative multiplies the exponential by the derivative of its exponent, <span class=\"fl-inline\">3i</span>. Applying the factor twice gives the negative real multiplier <span class=\"fl-inline\">(3i)^2</span>.</p><span class=\"fl-display\">z'=3iz,\\quad  z''=-9z</span><p><b>(c)</b> Hence <i>z''+9z=0</i>. Multiplication by <i>i</i> advances the complex velocity by <i>π/2</i> relative to <i>z</i>, with magnitude multiplied by <i>3</i>.</p><p><b>(d)</b> It may represent a <i>4</i>-unit-amplitude harmonic displacement through <i>x(t)=Rez(t)</i>. The readout convention must be stated; another system might use the imaginary component.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Correct real part (1), imaginary part (1), phase (1).</li><li><b>(b), 3 points:</b> First derivative (1), second derivative (1), chain factors (1).</li><li><b>(c), 3 points:</b> Equation check (1), quarter-cycle phase (1), magnitude factor (1).</li><li><b>(d), 3 points:</b> Plausible physical quantity (1), explicit readout (1), real-observable explanation (1).</li></ul><p><b>Acceptable alternatives:</b> Voltage, field, or oscillator coordinate examples are valid.</p><p><b>Common errors:</b> Taking modulus as the oscillating output; dropping <i>i</i> in the first derivative; calling <i>z</i> itself necessarily measured.</p>"
 },
 "FRQ-19": {
  "page": 32,
  "why": "<p><b>(a)</b> For each signal multiply its magnitude by the cosine and sine of its signed phase. The negative angle of the second signal gives a negative imaginary part.</p><span class=\"fl-display\">Z_1=3(\\cos20^\\circ+i\\sin20^\\circ)\\approx2.819+1.026i</span><span class=\"fl-display\">Z_2=5(\\cos70^\\circ-i\\sin70^\\circ)\\approx1.710-4.698i</span><p><b>(b)</b> Sum real and imaginary parts separately. This gives <span class=\"fl-inline\">Z\\simeq4.529-3.672i</span>. The original phasors are perpendicular, so a second calculation of the magnitude gives <span class=\"fl-inline\">\\sqrt{3^2+5^2}=\\sqrt{34}</span>. Measuring the resultant angle from the first phasor gives <span class=\"fl-inline\">20^\\circ-\\tan^{-1}(5/3)</span>. Thus</p><span class=\"fl-display\">|Z|\\approx5.83,\\quad  \\arg Z\\approx-39.0^\\circ</span><p><b>(c)</b> Use the real part of <span class=\"fl-inline\">Ze^{i\\omega t}</span>. The argument of the phasor adds to the running phase, with both angles converted to the same unit.</p><span class=\"fl-display\">x(t)\\approx5.83\\cos(\\omega t-39.0^\\circ)</span><p><b>(d)</b> The triangle inequality and its reverse give <span class=\"fl-inline\">2\\le|Z|\\le8</span>. The positive real and negative imaginary parts place the sum in quadrant IV. A relative measurement delay <span class=\"fl-inline\">\\Delta t</span> changes one measured phase by <span class=\"fl-inline\">\\omega\\Delta t</span> in magnitude and can change both the apparent amplitude and the inferred phase of the sum.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Two correct rectangular conversions (1 each), signs (1).</li><li><b>(b), 3 points:</b> Sum (1), magnitude (1), quadrant/argument (1).</li><li><b>(c), 3 points:</b> Amplitude (1), phase (1), real time form (1).</li><li><b>(d), 3 points:</b> Bound (1), quadrant check (1), limitation (1).</li></ul><p><b>Acceptable alternatives:</b> Nearby rounding or a sine readout convention earns credit when consistent.</p><p><b>Common errors:</b> Adding polar magnitudes directly; ignoring negative imaginary component; wrong argument quadrant; no readout convention.</p>"
 },
 "FRQ-20": {
  "page": 33,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">A(x,y)=(x+y,y)</span> and <span class=\"fl-inline\">B(x,y)=(x,x+y)</span>. Each is a shear. On the same starting vector, apply the rightmost operation first.</p><span class=\"fl-display\">AB(1,0)=A(1,1)=(2,1),\\qquad BA(1,0)=B(1,0)=(1,1).</span><p>A single differing output proves <span class=\"fl-inline\">AB\\ne BA</span>. The second shear acts on coordinates already changed by the first.</p><p><b>(b)</b> Squaring <span class=\"fl-inline\">x=2</span> gives <span class=\"fl-inline\">x^2=4</span> and admits the extra candidate <span class=\"fl-inline\">-2</span>. Dividing <span class=\"fl-inline\">x(x-2)=0</span> by <span class=\"fl-inline\">x</span> loses the solution <span class=\"fl-inline\">0</span>. Keep excluded cases separate and check each candidate in the original equation whenever a step lacks an inverse.</p><p><b>(c)</b> The inequalities <span class=\"fl-inline\">1.4142^2&lt;2&lt;1.4143^2</span> locate <span class=\"fl-inline\">\\sqrt2</span> within <span class=\"fl-inline\">0.00005</span> of the midpoint <span class=\"fl-inline\">1.41425</span>. Repeated bisection halves such a bracket at each step.</p><p>For a base-ten logarithm, first scale the target into <span class=\"fl-inline\">1\\le y&lt;10</span>. Starting from product one, try successive factors <span class=\"fl-inline\">10^{1/2},10^{1/4},10^{1/8},\\ldots</span> and keep each if the product stays at or below <span class=\"fl-inline\">y</span>. Each choice bisects the remaining exponent interval. If <span class=\"fl-inline\">s_n</span> is the sum of the retained exponents after <span class=\"fl-inline\">n</span> trials, then</p><span class=\"fl-display\">10^{s_n}\\le y&lt;10^{s_n+2^{-n}},\\qquad 0\\le\\log_{10}y-s_n&lt;2^{-n}.</span><p>Restore any whole power of ten removed in scaling.</p><p><b>(d)</b> Euler’s identity <span class=\"fl-inline\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta</span> repeats after <span class=\"fl-inline\">2\\pi</span>. Angles differing by <span class=\"fl-inline\">2\\pi</span> give the same input but can yield different roots when divided by the root order. For example, <span class=\"fl-inline\">e^{i0}</span> and <span class=\"fl-inline\">e^{i2\\pi}</span> both equal one and their half-angles give <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>. Specify a branch when selecting one value. A real displacement can be recovered as</p><span class=\"fl-display\">x(t)=\\operatorname{Re}\\!\\left(Ae^{i(\\omega t+\\phi)}\\right)=A\\cos(\\omega t+\\phi)</span><p>for real amplitude <span class=\"fl-inline\">A</span>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> Valid noncommutative example (1), explanation (1), structural conclusion (1).</li><li><b>(b), 3 points:</b> Extraneous-root issue (1), zero/domain issue (1), reversible-step principle (1).</li><li><b>(c), 3 points:</b> Bounded irrational approximation (1), successive-root mechanics (1), logarithm conclusion (1).</li><li><b>(d), 3 points:</b> Euler periodicity (1), branch care (1), real readout (1).</li></ul><p><b>Acceptable alternatives:</b> Transformation composition or quantum operators may replace matrices. Other convergent root algorithms are acceptable if error evidence is included.</p><p><b>Common errors:</b> Treating one counterexample as failure of all multiplication laws; equating irrational with unknowable; giving only a principal complex root; omitting the observable map.</p>"
 }
});
