Feynman.add('2-17', 'intro', {
 "title": "Why is the generator voltage largest when the flux is zero?",
 "model": true,
 "groups": [
  {
   "body": "<p>Turn a coil steadily in a uniform magnetic field. When its face is perpendicular to the field, the flux through it is largest in magnitude. A voltmeter connected through ideal sliding contacts reads zero emf at that instant. A quarter turn later the flux vanishes and the emf reaches its peak.</p><p>This apparent reversal is a good reason to distinguish the value of a quantity from its rate of change.</p>"
  },
  {
   "body": "<p>For one plane loop of area <span class=\"fl-inline\">A</span>, choose an oriented normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. The positive direction around the wire follows the right-hand rule about that normal. If <span class=\"fl-inline\">\\theta</span> is the angle between the field and the normal, the projected area perpendicular to the field is <span class=\"fl-inline\">A\\cos\\theta</span>. For <span class=\"fl-inline\">N</span> tightly wound identical turns, the total flux linkage is</p><span class=\"fl-display\">\\Lambda=N\\Phi_B=NBA\\cos\\theta.</span><p>Let <span class=\"fl-inline\">\\theta=\\omega t</span> for steady rotation starting with the normal along the field. The flux rule for this closed moving coil gives the emf in its chosen direction as the negative time derivative of the linkage.</p><span class=\"fl-display\">\\mathcal E=-\\frac{d\\Lambda}{dt}=NBA\\omega\\sin(\\omega t).</span><p>The chain rule produces the angular speed. The minus sign in the induction law cancels the minus from differentiating cosine. Reversing the terminal labels would reverse the reported voltage.</p><div class=\"fl-lab\"></div>",
   "heading": "Choose an orientation and count the linked flux"
  },
  {
   "body": "<p>When <span class=\"fl-inline\">\\theta=0</span>, changing the angle slightly changes the cosine only to second order. At <span class=\"fl-inline\">\\theta=90^\\circ</span> the projected area changes rapidly and switches sign. Thus a large field threading the coil can coexist with a zero induced emf, and a zero instantaneous flux can coexist with a large emf.</p><p>For 100 turns, <span class=\"fl-inline\">A=0.01\\,\\mathrm{m^2}</span>, <span class=\"fl-inline\">B=0.5</span> T and <span class=\"fl-inline\">\\omega=50</span> rad/s, the peak voltage is 25 V. Doubling the speed doubles the amplitude and halves the duration of a cycle. The flux range is unchanged.</p>",
   "heading": "Explain the phase shift"
  },
  {
   "body": "<p>Connect a resistive load and ignore the coil’s inductance for this estimate. With <span class=\"fl-inline\">I=\\mathcal E/R</span>, the magnitude of the opposing torque at a given angle is <span class=\"fl-inline\">N|I|AB|\\sin\\theta|</span>. Multiplication by <span class=\"fl-inline\">\\omega</span> gives <span class=\"fl-inline\">I\\mathcal E=I^2R</span>. The negative sign of induction makes the electrical output cost mechanical work. In more complicated moving-contact circuits it is safest to trace the electric and magnetic forces around the actual conducting path.</p>",
   "heading": "Check the work needed to turn the coil"
  },
  {
   "body": "<p>Over a full revolution the average emf is zero. Does a resistor connected to the generator receive zero energy per cycle?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>No. The heating rate is <span class=\"fl-inline\">\\mathcal E^2/R</span>, which stays nonnegative. The mean of <span class=\"fl-inline\">\\sin^2</span> is one half, so the average power is <span class=\"fl-inline\">\\mathcal E_{\\max}^2/(2R)</span>. Both current and voltage reverse together.</p>"
  }
 ]
});
