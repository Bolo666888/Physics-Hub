Feynman.add('2-13', 'intro', {
 "title": "What does a magnetic field circle around?",
 "model": true,
 "groups": [
  {
   "body": "<p>A compass placed beside a long straight wire turns when current flows. Put it on the opposite side and it turns the other way. The magnetic field forms circles around the wire. Increasing the radius of a circle makes the local field weaker, yet a certain measurement around the whole circle stays unchanged.</p>"
  },
  {
   "body": "<p>Treat a long straight wire as infinite and take a steady current <span class=\"fl-inline\">I</span> along its axis. Cylindrical symmetry and the magnetic field direction given by the right-hand rule make the field tangent to circles centered on the axis. At fixed radius <span class=\"fl-inline\">r</span> the magnitude is constant around each circle.</p><p>For steady currents, Ampère’s law relates a line integral of the magnetic field around a closed path to current crossing a spanning surface. Orient the path counterclockwise as seen on the page, so positive current points out of the page.</p><span class=\"fl-display\">\\oint\\mathbf B\\cdot d\\boldsymbol\\ell=\\mu_0 I_{\\rm enclosed}.</span><p>On the chosen circle, the tangential component <span class=\"fl-inline\">B_\\phi</span> has the same signed value all the way around. Pull it out of the integral. What remains is the path length <span class=\"fl-inline\">2\\pi r</span>.</p><span class=\"fl-display\">B_\\phi(2\\pi r)=\\mu_0 I,\\qquad B_\\phi=\\frac{\\mu_0 I}{2\\pi r}.</span><div class=\"fl-lab\"></div>",
   "heading": "Choose a path that follows the field"
  },
  {
   "body": "<p>With 6 A in the wire, a probe 3 cm from the axis measures about <span class=\"fl-inline\">40\\,\\mu\\mathrm T</span>. Doubling the distance reduces the reading to <span class=\"fl-inline\">20\\,\\mu\\mathrm T</span>. The path length doubles at the same time. The circulation stays at about <span class=\"fl-inline\">7.54\\,\\mu\\mathrm{T\\,m}</span>.</p><p>For a path displaced so that the wire lies outside it, the enclosed current is zero. The line integral then vanishes even though the field need not vanish anywhere along that path. The tangential contributions cancel. Symmetry was what allowed one local field value to stand for the whole integral in the first calculation.</p>",
   "heading": "Separate a local reading from a loop reading"
  },
  {
   "body": "<p>Suppose a wire of radius <span class=\"fl-inline\">a</span> carries a uniform current density. At <span class=\"fl-inline\">r&lt;a</span> the enclosed current is <span class=\"fl-inline\">I r^2/a^2</span>. Ampère’s law then gives <span class=\"fl-inline\">B_\\phi=\\mu_0 I r/(2\\pi a^2)</span>, which vanishes smoothly at the axis. The external <span class=\"fl-inline\">1/r</span> law cannot be extended through the material without changing the enclosed current.</p>",
   "heading": "Try a path inside a thick conductor"
  },
  {
   "body": "<p>A loop encloses two wires, one carrying 5 A out of the page and one carrying 2 A into it. What can you infer from Ampère’s law alone?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>For a counterclockwise loop the signed enclosed current is 3 A, so the circulation is <span class=\"fl-inline\">3\\mu_0</span> in SI units. The two-wire arrangement usually lacks circular symmetry. A single value of the local field cannot be deduced by dividing by the circumference.</p>"
  }
 ]
});
