Feynman.add('1-06', 'lessons', [
 {
  "id": "1",
  "title": "Chance and likelihood",
  "page": 6,
  "groups": [
   {
    "body": "<p>We often must decide with incomplete information: whether to carry a raincoat, how strongly to design a building against earthquakes, or how many detector counts to expect in the next interval. Probability is a disciplined way to say what the available model and information imply without pretending to know more than they do.</p><p>Consider a repeatable observation with a specified result <i>A</i>. If we imagine many equivalently prepared trials and expect about <i>N<sub>A</sub></i> of <i>N</i> trials to produce <i>A</i>, the long-run-frequency picture assigns</p><span class=\"fl-display\">P(A)\\approx\\frac{N_A}N</span><p>The equation is not a promise about one finite run. It connects a probability model to an expected fraction across an ensemble. Real repetitions occur at different times and places, so \"equivalently prepared\" means equivalent with respect to the variables judged relevant. That judgment is part of the model.</p><p>Probability can also quantify a rational degree of belief given information. These viewpoints are not enemies in ordinary physics: a model may predict long-run frequencies, while our probability for its parameters changes as data arrive. Always state the conditioning information when it matters.</p>",
    "heading": "Why physicists make probabilistic statements",
    "major": true
   },
   {
    "body": "<p>A careful probability statement has at least three layers:</p><ul><li><b>The physical system:</b> the actual coin, detector, atmosphere, molecule, or quantum preparation.</li><li><b>The stochastic model:</b> the proposed outcomes, probabilities, dependencies, and parameter values.</li><li><b>The data:</b> the finite observations used to check or update the model.</li></ul><p>The data do not equal the model. Seeing <i>53</i> heads in <i>100</i> tosses is compatible with many values of <i>p</i>, although not equally supportive of all of them. Likewise, a model is not a physical cause: saying a count is binomial summarizes assumptions about repeated trials; it does not make a coin move.</p><p>The source emphasizes that probability changes with knowledge. Modern practice adds a complementary demand: <b>calibration</b>. Across many situations assigned probability <i>0.70</i>, roughly <i>70%</i> should occur if the assignments and grouping are well calibrated. Calibration alone is not enough-a forecast can be calibrated but uninformative-but it connects numerical belief to observable performance.</p><p>An event that cannot be repeated literally can still be analyzed by specifying a reference class or generative model. Weather tomorrow occurs once, but forecasting systems can be evaluated across many days and places judged comparable. The scientific content lies in the explicit model, the quality of the conditioning information, and the forecast's record, not in pretending tomorrow itself can be replayed.</p>",
    "heading": "Three layers that should not be confused"
   },
   {
    "body": "<p>Before looking at a fair shuffled card, <i>P(ace)=4/52=1/13</i>. If a reliable observer says the card is a spade, then</p><span class=\"fl-display\">P(\\text{ace}\\mid\\text{spade})=\\frac1{13}</span><p>If the observer says it is either the ace of spades or king of spades, then the probability becomes <i>1/2</i>. The physical card did not change; the information used in the probability assignment did.</p><p><b>Misconception - Probability is a permanent label stuck to an event.</b> A probability belongs to an event <i>within a model and information state</i>. Different information can justify a different value without contradiction.</p>",
    "heading": "Information changes probability"
   },
   {
    "body": "<p>For one coin toss, a simple sample space is <i>Ω=H,T\\</i>. For two tosses it is</p><span class=\"fl-display\">\\Omega=\\{HH,HT,TH,TT\\}</span><p>If the coin and procedure have head-tail symmetry and trials do not favor either side, we assign <i>P(H)=P(T)=1/2</i>. More generally, if <i>m</i> outcomes are genuinely equivalent under the model, each has probability <i>1/m</i>.</p><p>The important word is <b>equivalent</b>, not merely <b>listed</b>. The six faces of a well-made, well-tossed die are symmetric enough to model as equally likely. The two categories \"rain\" and \"no rain\" are not equally likely merely because there are two of them.</p>",
    "heading": "Sample spaces and symmetry",
    "major": true
   },
   {
    "body": "<p>Two fair dice have <i>36</i> equally likely ordered pairs. The event \"sum is <i>7</i>\" contains</p><span class=\"fl-display\">(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)</span><p>so</p><span class=\"fl-display\">P(\\text{sum }7)=\\frac6{36}=\\frac16</span><p>The sums <i>2,3,...,12</i> are not equally likely. Counting labels instead of elementary outcomes would incorrectly give <i>1/11</i>.</p>",
    "heading": "Worked example 1 - Symmetry and dice",
    "kind": "example"
   },
   {
    "body": "<p>The complement rule is</p><span class=\"fl-display\">P(A^c)=1-P(A)</span><p>For any two events,</p><span class=\"fl-display\">P(A\\cup B)=P(A)+P(B)-P(A\\cap B)</span><p>The subtraction prevents double-counting outcomes in both events. If <i>A</i> and <i>B</i> are <b>mutually exclusive</b>, then <i>A∩ B=∅</i>, and the rule simplifies to</p><span class=\"fl-display\">P(A\\cup B)=P(A)+P(B)</span>",
    "heading": "The complement and addition rules",
    "major": true
   },
   {
    "body": "<p>Draw one card from a standard deck. Let <i>A</i> be \"heart\" and <i>B</i> be \"face card.\" There are <i>13</i> hearts, <i>12</i> face cards, and <i>3</i> heart face cards. Therefore</p><span class=\"fl-display\">P(A\\cup B)=\\frac{13}{52}+\\frac{12}{52}-\\frac3{52}=\\frac{22}{52}=\\frac{11}{26}</span><p>Adding <i>13/52+12/52</i> without subtracting would count the jack, queen, and king of hearts twice.</p>",
    "heading": "Worked example 2 - A union with overlap",
    "kind": "example"
   },
   {
    "body": "<p>Conditional probability is defined by</p><span class=\"fl-display\">P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\quad P(B)&gt;0</span><p>Rearranging gives the multiplication rule:</p><span class=\"fl-display\">P(A\\cap B)=P(A\\mid B)P(B)</span><p>Events are independent when knowing one does not change the probability of the other:</p><span class=\"fl-display\">P(A\\mid B)=P(A)</span><p>so independence implies</p><span class=\"fl-display\">P(A\\cap B)=P(A)P(B)</span>",
    "heading": "Conditional probability and multiplication",
    "major": true
   },
   {
    "body": "<p>If mutually exclusive cases <i>B<sub>1</sub>,B<sub>2</sub>,..</i> cover all possibilities, the law of total probability is</p><span class=\"fl-display\">P(A)=\\sum_i P(A\\mid B_i)P(B_i)</span><p>It says: calculate the probability of <i>A</i> along each possible route, then add the disjoint route probabilities. Bayes' rule reverses a conditional:</p><span class=\"fl-display\">P(B_j\\mid A)=\\frac{P(A\\mid B_j)P(B_j)}{\\sum_i P(A\\mid B_i)P(B_i)}</span><p>This is not a mysterious extra law. It follows directly from writing the joint probability in two ways:</p><span class=\"fl-display\">P(A\\cap B)=P(A\\mid B)P(B)=P(B\\mid A)P(A)</span><p>Conditional reversal matters in detector problems. A device can have a high probability of alarming when a rare signal is present, <i>P(A| S)</i>, while an alarm can still have a modest probability of indicating a real signal, <i>P(S| A)</i>, if false alarms arise across an enormous number of signal-free trials.</p>",
    "heading": "Partitioning cases, Bayes' rule, and decisions",
    "major": true
   },
   {
    "body": "<p>A monitor detects <i>90%</i> of real events, falsely alarms in <i>5%</i> of event-free intervals, and real events occur in <i>2%</i> of intervals. Then</p><span class=\"fl-display\">P(A)=(0.90)(0.02)+(0.05)(0.98)=0.067</span><p>The chance of a real event given an alarm is</p><span class=\"fl-display\">P(S\\mid A)=\\frac{(0.90)(0.02)}{0.067}\\approx0.269</span><p>Sensitivity is high, yet only about <i>27%</i> of alarms are true positives because the no-event condition is much more common.</p><p>Probability informs a decision only when combined with consequences. If carrying a raincoat has a small inconvenience while getting soaked has a large cost, carrying it may be sensible even when rain is less likely than not. A simple expected-loss calculation is</p><span class=\"fl-display\">E[L(a)]=\\sum_i P(B_i)L(a,B_i)</span><p>where <i>a</i> is an action and <i>L</i> is its loss in each possible state. Probability describes uncertainty; values and costs determine the action.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-06T-11-24.webp\" alt=\"start · H · 1/2 · T · 1/2 · HH · 1/4 · HT · 1/4 · TH · 1/4 · TT\"></button><figcaption>1/4 A two-stage probability tree shows conditional branch probabilities and products along complete paths.</figcaption></figure>",
    "heading": "Worked example 3A - Base rates and an alarm",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Draw two cards from a well-shuffled standard deck without replacement. What is the probability that both are aces?</p><p><b>Solution.</b> The first draw has four favorable cards out of <span class=\"fl-inline\">52</span>. Conditional on drawing an ace, the remaining deck has three favorable cards out of <span class=\"fl-inline\">51</span>. Multiply these two probabilities along the branch where both draws succeed.</p><span class=\"fl-display\">P(A_1\\cap A_2)=P(A_1)P(A_2\\mid A_1)=\\frac4{52}\\frac3{51}=\\frac1{221}</span><p>Replacing the first card and reshuffling would instead give <span class=\"fl-inline\">(4/52)^2</span>. Without replacement the draws are dependent, yet both aces can still occur together. In contrast, mutually exclusive events with positive probabilities have <span class=\"fl-inline\">P(A\\cap B)=0</span> while <span class=\"fl-inline\">P(A)P(B)&gt;0</span>. This also rules out independence.</p>",
    "heading": "Worked example 3B - Without replacement",
    "kind": "example"
   },
   {
    "body": "<p>A particle beam fired at a thin slab cannot be aimed at individual invisible nuclei. A nuclear collision cross section <i>σ</i> acts like an effective target area. If <i>n</i> nuclei lie within transverse slab area <i>A</i>, and their effective shadows scarcely overlap, then</p><span class=\"fl-display\">P_{\\mathrm{collision}}\\approx\\frac{n\\sigma}A</span><p>The ratio <i>n/A</i> is the areal number density. This geometric picture is a probability statement, not necessarily the literal hard-edged size of a quantum object. For a thick target or appreciable collision probability, overlap and attenuation matter; an exponential survival model is then more appropriate.</p>",
    "heading": "Physical probability: collision cross section",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A beam uniformly illuminates a thin target of area <span class=\"fl-inline\">A=2.0\\times10^{-4}\\,\\mathrm{m^2}</span> containing <span class=\"fl-inline\">n=5.0\\times10^{14}</span> relevant nuclei. Given a cross section <span class=\"fl-inline\">\\sigma=3.0\\times10^{-24}\\,\\mathrm{m^2}</span>, how many of <span class=\"fl-inline\">2.0\\times10^8</span> projectiles should interact?</p><p><b>Solution.</b> In the thin-target limit we may add the effective areas because their overlap is negligible. Divide their sum <span class=\"fl-inline\">n\\sigma=1.5\\times10^{-9}\\,\\mathrm{m^2}</span> by the illuminated area to find the fraction intercepted.</p><span class=\"fl-display\">P_C\\approx\\frac{(5.0\\times10^{14})(3.0\\times10^{-24})}{2.0\\times10^{-4}}=7.5\\times10^{-6}</span><p>This small dimensionless probability supports the thin-target approximation. Multiply by the number of projectiles to get the expected count.</p><span class=\"fl-display\">E[N_C]=(2.0\\times10^8)(7.5\\times10^{-6})=1.5\\times10^3</span><p>Individual runs can give different counts. If the estimated area fraction approached unity, the assumption of negligible overlap would need to be reconsidered.</p>",
    "heading": "Worked example 4 - Thin-target collisions",
    "kind": "example"
   },
   {
    "body": "<p>A bag contains two red and eight blue balls. Does \"two colors\" imply probability <i>1/2</i> for red?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>A blind draw makes each ball equally likely. Label the balls individually and count the two labels that give red.</p><span class=\"fl-display\">P(R)=\\frac{\\text{red balls}}{\\text{all balls}}=\\frac{2}{2+8}=\\frac15.</span><p>A fair coin toss to choose a color first would give <span class=\"fl-inline\">1/2</span>. That procedure assigns equal probabilities to the colors by design.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Fluctuations",
  "page": 12,
  "groups": [
   {
    "body": "<p>In <i>30</i> fair tosses, the expected number of heads is <i>15</i>, but an actual run commonly gives <i>12</i>, <i>16</i>, or <i>18</i>. The source reports one hundred groups of thirty tosses. Some head counts appeared more often than <i>15</i> in that finite collection even though the combined fraction was near <i>1/2</i>. That unevenness is not a failure of probability; it is a fluctuation predicted by probability.</p><p>The expected value is a probability-weighted average over possible results:</p><span class=\"fl-display\">E[X]=\\sum_x xP(X=x)</span><p>for a discrete random variable. It need not be a result that any one trial can produce. The expected value of a fair die is <i>3.5</i>, although no face shows <i>3.5</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-06T-13-15.webp\" alt=\"count · frequency · most probable\"></button><figcaption>Repeated groups of coin tosses form an irregular histogram around the theoretical binomial shape.</figcaption></figure>",
    "heading": "Expected does not mean guaranteed",
    "major": true
   },
   {
    "body": "<p>In <i>n</i> tosses, each ordered head-tail sequence is a path. For a fair coin there are <i>2<sup>n</sup></i> equally likely paths. The number with exactly <i>k</i> heads is</p><span class=\"fl-display\">{}^nC_k=\\frac{n!}{k!(n-k)!}</span><p>Pascal's triangle encodes the recursion</p><span class=\"fl-display\">{}^nC_k={}^{n-1}C_{k-1}+{}^{n-1}C_k</span><p>The two terms mean that a path ending with <i>k</i> successes came from either <i>k-1</i> successes followed by success or <i>k</i> successes followed by failure.</p><p>For a fair coin,</p><span class=\"fl-display\">P(K=k)={}^nC_k2^{-n}</span><p>For independent trials with success probability <i>p</i> and failure probability <i>q=1-p</i>,</p><span class=\"fl-display\">P(K=k)={}^nC_kp^kq^{n-k}</span><p>The factor <i>C(n,k)</i> counts arrangements; <i>p<sup>k</sup>q<sup>n-k</sup></i> is the probability of each arrangement.</p>",
    "heading": "Paths, Pascal's triangle, and binomial coefficients",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A detector records each of five incident particles independently with efficiency <span class=\"fl-inline\">p=0.80</span>. Find the probabilities of exactly four and at least four detections.</p><p><b>Solution.</b> For one specified missed particle, four detections and one miss have joint probability <span class=\"fl-inline\">(0.80)^4(0.20)</span>. Each of the five particles could be the missed one. These alternatives are mutually exclusive, so add their probabilities.</p><span class=\"fl-display\">P(K=4)={}^5C_4(0.80)^4(0.20)=5(0.4096)(0.20)=0.4096</span><p>For at least four detections there is one more allowed outcome, the event that all five are detected.</p><span class=\"fl-display\">P(K\\ge4)=0.4096+(0.80)^5=0.73728</span><p>The difference between the answers is <span class=\"fl-inline\">(0.80)^5=0.32768</span>. Adding the all-detected case twice would push the probability above one.</p>",
    "heading": "Worked example 5 - An exact binomial probability",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> What is the probability of exactly two heads in three independent fair tosses?</p><p><b>Solution.</b> The successful ordered sequences are HHT, HTH and THH. Each has probability <span class=\"fl-inline\">(1/2)^3</span>. The alternatives are disjoint, so</p><span class=\"fl-display\">P(K=2)=3\\left(\\frac12\\right)^3=\\frac38</span><p>There are <b>four</b> possible counts, <span class=\"fl-inline\">0,1,2,3</span>. They have <span class=\"fl-inline\">1,3,3,1</span> ordered sequences respectively, adding to <span class=\"fl-inline\">8</span>. The equal probabilities belong to the sequences. Assigning probability <span class=\"fl-inline\">1/4</span> to every count would discard their different multiplicities.</p>",
    "heading": "Worked example 6 - Why order counting matters",
    "kind": "example"
   },
   {
    "body": "<p>Write the total count as a sum of indicator variables,</p><span class=\"fl-display\">K=X_1+X_2+\\cdots+X_n</span><p>where <i>X<sub>i</sub>=1</i> for success and <i>0</i> otherwise. Then <i>E[X<sub>i</sub>]=p</i> and <i>Var(X<sub>i</sub>)=p(1-p)=pq</i>. For independent trials, means and variances add:</p><span class=\"fl-display\">E[K]=np</span><span class=\"fl-display\">\\operatorname{Var}(K)=npq</span><span class=\"fl-display\">\\sigma_K=\\sqrt{npq}</span><p>For a fair coin, <i>σ<sub>K</sub>=√(n)/2</i>. The count's typical absolute deviation therefore grows with <i>√(n)</i>, while the fraction <i>p̂=K/n</i> has</p><span class=\"fl-display\">\\sigma_{\\hat p}=\\sqrt{\\frac{pq}n}</span><p>For <i>p=1/2</i>, this becomes <i>1/(2√(n))</i>. Relative fluctuations shrink because the signal grows like <i>n</i> while its random spread grows like <i>√(n)</i>.</p>",
    "heading": "Mean and variance of a binomial count",
    "major": true
   },
   {
    "body": "<p>The result deserves more than memorization. For two variables,</p><span class=\"fl-display\">\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y)</span><p>where</p><span class=\"fl-display\">\\operatorname{Cov}(X,Y)=E[(X-E[X])(Y-E[Y])]</span><p>Independence makes the covariance zero. Therefore <i>n</i> independent Bernoulli indicators contribute <i>n</i> copies of <i>pq</i> to the variance. If trials are positively correlated, the covariance terms are positive and the observed count fluctuates more than a binomial model predicts. This phenomenon, often called <b>overdispersion</b>, is a diagnostic warning that independence or constant <i>p</i> may be wrong.</p><p>For example, repeated measurements made during the same burst of electrical noise may succeed or fail together. Keeping the same marginal success probability does not preserve the binomial variance when outcomes are correlated. Thus <i>npq</i> is not a universal formula for any count; it follows from a particular dependency structure.</p>",
    "heading": "Why independent variances add"
   },
   {
    "body": "<p>The binomial mean is <i>np</i>. Its most probable integer, or mode, is usually <i>⌊(n+1)p⌋</i>; when <i>(n+1)p</i> is an integer, two adjacent modes occur. The mean need not be an integer and need not be the most probable attainable count.</p><p>Even when the theoretical distribution has a unique mode, a finite histogram of repeated games can have its largest observed bar elsewhere. Two levels of randomness are involved: the count fluctuates within each game, and the number of games landing in each histogram bin fluctuates across collections. This explains why a finite empirical histogram should be compared with a theoretical curve using an expected range, not by demanding exact bar heights.</p>",
    "heading": "Mean, mode, and a single observed maximum"
   },
   {
    "body": "<p>For <i>n=400</i> fair tosses,</p><span class=\"fl-display\">E[K]=200,\\qquad \\sigma_K=\\sqrt{400(0.5)(0.5)}=10</span><p>The proportion has standard deviation</p><span class=\"fl-display\">\\sigma_{\\hat p}=\\frac{10}{400}=0.025</span><p>For <i>n=40,000</i>, the count standard deviation grows to <i>100</i>, but the proportion standard deviation falls to <i>0.0025</i>. More data can produce a larger raw numerical fluctuation and a smaller fractional fluctuation at the same time.</p>",
    "heading": "Worked example 7 - Count fluctuation versus fraction fluctuation",
    "kind": "example"
   },
   {
    "body": "<p>Suppose <i>100</i> sensors each report success with marginal probability <i>1/2</i>. If they are independent, the count variance is</p><span class=\"fl-display\">100\\left(\\frac12\\right)\\left(\\frac12\\right)=25</span><p>At the opposite extreme, suppose a common controller makes all sensors report the same result: all <i>100</i> succeed with probability <i>1/2</i>, and all fail otherwise. The count is then <i>0</i> or <i>100</i>, with mean <i>50</i> but variance</p><span class=\"fl-display\">E[(K-50)^2]=(0.5)(2500)+(0.5)(2500)=2500</span><p>The mean is unchanged, while dependence increases variance by a factor of <i>100</i>.</p><p><b>Misconception - If the probability is</b> <i>1/2</i><b>, a finite sequence must contain equal counts.</b> Equal probability means a symmetric distribution of possible counts, not compulsory alternation or exact balance.</p>",
    "heading": "Worked example 7A - Correlation can defeat the binomial spread",
    "kind": "example"
   },
   {
    "body": "<p>When <i>n</i> is large and neither <i>np</i> nor <i>nq</i> is small, the binomial mass function is well approximated near its center by a Gaussian with</p><span class=\"fl-display\">\\mu=np,\\quad \\sigma=\\sqrt{npq}</span><p>Because the binomial is discrete and the Gaussian is continuous, a <b>continuity correction</b> improves interval estimates: approximate <i>P(a≤ K≤ b)</i> by the Gaussian area from <i>a-0.5</i> to <i>b+0.5</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-06T-17-13.webp\" alt=\"outcome · probability · discrete distribution approaches a smooth bell shape\"></button><figcaption>A discrete binomial bar graph is overlaid by a Gaussian with the same mean and variance.</figcaption></figure><p>The central-limit idea is not \"all distributions are Gaussian.\" It says that sums of many sufficiently well-behaved, weakly dependent or independent contributions often approach a Gaussian after centering and scaling. Heavy tails, strong dependence, or small samples can spoil the approximation.</p>",
    "heading": "The Gaussian approximation to a binomial",
    "major": true
   },
   {
    "body": "<p>The <b>law of large numbers</b> says that under suitable conditions the sample fraction or average approaches its expected value as the number of trials grows. It concerns convergence of the center:</p><span class=\"fl-display\">\\frac Kn\\longrightarrow p</span><p>The <b>central limit theorem</b> describes the scaled residual fluctuation around that center:</p><span class=\"fl-display\">\\frac{K-np}{\\sqrt{npq}}</span><p>approaches a standard normal distribution for Bernoulli trials as <i>n</i> grows. The first explains stability of proportions; the second explains the persistent bell-shaped pattern after the shrinking proportional error is magnified by <i>√(n)</i>.</p><p>Neither theorem says a finite sequence is forced close to its mean. Convergence statements quantify probabilities as <i>n</i> changes. Nor do they license optional stopping followed by reporting only a favorable endpoint; the sampling rule is part of the probability model.</p>",
    "heading": "The law of large numbers and the central limit theorem answer different questions"
   },
   {
    "body": "<p>When <i>n</i> is large, <i>p</i> is small, and <i>λ=np</i> remains moderate, a binomial count is often approximated by the Poisson mass function</p><span class=\"fl-display\">P(K=k)\\approx e^{-\\lambda}\\frac{\\lambda^k}{k!}</span><p>This regime is different from a well-centered Gaussian approximation. It is useful for rare detector counts, decays, and defects when trials are independent and rates stable. A Poisson variable has mean and variance <i>λ</i>, so its relative standard deviation is <i>1/√(λ)</i>. The same square-root scaling reappears in a new limiting model.</p>",
    "heading": "Rare events and the Poisson limit"
   },
   {
    "body": "<p><b>Problem.</b> In an experiment with <span class=\"fl-inline\">10\\,000</span> independent trials and detection probability <span class=\"fl-inline\">2.0\\times10^{-4}</span> per trial, how surprising is a run with no detections?</p><p><b>Solution.</b> The exact probability multiplies the chance of a miss in every trial.</p><span class=\"fl-display\">P(K=0)=(1-0.0002)^{10000}\\simeq0.135308.</span><p>For a Poisson approximation, hold the mean <span class=\"fl-inline\">\\lambda=np=2.0</span> fixed and use <span class=\"fl-inline\">P(K=0)=e^{-\\lambda}</span> in that model.</p><span class=\"fl-display\">P(K=0)\\approx e^{-2}\\approx0.1353</span><p>The estimates agree to four decimal places. Even with two expected detections, about one run in seven or eight is empty.</p>",
    "heading": "Worked example 8A - No detections in a rare-event experiment",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">K\\sim\\mathrm{Binomial}(100,0.5)</span>, approximate <span class=\"fl-inline\">P(45\\le K\\le55)</span> using a Gaussian with a continuity correction.</p><p><b>Solution.</b> The mean is <span class=\"fl-inline\">np=50</span> and the standard deviation is <span class=\"fl-inline\">\\sqrt{np(1-p)}=5</span>. Each integer count represents a unit-wide interval around its center. Including the entire end bins extends the lower limit down by <span class=\"fl-inline\">0.5</span> and the upper limit up by <span class=\"fl-inline\">0.5</span>.</p><span class=\"fl-display\">P(45\\le K\\le55)\\approx P(44.5&lt;X&lt;55.5)</span><p>For <span class=\"fl-inline\">Z=(X-50)/5</span> these limits become <span class=\"fl-inline\">-1.1</span> and <span class=\"fl-inline\">1.1</span>. The normal distribution gives</p><span class=\"fl-display\">P(-1.1&lt;Z&lt;1.1)\\approx0.729</span><p>As a check, summing the exact probabilities <span class=\"fl-inline\">\\binom{100}{k}2^{-100}</span> for the eleven integers from <span class=\"fl-inline\">45</span> through <span class=\"fl-inline\">55</span> gives about <span class=\"fl-inline\">0.72875</span>, compared with <span class=\"fl-inline\">0.72867</span> before rounding the Gaussian result.</p>",
    "heading": "Worked example 8 - Gaussian approximation with continuity correction",
    "kind": "example"
   },
   {
    "body": "<p>Why can the most frequent count in a sample of one hundred games differ from the theoretical mode?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>For a bin of theoretical probability <span class=\"fl-inline\">p</span>, the number <span class=\"fl-inline\">C</span> of hits in <span class=\"fl-inline\">100</span> independent games fluctuates. Add the means and variances of the <span class=\"fl-inline\">100</span> yes-or-no indicators.</p><span class=\"fl-display\">\\langle C\\rangle=100p,\\qquad \\sigma_C=\\sqrt{100p(1-p)}.</span><p>For example, a bin with <span class=\"fl-inline\">p=0.20</span> averages <span class=\"fl-inline\">20</span> hits with standard deviation <span class=\"fl-inline\">4</span>. A neighboring bin with <span class=\"fl-inline\">p=0.19</span> averages <span class=\"fl-inline\">19</span>. A one-count lead in the means is small compared with these fluctuations, so the observed order can reverse.</p>"
   },
   {
    "body": "<p>The source records <i>100</i> games of <i>30</i> tosses. The exact fair-coin probability of <i>15</i> heads in one game is</p><span class=\"fl-display\">P(K=15)={}^{30}C_{15}2^{-30}\\approx0.14446</span><p>Thus the expected number of 15-head games among <i>100</i> games is about <i>14.45</i>, not exactly <i>15</i>, and certainly not a requirement that fourteen or fifteen must appear. The observed value was <i>13</i>, an ordinary difference from expectation.</p><p>The expected number of 16-head games is</p><span class=\"fl-display\">100\\cdot{}^{30}C_{16}2^{-30}\\approx13.54</span><p>An observed bar height of <i>15</i> is likewise unsurprising. Comparing one bar at a time without accounting for the fact that many bars were available to fluctuate invites overinterpretation. When many possible patterns are inspected after data collection, some will look notable by chance.</p><p>Across all <i>3000</i> tosses, the experiment produced <i>1493</i> heads, a fraction</p><span class=\"fl-display\">\\hat p=\\frac{1493}{3000}\\approx0.4977</span><p>Under fairness, the total head count has mean <i>1500</i> and standard deviation</p><span class=\"fl-display\">\\sqrt{3000(0.5)(0.5)}\\approx27.39</span><p>The observed deviation <i>-7</i> is only about <i>-0.26</i> standard deviations. The aggregate result is therefore very close to the fair expectation. This does not prove fairness; it shows that these data supply no tension requiring a bias explanation.</p>",
    "heading": "Reading the lecture's coin experiment quantitatively",
    "major": true
   },
   {
    "body": "<p>A computer can generate many pseudo-random Bernoulli sequences and display their histograms. Simulation is valuable for building intuition, checking an analytic calculation, and exploring complicated models. It does not replace stating assumptions or deriving a result when a derivation is available.</p><p>Good simulation practice includes recording the algorithm and seed, generating enough independent replicates, reporting Monte Carlo uncertainty, and checking code against cases with known answers. If <i>M</i> simulated runs estimate an event probability <i>p</i>, the simulation proportion itself has approximate standard error</p><span class=\"fl-display\">\\sqrt{\\frac{p(1-p)}M}</span><p>A displayed simulated value such as <i>0.143</i> is not exact simply because a computer printed three decimals.</p>",
    "heading": "Simulation as a reasoning tool"
   },
   {
    "body": "<p>Suppose <i>M=10,000</i> simulated 30-toss games estimate <i>P(K=15)≈0.144</i>. The simulation standard error is roughly</p><span class=\"fl-display\">\\sqrt{\\frac{(0.144)(0.856)}{10{,}000}}\\approx0.00351</span><p>A simulation estimate differing from the exact <i>0.14446</i> by a few thousandths is normal Monte Carlo fluctuation. Reducing that error by a factor of ten requires about one hundred times as many simulations because of the <i>1/√(M)</i> scaling.</p>",
    "heading": "Worked example 8B - Monte Carlo precision",
    "kind": "example"
   },
   {
    "body": "<p>Before calculating, ask:</p><ul><li>What is one trial, and what is the sample space?</li><li>Which event or random variable is requested?</li><li>What information is being conditioned on?</li><li>Why are any outcomes considered equally likely?</li><li>Are trials independent and identically distributed? If not, what replaces those assumptions?</li><li>Is the variable discrete or continuous?</li><li>Is the requested quantity a probability, density, expected value, variance, or estimate?</li><li>Does the answer lie in the correct range and have the correct units?</li><li>Is an approximation being used, and are its conditions plausible?</li><li>What observation would challenge the model rather than merely fluctuate within it?</li></ul><p>This checklist prevents most errors in the practice bank: adding overlapping events, multiplying dependent probabilities as if independent, treating a density as a point probability, and interpreting an expected value as a guaranteed outcome.</p>",
    "heading": "A reusable probability-model checklist"
   },
   {
    "body": "<p>A probability calculation is only as good as the trial model. If a fair-coin calculation disagrees sharply with data, possible causes include a physically biased coin, a biased toss, dependent trials, transcription errors, or selective reporting. \"Chance\" is one candidate within the model, not a universal explanation that makes every pattern equally informative.</p><p>Selection can create striking but misleading results. Imagine one thousand people each toss a fair coin ten times, and only the person with the longest head streak reports. A long streak is almost guaranteed to appear somewhere, even though it would be unusual for one specified person selected in advance. The relevant event is \"at least one of a thousand sequences contains such a streak,\" not \"this preselected sequence does.\"</p><p>Stopping rules also matter. A player who continues until first reaching ten heads more than tails will report a favorable endpoint whenever that boundary is reached. An analysis that assumes the number of tosses was fixed in advance uses the wrong sample space. The observed sequence has the same physical coin outcomes, but its evidential interpretation changes because the data-selection mechanism changes.</p>",
    "heading": "Model checking, selection effects, and stopping rules"
   },
   {
    "body": "<p>Suppose an event has probability <i>0.001</i> in one independent test. The probability of seeing at least one such event in <i>1000</i> tests is</p><span class=\"fl-display\">1-(1-0.001)^{1000}\\approx1-e^{-1}\\approx0.632</span><p>A \"one-in-a-thousand\" event is therefore more likely than not somewhere among one thousand opportunities. A surprising result must be judged relative to the number of chances available to find it.</p><p>Model criticism should be constructive. State what assumption is under question, identify a statistic sensitive to its failure, and collect new data under a procedure chosen before seeing outcomes. Residual patterns, runs of similar outcomes, changing rates over time, or variance much larger than <i>npq</i> can reveal dependence or drift. Replication with a new instrument or operator can separate a physical signal from a local procedural artifact.</p><p>Finally, absence of a surprising fluctuation is not proof that every assumption is correct. Different flawed models can make similar central predictions. Probability supports graded evidence: a model can be adequate for one purpose and incomplete for another. A fair-coin approximation may predict head counts well while ignoring the detailed mechanics of each toss; adequacy is always relative to the question being asked.</p>",
    "heading": "Worked example 8C - The look-elsewhere effect",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "The random walk",
  "page": 21,
  "groups": [
   {
    "body": "<p>Let a walker begin at <i>D<sub>0</sub>=0</i>. At each step it moves <i>+s</i> or <i>-s</i> with equal probability, independently of earlier steps. A single path may wander far to one side, return, or cross the origin many times. Symmetry gives</p><span class=\"fl-display\">E[D_N]=0</span><p>but zero mean position does not mean the walker remains near zero.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-06T-22-14.webp\" alt=\"step number · position\"></button><figcaption>Three equally probable one-dimensional walks share zero ensemble mean but show growing path-to-path spread.</figcaption></figure><p>The square avoids cancellation between left and right. If the next step <i>S<sub>N</sub></i> is independent of the previous position, has mean zero, and satisfies <i>E[S<sub>N</sub><sup>2</sup>]=s<sup>2</sup></i>, then</p><span class=\"fl-display\">D_N=D_{N-1}+S_N</span><p>Squaring and averaging,</p><span class=\"fl-display\">E[D_N^2]=E[D_{N-1}^2]+2E[D_{N-1}S_N]+E[S_N^2]</span><p>Independence and <i>E[S<sub>N</sub>]=0</i> make the cross term vanish, so</p><span class=\"fl-display\">E[D_N^2]=E[D_{N-1}^2]+s^2=Ns^2</span><p>Therefore the root-mean-square displacement is</p><span class=\"fl-display\">D_{\\mathrm{rms}}=\\sqrt{E[D_N^2]}=s\\sqrt N</span><p>The total path length is <i>Ns</i>, but the typical net displacement is only <i>s√(N)</i>.</p>",
    "heading": "From coin tosses to motion",
    "major": true
   },
   {
    "body": "<p>Write the displacement as a sum:</p><span class=\"fl-display\">D_N=\\sum_{i=1}^N S_i</span><p>Then</p><span class=\"fl-display\">E[D_N^2]=\\sum_i E[S_i^2]+2\\sum_{i&lt;j}E[S_iS_j]</span><p>For independent zero-mean steps, each cross expectation is zero, leaving <i>Ns<sup>2</sup></i>. This form shows exactly what changes for correlated motion. If successive steps tend to persist in the same direction, positive cross terms make the walk spread faster than <i>√(N)</i> over the correlated timescale. If it tends to reverse, negative cross terms suppress spreading. The square-root law therefore diagnoses uncorrelated accumulation; it is not guaranteed by the mere word \"random.\"</p><p>In two or three dimensions, vector components can be treated separately when the walk is isotropic. If each Cartesian component has variance <i>2Dt</i>, then</p><span class=\"fl-display\">\\langle r^2\\rangle=\\langle x^2+y^2+z^2\\rangle=6Dt</span><p>in three dimensions. Mean vector displacement can be zero while mean radial distance is positive. One must state whether \"distance\" means signed displacement, magnitude, mean absolute displacement, or rms displacement.</p>",
    "heading": "A second derivation exposes the role of correlations"
   },
   {
    "body": "<p><b>Problem.</b> A walker takes <span class=\"fl-inline\">10^6</span> independent steps of length <span class=\"fl-inline\">s=2.0\\,\\mu\\mathrm m</span> along one line. Left and right are equally likely. Compare the root-mean-square displacement with the distance traveled.</p><p><b>Solution.</b> Write the displacement as a sum of signed steps. Each step has zero mean and square <span class=\"fl-inline\">s^2</span>. In the mean square of the sum, the cross terms vanish because different steps are independent and have zero mean. This leaves <span class=\"fl-inline\">Ns^2</span>, so taking the square root gives</p><span class=\"fl-display\">D_{\\mathrm{rms}}=(2.0\\ \\mu\\mathrm m)\\sqrt{10^6}=2.0\\ \\mathrm{mm}</span><p>The path length counts every step positively, giving <span class=\"fl-inline\">Ns=2.0\\,\\mathrm m</span>. The rms displacement is smaller by a factor of <span class=\"fl-inline\">\\sqrt{N}=1000</span>. The mean signed displacement is zero, even though most individual walks end away from their starting point.</p>",
    "heading": "Worked example 9 - Molecular-scale wandering",
    "kind": "example"
   },
   {
    "body": "<p>Map heads to <i>+1</i> and tails to <i>-1</i>. If <span class=\"fl-inline\">N_H+N_T=N</span>, then</p><span class=\"fl-display\">D=N_H-N_T=2N_H-N</span><p>Thus</p><span class=\"fl-display\">N_H-\\frac N2=\\frac D2</span><p>Since <i>D<sub>rms</sub>=√(N)</i>, the rms fluctuation of a fair-coin head count is <i>√(N)/2</i>, exactly the binomial standard deviation.</p><p>For a biased step, let <i>+s</i> occur with probability <i>p</i> and <i>-s</i> with <i>q=1-p</i>. One step has mean <i>s(p-q)=s(2p-1)</i> and variance <i>4s<sup>2</sup>pq</i>. After <i>N</i> independent steps,</p><span class=\"fl-display\">E[D_N]=Ns(2p-1)</span><span class=\"fl-display\">\\operatorname{Var}(D_N)=4Ns^2pq</span><p>This separates <b>drift</b>, which grows as <i>N</i>, from random spread, which grows as <i>√(N)</i>.</p>",
    "heading": "Exact connection to head counts",
    "major": true
   },
   {
    "body": "<p>Let <i>p=0.55</i>, <i>q=0.45</i>, <i>s=1</i>, and <i>N=100</i>. Then</p><span class=\"fl-display\">E[D]=100(0.10)=10</span><p>and</p><span class=\"fl-display\">\\sigma_D=2\\sqrt{100(0.55)(0.45)}\\approx9.95</span><p>The drift is only about one standard deviation, so many individual walks still end at <i>D&lt;0</i>. A positive expected displacement does not dictate every path.</p>",
    "heading": "Worked example 10 - Drift hidden by noise",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a measured length is built from <i>N</i> independent increments, each with zero-mean error <i>ε<sub>i</sub></i> and standard deviation <i>s</i>. The total error</p><span class=\"fl-display\">\\varepsilon=\\sum_i\\varepsilon_i</span><p>has standard deviation <i>s√(N)</i>, not <i>Ns</i>. Random errors combine quadratically because their signs vary. A systematic calibration offset is different: if every increment is biased high by <i>b</i>, the mean total error is <i>Nb</i>, which grows linearly.</p><p>This distinction underlies the common experimental practice of separating <b>random uncertainty</b> from <b>systematic</b> <b>uncertainty</b>. Repetition can reduce the standard error of an average of independent observations as <i>1/√(N)</i>, but it does not remove a shared calibration bias. Averaging one faulty ruler reading a thousand times does not reveal the ruler's offset.</p>",
    "heading": "Random walks as a model of accumulated measurement error",
    "major": true
   },
   {
    "body": "<p>An instrument makes <i>100</i> independent readings with random standard deviation <i>0.20 mm</i> and a common unknown calibration offset of <i>+0.30 mm</i>. The average's random standard error is</p><span class=\"fl-display\">\\frac{0.20}{\\sqrt{100}}=0.020\\ \\mathrm{mm}</span><p>The <i>+0.30 mm</i> systematic offset remains. Reporting only <i>0.020 mm</i> would give a precise but inaccurate result.</p>",
    "heading": "Worked example 10A - Random and systematic components",
    "kind": "example"
   },
   {
    "body": "<p>If <i>K</i> heads appear in <i>N</i> independent tosses, a natural estimate is</p><span class=\"fl-display\">\\hat p=\\frac KN</span><p>If <i>p</i> were known, the sampling standard deviation of <i>p̂</i> would be</p><span class=\"fl-display\">\\sqrt{\\frac{p(1-p)}N}</span><p>In practice <i>p</i> is unknown and is often replaced by <i>p̂</i> for an approximate standard error. The source's <i>1/(2√(N))</i> applies specifically near <i>p=1/2</i>. A one-standard-deviation band is not a proof boundary; even a fair coin sometimes produces a large fluctuation. Formal hypothesis tests quantify how surprising the data would be under a stated model, not whether the model has been logically proved.</p>",
    "heading": "Is a coin loaded?",
    "major": true
   },
   {
    "body": "<p>Suppose <i>560</i> heads occur in <i>1000</i> tosses. Under a fair-coin model,</p><span class=\"fl-display\">\\mu=500,\\quad\\sigma_K=\\sqrt{1000(0.5)(0.5)}\\approx15.81</span><p>The standardized deviation is</p><span class=\"fl-display\">z=\\frac{560-500}{15.81}\\approx3.79</span><p>Such a result is unusual under the independent fair-coin model, so it is evidence to inspect bias, procedure, or independence. It is not deductive proof that the physical coin is loaded; a rare fair sequence remains possible.</p><p><b>Misconception - A large sample removes randomness.</b> Absolute fluctuations generally grow. What shrinks is uncertainty in a proportion or average relative to its scale.</p>",
    "heading": "Worked example 11 - Assessing a head count",
    "kind": "example"
   },
   {
    "body": "<p>After ten heads in a row from independent fair tosses, is tails “due” on the next toss? Compare the probability of the entire sequence ending in tails with the conditional probability of tails given the streak.</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>Before any toss, the probability of the specified eleven-toss sequence is <span class=\"fl-inline\">2^{-11}</span>. The ten-head prefix has probability <span class=\"fl-inline\">2^{-10}</span>. Once that prefix has occurred, divide the joint probability by the probability of the prefix.</p><span class=\"fl-display\">P(T_{11}\\mid H_1\\cdots H_{10})=\\frac{2^{-11}}{2^{-10}}=\\frac12.</span><p>The streak is rare, but independence gives the next toss no memory of it.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "A probability distribution",
  "page": 27,
  "groups": [
   {
    "body": "<p>A discrete variable can assign positive mass to one value: <i>P(K=4)</i> is meaningful. A continuous variable is different. If a step length can take any real value, exact equality to one specified number generally has probability zero. We ask for an interval instead.</p><p>The source reaches this issue by letting random-walk step lengths vary. Let each signed step <i>S<sub>i</sub></i> have a symmetric continuous distribution with</p><span class=\"fl-display\">E[S_i]=0,\\quad E[S_i^2]=s_{\\mathrm{rms}}^2</span><p>Independence still makes the cross terms vanish, so</p><span class=\"fl-display\">E[D_N^2]=Ns_{\\mathrm{rms}}^2</span><p>The rms displacement law therefore depends on the second moment, not on every step having identical length. Yet the endpoint is now continuous: exact cancellation to <i>D=0</i> has probability zero under an ordinary continuous model. The walker can still land <i>near</i> zero with substantial probability. This is the precise reason to replace point masses by a probability density.</p><p>Calling <i>s<sub>rms</sub></i> an \"average step size\" can be misleading. For signed symmetric steps, <i>E[S]=0</i>; the useful scale is <i>√(E[S<sup>2</sup>])</i>. If one instead means the positive physical length <i>|S|</i>, its arithmetic mean and rms need not match.</p><p>For a probability density <i>p(x)</i>,</p><span class=\"fl-display\">P(x&lt;X&lt;x+\\Delta x)\\approx p(x)\\Delta x</span><p>when <i>Δ x</i> is small, and exactly</p><span class=\"fl-display\">P(a&lt;X&lt;b)=\\int_a^b p(x)\\,dx</span><p>Normalization requires</p><span class=\"fl-display\">\\int_{-\\infty}^\\infty p(x)\\,dx=1</span><p>A density can exceed <i>1</i>; probability is area. If <i>x</i> is measured in meters, <i>p(x)</i> has units <i>m<sup>−1</sup></i>, so <i>p(x)dx</i> is dimensionless.</p>",
    "heading": "From discrete masses to continuous densities",
    "major": true
   },
   {
    "body": "<p>The cumulative distribution function is</p><span class=\"fl-display\">F(x)=P(X\\le x)=\\int_{-\\infty}^x p(u)\\,du</span><p>It rises from <i>0</i> to <i>1</i> and never decreases. Where it is differentiable, <i>p(x)=F'(x)</i>. Interval probability can be written</p><span class=\"fl-display\">P(a&lt;X\\le b)=F(b)-F(a)</span><p>For a continuous variable,</p><span class=\"fl-display\">E[X]=\\int_{-\\infty}^\\infty xp(x)\\,dx</span><span class=\"fl-display\">\\operatorname{Var}(X)=\\int_{-\\infty}^\\infty (x-\\mu)^2p(x)\\,dx,\\quad\\mu=E[X]</span><p>Normalization alone does not ensure these moments exist. Some heavy-tailed densities have infinite variance or even undefined mean. That is one reason square-root fluctuation and Gaussian arguments require conditions.</p>",
    "heading": "Cumulative distributions, means, and variances"
   },
   {
    "body": "<p>Probability for a physical interval is invariant, but density height changes when variables are transformed. If <i>Y=g(X)</i> is one-to-one, then</p><span class=\"fl-display\">p_Y(y)=p_X(x)\\left|\\frac{dx}{dy}\\right|</span><p>The derivative compensates for stretching or compressing the coordinate. A density stated per meter is numerically one hundred times a density per centimeter for the same distribution, because one meter-wide unit contains one hundred centimeter-wide units. Treating density height as an absolute probability would make the answer depend absurdly on the chosen unit.</p>",
    "heading": "Density depends on the coordinate used"
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">X</span> be uniform on <span class=\"fl-inline\">[0,1]</span> and set <span class=\"fl-inline\">Y=X^2</span>. Find the probability density of <span class=\"fl-inline\">Y</span>. What happens near zero?</p><p><b>Solution.</b> For <span class=\"fl-inline\">0&lt;y&lt;1</span>, the event <span class=\"fl-inline\">Y\\le y</span> is the interval <span class=\"fl-inline\">0\\le X\\le\\sqrt y</span>. Since <span class=\"fl-inline\">p_X(x)=1</span> there, its probability is <span class=\"fl-inline\">\\sqrt y</span>. On this branch the inverse map <span class=\"fl-inline\">x=\\sqrt y</span> has derivative</p><span class=\"fl-display\">\\left|\\frac{dx}{dy}\\right|=\\frac1{2\\sqrt y}</span><p>Multiplying by <span class=\"fl-inline\">p_X(\\sqrt y)=1</span>, or differentiating the cumulative probability <span class=\"fl-inline\">\\sqrt y</span>, gives</p><span class=\"fl-display\">p_Y(y)=\\frac1{2\\sqrt y}</span><p>Outside the interval the density vanishes. Although the density grows without bound toward zero, the total area is finite.</p><span class=\"fl-display\">\\int_0^1\\frac1{2\\sqrt y}\\,dy=1</span><p>For example, the first <span class=\"fl-inline\">0.01</span> of the <span class=\"fl-inline\">y</span> interval contains probability <span class=\"fl-inline\">\\sqrt{0.01}=0.10</span>. An interval of width <span class=\"fl-inline\">\\delta</span> starting at zero has probability <span class=\"fl-inline\">\\sqrt\\delta</span>, which tends to zero with its width.</p>",
    "heading": "Worked example 12A - Transforming a uniform variable",
    "kind": "example"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">p(x)=\\begin{cases}2x,&amp;0\\le x\\le1\\\\0,&amp;\\text{otherwise}\\end{cases}</span><p>It is normalized because</p><span class=\"fl-display\">\\int_0^1 2x\\,dx=1</span><p>The probability that <i>X</i> lies between <i>0.20</i> and <i>0.50</i> is</p><span class=\"fl-display\">\\int_{0.20}^{0.50}2x\\,dx=x^2\\big|_{0.20}^{0.50}=0.25-0.04=0.21</span><p>Although <i>p(1)=2</i>, no probability exceeds <i>1</i>; an infinitesimal interval near <i>1</i> has area about <i>2 dx</i>.</p>",
    "heading": "Worked example 12 - A simple continuous density",
    "kind": "example"
   },
   {
    "body": "<p>A Gaussian density centered at <span class=\"fl-inline\">\\mu</span> with standard deviation <span class=\"fl-inline\">\\sigma&gt;0</span> has the form</p><span class=\"fl-display\">p(x)=\\frac1{\\sigma\\sqrt{2\\pi}}\\exp\\left[-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right]</span><p>Set <span class=\"fl-inline\">z=(x-\\mu)/\\sigma</span>. The exponent becomes <span class=\"fl-inline\">-z^2/2</span> and <span class=\"fl-inline\">dx=\\sigma\\,dz</span> cancels the factor <span class=\"fl-inline\">1/\\sigma</span>. The density has units inverse to those of <span class=\"fl-inline\">x</span>, while <span class=\"fl-inline\">p(x)\\,dx</span> is dimensionless. Increasing <span class=\"fl-inline\">\\sigma</span> spreads the same total area over a wider range and lowers the peak. Changing <span class=\"fl-inline\">\\mu</span> shifts the center.</p><p>For a Gaussian, the intervals <span class=\"fl-inline\">\\mu\\pm\\sigma</span>, <span class=\"fl-inline\">\\mu\\pm2\\sigma</span> and <span class=\"fl-inline\">\\mu\\pm3\\sigma</span> contain about <span class=\"fl-inline\">68.27\\%</span>, <span class=\"fl-inline\">95.45\\%</span> and <span class=\"fl-inline\">99.73\\%</span> of the probability. These percentages depend on the shape of the distribution.</p><p><b>What follows from variance alone?</b> On the event <span class=\"fl-inline\">|X-\\mu|\\ge k\\sigma</span> with <span class=\"fl-inline\">k&gt;0</span>, the squared deviation is at least <span class=\"fl-inline\">k^2\\sigma^2</span>. Its mean over all outcomes is <span class=\"fl-inline\">\\sigma^2</span>, so</p><span class=\"fl-display\">\\sigma^2\\ge k^2\\sigma^2 P(|X-\\mu|\\ge k\\sigma).</span><p>Dividing yields Chebyshev's inequality for any finite positive variance.</p><span class=\"fl-display\">P(|X-\\mu|\\ge k\\sigma)\\le\\frac1{k^2}</span><p>For <span class=\"fl-inline\">k=2</span> it guarantees at least <span class=\"fl-inline\">75\\%</span> inside the interval, compared with <span class=\"fl-inline\">95.45\\%</span> for a Gaussian. Assigning a probability to a three-standard-deviation tail requires more information than the variance if a precise value is wanted.</p><p>For a sum of <span class=\"fl-inline\">N</span> independent, identically distributed steps with zero mean and finite variance <span class=\"fl-inline\">s^2</span>, the variances add. The large-<span class=\"fl-inline\">N</span> distribution on the scale of its width is often approximated by a Gaussian with</p><span class=\"fl-display\">\\mu=0,\\quad \\sigma=s\\sqrt N</span><p>The width grows as <span class=\"fl-inline\">\\sqrt N</span>, while the peak of the approximating density falls as <span class=\"fl-inline\">1/\\sqrt N</span>. The area stays one.</p>",
    "heading": "The Gaussian distribution and its scale",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A Gaussian displacement has mean zero and standard deviation <span class=\"fl-inline\">4.0\\,\\mathrm{mm}</span>. What is the probability of landing between <span class=\"fl-inline\">-8.0</span> and <span class=\"fl-inline\">+8.0\\,\\mathrm{mm}</span>? How much probability is in each tail?</p><p><b>Solution.</b> Standardize the two endpoints by dividing by <span class=\"fl-inline\">4.0\\,\\mathrm{mm}</span>. The result is <span class=\"fl-inline\">-2\\le Z\\le2</span>. If <span class=\"fl-inline\">\\Phi</span> denotes the standard normal cumulative probability, symmetry gives <span class=\"fl-inline\">P(-2\\le Z\\le2)=2\\Phi(2)-1</span>, or about</p><span class=\"fl-display\">0.9545</span><p>The combined tail probability is <span class=\"fl-inline\">1-0.9545=0.0455</span>. Each tail therefore contains about <span class=\"fl-inline\">0.02275</span>. The symmetry and numerical percentages come from the Gaussian model. A random variable can also have a skewed or heavy-tailed distribution.</p>",
    "heading": "Worked example 13 - Gaussian interval probability",
    "kind": "example"
   },
   {
    "body": "<p>Molecules in still air continually collide. Their microscopic directions change, so a tagged molecule's coarse-grained path resembles a random walk. If the mean time per effective step is <i>τ</i>, then <i>N≈ t/τ</i>, and</p><span class=\"fl-display\">\\langle x^2\\rangle=Ns^2=\\frac{s^2}\\tau t</span><p>In one-dimensional diffusion the conventional form is</p><span class=\"fl-display\">\\langle x^2\\rangle=2Dt</span><p>so this simple walk corresponds to <i>D=s<sup>2</sup>/(2τ)</i>. In three dimensions, isotropic diffusion gives <i>⟨ r<sup>2</sup>⟩=6Dt</i>. Air currents add bulk transport, called advection, to molecular diffusion.</p><p>At the distribution level, one-dimensional diffusion with constant <i>D</i> obeys</p><span class=\"fl-display\">\\frac{\\partial p}{\\partial t}=D\\frac{\\partial^2p}{\\partial x^2}</span><p>Starting from a sharply localized position, its solution is Gaussian:</p><span class=\"fl-display\">p(x,t)=\\frac1{\\sqrt{4\\pi Dt}}\\exp\\left(-\\frac{x^2}{4Dt}\\right)</span><p>which has variance <i>2Dt</i>. This continuum equation and the discrete random walk are descriptions at different scales. The diffusion equation does not track jagged molecular paths; it predicts how an ensemble concentration profile evolves.</p>",
    "heading": "Diffusion as a random walk",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the root-mean-square displacement after <span class=\"fl-inline\">50\\,\\mathrm s</span> for one-dimensional diffusion from the origin with <span class=\"fl-inline\">D=1.0\\times10^{-5}\\,\\mathrm{m^2/s}</span> and no drift.</p><p><b>Solution.</b> The mean position remains zero by symmetry. The mean squared displacement is <span class=\"fl-inline\">2Dt</span>, in square metres. Taking its square root gives a length.</p><span class=\"fl-display\">x_{\\mathrm{rms}}=\\sqrt{2Dt}=\\sqrt{2(1.0\\times10^{-5})(50)}\\approx3.16\\times10^{-2}\\ \\mathrm m</span><p>Solving the same relation for time gives <span class=\"fl-inline\">t=x_{\\rm rms}^2/(2D)</span>. Reaching ten times the rms displacement requires one hundred times as long, or <span class=\"fl-inline\">5.0\\times10^3\\,\\mathrm s</span>. This compares widths of the ensemble, not the first time any individual particle crosses a line.</p>",
    "heading": "Worked example 14 - Diffusive timescale",
    "kind": "example"
   },
   {
    "body": "<p>At thermal equilibrium, molecules do not all have one speed. A speed density <i>p(v)</i> makes <i>p(v)Δ v</i> the probability that one molecule's speed lies in a small interval near <i>v</i>. In a classical ideal gas, the Maxwell speed distribution has the shape</p><span class=\"fl-display\">p(v)=Cv^2e^{-av^2},\\quad v\\ge0</span><p>where <i>a</i> depends on mass and temperature and <i>C</i> normalizes the density. The <i>v<sup>2</sup></i> factor reflects the growing number of velocity vectors with magnitude near <i>v</i>; the exponential suppresses very large kinetic energies.</p><p>If a sample contains <i>N</i> molecules, the expected number with speeds in <i>[v,v+Δ v]</i> is</p><span class=\"fl-display\">E[\\Delta N]\\approx Np(v)\\Delta v</span><p>For enormous <i>N</i>, relative count fluctuations are often tiny, which is why macroscopic distributions look smooth. The smooth curve still represents expected or typical populations, not a command that each infinitesimal bin contain exactly its mean.</p>",
    "heading": "Molecular speeds and expected populations",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A normalized speed density has <span class=\"fl-inline\">p(v)=1.5\\times10^{-3}\\,\\mathrm{s/m}</span> near <span class=\"fl-inline\">v=500\\,\\mathrm{m/s}</span>. Estimate the number of molecules in a bin of width <span class=\"fl-inline\">10\\,\\mathrm{m/s}</span> centered there for a sample of <span class=\"fl-inline\">2.0\\times10^{20}</span> molecules.</p><p><b>Solution.</b> The exact single-molecule probability is <span class=\"fl-inline\">\\int_{495}^{505}p(v)\\,dv</span> with speeds in metres per second. If the density varies little over the bin, the midpoint height times the width approximates this area.</p><span class=\"fl-display\">p(v)\\Delta v=(1.5\\times10^{-3})(10)=0.015</span><p>The reciprocal-speed units cancel. Multiply this probability by the number of molecules to get the expected population.</p><span class=\"fl-display\">E[\\Delta N]\\approx(2.0\\times10^{20})(0.015)=3.0\\times10^{18}</span><p>About <span class=\"fl-inline\">1.5\\%</span> of the sample lies in this bin on average. The same height-times-width estimate could be poor for a much wider bin.</p>",
    "heading": "Worked example 15 - Density to expected count",
    "kind": "example"
   },
   {
    "body": "<p>Why is <i>P(X=x)=0</i> compatible with observing some exact-looking value on an instrument?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>A point has zero area under a continuous density. An instrument rounding to the nearest <span class=\"fl-inline\">0.1\\,\\mathrm{mm}</span> reports <span class=\"fl-inline\">5.0\\,\\mathrm{mm}</span> for an entire interval. Taking <span class=\"fl-inline\">x</span> in millimetres and the density <span class=\"fl-inline\">p</span> per millimetre, the reported value has probability</p><span class=\"fl-display\">P(\\text{display reads }5.0)=\\int_{4.95}^{5.05}p(x)\\,dx.</span><p>For a uniform distribution from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> this is <span class=\"fl-inline\">0.10/10=0.01</span>. The rule for exact ties at either edge does not affect a continuous probability.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The uncertainty principle",
  "page": 33,
  "groups": [
   {
    "body": "<p>For a classical gas, probability is often a practical description: tracking <i>10<sup>22</sup></i> molecular states is infeasible and unnecessary. Classical theory can still imagine definite positions and momenta underneath the distribution.</p><p>Quantum mechanics uses probability more fundamentally. A quantum state determines distributions of outcomes for repeated measurements on identically prepared systems. A position density <i>p<sub>x</sub>(x)</i> predicts position outcomes, while a momentum density <i>p<sub>p</sub>(p)</i> predicts momentum outcomes. These distributions cannot be independently chosen with arbitrarily small spreads.</p><p>Using standard deviations,</p><span class=\"fl-display\">\\sigma_x\\sigma_p\\ge\\frac{\\hbar}2</span><p>For a nonrelativistic particle of fixed mass <i>m</i>, <i>p=mv</i>, so</p><span class=\"fl-display\">\\sigma_x\\sigma_v\\ge\\frac{\\hbar}{2m}</span><p>Here <i>ℏ=h/(2π)</i>. The standard deviations refer to outcome distributions across ensembles prepared in the same quantum state.</p>",
    "heading": "Two roles for probability",
    "major": true
   },
   {
    "body": "<p>In a position representation, a pure quantum state is described by a complex wavefunction <i>ψ(x)</i>. The Born rule gives</p><span class=\"fl-display\">p_x(x)=|\\psi(x)|^2,\\quad \\int_{-\\infty}^\\infty|\\psi(x)|^2\\,dx=1</span><p>Momentum probability comes from the momentum-space wavefunction, which is related to <i>ψ(x)</i> by a Fourier transform. A narrow function in position requires a broad range of spatial frequencies and therefore a broad momentum distribution. This Fourier relationship is the mathematical backbone of the position-momentum tradeoff.</p><p>Probability amplitudes, not ordinary probabilities, combine before squaring when alternatives remain quantum-coherent. That fact produces interference and is developed later in quantum mechanics. For this chapter, the important point is that the final observable distributions still obey normalization and interval integration, while their origin is quantum amplitude structure.</p>",
    "heading": "From amplitudes to probabilities"
   },
   {
    "body": "<p>Take a normalized Gaussian packet centered at <span class=\"fl-inline\">x=0</span> with mean momentum <span class=\"fl-inline\">p_0</span>. Its amplitude has the form</p><span class=\"fl-display\">\\psi(x)\\propto\\exp\\!\\left(-\\frac{x^2}{4\\sigma_x^2}\\right)e^{ip_0x/\\hbar}.</span><p><b>Solution.</b> Taking the squared magnitude doubles the real exponent, so the position density has standard deviation <span class=\"fl-inline\">\\sigma_x</span>. In the momentum transform the phase factor combines with <span class=\"fl-inline\">e^{-ipx/\\hbar}</span>. Completing the square in the Gaussian integral gives</p><span class=\"fl-display\">|\\widetilde\\psi(p)|^2\\propto\\exp\\!\\left(-\\frac{2\\sigma_x^2(p-p_0)^2}{\\hbar^2}\\right).</span><p>Match the coefficient of <span class=\"fl-inline\">(p-p_0)^2</span> to <span class=\"fl-inline\">1/(2\\sigma_p^2)</span> in the standard Gaussian density. The resulting spread is</p><span class=\"fl-display\">\\sigma_p=\\frac{\\hbar}{2\\sigma_x}</span><p>Multiplying by the original position width shows that this preparation attains the lower bound.</p><span class=\"fl-display\">\\sigma_x\\sigma_p=\\frac{\\hbar}2</span><p>Halving the position width doubles the momentum width for this family of packets. Changing <span class=\"fl-inline\">p_0</span> alone shifts the center of the momentum distribution without changing either spread.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-06T-35-14.webp\" alt=\"narrow position · broader transverse momentum\"></button><figcaption>Narrower transverse localization at a slit produces a broader transverse momentum distribution.</figcaption></figure>",
    "heading": "Worked example 15A - A Gaussian minimum-uncertainty packet",
    "kind": "example"
   },
   {
    "body": "<p>The standard relation is a <b>preparation uncertainty</b> relation. No allowed quantum state has both an arbitrarily narrow position distribution and an arbitrarily narrow momentum distribution. It is not merely the claim that a clumsy instrument kicks a particle. Measurement disturbance is a related but distinct topic with its own inequalities.</p><p>A slit provides useful intuition when interpreted carefully. Narrowing a beam's transverse position distribution at a slit broadens its diffraction pattern and therefore its transverse-momentum distribution. The broadening appears in ideal wave analysis; it is not explained solely by unknown mechanical bumps against the slit edge. A slit experiment is an illustration, not the definition or a complete proof of the general relation.</p><p>The notation <i>Δ x</i> is often used casually for instrument resolution, a confidence interval, a full width at half maximum, or a standard deviation. These quantities are not interchangeable. The precise inequality here uses <i>σ<sub>x</sub></i> and <i>σ<sub>p</sub></i>. If another width convention is used, the numerical lower-bound constant generally changes.</p><p>The relation also does not say that every state attains equality. Gaussian minimum-uncertainty states can satisfy <i>σ<sub>x</sub>σ<sub>p</sub>=ℏ/2</i>; other states have a larger product. Nor does it mean that one variable must have a large mean. A distribution can have mean momentum zero and a very large momentum spread.</p>",
    "heading": "What the inequality does-and does not-say",
    "major": true
   },
   {
    "body": "<p>What is the smallest possible spread of the electron’s momentum along <span class=\"fl-inline\">x</span> if <span class=\"fl-inline\">\\sigma_x=1.0\\times10^{-10}\\,\\mathrm m</span>? Estimate the corresponding minimum spread of the velocity component.</p><p><b>Solution.</b> Divide the preparation inequality by the positive position width. A minimum-uncertainty Gaussian can attain this bound.</p><span class=\"fl-display\">\\sigma_p\\ge\\frac{\\hbar}{2\\sigma_x}=\\frac{1.055\\times10^{-34}}{2.0\\times10^{-10}}\\approx5.28\\times10^{-25}\\ \\mathrm{kg\\,m/s}</span><p>In the nonrelativistic regime use <span class=\"fl-inline\">p_x=m_e v_x</span>. Dividing every outcome by the common mass <span class=\"fl-inline\">m_e=9.11\\times10^{-31}\\,\\mathrm{kg}</span> divides the standard deviation by that same factor.</p><span class=\"fl-display\">\\sigma_v\\ge\\frac{5.28\\times10^{-25}}{9.11\\times10^{-31}}\\approx5.80\\times10^5\\ \\mathrm{m/s}</span><p>The lower bound on the spread is about <span class=\"fl-inline\">0.002c</span>, small compared with light speed. A state with a small mean speed and a spread near this bound is consistent with the approximation. The inequality places no lower bound on the mean velocity.</p><p><b>Measurement check.</b> Even with ideal instruments the spread concerns distributions for repeated preparations. Improving resolution does not remove the state’s intrinsic spread.</p>",
    "heading": "Worked example 16 - Localizing an electron",
    "kind": "example"
   },
   {
    "body": "<p>A classical planetary orbit is not an adequate picture of an electron in a stationary hydrogen state. For the ground state, the spatial probability density is spherically symmetric and has the form</p><span class=\"fl-display\">\\rho(r)=\\frac1{\\pi a_0^3}e^{-2r/a_0}</span><p>where <i>a<sub>0</sub>≈5.29×10<sup>−11</sup> m</i> is the Bohr radius. The probability of finding the electron in a tiny volume <i>dV</i> is <i>ρ(r)dV</i>.</p><p>The probability of finding it in a spherical shell of radius <i>r</i> and thickness <i>dr</i> is instead</p><span class=\"fl-display\">P(r\\text{ to }r+dr)=4\\pi r^2\\rho(r)\\,dr</span><p>This distinction matters: the spatial density is greatest at the nucleus, but the radial shell probability is zero at <i>r=0</i> because a shell there has vanishing volume. The radial distribution peaks at <i>r=a<sub>0</sub></i>. A drawn \"cloud\" visualizes probability density across repeated position measurements; it is not a photograph of smeared electric material and does not trace a hidden orbit.</p>",
    "heading": "The hydrogen probability cloud",
    "major": true
   },
   {
    "body": "<p>The ground-state density <span class=\"fl-inline\">\\rho(r)=e^{-2r/a_0}/(\\pi a_0^3)</span> is a probability per volume. For a shell of radius <span class=\"fl-inline\">r</span> and thickness <span class=\"fl-inline\">dr</span> the volume is <span class=\"fl-inline\">4\\pi r^2\\,dr</span>, so normalization requires</p><span class=\"fl-display\">\\int_0^\\infty4\\pi r^2\\rho(r)\\,dr=1</span><p>Substitute the density and cancel the factors of <span class=\"fl-inline\">\\pi</span>.</p><span class=\"fl-display\">\\frac4{a_0^3}\\int_0^\\infty r^2e^{-2r/a_0}\\,dr=1</span><p>To verify the equality, let <span class=\"fl-inline\">u=2r/a_0</span>. Then <span class=\"fl-inline\">r^2dr=a_0^3u^2du/8</span> and the full integral becomes</p><span class=\"fl-display\">\\frac12\\int_0^\\infty u^2e^{-u}\\,du=\\left[-\\tfrac12(u^2+2u+2)e^{-u}\\right]_0^\\infty=1.</span><p>The cancellation of all powers of <span class=\"fl-inline\">a_0</span> is a units check. A total probability has no units.</p>",
    "heading": "Normalization of the hydrogen ground state"
   },
   {
    "body": "<p>What fraction of ground-state position measurements fall within one Bohr radius of the nucleus?</p><p><b>Solution.</b> Use the same antiderivative as in the normalization. For a sphere of radius <span class=\"fl-inline\">R</span>, evaluate it at <span class=\"fl-inline\">u=2R/a_0</span> instead of infinity and subtract its value at zero.</p><span class=\"fl-display\">P(r&lt;R)=1-e^{-2R/a_0}\\left(1+\\frac{2R}{a_0}+\\frac{2R^2}{a_0^2}\\right)</span><p>At <span class=\"fl-inline\">R=0</span> the result is zero. As <span class=\"fl-inline\">R</span> grows without bound, the exponential term vanishes and the result tends to one. At <span class=\"fl-inline\">R=a_0</span> the polynomial in parentheses is <span class=\"fl-inline\">1+2+2=5</span>, giving</p><span class=\"fl-display\">P(r&lt;a_0)=1-5e^{-2}\\approx0.323</span><p>Thus about 32 percent of the outcomes lie inside the radius where the radial distribution peaks. The location of the peak need not divide the probability in half.</p>",
    "heading": "Worked example 17A - Probability inside one Bohr radius",
    "kind": "example"
   },
   {
    "body": "<p>At what radius does a thin spherical shell of fixed thickness have the greatest probability in the hydrogen ground state?</p><p><b>Solution.</b> Multiply the density per volume by the spherical area. Dropping positive factors independent of <span class=\"fl-inline\">r</span> leaves</p><span class=\"fl-display\">f(r)=r^2e^{-2r/a_0}</span><p>Use the product rule. The derivative of the exponential contributes the factor <span class=\"fl-inline\">-2/a_0</span>.</p><span class=\"fl-display\">f'(r)=e^{-2r/a_0}\\left(2r-\\frac{2r^2}{a_0}\\right)=2re^{-2r/a_0}\\left(1-\\frac r{a_0}\\right)</span><p>For <span class=\"fl-inline\">0&lt;r&lt;a_0</span> the derivative is positive, and for <span class=\"fl-inline\">r&gt;a_0</span> it is negative. The maximum occurs at <span class=\"fl-inline\">r=a_0</span>. At the nucleus the volume density is largest, but the area of a shell tends to zero there.</p>",
    "heading": "Worked example 17 - Density versus shell probability",
    "kind": "example"
   },
   {
    "body": "<p>The source writes a product of typical widths. Modern statements specify the width measure: for canonical position and momentum, the Kennard-Robertson standard-deviation relation is <i>σ<sub>x</sub>σ<sub>p</sub>≥ℏ/2</i>. More generally, two observables <i>A</i> and <i>B</i> satisfy a commutator-based Robertson bound,</p><span class=\"fl-display\">\\sigma_A\\sigma_B\\ge\\frac12|\\langle[A,B]\\rangle|</span><p>The chapter's conceptual bridge remains sound: probability theory introduced for uncertain classical processes becomes indispensable in the predictive structure of quantum physics. What should be avoided is jumping from that mathematical result to one contested interpretation of what exists between measurements. Different interpretations agree on the experimentally tested probability predictions discussed here.</p><p>The generalized bound can be zero for some observable-state combinations, so it must be read with care; the fuller Robertson-Schrödinger relation also contains covariance information. For canonical <i>x</i> and <i>p</i>, however, <i>[x,p]=iℏ</i> produces the familiar state-independent lower bound <i>ℏ/2</i>.</p><p>Probability in quantum mechanics is precise without being deterministic about a single outcome. Preparing the same state again does not guarantee the same position result, but it does specify a reproducible distribution. This echoes the chapter's opening emphasis on equivalent preparations, while the physical origin of the uncertainty is deeper than classical lack of data alone.</p>",
    "heading": "Modern precision of the chapter's bridge",
    "major": true
   },
   {
    "body": "<p>Does <i>σ<sub>x</sub>σ<sub>p</sub>≥ℏ/2</i> forbid measuring one particle's position very accurately?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. It forbids preparing a state whose position and momentum outcome distributions both have arbitrarily small standard deviations. One position measurement can be highly precise, but the state's compatible momentum distribution cannot simultaneously be arbitrarily narrow.</p>"
   },
   {
    "heading": "Self-check · Compare two radial regions",
    "kind": "check",
    "body": "<p>Is an electron in the ground state more likely to be found inside <span class=\"fl-inline\">a_0</span> or between <span class=\"fl-inline\">a_0</span> and <span class=\"fl-inline\">2a_0</span>? Find the probability beyond <span class=\"fl-inline\">2a_0</span> as a check.</p>",
    "answer": "<p>At <span class=\"fl-inline\">R=2a_0</span> the polynomial in the cumulative probability is <span class=\"fl-inline\">1+4+8=13</span>. Subtract the cumulative values to isolate the shell.</p><span class=\"fl-display\">P(a_0&lt;r&lt;2a_0)=5e^{-2}-13e^{-4}\\simeq0.439</span><p>This exceeds the probability <span class=\"fl-inline\">0.323</span> inside <span class=\"fl-inline\">a_0</span>. The remaining probability is <span class=\"fl-inline\">13e^{-4}\\simeq0.238</span> outside <span class=\"fl-inline\">2a_0</span>. The three disjoint regions sum to one.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 38,
  "groups": [
   {
    "body": "<p>The chapter begins with incomplete knowledge and imagined repetitions. Its rules then predict binomial fluctuations. A coin sequence becomes a random path; a random path becomes a continuous density; many molecular paths become diffusion; and probability densities become the language of quantum states. The same algebra appears across these contexts, but one must not assume the same physical interpretation in every case.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Context</b></th><th><b>Random variable</b></th><th><b>Stable prediction</b></th><th><b>Interpretation of probability</b></th></tr><tr><th>Coin tossing</th><td>number of heads</td><td>binomial distribution</td><td>model of repeatable trials</td></tr><tr><th>Detector</th><td>number of registered events</td><td>expected count and fluctuation</td><td>physical model plus efficiency</td></tr><tr><th>Random walk</th><td>displacement</td><td><i>Drms∝√(N)</i></td><td>ensemble of paths</td></tr><tr><th>Diffusion</th><td>molecular position</td><td>spreading density</td><td>coarse-grained classical dynamics</td></tr><tr><th>Gas</th><td>molecular speed</td><td>Maxwell distribution</td><td>statistical mechanics</td></tr><tr><th>Quantum particle</th><td>position or momentum result</td><td>Born-rule distribution</td><td>intrinsic quantum-state prediction</td></tr></table></div><p>The habits that transfer are: name the trial, list possible outcomes, state information, distinguish mass from density, check independence, calculate both a center and a spread, and resist turning \"expected\" into \"certain.\"</p>",
    "heading": "Synthesis: one mathematical language, several physical meanings"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 38,
  "groups": [
   {
    "body": "<ul><li>Probability quantifies uncertain outcomes relative to a model, preparation, and information state.</li><li>Equally likely outcomes require a symmetry or other justification.</li><li>Complements use <i>P(A<sup>c</sup>)=1-P(A)</i>; unions use inclusion-exclusion.</li><li>Conditional probability gives the multiplication rule; independence is a special case.</li><li>In the thin-target limit, a collision cross section is an effective probabilistic area.</li><li>Independent Bernoulli trials produce the binomial distribution <i>C(n,k)p<sup>k</sup>(1-p)<sup>n-k</sup></i>.</li><li>A binomial count has mean <i>np</i>, variance <i>np(1-p)</i>, and standard deviation <i>√(np(1-p))</i>.</li><li>Absolute count fluctuations grow like <i>√(N)</i>, while fractional fluctuations shrink like <i>1/√(N)</i>.</li><li>An unbiased random walk has zero mean displacement but mean-square displacement <i>Ns<sup>2</sup></i>.</li><li>Drift grows like <i>N</i>; independent random spread grows like <i>√(N)</i>.</li><li>A continuous density gives probabilities through areas and must integrate to one.</li><li>Gaussian distributions often approximate sums of many well-behaved contributions, but not every random process.</li><li>Diffusion obeys <i>⟨ x<sup>2</sup>⟩=2Dt</i> in one dimension.</li><li>Molecular speeds require a distribution, and expected bin populations equal total population times interval probability.</li><li>Quantum mechanics assigns probability distributions to identically prepared states.</li><li>Position and momentum standard deviations satisfy <i>σ<sub>x</sub>σ<sub>p</sub>≥ℏ/2</i>.</li><li>The quantum preparation relation is not merely an instrument-disturbance claim.</li><li>An electron cloud depicts probability density; radial shell probability includes a geometric <i>4π r<sup>2</sup></i> factor.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">P(A^c)=1-P(A)</span><span class=\"fl-display\">P(A\\cup B)=P(A)+P(B)-P(A\\cap B)</span><span class=\"fl-display\">P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}</span><span class=\"fl-display\">P(A\\cap B)=P(A\\mid B)P(B)</span><p>For independent events,</p><span class=\"fl-display\">P(A\\cap B)=P(A)P(B)</span>",
    "heading": "Core rules",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">{}^nC_k=\\frac{n!}{k!(n-k)!}</span><span class=\"fl-display\">P(K=k)={}^nC_k p^k(1-p)^{n-k}</span><span class=\"fl-display\">E[K]=np,\\quad\\operatorname{Var}(K)=np(1-p),\\quad\\sigma_K=\\sqrt{np(1-p)}</span><span class=\"fl-display\">\\sigma_{K/n}=\\sqrt{\\frac{p(1-p)}n}</span>",
    "heading": "Binomial distribution",
    "major": true
   },
   {
    "body": "<p>For unbiased independent steps with rms length <i>s</i>,</p><span class=\"fl-display\">E[D_N]=0,\\quad E[D_N^2]=Ns^2,\\quad D_{\\mathrm{rms}}=s\\sqrt N</span><p>For <i>+s</i> with probability <i>p</i> and <i>-s</i> with probability <i>q</i>,</p><span class=\"fl-display\">E[D_N]=Ns(p-q),\\quad\\operatorname{Var}(D_N)=4Ns^2pq</span>",
    "heading": "Random walk",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">P(a&lt;X&lt;b)=\\int_a^b p(x)\\,dx,\\quad\\int_{-\\infty}^\\infty p(x)\\,dx=1</span><span class=\"fl-display\">p(x)=\\frac1{\\sigma\\sqrt{2\\pi}}e^{-(x-\\mu)^2/(2\\sigma^2)}</span><span class=\"fl-display\">\\langle x^2\\rangle=2Dt\\quad\\text{(one-dimensional diffusion)}</span>",
    "heading": "Densities and Gaussian form",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\sigma_x\\sigma_p\\ge\\frac{\\hbar}2,\\quad \\sigma_x\\sigma_v\\ge\\frac{\\hbar}{2m}</span>",
    "heading": "Quantum uncertainty",
    "major": true
   },
   {
    "body": "<p><b>Bernoulli trial:</b> A trial modeled with two outcomes, success and failure, with success probability <i>p</i>.</p><p><b>Binomial coefficient:</b> <i>C(n,k)</i>, the number of ways to choose <i>k</i> positions from <i>n</i>.</p><p><b>Binomial distribution:</b> Distribution of the number of successes in <i>n</i> independent Bernoulli trials with common success probability <i>p</i>.</p><p><b>Collision cross section:</b> Effective area that quantifies the probability of a specified scattering or reaction process.</p><p><b>Conditional probability:</b> Probability of one event after restricting attention to cases where another event occurs.</p><p><b>Continuity correction:</b> Half-unit adjustment used when a continuous distribution approximates a discrete one.</p><p><b>Diffusion:</b> Spreading caused by random microscopic motion; in simple cases mean-square displacement grows linearly with time.</p><p><b>Event:</b> A set of outcomes in a sample space.</p><p><b>Expected value:</b> Probability-weighted ensemble average of a random variable.</p><p><b>Fluctuation:</b> Random departure of an observed value from its expectation.</p><p><b>Gaussian distribution:</b> Continuous bell-shaped distribution determined by mean <i>μ</i> and standard deviation <i>σ</i>.</p><p><b>Independence:</b> Property that learning one event occurred does not change the probability of another under the model.</p><p><b>Mutually exclusive:</b> Events that cannot both occur in one trial.</p><p><b>Outcome:</b> One elementary result of a modeled observation.</p><p><b>Probability density:</b> Function whose integral over an interval gives the probability of a continuous variable lying there.</p><p><b>Probability mass function:</b> Function assigning probabilities to individual values of a discrete variable.</p><p><b>Random variable:</b> Numerical quantity determined by an outcome.</p><p><b>Random walk:</b> Sum of successive random steps.</p><p><b>Relative fluctuation:</b> Size of a fluctuation divided by the scale of the expected value.</p><p><b>Root-mean-square:</b> Square root of the mean of a squared quantity.</p><p><b>Sample space:</b> Set of outcomes admitted by a probability model.</p><p><b>Standard deviation:</b> Square root of variance; a measure of distributional spread.</p><p><b>Standard error:</b> Standard deviation of a statistic's sampling distribution.</p><p><b>Variance:</b> Expected squared deviation from the mean.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
