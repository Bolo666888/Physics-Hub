Feynman.add('1-35', 'lessons', [
 {
  "id": "1",
  "title": "The human eye",
  "page": 5,
  "groups": [
   {
    "body": "<p>Light first encounters the cornea. Refraction at the curved air-cornea boundary supplies most of the eye's optical power. The crystalline lens provides adjustable fine focusing, the iris controls pupil size, and the transparent media deliver an inverted image to the retina. These facts are optical, but an optical image is not yet a visual experience. The retina is living neural tissue that samples, combines, and compresses the image before signals ever leave through the optic nerve.</p><p>The retina is not uniform. Near the center of gaze is the macula, whose central pit is the fovea. Closely packed cones, small receptive fields, and a high allocation of later neural resources support fine spatial vision there. In ordinary daylight we turn our eyes so that a detail of interest lands on the fovea. Farther from the center, rods become much more important. Peripheral vision has poorer spatial acuity and poorer color discrimination, yet it can be highly sensitive to faint light and motion.</p><p>At the optic disc, ganglion-cell axons leave the eye and blood vessels enter. There are no photoreceptors in that region, so it creates a blind spot. We rarely notice it because the blind spots of the two eyes do not coincide and because neural inference fills an unmeasured region using surrounding structure. Filling-in is not evidence that light was detected there; it is evidence that perception is an inference from incomplete samples.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-05-12.webp\" alt=\"The eye maps an angular scene onto a curved retinal image · lens · retina\"></button><figcaption>Optical path, fovea, rod-rich periphery, optic disc, and retinal processing layers in one map.</figcaption></figure>",
    "heading": "From an optical image to a neural representation",
    "major": true
   },
   {
    "body": "<p>Rods and cones are photoreceptors. Rods provide exceptionally sensitive vision at low light but do not, by themselves, support ordinary trichromatic color discrimination. Cones operate best at higher light levels and occur in three spectral classes in a typical trichromatic observer. Calling them simply red, green, and blue cones is convenient but misleading: their sensitivity curves are broad and overlap, and the long-wavelength cone does not respond only to red.</p><p>Photoreceptors do not each run an independent wire to the brain. Signals pass through bipolar cells to ganglion cells, while horizontal and amacrine cells supply lateral and temporal interactions. A ganglion-cell output is therefore a processed statement about a neighborhood, not a raw photon counter for one retinal point. This is the chapter's first major methodological lesson: interpreting appearance requires knowing both the input and the transformation applied to it.</p>",
    "heading": "Receptors and circuits",
    "major": true
   },
   {
    "body": "<p>Suppose a dark-adapted observer barely fails to see a faint star while staring directly at it. Moving gaze slightly to the side can place the star's image on a rod-rich region rather than the rod-poor central fovea. The star may then become visible. This does not mean that the star brightened or moved. The stimulus at the cornea is essentially unchanged; the sampling detector changed.</p>",
    "heading": "Worked Example 1 - Locating a faint star",
    "kind": "example"
   },
   {
    "body": "<p>Why is a missing object at the blind spot not evidence of destructive interference?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>The blind spot is where the optic nerve leaves the eye. A small image falling there has no photoreceptors to register it. Shifting your gaze moves the image onto active receptors and makes it visible again, even with the same illumination. Destructive interference would require a relation between optical phases.</p>"
   },
   {
    "body": "<p>Keep four quantities separate in every vision problem:</p><ul><li><b>Radiometric input:</b> physical optical power as a function of wavelength, position, and time.</li><li><b>Receptor excitations:</b> weighted integrals of that spectrum through receptor sensitivities.</li><li><b>Neural representation:</b> combinations, contrasts, adaptation, and temporal filtering.</li><li><b>Reported appearance:</b> a judgment such as same color, brighter, bluer, or more saturated.</li></ul><p>Two experiments can share the same radiometric input and differ in appearance because adaptation or context differs. Conversely, two different spectra can produce the same receptor excitations and therefore match. Confusing these levels is the source of most color-vision misconceptions.</p>",
    "heading": "A measurement ledger",
    "major": true
   },
   {
    "heading": "Worked Example 1A · Moving a star image across the retina",
    "kind": "example",
    "body": "<p>A model eye has an effective distance of <span class=\"fl-inline\">17\\,\\mathrm{mm}</span> from its nodal point to a locally flat retina. By how much does the image of a distant star move when the direction of gaze changes by <span class=\"fl-inline\">5^\\circ</span> from direct fixation?</p><p><b>Solution.</b> In the eye's coordinates the new line of sight to the star is inclined by <span class=\"fl-inline\">5^\\circ</span>. Trace the ray through the nodal point to the retinal plane. The magnitude of the displacement is the opposite side of a right triangle,</p><span class=\"fl-display\">|x|=f\\tan\\theta=(17\\,\\mathrm{mm})\\tan5^\\circ\\approx1.49\\,\\mathrm{mm}.</span><p>In radians the angle is about <span class=\"fl-inline\">0.0873</span>, so <span class=\"fl-inline\">f\\theta\\approx1.48\\,\\mathrm{mm}</span> is a good check. Light from the same star now reaches a different retinal region. Geometry predicts the shift. Predicting detectability also requires receptor sensitivity and adaptation.</p>"
   },
   {
    "heading": "Self-check · A change of fixation",
    "kind": "check",
    "body": "<p>In the same <span class=\"fl-inline\">17\\,\\mathrm{mm}</span> model, a point image lies <span class=\"fl-inline\">0.85\\,\\mathrm{mm}</span> from the center of the retinal plane. Estimate its angular offset. Does this distance alone establish that the image falls on the blind spot?</p>",
    "answer": "<p>The ratio of the opposite side to the adjacent side is <span class=\"fl-inline\">0.85/17=0.050</span>. Thus</p><span class=\"fl-display\">\\theta=\\arctan(0.050)\\approx0.050\\,\\mathrm{rad}\\approx2.86^\\circ.</span><p>The distance specifies a ring of possible image positions. To test for the blind spot we need the direction of the offset and the location and extent of the optic disc in that eye.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Color depends on intensity",
  "page": 6,
  "groups": [
   {
    "body": "<p>Bright-light, cone-dominated vision is called photopic. Very dim, rod-dominated vision is scotopic. Between them lies mesopic vision, where rods and cones both contribute. These are regimes rather than perfectly sharp switches. Adaptation changes gain, pigment availability, pupil size, and network response over multiple time scales.</p><p>When a person walks from bright daylight into a dark room, cone sensitivity adjusts relatively quickly, while rod sensitivity continues improving for many minutes. At sufficiently low intensity, color fades because one dominant rod channel cannot supply three independent spectral comparisons. Spatial detail also worsens because many rod signals converge onto later neurons. Sensitivity increases at the cost of detail and color.</p><p>Human visual sensitivity spans an enormous range, but no single receptor operates linearly over all of it. Pupil changes contribute only a modest part of the total range. Receptor adaptation and neural gain control do most of the work. It is therefore unsafe to infer equal physical intensity from equal apparent brightness unless the adaptation state and spectrum are specified.</p>",
    "heading": "Photopic, scotopic, and mesopic regimes",
    "major": true
   },
   {
    "body": "<p>Photopic luminous sensitivity peaks near <i>555 nm</i> for the standard observer, whereas the standard scotopic curve peaks near <i>507 nm</i>. The entire curve shifts toward shorter wavelengths in rod-dominated conditions. This change is called the Purkinje shift. A blue-green surface that seems darker than a red surface in daylight can become relatively brighter at dusk. Deep red light may remain visible to cones at adequate intensity while producing little rod response.</p><p>The point is comparative. The surface spectra have not necessarily changed. The detector weighting has changed. If <i>S(λ)</i> is the spectral power reaching the eye and <i>V(λ)</i> is a sensitivity function, a simplified weighted response is</p><span class=\"fl-display\">R=K\\int S(\\lambda )V(\\lambda )\\,d\\lambda</span><p>where <i>K</i> is a scale factor. Replacing the photopic <i>V(λ)</i> by the scotopic <i>V'(λ)</i> can reverse the ordering of two responses.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-07-17.webp\" alt=\"Perceived color can change as intensity changes · wavelength · response · dim medium bright\"></button><figcaption>Photopic and scotopic sensitivity curves show the Purkinje shift and deep-red rod insensitivity.</figcaption></figure>",
    "heading": "Spectral sensitivity and the Purkinje shift",
    "major": true
   },
   {
    "body": "<p>Lamp A delivers <span class=\"fl-inline\">2.0</span> radiometric units at <span class=\"fl-inline\">650\\ \\mathrm{nm}</span> and lamp B delivers <span class=\"fl-inline\">1.0</span> at <span class=\"fl-inline\">510\\ \\mathrm{nm}</span>. For these narrow lines, the spectral integral reduces to each lamp's power times the sensitivity at its wavelength. A common scale factor cancels when comparing the lamps. Use illustrative photopic weights <span class=\"fl-inline\">V(650)=0.10</span> and <span class=\"fl-inline\">V(510)=0.50</span>.</p><span class=\"fl-display\">R_A=2.0(0.10)=0.20,\\quad  R_B=1.0(0.50)=0.50</span><p>For a rod-dominated comparison, use illustrative scotopic weights <span class=\"fl-inline\">V'(650)=0.001</span> and <span class=\"fl-inline\">V'(510)=0.99</span>. The radiometric power ratio stays the same.</p><span class=\"fl-display\">R'_A=0.002,\\quad  R'_B=0.99</span><p>The response ratio <span class=\"fl-inline\">R_B/R_A</span> rises from <span class=\"fl-inline\">2.5</span> to <span class=\"fl-inline\">495</span>. B leads in both cases. These numbers illustrate an increase in relative contrast rather than a reversal of order. They are model weights chosen for the calculation.</p>",
    "heading": "Worked Example 2 - A two-line dusk comparison",
    "kind": "example"
   },
   {
    "body": "<p>The central fovea is cone rich and essentially rod free at its very center. Hence a faint star can disappear when fixated and reappear with averted vision. Conversely, an object can be detected in the periphery before its color can be named. Peripheral circuits also favor change and motion signals, helping an unexpected moving object attract a saccade toward the fovea.</p>",
    "heading": "Spatial consequences",
    "major": true
   },
   {
    "body": "<p>Use the weights from Worked Example 2 to compare a red display and a blue-green display adjusted to the <b>same photopic response</b>. Take the blue-green power as one unit. How much red power is needed, and what does the model then predict for the rod-weighted responses?</p><p><b>Solution.</b> Match the cone-weighted readings first. The red power <span class=\"fl-inline\">P_R</span> must satisfy <span class=\"fl-inline\">0.10P_R=0.50(1)</span>, giving <span class=\"fl-inline\">P_R=5</span>. Now switch to the rod weights without changing either power.</p><span class=\"fl-display\">R'_R=5(0.001)=0.005,\\qquad R'_B=1(0.99)=0.99.</span><p>The red display gives about <span class=\"fl-inline\">1/198</span> of the blue-green rod-weighted response in this simplified comparison. This is a relative sensitivity estimate. It does not quantify bleaching or a recovery time. A bright or prolonged exposure can still affect adaptation, so the wavelength alone cannot guarantee preservation of night vision.</p>",
    "heading": "Worked Example 3 - Why a red flashlight preserves night vision imperfectly",
    "kind": "example"
   },
   {
    "body": "<p>At dusk, does a red flower physically lose red photons?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Not necessarily. Its appearance changes because the observer moves toward a different spectral weighting and because cone signals become too weak for stable chromatic discrimination.</p>"
   },
   {
    "heading": "Self-check · When the lamp ranking reverses",
    "kind": "check",
    "body": "<p>Keep the blue-green lamp at one radiometric unit. In the same model, what range of red power makes red lead in the photopic comparison but blue-green lead in the scotopic comparison? Test a red power of ten units.</p>",
    "answer": "<p>A photopic lead requires <span class=\"fl-inline\">0.10P_R&gt;0.50</span>, while a scotopic deficit requires <span class=\"fl-inline\">0.001P_R&lt;0.99</span>. Both hold for</p><span class=\"fl-display\">5&lt;P_R&lt;990.</span><p>At ten units the red and blue-green photopic responses are <span class=\"fl-inline\">1.0</span> and <span class=\"fl-inline\">0.50</span>. The rod-weighted responses are <span class=\"fl-inline\">0.010</span> and <span class=\"fl-inline\">0.99</span>, respectively. At either endpoint one of the two comparisons is a tie.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Measuring the color sensation",
  "page": 8,
  "groups": [
   {
    "body": "<p>A spectral power distribution <i>S(λ)</i> is a physical function with, in principle, infinitely many degrees of freedom. A color match for a typical observer under fixed conditions requires only three independent numbers. Therefore many distinct spectra must collapse to the same visual match. Such spectra are called metamers.</p><p>This is not a claim that the spectra are physically identical. A spectrometer can distinguish metamers. A different observer, a changed adaptation state, a larger visual field, or a nonlinear material placed in the beams may also break the match. Metamerism means indistinguishable in the stated visual matching experiment.</p>",
    "heading": "Spectrum is not color",
    "major": true
   },
   {
    "body": "<p>A null experiment asks when two sides become indistinguishable. The observer need not assign an absolute numerical value to yellow or decide whether another person has the same private sensation. Instead, the observer adjusts known primary lights until a test patch matches a comparison patch. Null judgments are often more reproducible than magnitude estimates because the endpoint is equality.</p><p>Let <i>A,B,C</i> be three primary lights and let (a,b,c) be adjustable amounts. A match to test light <i>X</i> is written</p><span class=\"fl-display\">X\\sim aA+bB+cC</span><p>The symbol <i>~</i> is preferable to ordinary physical equality: it means visual equivalence for a declared observer and viewing condition. If a fixed set of conditions is understood, one may use an equals sign as shorthand.</p><p>Color matching obeys approximate linear laws in its standard operating range. If <i>X~ Y</i>, then adding the same light <i>Z</i> to both fields preserves the match:</p><span class=\"fl-display\">X+Z\\sim Y+Z</span><p>Scaling both matched fields by the same positive factor also preserves the chromatic match over a suitable range:</p><span class=\"fl-display\">kX\\sim kY,\\quad  k&gt;0</span><p>These laws support vector algebra. They are empirical regularities, not deductions from the word color. They can fail or require qualification at extreme intensities, across different adaptation states, or when spatial and temporal context changes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-09-21.webp\" alt=\"Three primary settings can match a test color · primary R · primary G · primary B · add · three settings · match · same sensation\"></button><figcaption>A matching field shows three adjustable primaries, a test spectrum, and an operational negative coefficient.</figcaption></figure>",
    "heading": "The eye as a null instrument",
    "major": true
   },
   {
    "body": "<p>Sometimes no nonnegative mixture of the chosen primaries matches a saturated test. The experimenter then adds one primary to the test side. If</p><span class=\"fl-display\">X+aA\\sim bB+cC</span><p>the same relation is recorded algebraically as</p><span class=\"fl-display\">X\\sim-aA+bB+cC</span><p>No apparatus emits negative light. The minus sign records which side of the comparison received a real positive beam. This operational interpretation makes arbitrary linearly independent primaries possible, even when some coefficients are negative.</p><p>There is no unique fundamental set of display primaries. If two triples are related by an invertible linear transformation, either can coordinatize the same three-dimensional matching space. Practical red, green, and blue primaries are chosen because they produce a useful positive gamut, because emitters exist, and because engineering standards require reproducibility-not because each primary maps one-to-one to one cone class.</p>",
    "heading": "Negative coefficients and nonunique primaries",
    "major": true
   },
   {
    "body": "<p>In a chosen basis, suppose <i>X~(0.20,0.50,0.10)</i> and <i>Y~(0.30,0.10,0.40)</i>, where the ordered triples give primary amounts. Additive mixture gives</p><span class=\"fl-display\">X+Y\\sim(0.50,0.60,0.50)</span><p>If all three components are doubled, the vector becomes <span class=\"fl-inline\">(1.00,1.20,1.00)</span>: same component ratios and, under ideal linear viewing, the same chromaticity at higher level.</p>",
    "heading": "Worked Example 4 - Adding matched colors",
    "kind": "example"
   },
   {
    "body": "<p>A test <i>T</i> is recorded as <i>T~(-0.15,0.60,0.30)</i>. The actual procedure is</p><span class=\"fl-display\">T+0.15A\\sim0.60B+0.30C</span><p>The negative coordinate describes a side transfer. Treating (-0.15A) as an optical beam would be a category error.</p>",
    "heading": "Worked Example 5 - Reading a negative match",
    "kind": "example"
   },
   {
    "body": "<p>Radiometric intensity is a physical quantity. Luminance is a standardized photometric weighting of light. Brightness is a perception of how much light seems to come from an area, and lightness is often a perception of a surface relative to its context. These words are related but not interchangeable.</p><p>Brown illustrates the distinction. A spectral mixture that appears orange when isolated at high luminance may appear brown when it is a relatively dark region surrounded by a brighter field. There is no special brown wavelength. Brown is largely a contextual low-lightness appearance within an orange-yellow chromatic family.</p>",
    "heading": "Intensity, brightness, lightness, and brown",
    "major": true
   },
   {
    "body": "<p>A monochromatic yellow test matches a red-plus-green mixture for a particular observer. Add the same weak blue beam to both halves. Should the match survive?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">\\mathbf T(S)</span> for the three matching coordinates of a spectrum <span class=\"fl-inline\">S</span>. The original match means <span class=\"fl-inline\">\\mathbf T(Y)=\\mathbf T(R+G)</span>. Under the same viewing conditions, additivity gives</p><span class=\"fl-display\">\\mathbf T(Y+B)=\\mathbf T(Y)+\\mathbf T(B)</span><span class=\"fl-display\">=\\mathbf T(R+G)+\\mathbf T(B)=\\mathbf T(R+G+B).</span><p>The two fields can change appearance together while remaining matched. An instrument that resolves wavelength still distinguishes them. Subtracting the two spectra cancels the common blue contribution, leaving their original spectral difference.</p>",
    "heading": "Worked Example 6 - A metameric replacement",
    "kind": "example"
   },
   {
    "body": "<p>Why can common adaptation change how both fields look while preserving their match? Would the same argument work if the surrounds differed?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Suppose the fields have equal response vectors <span class=\"fl-inline\">\\mathbf t_1=\\mathbf t_2</span>. Applying one adaptation rule <span class=\"fl-inline\">f</span> to both sides preserves the equality, even for a nonlinear rule,</p><span class=\"fl-display\">f(\\mathbf t_1)=f(\\mathbf t_2).</span><p>The common output can differ from the original match in appearance. With different surrounds, the same local response may instead be processed by two rules. For example, dividing a response of <span class=\"fl-inline\">0.60</span> by local references of <span class=\"fl-inline\">0.75</span> and <span class=\"fl-inline\">1.00</span> gives <span class=\"fl-inline\">0.80</span> and <span class=\"fl-inline\">0.60</span>. Identical local signals no longer ensure identical comparisons.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The chromaticity diagram",
  "page": 11,
  "groups": [
   {
    "body": "<p>Let a color match have tristimulus coordinates <i>X,Y,Z</i> in some standardized basis. A common normalization is</p><span class=\"fl-display\">x=\\frac X{X+Y+Z},\\quad  y=\\frac Y{X+Y+Z},\\quad  z=\\frac Z{X+Y+Z}</span><p>Then</p><span class=\"fl-display\">x+y+z=1</span><p>so two coordinates suffice; conventionally <i>x</i> and <i>y</i> are plotted and <i>z=1-x-y</i>. Normalization removes the overall scale. It preserves chromaticity but discards the magnitude needed to describe luminance or brightness conditions. A complete colorimetric specification commonly pairs <i>x,y</i> with <i>Y</i>, where the standardized <i>Y</i> coordinate is chosen to track photopic luminance.</p><p>Changing coordinate basis changes numerical coordinates and the shape of plotted regions, but it does not change which physical lights match. Geometry becomes meaningful only after the coordinate system is named.</p>",
    "heading": "From tristimulus space to a plane",
    "major": true
   },
   {
    "body": "<p>If tristimulus vectors are <b><i>T</i></b><i><sub>1</sub></i> and <b><i>T</i></b><i><sub>2</sub></i>, an additive mixture is</p><span class=\"fl-display\">\\mathbf T=\\alpha \\mathbf T_1+\\beta \\mathbf T_2,\\quad \\alpha ,\\beta \\ge0</span><p>After normalization, the chromaticity lies on the line segment joining the two endpoint chromaticities. Its position on that segment depends on the tristimulus magnitudes as well as the physical mixing coefficients. Thus the casual phrase fifty-fifty mixture lands halfway is safe only when fifty-fifty refers to equal normalized tristimulus weighting in the chosen representation, not necessarily equal watts or equal knob settings.</p>",
    "heading": "Mixtures and line segments",
    "major": true
   },
   {
    "body": "<p>A source has <span class=\"fl-inline\">(X,Y,Z)=(0.30,0.50,0.20)</span>. Does doubling its output at every wavelength move its chromaticity point?</p><p><b>Solution.</b> The initial sum <span class=\"fl-inline\">S=X+Y+Z</span> is <span class=\"fl-inline\">1.00</span>, so <span class=\"fl-inline\">(x,y)=(0.30,0.50)</span>. Doubling the output gives <span class=\"fl-inline\">(0.60,1.00,0.40)</span> with sum <span class=\"fl-inline\">2.00</span>. Divide by that new sum.</p><span class=\"fl-display\">(x',y')=\\left(\\frac{0.60}{2.00},\\frac{1.00}{2.00}\\right)=(0.30,0.50).</span><p>The luminance coordinate <span class=\"fl-inline\">Y</span> doubles. Each normalized coordinate keeps its original value because numerator and denominator have the same scale factor.</p>",
    "heading": "Worked Example 7 - Normalizing a tristimulus vector",
    "kind": "example"
   },
   {
    "body": "<p>Light 1 has tristimulus vector <span class=\"fl-inline\">(0.60,0.30,0.10)</span> and Light 2 has <span class=\"fl-inline\">(0.10,0.20,0.70)</span>. Compare a mixture of one unit each with a mixture of two units of the first and one of the second.</p><p><b>Solution.</b> Add the original vectors before normalizing. One unit each gives <span class=\"fl-inline\">(0.70,0.50,0.80)</span> with sum <span class=\"fl-inline\">2.00</span>, hence</p><span class=\"fl-display\">(x,y,z)=(0.35,0.25,0.40)</span><p>Now double only the first contribution. The new sum of vectors is <span class=\"fl-inline\">(1.30,0.80,0.90)</span> and its components add to <span class=\"fl-inline\">3.00</span>.</p><span class=\"fl-display\">(x,y,z)=\\frac{(1.30,0.80,0.90)}{3.00}\\simeq(0.433,0.267,0.300).</span><p>The point lies two thirds of the way from the second light toward the first. An arithmetic midpoint is correct for the first mixture because the two contributions had equal tristimulus sums.</p>",
    "heading": "Worked Example 8 - Mixing unequal levels",
    "kind": "example"
   },
   {
    "body": "<p>Plot the chromaticity of every visible monochromatic light. The resulting curved boundary is the spectral locus. The long-and short-wavelength ends are joined by the straight line of purples, representing nonspectral mixtures of red-end and violet-end lights. Chromaticities produced by ordinary positive spectral distributions lie within the boundary for the standard observer.</p><p>Three real display primaries generate a triangle: all nonnegative additive mixtures fall inside or on it. The curved visible region cannot be completely covered by a triangle whose vertices are themselves inside that region. Consequently, no three ordinary physical primaries reproduce every visible chromaticity with nonnegative drive values. Wide-gamut displays move primary vertices toward the boundary, but the engineering tradeoffs include efficiency, spectral stability, observer variability, and safety.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-12-18.webp\" alt=\"Chromaticity records mixture ratios after brightness is removed · red fraction · green fraction · blue · green · red · white\"></button><figcaption>A spectral locus, line of purples, white point, two-primary mixture line, and RGB gamut triangle.</figcaption></figure>",
    "heading": "Spectral locus, purples, and gamut",
    "major": true
   },
   {
    "body": "<p>A target lies inside the visible region but has <span class=\"fl-inline\">y=0.62</span>. A display has three primaries with <span class=\"fl-inline\">y</span> coordinates <span class=\"fl-inline\">0.30</span>, <span class=\"fl-inline\">0.60</span> and <span class=\"fl-inline\">0.10</span>. Can a change of drive levels reproduce this target exactly?</p><p><b>Solution.</b> After normalizing the total tristimulus sum, the three effective weights are nonnegative and add to one. Therefore</p><span class=\"fl-display\">y=0.30w_1+0.60w_2+0.10w_3</span><span class=\"fl-display\">\\le0.60(w_1+w_2+w_3)=0.60.</span><p>The target lies outside the primary triangle. Even a pure second primary falls short. An algebraic solution would need a negative weight, which a light emitter cannot supply. One can map the target into the available gamut or choose a device with different primaries.</p>",
    "heading": "Worked Example 9 - Testing a gamut",
    "kind": "example"
   },
   {
    "body": "<p>Can two lights at the same chromaticity have different luminances and look different in brightness?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>Double the tristimulus values from <span class=\"fl-inline\">(2,3,5)</span> to <span class=\"fl-inline\">(4,6,10)</span>. The normalization cancels the scale factor in both coordinates.</p><span class=\"fl-display\">(x,y)=\\left(\\frac{2}{10},\\frac{3}{10}\\right)=\\left(\\frac{4}{20},\\frac{6}{20}\\right).</span><p>The luminance coordinate <span class=\"fl-inline\">Y</span> still doubles from <span class=\"fl-inline\">3</span> to <span class=\"fl-inline\">6</span>. Perceived brightness also depends on the surround and adaptation.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The mechanism of color vision",
  "page": 13,
  "groups": [
   {
    "body": "<p>The Young-Helmholtz idea is that three receptor classes with different spectral sensitivities reduce the incoming spectrum to three responses. In a simple linear model,</p><span class=\"fl-display\">L=\\int S(\\lambda )\\ell(\\lambda )\\,d\\lambda ,\\quad  M=\\int S(\\lambda )m(\\lambda )\\,d\\lambda ,\\quad  S_c=\\int S(\\lambda )s(\\lambda )\\,d\\lambda</span><p>Here <i>L,M,S<sub>c</sub></i> are long-, middle-, and short-wavelength cone excitations. The subscript on <i>S<sub>c</sub></i> prevents confusion with the spectrum <i>S(λ)</i>. If two spectra yield the same three responses, the receptor stage cannot distinguish them under the model. This supplies a physiological reason for a three-dimensional matching space.</p><p>The curves overlap broadly. A <i>600 nm</i> light can stimulate both L and M cones; the brain infers color from the response pattern, not from a receptor that announces one wavelength. A single cone's response cannot, by itself, distinguish a bright weakly absorbed wavelength from a dim strongly absorbed wavelength. Comparisons among cone classes and across space are essential.</p>",
    "heading": "Trichromacy as a receptor calculation",
    "major": true
   },
   {
    "body": "<p>Behavioral matching determines a three-dimensional vector space and linear combinations of response functions. It does not uniquely identify molecular absorption curves, because an invertible transformation of three coordinates preserves every match. Biological evidence must come from anatomy, genetics, microspectrophotometry, bleaching measurements, or other constraints.</p><p>This is a general inverse-problem lesson. A dataset may determine a subspace while leaving its physical basis ambiguous. One should not mistake convenient standard color-matching functions for cone absorption spectra.</p>",
    "heading": "Coordinate freedom and what matching cannot prove",
    "major": true
   },
   {
    "body": "<p>Threshold sensitivity asks how much nearly monochromatic light is required for detection. Heterochromatic flicker photometry alternates two colors rapidly and adjusts one until perceived brightness flicker is minimized. At a sufficiently high alternation rate, chromatic changes are less visible than luminance changes, so the null isolates an operational luminance match. The methods need not give exactly identical curves because they probe different tasks and adaptation conditions.</p>",
    "heading": "Brightness curves and flicker photometry",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">540\\,\\mathrm{nm}</span> reference alternates with a <span class=\"fl-inline\">650\\,\\mathrm{nm}</span> test. The observer raises the red power to reduce flicker. What does the minimum measure?</p><p><b>Solution.</b> In the photometric model each narrow beam contributes a luminance proportional to its power times the observer’s weighting <span class=\"fl-inline\">V</span> in the same apparatus. A luminance null gives</p><span class=\"fl-display\">P_{540}V(540)=P_{650}V(650),</span><span class=\"fl-display\">\\frac{P_{650}}{P_{540}}=\\frac{V(540)}{V(650)}.</span><p>A smaller weight at <span class=\"fl-inline\">650\\,\\mathrm{nm}</span> means the test needs more power. The observer can still distinguish the hues under steady viewing. This procedure equates the luminance signals under the test conditions.</p>",
    "heading": "Worked Example 10 - A flicker null",
    "kind": "example"
   },
   {
    "body": "<p>Some observers need only two independent variables for matches over conditions in which a typical observer needs three; they are dichromats. Modern labels distinguish protan, deutan, and tritan classes, associated broadly with altered or absent L-, M-, or S-cone function. Many more common anomalies are not complete absences; spectral sensitivities can be shifted, receptor ratios vary, and postreceptoral processing matters. Person-first, nonjudgmental language is appropriate because these are variations in discrimination, not a global inability to see color.</p><p>In a chromaticity diagram, colors that collapse to the same response for a dichromatic observer lie approximately along confusion lines. The lines for one class tend toward a characteristic copunctal region. The geometry reflects a lost independent signal dimension. Real observer data scatter, and the position depends on the chosen standard and model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-14-14.webp\" alt=\"Overlapping cone responses encode wavelength jointly · wavelength · relative cone response · S M L\"></button><figcaption>Broad L, M, and S cone sensitivities connect receptor responses to metamerism and discrimination.</figcaption></figure>",
    "heading": "Color-vision differences and confusion lines",
    "major": true
   },
   {
    "body": "<p>A toy observer records only <span class=\"fl-inline\">u=L+M</span> and <span class=\"fl-inline\">v=S_c</span>. Can this observer distinguish stimuli with cone responses <span class=\"fl-inline\">(0.7,0.2,0.1)</span> and <span class=\"fl-inline\">(0.4,0.5,0.1)</span>?</p><p><b>Solution.</b> The two sums are <span class=\"fl-inline\">0.7+0.2=0.9</span> and <span class=\"fl-inline\">0.4+0.5=0.9</span>, and the third component is unchanged. Both stimuli map to <span class=\"fl-inline\">(u,v)=(0.9,0.1)</span>. Compare their lost contrast coordinate,</p><span class=\"fl-display\">(L-M)_1=0.5,\\qquad (L-M)_2=-0.1.</span><p>A system retaining that difference can separate them. The two-channel model discards this information. This is an example of dimension loss, independent of any clinical classification.</p>",
    "heading": "Worked Example 11 - Dimension loss",
    "kind": "example"
   },
   {
    "body": "<p>Does the existence of three cone classes imply that the conscious sensation is a mixture of three separately felt colors?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>No. Three cone classes give three initial response signals. Later processing can compare signals, for example by taking a difference between two cone responses. A color match constrains the receptor signals without requiring the observer to feel three separate sensations.</p>"
   },
   {
    "heading": "Self-check · A match under one comparison",
    "kind": "check",
    "body": "<p>Suppose two wavelengths have relative luminance weights <span class=\"fl-inline\">0.80</span> and <span class=\"fl-inline\">0.20</span> for one observer. If the first beam delivers <span class=\"fl-inline\">0.50\\,\\mathrm{mW}</span>, what power in the second beam gives a flicker null in the linear model? Must their cone responses match?</p>",
    "answer": "<p>Set the weighted powers equal and solve for the second power.</p><span class=\"fl-display\">P_2=\\frac{0.80}{0.20}(0.50\\,\\mathrm{mW})=2.0\\,\\mathrm{mW}.</span><p>The luminance comparison fixes one number. Different sets of three cone responses can give that number, so the beams can still differ in color.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Physiochemistry of color vision",
  "page": 15,
  "groups": [
   {
    "body": "<p>Rods contain rhodopsin, historically called visual purple. Its chromophore is retinal, a vitamin-A-derived molecule; older literature often says retinene. In darkness, the light-sensitive form contains 11-cis-retinal bound to an opsin protein. Photon absorption drives isomerization and begins a biochemical amplification cascade. Light exposure changes the population of pigment states-a process called bleaching-and recovery requires regeneration.</p><p>The match between rhodopsin absorption and scotopic sensitivity is strong evidence that rod vision begins with that pigment. Cones contain related opsins tuned to different spectral regions. Modern measurements and genetics provide evidence unavailable when the lecture was delivered, so the historical statement that cone pigments had not been isolated should not be read as current status.</p><p>Vitamin A is required to supply retinal. Severe deficiency can impair rhodopsin regeneration and produce night blindness, though clinical diagnosis and treatment belong to medicine rather than a do-it-yourself optics experiment. More vitamin A is not automatically better; excessive intake can be harmful.</p>",
    "heading": "Photopigments, absorption, and bleaching",
    "major": true
   },
   {
    "body": "<p>How can a weak pigment be measured inside a living eye amid reflections from blood, tissue, and other pigments? One strategy sends selected wavelengths into the eye, collects light reflected back out, and compares spectra before and after selectively bleaching a pigment. The returning light has traversed the pigment-bearing region twice. Stable background absorption subtracts away, while the light-dependent difference reveals the bleached component.</p><p>In a simplified Beer-Lambert model, one pass through concentration <i>C</i>, path length <i>d</i>, and molar absorption coefficient <i>ε(λ)</i> has transmittance</p><span class=\"fl-display\">T(\\lambda )=10^{-\\varepsilon(\\lambda )Cd}</span><p>A double pass ideally gives</p><span class=\"fl-display\">T_2(\\lambda )=10^{-2\\varepsilon(\\lambda )Cd}</span><p>Real retinal reflection is more complicated, but the doubled optical density shows why the geometry improves sensitivity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-35T-16-22.webp\" alt=\"Cone signals are recombined into luminance and opponent channels · L cone · M cone · S cone · L + M · luminance · L - M · red-green · S - (L+M) · blue-yellow\"></button><figcaption>Cone signals feed luminance and opponent comparisons that explain adaptation and contextual color shifts.</figcaption></figure>",
    "heading": "Double-pass reflectometry and difference measurements",
    "major": true
   },
   {
    "body": "<p>A pigment layer has a one-pass optical density <span class=\"fl-inline\">D=0.08</span> at one wavelength. Bleaching reduces it to <span class=\"fl-inline\">0.03</span>. What change in returned light should we expect if light traverses the layer twice?</p><p><b>Solution.</b> Each pass multiplies the transmitted fraction by <span class=\"fl-inline\">10^{-D}</span>. Thus double-pass density is <span class=\"fl-inline\">2D</span>, initially <span class=\"fl-inline\">0.16</span>, and the transmitted fraction is</p><span class=\"fl-display\">T=10^{-0.16}\\approx 0.692</span><p>After bleaching the fraction is <span class=\"fl-inline\">10^{-0.06}\\approx0.871</span>. With other losses held fixed, the ratio is <span class=\"fl-inline\">10^{0.16-0.06}\\approx1.26</span>. The return increases by about <span class=\"fl-inline\">26\\%</span>. Repeating the comparison across wavelengths helps isolate the pigment contribution.</p>",
    "heading": "Worked Example 12 - Double-pass optical density",
    "kind": "example"
   },
   {
    "body": "<p>Place an object in overlapping red and white illumination. One shadow receives mainly white light and the other mainly red light. The region receiving white light alone can appear bluish when surrounded by a red-biased field, even though its local spectrum is ordinary white-source light. Expand that region until it fills the field and the blue appearance weakens or vanishes. Appearance depends on comparison.</p><p>Color constancy is the partial tendency to perceive a surface as stable under changing illumination. The visual system uses spatial ratios, edges, probable illuminants, and scene interpretation. Constancy is useful but not perfect. The same mechanisms that stabilize ordinary scenes can generate striking illusions in artificial scenes.</p>",
    "heading": "Context, constancy, and colored shadows",
    "major": true
   },
   {
    "body": "<p>Two identical gray patches emit the same spectrum. A reddish surround borders one and a bluish surround borders the other. How could a spectrometer find equality when an observer reports a difference?</p><p><b>Solution.</b> The spectrometer samples each patch alone. A simple comparison model also uses the surround. Let a local color signal be <span class=\"fl-inline\">c=0</span> for both grays and let the surrounds have opposite signals <span class=\"fl-inline\">s=\\pm1</span>. If the comparison subtracts a fraction of the surrounding signal, then</p><span class=\"fl-display\">r=c-0.2s,\\qquad r_1=-0.2,\\quad r_2=+0.2.</span><p>Identical local measurements can therefore give opposite comparison signals. The coefficient illustrates the mechanism. To test the role of context, swap the surrounds while keeping both patch spectra fixed.</p>",
    "heading": "Worked Example 13 - Local spectrum, different appearance",
    "kind": "example"
   },
   {
    "body": "<p>A camera reproduces a neutral calibration card accurately. Should two lights matched by an observer then give the same camera readings?</p><p><b>Solution.</b> Consider four spectral bands and two mixtures. Their difference is <span class=\"fl-inline\">\\Delta\\mathbf p=(1,-1,1,-1)</span>. Suppose the observer's three channels sum adjacent pairs of bands. All three sums of this difference vanish, so the observer sees a match. A camera channel with unequal sensitivity in the first pair can distinguish them.</p><span class=\"fl-display\">(1,0.8,0,0)\\cdot\\Delta\\mathbf p=0.2.</span><p>A fixed positive white-balance gain scales this difference without removing it. Real calibration needs the camera sensitivities, the reference observer and the illuminant. Appearance also depends on adaptation and context.</p>",
    "heading": "Worked Example 14 - Why a camera and observer can disagree",
    "kind": "example"
   },
   {
    "body": "<p>If a white patch looks blue in a colored-shadow demonstration, has its spectrum acquired a new blue peak?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>No new blue peak is required. Compare the same test patch against two different surrounds while keeping the light from the patch fixed. Its perceived color can shift with the context. To find out whether the patch’s spectrum changed, measure the light reaching the eye from the patch itself.</p>"
   },
   {
    "heading": "Self-check · Inferring density from a return signal",
    "kind": "check",
    "body": "<p>A pigment change doubles the measured double-pass return at one wavelength. If all other losses stay fixed, by how much has its one-pass optical density fallen?</p>",
    "answer": "<p>A smaller density transmits more light. Divide the two return signals to cancel the common losses.</p><span class=\"fl-display\">2=10^{2(D_{\\rm old}-D_{\\rm new})},\\qquad D_{\\rm old}-D_{\\rm new}=\\tfrac12\\log_{10}2\\approx0.151.</span><p>Using <span class=\"fl-inline\">\\log_{10}2</span> alone would assign the entire two-pass change to a single pass.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 17,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The chapter's ideas form one connected argument:</p><ul><li>A spectrum enters a nonuniform, adaptive eye.</li><li>Rods and three cone classes weight that spectrum differently.</li><li>Cone responses support a three-dimensional matching space.</li><li>Linear color matches can be represented as vectors in any suitable primary basis.</li><li>Normalization removes level and gives a two-dimensional chromaticity diagram.</li><li>Pigment measurements connect behavioral dimensions to molecules.</li><li>Retinal and later comparisons make appearance dependent on space, time, and interpretation.</li></ul><p>No step permits the shortcut color equals wavelength. A monochromatic wavelength has a chromaticity, but most perceived colors are not monochromatic; the same chromaticity can arise from many spectra; and the same local spectrum can look different in different contexts.</p>",
    "heading": "A single chain of inference",
    "major": true
   },
   {
    "body": "<p>For any color problem, write a five-line declaration before calculating:</p><ul><li>1 <b>Stimulus:</b> give the spectral distribution or tristimulus coordinates.</li><li>2 <b>Observer:</b> state standard or individual observer and any color-vision variation.</li><li>3 <b>Regime:</b> state photopic, scotopic, or mesopic adaptation.</li><li>4 <b>Operation:</b> distinguish additive light mixing, subtractive material filtering, detection threshold, or appearance judgment.</li><li>5 <b>Coordinates:</b> name the primary basis and whether values are unnormalized or chromaticity-only.</li></ul><p>Then test physical constraints. Additive radiometric spectra cannot be negative. Algebraic matching coefficients can. Chromaticity coordinates sum to one when defined. Positive two-light mixtures fall on the joining segment. Positive three-light mixtures stay in the triangle. A match is transitive only under the same viewing conditions.</p>",
    "heading": "Problem-solving protocol",
    "major": true
   },
   {
    "heading": "Four deeper connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The space of spectra is high dimensional. Visual matching groups spectra into equivalence classes. The quotient behaves approximately like a three-dimensional vector space for a standard trichromatic observer under fixed conditions. Coordinates change, matches do not. This is the same logic used whenever physics identifies states by all observable consequences rather than by microscopic description.</p>",
    "heading": "Connection 1 - Color matching is linear algebra with an experimental equivalence relation"
   },
   {
    "body": "<p>Multiplying a tristimulus vector by a positive scalar moves along a ray from the origin. Normalization intersects each ray with the plane <i>X+Y+Z=1</i>. Chromaticity is therefore a projective description of direction in tristimulus space. The removed radial coordinate carries level information.</p>",
    "heading": "Connection 2 - Chromaticity is projective normalization"
   },
   {
    "body": "<p>Three receptor integrals cannot reconstruct an arbitrary spectrum. The inverse map has a large null space: spectral changes can leave all three responses unchanged. Color cameras have the same structural problem. More channels can reduce ambiguity but do not guarantee recovery without assumptions about spectra.</p>",
    "heading": "Connection 3 - Metamerism is an inverse-problem limitation"
   },
   {
    "body": "<p>Useful sensors must represent dim starlight and bright daylight without saturating. Biological vision changes sensitivity and subtracts contextual baselines. Apparent aftereffects and colored shadows are side effects of a system optimized for changing environments, much as automatic exposure and white balance reshape camera data.</p>",
    "heading": "Connection 4 - Adaptation is gain control, not merely fatigue"
   },
   {
    "body": "<p>A monochromatic stimulus can evoke a color, but nonspectral purple, brown, white, and metameric mixtures show that a perceived color need not correspond to one wavelength.</p>",
    "heading": "Misconception 1: \"A wavelength has a color, so every color has a wavelength\"",
    "kind": "alert"
   },
   {
    "body": "<p>Display primaries are engineering basis vectors. Cone sensitivities are broad biological response functions. Any useful linearly independent primary set can represent matches, sometimes with negative coefficients.</p>",
    "heading": "Misconception 2: \"RGB lights are the three pigments in the eye\"",
    "kind": "alert"
   },
   {
    "body": "<p>They record that a positive primary was placed on the test side of a bipartite matching field.</p>",
    "heading": "Misconception 3: \"Negative tristimulus values mean negative photons\"",
    "kind": "alert"
   },
   {
    "body": "<p>The point is determined by tristimulus weights in the named coordinate system. Equal watts need not create equal tristimulus magnitude.</p>",
    "heading": "Misconception 4: \"Equal-energy mixing lands halfway on every chromaticity plot\"",
    "kind": "alert"
   },
   {
    "body": "<p>It omits luminance and viewing context. A complete colorimetric description includes a level coordinate, and complete appearance needs still more conditions.</p>",
    "heading": "Misconception 5: \"Chromaticity specifies a complete visible color\"",
    "kind": "alert"
   },
   {
    "body": "<p>Rods have different pigment, convergence, spectral sensitivity, adaptation, and functional tradeoffs. Rod-dominated vision loses ordinary trichromatic color.</p>",
    "heading": "Misconception 6: \"Rods are just dim cones\"",
    "kind": "alert"
   },
   {
    "body": "<p>Most color-vision differences alter particular discriminations. Complete achromatopsia is different and rare.</p>",
    "heading": "Misconception 7: \"Color deficiency means black-and-white vision\"",
    "kind": "alert"
   },
   {
    "body": "<p>Identical local spectra can appear different because neighboring signals and adaptation alter neural comparisons.</p>",
    "heading": "Misconception 8: \"If context changes appearance, the local light must have changed\"",
    "kind": "alert"
   },
   {
    "body": "<p>Retinal circuits combine receptors spatially and temporally. The optic nerve carries processed channels.</p>",
    "heading": "Misconception 9: \"The retina merely transmits a camera image\"",
    "kind": "alert"
   },
   {
    "body": "<p>Matching constrains receptor-level dimensionality. Conscious organization includes opponent and contextual processing and cannot be read directly from the number of primaries.</p>",
    "heading": "Misconception 10: \"Three-dimensional matching proves exactly three conscious color sensations\"",
    "kind": "alert"
   },
   {
    "heading": "Extended learning laboratory",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A color experiment becomes scientific when the judgment is tied to controlled stimuli and repeatable rules. Begin with a dark enclosure that prevents stray light from changing adaptation. Stabilize source spectra and allow warm-up. Specify field size and retinal location, because a two-degree foveal match and a ten-degree match recruit different receptor populations. Use a fixation mark and, when precision matters, monitor gaze. Randomize which side contains the test so expectation cannot predict the response.</p><p>The method of adjustment is intuitive but can show starting-point bias. A stronger design brackets the match from above and below or uses forced-choice trials: which half is redder? An adaptive staircase changes primary amount according to responses and estimates the point of subjective equality. Repeat the estimate on separate days and report within-observer uncertainty rather than presenting one knob setting as exact.</p><p>Interobserver averaging requires care. A mean tristimulus match can describe a standard observer even when no individual has exactly the mean sensitivities. Report age range, lens status, screening method, and viewing geometry. Short wavelengths are especially affected by lens and macular pigment. An ethical design also limits blue-light radiance, avoids prolonged bleaching, and permits withdrawal. Quantitative rigor includes participant safety.</p>",
    "heading": "Laboratory 1 - Designing a trustworthy psychophysical comparison",
    "major": true
   },
   {
    "body": "<p>An observer finds a comparison too green at <span class=\"fl-inline\">g=0.48</span> and too red at <span class=\"fl-inline\">g=0.44</span>. Repeated trials narrow the reversal interval to <span class=\"fl-inline\">0.456\\le g\\le0.460</span>. What precision does this support?</p><p><b>Solution.</b> Use the center of the bracket as the estimate and half of its width to describe the resolution of this search.</p><span class=\"fl-display\">g_{\\rm mid}=\\frac{0.456+0.460}{2}=0.458,</span><span class=\"fl-display\">h=\\frac{0.460-0.456}{2}=0.002.</span><p>Report <span class=\"fl-inline\">0.458\\pm0.002</span> in apparatus units, explicitly identifying the interval as a bracket. It gives no estimate of variation between sessions. To measure repeatability, repeat the whole search from different starting values.</p>",
    "heading": "Worked Example 15 - Bracketing a match",
    "kind": "example"
   },
   {
    "body": "<p>When beams overlap, their spectral powers add:</p><span class=\"fl-display\">S_{\\mathrm{sum}}(\\lambda )=S_1(\\lambda )+S_2(\\lambda )</span><p>When light passes through two ideal filters in sequence, their transmittances multiply:</p><span class=\"fl-display\">S_{\\mathrm{out}}(\\lambda )=S_{\\mathrm{in}}(\\lambda )T_1(\\lambda )T_2(\\lambda )</span><p>This is why adding red and green light can look yellow, while mixing cyan and magenta inks tends to remove different spectral bands. Real paint mixing is more complicated because particles scatter as well as absorb; a simple product law suits stacked clear filters better than turbid pigments.</p><p>The two operations can lead to the same tristimulus result through different spectra. A display might add narrow red and green emissions; a printed yellow patch might reflect a broad yellow-green-red band under white light. They can match under one illuminant and separate under another. This is illuminant metamerism, a practical reason clothing can match in a store and mismatch outdoors.</p>",
    "heading": "Laboratory 2 - Additive lights versus subtractive materials",
    "major": true
   },
   {
    "body": "<p>At three bands, white-source power is <span class=\"fl-inline\">(1,1,1)</span>. Filter 1 transmits <span class=\"fl-inline\">(0.2,0.8,0.9)</span> and Filter 2 transmits <span class=\"fl-inline\">(0.9,0.7,0.1)</span>. At a given wavelength, only the light passed by the first filter reaches the second. For example, the middle band retains 0.8 of its initial power after filter 1, then 0.7 of that remainder after filter 2. The symbol ⊙ means to multiply corresponding entries, one band at a time. Stacking gives</p><span class=\"fl-display\">S_{\\mathrm{out}}=(1,1,1)\\odot(0.2,0.8,0.9)\\odot(0.9,0.7,0.1)=(0.18,0.56,0.09)</span><p>Adding the transmission numbers would predict values above one and would not describe serial absorption.</p>",
    "heading": "Worked Example 16 - Two ideal filters",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a match vector in basis <i>A,B,C</i> is <b><i>t</i></b>. A new coordinate vector can be written</p><span class=\"fl-display\">\\mathbf u=M\\mathbf t</span><p>where <i>M</i> is invertible. The new primary definitions transform consistently with the inverse matrix. The transformation can be chosen to make one coordinate track luminance, to simplify numerical standards, or to align with approximate opponent axes. No transformation changes which two physical fields the observer judged equal.</p><p>An analogy is changing from meters and orthogonal directions to centimeters and oblique directions. Coordinates change; the physical displacement does not. Likewise, a negative component may appear or vanish under a basis change. Its sign says where the vector lies relative to coordinate axes, not whether nature contains negative radiant energy.</p>",
    "heading": "Laboratory 3 - Coordinate transformations without mysticism",
    "major": true
   },
   {
    "body": "<p>Let the three rows of <i>M</i> be <span class=\"fl-inline\">(1,1,0)</span>, <span class=\"fl-inline\">(1,-1,0)</span>, and <span class=\"fl-inline\">(0,0,1)</span>, and let <b><i>t</i></b><i>=(0.60,0.40,0.20)</i>. Then the new coordinates are conveniently read as row combinations:</p><span class=\"fl-display\">u_1=1.00,\\quad  u_2=0.20,\\quad  u_3=0.20</span><p>The first is sum-like, the second opponent-like, and the third unchanged. This mathematical convenience does not prove a literal neuron implements each row.</p>",
    "heading": "Worked Example 17 - A simple basis change",
    "kind": "example"
   },
   {
    "body": "<p>Let two endpoint tristimulus vectors be written as magnitudes times chromaticity directions:</p><span class=\"fl-display\">\\mathbf T_1=s_1\\mathbf c_1,\\quad \\mathbf T_2=s_2\\mathbf c_2</span><p>where components of each <b><i>c</i></b> sum to one. A physical mixture <i>a</i><b><i>T</i></b><i><sub>1</sub>+b</i><b><i>T</i></b><i><sub>2</sub></i> normalizes to</p><span class=\"fl-display\">\\mathbf c_{\\mathrm{mix}}=w\\mathbf c_1+(1-w)\\mathbf c_2,\\quad  w=\\frac{as_1}{as_1+bs_2}</span><p>This equation reveals why equal apparatus settings need not mean the geometric midpoint. The endpoint magnitudes <i>s<sub>1</sub>,s<sub>2</sub></i> and source calibrations matter. It also proves the line-segment rule because <i>0≤ w≤1</i> for nonnegative mixtures.</p><p>For three primaries, normalized effective weights are nonnegative and sum to one. These are barycentric coordinates in a triangle. A target outside has at least one negative barycentric coordinate, exactly mirroring the need to move one primary to the opposite matching field.</p>",
    "heading": "Laboratory 4 - Convex geometry and mixture weights",
    "major": true
   },
   {
    "body": "<p>Equal amounts <span class=\"fl-inline\">a=b=1</span> of two sources have endpoint tristimulus sums <span class=\"fl-inline\">s_1=3</span> and <span class=\"fl-inline\">s_2=1</span>. Does the mixture lie halfway along the line between their chromaticities?</p><p><b>Solution.</b> Normalize after adding the two tristimulus vectors. The first source contributes three of the four units in the denominator.</p><span class=\"fl-display\">w=\\frac{as_1}{as_1+bs_2}=\\frac{3}{3+1}=\\frac34,</span><span class=\"fl-display\">\\mathbf c_{\\rm mix}=\\tfrac34\\mathbf c_1+\\tfrac14\\mathbf c_2.</span><p>Starting at the second chromaticity, move three quarters of the way to the first. For a true midpoint the contributions must be equal. Keeping <span class=\"fl-inline\">a=1</span> therefore requires <span class=\"fl-inline\">b=3</span>.</p>",
    "heading": "Worked Example 18 - Finding the effective weight",
    "kind": "example"
   },
   {
    "body": "<p>Imagine spectra represented by <i>n</i> wavelength samples and cone responses by a <i>3× n</i> matrix <i>Q</i>. The receptor vector is</p><span class=\"fl-display\">\\mathbf r=Q\\mathbf s</span><p>If <i>n&gt;3</i>, many nonzero spectral changes <b><i>v</i></b> satisfy <i>Q</i><b><i>v</i></b><i>=0</i>. Adding such a change to a spectrum leaves cone responses unchanged as long as the resulting spectral powers remain nonnegative. These invisible directions form a metameric black space-the null space of the receptor map.</p><p>This linear-algebra view explains why a three-channel camera cannot generally reconstruct a high-resolution spectrum. A reconstruction algorithm must impose prior assumptions, such as smooth reflectances or a limited illuminant family. It may work well for training data and fail on narrow LEDs or fluorescent materials. More sensor channels reduce the null space but do not eliminate inverse ambiguity unless measurements span the unknown space with adequate signal.</p>",
    "heading": "Laboratory 5 - Metameric black space",
    "major": true
   },
   {
    "body": "<p>Using the toy receptors from FRQ-08, the spectral difference</p><span class=\"fl-display\">\\mathbf v=S_1-S_2=(1,-1,1,-1)</span><p>has dot product zero with each receptor vector. Therefore adding a small multiple of <b><i>v</i></b> moves spectral power among four bands without changing any of the three receptor outputs.</p>",
    "heading": "Worked Example 19 - One null direction",
    "kind": "example"
   },
   {
    "body": "<p>Photometry deliberately weights radiometric power by a standard sensitivity function. For a continuous spectrum, photopic luminance has the form</p><span class=\"fl-display\">Y_v=K_m\\int S(\\lambda )V(\\lambda )\\,d\\lambda</span><p>with geometry-dependent radiometric quantity <i>S</i> and conventional maximum efficacy <i>K<sub>m</sub></i>. A numerical value is meaningful only when the radiometric quantity-radiance, irradiance, or another-is specified. This textbook avoids pretending that one bare integral supplies every photometric unit.</p><p>Equal luminance is valuable for isolating chromatic effects, but it does not guarantee equal perceived brightness across size, surround, adaptation, or temporal presentation. The Helmholtz-Kohlrausch effect, for example, can make highly saturated stimuli appear brighter than an achromatic stimulus of equal luminance. The deeper lesson is not a list of illusions; it is that standardized measurements predict specified tasks rather than all appearances.</p>",
    "heading": "Laboratory 6 - Luminance is useful, brightness remains contextual",
    "major": true
   },
   {
    "body": "<p>Two narrow beams in the same geometry have illustrative photometric weights <span class=\"fl-inline\">V_1=1.0</span> and <span class=\"fl-inline\">V_2=0.10</span>. If the first beam carries <span class=\"fl-inline\">2.0\\,\\mathrm{mW}</span>, what power gives equal luminance in the second beam?</p><p><b>Solution.</b> The common conversion factor cancels. Equate the weighted powers.</p><span class=\"fl-display\">P_2V_2=P_1V_1,\\qquad P_2=2.0\\,\\mathrm{mW}\\frac{1.0}{0.10}=20\\,\\mathrm{mW}.</span><p>The second beam needs ten times the radiometric power. At equal powers, the first would give ten times the weighted response.</p>",
    "heading": "Worked Example 20 - Equal luminance, unequal power",
    "kind": "example"
   },
   {
    "body": "<p>Color-vision variation should be treated as a change in discrimination geometry, not a ranking of observers. A red-green confusion can make two safety states indistinguishable when color is the only code. Good design adds luminance contrast, shape, position, text, or pattern. Accessibility also helps under glare, aging, low illumination, and small displays.</p><p>Simulation tools can suggest likely confusions but do not reproduce another person's experience. Their output depends on a model and display calibration. The reliable test is performance with representative users and defined tasks. Likewise, prevalence numbers depend on ancestry, sampling, genetic definition, and test criteria; historical percentages should not be treated as universal constants.</p>",
    "heading": "Laboratory 7 - Color-vision variation and accessible design",
    "major": true
   },
   {
    "body": "<p>A status panel originally shows identical circular icons, green for safe and red for alarm. A robust redesign uses a green check at the lower position and a red triangular warning at the upper position, adds text, and ensures strong lightness contrast. Color remains helpful but is no longer the sole information channel.</p>",
    "heading": "Worked Example 21 - Redundant encoding",
    "kind": "example"
   },
   {
    "body": "<p>A simple constancy algorithm might estimate the illuminant from scene averages and divide each pixel channel by that estimate. Biological vision is more sophisticated, but the model demonstrates why identical local triplets can change representation when the estimated illuminant changes. It also predicts failure when the scene average is misleading, as with a room dominated by one colored surface.</p><p>Edges are especially informative. If neighboring surfaces experience the same illuminant, ratios across an edge can reveal relative reflectance more stably than absolute cone excitations. Yet specular highlights, fluorescence, multiple illuminants, shadows, and interreflection violate simple assumptions. Color constancy is therefore an inference under uncertainty.</p>",
    "heading": "Laboratory 8 - From colored shadows to computational constancy",
    "major": true
   },
   {
    "body": "<p>A patch produces a linear camera response <span class=\"fl-inline\">(0.60,0.30,0.15)</span> under an estimated illuminant <span class=\"fl-inline\">(1.20,0.60,0.30)</span>. How would a mistaken estimate affect a diagonal correction?</p><p><b>Solution.</b> Divide each channel by its own estimated illuminant response.</p><span class=\"fl-display\">\\left(\\frac{0.60}{1.20},\\frac{0.30}{0.60},\\frac{0.15}{0.30}\\right)=(0.50,0.50,0.50).</span><p>The corrected triplet is neutral in this model. Using <span class=\"fl-inline\">(1.00,0.60,0.50)</span> instead gives <span class=\"fl-inline\">(0.60,0.50,0.30)</span>. In red, green, blue order the red-to-blue ratio has changed from one to two even though the recorded patch is the same.</p>",
    "heading": "Worked Example 22 - Channel normalization",
    "kind": "example"
   },
   {
    "body": "<p>When evaluating a statement, assign it to one of four evidence levels. A radiometric claim requires calibrated physical measurement. A receptor claim requires known sensitivity functions or physiological recording. A matching claim requires psychophysical equality under controlled conditions. An appearance claim requires a report and context. Evidence can connect levels, but no level is automatically reducible to the previous one.</p><p>For example, a statement that a surface reflects more power above <i>600 nm</i> is spectroradiometric. A statement that it excites L cones more than M cones is a modeled receptor inference. A statement that it matches a display patch is a psychophysical result. A statement that it looks brown is contextual appearance. Keeping the hierarchy explicit makes interdisciplinary vision science precise rather than vague.</p>",
    "heading": "Laboratory 9 - A hierarchy of claims",
    "major": true
   },
   {
    "body": "<p>A device reports equal (x,y,Y) for two small fields, but one looks brighter in a complex scene. Which result is wrong?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>Neither must be. The instrument verifies standard colorimetry at its aperture; the observer reports a context-sensitive appearance outside that measurement model.</p>"
   },
   {
    "body": "<p>A spectroradiometer calibration establishes wavelength and radiometric accuracy. A colorimeter calibration establishes agreement with standard color-matching functions, often through filters approximating those functions. A three-filter colorimeter can be extremely accurate on the spectra it was designed for and biased on narrow or unusual spectra because its filters are not exact linear combinations of the standard functions.</p><p>Traceability therefore requires reference standards, dark subtraction, wavelength checks, detector linearity, angular geometry, and uncertainty budgets. Comparing a display measured by two instruments under broad white spectra is not enough to validate either for saturated laser primaries.</p>",
    "heading": "Workshop 10 - Spectral versus colorimetric calibration",
    "major": true
   },
   {
    "body": "<p>A sensor and the reference both give an effective weight of <span class=\"fl-inline\">0.50</span> for a broad calibration source. At a narrow LED line the sensor weight is <span class=\"fl-inline\">0.40</span> and the reference weight is <span class=\"fl-inline\">0.50</span>. How much error survives calibration?</p><p><b>Solution.</b> The gain set by the first source is <span class=\"fl-inline\">G=0.50/0.50=1</span>. For LED power <span class=\"fl-inline\">P</span>, compare the indicated signal with the reference signal.</p><span class=\"fl-display\">\\frac{G(0.40P)-0.50P}{0.50P}=-0.20.</span><p>The meter reads <span class=\"fl-inline\">20\\%</span> low. At this one wavelength a correction factor of <span class=\"fl-inline\">0.50/0.40=1.25</span> restores the reference reading. Applying that factor to the broad source would spoil the original calibration.</p>",
    "heading": "Worked Example 23 - Spectral mismatch error",
    "kind": "example"
   },
   {
    "body": "<p>A crude von Kries model rescales cone channels by the estimated illuminant response:</p><span class=\"fl-display\">L'=\\frac L{L_w},\\quad  M'=\\frac M{M_w},\\quad  S'=\\frac S{S_w}</span><p>where the subscript <i>w</i> denotes an adapting white. The model predicts that a surface producing the same proportion of the local white can remain approximately stable under illuminant changes.</p><p>Real adaptation is incomplete, spatially varying, and embedded in later processing. A denominator near zero is unstable, multiple illuminants violate one-white assumptions, and adaptation depends on time. Still, the diagonal model connects cone gain control to practical white balance.</p>",
    "heading": "Workshop 11 - Chromatic adaptation transforms",
    "major": true
   },
   {
    "body": "<p>A patch gives cone responses <span class=\"fl-inline\">(0.40,0.30,0.10)</span> and a local white gives <span class=\"fl-inline\">(0.80,0.60,0.20)</span>. Suppose a second illuminant doubles the short-wave channel in this simplified model. When will the adapted patch stay neutral?</p><p><b>Solution.</b> Initially each patch response is one half of the corresponding white response. If patch and white change together, the new short-wave ratio is <span class=\"fl-inline\">0.20/0.40=0.50</span>, leaving the whole normalized triplet unchanged. If only the patch receives the second illuminant, the original white gives</p><span class=\"fl-display\">\\left(\\frac{0.40}{0.80},\\frac{0.30}{0.60},\\frac{0.20}{0.20}\\right)=(0.50,0.50,1.00).</span><p>This failure of constancy comes from applying one white reference to two lighting conditions.</p>",
    "heading": "Worked Example 24 - Adapting-white normalization",
    "kind": "example"
   },
   {
    "body": "<p>A chromaticity diagram is a coordinate plot, not a literal palette. Device screens cannot display chromaticities outside their own gamut, and even points inside are rendered at one chosen luminance and surround. Coloring the diagram for illustration therefore cannot faithfully show every plotted color.</p><p>Moreover, equal geometric distance on an <i>x,y</i> plot does not imply equal perceptual difference. Alternative uniform color spaces are designed to improve that relation over limited conditions, but no two-dimensional plot captures every appearance attribute. Use chromaticity diagrams for mixture and gamut geometry, not as universal maps of subjective similarity.</p>",
    "heading": "Workshop 12 - Why the spectral locus is not a rainbow picture",
    "major": true
   },
   {
    "body": "<p>Mesopic vision is not merely an abrupt average of photopic and scotopic curves. Rod and cone signals interact through retinal pathways, and the effective spectral weighting depends on level, field position, and task. Street-lighting evaluation therefore cannot use one fixed luminous-efficiency function for every night scene without qualification.</p><p>A learner can still make useful bounds. If a red and blue-green target reverse ranking between fully photopic and fully scotopic endpoints, a transition must occur somewhere as level decreases. Its exact luminance depends on observer and conditions.</p>",
    "heading": "Workshop 13 - Rod-cone interactions in the mesopic range",
    "major": true
   },
   {
    "body": "<p>Let the blue-minus-red response <span class=\"fl-inline\">R_B-R_R</span> be <span class=\"fl-inline\">-0.20</span> under photopic weighting and <span class=\"fl-inline\">+0.80</span> under scotopic weighting. Where does a linear interpolation reverse the ordering?</p><p><b>Solution.</b> Give the second response weight <span class=\"fl-inline\">\\alpha</span> and the first weight <span class=\"fl-inline\">1-\\alpha</span>. Equality requires zero difference.</p><span class=\"fl-display\">D(\\alpha)=(1-\\alpha)(-0.20)+0.80\\alpha</span><span class=\"fl-display\">=-0.20+\\alpha,\\qquad D(0.20)=0.</span><p>At <span class=\"fl-inline\">\\alpha=0.10</span> the red response still leads by <span class=\"fl-inline\">0.10</span>. At <span class=\"fl-inline\">\\alpha=0.30</span> blue leads by <span class=\"fl-inline\">0.10</span>. This illustrative interpolation demonstrates a reversal. It does not determine a physiological light level for that reversal.</p>",
    "heading": "Worked Example 25 - Linear interpolation as a toy only",
    "kind": "example"
   },
   {
    "body": "<p>Transfer means applying the framework to an unfamiliar case. For a museum choosing lighting, ask how spectra interact with object reflectance, human photopic sensitivity, camera reproduction, metamerism, fading risk, and accessibility. For astronomy, ask why color photography can reveal nebular spectra invisible to rod-dominated direct viewing. For interface design, ask whether gamut mapping, ambient adaptation, and observer variation preserve the intended distinctions.</p><p>The same four-column ledger works every time: physical spectrum, receptor response, neural/contextual representation, reported task. If a claim jumps directly from wavelength to experience, insert the missing columns. If two instruments disagree, compare their weighting functions and calibration spectra. If two observers disagree, do not assume one is wrong before checking adaptation, field size, sensitivity variation, and language.</p>",
    "heading": "Workshop 14 - From mastery to transfer",
    "major": true
   },
   {
    "body": "<p>Color coordinates are often printed with many decimals, but measurement uncertainty comes from source drift, detector noise, wavelength calibration, field nonuniformity, observer variability, and imperfect repeatability. Propagate those uncertainties through normalization. Because <i>x=X/(X+Y+Z)</i>, errors in all three tristimulus values affect <i>x</i>; the coordinates are correlated because they share a denominator and must sum to one.</p><p>A good report separates random repeatability from systematic calibration. Ten repeated matches can estimate within-session scatter but cannot reveal a spectroradiometer's shared wavelength bias. Comparing instruments, standards, and days addresses different components. For a pass-fail gamut decision, report whether the uncertainty region crosses the gamut boundary rather than declaring a point definitely inside from rounded coordinates.</p>",
    "heading": "Workshop 15 - Error bars belong in color science",
    "major": true
   },
   {
    "body": "<p>A target lies <span class=\"fl-inline\">0.003</span> chromaticity unit inside a straight gamut edge. The combined standard uncertainty along the inward normal is <span class=\"fl-inline\">0.004</span>. How well does this establish whether the target can be displayed?</p><p><b>Solution.</b> Use signed distance, positive inside. The measured margin in standard uncertainty units is</p><span class=\"fl-display\">\\frac{d}{u_d}=\\frac{0.003}{0.004}=0.75.</span><p>The interval <span class=\"fl-inline\">d\\pm u_d</span> runs from <span class=\"fl-inline\">-0.001</span> to <span class=\"fl-inline\">0.007</span>, crossing the edge. The nominal point is inside, but even this narrow interval admits positions outside. A firm decision requires a specified tolerance or a smaller uncertainty. A probability of being inside would also require a statistical model.</p>",
    "heading": "Worked Example 26 - A boundary decision",
    "kind": "example"
   },
   {
    "body": "<p>Why can averaging many observer matches fail to reduce every uncertainty?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p>Write one match as <span class=\"fl-inline\">x_i=x_{\\rm true}+b+\\epsilon_i</span>, with shared calibration bias <span class=\"fl-inline\">b</span> and independent, zero-mean errors of standard deviation <span class=\"fl-inline\">\\sigma</span>. Averaging <span class=\"fl-inline\">N</span> matches reduces the random standard deviation to <span class=\"fl-inline\">\\sigma/\\sqrt N</span> but leaves <span class=\"fl-inline\">b</span> intact. Increasing the sample from 25 to 100 halves the random error. A separate calibration and a representative observer sample address the other sources of bias.</p>"
   },
   {
    "body": "<p>Choose an everyday claim such as “this lamp has accurate color,” “red preserves night vision” or “these two paints are the same.” Turn it into a testable statement. Specify the spectrum, illuminant, observer, adaptation, field geometry, comparison task and tolerance. Give a spectroradiometric test and a test using an observer. Which change might break the match?</p>",
    "heading": "Final transfer exercise",
    "major": true,
    "kind": "check",
    "answer": "<p><b>One possible test.</b> Compare two matte paints under a lamp with measured spectral power distribution <span class=\"fl-inline\">E(\\lambda)</span>. View adjacent <span class=\"fl-inline\">2^\\circ</span> patches at normal incidence to the line of sight, illuminated at <span class=\"fl-inline\">45^\\circ</span>, on a neutral background. Give one observer five minutes to adapt to the same surround before each block.</p><p><b>Instrument.</b> Measure the reflected spectral radiances at the eye position. For diffuse samples these are proportional to <span class=\"fl-inline\">E(\\lambda)R_j(\\lambda)</span>, where <span class=\"fl-inline\">R_j</span> is reflectance. Compute each of three receptor responses with the same sensitivity curves <span class=\"fl-inline\">s_k</span> in both cases.</p><span class=\"fl-display\">C_{jk}=\\int E(\\lambda)R_j(\\lambda)s_k(\\lambda)\\,d\\lambda.</span><p>For this test require all three positive responses to agree within <span class=\"fl-inline\">1\\%</span> of the first sample's responses. The spectra themselves can differ.</p><p><b>Observer.</b> Present a reference, then randomize the left and right placement of the matching paint and the alternative. Use the same patch size and surround. One possible rule calls the paints distinguishable if the observer identifies the reference correctly at least <span class=\"fl-inline\">60</span> times in <span class=\"fl-inline\">100</span> independent forced choices. Failure to reach the cutoff leaves an uncertainty about small differences.</p><p>Repeat under a lamp with a different spectral shape. It can weight parts of the two reflectance curves differently and break the match. Neither tolerance is a universal property of color vision.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 26,
  "groups": [
   {
    "body": "<ul><li>The eye forms an image, but the retina samples and processes it before transmission.</li><li>Foveal cones support fine daylight detail; peripheral rods support dim-light sensitivity and motion detection; the optic disc creates a blind spot.</li><li>Dark adaptation shifts vision from cone dominance toward rod dominance.</li><li>The Purkinje shift makes shorter wavelengths relatively brighter in scotopic vision and makes deep red ineffective for rods.</li><li>A physical spectrum and a perceived color are different descriptions.</li><li>Metamers are different spectra that match for a specified observer and condition.</li><li>Null matching yields approximate additivity and scaling laws, enabling tristimulus vector algebra.</li><li>Negative matching coefficients mean moving a real primary to the other comparison field.</li><li>Chromaticity normalizes away overall level; two coordinates remain because <i>x+y+z=1</i>.</li><li>Two-primary mixtures lie on a segment and three-primary positive mixtures lie inside a gamut triangle.</li><li>The spectral locus and line of purples bound standard-observer chromaticities; one physical RGB triangle cannot contain the entire curved region.</li><li>Three broad cone classes explain trichromatic matching, but their responses are not identical to display RGB values.</li><li>Dichromatic confusion lines reveal loss of one independent discrimination dimension.</li><li>Rhodopsin mediates rod vision; cone opsins and retinal begin cone phototransduction.</li><li>Bleaching difference measurements help isolate weak pigments in a living eye.</li><li>Color constancy, brown, aftereffects, and colored shadows show that appearance depends on intensity and context.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">R_i=\\int S(\\lambda )q_i(\\lambda )\\,d\\lambda</span>",
    "heading": "Receptor weighting"
   },
   {
    "body": "<span class=\"fl-display\">X\\sim aA+bB+cC</span><span class=\"fl-display\">X\\sim Y\\quad \\Rightarrow\\quad  X+Z\\sim Y+Z</span><span class=\"fl-display\">X\\sim Y\\quad \\Rightarrow\\quad  kX\\sim kY\\quad (k&gt;0)</span>",
    "heading": "Additive matching laws"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf T_{\\mathrm{mix}}=\\sum_i\\alpha _i\\mathbf T_i,\\quad \\alpha _i\\ge0</span>",
    "heading": "Mixture vectors"
   },
   {
    "body": "<span class=\"fl-display\">x=\\frac X{X+Y+Z},\\quad  y=\\frac Y{X+Y+Z},\\quad  z=1-x-y</span>",
    "heading": "Chromaticity normalization"
   },
   {
    "body": "<span class=\"fl-display\">T=10^{-D},\\quad  D=\\varepsilon Cd</span><p>with ideal double-pass density (2D).</p>",
    "heading": "Beer-Lambert model"
   },
   {
    "body": "<p><b>Additive mixing:</b> Superposition of light from multiple sources; spectral powers add.</p><p><b>Blind spot:</b> Visual-field region mapped to the receptor-free optic disc.</p><p><b>Bleaching:</b> Light-driven reduction of pigment in its dark-adapted absorbing state.</p><p><b>Brightness:</b> Perceived amount of light associated with an area; not identical to radiometric power.</p><p><b>Chromaticity:</b> Level-normalized colorimetric coordinates, commonly <i>x,y</i>.</p><p><b>Color constancy:</b> Partial stability of perceived surface color across illuminant changes.</p><p><b>Cone:</b> Photoreceptor supporting photopic vision and trichromatic discrimination.</p><p><b>Confusion line:</b> Chromaticities predicted or measured to be indistinguishable for a dichromatic class.</p><p><b>Dichromat:</b> Observer whose matches in specified conditions require two independent primary variables.</p><p><b>Fovea:</b> Central retinal region specialized for high-acuity cone vision.</p><p><b>Gamut:</b> Set of colors a device or primary set can reproduce under stated conditions.</p><p><b>Luminance:</b> Standardized photometric quantity based on a declared luminous-efficiency function.</p><p><b>Metamer:</b> One of two or more physically different spectra that produce a visual match.</p><p><b>Null measurement:</b> Adjustment until two fields are indistinguishable rather than assignment of an absolute sensation magnitude.</p><p><b>Photopic:</b> Cone-dominated bright-light regime.</p><p><b>Purkinje shift:</b> Relative movement of visual sensitivity toward shorter wavelengths as rod vision dominates.</p><p><b>Rhodopsin:</b> Rod photopigment composed of opsin and retinal.</p><p><b>Rod:</b> Highly sensitive photoreceptor central to scotopic vision.</p><p><b>Scotopic:</b> Rod-dominated dim-light regime.</p><p><b>Spectral locus:</b> Chromaticity curve traced by monochromatic visible stimuli.</p><p><b>Tristimulus values:</b> Three coordinates specifying a color match in a declared basis.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
