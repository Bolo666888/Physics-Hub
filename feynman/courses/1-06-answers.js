Feynman.add('1-06', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A model specifies a preparation, the possible observations and a probability for each. A fair-coin model assigns <span class=\"fl-inline\">1/2</span> to heads even before the first toss. Repeated tosses let us test that assignment.</p>",
  "other": {
   "A": "<p>Probability generally does not determine which member of the possible-outcome set will occur in one trial.</p>",
   "B": "<p>Defining the sample space is necessary before assigning probabilities.</p>",
   "D": "<p>Probabilities guide finite experiments and decisions; imagined repetition gives them operational meaning without requiring an actually infinite experiment.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The assumed symmetry of the throwing procedure makes all six faces equally likely. Call the weight of each face <span class=\"fl-inline\">p</span>. Since one face must land uppermost,</p><span class=\"fl-display\">6p=1,\\qquad P(4)=p=\\frac16.</span><p>This predicts a long-run fraction. A particular set of six throws can include repeated faces.</p>",
  "other": {
   "A": "<p>Labels alone do not create equal likelihood; physical symmetry or evidence is needed.</p>",
   "B": "<p>The question concerns faces, not sums of multiple dice.</p>",
   "C": "<p>Independence permits repeats; a fair die need not cycle through all faces in six throws.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>Blind mixing makes each of the ten balls equally selectable. The three distinct green balls represent mutually exclusive ways to draw green.</p><span class=\"fl-display\">P(G)=\\frac{3}{3+7}=\\frac3{10}.</span><p>As a check, the remaining probability <span class=\"fl-inline\">7/10</span> accounts for every yellow ball.</p>",
  "other": {
   "A": "<p>The denominator must count all ten balls, not only yellow ones.</p>",
   "C": "<p>This treats the three green balls as one of three equally likely categories, which is not the draw model.</p>",
   "D": "<p>Two color categories are not equally likely when their multiplicities differ.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 3,
  "why": "<p>Every trial falls in exactly one of <span class=\"fl-inline\">A</span> or its complement <span class=\"fl-inline\">A^c</span>. Their probabilities must therefore add to one.</p><span class=\"fl-display\">P(A^c)=1-P(A)=0.63.</span><p>In a hundred similar trials that corresponds to an expected 63 outcomes outside <span class=\"fl-inline\">A</span>.</p>",
  "other": {
   "B": "<p>Subtracting <i>0.10</i> has no complement-rule basis.</p>",
   "C": "<p>The complement must add to <span class=\"fl-inline\">0.37</span> to give one. Adding <span class=\"fl-inline\">0.37</span> to one already exceeds the entire sample space.</p>",
   "D": "<p>An event and its complement need not have equal probability.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Count the thirteen hearts and the four aces. The ace of hearts appears in both lists, so subtract one card before dividing by the deck size.</p><span class=\"fl-display\">P(A\\cup B)=\\frac{13+4-1}{52}</span><span class=\"fl-display\">=\\frac{16}{52}=\\frac4{13}.</span><p>This gives the same count as thirteen hearts plus the three aces in the other suits.</p>",
  "other": {
   "A": "<p>This counts hearts only and omits the three non-heart aces.</p>",
   "C": "<p><i>13+4=17</i> double-counts the ace of hearts.</p>",
   "D": "<p>This counts aces only and omits non-ace hearts.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>Mutually exclusive events never occur together. Because both have positive probability, observing <span class=\"fl-inline\">A</span> changes the probability of <span class=\"fl-inline\">B</span>.</p><span class=\"fl-display\">P(B\\mid A)=\\frac{P(A\\cap B)}{P(A)}</span><span class=\"fl-display\">=0\\ne P(B).</span><p>For independent events the two probabilities would have to agree.</p>",
  "other": {
   "A": "<p>Mutual exclusion gives <i>P(A∩ B)=0</i>, while the product is positive.</p>",
   "C": "<p>For mutually exclusive events, <i>P(A∪ B)=P(A)+P(B)</i>.</p>",
   "D": "<p>If <i>A</i> occurs, the conditional probability of mutually exclusive <i>B</i> becomes zero rather than staying at its positive prior value.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 4,
  "why": "<p>The information restricts the sample space to four jacks, four queens and four kings. All twelve are equally likely under that condition.</p><span class=\"fl-display\">P(K\\mid F)=\\frac{P(K\\cap F)}{P(F)}</span><span class=\"fl-display\">=\\frac{4/52}{12/52}=\\frac13.</span><p>Every king already qualifies as a face card, so the numerator counts all four.</p>",
  "other": {
   "B": "<p><i>1/13</i> is the chance of one rank before conditioning on face-card status.</p>",
   "C": "<p>One twelfth is the probability of a particular king, such as the king of hearts. Any of four suits qualifies.</p>",
   "D": "<p>There are three face-card ranks, not four.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 4,
  "why": "<p>The first card must be one of four queens. Conditional on that success, three queens remain among fifty-one cards. Multiply the probabilities along that path.</p><span class=\"fl-display\">P(Q_1\\cap Q_2)=\\frac4{52}\\frac3{51}</span><span class=\"fl-display\">=\\frac1{221}.</span><p>Drawing without replacement changes both the favorable count and the total for the second draw.</p>",
  "other": {
   "A": "<p>The draws are not independent without replacement.</p>",
   "B": "<p>\"Both\" uses multiplication of a conditional probability, not addition.</p>",
   "D": "<p>Only three queens remain after a queen is drawn.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 4,
  "why": "<p>The four equally likely sequences are HH, HT, TH and TT. Among the two starting with H, exactly one ends with H. Thus</p><span class=\"fl-display\">P(H_2\\mid H_1)=\\frac12=P(H_2).</span><p>Learning the first result leaves the second probability unchanged, which is the test for independence.</p>",
  "other": {
   "A": "<p>Given first heads, at least one head is certain, whereas its unconditional probability is <i>3/4</i>, so the conditional probability changes.</p>",
   "C": "<p>They are mutually exclusive outcomes of the same toss.</p>",
   "D": "<p>These events cannot occur together and have nonzero probability.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 4,
  "why": "<p>The event can be identical while the conditioning information differs. Suppose a shuffled card is hidden. An observer with no further information gives <span class=\"fl-inline\">P(\\text{king})=1/13</span>. An observer who knows it is a face card assigns <span class=\"fl-inline\">1/3</span>. Each probability follows from the cards still possible for that observer.</p>",
  "other": {
   "A": "<p>Each coherent probability model must still normalize.</p>",
   "B": "<p>Repeated observations are central evidence for calibrating and testing probability models.</p>",
   "C": "<p>Information changes an assignment, not the already existing physical card, coin, or weather system.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 5,
  "why": "<p>For an incident projectile distributed uniformly over the face of the slab, one nucleus contributes a small collision probability <span class=\"fl-inline\">\\sigma/A</span>. With overlaps negligible, the contributions add.</p><span class=\"fl-display\">P_{\\rm coll}\\simeq n\\frac{\\sigma}{A}.</span><p>The units cancel. If the estimate approaches one, repeated encounters and overlaps require a model beyond the thin-target approximation.</p>",
  "other": {
   "B": "<p>Dividing by <i>n</i> makes more nuclei reduce the collision chance.</p>",
   "C": "<p>Its dimensions are area squared rather than dimensionless probability.</p>",
   "D": "<p>This reciprocal grows when the target becomes more dilute, opposite to physical behavior.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 5,
  "why": "<p>In a thin target the collision fraction is approximately the number of nuclei per unit area times <span class=\"fl-inline\">\\sigma</span>. Thus a measured fraction <span class=\"fl-inline\">f</span> gives</p><span class=\"fl-display\">\\sigma\\simeq\\frac{fA}{n}.</span><p>Its units are area, but the inferred value can depend on incident energy or the type of interaction being counted, even for the same nucleus.</p>",
  "other": {
   "A": "<p>Cross section itself has area units; multiplying it by areal number density gives a dimensionless probability in the thin limit.</p>",
   "B": "<p>It is not the unused remainder of the macroscopic slab.</p>",
   "D": "<p>Cross section has units of area, not inverse time.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 5,
  "why": "<p>Each face contributes its numerical value weighted by probability <span class=\"fl-inline\">1/6</span>. Pairing opposite values makes the sum quick to evaluate.</p><span class=\"fl-display\">E[X]=\\frac{(1+6)+(2+5)+(3+4)}6</span><span class=\"fl-display\">=\\frac{21}6=3.5.</span><p>A long series can have a mean near this value even though every individual roll gives an integer.</p>",
  "other": {
   "B": "<p>No exact statement about every finite collection follows.</p>",
   "C": "<p>Each face of a fair die has equal probability; <i>3.5</i> is not an outcome.</p>",
   "D": "<p>The die's sample space contains integer faces only.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 5,
  "why": "<p>Mark the two positions that contain heads. There are six choices for the first mark and five for the second. Interchanging the labels on the marks leaves the same sequence.</p><span class=\"fl-display\">\\binom62=\\frac{6\\cdot5}{2!}=15.</span><p>The remaining four positions are forced to be tails.</p>",
  "other": {
   "B": "<p>This resembles an ordered product rather than a combination count.</p>",
   "C": "<p>It undercounts the placements of two heads.</p>",
   "D": "<p><i>64</i> counts all sequences, not only those with two heads.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 5,
  "why": "<p>Separate the paths by their final result. A final success needs <span class=\"fl-inline\">k-1</span> earlier successes. A final failure needs <span class=\"fl-inline\">k</span>. Every path belongs to exactly one class, so the counts add.</p><span class=\"fl-display\">\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k.</span><p>For <span class=\"fl-inline\">n=4</span>, <span class=\"fl-inline\">k=2</span> this counts three paths of each type.</p>",
  "other": {
   "A": "<p>The identity distinguishes the last trial, not whether the first two match.</p>",
   "B": "<p>Parity is not the recursion's path split.</p>",
   "C": "<p>The coefficients count paths independently of <i>p</i>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 5,
  "why": "<p>Exactly three heads leave one tail, which can occupy any of four positions. Each ordered sequence of four independent fair tosses has probability <span class=\"fl-inline\">2^{-4}</span>.</p><span class=\"fl-display\">P(K=3)=\\binom43\\,2^{-4}</span><span class=\"fl-display\">=\\frac4{16}=\\frac14.</span><p>Counting just HHHT would miss the three other possible positions of the tail.</p>",
  "other": {
   "A": "<p>One ordered result such as HHHT has probability <span class=\"fl-inline\">1/16</span>. The tail could also occur on any of the first three tosses.</p>",
   "B": "<p>The position to choose is that of the single tail, which can occupy any of four places.</p>",
   "D": "<p>The fraction of heads in a qualifying sequence is <span class=\"fl-inline\">3/4</span>. The probability asks what fraction of all sixteen sequences qualify.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 6,
  "why": "<p>Independence gives a factor <span class=\"fl-inline\">p</span> for each success and <span class=\"fl-inline\">1-p</span> for each failure. There are <span class=\"fl-inline\">\\binom nk</span> disjoint ways to place the successes, each with the same weight.</p><span class=\"fl-display\">P(K=k)=\\binom nk p^k(1-p)^{n-k}.</span><p>Summing over all counts gives <span class=\"fl-inline\">(p+1-p)^n=1</span>, as required.</p>",
  "other": {
   "A": "<p>It gives every trial success probability <i>p</i>, even the failures.</p>",
   "C": "<p>This is the probability of one specified ordering and omits how many orderings exist.</p>",
   "D": "<p><i>np(1-p)</i> is the variance, not a mass at <i>k</i>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 6,
  "why": "<p>To use a binomial count, fix the number of trials and classify each as a success or failure. Independence lets us multiply the trial probabilities. A common <span class=\"fl-inline\">p</span> gives all sequences with the same success count the same weight. For instance, both SF and FS have probability <span class=\"fl-inline\">p(1-p)</span>.</p>",
  "other": {
   "A": "<p><i>np</i> is an expectation, not a required observed integer.</p>",
   "B": "<p>A binomial model allows any <i>0≤ p≤1</i>.</p>",
   "C": "<p>Alternation would create dependence and remove binomial path counting.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 6,
  "why": "<p>Write the count as a sum of ten independent indicators, each equal to one with probability <span class=\"fl-inline\">0.7</span> and zero otherwise. Add their means and variances separately.</p><span class=\"fl-display\">E[K]=10(0.7)=7</span><span class=\"fl-display\">\\operatorname{Var}(K)=10(0.7)(0.3)=2.1.</span><p>Only the standard deviation would require taking a square root.</p>",
  "other": {
   "B": "<p>It swaps the mean and variance.</p>",
   "C": "<p><i>√(2.1)</i> is the standard deviation, not variance.</p>",
   "D": "<p>The mean uses the success probability, not the failure probability.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 6,
  "why": "<p>Each fair head indicator contributes a variance of <span class=\"fl-inline\">(1/2)(1/2)=1/4</span>. Independent variances add across the 400 tosses.</p><span class=\"fl-display\">\\operatorname{Var}(K)=400/4=100</span><span class=\"fl-display\">\\sigma_K=\\sqrt{100}=10.</span><p>The expected number of heads is 200, and a typical deviation is about ten heads.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">\\sqrt{400}=20</span> multiplies the single-toss standard deviation <span class=\"fl-inline\">\\sqrt{(1/2)(1/2)}=1/2</span>.</p>",
   "B": "<p><i>100</i> is the variance, not the standard deviation.</p>",
   "D": "<p><i>200</i> is the expected head count.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 6,
  "why": "<p>For a fair coin, the head count has variance <span class=\"fl-inline\">N/4</span>. Dividing the random count by <span class=\"fl-inline\">N</span> also divides its standard deviation by <span class=\"fl-inline\">N</span>.</p><span class=\"fl-display\">\\sigma_K=\\frac{\\sqrt N}{2}</span><span class=\"fl-display\">\\sigma_{K/N}=\\frac{\\sigma_K}{N}=\\frac1{2\\sqrt N}.</span><p>Quadrupling the sample doubles the typical count error and halves the typical fraction error.</p>",
  "other": {
   "B": "<p>Dividing the count spread by <i>N</i> reverses its scaling.</p>",
   "C": "<p>Large fluctuations retain finite probability for every finite <i>N</i>.</p>",
   "D": "<p>At <span class=\"fl-inline\">N=100</span> the count and proportion spreads are <span class=\"fl-inline\">5</span> and <span class=\"fl-inline\">0.05</span>. At <span class=\"fl-inline\">N=400</span> they are <span class=\"fl-inline\">10</span> and <span class=\"fl-inline\">0.025</span>. The absolute spread grows while the relative one shrinks.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 6,
  "why": "<p>Compare the two theoretical bin probabilities before judging the histogram. For thirty independent fair tosses,</p><span class=\"fl-display\">\\frac{P(K=16)}{P(K=15)}</span><span class=\"fl-display\">=\\frac{\\binom{30}{16}}{\\binom{30}{15}}=\\frac{15}{16}.</span><p>The probabilities are close enough that a finite set of games can easily reverse their order. The number of games and size of the excess matter.</p>",
  "other": {
   "A": "<p>Counts vary from game to game even under fairness.</p>",
   "C": "<p>A finite empirical mode can fluctuate away from the theoretical mode.</p>",
   "D": "<p>Independent future trials do not compensate for past deviations.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 7,
  "why": "<p>Four successes allow five positions for the lone failure. Five successes have just one arrangement. These alternatives are mutually exclusive, so add their probabilities.</p><span class=\"fl-display\">P(K\\ge4)=5(0.8)^4(0.2)+(0.8)^5</span><span class=\"fl-display\">=0.40960+0.32768=0.73728.</span>",
  "other": {
   "A": "<p>Exactly four successes have probability <span class=\"fl-inline\">0.40960</span>. The event also includes all five successes, contributing another <span class=\"fl-inline\">0.32768</span>.</p>",
   "B": "<p>Subtracting <span class=\"fl-inline\">P(K=4)</span> from one keeps zero through three successes and five. The complement to exclude here is <span class=\"fl-inline\">K\\le3</span>.</p>",
   "C": "<p><span class=\"fl-inline\">(0.8)^5</span> is the probability of five successes. Subtracting it from one counts at least one failure, including outcomes with fewer than four successes.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 7,
  "why": "<p>The expected numbers of successes and failures are <span class=\"fl-inline\">np</span> and <span class=\"fl-inline\">n(1-p)</span>. When both are large, the main mass of the distribution lies well inside the allowed count range. Even a thousand trials can give a poor Gaussian approximation if <span class=\"fl-inline\">p=0.001</span>, since the expected success count is only one.</p>",
  "other": {
   "A": "<p>At <i>p=0</i> or <i>1</i>, the distribution is degenerate, not bell-shaped.</p>",
   "C": "<p>An even sample such as <span class=\"fl-inline\">n=100</span> with <span class=\"fl-inline\">p=1/2</span> has 50 expected counts of each outcome and a nearly bell-shaped histogram.</p>",
   "D": "<p>One observed count does not determine approximation quality.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 7,
  "why": "<p>A continuous approximation assigns each integer a bar of width one centered on that count. To include the entire first and last bars for counts 45 through 55, integrate over</p><span class=\"fl-display\">44.5\\le x\\le55.5.</span><p>This interval has width eleven, matching the eleven included counts.</p>",
  "other": {
   "B": "<p>It improves but does not make the approximation exact.</p>",
   "C": "<p>The correction changes integration bounds, not variance.</p>",
   "D": "<p>Moving the integration limits changes the area assigned to a count. It leaves any asymmetry of the original count distribution intact.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 7,
  "why": "<p>A single step takes values <span class=\"fl-inline\">\\pm s</span> with equal probability, so its mean is zero and its variance is <span class=\"fl-inline\">s^2</span>. Independent variances add. For a walk from the origin,</p><span class=\"fl-display\">E[D_N]=0,\\qquad E[D_N^2]=Ns^2.</span><p>Take the square root of the second moment to obtain <span class=\"fl-inline\">D_{\\rm rms}=s\\sqrt N</span>.</p>",
  "other": {
   "A": "<p>Symmetry makes mean displacement zero, not <i>Ns</i>.</p>",
   "B": "<p>It confuses rms displacement with total path length.</p>",
   "C": "<p>Spread grows rather than shrinks with additional steps.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 7,
  "why": "<p>Squaring the sum produces the term <span class=\"fl-inline\">2D_{N-1}S_N</span>. Independence lets us average the old position and the new step separately.</p><span class=\"fl-display\">E[D_{N-1}S_N]</span><span class=\"fl-display\">=E[D_{N-1}]E[S_N]=0.</span><p>The last equality follows from equal probabilities for the two step directions. Individual paths can have a nonzero cross term.</p>",
  "other": {
   "A": "<p>Algebra gives a cross term <i>2D<sub>N-1</sub>S<sub>N</sub></i>.</p>",
   "B": "<p>Individual paths usually have nonzero intermediate displacement.</p>",
   "C": "<p>For fixed step length, <i>S<sub>N</sub><sup>2</sup>=s<sup>2</sup></i>, not zero.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 8,
  "why": "<p>Each independent unit step contributes one to the mean square displacement. Starting at the origin and averaging over walks gives</p><span class=\"fl-display\">E[D^2]=10\\,000,\\qquad D_{\\rm rms}=100.</span><p>The walker covers a total path of ten thousand steps, while forward and backward steps often cancel in the final displacement.</p>",
  "other": {
   "A": "<p>This is the total path length.</p>",
   "C": "<p>Spread does not remain at one step.</p>",
   "D": "<p>It is half the correct square root without justification.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 8,
  "why": "<p>The position is the number of positive steps minus the number of negative steps. Eliminate the tails using <span class=\"fl-inline\">N_T=N-N_H</span>.</p><span class=\"fl-display\">D=N_H-N_T</span><span class=\"fl-display\">=N_H-(N-N_H)=2N_H-N.</span><p>As a check, changing one tail to a head raises the displacement by two steps.</p>",
  "other": {
   "B": "<p>For all heads this expression would give <span class=\"fl-inline\">-N</span>. The stipulated direction for every step in that case is positive.</p>",
   "C": "<p>This gives <span class=\"fl-inline\">-N_T</span>. It counts the negative steps but leaves out the positive contribution of the heads.</p>",
   "D": "<p>It neither subtracts tails nor has the right scale.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 8,
  "why": "<p>Average the signed step before multiplying by the number of trials. Positive steps contribute <span class=\"fl-inline\">+0.6</span> and negative steps contribute <span class=\"fl-inline\">-0.4</span>.</p><span class=\"fl-display\">E[S]=0.6-0.4=0.2</span><span class=\"fl-display\">E[D]=50E[S]=10.</span><p>Equivalently, the expected counts are thirty forward and twenty backward steps.</p>",
  "other": {
   "A": "<p>This is the one-step difference in percentage points expressed incorrectly as displacement.</p>",
   "B": "<p>It undercounts the linear accumulation of drift.</p>",
   "C": "<p><i>30</i> is the expected number of positive steps, not net displacement.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 8,
  "why": "<p>Squaring either unit step gives one, so the single-step variance is <span class=\"fl-inline\">E[S^2]-E[S]^2=1-0.2^2</span>. Independence makes the variances additive.</p><span class=\"fl-display\">\\operatorname{Var}(D)=50(1-0.2^2)</span><span class=\"fl-display\">=4(50)(0.6)(0.4)=48.</span><p>The bias reduces the variance relative to a fair walk.</p>",
  "other": {
   "A": "<p>This is the variance of the number of positive steps. Displacement is twice that count minus 50, so its variance is four times as large.</p>",
   "B": "<p>It resembles the mean count of negative steps.</p>",
   "D": "<p>Unit variance applies only when <i>p=q=1/2</i>.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 8,
  "why": "<p>The path length adds the absolute lengths of all steps. Net displacement adds their signed values. For independent unbiased steps,</p><span class=\"fl-display\">L=Ns,\\qquad D_{\\rm rms}=s\\sqrt N.</span><p>After four times as many steps, the path is four times as long but the rms distance from the origin only doubles.</p>",
  "other": {
   "A": "<p>Path length is deterministic at <i>Ns</i> for fixed steps.</p>",
   "B": "<p>Backward steps reduce net displacement while increasing path length.</p>",
   "D": "<p>Path length is nonnegative and equals <i>Ns</i>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 8,
  "why": "<p>Let <span class=\"fl-inline\">H^{10}</span> denote the observed string. Compute the probability that it is followed by tails, conditional on the string having occurred.</p><span class=\"fl-display\">P(T\\mid H^{10})=\\frac{2^{-11}}{2^{-10}}=\\frac12.</span><p>The small probability of the past sequence cancels. No compensating run of tails is needed.</p>",
  "other": {
   "A": "<p>This is the gambler's fallacy; past outcomes do not create a restoring obligation.</p>",
   "C": "<p>The streak is possible and does not eliminate either next outcome.</p>",
   "D": "<p>A fair independent model has no streak persistence.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 9,
  "why": "<p>Under the independent fair-coin model the expected count is 500 and the standard deviation is <span class=\"fl-inline\">\\sqrt{1000/4}</span>. Standardize the excess of sixty heads.</p><span class=\"fl-display\">z=\\frac{560-500}{\\sqrt{250}}\\simeq3.79.</span><p>This unusual result warrants checking the coin, the tossing method and how the sample was selected. Fair tosses can still produce this count.</p>",
  "other": {
   "A": "<p>Future independent data are not forced to compensate.</p>",
   "B": "<p>Statistical evidence does not turn a possible fair fluctuation into a logical impossibility.</p>",
   "C": "<p>Possibility alone does not make a model a good explanation of unusually patterned data.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 9,
  "why": "<p>For <span class=\"fl-inline\">K</span> successes in <span class=\"fl-inline\">N</span> independent Bernoulli trials, dividing the count by <span class=\"fl-inline\">N</span> divides its variance by <span class=\"fl-inline\">N^2</span>.</p><span class=\"fl-display\">\\operatorname{Var}(K/N)=\\frac{p(1-p)}N.</span><p>Take the square root and substitute the measured proportion to estimate the standard error.</p><span class=\"fl-display\">\\widehat{\\mathrm{SE}}=\\sqrt{\\frac{\\hat p(1-\\hat p)}{N}}.</span><p>This estimate can be misleading with very few successes or failures, especially if it returns zero.</p>",
  "other": {
   "B": "<p><i>1/(2√(N))</i>, not <i>1/(2N)</i>, is the fair-coin form.</p>",
   "C": "<p>It has the wrong dependence on variability and sample size.</p>",
   "D": "<p>This is the estimated standard deviation of the count, not the proportion.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 9,
  "why": "<p>Probability is the area under a density over a specified interval. An interval reduced to one point has zero width.</p><span class=\"fl-display\">P(X=x_0)=\\int_{x_0}^{x_0}p(x)\\,dx=0.</span><p>The density itself may be large at <span class=\"fl-inline\">x_0</span>. A real instrument collects events in a finite bin around that point.</p>",
  "other": {
   "A": "<p>Density is probability per unit <i>x</i>, not point probability.</p>",
   "B": "<p>The total sample space, not one point, has probability one.</p>",
   "D": "<p>A point has no bin width; instruments report finite intervals.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 9,
  "why": "<p>The product of density and a narrow bin width estimates the probability of an observation in the bin. That product must be dimensionless.</p><span class=\"fl-display\">[p(x)]\\, [dx]=1</span><span class=\"fl-display\">[p(x)]=\\mathrm{m}^{-1}.</span><p>Changing length units rescales the numerical density to keep the same area over the physical bin.</p>",
  "other": {
   "A": "<p>A density's units depend on the variable's units.</p>",
   "B": "<p>Then <i>p(x)dx</i> would have units of square meters.</p>",
   "C": "<p>A density measured in square meters would make <span class=\"fl-inline\">p(x)\\,dx</span> a volume. An interval probability must be dimensionless.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 9,
  "why": "<p>All possible values of <span class=\"fl-inline\">X</span> together form a certain event. Adding their probabilities means integrating the density over its full domain.</p><span class=\"fl-display\">\\int_{-\\infty}^{\\infty}p(x)\\,dx=1.</span><p>For example, a density equal to two on <span class=\"fl-inline\">[0,1/2]</span> and zero elsewhere has area one despite its peak height of two.</p>",
  "other": {
   "A": "<p>Density is not probability and can exceed one over a narrow range.</p>",
   "C": "<p>This integral is the mean, not normalization.</p>",
   "D": "<p>A density's peak can be below or above one.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 9,
  "why": "<p>The density is constant across the bin, so its area is exactly the area of a rectangle.</p><span class=\"fl-display\">P=(2\\,\\mathrm{m}^{-1})(0.10\\,\\mathrm{m})=0.20.</span><p>The length units cancel. About twenty of every hundred observations are expected in the given interval.</p>",
  "other": {
   "B": "<p>Dividing by width produces an inverse-square unit.</p>",
   "C": "<p>Adding height and width is dimensionally invalid.</p>",
   "D": "<p>Subtracting width from density is invalid.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 10,
  "why": "<p>A standard normal variable <span class=\"fl-inline\">Z</span> has zero mean and unit standard deviation. Any ordinary one-dimensional Gaussian can be obtained by scaling and shifting it.</p><span class=\"fl-display\">X=\\mu+\\sigma Z,\\qquad \\sigma&gt;0.</span><p>The mean sets the center and the standard deviation sets the width. Normalization then fixes the peak height.</p>",
  "other": {
   "A": "<p>Those parameters define a binomial experiment.</p>",
   "B": "<p>The median equals the mean for a Gaussian, and no finite cutoff is required.</p>",
   "D": "<p>An ideal Gaussian has no finite minimum or maximum.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 10,
  "why": "<p>Standardize the variable by subtracting the mean and dividing by <span class=\"fl-inline\">\\sigma</span>. The interval becomes <span class=\"fl-inline\">[-2,2]</span>. Using the standard normal cumulative distribution <span class=\"fl-inline\">\\Phi</span> and symmetry,</p><span class=\"fl-display\">P(-2\\le Z\\le 2)=2\\Phi(2)-1</span><span class=\"fl-display\">\\simeq 2(0.97725)-1=0.95450.</span><p>The remaining <span class=\"fl-inline\">4.55\\%</span> is divided equally between the two tails.</p>",
  "other": {
   "B": "<p>The interval from <span class=\"fl-inline\">\\mu-\\sigma</span> to <span class=\"fl-inline\">\\mu+\\sigma</span> contains about <span class=\"fl-inline\">68.27\\%</span>. The question includes another standard deviation on each side.</p>",
   "C": "<p>The central half occupies a narrower interval than <i>±2σ</i>.</p>",
   "D": "<p>Even <i>±3σ</i> contains about <i>99.73%</i>, not <i>99.99%</i>.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 10,
  "why": "<p>The mean square displacement grows linearly with time. To compare rms displacements at fixed diffusion coefficient, take the square root before forming the ratio.</p><span class=\"fl-display\">\\frac{x_{\\rm rms}(9t)}{x_{\\rm rms}(t)}</span><span class=\"fl-display\">=\\sqrt{\\frac{2D(9t)}{2Dt}}=3.</span>",
  "other": {
   "A": "<p>It squares the already linear time factor again.</p>",
   "B": "<p>The mean displacement can remain zero in symmetric diffusion. The root mean square displacement grows because opposite signs make equal positive contributions to the mean square.</p>",
   "D": "<p>That would apply to mean-square displacement, not rms displacement.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 10,
  "why": "<p>Velocities with speeds between <span class=\"fl-inline\">v</span> and <span class=\"fl-inline\">v+dv</span> fill a thin spherical shell. Its volume in velocity space is</p><span class=\"fl-display\">d^3v_{\\rm shell}=4\\pi v^2\\,dv.</span><p>Multiplying by the isotropic density per unit velocity-space volume gives the speed probability in that shell. The thermal exponential suppresses the large-speed tail.</p>",
  "other": {
   "B": "<p>Speed is nonnegative; one-dimensional velocity has two signs.</p>",
   "C": "<p>Equilibrium molecules continually change velocity and are not uniformly accelerated from rest.</p>",
   "D": "<p>The exponential Boltzmann factor suppresses, rather than favors without limit, high kinetic energy.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 10,
  "why": "<p>First integrate the normalized speed density over the bin. If its value changes little across that width, the area is approximately <span class=\"fl-inline\">p(v)\\Delta v</span>. Sum the individual probabilities over the molecules.</p><span class=\"fl-display\">E[N_{\\rm bin}]\\simeq Np(v)\\Delta v.</span><p>Doubling a sufficiently narrow bin width approximately doubles its expected population.</p>",
  "other": {
   "A": "<p>It diverges where density is small and has no expectation basis.</p>",
   "C": "<p>More molecules should increase, not decrease, the count.</p>",
   "D": "<p>Dividing by bin width gives incorrect units and behavior.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 10,
  "why": "<p>The commutator of one position component and its conjugate momentum is <span class=\"fl-inline\">[x,p_x]=i\\hbar</span>. Substitute this into the general spread inequality.</p><span class=\"fl-display\">\\sigma_x\\sigma_{p_x}\\ge\\frac{|\\langle[x,p_x]\\rangle|}{2}</span><span class=\"fl-display\">=\\frac{\\hbar}{2}.</span><p>Both sides have dimensions of action. The inequality gives a lower bound on the product.</p>",
  "other": {
   "A": "<p>This would put an upper bound on the product. States with large spreads in both observables are allowed, while products below <span class=\"fl-inline\">\\hbar/2</span> are excluded.</p>",
   "C": "<p>Their ratio has the wrong dimensions and is not fixed.</p>",
   "D": "<p>Position and momentum have different units, so their standard deviations cannot be added meaningfully.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 11,
  "why": "<p>Multiplying a random variable by the positive constant <span class=\"fl-inline\">m</span> multiplies its standard deviation by <span class=\"fl-inline\">m</span>. With <span class=\"fl-inline\">p=mv</span>, substitute <span class=\"fl-inline\">\\sigma_p=m\\sigma_v</span> and divide by the mass.</p><span class=\"fl-display\">m\\sigma_x\\sigma_v\\ge\\frac{\\hbar}{2}</span><span class=\"fl-display\">\\sigma_x\\sigma_v\\ge\\frac{\\hbar}{2m}.</span><p>At fixed position spread the velocity bound is smaller for a heavier particle.</p>",
  "other": {
   "A": "<p>Quantum states cannot generally have both spreads zero.</p>",
   "B": "<p>Substitution <i>σ<sub>p</sub>=mσ<sub>v</sub></i> puts mass in the denominator after division.</p>",
   "C": "<p>It has incorrect dimensions and reciprocal dependence on <i>ℏ</i>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 11,
  "why": "<p>Prepare many copies of the same quantum state. Measure position on one ensemble and momentum on another. The two histograms must satisfy <span class=\"fl-inline\">\\sigma_x\\sigma_p\\ge\\hbar/2</span> even when no particle is measured twice. Their centers can both be zero.</p>",
  "other": {
   "A": "<p>It constrains standard deviations, not means; both means may be zero.</p>",
   "B": "<p>Instrument disturbance is a related but distinct problem; the standard relation is about state preparation spreads.</p>",
   "C": "<p>The bound remains for ideal measurement models.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 11,
  "why": "<p>Take an unchirped Gaussian packet with spatial standard deviation <span class=\"fl-inline\">s</span>. Its Fourier transform gives a momentum spread <span class=\"fl-inline\">\\hbar/(2s)</span>.</p><span class=\"fl-display\">\\sigma_x\\sigma_p=s\\frac{\\hbar}{2s}=\\frac{\\hbar}{2}.</span><p>Both widths are finite. Adding a position-dependent quadratic phase preserves the spatial density while increasing the momentum spread above this minimum.</p>",
  "other": {
   "A": "<p>Two zero spreads would give product zero, violating the bound.</p>",
   "B": "<p>The normalized wavefunction proportional to <span class=\"fl-inline\">e^{-x^2/(4s^2)}</span> has spreads <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">\\hbar/(2s)</span> for any <span class=\"fl-inline\">s&gt;0</span>. This provides an explicit equality case.</p>",
   "D": "<p>The relation is a lower bound, not a universal equality.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 11,
  "why": "<p>The ground-state density per unit volume falls as <span class=\"fl-inline\">e^{-2r/a_0}</span>. Multiply by the spherical shell volume per unit radius to compare equally thick shells.</p><span class=\"fl-display\">P_r(r)\\propto r^2e^{-2r/a_0}.</span><p>For <span class=\"fl-inline\">r&gt;0</span> the logarithmic slope is <span class=\"fl-inline\">2/r-2/a_0</span>. It changes from positive to negative at <span class=\"fl-inline\">r=a_0</span>. At the origin the spatial density is largest but the shell area vanishes.</p>",
  "other": {
   "A": "<p><i>a<sub>0</sub></i> is a physical scale, not a measurement-dependent radius.</p>",
   "C": "<p>The three-dimensional density is normalized over volume.</p>",
   "D": "<p>The stationary ground state is not a switching classical orbit.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 11,
  "why": "<p>Consider a small region <span class=\"fl-inline\">V</span> of the cloud. Its share of the observations is predicted by integrating the spatial density.</p><span class=\"fl-display\">P(V)=\\int_V|\\psi(\\mathbf r)|^2\\,d^3r.</span><p>Each detection records a position. Repeating the preparation and measurement builds up the pattern represented by the cloud.</p>",
  "other": {
   "A": "<p>The cloud encodes outcome probability, not divisible electron substance.</p>",
   "B": "<p>It is not a blurred record of a definite classical path.</p>",
   "D": "<p>Common bound-state wavefunctions have tails extending indefinitely, though probabilities become very small.</p>"
  }
 },
 "FRQ-01": {
  "page": 17,
  "why": "<p><b>(a)</b> One trial is: select a machine according to the stated prior procedure, let it produce one token, and observe the color. An outcome may be the ordered pair <i>(M<sub>1</sub>,R)</i>, <i>(M<sub>1</sub>,N)</i>, <i>(M<sub>2</sub>,R)</i>, or <i>(M<sub>2</sub>,N)</i>, where <i>N</i> means not red. The event <i>R</i> contains both red outcomes.</p><p><b>(b)</b> By total probability,</p><span class=\"fl-display\">P(R)=P(R\\mid M_1)P(M_1)+P(R\\mid M_2)P(M_2)=(0.20)(0.50)+(0.80)(0.50)=0.50</span><p><b>(c)</b> Once <i>M<sub>2</sub></i> is known,</p><span class=\"fl-display\">P(R\\mid M_2)=0.80</span><p>The token's physical color is not altered by learning the machine. The probability changes because the information set used to describe uncertainty has changed.</p><p><b>(d)</b> Equivalent preparation could mean repeatedly using the same documented machine-selection process, keeping each machine's operating conditions fixed, and observing every token with the same color rule. Violations include machine drift, changing the prior mixture, selecting which tokens are recorded, correlated outputs caused by a shared fault, or changing illumination/classification criteria.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Coherent trial, outcome, and event, with distinctions clear</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Correct total-probability setup (2); result <i>0.50</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Gives <i>0.80</i> (1); explains conditioning/information rather than physical change (2)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Defines relevant preparation equivalence (2); two valid violations with explanation (1 each)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> A simpler sample space <i>R,N\\</i> is acceptable if the hidden machine is incorporated into the trial model. A frequency-tree description using, for example, <i>1000</i> imagined boxes also earns full credit if its proportions reproduce the weighted calculation. <b>Common errors:</b> Averaging <i>0.20</i> and <i>0.80</i> without checking the machine weights happens to work here only because the priors are equal; treating that shortcut as general loses the conditional structure. Claiming that information changes the token confuses physical state with description, while requiring literal repetition misses the role of relevant controlled conditions.</p><p><b>Assumption and reasoning check:</b> The result <i>0.50</i> assumes the stated equal prior selection and stable machine rates. If the prior probability of <i>M<sub>2</sub></i> were <i>w</i>, the red probability would be <i>0.20(1-w)+0.80w</i>, making the dependence on preparation explicit. Part (c) conditions on a known cause; it is not an inference about which machine was used.</p>"
 },
 "FRQ-02": {
  "page": 18,
  "why": "<p><b>(a)</b> The 13 hearts include the king of hearts, also counted among the four kings. Remove this single overlap to count the cards in the union exactly once.</p><span class=\"fl-display\">P(H\\cup K)=\\frac{13}{52}+\\frac4{52}-\\frac1{52}=\\frac{16}{52}=\\frac4{13}</span><p><b>(b)</b> Once the first card is replaced and the deck shuffled, the second draw again has 13 hearts among 52 cards. Multiply the first probability by this unchanged conditional probability.</p><span class=\"fl-display\">P(H_1\\cap H_2)=\\frac{13}{52}\\frac{13}{52}=\\frac1{16}</span><p><b>(c)</b> At least one heart includes both one-heart orders and the two-heart case. Its complement has just one description, two non-hearts. Each draw independently offers 39 non-hearts.</p><span class=\"fl-display\">P(\\text{at least one }H)=1-P(H_1^c\\cap H_2^c)=1-\\left(\\frac{39}{52}\\right)^2=1-\\left(\\frac34\\right)^2=\\frac7{16}</span><p>For a count check, <span class=\"fl-inline\">52^2-39^2=1183</span> of the <span class=\"fl-inline\">2704</span> ordered pairs include a heart.</p><p><b>(d)</b> Without replacement, condition on the first heart being drawn. The second draw has only 12 hearts among 51 cards, so</p><span class=\"fl-display\">P(H_1\\cap H_2)=\\frac{13}{52}\\frac{12}{51}=\\frac14\\frac4{17}=\\frac1{17}</span><p>The chance of a second heart has fallen from <span class=\"fl-inline\">13/52</span> to <span class=\"fl-inline\">12/51</span>. Multiplication still applies, but the two events are now dependent.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Inclusion-exclusion and <i>4/13</i></td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Independence reasoning (1); product (1); <i>1/16</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Correct complement structure (2); <i>7/16</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Conditional factors and <i>1/17</i> (2); clear dependence explanation (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Directly sum the disjoint cases of exactly one heart and two hearts in part (c). A two-level tree with heart/non-heart branches is equally valid and makes replacement versus nonreplacement especially clear. <b>Common</b> <b>errors:</b> Double-counting the king of hearts signals failure to subtract the intersection. Using <i>(13/52)<sup>2</sup></i> without replacement ignores the changed deck, while adding probabilities for \"both\" confuses an intersection along one path with a union across disjoint paths.</p><p><b>Assumption and reasoning check:</b> A standard deck and unbiased shuffle are part of the model. Replacement makes the second heart probability <i>13/52</i> regardless of the first result; without replacement, conditioning on a first heart changes it to <i>12/51</i>. The smaller value <i>1/17</i> is physically sensible because removing a heart makes another heart slightly less likely.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> First branches: source <i>S</i> with <i>0.01</i>, no source <i>S<sup>c</sup></i> with <i>0.99</i>. From <i>S</i>: alarm <i>A</i> with <i>0.95</i>, no alarm with <i>0.05</i>. From <i>S<sup>c</sup></i>: alarm with <i>0.02</i>, no alarm with <i>0.98</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-06-03.svg\" width=\"720\" height=\"491\" alt=\"One hundred intervals have a source. Of those, 95 trigger the alarm and 5 do not. Of the other 9,900 intervals, 198 trigger a false alarm and 9,702 do not.\"></button><figcaption>The branch labels are conditional probabilities after the first split. Of <span class=\"fl-inline\">95+198=293</span> expected alarms, only <span class=\"fl-inline\">95</span> accompany a source.</figcaption></figure><p><b>(b)</b> There are two routes to an alarm. Weight the true alarm rate by the fraction of intervals with a source and the false alarm rate by the remaining fraction.</p><span class=\"fl-display\">P(A)=P(A\\mid S)P(S)+P(A\\mid S^c)P(S^c)=(0.95)(0.01)+(0.02)(0.99)=0.0293</span><p><b>(c)</b> Restrict the sample to the intervals with alarms. Of every 10,000 intervals we expect 95 true alarms and 198 false alarms, so the relevant denominator is 293.</p><span class=\"fl-display\">P(S\\mid A)=\\frac{P(A\\mid S)P(S)}{P(A)}=\\frac{0.0095}{0.0293}\\approx0.324</span><p>Thus only about <i>32.4%</i> of alarms correspond to a source under these rates.</p><p><b>(d)</b> Sensitivity concerns <i>P(A| S)</i>, while the requested reliability is the reverse conditional <i>P(S| A)</i>. Source-free intervals are so common that their <i>2%</i> false-alarm fraction contributes more alarms than the rare sources do. Increasing prevalence increases the true-positive share and therefore increases <i>P(S| A)</i>, all else fixed.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>All six branch probabilities correctly described</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Two path products (2); sum <i>0.0293</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Bayes/conditional setup (2); <i>0.324</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Distinguishes reverse conditionals/base rate (3); correct prevalence direction (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> A <i>10,000</i>-interval frequency table is fully equivalent: <i>100</i> sources yield <i>95</i> alarms, while <i>9900</i> source-free intervals yield <i>198</i> alarms. The posterior is then <i>95/(95+198)</i>, which exposes the base-rate effect without symbolic Bayes notation. <b>Common errors:</b> Reporting <i>0.95</i> for part (c) reverses the conditional. Omitting false alarms removes the dominant competing path, and equating sensitivity with positive predictive value ignores prevalence. A useful diagnostic is to label every probability with its condition before inserting numbers.</p><p><b>Assumption and reasoning check:</b> The calculation assumes stable sensitivity, false-alarm rate, and prevalence, with intervals classified consistently. It also assumes the quoted rates apply to the monitored population. If operational conditions change those rates, Bayes' algebra remains correct but the numerical posterior changes; the theorem cannot repair unrepresentative inputs.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> Count all the nuclei behind a unit area facing the beam. The target thickness is already accounted for in the total number of nuclei.</p><span class=\"fl-display\">\\frac nA=\\frac{2.0\\times10^{15}}{5.0\\times10^{-4}}\\,\\mathrm m^{-2}=4.0\\times10^{18}\\,\\mathrm m^{-2}</span><p><b>(b)</b> Multiply that column density by the effective area per nucleus. The small dimensionless result checks that the target is thin for this interaction.</p><span class=\"fl-display\">P_C\\approx\\frac{n\\sigma}A=(4.0\\times10^{18})(4.0\\times10^{-24})=1.6\\times10^{-5}</span><p><b>(c)</b> Each projectile contributes one possible success. Summing its interaction probability over the incident beam gives the expected number of successes.</p><span class=\"fl-display\">E[N_C]=(3.0\\times10^9)(1.6\\times10^{-5})=4.8\\times10^4</span><p>The exact independent-trial count model is binomial. Because <i>P<sub>C</sub>≪1</i> and the beam is large, a Poisson approximation with mean <i>4.8×10<sup>4</sup></i> may also be used.</p><p><b>(d)</b> A linear expression would eventually exceed <i>1</i>, so it cannot hold indefinitely. A thick target introduces attenuation of the incident beam, overlap of effective target \"shadows,\" multiple interactions by one projectile, energy loss that changes <i>σ</i>, secondary particles, and depth-dependent composition. Exponential survival is common when interaction probability per incremental depth is approximately constant.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Value and units</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Correct formula (1); arithmetic (1); dimensionless result (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Expected count (2); binomial or justified Poisson identification (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Probability-bound/attenuation logic (2); two omitted effects (1 each)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Discuss mean free path and <i>P(survive)=e<sup>−τ</sup></i> without deriving it, where optical depth <i>τ</i> replaces the linear probability for thicker matter. A Poisson count model is acceptable when its rare-event approximation is explicitly justified. <b>Common errors:</b> Giving area units to <i>P<sub>C</sub></i> fails dimensional analysis. Dividing by <i>σ</i> predicts fewer interactions for a stronger process, and treating the expectation <i>4.8×10<sup>4</sup></i> as compulsory erases the count distribution and its fluctuation.</p><p><b>Assumption and reasoning check:</b> The calculation treats projectiles as independent, target nuclei as effectively nonoverlapping in projection, and <i>σ</i> as constant across the beam energy range. Since <i>P<sub>C</sub>=1.6×10<sup>−5</sup>≪1</i>, the thin-target linearization is self-consistent. The expected count is large even though each projectile's interaction probability is small because the beam contains billions of trials.</p>"
 },
 "FRQ-05": {
  "page": 21,
  "why": "<p><b>(a)</b> Choose the one error position or the five success positions:</p><span class=\"fl-display\">\\binom65=6</span><p><b>(b)</b> Choose which of the six bits failed. All six choices have the same probability because the bits are independent.</p><span class=\"fl-display\">P(K=5)=\\binom65(0.90)^5(0.10)=6(0.59049)(0.10)=0.354294</span><p><b>(c)</b> Include the perfect block as well as the six ways to miss one bit. These cases are disjoint.</p><span class=\"fl-display\">P(K\\ge5)=P(K=5)+P(K=6)=0.354294+(0.90)^6=0.354294+0.531441=0.885735</span><p><b>(d)</b> Any specified sequence with <i>k</i> successes and <i>n-k</i> failures has probability <i>p<sup>k</sup>(1-p)<sup>n-k</sup></i> by independence. There are <i>C(n,k)</i> ways to choose the success positions. Since these ordered sequences are mutually exclusive, their probabilities add:</p><span class=\"fl-display\">P(K=k)=\\binom nk p^k(1-p)^{n-k}</span><p>The assumptions are fixed <i>n</i>, two outcomes per trial, independent trials, and common <i>p</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td><i>C(6,5)=6</i> with counting interpretation</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Correct factors (2); value (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Includes exactly five and six (2); value (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Explains coefficient (1), probability powers (1), disjoint sum (1), assumptions (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Count the one failed position directly rather than evaluate <i>C(6,5)</i>; both give six arrangements. A complementary calculation for part (c), <i>1-P(K≤4)</i>, is valid but longer and must include every excluded count. <b>Common</b> <b>errors:</b> Omitting <i>C(6,5)</i> counts only one ordering. Adding <i>0.9<sup>5</sup>+0.9<sup>6</sup></i> omits the failure factor and path multiplicity for <i>K=5</i>, while forgetting that \"at least\" includes six mistranslates the event before any arithmetic begins.</p><p><b>Assumption and reasoning check:</b> The powers multiply because bit outcomes are independent and share the same <i>0.90</i> correctness probability. If error bursts create dependence or bit positions have different reliabilities, sequences with five correct bits no longer have a common probability, and the simple binomial coefficient cannot be factored out.</p>"
 },
 "FRQ-06": {
  "page": 22,
  "why": "<p><b>(a)</b> Write the count as a sum of indicators. Each incident particle contributes an average of one quarter of a registered count.</p><span class=\"fl-display\">E[K]=Np=(1600)(0.25)=400</span><p><b>(b)</b> Independent indicator variances add. The square root then converts the variance into a fluctuation in the number of counts.</p><span class=\"fl-display\">\\operatorname{Var}(K)=Np(1-p)=(1600)(0.25)(0.75)=300</span><span class=\"fl-display\">\\sigma_K=\\sqrt{300}\\approx17.32</span><p><b>(c)</b> Dividing the count by the fixed beam size also divides its standard deviation by that size. The result is a spread in fractions.</p><span class=\"fl-display\">\\sigma_{K/N}=\\frac{\\sigma_K}N=\\sqrt{\\frac{p(1-p)}N}=\\sqrt{\\frac{0.1875}{1600}}\\approx0.01083</span><p><b>(d)</b> Replacing <i>N</i> by <i>100N</i> makes the mean <i>100</i> times larger, the count standard deviation <i>√(100)=10</i> times larger, and the fraction standard deviation <i>10</i> times smaller. Numerically they become <i>40,000</i>, <i>173.2</i>, and <i>0.001083</i>. The mean grows linearly while uncorrelated variance adds linearly, so standard deviation grows only as the square root. Dividing by <i>N</i> makes the fractional spread shrink.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td><i>400</i></td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Variance <i>300</i> (2); standard deviation <i>17.32</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Correct relationship (2); <i>0.01083</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Three correct scaling factors (3); coherent explanation (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Report the fraction spread as <i>0.0108</i>, about <i>1.08</i> percentage points, or derive it directly from the mean of Bernoulli indicators. Scaling arguments without the second numerical set earn full credit in part (d) if all three factors are unambiguous. <b>Common errors:</b> Calling <i>17.32</i> the variance loses the square distinction; variance is <i>300</i>. Dividing variance rather than standard deviation by <i>N</i> mixes transformation rules, while claiming absolute fluctuation shrinks confuses the count with its normalized fraction.</p><p><b>Assumption and reasoning check:</b> The formula <i>Np(1-p)</i> assumes independent registrations with a fixed efficiency. The new sample size changes only <i>N</i>, not <i>p</i> or dependence. Mean scales as <i>N</i>, variance as <i>N</i>, standard deviation as <i>√(N)</i>, and standard deviation of the fraction as <i>1/√(N)</i>; keeping this chain explicit prevents memorized scaling errors.</p>"
 },
 "FRQ-07": {
  "page": 23,
  "why": "<p><b>(a)</b> Under <i>K~Binomial(400,0.5)</i>,</p><span class=\"fl-display\">\\mu=200,\\quad \\sigma=\\sqrt{400(0.5)(0.5)}=10</span><p><b>(b)</b> Express the excess of thirty heads in units of the predicted ten-head standard deviation.</p><span class=\"fl-display\">z=\\frac{230-200}{10}=3.0</span><p><b>(c)</b> A three-standard-deviation result is unusual under the independent fair-toss model. It provides evidence worth investigating, while rare fair sequences retain nonzero probability.</p><p><b>(d)</b> Non-bias violations include dependence between tosses, a changing tossing mechanism, selective stopping, misrecorded outcomes, or unrepresentative data selection. A useful follow-up is a preregistered, fixed-length series using an automated toss-and-record apparatus, blinded coding, and independent replication; varying the operator or coin can separate coin effects from procedure effects.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Mean and standard deviation</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Correct standardization and <i>z=3</i></td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Calibrated evidence statement (3)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Two distinct model violations (2); discriminating follow-up (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> A continuity-corrected <i>z</i> near <i>2.95</i> is acceptable if the half-unit boundary is shown. An exact binomial tail calculation is also valid and gives a more precise measure of surprise than the requested standardized score. <b>Common errors:</b> Declaring certainty turns probabilistic evidence into deduction. Invoking \"tails are due\" violates independence, while dismissing the result merely because it is possible ignores that models are assessed by degrees of compatibility, not only logical possibility.</p><p><b>Assumption and reasoning check:</b> The <i>z</i>-score comparison presumes independent, identically distributed fair tosses and uses standard deviation <i>10</i> from that null model-not a spread estimated from the one observed count. The follow-up must be chosen without conditioning on a desired result; otherwise selective stopping can manufacture apparently unusual endpoints.</p>"
 },
 "FRQ-08": {
  "page": 24,
  "why": "<p><b>(a)</b> The 200 trial indicators have mean <span class=\"fl-inline\">0.40</span> and variance <span class=\"fl-inline\">(0.40)(0.60)</span> each. Add the variances before taking the square root.</p><span class=\"fl-display\">\\mu=np=80,\\quad  \\sigma=\\sqrt{np(1-p)}=\\sqrt{48}\\approx6.928</span><p><b>(b)</b> <i>np=80</i> and <i>n(1-p)=120</i> are both large, so boundary and skew effects are modest. Use a Gaussian <i>X~ N(80,48)</i>, meaning mean <i>80</i> and variance <i>48</i>.</p><p><b>(c)</b> Continuity correction gives</p><span class=\"fl-display\">P(70\\le K\\le90)\\approx P(69.5&lt;X&lt;90.5)</span><p>Thus</p><span class=\"fl-display\">-1.516\\approx\\frac{69.5-80}{6.928}&lt;Z&lt;\\frac{90.5-80}{6.928}\\approx1.516</span><p><b>(d)</b> The central-limit idea says that centered and scaled sums of many independent or suitably weakly dependent contributions with appropriate finite variance often approach a Gaussian. It does not say every uncertain variable or every small-sample distribution is Gaussian. Poor cases include rare-event binomials with <i>np≪1</i>, strongly dependent variables, or heavy-tailed contributions lacking finite variance.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Mean (1); standard deviation (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Checks both expected counts (1); correct Gaussian parameters (2)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Corrected bounds (1); two standardized values (2)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Accurate positive statement (2), nonclaim (1), valid poor case (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Standardized bounds rounded between <i>1.51</i> and <i>1.52</i> are acceptable. A direct exact-binomial evaluation may be supplied as a check, but the continuity-corrected Gaussian setup is still required because it is the skill being assessed. <b>Common errors:</b> Using variance <i>48</i> as standard deviation makes the standardized interval far too narrow. Keeping bounds <i>70</i> and <i>90</i> ignores the requested continuity correction, while saying all large datasets are Gaussian confuses a theorem about suitably normalized sums with a claim about arbitrary data.</p><p><b>Assumption and reasoning check:</b> Both expected success and failure counts are comfortably large, so the distribution is away from its boundaries. The approximating Gaussian must match the binomial mean <i>80</i> and variance <i>48</i>; changing either to the observed interval midpoint or width would be fitting the approximation to the question rather than to the underlying distribution.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>(a)</b> Average the two signs with equal weights. They cancel for the first moment and give the same contribution for the second moment.</p><span class=\"fl-display\">E[S_i]=\\frac12 s+\\frac12 (-s)=0,\\quad  E[S_i^2]=s^2</span><p><b>(b)</b> Keep the product term when expanding the square. It is the ensemble average of that term that can vanish.</p><span class=\"fl-display\">D_N^2=D_{N-1}^2+2D_{N-1}S_N+S_N^2</span><p>Because the new step is independent of prior displacement,</p><span class=\"fl-display\">E[D_{N-1}S_N]=E[D_{N-1}]E[S_N]=0</span><p>Therefore</p><span class=\"fl-display\">E[D_N^2]=E[D_{N-1}^2]+s^2</span><p><b>(c)</b> Starting from zero and iterating <i>N</i> times,</p><span class=\"fl-display\">E[D_N^2]=Ns^2,\\quad  D_\\mathrm{rms}=s\\sqrt N</span><p><b>(d)</b> Total path length is</p><span class=\"fl-display\">Ns=(10^6)(0.50\\,\\mathrm{mm})=500\\,\\mathrm{m}</span><p>Rms displacement is</p><span class=\"fl-display\">s\\sqrt N=(0.50\\,\\mathrm{mm})(1000)=500\\,\\mathrm{mm}=0.50\\,\\mathrm{m}</span><p>All step lengths add positively to path length, producing <i>N</i> scaling; random signs cancel in displacement, so variances add and the spread scales as <i>√(N)</i>.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Both moments</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Expansion (1); cross-term reasoning (1); recursion (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Mean square (2); rms (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Both numerical distances (2); scaling explanation (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Derive the result from <span class=\"fl-inline\">D_N=\\sum_i S_i</span> and show all off-diagonal expectations <span class=\"fl-inline\">\\mathbb E[S_i S_j]</span> vanish for <span class=\"fl-inline\">i\\ne j</span>. This covariance derivation is algebraically equivalent to the recursion and may be more transparent for generalized step distributions. <b>Common errors:</b> Replacing <i>E[D<sub>N</sub><sup>2</sup>]</i> with <i>E[D<sub>N</sub>]<sup>2</sup></i> loses the spread hidden by zero mean. Claiming both are zero erases random wandering, and mixing millimeters with meters creates a factor-of-<i>1000</i> error in the path comparison.</p><p><b>Assumption and reasoning check:</b> Fixed step magnitude is not essential; zero mean, independence, and common second moment are the key ingredients. The recursion uses the fresh step's independence from prior displacement to remove the cross term. If steps persist in direction, that term is positive and the <i>s√(N)</i> law need not hold.</p>"
 },
 "FRQ-10": {
  "page": 27,
  "why": "<p><b>(a)</b> With displacement in micrometers,</p><span class=\"fl-display\">E[S]=[(0.55)(1)+(0.45)(-1)]\\,\\mu\\mathrm m=0.10\\,\\mu\\mathrm m</span><span class=\"fl-display\">\\operatorname{Var}(S)=E[S^2]-E[S]^2=[1-(0.10)^2]\\,\\mu\\mathrm m^2=0.99\\,\\mu\\mathrm m^2</span><p><b>(b)</b> Each step contributes the same mean drift of <span class=\"fl-inline\">0.10\\,\\mu\\mathrm m</span> to the final position. Add these signed means.</p><span class=\"fl-display\">E[D_{900}]=900(0.10)\\,\\mu\\mathrm m=90\\,\\mu\\mathrm m</span><p><b>(c)</b> The one-step variance is <span class=\"fl-inline\">1-0.10^2</span> in square micrometers. For independent increments, add the variances and take one square root at the end.</p><span class=\"fl-display\">\\sigma_D=\\sqrt{900(0.99)}\\,\\mu\\mathrm m=\\sqrt{891}\\,\\mu\\mathrm m\\approx29.85\\,\\mu\\mathrm m</span><p><b>(d)</b> The drift-to-spread ratio is</p><span class=\"fl-display\">\\frac{90}{29.85}\\approx3.02</span><p>The ensemble center is rightward, but the distribution has finite width and a left tail. A particular sequence can contain enough left steps to finish at <i>D&lt;0</i>; expectation describes an average, not every path.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Mean (1); variance with units (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td><span class=\"fl-inline\">90\\,\\mathrm{\\mu m}</span></td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Variance addition/setup (1); <span class=\"fl-inline\">29.85\\,\\mathrm{\\mu m}</span> (2)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Numerical ratio (2); tail/ensemble explanation (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Express one-step variance as <span class=\"fl-inline\">4pq\\,\\mathrm{\\mu m}^2</span>, or derive the final count through a binomial number of right steps and use <i>D=2K-N</i>. Both routes give mean <span class=\"fl-inline\">90\\,\\mathrm{\\mu m}</span> and variance <span class=\"fl-inline\">891\\,\\mathrm{\\mu m}^2</span>. <b>Common errors:</b> Using <span class=\"fl-inline\">900\\,\\mathrm{\\mu m}</span> reports total path length, not signed displacement. Computing <i>σ<sub>D</sub>=900σ<sub>S</sub></i> adds random spreads linearly instead of variances, while claiming positive mean forbids negative endpoints mistakes an ensemble center for a hard boundary.</p><p><b>Assumption and reasoning check:</b> Constant probabilities and independent one-second choices are essential to the simple formulas. The drift-to-spread ratio near three shows a negative endpoint is uncommon but allowed. A Gaussian tail estimate can quantify it, but no such approximation is needed to establish nonzero probability because sufficiently many left-step sequences exist exactly.</p>"
 },
 "FRQ-11": {
  "page": 28,
  "why": "<p><b>(a)</b> The likelihood is proportional to <span class=\"fl-inline\">p^{742}(1-p)^{258}</span>. Setting its logarithmic derivative <span class=\"fl-inline\">742/p-258/(1-p)</span> to zero gives the observed proportion.</p><span class=\"fl-display\">\\hat p=\\frac{742}{1000}=0.742</span><p><b>(b)</b> Use the variance of a binomial proportion, estimating the unknown success probability from the switch data.</p><span class=\"fl-display\">SE\\approx\\sqrt{\\frac{\\hat p(1-\\hat p)}N}=\\sqrt{\\frac{(0.742)(0.258)}{1000}}\\approx0.01384</span><p><b>(c)</b> Center the interval on the observed fraction and move two estimated standard errors in each direction. Keep the unrounded error until the endpoints are found.</p><span class=\"fl-display\">\\hat p\\pm2SE\\approx0.742\\pm0.02767</span><p>or approximately</p><span class=\"fl-display\">[0.714,0.770]</span><p><b>(d)</b> This simple interval uses a plug-in standard error and normal approximation; it can be inaccurate for small samples or probabilities near <i>0</i> or <i>1</i>. Its repeated-sampling interpretation is not that a fixed parameter has a <i>95%</i> chance of being in this already computed interval. It also assumes independent, identically distributed Bernoulli trials with stable <i>p</i>; drift, dependence, selection, or misclassification can make the interval misleading. The numerical factor <i>2</i> is an approximation, not a logical guarantee.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td><i>0.742</i></td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Formula (2); value (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Margin (1); both interval endpoints (2)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Three distinct limitations, including a process assumption (1 each); explains non-guarantee (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> A correctly computed Wilson interval may supplement or replace the simple interval if its different construction is stated. A Bayesian credible interval is also acceptable as an extension when the prior is explicit, but it must not be described as the same frequentist object. <b>Common errors:</b> Using <i>√(Np̂(1-p̂))</i> gives count spread rather than proportion standard error. Interpreting <i>2SE</i> as certainty overstates an approximate coverage procedure, while ignoring independence and stationarity can make even flawless interval arithmetic irrelevant.</p><p><b>Assumption and reasoning check:</b> The plug-in estimate treats the <i>1000</i> trials as exchangeable Bernoulli observations with one stable <i>p</i>. The interval is symmetric because of a normal approximation; better intervals become asymmetric near <i>0</i> or <i>1</i>. Here the expected successes and failures are both large, so the simple calculation is reasonable as an instructional approximation.</p>"
 },
 "FRQ-12": {
  "page": 30,
  "why": "<p><b>(a)</b> The density vanishes outside <span class=\"fl-inline\">0\\le x\\le2\\,\\mathrm m</span>. The entire unit probability must therefore come from integrating <span class=\"fl-inline\">Cx^2</span> over this interval. Use the numerical values of <span class=\"fl-inline\">x</span> in meters.</p><span class=\"fl-display\">1=\\int_0^2 Cx^2\\,dx=C\\frac{2^3}3=\\frac{8C}3</span><p>Solving for the constant and restoring the length unit gives</p><span class=\"fl-display\">C=\\frac38\\,\\mathrm m^{-3}</span><p>Since <span class=\"fl-inline\">p(x)\\,dx</span> is dimensionless, <span class=\"fl-inline\">p(x)=Cx^2</span> must have units of <span class=\"fl-inline\">\\mathrm{m^{-1}}</span>. Multiplying <span class=\"fl-inline\">\\mathrm{m^{-3}}</span> by <span class=\"fl-inline\">\\mathrm{m^2}</span> gives exactly that unit.</p><p><b>(b)</b> Integrate the normalized density only between the two requested limits, using meters for the numerical values of <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">P(0.5&lt;X&lt;1.5)=\\int_{0.5}^{1.5}\\frac38 x^2\\,dx=\\frac18(1.5^3-0.5^3)=\\frac{13}{32}=0.40625</span><p><b>(c)</b> Weight each possible position by its probability density across the whole support. The increasing density should place the mean above the midpoint of one meter.</p><span class=\"fl-display\">E[X]=\\int_0^2 x\\frac38x^2\\,dx=\\frac38\\frac{2^4}4\\,\\mathrm{m}=1.50\\,\\mathrm{m}</span><p><b>(d)</b> An exact point has zero width, so its area under a nonsingular density is zero even when the density height is positive. Resolution <i>0.02 m</i> changes the practical event to a bin, for example <i>0.99≤ X&lt;1.01 m</i>. Its probability is</p><span class=\"fl-display\">\\int_{0.99}^{1.01}\\frac38 x^2\\,dx\\approx p(1)(0.02)=0.0075</span>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Normalization and value (1); correct units (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Integral (2); <i>13/32</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Expectation integral (2); <i>1.50 m</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Zero-width explanation (2); finite-resolution interval and probability method (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Any explicit <i>0.02</i>-m bin consistent with a stated rounding convention is acceptable; for example, <i>[1.00,1.02)</i> if the instrument truncates rather than rounds. A cumulative-distribution calculation earns full credit when its endpoint subtraction is shown. <b>Common errors:</b> Setting <i>C=1/8</i> forgets the factor from integrating <i>x<sup>2</sup></i>. Treating <i>p(1)=3/8</i> as point probability confuses height with area, and omitting density units conceals that <i>C</i> must carry <i>m<sup>−3</sup></i>.</p><p><b>Assumption and reasoning check:</b> The density is zero outside <i>[0,2]</i>, so normalization uses only that support. The resolution calculation assumes all true values within the reported bin are grouped together and does not model additional instrument noise. The approximation <i>p(1)Δ x</i> is justified because the bin is narrow; the integral is the exact model calculation.</p>"
 },
 "FRQ-13": {
  "page": 31,
  "why": "<p><b>(a)</b> With <i>σ=s√(N)</i>,</p><span class=\"fl-display\">p_N(x)=\\frac1{s\\sqrt{2\\pi N}}\\exp\\left(-\\frac{x^2}{2Ns^2}\\right)</span><p><b>(b)</b> <i>N</i> increases by <i>9</i>, so width increases by <i>√(9)=3</i>. Peak height <i>p<sub>N</sub>(0)=1/[s√(2π N)]</i> decreases by a factor of <i>3</i>, becoming one-third as high.</p><p><b>(c)</b> First convert the step scale to the spread of the whole walk. Compare the specified half-width to that spread.</p><span class=\"fl-display\">\\sigma=(2\\,\\mathrm{mm})\\sqrt{400}=40\\,\\mathrm{mm}</span><p>The interval <i>|X|&lt;80 mm</i> is <i>μ±2σ</i>, so its probability is approximately <i>0.9545</i>.</p><p><b>(d)</b> The total area must remain one. If a family retains similar shape but stretches horizontally by three, it must shrink vertically by three. A density is probability per unit <i>x</i>; only an integral over a finite interval is dimensionless probability.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Correct prefactor (1) and exponent (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Width factor (1); peak factor (2)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td><i>σ=40 mm</i> (1); identifies <i>2σ</i> (1); <i>0.9545</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Area-preservation explanation (2); density-versus-probability distinction (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Reporting <i>95%</i> rather than <i>95.45%</i> is appropriate under the empirical-rule wording. The peak scaling may be established directly from <i>p<sub>N</sub>(0)</i> or by a geometric area-preservation argument. <b>Common errors:</b> Letting peak height grow with width violates normalization for a similar-shaped family. Using <i>Ns</i> for <i>σ</i> confuses total path length with random spread, and insisting that density be below one mistakes probability per unit length for probability.</p><p><b>Assumption and reasoning check:</b> The stated family is exactly Gaussian and zero-centered, so the empirical percentages and symmetric interval apply. When <i>N</i> changes, <i>s</i> is held fixed. Stretching <i>x</i> by three multiplies the integration width by three, so the density scale must fall by three for total probability to remain one.</p>"
 },
 "FRQ-14": {
  "page": 32,
  "why": "<p><b>(a)</b> Measure displacement from the initial position. With independent centered increments the mean square grows in proportion to elapsed time, with slope <span class=\"fl-inline\">2D</span> in one dimension.</p><span class=\"fl-display\">\\langle x^2\\rangle=2Dt</span><p><b>(b)</b> Take a square root to convert the mean square in square meters to a distance in meters.</p><span class=\"fl-display\">x_\\mathrm{rms}=\\sqrt{2Dt}=\\sqrt{2(2.5\\times10^{-6})(20)}\\,\\mathrm{m}=\\sqrt{1.0\\times10^{-4}}\\,\\mathrm{m}=1.0\\times10^{-2}\\,\\mathrm{m}=1.0\\,\\mathrm{cm}</span><p><b>(c)</b> Solve for time after converting five centimeters to meters. The requested distance is five times the previous rms value, so the time should be twenty-five times as long.</p><span class=\"fl-display\">t=\\frac{x_\\mathrm{rms}^2}{2D}=\\frac{(0.050)^2}{2(2.5\\times10^{-6})}\\,\\mathrm{s}=500\\,\\mathrm{s}</span><p><b>(d)</b> Diffusion is random spreading with no required bulk mean motion; advection is transport by a mean flow, such as a current carrying vapor. Since <i>t=x<sup>2</sup>/(2D)</i>, doubling characteristic distance requires four times the diffusive time.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Correct one-dimensional relation</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Substitution (1); value (1); units/conversion (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Rearrangement (1); value (1); units (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Clear diffusion/advection distinction (2); distance-squared scaling (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Discuss simultaneous advection-diffusion qualitatively or write a mean position <i>ut</i> together with variance <i>2Dt</i> for constant flow speed <i>u</i>. Either representation must keep systematic motion distinct from random spreading. <b>Common errors:</b> Using <i>x=2Dt</i> is dimensionally wrong and omits the square. Concluding rms distance grows linearly with time ignores the square root, while substituting <i>6Dt</i> imports a three-dimensional radial result into a one-dimensional question.</p><p><b>Assumption and reasoning check:</b> The coefficient is constant and the process is ordinary one-dimensional diffusion without drift. The requested <i>5.0</i>-cm distance is an rms scale, not a first-passage guarantee or the location of every tracer. Since <i>t∝ x<sub>rms</sub><sup>2</sup></i>, a modest increase in desired diffusive range requires a much larger time.</p>"
 },
 "FRQ-15": {
  "page": 33,
  "why": "<p><b>(a)</b> Approximate the area under the speed density by a narrow rectangle. The bin width cancels the inverse-speed units of the density.</p><span class=\"fl-display\">P(\\text{bin})\\approx p(v)\\Delta v=(8.0\\times10^{-4}\\,\\mathrm{s/m})(25\\,\\mathrm{m/s})=0.020</span><p><b>(b)</b> Each molecule contributes one to the bin if its speed falls inside the stated range. Add the expected contributions over the gas sample.</p><span class=\"fl-display\">E[\\Delta N]=NP(\\text{bin})=(5.0\\times10^{19})(0.020)=1.0\\times10^{18}</span><p><b>(c)</b> In three-dimensional velocity space, the number of velocity vectors in a thin shell of radius <i>v</i> grows with shell area, proportional to <i>v<sup>2</sup></i>. Thermal Boltzmann weighting suppresses high kinetic energies <i>mv<sup>2</sup>/2</i>, giving a factor <span class=\"fl-inline\">e^{-mv^2/(2kT)}</span><i>=</i><span class=\"fl-inline\">e^{-av^2}</span>.</p><p><b>(d)</b> Speed is the nonnegative magnitude <i>v=|</i><b><i>v</i></b><i>|</i>; a Cartesian component can be positive or negative and is symmetrically distributed about zero at equilibrium. A skewed nonnegative speed distribution weights its mode, arithmetic mean, and quadratic mean differently. For a Maxwell gas they satisfy</p><span class=\"fl-display\">v_\\mathrm{mp}=\\sqrt{\\frac{2kT}m}&lt;\\bar v=\\sqrt{\\frac{8kT}{\\pi m}}&lt;v_\\mathrm{rms}=\\sqrt{\\frac{3kT}m}</span>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Product with units canceled and <i>0.020</i></td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Expected-count relation (1); value (2)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Velocity-space shell factor (1); Boltzmann/energy factor (2)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Speed-component distinction (2); explains unequal summaries (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> The explicit three-speed formulas are enrichment, not required if the ordering is correctly explained. A velocity-space spherical-shell sketch can replace prose for the <i>v<sup>2</sup></i> factor when its surface-area interpretation is labeled. <b>Common errors:</b> Treating <i>p(v)</i> as point probability drops the bin width and leaves units. Attributing <i>v<sup>2</sup></i> solely to kinetic energy reverses its geometric origin, while confusing speed density with a one-component Gaussian ignores that speed is a nonnegative magnitude combining three components.</p><p><b>Assumption and reasoning check:</b> The rectangular-bin estimate assumes <i>p(v)</i> varies little across <i>25 m/s</i>. The Maxwell form assumes a classical ideal gas in thermal equilibrium. Intermolecular interactions or quantum statistics can change the distribution, but the expected-bin rule <i>Np(v)Δ v</i> remains valid for any correctly normalized speed density.</p>"
 },
 "FRQ-16": {
  "page": 34,
  "why": "<p><b>(a)</b> There are <span class=\"fl-inline\">2^{20}</span> equally likely sequences. Count those with exactly ten heads by choosing the positions of those heads.</p><span class=\"fl-display\">P(K=10)=\\binom{20}{10}2^{-20}=\\frac{184756}{1048576}\\approx0.1762</span><p><b>(b)</b> A point in a continuous sample space has zero interval width. Under an ordinary density, its probability is an integral over a zero-width interval and equals zero.</p><p><b>(c)</b> Displacement is continuous. The detector groups an interval of possible positions into one reading, so use the area under the density between the bin edges.</p><span class=\"fl-display\">P(9.5\\,\\mathrm{mm}&lt;X&lt;10.5\\,\\mathrm{mm})=\\int_{9.5\\,\\mathrm{mm}}^{10.5\\,\\mathrm{mm}}p(x)\\,dx</span><p><b>(d)</b> When a Gaussian approximates an integer count, the bar centered at <i>K=10</i> is represented by the continuous interval <i>9.5&lt;X&lt;10.5</i>. This preserves approximately the area associated with that mass. The approximation can be poor for small <i>n</i>, extreme <i>p</i>, or far tails, and it never makes the discrete and continuous models identical.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Correct exact expression (1); value or coefficient evaluation (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Zero-width/area explanation</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Correct integral and bounds</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Explains half-unit mapping (2); valid limitation (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Leave part (a) as the exact fraction, or simplify it without a decimal. For part (d), a labeled unit-width histogram bar centered at <i>10</i> is an acceptable visual derivation of the half-unit endpoints. <b>Common errors:</b> Equating density height to probability ignores interval width. Integrating from <i>10</i> to <i>10</i> correctly gives zero but answers the wrong operational bin question, while claiming continuity correction removes all error mistakes an improvement for an identity.</p><p><b>Assumption and reasoning check:</b> The exact coin calculation relies on fair independent tosses. The continuous model assumes no point masses; a mixed distribution could assign positive probability to one exact value. The Gaussian approximation is strongest near the center when <i>n</i> is adequate and weakens in small-sample or tail regimes.</p>"
 },
 "FRQ-17": {
  "page": 35,
  "why": "<p><b>(a)</b> Pair the position coordinate with its momentum component along the same axis. The preparation bound concerns their spreads.</p><span class=\"fl-display\">\\sigma_x\\sigma_p\\ge\\frac{\\hbar}2</span><p>Here <i>σ<sub>x</sub></i> and <i>σ<sub>p</sub></i> are standard deviations of position and momentum outcomes in ensembles prepared in the same quantum state.</p><p><b>(b)</b> Divide the bound by the given positive position spread. Equality gives the smallest possible momentum spread for that width.</p><span class=\"fl-display\">\\sigma_p\\ge\\frac{\\hbar}{2\\sigma_x}=\\frac{1.055\\times10^{-34}}{2(2.0\\times10^{-10})}\\,\\mathrm{kg\\,m/s}\\approx2.64\\times10^{-25}\\,\\mathrm{kg\\,m/s}</span><p><b>(c)</b> For <i>p=mv</i>,</p><span class=\"fl-display\">\\sigma_v=\\frac{\\sigma_p}{m_e}\\ge\\frac{\\hbar}{2m_e\\sigma_x}\\approx\\frac{2.64\\times10^{-25}}{9.11\\times10^{-31}}\\,\\mathrm{m/s}\\approx2.90\\times10^5\\,\\mathrm{m/s}</span><p><b>(d)</b> Standard deviation measures spread around a mean; it does not specify the mean. The state could have zero mean momentum and the calculated minimum spread. Preparation uncertainty constrains the paired outcome distributions permitted by quantum states even with ideal measurement. Ordinary instrument error concerns imperfect readout or calibration and can, in principle, be improved independently; measurement disturbance is another related but distinct issue.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Correct relation (1); ensemble standard-deviation definitions (1)</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Rearrangement (1); value (1); units (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Mass relation (1); value (1); units (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Spread-versus-mean distinction (2); preparation-versus-instrument distinction (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Use <i>σ<sub>x</sub>σ<sub>v</sub>≥ℏ/(2m<sub>e</sub>)</i> directly, provided the nonrelativistic fixed-mass assumption is stated. Keeping extra significant figures until the final line or rounding to <i>2.9×10<sup>5</sup> m/s</i> are both acceptable. <b>Common</b> <b>errors:</b> Dropping the factor <i>2</i> doubles both lower bounds. Interpreting <i>σ<sub>p</sub></i> as the momentum mistakes spread for mean or individual value, while describing the inequality only as a mechanical kick conflates preparation uncertainty with disturbance.</p><p><b>Assumption and reasoning check:</b> The requested values are lower bounds; equality requires a minimum-uncertainty state and is not automatic. The velocity conversion is nonrelativistic and remains self-consistent because the computed spread is much smaller than the speed of light. Ideal measurement precision would not remove the state-preparation constraint.</p>"
 },
 "FRQ-18": {
  "page": 36,
  "why": "<p><b>(a)</b> In a sufficiently small volume the density is nearly constant. Use the local volume element here, since a whole spherical shell would include all directions.</p><span class=\"fl-display\">dP=\\rho(r)\\,dV</span><p><b>(b)</b> A spherical shell has volume <i>dV=4π r<sup>2</sup>dr</i>, so</p><span class=\"fl-display\">dP=4\\pi r^2\\rho(r)\\,dr</span><p>and the radial probability density is</p><span class=\"fl-display\">P_r(r)=4\\pi r^2\\rho(r)=\\frac{4r^2}{a_0^3}e^{-2r/a_0}</span><p><b>(c)</b> Constants aside, differentiate <i>f(r)=r<sup>2</sup></i><span class=\"fl-inline\">e^{-2r/a_0}</span>:</p><span class=\"fl-display\">f'(r)=2re^{-2r/a_0}\\left(1-\\frac r{a_0}\\right)</span><p>Stationary points are <i>r=0</i> and <i>r=a<sub>0</sub></i>. The nonzero interior maximum is at <i>r=a<sub>0</sub></i>.</p><p><b>(d)</b> <i>ρ(r)</i> is probability per volume and is greatest at <i>r=0</i>, but a shell's available volume shrinks as <i>r<sup>2</sup></i>, making shell probability zero at the origin and maximal at <i>a<sub>0</sub></i>. The cloud is neither a classical orbit nor a literal mist of fractional electron substance. It is also not a single-shot photograph of a trajectory.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Correct differential probability</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Shell volume (1); radial density (2)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Derivative (2); identifies <span class=\"fl-inline\">a_0</span> maximum (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Reconciliation using volume factor (2); two correct nonrepresentations (1 each)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Establish the maximum with a logarithmic derivative <i>2/r-2/a<sub>0</sub>=0</i>, or compare the derivative's sign on either side of <i>a<sub>0</sub></i>. A proportional radial density is sufficient in part (b) if the omitted normalization constant is explicitly acknowledged. <b>Common errors:</b> Calling <i>ρ(r)</i> the radial distribution omits shell geometry. Dropping <i>4π r<sup>2</sup></i> makes the claimed maximum wrong, while saying the electron follows the cloud outline turns an ensemble probability visualization into a classical trajectory.</p><p><b>Assumption and reasoning check:</b> Spherical symmetry permits all angular directions to be summed into a shell. The maximum at <i>a<sub>0</sub></i> concerns probability per radial interval, not probability at one exact radius, which is still zero in a continuous model. The density describes the stationary hydrogen ground state; other atomic states have different angular and radial structures.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> A classical gas may use a molecular speed or phase-space distribution. A quantum electron may use a position density <i>|ψ(x)|<sup>2</sup></i> or a momentum density derived from the state.</p><p><b>(b)</b> Classical molecules can be modeled as having definite microstate variables even when those values are unmeasured. Probability compresses incomplete control of enormous numbers of degrees of freedom into stable distributions sufficient for pressure, temperature, diffusion, and other bulk predictions.</p><p><b>(c)</b> Quantum theory does not merely say that both spreads are practically hard to measure. The allowed state itself cannot assign arbitrarily narrow position and momentum outcome distributions simultaneously:</p><span class=\"fl-display\">\\sigma_x\\sigma_p\\ge\\frac{\\hbar}2</span><p>This is a preparation constraint that remains in the idealized theory.</p><p><b>(d)</b> Shared mathematics includes normalized nonnegative distributions, expectation values, variances, and interval probabilities. Differences include: classical statistical probability may represent ignorance of an imagined definite microstate, while a quantum state directly generates measurement-outcome probabilities; and quantum position and momentum distributions are linked by state structure/noncommutation, whereas ordinary classical joint distributions need not obey the same lower bound. The inequality fixes predictions but does not alone select Copenhagen, many-worlds, or another interpretation.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>One appropriate distribution for each system</td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Definite-microstate/coarse-graining account (2); physical example (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>State-preparation character (2); correct bound/meaning (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Shared feature (1); two differences (1 each); interpretation restraint (1)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Discuss density matrices, preparation ensembles, or classical phase-space distributions at an appropriate level. A student may note that classical probabilities can also be objective model features in stochastic dynamics, provided the contrast is not overstated into a single mandatory philosophy. <b>Common errors:</b> Saying classical probability is <i>always</i> mere subjective ignorance is too broad. Reducing the quantum relation to poor apparatus misses its state-level content, while claiming the inequality proves one metaphysical interpretation goes beyond the shared empirical formalism.</p><p><b>Assumption and reasoning check:</b> The comparison holds preparation and measurement procedures fixed so repeated-outcome distributions are meaningful. Both domains use normalized measures and moments, but only the quantum state links canonical position and momentum through the commutator/Fourier structure. The answer should separate tested probabilistic predictions from optional claims about what occurs between measurements.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> Interaction and detection are sequential:</p><span class=\"fl-display\">r=P(\\text{record})=(0.004)(0.80)=0.0032</span><p><b>(b)</b> The recorded count is binomial with <i>N=2500</i> and <i>r=0.0032</i>:</p><span class=\"fl-display\">\\mu=Nr=8.0</span><span class=\"fl-display\">\\sigma=\\sqrt{Nr(1-r)}=\\sqrt{(8.0)(0.9968)}=\\sqrt{7.9744}\\approx2.82</span><p><b>(c)</b> A zero requires every particle to go unrecorded. Multiply those independent failure probabilities, then use <span class=\"fl-inline\">\\ln(1-r)\\simeq-r</span> for the small single-particle recording probability.</p><span class=\"fl-display\">P(K=0)=(1-r)^N\\approx e^{-Nr}=e^{-8}\\approx3.35\\times10^{-4}</span><p><b>(d)</b> Investigate at least: beam-flux calibration or duplicated particles; target thickness/composition and cross-section model; detector-efficiency calibration or saturation behavior; background/false counts despite the simplifying assumption; dependence such as event showers; electronic noise; selection/stopping rules; and transcription or unit errors. \"Far larger\" is meaningful only compared with the distribution predicted by a specified model-here a mean <i>8</i> and standard deviation about <i>2.82</i>, with skew considered because the mean is modest. A raw difference without a fluctuation scale cannot distinguish an ordinary deviation from a serious anomaly.</p>",
  "review": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Part</b></th><th scope=\"col\"><b>Criteria</b></th><th scope=\"col\"><b>Points</b></th></tr><tr><th scope=\"row\">(a)</th><td>Sequential product and <i>0.0032</i></td><td>2</td></tr><tr><th scope=\"row\">(b)</th><td>Mean <i>8</i> (1); standard-deviation formula (1); <i>2.82</i> (1)</td><td>3</td></tr><tr><th scope=\"row\">(c)</th><td>Exponential setup (2); numerical value (1)</td><td>3</td></tr><tr><th scope=\"row\">(d)</th><td>Four distinct investigations, each connected to an assumption/mechanism (0.5 each = 2); fluctuation-scale explanation (2)</td><td>4</td></tr></table></div><p><b>Acceptable alternatives:</b> Use the exact <i>(0.9968)<sup>2500</sup>≈3.31×10<sup>−4</sup></i>, which is close to the requested exponential approximation. A Poisson model with mean <i>8</i> is appropriate because <i>N</i> is large, <i>r</i> is small, and <i>Nr</i> is moderate. <b>Common</b> <b>errors:</b> Adding <i>0.004+0.80</i> confuses sequential conditions with alternative paths. Using <i>√(8)</i> is a close Poisson approximation but should be labeled; treating mean <i>8</i> as guaranteed erases fluctuations, and announcing new physics before calibration and background checks reverses sound experimental logic.</p><p><b>Assumption and reasoning check:</b> The model combines interaction and recording into one Bernoulli probability <i>r</i>, assumes independent particles, constant target conditions, stable efficiency, and no false counts. A large excess must be compared with the <i>full</i> count distribution, especially its skew at modest mean, rather than only a symmetric \"number of sigmas.\" Model diagnostics precede interpretation because several ordinary failures can increase counts.</p>"
 }
});
