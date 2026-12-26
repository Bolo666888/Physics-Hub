Feynman.add('1-25', 'intro', {
 "title": "How can one circuit treat two signals differently?",
 "model": true,
 "groups": [
  {
   "body": "<p>A voltage source sends a slowly varying signal with a faster ripple superimposed. A resistor and a capacitor in series can smooth the ripple. To predict the output, separate the two oscillations, calculate the response to each, and put the results back together. This works because the circuit obeys a linear equation.</p>"
  },
  {
   "body": "<p>Call the input voltage <span class=\"fl-inline\">u(t)</span> and the voltage across the capacitor <span class=\"fl-inline\">v(t)</span>. The charge on the capacitor is <span class=\"fl-inline\">q=Cv</span>. With constant capacitance the series current is <span class=\"fl-inline\">i=dq/dt=C\\,dv/dt</span>. The resistor drops voltage <span class=\"fl-inline\">Ri</span>, and the two drops add to the input.</p><span class=\"fl-display\">RC\\frac{dv}{dt}+v=u(t).</span><p>Write <span class=\"fl-inline\">\\tau=RC</span>, a quantity with units of time. If <span class=\"fl-inline\">v_1</span> solves this equation for <span class=\"fl-inline\">u_1</span>, and <span class=\"fl-inline\">v_2</span> solves it for <span class=\"fl-inline\">u_2</span>, add the equations. Differentiation distributes over addition, so the left side becomes <span class=\"fl-inline\">\\tau\\,d(v_1+v_2)/dt+(v_1+v_2)</span>. The input is now <span class=\"fl-inline\">u_1+u_2</span>. Initial voltages must also add consistently.</p>",
   "heading": "Derive the circuit rule"
  },
  {
   "body": "<p>Consider the continuing response long after connection. Put <span class=\"fl-inline\">u=\\operatorname{Re}(Ue^{i\\omega t})</span> and <span class=\"fl-inline\">v=\\operatorname{Re}(Ve^{i\\omega t})</span>. Differentiation contributes <span class=\"fl-inline\">i\\omega</span> and the shared exponential cancels, leaving</p><span class=\"fl-display\">(1+i\\omega\\tau)V=U,\\qquad H(\\omega)=\\frac VU=\\frac1{1+i\\omega\\tau}.</span><p>The length of the denominator as a complex arrow is <span class=\"fl-inline\">\\sqrt{1+(\\omega\\tau)^2}</span> and its angle is <span class=\"fl-inline\">\\arctan(\\omega\\tau)</span>. Taking the reciprocal inverts the length and reverses the angle. Each input cosine emerges with a smaller amplitude and a phase lag.</p><span class=\"fl-display\">|H|=\\frac1{\\sqrt{1+(\\omega\\tau)^2}},\\qquad \\phi=-\\arctan(\\omega\\tau).</span><div class=\"fl-lab\"></div>",
   "heading": "Solve one frequency once"
  },
  {
   "body": "<p>With <span class=\"fl-inline\">\\tau=1</span> ms, a 50 Hz input gives <span class=\"fl-inline\">\\omega\\tau=2\\pi(50)(0.001)\\approx0.314</span> and gain about 0.954. At 250 Hz the gain is about 0.537. The ripple started at 0.5 V, so its output amplitude is about 0.269 V. To calculate an instantaneous output, shift both cosines by their own phase angles before adding.</p><p>The capacitor needs current to change its voltage. Rapid changes require larger current, which produces a larger drop across the resistor. This explains the frequency dependence in physical terms. If the input is switched on suddenly there is also a transient proportional to <span class=\"fl-inline\">e^{-t/\\tau}</span>.</p>",
   "heading": "Predict the mixture"
  },
  {
   "body": "<p>If the frequency doubles while the resistance halves and the capacitance stays fixed, what happens to the steady gain and phase?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The combination <span class=\"fl-inline\">\\omega RC</span> stays fixed. Both gain and phase therefore stay unchanged. The signal cycles twice as fast in seconds, and the circuit time constant has halved in the same proportion.</p>"
  }
 ]
});
