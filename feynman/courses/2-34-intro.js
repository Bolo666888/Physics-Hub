Feynman.add('2-34', 'intro', {
 "title": "Why does a magnetic moment precess instead of simply turning into the field?",
 "model": true,
 "groups": [
  {
   "body": "<p>A compass needle settles toward the local field after friction damps its motion. An isolated spinning system with magnetic moment proportional to its angular momentum behaves differently. A steady field can make its angular momentum sweep out a cone while keeping the angle to the field unchanged.</p>"
  },
  {
   "body": "<p>Start with a classical point charge <span class=\"fl-inline\">q</span> going around a circle of radius <span class=\"fl-inline\">r</span> at angular speed <span class=\"fl-inline\">\\omega</span>. Its period is <span class=\"fl-inline\">2\\pi/\\omega</span>, so the equivalent signed current is <span class=\"fl-inline\">q\\omega/(2\\pi)</span>. Multiply by the loop area <span class=\"fl-inline\">\\pi r^2</span> to get the magnetic moment along the rotation axis. The angular momentum has magnitude <span class=\"fl-inline\">mr^2\\omega</span> in the low-speed limit.</p><span class=\"fl-display\">\\boldsymbol\\mu=\\frac{q}{2m}\\mathbf L.</span><p>The sign carries physical information. For an electron in orbital motion the magnetic moment points opposite to the angular momentum. More generally write <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf L</span> with a signed gyromagnetic ratio. Intrinsic spin has a different coefficient and requires a quantum description.</p>",
   "heading": "Connect the magnetic moment to the angular momentum"
  },
  {
   "body": "<p>A magnetic dipole in a uniform field has torque <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf B</span>. Use <span class=\"fl-inline\">d\\mathbf L/dt=\\boldsymbol\\tau</span> and substitute the moment.</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\gamma\\mathbf L\\times\\mathbf B=(-\\gamma\\mathbf B)\\times\\mathbf L.</span><p>A vector rotating with angular velocity <span class=\"fl-inline\">\\boldsymbol\\Omega</span> changes according to <span class=\"fl-inline\">d\\mathbf L/dt=\\boldsymbol\\Omega\\times\\mathbf L</span>. Comparing identifies the precession vector <span class=\"fl-inline\">\\boldsymbol\\Omega=-\\gamma\\mathbf B</span>. The order of the cross product fixes the minus sign.</p><div class=\"fl-lab\"></div>",
   "heading": "Translate torque into a rotation rate"
  },
  {
   "body": "<p>Dot the torque equation with <span class=\"fl-inline\">\\mathbf L</span>. The result is zero, so <span class=\"fl-inline\">d|\\mathbf L|^2/dt=0</span>. Dot it with the constant field <span class=\"fl-inline\">\\mathbf B</span>. That also gives zero, so the component along the field is unchanged. The tip of <span class=\"fl-inline\">\\mathbf L</span> must travel around a circle perpendicular to <span class=\"fl-inline\">\\mathbf B</span>.</p><p>In the model <span class=\"fl-inline\">\\gamma=1\\,\\mathrm{rad/(s\\,T)}</span> and <span class=\"fl-inline\">B=0.5</span> T give a signed angular velocity of <span class=\"fl-inline\">-0.5</span> rad/s. After two seconds the projected arrow has turned clockwise through one radian. Energy <span class=\"fl-inline\">-\\boldsymbol\\mu\\cdot\\mathbf B</span> is constant during this motion. A mechanism for transferring energy to the environment is needed for relaxation toward alignment.</p>",
   "heading": "Check what stays the same"
  },
  {
   "body": "<p>If the angle between <span class=\"fl-inline\">\\mathbf L</span> and the field gets very small, the torque also becomes small. Does the precession frequency necessarily become small?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The transverse circle also shrinks. Its radius in angular-momentum space is <span class=\"fl-inline\">L\\sin\\theta</span>, and the torque magnitude is <span class=\"fl-inline\">|\\gamma|BL\\sin\\theta</span>. Their ratio is <span class=\"fl-inline\">|\\gamma|B</span> for a nonzero tilt. At exact alignment there is no transverse arrow to track.</p>"
  }
 ]
});
