Feynman.add('1-06', 'intro', {
 "title": "If the average position is zero, how far did we get?",
 "model": true,
 "groups": [
  {
   "body": "<p>A walker tosses a fair coin at every second. Heads sends the walker one meter right and tails one meter left. After 100 tosses the average signed position over many walks is the starting point. That statement can be true even if very few walkers are standing there.</p><p>We need a measure of spread. Taking the ordinary average lets leftward and rightward trips cancel. Squaring the displacement first gives both directions a positive contribution. Taking a square root at the end puts the result back in meters.</p>"
  },
  {
   "body": "<p>Write <span class=\"fl-inline\">X_n</span> for the position after <span class=\"fl-inline\">n</span> steps and <span class=\"fl-inline\">s</span> for the next displacement, either <span class=\"fl-inline\">+a</span> or <span class=\"fl-inline\">-a</span>. Expanding the next squared position gives</p><span class=\"fl-display\">X_{n+1}^2=X_n^2+2X_ns+s^2.</span><p>Imagine grouping the walks by their current position. Within every group the next toss is fair and independent of the past. The two possible values of the middle term cancel in that group’s average. The final term always equals <span class=\"fl-inline\">a^2</span>. Angle brackets denote the average over repeated walks.</p><span class=\"fl-display\">\\langle X_{n+1}^2\\rangle=\\langle X_n^2\\rangle+a^2.</span><p>Start at zero and apply this rule <span class=\"fl-inline\">N</span> times. Each step adds one more <span class=\"fl-inline\">a^2</span> to the mean square.</p><span class=\"fl-display\">\\langle X_N^2\\rangle=Na^2,\\qquad X_{\\rm rms}=a\\sqrt N.</span><p>After 100 one-meter steps, the path length is exactly 100 m and the root-mean-square displacement is 10 m. The latter is a measure of spread across trials. No single walker is obliged to finish 10 m from home.</p><div class=\"fl-lab\"></div>",
   "heading": "Follow the square through one more step"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">k</span> right steps, the other <span class=\"fl-inline\">N-k</span> go left. Subtract the counts to get <span class=\"fl-inline\">X=a(2k-N)</span>. Choosing which <span class=\"fl-inline\">k</span> of the <span class=\"fl-inline\">N</span> tosses go right gives <span class=\"fl-inline\">\\binom Nk</span> paths. If each independent toss goes right with probability <span class=\"fl-inline\">p</span>, each such path has probability <span class=\"fl-inline\">p^k(1-p)^{N-k}</span>. Multiply by the number of paths.</p><span class=\"fl-display\">P(X=a(2k-N))=\\binom Nk p^k(1-p)^{N-k}.</span><p>For four fair tosses, six of the sixteen sequences return to the origin. For five tosses, a return is impossible. The positions with nonzero probability change whenever the parity of the number of steps changes. If you bias the toss, the distribution drifts as well as spreading.</p>",
   "heading": "Count a particular outcome"
  },
  {
   "body": "<p>How many independent fair steps are needed to triple the root-mean-square displacement of a 100-step walk with the same step length?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Increasing the spread by a factor of three increases its square by a factor of nine. Since the mean square grows by <span class=\"fl-inline\">a^2</span> per step, it takes <span class=\"fl-inline\">9\\times100=900</span> steps. A tendency to keep moving in the previous direction would invalidate the cancellation of the cross term.</p>"
  }
 ]
});
