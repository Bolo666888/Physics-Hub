Feynman.add('2-19', 'intro', {
 "title": "How can comparing whole paths give a local law of motion?",
 "model": true,
 "groups": [
  {
   "body": "<p>A free particle moves from one point to another in a prescribed time. It could trace many imaginary trajectories that agree at both ends. Classical mechanics selects the constant-velocity path. There is a way to recognize it by assigning a number to each entire trip, then testing how that number changes when we bend the path slightly.</p>"
  },
  {
   "body": "<p>For a particle of mass <span class=\"fl-inline\">m</span> in one dimension with potential energy <span class=\"fl-inline\">U(x)</span>, the action is the time integral of kinetic energy minus potential energy.</p><span class=\"fl-display\">S[x]=\\int_{t_1}^{t_2}\\left(\\frac12m\\dot x^2-U(x)\\right)dt.</span><p>Write a neighboring path as <span class=\"fl-inline\">x_\\varepsilon(t)=x(t)+\\varepsilon\\eta(t)</span>. Here <span class=\"fl-inline\">\\eta</span> is any smooth bend that vanishes at both endpoints. The real number <span class=\"fl-inline\">\\varepsilon</span> controls the size and sign of the variation. Stationarity means that <span class=\"fl-inline\">dS[x_\\varepsilon]/d\\varepsilon</span> vanishes at zero for every such bend.</p><div class=\"fl-lab\"></div>",
   "heading": "Define the comparison"
  },
  {
   "body": "<p>The neighboring velocity is <span class=\"fl-inline\">\\dot x+\\varepsilon\\dot\\eta</span>. Expand the kinetic term and the potential through first order. The coefficient of <span class=\"fl-inline\">\\varepsilon</span> is</p><span class=\"fl-display\">\\left.\\frac{dS}{d\\varepsilon}\\right|_0=\\int_{t_1}^{t_2}(m\\dot x\\dot\\eta-U'(x)\\eta)\\,dt.</span><p>The two terms contain different functions, <span class=\"fl-inline\">\\dot\\eta</span> and <span class=\"fl-inline\">\\eta</span>. Use integration by parts on the first. The endpoint contribution <span class=\"fl-inline\">[m\\dot x\\eta]_{t_1}^{t_2}</span> vanishes because the endpoints are fixed. We are left with</p><span class=\"fl-display\">0=-\\int_{t_1}^{t_2}\\big(m\\ddot x+U'(x)\\big)\\eta(t)\\,dt.</span><p>If the bracket were positive over a small interval, a positive bend supported there would give a nonzero integral. The same argument excludes a negative interval. The bracket must therefore vanish throughout the path. We have recovered <span class=\"fl-inline\">m\\ddot x=-dU/dx</span>.</p>",
   "heading": "Move the derivative off the variation"
  },
  {
   "body": "<p>Use SI numerical values with <span class=\"fl-inline\">m=1</span>, <span class=\"fl-inline\">U=0</span> and <span class=\"fl-inline\">x=t+at(2-t)</span> for times from 0 to 2. The bend vanishes at both ends and changes the midpoint by <span class=\"fl-inline\">a</span>. The velocity is <span class=\"fl-inline\">1+2a(1-t)</span>. Its linear contribution to the integrated square vanishes because <span class=\"fl-inline\">1-t</span> averages to zero. The remaining action in joule-seconds is <span class=\"fl-inline\">1+4a^2/3</span>. Here the straight path gives an actual minimum. More generally the first variation tests stationarity, which also allows saddle points.</p>",
   "heading": "Calculate the trial actions in the figure"
  },
  {
   "body": "<p>Would adding a constant <span class=\"fl-inline\">C</span> to the potential change the stationary path for the same fixed endpoint times?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Every action shifts by the same amount <span class=\"fl-inline\">-C(t_2-t_1)</span>. Its derivative with respect to the path variation is unchanged. Equivalently, the force depends only on <span class=\"fl-inline\">dU/dx</span>.</p>"
  }
 ]
});
