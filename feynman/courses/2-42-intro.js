Feynman.add('2-42', 'intro', {
 "title": "Can you detect curvature without leaving a surface?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine a surveying team whose rulers can only lie along a surface. They cannot look at it from above. They can still test whether their geometry is Euclidean by measuring a circle. Walk a fixed distance from a point in every possible initial direction, following the straightest available paths. Then measure the length of the resulting boundary.</p>"
  },
  {
   "body": "<p>On a sphere of radius <span class=\"fl-inline\">R</span>, take the north pole as the center. Paths straight within the surface are geodesics, here arcs of great circles. Travel a distance <span class=\"fl-inline\">s</span> down any meridian. The angle at the center of the sphere is <span class=\"fl-inline\">\\theta=s/R</span>. Points at that common distance form a circle of latitude.</p><p>Use an outside drawing for the derivation. In a meridian cross section the horizontal radius of the latitude circle is <span class=\"fl-inline\">R\\sin\\theta</span>. The circumference measured along that circle is therefore</p><span class=\"fl-display\">C(s)=2\\pi R\\sin(s/R),\\qquad 0&lt;s&lt;\\pi R.</span><p>The surveyors only measure <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">C</span>. The external picture helped calculate a relation that can be tested entirely from within the surface.</p><div class=\"fl-lab\"></div>",
   "heading": "Define the radius using the surface"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">s=\\pi R/2</span> the team reaches the equator. Its circumference is <span class=\"fl-inline\">2\\pi R</span>, while a flat circle of the same measured radius would have circumference <span class=\"fl-inline\">\\pi^2R</span>. The ratio is <span class=\"fl-inline\">2/\\pi\\approx0.637</span>. Beyond the equator the measured circumference decreases even as the meridian distance increases.</p><p>For a small survey the difference is subtler. Expand <span class=\"fl-inline\">\\sin u=u-u^3/6+\\cdots</span> with <span class=\"fl-inline\">u=s/R</span> and divide by <span class=\"fl-inline\">2\\pi s</span>.</p><span class=\"fl-display\">\\frac{C(s)}{2\\pi s}=1-\\frac{s^2}{6R^2}+O\\left(\\frac{s^4}{R^4}\\right).</span><p>The leading departure from unity measures the Gaussian curvature <span class=\"fl-inline\">1/R^2</span> of a sphere. Shrinking the region makes the geometry increasingly close to the flat result. This explains how ordinary surveying can be locally accurate on a curved surface.</p>",
   "heading": "Compare with the flat prediction"
  },
  {
   "body": "<p>In spacetime the measurements involve clocks as well as rulers. A freely falling observer can eliminate uniform apparent gravity locally. Relative acceleration between nearby freely falling bodies, the tidal effect, can remain. This supplies a physical way to detect curvature over an extended region. The two-dimensional circle gives a geometric analogy for such comparisons, while spacetime requires a metric with a time direction.</p>",
   "heading": "Connect the measurement to gravity"
  },
  {
   "body": "<p>A sheet of paper is rolled into a cylinder without stretching. Must a sufficiently small circle drawn on it now have a circumference below <span class=\"fl-inline\">2\\pi s</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>No. Unroll a patch that fits without wrapping around the cylinder. All distances within it are preserved and the circle again lies in a flat plane. The cylinder bends in the surrounding space but has zero intrinsic Gaussian curvature. A sphere cannot be flattened in that way without distortion.</p>"
  }
 ]
});
