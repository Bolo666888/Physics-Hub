Feynman.add('1-23', 'intro', {
 "title": "Why is a small periodic push sometimes so effective?",
 "model": true,
 "groups": [
  {
   "body": "<p>A weak drive can keep an oscillator moving with a large amplitude if it delivers energy at the right times. Push once per cycle in the direction of motion and the work accumulates. A poorly timed drive can take back much of the energy it supplied a moment earlier.</p><p>The steady amplitude is set by a balance. The drive supplies energy and resistance removes it. To understand the balance we need the phase of the motion as well as its size.</p>"
  },
  {
   "body": "<p>A mass <span class=\"fl-inline\">m</span> feels a spring force <span class=\"fl-inline\">-kx</span>, a viscous drag <span class=\"fl-inline\">-b\\dot x</span>, and a drive <span class=\"fl-inline\">F_0\\cos(\\omega t)</span>. Put the spring and drag terms on the left of Newton’s equation and divide by mass. Define <span class=\"fl-inline\">\\omega_0^2=k/m</span> and <span class=\"fl-inline\">\\gamma=b/m</span>.</p><span class=\"fl-display\">\\ddot x+\\gamma\\dot x+\\omega_0^2 x=\\frac{F_0}{m}\\cos(\\omega t).</span><p>For positive damping the part of the motion set by the starting conditions eventually dies away. Seek the continuing response at the drive frequency. Represent the force by the real part of <span class=\"fl-inline\">F_0e^{i\\omega t}</span> and the displacement by the real part of <span class=\"fl-inline\">Xe^{i\\omega t}</span>. The complex number <span class=\"fl-inline\">X</span> contains both amplitude and phase.</p>",
   "heading": "Write down the three forces"
  },
  {
   "body": "<p>Each time derivative gives a factor <span class=\"fl-inline\">i\\omega</span>. Two give <span class=\"fl-inline\">-\\omega^2</span>. Cancel the common exponential on both sides and solve for <span class=\"fl-inline\">X</span>.</p><span class=\"fl-display\">X=\\frac{F_0/m}{\\omega_0^2-\\omega^2+i\\gamma\\omega}.</span><p>The real terms from the spring and inertia largely cancel near <span class=\"fl-inline\">\\omega_0</span>. The imaginary term from drag then prevents the denominator from vanishing. Take the magnitude by treating real and imaginary parts as perpendicular components.</p><span class=\"fl-display\">|X|=\\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\omega^2)^2+\\gamma^2\\omega^2}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Replace differentiation by multiplication"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">\\omega=\\omega_0</span> the displacement lags the force by a quarter cycle. Its derivative, the velocity, is then in phase with the force. The average input power is maximal for this fixed-force, viscously damped model.</p><p>For the largest <b>displacement</b>, minimize the squared denominator. Its derivative is <span class=\"fl-inline\">-4\\omega(\\omega_0^2-\\omega^2)+2\\gamma^2\\omega</span>. At a nonzero minimum this gives <span class=\"fl-inline\">\\omega_{\\rm peak}=\\sqrt{\\omega_0^2-\\gamma^2/2}</span>. The peak lies a little below <span class=\"fl-inline\">\\omega_0</span> for light damping. If <span class=\"fl-inline\">\\gamma</span> reaches <span class=\"fl-inline\">\\sqrt2\\,\\omega_0</span>, the nonzero displacement peak disappears.</p>",
   "heading": "Distinguish two resonance questions"
  },
  {
   "body": "<p>The static displacement under force <span class=\"fl-inline\">F_0</span> is 2 mm and <span class=\"fl-inline\">\\gamma/\\omega_0=0.20</span>. What is the steady displacement amplitude when driven exactly at <span class=\"fl-inline\">\\omega_0</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At this frequency the spring and inertia terms cancel in the denominator. Dividing <span class=\"fl-inline\">F_0/(m\\gamma\\omega_0)</span> by the static displacement <span class=\"fl-inline\">F_0/(m\\omega_0^2)</span> gives <span class=\"fl-inline\">\\omega_0/\\gamma=5</span>. The amplitude is 10 mm. This is the amplitude at the specified drive frequency, slightly below the maximum amplitude over all frequencies.</p>"
  }
 ]
});
