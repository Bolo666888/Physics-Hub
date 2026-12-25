Feynman.add('2-37', 'intro', {
 "title": "How can a magnetic loop measure energy loss?",
 "model": true,
 "groups": [
  {
   "body": "<p>Drive a magnetic core through one full cycle of increasing and decreasing field. When you plot the flux density <span class=\"fl-inline\">B</span> against the applied magnetic field strength <span class=\"fl-inline\">H</span>, the return trace can follow a different route. The field at a given instant depends on the material’s history. The area enclosed by the loop has a measurable meaning in joules per cubic meter.</p>"
  },
  {
   "body": "<p>Picture a thin toroidal core of cross-sectional area <span class=\"fl-inline\">A</span> and magnetic path length <span class=\"fl-inline\">\\ell</span>, wound with <span class=\"fl-inline\">N</span> turns. Treat the fields as uniform. A current <span class=\"fl-inline\">I</span> gives <span class=\"fl-inline\">H\\ell\\approx NI</span>. The linked flux is approximately <span class=\"fl-inline\">NAB</span>. To balance the induced emf, the source supplies voltage <span class=\"fl-inline\">V=NA\\,dB/dt</span> in the passive sign convention. Ignore winding resistance for now.</p><p>Multiply by the current to get the electrical input power associated with the changing field.</p><span class=\"fl-display\">VI=\\frac{H\\ell}{N}NA\\frac{dB}{dt}=A\\ell H\\frac{dB}{dt}.</span><p>Divide by the core volume <span class=\"fl-inline\">A\\ell</span> and multiply by <span class=\"fl-inline\">dt</span>. The incremental work per volume is <span class=\"fl-inline\">H\\,dB</span>. During a full cycle the stored state returns to its starting value, so the unrecovered work per volume is</p><span class=\"fl-display\">w_{\\rm loss}=\\oint H\\,dB.</span>",
   "heading": "Measure the work through a coil"
  },
  {
   "body": "<p>In the model, let the drive be <span class=\"fl-inline\">H=H_0\\cos\\theta</span> and the response be <span class=\"fl-inline\">B=B_1\\cos\\theta+B_2\\sin\\theta</span>. The second term represents lag. Differentiate <span class=\"fl-inline\">B</span> and integrate over a full turn.</p><span class=\"fl-display\">w_{\\rm loss}=H_0\\int_0^{2\\pi}\\cos\\theta\\,(-B_1\\sin\\theta+B_2\\cos\\theta)\\,d\\theta.</span><p>The sine-cosine term averages to zero. The squared cosine integrates to <span class=\"fl-inline\">\\pi</span>, leaving <span class=\"fl-inline\">\\pi H_0B_2</span>. That is the geometric area of the ellipse with the stated orientation.</p><div class=\"fl-lab\"></div>",
   "heading": "Compute one loop rather than guessing from its shape"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">H_0=100</span> A/m and <span class=\"fl-inline\">B_2=0.30</span> T the cycle loss is about 94.2 J/m³. A core of volume <span class=\"fl-inline\">10^{-4}\\,\\mathrm{m^3}</span> repeating that loop 50 times per second dissipates about 0.47 W. A real loop may be far from elliptical. Domain wall pinning, magnetization changes and eddy currents can contribute, and the measured area can change with drive frequency.</p>",
   "heading": "Relate one cycle to a warm core"
  },
  {
   "body": "<p>The peak drive stays fixed and the measured loop area halves. If the frequency triples, what happens to average loss power in the same core?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Average power equals cycle loss per volume times volume times frequency. The factor is <span class=\"fl-inline\">\\tfrac12\\times3=1.5</span>. A smaller loss per cycle can still produce more heating per second.</p>"
  }
 ]
});
