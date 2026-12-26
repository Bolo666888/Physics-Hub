Feynman.add('2-21', 'intro', {
 "title": "Which instant of a changing source do we see?",
 "model": true,
 "groups": [
  {
   "body": "<p>An antenna’s charge and current change rapidly. A detector several wavelengths away records the effect later. To predict the signal at a chosen observation time, we must work backward from the detector to the earlier source event whose disturbance can just reach it.</p>"
  },
  {
   "body": "<p>Place a stationary localized source at the origin. A disturbance emitted at time <span class=\"fl-inline\">t_r</span> has to cover distance <span class=\"fl-inline\">r</span> at speed <span class=\"fl-inline\">c</span> to reach the detector at time <span class=\"fl-inline\">t</span>. Solving <span class=\"fl-inline\">r=c(t-t_r)</span> gives</p><span class=\"fl-display\">t_r=t-\\frac rc.</span><p>The delay also follows from the wave equation. Outside a spherically symmetric scalar source, the radial wave equation contains a geometric term from the changing area of spherical shells.</p><span class=\"fl-display\">\\frac{\\partial^2\\psi}{\\partial r^2}+\\frac2r\\frac{\\partial\\psi}{\\partial r}=\\frac1{c^2}\\frac{\\partial^2\\psi}{\\partial t^2}.</span><p>Set <span class=\"fl-inline\">u=r\\psi</span>. Differentiating twice gives <span class=\"fl-inline\">u_{rr}=r\\psi_{rr}+2\\psi_r</span>. Multiply the original equation by <span class=\"fl-inline\">r</span> to obtain the one-dimensional wave equation for <span class=\"fl-inline\">u</span>. Its outward solution is <span class=\"fl-inline\">u=f(t-r/c)</span>, hence <span class=\"fl-inline\">\\psi=f(t-r/c)/r</span>. The <span class=\"fl-inline\">1/r</span> factor describes spreading while the argument accounts for delay.</p><div class=\"fl-lab\"></div>",
   "heading": "Identify the retarded time"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">f(t)=\\cos\\omega t</span> the receiver measures a phase retarded by <span class=\"fl-inline\">\\omega r/c=2\\pi r/\\lambda</span>. A 100 MHz signal has period 10 ns and wavelength about 3 m. A receiver 0.75 m away sees the source waveform a quarter cycle late. The figure scales out the amplitude change so the delay can be read on its own.</p>",
   "heading": "Calculate the phase lag"
  },
  {
   "body": "<p>In the Lorenz gauge, the retarded electric scalar potential of a continuous charge distribution can be constructed by adding contributions from each source element at its own distance <span class=\"fl-inline\">R=|\\mathbf r-\\mathbf r'|</span>.</p><span class=\"fl-display\">\\phi(\\mathbf r,t)=\\frac1{4\\pi\\epsilon_0}\\int\\frac{\\rho(\\mathbf r',t-R/c)}{R}\\,d^3r'.</span><p>The vector potential uses the corresponding retarded current. Both are needed for the full electric field. The spherical scalar solution illustrates the timing rule. Actual dipole radiation has direction-dependent amplitudes and also near-field terms.</p>",
   "heading": "Build a field from many small sources"
  },
  {
   "body": "<p>Two receivers on the same ray are separated by exactly one wavelength and see identical phases of a steady sinusoid. Does that establish zero propagation time?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Their delays differ by one full period. A steady sinusoid repeats after that interval, so phase alone cannot distinguish it from zero delay. A pulse with a recognizable onset would reach the farther receiver one period later.</p>"
  }
 ]
});
