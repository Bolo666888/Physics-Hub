Feynman.add('2-20', 'intro', {
 "title": "How can an electromagnetic wave travel through empty space?",
 "model": true,
 "groups": [
  {
   "body": "<p>A changing magnetic field is associated with a circulating electric field. Maxwell’s displacement-current term makes the converse possible in empty space. We can combine the two curl equations to find a wave that needs no charges or currents along its route.</p>"
  },
  {
   "body": "<p>Take an electric field <span class=\"fl-inline\">E_y(x,t)</span> along <span class=\"fl-inline\">y</span> and a magnetic field <span class=\"fl-inline\">B_z(x,t)</span> along <span class=\"fl-inline\">z</span>. Each varies only with <span class=\"fl-inline\">x</span> and time. Their divergences vanish automatically because the field components have no dependence on their own coordinate. The remaining vacuum equations reduce to</p><span class=\"fl-display\">\\frac{\\partial E_y}{\\partial x}=-\\frac{\\partial B_z}{\\partial t},\\qquad \\frac{\\partial B_z}{\\partial x}=-\\mu_0\\epsilon_0\\frac{\\partial E_y}{\\partial t}.</span><p>The second minus sign comes from the <span class=\"fl-inline\">y</span> component of the curl of <span class=\"fl-inline\">\\mathbf B</span>. Keeping the signs straight will determine which way the wave travels.</p>",
   "heading": "Choose one simple geometry"
  },
  {
   "body": "<p>Differentiate the first equation with respect to <span class=\"fl-inline\">x</span>. Exchange the order of the mixed derivatives for a smooth field and substitute the second equation.</p><span class=\"fl-display\">\\frac{\\partial^2E_y}{\\partial x^2}=-\\frac{\\partial}{\\partial t}\\frac{\\partial B_z}{\\partial x}=\\mu_0\\epsilon_0\\frac{\\partial^2 E_y}{\\partial t^2}.</span><p>A traveling profile <span class=\"fl-inline\">E_y=f(x-ct)</span> acquires a factor <span class=\"fl-inline\">c^2</span> under two time derivatives relative to two space derivatives. The equation therefore requires <span class=\"fl-inline\">c=1/\\sqrt{\\mu_0\\epsilon_0}</span>. The electromagnetic constants predict the vacuum speed of light.</p><div class=\"fl-lab\"></div>",
   "heading": "Eliminate one of the fields"
  },
  {
   "body": "<p>For a right-moving profile let <span class=\"fl-inline\">B_z=g(x-ct)</span>. The first curl equation gives <span class=\"fl-inline\">f'=cg'</span>. Integrate and omit any extra static field. Then <span class=\"fl-inline\">B_z=E_y/c</span>. A peak electric field of 300 V/m accompanies a peak magnetic field of about 1 μT. The crests occur together.</p><p>For leftward travel the argument changes to <span class=\"fl-inline\">x+ct</span>. The time derivative changes sign relative to the spatial derivative, giving <span class=\"fl-inline\">B_z=-E_y/c</span>. The propagation direction agrees with the direction of <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> in both cases. A snapshot of the electric field alone cannot resolve that sign.</p>",
   "heading": "Put the magnetic field back"
  },
  {
   "body": "<p>Two identical waves travel in opposite directions. At a point their electric fields are equal and both point along positive <span class=\"fl-inline\">y</span>. What is the total magnetic field there?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The right-moving wave has <span class=\"fl-inline\">B_z=E_y/c</span> and the left-moving one has <span class=\"fl-inline\">B_z=-E_y/c</span>. The magnetic fields cancel while the electric fields add. The simple magnitude rule for a single traveling wave need not hold for a superposition.</p>"
  }
 ]
});
