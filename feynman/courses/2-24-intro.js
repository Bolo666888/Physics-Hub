Feynman.add('2-24', 'intro', {
 "title": "Why does a hollow waveguide have a cutoff?",
 "model": true,
 "groups": [
  {
   "body": "<p>An empty metal tube can guide electromagnetic energy from one place to another. Unlike a two-conductor transmission line, an ordinary hollow rectangular guide cannot carry its lowest propagating mode down to arbitrarily low frequency. Part of the spatial variation is already fixed by the walls.</p>"
  },
  {
   "body": "<p>Take the guide along <span class=\"fl-inline\">z</span> with broad width <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">x</span>. In the lowest rectangular mode the electric field can point along <span class=\"fl-inline\">y</span> and vary across the width as <span class=\"fl-inline\">\\sin(\\pi x/a)</span>. This makes its tangential component vanish at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=a</span>. Allow a traveling factor <span class=\"fl-inline\">e^{i(k_z z-\\omega t)}</span> along the guide.</p><p>Put this field into the free-space wave equation. The <span class=\"fl-inline\">x</span> derivative supplies <span class=\"fl-inline\">-(\\pi/a)^2</span>, the <span class=\"fl-inline\">z</span> derivative supplies <span class=\"fl-inline\">-k_z^2</span>, and the second time derivative supplies <span class=\"fl-inline\">-\\omega^2</span>. Canceling the field gives</p><span class=\"fl-display\">k_z^2=\\frac{\\omega^2}{c^2}-\\left(\\frac{\\pi}{a}\\right)^2.</span><p>A propagating sinusoid needs real <span class=\"fl-inline\">k_z</span>. Its threshold is <span class=\"fl-inline\">\\omega_c=\\pi c/a</span>, or <span class=\"fl-inline\">f_c=c/(2a)</span>. Below it <span class=\"fl-inline\">k_z</span> is imaginary. The physically decaying solution in a long guide is evanescent.</p>",
   "heading": "Reserve room for the transverse pattern"
  },
  {
   "body": "<p>Above cutoff the frequency satisfies <span class=\"fl-inline\">\\omega^2=\\omega_c^2+c^2k_z^2</span>. A point of constant phase advances at speed <span class=\"fl-inline\">\\omega/k_z</span>. A narrow packet built from neighboring frequencies advances with group speed <span class=\"fl-inline\">d\\omega/dk_z</span>. Differentiate the squared relation to get <span class=\"fl-inline\">2\\omega\\,d\\omega=2c^2k_z\\,dk_z</span>.</p><span class=\"fl-display\">v_g=\\frac{c^2 k_z}{\\omega}=c\\sqrt{1-\\frac{\\omega_c^2}{\\omega^2}}</span><span class=\"fl-display\">v_{\\rm ph}=\\frac{\\omega}{k_z}=\\frac{c^2}{v_g}.</span><div class=\"fl-lab\"></div>",
   "heading": "Ask what is traveling"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">f=1.25f_c</span>, <span class=\"fl-inline\">v_g=0.6c</span> while <span class=\"fl-inline\">v_{\\rm ph}\\approx1.67c</span>. A phase crest is an intersection of the field pattern with the guide direction. It can move faster than light without sending energy or new information at that speed. In this lossless guide the energy transport speed is the group speed.</p><p>At cutoff the transverse standing wave uses the full available wavenumber. The axial wavenumber approaches zero, the axial wavelength diverges and the axial group speed goes to zero. The phase-speed expression has no finite value there.</p>",
   "heading": "Interpret the apparently high speed"
  },
  {
   "body": "<p>A guide is 3 cm wide and filled with vacuum. Can an ideal 4 GHz signal propagate in its lowest mode?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The cutoff is <span class=\"fl-inline\">c/(2a)\\approx3.0\\times10^8/0.06=5.0</span> GHz. At 4 GHz the axial wavenumber is imaginary. A field can penetrate a finite distance from the entrance, but a propagating mode cannot carry it through an indefinitely long uniform section.</p>"
  }
 ]
});
