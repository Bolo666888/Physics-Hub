Feynman.add('1-21', 'intro', {
 "title": "Why does a spring keep the same rhythm?",
 "model": true,
 "groups": [
  {
   "body": "<p>Pull a mass to the right on a smooth table, stretch its spring and release it. A larger pull gives the mass farther to travel. It also gives a larger restoring force. In the regime where the force is proportional to the stretch, these two changes balance so precisely that every small oscillation takes the same time.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">x</span> measure displacement from equilibrium. A spring with stiffness <span class=\"fl-inline\">k</span> exerts force <span class=\"fl-inline\">-kx</span>. The minus sign means that the acceleration points back toward the center on both sides. Newton’s law gives</p><span class=\"fl-display\">m\\frac{d^2x}{dt^2}=-kx,\\qquad \\ddot x=-\\frac{k}{m}x.</span><p>We need a function whose second derivative is a negative constant times itself. A cosine fits. Differentiate <span class=\"fl-inline\">A\\cos(\\omega t)</span> once to get <span class=\"fl-inline\">-A\\omega\\sin(\\omega t)</span>, and again to get <span class=\"fl-inline\">-A\\omega^2\\cos(\\omega t)</span>. Comparing coefficients fixes the frequency.</p><span class=\"fl-display\">\\omega^2=\\frac{k}{m},\\qquad T=\\frac{2\\pi}{\\omega}=2\\pi\\sqrt{\\frac{m}{k}}.</span><p>The amplitude canceled in the comparison because the spring force is linear. Doubling the amplitude doubles the speed at each corresponding phase of the motion. Twice the distance then takes the same time.</p>",
   "heading": "Ask what sort of function can describe the motion"
  },
  {
   "body": "<p>A sine has the same second-derivative property. A sum of a cosine and a sine also works. At time zero the cosine term gives the starting position, while the derivative of the sine term supplies the starting velocity.</p><span class=\"fl-display\">x(t)=x_0\\cos(\\omega t)+\\frac{v_0}{\\omega}\\sin(\\omega t).</span><p>The factor <span class=\"fl-inline\">1/\\omega</span> has units of time. It turns the velocity coefficient into a length and cancels the factor introduced by differentiation. Specifying only the starting position would leave the sine coefficient undetermined.</p><div class=\"fl-lab\"></div>",
   "heading": "Use both pieces of starting information"
  },
  {
   "body": "<p>For a 1 kg mass and a 4 N/m spring, <span class=\"fl-inline\">\\omega=2</span> rad/s and the period is <span class=\"fl-inline\">\\pi</span> seconds. Released from 0.4 m, the mass reaches the center after <span class=\"fl-inline\">\\pi/4</span> seconds at speed 0.8 m/s. Its initial spring energy <span class=\"fl-inline\">\\tfrac12 kx_0^2=0.32</span> J then equals its kinetic energy. The restoring force is zero right where the speed is greatest.</p>",
   "heading": "Test the prediction with energy"
  },
  {
   "body": "<p>A much stiffer spring has four times the spring constant. For the same mass and release displacement, how do the period and maximum speed change?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The angular frequency doubles because it depends on <span class=\"fl-inline\">\\sqrt k</span>. The period halves, and the maximum speed <span class=\"fl-inline\">|x_0|\\omega</span> doubles. The initial energy quadruples, consistent with twice the speed at the center.</p>"
  }
 ]
});
