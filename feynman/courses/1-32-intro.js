Feynman.add('1-32', 'intro', {
 "title": "Why is short-wavelength light scattered more strongly?",
 "model": true,
 "groups": [
  {
   "body": "<p>Illuminate a small bound charge with two beams of equal intensity, one red and one blue. If both frequencies are well below the charge’s resonance, the two displacements can have nearly equal amplitudes. Nevertheless the blue beam can produce a much stronger scattered wave. The distinction lies in the acceleration.</p>"
  },
  {
   "body": "<p>Use an oscillating electric field of amplitude <span class=\"fl-inline\">E_0</span> and frequency <span class=\"fl-inline\">\\omega</span>. For a bound charge <span class=\"fl-inline\">q</span>, mass <span class=\"fl-inline\">m</span> and natural frequency <span class=\"fl-inline\">\\omega_0</span>, the low-frequency, weak-damping limit of the forced oscillator gives</p><span class=\"fl-display\">X\\approx\\frac{qE_0}{m\\omega_0^2}.</span><p>In this limit the restoring force nearly balances the applied force throughout the cycle. There is very little frequency dependence in <span class=\"fl-inline\">X</span>. Equal incident intensities in the same medium give equal electric-field amplitudes.</p>",
   "heading": "Connect the drive to the displacement"
  },
  {
   "body": "<p>For a displacement <span class=\"fl-inline\">x=X\\cos\\omega t</span> the velocity is <span class=\"fl-inline\">-\\omega X\\sin\\omega t</span> and the acceleration is <span class=\"fl-inline\">-\\omega^2X\\cos\\omega t</span>. A far-away receiver in a fixed direction sees a radiation field proportional to the transverse acceleration divided by distance. For a fixed geometry,</p><span class=\"fl-display\">|E_{\\rm sc}|\\propto\\omega^2 |X|,\\qquad I_{\\rm sc}\\propto\\omega^4 |X|^2.</span><p>Since <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span> for vacuum wavelength <span class=\"fl-inline\">\\lambda</span>, and <span class=\"fl-inline\">X</span> is nearly unchanged, the scattered intensity follows the Rayleigh scaling <span class=\"fl-inline\">I_{\\rm sc}\\propto\\lambda^{-4}</span>. Each of the two derivatives contributes one frequency factor to the field. Squaring to get intensity doubles the exponent.</p><div class=\"fl-lab\"></div>",
   "heading": "Differentiate twice before comparing radiation"
  },
  {
   "body": "<p>Compare 450 nm with 650 nm for the same incident intensity. Their scattered-power ratio is <span class=\"fl-inline\">(650/450)^4\\approx4.35</span>. Out of the direct beam, an observer sees a strong contribution from the shorter wavelengths. Along a long path through the atmosphere, the beam that remains has lost more of that short-wavelength light.</p><p>The observed sky color also depends on the incident spectrum, absorption and the eye’s sensitivity. Large droplets scatter in a different regime because wave phase varies appreciably across them. The simple fourth-power law assumes a scatterer small compared with the wavelength and a response away from resonance.</p>",
   "heading": "Apply the rule with its assumptions"
  },
  {
   "body": "<p>A radiating charge loses energy. In a continuing oscillation the incident field must do positive average work to replenish it. A small phase lag from damping makes that possible. Even a charge with negligible nonradiative loss needs radiation damping for a consistent energy budget.</p>",
   "heading": "Where does the emitted energy come from?"
  },
  {
   "body": "<p>A student doubles the incident frequency and predicts four times as much scattered power. What quantity did they actually scale correctly?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>In the stated limit the acceleration amplitude and scattered field amplitude each grow by <span class=\"fl-inline\">2^2=4</span>. Power is proportional to the square of the field, so it grows by <span class=\"fl-inline\">4^2=16</span>. Check first that doubling the frequency still leaves the scatterer in the same regime.</p>"
  }
 ]
});
