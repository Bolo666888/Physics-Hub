Feynman.add('1-47', 'intro', {
 "title": "How does a sound wave move through air that stays in the room?",
 "model": true,
 "groups": [
  {
   "body": "<p>A pressure pulse crosses a room in a small fraction of a second. The air parcels near the source need move only a tiny distance. Each parcel compresses its neighbor and is in turn pushed back. To predict the speed of the disturbance, combine the inertia of the air with its resistance to compression.</p>"
  },
  {
   "body": "<p>Label a parcel by its equilibrium coordinate <span class=\"fl-inline\">x</span> and write its longitudinal displacement as <span class=\"fl-inline\">\\xi(x,t)</span>. A thin slice from <span class=\"fl-inline\">x</span> to <span class=\"fl-inline\">x+dx</span> changes length by <span class=\"fl-inline\">\\xi(x+dx,t)-\\xi(x,t)</span>. Dividing by its original length gives the fractional expansion <span class=\"fl-inline\">\\partial\\xi/\\partial x</span>.</p><p>For small disturbances the bulk modulus <span class=\"fl-inline\">B</span> relates pressure change <span class=\"fl-inline\">p'</span> to fractional volume change. With constant tube area the volume fraction equals the length fraction. Increased volume lowers pressure, so</p><span class=\"fl-display\">p'=-B\\frac{\\partial\\xi}{\\partial x}.</span><p>A region where displacement decreases along the tube has its neighboring parcels crowded together. This is where pressure rises.</p>",
   "heading": "Turn displacement into a pressure change"
  },
  {
   "body": "<p>Pressure on the left face pushes right and pressure on the right face pushes left. With area <span class=\"fl-inline\">A</span> the net force is approximately <span class=\"fl-inline\">-A\\,dx\\,\\partial p'/\\partial x</span>. The mass is <span class=\"fl-inline\">\\rho_0 A\\,dx</span> to first order. Cancel the common volume and substitute the pressure relation.</p><span class=\"fl-display\">\\rho_0\\frac{\\partial^2\\xi}{\\partial t^2}=-\\frac{\\partial p'}{\\partial x}=B\\frac{\\partial^2\\xi}{\\partial x^2}.</span><p>This is the wave equation. A shape <span class=\"fl-inline\">\\xi=f(x-ct)</span> has second time derivative <span class=\"fl-inline\">c^2f''</span> and second space derivative <span class=\"fl-inline\">f''</span>. It solves the equation when</p><span class=\"fl-display\">c=\\sqrt{\\frac B{\\rho_0}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Apply Newton’s law to the same slice"
  },
  {
   "body": "<p>At 500 Hz a wave traveling at 340 m/s has wavelength 0.68 m. In one period the pressure pattern travels that distance while a marked parcel completes a small back-and-forth excursion. For sinusoidal displacement <span class=\"fl-inline\">\\xi=\\xi_0\\cos(kx-\\omega t)</span> the excess pressure is <span class=\"fl-inline\">Bk\\xi_0\\sin(kx-\\omega t)</span>. A pressure crest occurs where the displacement changes most steeply downward with position.</p><p>Ordinary sound compressions are often fast enough that little heat passes between neighboring regions during a cycle. The relevant gas stiffness is then the adiabatic bulk modulus. Strong shocks and very large displacements require more than this linear treatment.</p>",
   "heading": "Distinguish the moving pattern from a moving parcel"
  },
  {
   "body": "<p>If a medium has four times the bulk modulus and twice the density of another, what happens to the wave speed at the same frequency?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The ratio <span class=\"fl-inline\">B/\\rho_0</span> doubles. Its square root grows by <span class=\"fl-inline\">\\sqrt2</span>, so the sound speed and the wavelength at fixed frequency both increase by that factor.</p>"
  }
 ]
});
