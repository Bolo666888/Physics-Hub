Feynman.add('2-22', 'intro', {
 "title": "Why can a coil and capacitor cancel each other?",
 "model": true,
 "groups": [
  {
   "body": "<p>A resistor, an inductor and a capacitor are connected in series to a sinusoidal supply. Each component carries the same current. At one particular frequency, the current can be just as large as it would be through the resistor alone. To see how, add the voltages at the same instant, keeping track of their phases.</p>"
  },
  {
   "body": "<p>Represent the current by the real part of <span class=\"fl-inline\">\\tilde I e^{i\\omega t}</span>. A time derivative multiplies a complex amplitude by <span class=\"fl-inline\">i\\omega</span>, which turns its phase forward by a quarter cycle.</p><p>The resistor has <span class=\"fl-inline\">V_R=RI</span>. The inductor has <span class=\"fl-inline\">V_L=L\\,dI/dt</span>, so its voltage leads the current. A capacitor obeys <span class=\"fl-inline\">I=C\\,dV_C/dt</span>, so solving for its voltage requires division by <span class=\"fl-inline\">i\\omega C</span>. Since <span class=\"fl-inline\">1/i=-i</span>, that voltage lags the current.</p><span class=\"fl-display\">\\tilde V_R=R\\tilde I,\\quad \\tilde V_L=i\\omega L\\tilde I,\\quad \\tilde V_C=-\\frac{i}{\\omega C}\\tilde I.</span>",
   "heading": "Use the current as a reference"
  },
  {
   "body": "<p>The voltage around the loop must balance. Factor out the shared current. The remaining complex ratio is the impedance <span class=\"fl-inline\">Z</span>. Its imaginary part <span class=\"fl-inline\">X</span> is called the reactance.</p><span class=\"fl-display\">Z=\\frac{\\tilde V}{\\tilde I}=R+i\\left(\\omega L-\\frac1{\\omega C}\\right)=R+iX.</span><p>The real and imaginary components are perpendicular on a complex plane. The impedance magnitude is <span class=\"fl-inline\">\\sqrt{R^2+X^2}</span>. Dividing the source voltage by that magnitude gives the current magnitude using either peak values throughout or rms values throughout.</p><span class=\"fl-display\">I_{\\rm rms}=\\frac{V_{\\rm rms}}{\\sqrt{R^2+X^2}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Add complex amplitudes before taking a magnitude"
  },
  {
   "body": "<p>The magnitude is greatest when the two reactive terms cancel, giving <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span>. With <span class=\"fl-inline\">L=0.10</span> H and <span class=\"fl-inline\">C=10\\,\\mu\\mathrm F</span>, this is 1000 rad/s. At 10 V rms and <span class=\"fl-inline\">R=20\\,\\Omega</span>, the current is 0.50 A rms.</p><p>Each reactive component then has 50 V rms across it. Those voltages point in opposite directions in the complex plane. The electric and magnetic fields store and release energy, while the resistor continually dissipates it. Its mean power is <span class=\"fl-inline\">I_{\\rm rms}^2R=5</span> W. This ideal steady-state calculation assumes negligible stray coupling and no initial transient.</p>",
   "heading": "Locate the maximum and check the power"
  },
  {
   "body": "<p>Double the resistance while driving exactly at the original resonant frequency with the same voltage. Does the resonant frequency change, and what happens to average power?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The cancellation condition involves only <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C</span>, so the frequency stays fixed. Current halves to 0.25 A. Power becomes <span class=\"fl-inline\">(0.25)^2(40)=2.5</span> W. On resonance this is also <span class=\"fl-inline\">V_{\\rm rms}^2/R</span>.</p>"
  }
 ]
});
