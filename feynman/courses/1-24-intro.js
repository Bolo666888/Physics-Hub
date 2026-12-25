Feynman.add('1-24', 'intro', {
 "title": "Why does a released oscillator forget how it started?",
 "model": true,
 "groups": [
  {
   "body": "<p>Displace a spring, hold it still and let go. The oscillations get smaller. A steady driving calculation would tell us that the eventual response to zero force is zero. The interesting part is how the mass gets there. That temporary motion is a transient, and its form follows from the same force law.</p>"
  },
  {
   "body": "<p>With the drive disconnected, write the equation as <span class=\"fl-inline\">\\ddot x+2\\alpha\\dot x+\\omega_0^2x=0</span>. Here <span class=\"fl-inline\">\\alpha=b/(2m)</span> is half the velocity coefficient and <span class=\"fl-inline\">\\omega_0=\\sqrt{k/m}</span>. Drag suggests that an overall exponential decay may multiply a simpler oscillation. Try <span class=\"fl-inline\">x=e^{-\\alpha t}y(t)</span>.</p><p>Differentiate both factors on every step. The first derivative brings in <span class=\"fl-inline\">-\\alpha y</span> alongside <span class=\"fl-inline\">\\dot y</span>. The second produces two copies of <span class=\"fl-inline\">-\\alpha\\dot y</span>.</p><span class=\"fl-display\">\\dot x=e^{-\\alpha t}(\\dot y-\\alpha y)</span><span class=\"fl-display\">\\ddot x=e^{-\\alpha t}(\\ddot y-2\\alpha\\dot y+\\alpha^2y).</span><p>After substitution, the terms in <span class=\"fl-inline\">\\dot y</span> cancel. Divide by the nonzero exponential. The remaining equation has a familiar form.</p><span class=\"fl-display\">\\ddot y+(\\omega_0^2-\\alpha^2)y=0.</span>",
   "heading": "Remove the drag term by a change of variable"
  },
  {
   "body": "<p>When <span class=\"fl-inline\">\\alpha&lt;\\omega_0</span>, the new frequency is <span class=\"fl-inline\">\\omega_d=\\sqrt{\\omega_0^2-\\alpha^2}</span>. The general <span class=\"fl-inline\">y</span> combines sine and cosine. For release from rest at <span class=\"fl-inline\">x_0</span>, we need <span class=\"fl-inline\">y(0)=x_0</span> and <span class=\"fl-inline\">\\dot y(0)=\\alpha x_0</span> to make <span class=\"fl-inline\">\\dot x(0)</span> zero. This fixes both coefficients.</p><span class=\"fl-display\">x=x_0 e^{-\\alpha t}\\left(\\cos\\omega_d t+\\frac{\\alpha}{\\omega_d}\\sin\\omega_d t\\right).</span><p>The sine term matters even for release from rest. Without it, the shrinking exponential alone would give a nonzero initial velocity.</p><div class=\"fl-lab\"></div>",
   "heading": "Restore the initial conditions"
  },
  {
   "body": "<p>Multiply <span class=\"fl-inline\">m\\ddot x+b\\dot x+kx=0</span> by <span class=\"fl-inline\">\\dot x</span>. The inertia and spring terms are the derivatives of kinetic and spring energy. Move the drag term to the right.</p><span class=\"fl-display\">\\frac{d}{dt}\\left(\\tfrac12 m\\dot x^2+\\tfrac12 kx^2\\right)=-b\\dot x^2.</span><p>Mechanical energy decreases whenever the mass moves. At each turning point its instantaneous rate of loss vanishes. When <span class=\"fl-inline\">\\alpha=\\omega_0</span> the equation for <span class=\"fl-inline\">y</span> becomes <span class=\"fl-inline\">\\ddot y=0</span>, giving a linear function times a decaying exponential. Even stronger damping gives two real decay rates and no repeated oscillations.</p>",
   "heading": "Account for the lost mechanical energy"
  },
  {
   "body": "<p>In the underdamped regime the peaks have fallen to half their original amplitude at corresponding phases of successive cycles. What fraction of the mechanical energy remains at those turning points?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Velocity vanishes at the turning points, leaving only <span class=\"fl-inline\">\\tfrac12 kx^2</span>. Halving the amplitude therefore leaves one quarter of the energy. Comparing corresponding peaks is important because spring energy alone does not describe the whole motion at arbitrary times.</p>"
  }
 ]
});
