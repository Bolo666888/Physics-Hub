Feynman.add('1-36', 'lessons', [
 {
  "id": "1",
  "title": "The sensation of color",
  "page": 5,
  "groups": [
   {
    "body": "<p>An isolated retinal location does not report a self-contained color. A surface is interpreted relative to its neighbors, the estimated illumination, recent adaptation, edges, and recognized scene structure. If white and red lights illuminate a screen from different directions, an object can cast two shadows. The shadow missing red illumination may look blue-green even when the light arriving there is physically the nominal white source. The visual system compares it with the red-biased surround and discounts a presumed illuminant.</p><p>Two-color projection experiments can produce surprisingly varied appearances when their intensity patterns correspond to a plausible scene. The result does not show that two primary lights span all possible standard color matches. It shows that spatial interpretation and color constancy can infer surface properties from correlated images. A flat random patchwork and a recognizable scene can therefore look different even when built from the same two illumination spectra.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-05-12.webp\" alt=\"Visual adaptation changes the reference used to judge a color · warm surround cool surround · identical centers can look different\"></button><figcaption>Identical central spectra in different surrounds feed adapted comparison channels and produce different reported colors.</figcaption></figure>",
    "heading": "Context is part of the input to perception",
    "major": true
   },
   {
    "body": "<p>Two identical gray squares emit tristimulus vector <span class=\"fl-inline\">(0.30,0.30,0.30)</span>. Square A is surrounded by a red-biased field; Square B is surrounded by a blue-biased field. A spot colorimeter aimed only at the centers reports equality. An observer may report that A appears cooler and B warmer. The instrument and observer disagree only if one falsely assumes they measured the same function. The instrument sampled local light; the observer's nervous system encoded local-to-surround relations.</p>",
    "heading": "Worked Example 1 - Same pixel, different percept",
    "kind": "example"
   },
   {
    "body": "<p>Certain black-and-white rotating patterns produce weak color sensations, sometimes called pattern-induced flicker colors. Different annuli can appear differently colored, and reversing rotation can change or exchange the appearances. Because the pigments receive only achromatic modulation, the phenomenon reveals unequal temporal filtering and contextual interactions among visual channels. It does not create colored photons, and one should not infer a single settled mechanism from the demonstration.</p>",
    "heading": "Temporal structure can evoke color",
    "major": true
   },
   {
    "body": "<p>A spinning black-and-white disk appears to change hue when its rotation reverses under a steady lamp. What changed in the light stimulus at a fixed retinal location?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>Reversal changes the order and timing of the light and dark intervals. It leaves the lamp’s spectrum unchanged. Visual responses take time to build up and decay, so two sequences with the same mean light level can generate different responses.</p>"
   },
   {
    "body": "<p>Color matching supports three receptor dimensions for a typical observer, but later neural signals need not carry raw L-, M-, and S-cone excitations. Useful combinations include a luminance-like channel <i>L+M</i>, a red-green-like channel <i>L-M</i>, and a blue-yellow-like channel comparing S input with an L-plus-M combination. A schematic linear model is</p><span class=\"fl-display\">Y=L+M,\\quad  R_G=L-M,\\quad  B_Y=S-k(L+M)</span><p>where <i>k</i> depends on normalization and circuitry. Real pathways contain multiple cell types, nonlinearities, adaptation, spatial receptive fields, and cortical transformations. The equations are a conceptual coordinate change, not a wiring diagram for every neuron.</p><p>Opponent organization helps explain why a steady red field can produce a greenish aftereffect and why ordinary experience includes red-green and blue-yellow axes. It also demonstrates a key distinction: number of receptor classes, number of neural channels, and number of phenomenological categories are different questions.</p>",
    "heading": "Trichromatic receptors and opponent signals",
    "major": true
   },
   {
    "body": "<p>Transform the cone excitations <span class=\"fl-inline\">(L,M,S)=(0.70,0.40,0.20)</span> to the three model channels with <span class=\"fl-inline\">k=0.50</span>. How do the results change if the circuit first subtracts a background <span class=\"fl-inline\">(0.50,0.50,0.20)</span>?</p><p><b>Solution.</b> Add and subtract the first two components and then subtract half their sum from the third.</p><span class=\"fl-display\">Y=1.10,\\quad  R_G=0.30,\\quad  B_Y=0.20-0.55=-0.35</span><p>Relative to the background the input becomes <span class=\"fl-inline\">(0.20,-0.10,0)</span>. The same transformation now gives</p><span class=\"fl-display\">Y'=0.10,\\qquad R_G'=0.30,\\qquad B_Y'=0-0.05=-0.05.</span><p>The red–green signal is unchanged because the two background terms cancel in <span class=\"fl-inline\">L-M</span>. The other two channels respond to the change in reference. Negative entries represent departures below a baseline.</p>",
    "heading": "Worked Example 2 - Transforming receptor coordinates",
    "kind": "example"
   },
   {
    "body": "<p>The vertebrate retina develops as an outgrowth of the central nervous system. Its layered circuits perform computation before output travels along the optic nerve. Because light can be controlled precisely and output spikes can be recorded, the retina offers a rare opportunity to connect stimulus, circuit, and message. Discovering that a signal reaches the brain is not an explanation; the scientific task is to identify what transformation the pathway performs.</p>",
    "heading": "Retina as accessible brain tissue",
    "major": true
   },
   {
    "body": "<p>Does locating an opponent signal in the retina solve conscious color experience?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>No. An opponent signal shows one way that retinal circuits compare inputs. It constrains what later stages receive. Explaining how the same local input appears in two different scenes also requires an account of how the visual system uses surrounding information.</p>"
   },
   {
    "heading": "Self-check · Recovering the three inputs",
    "kind": "check",
    "body": "<p>A linear model reports <span class=\"fl-inline\">Y=L+M=1.20</span>, <span class=\"fl-inline\">R_G=L-M=-0.20</span> and <span class=\"fl-inline\">B_Y=S-0.50Y=0.10</span>. Can the three receptor excitations be recovered from these signals?</p>",
    "answer": "<p>Add and subtract the first two equations, then undo the subtraction in the third.</p><span class=\"fl-display\">L=\\frac{Y+R_G}{2}=0.50,\\qquad M=\\frac{Y-R_G}{2}=0.70,</span><span class=\"fl-display\">S=B_Y+0.50Y=0.70.</span><p>These three channels preserve the input triple. If only <span class=\"fl-inline\">Y</span> and <span class=\"fl-inline\">B_Y</span> were retained, transferring excitation from <span class=\"fl-inline\">L</span> to <span class=\"fl-inline\">M</span> could leave both recorded values unchanged.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The physiology of the eye",
  "page": 7,
  "groups": [
   {
    "body": "<p>The cornea provides most focusing because the refractive-index change from air to corneal tissue is large. Under water, the external medium has an index close to that of the cornea, so corneal power falls and an unaided human eye becomes strongly farsighted. Goggles restore an air interface. The crystalline lens contributes variable power by changing shape, a process called accommodation. Its graded refractive index and aspheric surfaces help reduce aberration.</p><p>The iris changes pupil diameter. A small pupil limits light but reduces aberrations and increases depth of field; a large pupil collects more light but makes optical imperfections more important. Pupil area scales as the square of diameter, so a diameter change by a factor of four changes area by a factor of sixteen.</p><p>For a reduced-eye approximation, optical power <i>P</i> in diopters is the inverse focal length in meters:</p><span class=\"fl-display\">P=\\frac1f</span><p>Accommodation changes the power needed to image near objects onto a retina at nearly fixed distance. This thin-lens picture is useful for estimates but does not replace the eye's multiple surfaces and graded lens.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-07-17.webp\" alt=\"Light crosses retinal circuitry before photoreceptors transduce it · ganglion cells · bipolar network · rods and cones · light in · signal out\"></button><figcaption>Cornea, lens, iris, photoreceptors, interneurons, ganglion cells, and optic nerve form an optical-neural cascade.</figcaption></figure>",
    "heading": "Optical components",
    "major": true
   },
   {
    "body": "<p>A pupil contracts from <i>6.0 mm</i> to <i>2.0 mm</i>. Ignoring diffraction and transmission changes, the collected-power ratio is</p><span class=\"fl-display\">\\frac{A_2}{A_1}=\\left(\\frac{2.0}{6.0}\\right)^2=\\frac19</span><p>The pupil alone supplies less than one order of magnitude here, far short of the full adaptation range.</p>",
    "heading": "Worked Example 3 - Pupil light collection",
    "kind": "example"
   },
   {
    "body": "<p>A ray reaches the outer corneal surface at <span class=\"fl-inline\">30^\\circ</span> to the normal. Compare its deflection from air and from water. Use <span class=\"fl-inline\">n_{\\rm air}=1.00</span>, <span class=\"fl-inline\">n_{\\rm water}=1.33</span> and <span class=\"fl-inline\">n_{\\rm cornea}=1.37</span>.</p><p><b>Solution.</b> At the same incidence angle, Snell’s law gives</p><span class=\"fl-display\">\\sin\\theta_t=\\frac{n_{\\rm in}}{1.37}\\sin30^\\circ.</span><span class=\"fl-display\">\\theta_{t,\\rm air}\\simeq21.4^\\circ,\\qquad\\theta_{t,\\rm water}\\simeq29.0^\\circ.</span><p>The ray turns about <span class=\"fl-inline\">8.6^\\circ</span> in the first case and just <span class=\"fl-inline\">1.0^\\circ</span> in the second. The smaller index contrast in water greatly reduces the focusing power of the front surface. The lens usually cannot compensate for the lost power. A ray along the normal would pass straight through in both media, so it would miss this effect.</p>",
    "heading": "Worked Example 4 - Why underwater focusing fails",
    "kind": "example"
   },
   {
    "body": "<p>A subset of retinal output enters midbrain pathways controlling pupil constriction, accommodation, and coordinated eye movements. These loops operate without a conscious brightness calculation. Circular iris muscle constricts the pupil; radial mechanisms and sympathetic pathways support dilation. Near response couples accommodation, convergence, and pupil change, while other circuits stabilize gaze and track moving targets.</p><p>Feedback language clarifies the architecture. A blurry retinal image or misaligned binocular target acts as an error signal. Motor pathways adjust lens shape or eye orientation. The corrected image changes the error. This is a closed loop, not a one-way camera.</p>",
    "heading": "Feedback control",
    "major": true
   },
   {
    "body": "<p>Ganglion-cell axons form each optic nerve. At the optic chiasm, fibers are routed so that information from the right visual field of both eyes proceeds mainly to the left cerebral hemisphere, and the left visual field proceeds mainly to the right. Relays through the lateral geniculate nucleus reach primary visual cortex. The routing brings corresponding binocular information together.</p><p>Neighboring retinal points map roughly to neighboring cortical points, a property called retinotopy. The mapping is not uniform. The small foveal region occupies a disproportionately large cortical area-cortical magnification-consistent with fine central vision. A map preserves neighborhood while reallocating representational resources.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-08-15.webp\" alt=\"Retinal signals are reorganized on their route to visual cortex · retina optic nerve chiasm thalamus cortex · signals are compared, routed, and recombined\"></button><figcaption>Visual fields cross selectively at the optic chiasm, relay through the LGN, and map retinotopically to cortex.</figcaption></figure>",
    "heading": "Optic chiasm, visual fields, and retinotopy",
    "major": true
   },
   {
    "body": "<p>A lesion after the optic chiasm in the left visual pathway can impair the right visual field of both eyes rather than one entire eye. The inference follows the routing rule: post-chiasmal pathways are organized primarily by visual hemifield, not by eye of origin.</p>",
    "heading": "Worked Example 5 - Interpreting a field loss",
    "kind": "example"
   },
   {
    "body": "<p>Classic experiments in amphibians and fish showed that severed optic fibers can regrow with substantial restoration of ordered connections. When an eye was surgically rotated in certain experiments, visually guided behavior remained systematically reversed rather than being fully relearned. The result supports strong molecular or developmental mapping cues and shows that behavioral plasticity has limits in that preparation.</p><p>These experiments do not prove that all visual behavior is hardwired. Development combines molecular guidance, activity-dependent refinement, learning, and species-specific plasticity. The clean lesson is narrower: thousands of axons can carry positional identity through biochemical cues, and a nervous system need not learn every mapping from scratch.</p><p>Eye-movement circuits provide another constraint. Muscles could mechanically rotate each eye in many combinations, but accessible neural commands favor conjugate movements, in which eyes move together, and vergence movements, in which they rotate oppositely to fixate different depths. What an organism can command depends on wiring, not merely on available muscles.</p>",
    "heading": "Development, regeneration, and wiring constraints",
    "major": true
   },
   {
    "body": "<p>If neighboring cortical cells represent neighboring retinal regions, must cortex contain a geometrically undistorted picture?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. A map can keep neighbors next to one another while stretching some regions. In vision a small central region of the retina can occupy much more cortical area than an equally large peripheral region. This change of scale preserves approximate neighborhood relations.</p>"
   },
   {
    "heading": "Self-check · Area and exposure",
    "kind": "check",
    "body": "<p>A pupil narrows from <span class=\"fl-inline\">6</span> to <span class=\"fl-inline\">2\\,\\mathrm{mm}</span>. At the same time an integration window grows from <span class=\"fl-inline\">10</span> to <span class=\"fl-inline\">30\\,\\mathrm{ms}</span>. In a model with fixed scene radiance and transmission, what fraction of the original photon count remains?</p>",
    "answer": "<p>Multiply the area ratio by the exposure ratio,</p><span class=\"fl-display\">\\frac{N_2}{N_1}=\\left(\\frac{2}{6}\\right)^2\\frac{30}{10}=\\frac13.</span><p>The longer exposure compensates for only part of the area loss. Matching the original count at this smaller diameter would take <span class=\"fl-inline\">90\\,\\mathrm{ms}</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The rod cells",
  "page": 9,
  "groups": [
   {
    "body": "<p>A rod's outer segment contains many membrane discs densely packed with rhodopsin. Stacking provides a large absorbing area within a narrow cell. Rhodopsin consists of an opsin protein bound to retinal. Absorption changes retinal's configuration and activates a biochemical cascade that changes membrane current. Many molecular steps amplify one photoisomerization into a measurable electrical response.</p><p>The historical lecture speculated about orderly molecules and collective electron motion. Modern phototransduction replaces that speculation with a G-protein cascade involving activated rhodopsin, transducin, phosphodiesterase, cyclic GMP, ion channels, and recovery mechanisms. The durable physical point is that molecular architecture couples a tiny photon event to a macroscopic neural signal.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-10-16.webp\" alt=\"A captured photon changes a rod&#x27;s electrical response · time · rod membrane response · photon · recovery\"></button><figcaption>Disc-stacked rhodopsin converts one absorbed photon into a transient electrical response through biochemical amplification.</figcaption></figure>",
    "heading": "Layered photon capture",
    "major": true
   },
   {
    "body": "<p>Retinal contains a conjugated chain of alternating single and double bonds. Delocalized electrons make optical electronic transitions strong in the visible when the chromophore is embedded in an opsin environment. The opsin tunes the absorption spectrum and controls photochemistry. A classical picture of electrons shifting along a chain is suggestive, but energy levels and transition probabilities require quantum chemistry.</p><p>Humans obtain vitamin A or provitamin-A precursors through diet, and retinal is derived from vitamin A. Severe deficiency reduces effective visual-pigment regeneration and can cause night blindness. Because vitamin A can be toxic in excess, the physics connection should never be turned into unsupervised supplementation advice.</p><p>Photon energy is</p><span class=\"fl-display\">E=\\frac{hc}{\\lambda }</span><p>At <i>500 nm</i>, using <i>hc≈1240 eV nm</i>,</p><span class=\"fl-display\">E\\approx \\frac{1240}{500}\\ \\mathrm{eV}=2.48\\ \\mathrm{eV}</span><p>That energy is comparable to molecular electronic transition scales, which is why visible photons can trigger isomerization without ionizing everything they encounter.</p>",
    "heading": "Retinal, vitamin A, and night vision",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> How much energy does a photon of vacuum wavelength <span class=\"fl-inline\">507\\,\\mathrm{nm}</span> deliver when absorbed by rhodopsin? Express it in joules and electron-volts.</p><p><b>Solution.</b> The frequency is <span class=\"fl-inline\">f=c/\\lambda</span>. Combining this with <span class=\"fl-inline\">E=hf</span> gives <span class=\"fl-inline\">E=hc/\\lambda</span>. Express the wavelength in meters to match the units of the speed of light.</p><span class=\"fl-display\">E=\\frac{(6.626\\times10^{-34})(2.998\\times10^8)}{507\\times10^{-9}}=3.92\\times10^{-19}\\ \\mathrm J</span><p>One electron-volt is <span class=\"fl-inline\">1.602\\times10^{-19}\\,\\mathrm J</span>. Divide the energy in joules by this conversion factor to get <span class=\"fl-inline\">2.45\\,\\mathrm{eV}</span>. Doubling the wavelength would halve the energy per photon.</p>",
    "heading": "Worked Example 6 - Energy of a rhodopsin-absorbed photon",
    "kind": "example"
   },
   {
    "body": "<p>Rod vision can respond to very small numbers of absorbed photons, but losses in ocular media, probabilistic absorption, spontaneous molecular events, and neural noise separate incident photons from conscious detection. A threshold is a statistical criterion, not a magic energy below which physics stops. Pooling across rods improves sensitivity but reduces spatial resolution.</p><p>After a step of light, a receptor or downstream neuron often responds strongly and then settles to a lower sustained level. Adaptation preserves sensitivity to changes instead of continuously using its full response range to announce a constant background. Recovery after light exposure reflects both molecular regeneration and circuit gain changes.</p>",
    "heading": "Sensitivity, noise, and adaptation",
    "major": true
   },
   {
    "body": "<p>If a rod region absorbs each incident photon independently with probability <i>0.30</i>, the probability that none of <i>N=8</i> photons is absorbed is</p><span class=\"fl-display\">P(0)=(1-0.30)^8=0.70^8\\approx 0.0576</span><p>The chance of at least one absorption is <i>1-P(0)≈0.942</i>. Detection probability need not equal this absorption probability and is often lower; later noise, pooling, and decision criteria also create misses and false alarms.</p>",
    "heading": "Worked Example 7 - Absorption probability",
    "kind": "example"
   },
   {
    "body": "<p>Does a brighter steady light necessarily produce taller action potentials?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>No. Receptor potentials can be graded, but axonal action potentials are nearly all-or-none; intensity is commonly represented by timing, rate, and population activity.</p>"
   },
   {
    "heading": "Self-check · Two absorptions required",
    "kind": "check",
    "body": "<p>Eight photons each have an independent probability <span class=\"fl-inline\">0.30</span> of absorption. Suppose a model reports a signal only if at least two are absorbed. What is the signal probability?</p>",
    "answer": "<p>Exclude zero and exactly one absorption. There are eight choices for the lone absorbed photon.</p><span class=\"fl-display\">P(N\\ge2)=1-0.70^8-8(0.30)(0.70)^7\\approx0.745.</span><p>This is less than the probability <span class=\"fl-inline\">0.942</span> of any absorption. A decision threshold can change the reported detection rate even when the absorption probability stays fixed.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The compound (insect) eye",
  "page": 11,
  "groups": [
   {
    "body": "<p>A compound eye contains many optical units called ommatidia. Each samples a limited angular direction through a facet and light-guiding structures. The array can cover a wide field with a thin curved organ and can be excellent at temporal resolution and motion detection. Its spatial resolution is limited by the separation of sampled directions and by diffraction through each small aperture.</p><p>Bees demonstrate that an animal's visible world depends on receptor spectra. Many bees detect near-ultraviolet light that humans cannot see, distinguish flowers through ultraviolet reflectance patterns, and use the polarization pattern of skylight as a navigation cue. Saying a flower is white or a sky patch is featureless therefore silently specifies a human observer.</p>",
    "heading": "Ommatidia and sampled directions",
    "major": true
   },
   {
    "body": "<p>Let <i>r</i> be an effective eye radius and <i>δ</i> an ommatidium diameter. A simple geometrical sampling angle is</p><span class=\"fl-display\">\\Delta\\theta _g\\approx \\frac{\\delta }r</span><p>Making facets smaller improves this term. But diffraction through a small aperture gives an angular scale approximately</p><span class=\"fl-display\">\\Delta\\theta _d\\approx \\frac{\\lambda }{\\delta }</span><p>where a factor such as <i>1.22</i> is omitted because the facet and criterion are idealized. Making facets smaller worsens diffraction. An approximate total is</p><span class=\"fl-display\">\\Delta\\theta (\\delta )\\approx \\frac{\\delta }r+\\frac{\\lambda }{\\delta }</span><p>Minimize by differentiation:</p><span class=\"fl-display\">\\frac{d\\Delta\\theta }{d\\delta }=\\frac1r-\\frac{\\lambda }{\\delta ^2}=0</span><p>so</p><span class=\"fl-display\">\\delta _{\\mathrm{opt}}=\\sqrt{\\lambda  r}</span><p>At this optimum the two contributions are equal, and</p><span class=\"fl-display\">\\Delta\\theta _{\\min}\\approx 2\\sqrt{\\frac{\\lambda }r}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-13-13.webp\" alt=\"Many narrow ommatidia sample different directions · separate directions\"></button><figcaption>Facet sampling improves as ommatidia shrink, while diffraction worsens, producing an optimum near the geometric mean.</figcaption></figure>",
    "heading": "Geometry-diffraction tradeoff",
    "major": true
   },
   {
    "body": "<p>Take an effective eye radius <span class=\"fl-inline\">r=3.0\\,\\mathrm{mm}</span> and wavelength <span class=\"fl-inline\">\\lambda=400\\,\\mathrm{nm}</span>. Estimate the facet diameter that minimizes the sum of geometric and diffraction blur.</p><p><b>Solution.</b> At the optimum the two angle estimates are equal, <span class=\"fl-inline\">\\delta/r=\\lambda/\\delta</span>. Convert both lengths to meters before taking their geometric mean.</p><span class=\"fl-display\">\\delta _{\\mathrm{opt}}=\\sqrt{(4.00\\times10^{-7})(3.00\\times10^{-3})}\\ \\mathrm m=3.46\\times10^{-5}\\ \\mathrm m=34.6\\ \\mu\\mathrm m</span><p>Each term contributes about <span class=\"fl-inline\">0.0115</span> radian. Adding the two gives</p><span class=\"fl-display\">2\\sqrt{\\frac{4.00\\times10^{-7}}{3.00\\times10^{-3}}}=0.0231\\ \\mathrm{rad}=1.32^\\circ</span><p>The omitted diffraction factor and biological optics affect the exact angle. The equal contributions check that the diameter balances the two effects.</p>",
    "heading": "Worked Example 8 - Bee-scale optimum",
    "kind": "example"
   },
   {
    "body": "<p>The eye radius grows by a factor of four at fixed wavelength. How do the best facet diameter and smallest angular blur change?</p><p><b>Solution.</b> Substitute <span class=\"fl-inline\">4r</span> for <span class=\"fl-inline\">r</span> in both expressions and form ratios.</p><span class=\"fl-display\">\\frac{\\delta_{\\rm opt}(4r)}{\\delta_{\\rm opt}(r)}=\\frac{\\sqrt{4\\lambda r}}{\\sqrt{\\lambda r}}=2,</span><span class=\"fl-display\">\\frac{\\Delta\\theta_{\\min}(4r)}{\\Delta\\theta_{\\min}(r)}=\\sqrt{\\frac{r}{4r}}=\\frac12.</span><p>For the preceding example the radius becomes <span class=\"fl-inline\">12\\,\\mathrm{mm}</span>. The best diameter is then about <span class=\"fl-inline\">69.3\\,\\mu\\mathrm m</span> and the blur is <span class=\"fl-inline\">0.662^\\circ</span>. Larger facets collect more light while the larger eye keeps their angular separation small.</p>",
    "heading": "Worked Example 9 - Scaling the eye",
    "kind": "example"
   },
   {
    "body": "<p>One should not ask why an insect failed to evolve a tiny human eye without considering scale. A camera eye needs focal length and volume. A compound eye lays sampling units over a surface and provides wide-field, low-latency information in a compact depth. Evolution selects an adequate package for behavior, development, mass, and energy-not a single abstract resolution number.</p>",
    "heading": "Engineering interpretation",
    "major": true
   },
   {
    "body": "<p>Why would halving each facet diameter eventually make fine details harder to see? Start at the optimum and hold the eye radius and wavelength fixed.</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>At the optimum each contribution is <span class=\"fl-inline\">a=\\sqrt{\\lambda/r}</span>. Halving the diameter halves the sampling angle but doubles the diffraction angle.</p><span class=\"fl-display\">\\Delta\\theta_{\\rm new}=\\tfrac12a+2a=\\tfrac52a.</span><p>Relative to <span class=\"fl-inline\">2a</span>, the blur has increased by <span class=\"fl-inline\">25\\%</span>. The collecting area also falls to one quarter. Adjacent facets then sample overlapping blurred views with fewer photons.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Other eyes",
  "page": 14,
  "groups": [
   {
    "body": "<p>Color vision has evolved repeatedly. Birds, fish, reptiles, insects, and some mammals can possess receptor sets that differ from human trichromacy; some include ultraviolet sensitivity or more than three cone classes. Ecological significance must be tested rather than inferred from human aesthetics. A flower's reflectance may guide pollinators, a plumage spectrum may guide mates, and a prey signal may exploit a predator's channels.</p><p>Historical broad claims such as most mammals cannot see color are now too crude. Many mammals are dichromatic, some primates are routinely trichromatic, and variation occurs within species. The comparative lesson is that an object's signal is defined relative to a receiver.</p>",
    "heading": "Diversity of spectral worlds",
    "major": true
   },
   {
    "body": "<p>Cephalopods such as octopuses and squids evolved camera-type eyes independently of vertebrates. Both designs use an aperture, lens, fluid-filled chamber, and retina to form an image. This is convergent evolution: similar physical problems can favor similar system-level solutions.</p><p>There is also a striking difference. Vertebrate photoreceptors point away from incoming light behind layers of neurons, and axons leave through the retina to create an optic disc. Cephalopod photoreceptors face incoming light, with neural wiring behind them, so they lack an analogous vertebrate blind spot. Calling one design perfect would still be simplistic; development, receptor structure, polarization sensitivity, blood supply, and neural organization involve other tradeoffs.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-36T-15-21.webp\" alt=\"Different eye designs trade sensitivity, resolution, and field of view · pinhole · sharp / dim · lens · bright / focused · compound · wide / sampled · no design maximizes every performance measure\"></button><figcaption>Vertebrate and cephalopod camera eyes converge optically but differ in retinal orientation and optic-nerve exit.</figcaption></figure>",
    "heading": "Convergent camera eyes",
    "major": true
   },
   {
    "body": "<p>Imagine comparing two eyes with the same optics and different receptor spacing. Two distant points separated by a small angle <span class=\"fl-inline\">\\theta</span> form images separated by approximately <span class=\"fl-inline\">f\\theta</span>, where <span class=\"fl-inline\">f</span> is the focal length. For <span class=\"fl-inline\">f=20\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">\\theta=0.001\\,\\mathrm{rad}</span>, the image separation is <span class=\"fl-inline\">20\\,\\mu\\mathrm m</span>.</p><p>Receptors spaced by <span class=\"fl-inline\">5\\,\\mu\\mathrm m</span> span this gap in four steps. Receptors spaced by <span class=\"fl-inline\">40\\,\\mu\\mathrm m</span> may collect both images in one element. A larger pupil can narrow the diffraction spot, yet the receptor array still limits the detail that can be sampled. Conversely, closely packed receptors cannot restore contrast already lost to optical blur.</p>",
    "heading": "Two limits on seeing fine detail"
   },
   {
    "body": "<p>For a circular pupil of diameter <i>D=10 mm</i> at <i>λ=500 nm</i>, the Rayleigh angle is approximately</p><span class=\"fl-display\">\\theta =1.22\\frac{\\lambda }D=1.22\\frac{5.00\\times10^{-7}}{1.00\\times10^{-2}}=6.10\\times10^{-5}\\ \\mathrm{rad}</span><p>A large eye can have excellent diffraction-limited resolution, though receptor spacing and aberrations may dominate in practice.</p>",
    "heading": "Worked Example 10 - Diffraction and a large pupil",
    "kind": "example"
   },
   {
    "body": "<p>Does independent evolution of a lens prove that all internal wiring must also match?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>No. The same optical requirement of focusing rays from a point can favor a similar lens shape in different eyes. That constraint does not specify how receptors and nerve fibers must be arranged or how the resulting signals are combined.</p>"
   },
   {
    "heading": "Self-check · Which limit matters?",
    "kind": "check",
    "body": "<p>An ideal circular pupil of diameter <span class=\"fl-inline\">10\\,\\mathrm{mm}</span> receives <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> light. A receptor array can distinguish angular separations down to <span class=\"fl-inline\">1.0\\times10^{-4}\\,\\mathrm{rad}</span>. Would doubling the pupil diameter halve the smallest separation resolved by the whole eye?</p>",
    "answer": "<p>Use the larger of the optical and sampling limits in this model. The diffraction angles before and after the change are</p><span class=\"fl-display\">\\theta_1=1.22\\frac{\\lambda}{D}=6.10\\times10^{-5}\\,\\mathrm{rad},</span><span class=\"fl-display\">\\theta_2=\\theta_1/2=3.05\\times10^{-5}\\,\\mathrm{rad}.</span><p>Both are finer than the receptor limit, so the predicted separation stays at <span class=\"fl-inline\">1.0\\times10^{-4}\\,\\mathrm{rad}</span>. The aperture still changes light collection.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Neurology of vision",
  "page": 15,
  "groups": [
   {
    "body": "<p>An action potential is a stereotyped electrical pulse traveling along an axon. Stronger stimulation does not ordinarily make proportionally taller spikes in that axon. It can change firing rate, spike timing, latency, synchrony, or which neurons participate. A refractory interval limits how soon another spike can occur.</p><p>When a steady light turns on, a visual neuron may fire a rapid transient burst and then settle to a lower sustained rate. Turning the light off may suppress firing or drive a different response. The system encodes changes and maintained conditions with multiple channels; a plot of spikes must be read over time, not reduced to one amplitude.</p>",
    "heading": "What a spike train can encode",
    "major": true
   },
   {
    "body": "<p>An axon produces 12 spikes in the first <span class=\"fl-inline\">0.20\\,\\mathrm s</span> of illumination and 8 spikes in a later <span class=\"fl-inline\">1.0\\,\\mathrm s</span> window. How much does its mean firing rate change?</p><p><b>Solution.</b> The windows differ in length. Divide each count by the duration of its own window.</p><span class=\"fl-display\">r_{\\rm onset}=\\frac{12}{0.20\\,\\mathrm s}=60\\,\\mathrm{s^{-1}},</span><span class=\"fl-display\">r_{\\rm later}=\\frac{8}{1.0\\,\\mathrm s}=8\\,\\mathrm{s^{-1}}.</span><p>The initial rate is <span class=\"fl-inline\">60/8=7.5</span> times the later rate. Comparing only the counts would suggest a factor of <span class=\"fl-inline\">12/8=1.5</span>. The rate can carry a strong change of signal even when individual spikes have the same height.</p>",
    "heading": "Worked Example 11 - Rate code",
    "kind": "example"
   },
   {
    "body": "<p>Experiments on the horseshoe-crab compound eye revealed that illumination of neighboring ommatidia can reduce the firing of a recorded unit. In a simple linear model,</p><span class=\"fl-display\">y_i=e_i-\\sum_{j\\ne i}w_{ij}e_j,\\quad  w_{ij}\\ge0</span><p>where <i>e<sub>i</sub></i> is direct excitation and nearby weights are larger. Uniform illumination creates excitation and inhibition everywhere, reducing the output. Near a bright-dark boundary, a bright-side unit has fewer bright neighbors on one side, so it receives less inhibition and responds more strongly than a unit deep inside the bright region. A dark-side unit near the edge can be suppressed relative to deep dark. The boundary is exaggerated.</p><p>This is not an outline painted onto the world. It is a neural derivative-like operation that emphasizes spatial change. Similar center-surround organization occurs in vertebrate retina, although its circuitry and cell diversity are more complex.</p>",
    "heading": "Lateral inhibition",
    "major": true
   },
   {
    "body": "<p>Three cells have direct excitations <span class=\"fl-inline\">(10,10,0)</span>. Each immediately adjacent cell contributes inhibition with weight <span class=\"fl-inline\">0.20</span>. What does this model predict at the dark edge?</p><p><b>Solution.</b> Cell 1 has only one neighbor. Cell 2 has a bright neighbor and a dark one. Cell 3 gets no direct excitation but receives inhibition from cell 2.</p><span class=\"fl-display\">y_1=10-0.20(10)=8</span><span class=\"fl-display\">y_2=10-0.20(10)-0.20(0)=8</span><span class=\"fl-display\">y_3=0-0.20(10)=-2</span><p>The negative output of cell 3 is a signed model signal. A nonnegative rate model can use <span class=\"fl-inline\">r_i=\\max(0,y_i)</span>, giving <span class=\"fl-inline\">(8,8,0)</span>. The two bright cells still have equal outputs because each has exactly one bright neighbor. A comparison with a fully surrounded bright cell is needed to demonstrate the bright-side enhancement.</p>",
    "heading": "Worked Example 12 - Three-cell inhibition",
    "kind": "example"
   },
   {
    "body": "<p>Consider five cells, one center and four neighbors. The center always receives excitation <span class=\"fl-inline\">10</span>. Each bright neighbor also receives <span class=\"fl-inline\">10</span>, each dark neighbor receives zero and the inhibitory weight is <span class=\"fl-inline\">0.15</span>. Compare uniform brightness with a boundary where only two neighbors are bright.</p><p><b>Solution.</b> Count the bright neighbors in the inhibitory sum, keeping the center fixed.</p><span class=\"fl-display\">y_{\\rm uniform}=10-4(0.15)(10)=4,</span><span class=\"fl-display\">y_{\\rm edge}=10-2(0.15)(10)=7.</span><p>The edge signal is <span class=\"fl-inline\">7/4=1.75</span> times the interior signal because two inhibitory contributions are missing. The local incident light on the central cell is unchanged.</p>",
    "heading": "Worked Example 13 - Uniform field versus edge",
    "kind": "example"
   },
   {
    "body": "<p>Recordings from frog optic nerve historically revealed fibers responding preferentially to sustained edges, moving convex dark objects, changes in contrast, dimming, or widespread darkness. The memorable idea of a bug detector captures the ecological usefulness of a small moving-object channel. The scientific conclusion should be phrased carefully: individual output pathways pool over regions and respond selectively to particular spatiotemporal patterns. They do not transmit a complete pixel image for an inner viewer.</p><p>Modern neuroscience identifies many retinal ganglion-cell types and parallel pathways. Selectivity is distributed, context dependent, and refined downstream. The lecture's categories remain excellent examples of experimental logic: use naturalistic stimuli, record one axon, map its receptive field, and ask what feature best predicts its spike train.</p>",
    "heading": "Feature-selective messages",
    "major": true
   },
   {
    "body": "<p>Can a translating edge reveal a receptive field if a cell also responds to changes in overall brightness?</p><p><b>Solution.</b> Use a periodic pattern of equal-width bright and dark bars. Move it across a window containing an integer number of periods. A bright bar leaving one side reenters at the other. At every position the mean luminance is</p><span class=\"fl-display\">\\bar L=\\tfrac12 L_{\\rm bright}+\\tfrac12 L_{\\rm dark}.</span><p>With bar luminances of <span class=\"fl-inline\">80</span> and <span class=\"fl-inline\">20\\,\\mathrm{cd/m^2}</span> the mean stays at <span class=\"fl-inline\">50\\,\\mathrm{cd/m^2}</span>. Record spikes against edge position, including stationary presentations in random order. Compare with a uniform field at the same mean.</p><p>A reproducible response at particular boundary positions rules out a detector of the global mean alone. Also test small spots, uniform flashes and reversed contrast. A cell responding only to local brightness could otherwise look edge selective as the bars pass.</p>",
    "heading": "Worked Example 14 - Designing a receptive-field test",
    "kind": "example"
   },
   {
    "body": "<p>Edges, motion, dimming, and local contrast are compact descriptions useful for survival and behavior. They reduce redundancy: neighboring pixels in natural scenes are often similar, while boundaries carry information about objects. Yet recognizing a face or reaching for a cup requires integration across many retinal and cortical stages. Early feature extraction is a beginning, not a homunculus that sees the coded messages.</p>",
    "heading": "From edge messages to scene perception",
    "major": true
   },
   {
    "body": "<p>Why can a line drawing be recognizable even though objects have no literal black outlines?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>At an object boundary the light reaching the eye often changes abruptly. A drawn line creates strong local contrast at the corresponding position. Its geometry preserves information such as junctions and occlusion, which can be enough to recognize the shape even when most shading is absent.</p>"
   },
   {
    "heading": "Self-check · Recovering inhibition from an edge",
    "kind": "check",
    "body": "<p>A center with excitation <span class=\"fl-inline\">10</span> is surrounded by four identical neighbors. Each bright neighbor supplies excitation <span class=\"fl-inline\">10</span> and a dark one supplies zero. The center output rises from <span class=\"fl-inline\">4</span> to <span class=\"fl-inline\">7</span> when two bright neighbors turn dark. Infer the weight per neighbor and predict the output with only one bright neighbor.</p>",
    "answer": "<p>Removing two inhibitory contributions restores <span class=\"fl-inline\">7-4=3</span> units. The two changed neighbors together lost <span class=\"fl-inline\">20</span> units of excitation, so the weight is</p><span class=\"fl-display\">w=\\frac{7-4}{2(10)}=0.15.</span><p>With one bright neighbor the output is <span class=\"fl-inline\">10-0.15(10)=8.5</span>. Restoring all four gives <span class=\"fl-inline\">10-4(0.15)(10)=4</span>, a check on the inferred weight.</p>"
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
    "body": "<p>The chapter can be compressed into a sequence:</p><ul><li>1 optical surfaces form a retinal image;</li><li>2 photopigments absorb photons and biochemical cascades change receptor currents;</li><li>3 retinal networks compare signals across wavelength, position, and time;</li><li>4 ganglion cells encode selected results in spike trains;</li><li>5 pathways route visual fields, control pupils and gaze, and preserve retinotopic relations;</li><li>6 higher systems integrate parallel features into behavior and perception.</li></ul><p>Each stage loses some information and creates useful invariances. Three cone integrals lose the full spectrum but preserve color matches. Center-surround circuits reduce sensitivity to uniform level but preserve contrast. Adaptation reduces absolute coding but expands operating range. Feature-selective channels discard irrelevant detail while emphasizing behaviorally useful change.</p>",
    "heading": "The information pipeline",
    "major": true
   },
   {
    "body": "<p>First draw the system boundary. Are you calculating ray refraction, photon absorption, receptor response, a spike rate, or reported appearance? Next identify the relevant scale: pupil diameter, wavelength, eye radius, receptor spacing, adaptation time, or receptive-field width. Then write the competing terms. For a compound eye, one term improves and another worsens as facet size changes. For lateral inhibition, excitation and weighted neighborhood subtraction compete. Finally check limiting cases.</p><p>For <i>Δθ=δ/r+λ/δ</i>, <i>δ→0</i> must make diffraction diverge, and <i>δ→∞</i> must make sampling blur diverge. For inhibition, setting all <i>w<sub>ij</sub>=0</i> must restore direct excitation. For pupil area, halving diameter must quarter the area. A formula that fails these checks is misapplied.</p>",
    "heading": "A quantitative problem-solving protocol",
    "major": true
   },
   {
    "heading": "Four deeper connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The operation <i>y<sub>i</sub>=e<sub>i</sub>-Σ<sub>j</sub>w<sub>ij</sub>e<sub>j</sub></i> resembles convolution with a center-surround kernel. In Fourier language it suppresses slowly varying spatial components and preserves a band of contrasts. The biological circuit and a digital edge filter share mathematics without being identical machines.</p>",
    "heading": "Connection 1 - The retina performs spatial filtering"
   },
   {
    "body": "<p>The compound-eye optimum is a geometric mean because the cost contains a term proportional to size and another inversely proportional to size. The same calculus appears in impedance matching, uncertainty balances, and economic tradeoffs. An optimum is meaningful only after the cost function and omitted constraints are stated.</p>",
    "heading": "Connection 2 - Eye design is constrained optimization"
   },
   {
    "body": "<p>Visible photon energies are electron-volts, the scale of molecular electronic changes. A photoreceptor is therefore a quantum detector embedded in a noisy biochemical amplifier. Individual absorption is quantized even when average illumination is treated classically.</p>",
    "heading": "Connection 3 - Molecular absorption links optics to quantum mechanics"
   },
   {
    "body": "<p>A retinotopic map preserves neighborhood, an opponent transform preserves color differences, and a spike train preserves selected temporal information. None is a literal miniature image. Physics often advances by choosing representations that preserve exactly the relations needed for prediction.</p>",
    "heading": "Connection 4 - Neural codes are representations, not copies"
   },
   {
    "body": "<p>Three receptor dimensions constrain matches. Opponent and contextual circuits transform them before conscious report.</p>",
    "heading": "Misconception 1: \"Three pigments create three conscious color notes\"",
    "kind": "alert"
   },
   {
    "body": "<p>The local spectrum may be unchanged white-source light; its surround and inferred illumination can change appearance.</p>",
    "heading": "Misconception 2: \"A colored shadow contains colored light of the perceived hue\"",
    "kind": "alert"
   },
   {
    "body": "<p>The air-cornea interface provides most power in an unaided human eye; the lens adjusts focus.</p>",
    "heading": "Misconception 3: \"The lens supplies all focusing power\"",
    "kind": "alert"
   },
   {
    "body": "<p>Area changes are modest compared with molecular and neural adaptation.</p>",
    "heading": "Misconception 4: \"The pupil explains the full sensitivity range\"",
    "kind": "alert"
   },
   {
    "body": "<p>It has retinotopic organization with strong distortions such as foveal magnification and feature-specific circuitry.</p>",
    "heading": "Misconception 5: \"The visual cortex contains an undistorted photograph\"",
    "kind": "alert"
   },
   {
    "body": "<p>They demonstrate powerful targeting constraints in particular species and preparations, not absence of learning.</p>",
    "heading": "Misconception 6: \"Regrowth experiments prove behavior is entirely hardwired\"",
    "kind": "alert"
   },
   {
    "body": "<p>Delocalization is useful intuition; actual absorption is a quantum transition shaped by molecular orbitals and protein environment.</p>",
    "heading": "Misconception 7: \"Conjugated bonds absorb because one classical electron slides freely end to end\"",
    "kind": "alert"
   },
   {
    "body": "<p>Geometrical sampling improves, but diffraction and photon collection worsen.</p>",
    "heading": "Misconception 8: \"Smaller ommatidia always improve resolution\"",
    "kind": "alert"
   },
   {
    "body": "<p>Action-potential amplitude is stereotyped; rate, timing, recruitment, and pattern carry stimulus information.</p>",
    "heading": "Misconception 9: \"A stronger stimulus makes a taller nerve spike\"",
    "kind": "alert"
   },
   {
    "body": "<p>It changes response near spatial gradients. The perceived contour is an interpretation of enhanced contrast.</p>",
    "heading": "Misconception 10: \"Lateral inhibition draws lines around objects\"",
    "kind": "alert"
   },
   {
    "body": "<p>Feature-selective signals contribute to distributed behavior; there is no inner screen-watcher.</p>",
    "heading": "Misconception 11: \"A frog optic nerve sends an object label to a tiny observer\"",
    "kind": "alert"
   },
   {
    "body": "<p>Designs balance volume, development, energy, environment, behavior, and ancestry, not resolution alone.</p>",
    "heading": "Misconception 12: \"Evolution aims for the optically best eye\"",
    "kind": "alert"
   },
   {
    "heading": "Extended learning laboratory",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>To discover where a context effect arises, manipulate one stage at a time. First verify the local spectrum with a spectroradiometer. Next vary surround wavelength while holding central cone excitations approximately fixed. Then vary the temporal sequence: simultaneous surround, prior adaptation only, or surround added after the central patch. Finally alter scene structure while keeping channel images statistically similar.</p><p>Different results constrain different mechanisms. A persistent effect with equal local spectrum rules out a purely local radiometric explanation. A change after prolonged adaptation implicates gain or baseline shifts. An effect requiring spatial adjacency implicates receptive fields or later relational computation. A stronger effect in a recognizable scene suggests illuminant and object inference beyond a simple center-surround kernel.</p>",
    "heading": "Laboratory 1 - Color context as a systems-identification problem",
    "major": true
   },
   {
    "body": "<p>A subject matches a test patch against a comparison patch. Does a red surround have a different effect after adaptation? Measure the comparison setting in four conditions, using randomized blocks with enough time to reset adaptation.</p><p><b>Solution.</b> Suppose the settings on a common scale are <span class=\"fl-inline\">10,10</span> for neutral and red surrounds before adaptation and <span class=\"fl-inline\">10,14</span> afterward. Subtract the neutral setting within each history. The change in this surround effect is</p><span class=\"fl-display\">(14-10)-(10-10)=4.</span><p>An additive model predicts zero for this difference. The surround changes the match only after adaptation in these data. Averaged over the two histories it still has a main effect of <span class=\"fl-inline\">2</span> units. Likewise, the average effect of adaptation is <span class=\"fl-inline\">2</span> units. Repeat the measurements to estimate the uncertainty of all three contrasts.</p>",
    "heading": "Worked Example 15 - Factorial context design",
    "kind": "example"
   },
   {
    "body": "<p>A schematic eye can be treated as one thin lens forming an image on a retina a fixed distance <i>s'</i> away:</p><span class=\"fl-display\">\\frac1f=\\frac1s+\\frac1{s'}</span><p>For a distant target <i>s→∞</i>, <i>f≈ s'</i>. For a near target, <i>1/s</i> is nonzero and the eye must increase power <i>1/f</i>. If the retinal distance is <i>17 mm</i>, the distant reduced-eye power is approximately <i>58.8 D</i>. A target at <i>0.25 m</i> adds roughly <i>4.0 D</i> of required power in the simple model.</p><p>Real eyes have multiple refracting surfaces, principal planes, graded index, and aberrations. Diopter addition is still a useful estimate because near vergence changes by roughly inverse distance. A correct learner uses the reduced eye for scale and the full optical model for diagnosis or precision.</p>",
    "heading": "Laboratory 2 - Reduced-eye calculation and its boundaries",
    "major": true
   },
   {
    "body": "<p>With fixed image distance <i>s'=0.017 m</i> and object distance <i>s=0.25 m</i>,</p><span class=\"fl-display\">P=\\frac1f=\\frac1{0.25}+\\frac1{0.017}=4.0+58.8=62.8\\ \\mathrm D</span><p>Relative to distant focus, the accommodation demand is about <i>4.0 D</i>.</p>",
    "heading": "Worked Example 16 - Near demand",
    "kind": "example"
   },
   {
    "body": "<p>An optical point image is useful only if receptors sample it and neural circuits preserve differences. If receptor center-to-center spacing on the retina is <i>s<sub>r</sub></i> and effective eye focal length is <i>f<sub>e</sub></i>, a small angular sampling interval is approximately</p><span class=\"fl-display\">\\Delta\\theta _s\\approx \\frac{s_r}{f_e}</span><p>For <i>s<sub>r</sub>=2.5 μ m</i> and <i>f<sub>e</sub>=17 mm</i>, the scale is <i>1.47×10<sup>−4</sup> rad</i>, about <i>0.50</i> arcminute. Resolving a pattern generally requires multiple samples and is also limited by optics.</p><p>Peripheral receptors feed more convergent circuits and receive less cortical area per visual degree. Thus acuity loss cannot be attributed to optics alone. An experiment that projects equally sharp stabilized images at different eccentricities still finds neural sampling differences. Conversely, enlarging a peripheral target partly compensates for reduced cortical magnification, an idea used in cortical-scaling studies.</p>",
    "heading": "Laboratory 3 - Sampling, acuity, and cortical allocation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For retinal receptors <span class=\"fl-inline\">2.5\\,\\mu\\mathrm m</span> apart and an effective focal length of <span class=\"fl-inline\">17\\,\\mathrm{mm}</span>, estimate the angular spacing in arcminutes. Use <span class=\"fl-inline\">3438</span> arcminutes per radian.</p><p><b>Solution.</b> At small angles the image spacing is approximately focal length times angle. Put both lengths in meters before dividing.</p><span class=\"fl-display\">\\Delta\\theta_s\\simeq\\frac{2.5\\times10^{-6}}{17\\times10^{-3}}\\,\\mathrm{rad}\\simeq1.47\\times10^{-4}\\,\\mathrm{rad}.</span><p>Multiply by the conversion factor to cancel radians.</p><span class=\"fl-display\">(1.47\\times10^{-4})(3438)\\approx 0.505\\ \\mathrm{arcmin}</span><p><b>Check.</b> A pattern with a period of one arcminute would have only about two receptor intervals per period. Even a sharp image can then be hard to distinguish from another pattern. The spacing alone does not establish visual acuity.</p>",
    "heading": "Worked Example 17 - Sampling angle",
    "kind": "example"
   },
   {
    "body": "<p>Phototransduction must amplify real photons while rejecting noise. A single activated rhodopsin can influence many transducin molecules; downstream enzymes affect many cyclic-GMP molecules; channel changes alter current over time. Amplification makes single-photon-scale signals possible but also means a spontaneous pigment activation can resemble a photon event.</p><p>The decision problem is statistical. Lowering a neural threshold detects more weak signals but increases false positives. Pooling across rods improves the chance that at least one photon is absorbed, yet it also pools dark noise and sacrifices location precision. Evolution and adaptation tune this tradeoff to environment.</p>",
    "heading": "Laboratory 4 - Molecular amplification and false events",
    "major": true
   },
   {
    "body": "<p>Suppose a pooled circuit reports light if at least two of ten rods signal. Under darkness each rod has false-event probability <i>0.01</i>. Assume independent rods. Compute the probability of fewer than two signals and subtract it from one. The probability of no false events is <i>0.99<sup>10</sup>=0.90438…</i>. Exactly one rod can be chosen in ten ways. Each choice requires a signal there and silence at the other nine, giving <i>10(0.01)(0.99)<sup>9</sup>≈0.09135</i>. Keeping the unrounded probabilities until the final subtraction gives the probability of a false report.</p><span class=\"fl-display\">1-0.99^{10}-10(0.01)(0.99)^9\\approx 0.00427</span><p>The threshold suppresses isolated noise but may miss a single absorbed photon.</p>",
    "heading": "Worked Example 18 - A toy detection criterion",
    "kind": "example"
   },
   {
    "body": "<p>The two-term angular model omits sensitivity. For a fixed angular acceptance, exposure and radiance, the expected photon count per facet is proportional to collecting area, <span class=\"fl-inline\">N\\propto\\delta^2</span>. A smaller facet has both a larger diffraction angle and a smaller photon count.</p><p>For example, penalize fractional shot noise by adding <span class=\"fl-inline\">w/\\sqrt{N}</span> to the angular cost. Choose <span class=\"fl-inline\">w</span> in radians so the terms share units. With <span class=\"fl-inline\">N=k\\delta^2</span>, the new penalty is <span class=\"fl-inline\">w/(\\sqrt{k}\\,\\delta)</span>. It increases the coefficient of the diffraction-like term and favors a larger facet. A cost proportional to <span class=\"fl-inline\">1/N</span> would vary as <span class=\"fl-inline\">1/\\delta^2</span> instead.</p><p>A nocturnal insect might also pool signals across facets. Fast flight can make integration time expensive. Check the best diameter against the available eye size and the requirements of the task.</p>",
    "heading": "Laboratory 5 - Compound-eye optimization with photon cost",
    "major": true
   },
   {
    "body": "<p>A facet collects an average of <span class=\"fl-inline\">400</span> photons in one integration. If its diameter is halved, how long must the new integration be to recover the original signal-to-noise ratio?</p><p><b>Solution.</b> Hold the angular acceptance, radiance and efficiency fixed. The mean count scales with area times duration. In the original time the smaller facet collects</p><span class=\"fl-display\">N'=400\\left(\\frac12\\right)^2=100.</span><p>For Poisson counts the noise is <span class=\"fl-inline\">\\sqrt N</span>, so the ratio <span class=\"fl-inline\">N/\\sqrt N</span> falls from <span class=\"fl-inline\">20</span> to <span class=\"fl-inline\">10</span>. Recovering <span class=\"fl-inline\">400</span> counts now takes four times as long. The cost is extra blur for a moving target.</p>",
    "heading": "Worked Example 19 - Photon scaling",
    "kind": "example"
   },
   {
    "body": "<p>Linear polarization describes electric-field orientation, but a receptor detects absorbed energy. Directional pigment organization or optical microstructure can make absorption depend on orientation, a property called dichroism. Comparing differently oriented receptors then supplies polarization contrast.</p><p>An experiment must prevent intensity artifacts. Rotating a real polarizer can slightly change transmission, reflect stray light, or reveal mechanical cues. Use a depolarizer control, monitor radiance, conceal rotations, and rotate the animal or stimulus coordinate independently. A response that follows polarization angle rather than apparatus position supports genuine polarization sensitivity.</p>",
    "heading": "Laboratory 6 - Polarization sensing without a polarizing filter myth",
    "major": true
   },
   {
    "body": "<p>Two analyzer channels at <i>0<sup>°</sup></i> and <i>90<sup>°</sup></i> obey Malus-like responses <i>R<sub>0</sub>=Icos<sup>2</sup>θ</i> and <i>R<sub>90</sub>=Isin<sup>2</sup>θ</i>. Their normalized opponent signal is</p><span class=\"fl-display\">\\frac{R_0-R_{90}}{R_0+R_{90}}=\\cos 2\\theta</span><p>Dividing by the sum makes the signal insensitive to overall intensity in the ideal model.</p>",
    "heading": "Worked Example 20 - A toy polarization response",
    "kind": "example"
   },
   {
    "body": "<p>In a continuous one-dimensional approximation, subtracting a local average from the center resembles</p><span class=\"fl-display\">y(x)=e(x)-\\int w(x-x')e(x')\\,dx'</span><p>If the weights integrate nearly to one, a uniform field produces little output. A slow gradient produces modest output, and a sharp step produces a large localized response. A center-surround filter is therefore related to a spatial high-pass or band-pass operation.</p><p>Real retinal receptive fields have ON-center and OFF-center types, separate temporal responses, nonlinear rectification, and adaptation. Both signs are needed: an ON-center cell highlights increments, while an OFF-center cell highlights decrements. Together they encode boundaries without requiring negative firing rates.</p>",
    "heading": "Laboratory 7 - Lateral inhibition as a difference operator",
    "major": true
   },
   {
    "body": "<p>Let a center excitation be <i>10</i> and four neighbor weights each be <i>0.25</i> on neighbor excitations <i>10</i>. Then</p><span class=\"fl-display\">y=10-4(0.25)(10)=0</span><p>At a boundary with only two bright neighbors, <i>y=10-2(0.25)(10)=5</i>. The physical bright level is identical; neighborhood structure changed the output.</p>",
    "heading": "Worked Example 21 - Uniform-input cancellation",
    "kind": "example"
   },
   {
    "body": "<p>Present a small flashing probe on a grid and estimate how each location changes spike probability. Reverse contrast, change probe size, and vary timing. A spatial map that excites at the center and suppresses around it supports a center-surround model. Then test the fitted model on moving edges and natural scenes not used for fitting.</p><p>Model comparison matters because many labels can fit one favorite stimulus. A neuron responding to a moving dark dot might encode darkness, motion, edge curvature, onset, or a particular combination. Orthogonal stimulus variations separate these hypotheses. Cross-validation prevents a complicated descriptive model from merely memorizing trials.</p>",
    "heading": "Laboratory 8 - Receptive-field mapping and model selection",
    "major": true
   },
   {
    "body": "<p>A dot flashes once at each of four positions, spaced by <span class=\"fl-inline\">1^\\circ</span>, at intervals of <span class=\"fl-inline\">50\\,\\mathrm{ms}</span>. How could you test whether a cell prefers rightward motion?</p><p><b>Solution.</b> Present the same four flashes in forward, reverse and shuffled orders. Keep the background, flash duration, brightness and onset spacing fixed. For the two ordered sequences the first-to-last displacement and time give</p><span class=\"fl-display\">v=\\frac{\\pm3^\\circ}{3(0.050\\,\\mathrm s)}=\\pm20^\\circ/\\mathrm s.</span><p>All three conditions have the same total light exposure at each point. Vary the starting position across trials so that an onset near one particular location cannot consistently favor one order. Compare spike counts in equal time windows. Stronger responses to both ordered sequences than to shuffles suggest sensitivity to the sequence. A repeatable forward–reverse difference tests direction preference.</p>",
    "heading": "Worked Example 22 - Separating motion from flicker",
    "kind": "example"
   },
   {
    "body": "<p>Natural images are redundant. Adjacent receptor signals are correlated, and uniform regions change slowly. Center-surround coding suppresses predictable common level; event-like temporal coding suppresses unchanging input; feature channels send compact messages about motion, dimming, and boundaries. Compression is useful because optic-nerve fibers and metabolic power are limited.</p><p>Compression also explains illusion. A code optimized for ordinary illumination can misinterpret an artificial gradient. A motion channel can respond to successive flashes. A constancy mechanism can infer the wrong illuminant. These are not arbitrary failures; they reveal the assumptions under which the code is efficient.</p>",
    "heading": "Laboratory 9 - Information compression and behavior",
    "major": true
   },
   {
    "body": "<p>If a retinal circuit responds weakly to a perfectly uniform field, is it insensitive to light?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p>Not necessarily. Excitation and inhibition can nearly cancel in its output while other pathways encode absolute level for pupil control or sustained vision.</p>"
   },
   {
    "body": "<p>A receptor or neuron has a temporal impulse response: a brief flash produces an output spread over time. Rapidly changing input is filtered by that response. Short integration improves temporal resolution but collects fewer photons; long integration improves sensitivity but blurs fast change. Bright-day flying insects can favor fast temporal channels, while nocturnal systems often integrate longer.</p><p>Motion can be estimated by comparing delayed signals from neighboring locations. If location 1 activates and location 2 activates shortly afterward, the order carries direction. Reversing travel reverses the sequence. This computation requires neither a moving miniature image nor a conscious decision at each receptor.</p>",
    "heading": "Workshop 10 - Temporal resolution and motion",
    "major": true
   },
   {
    "body": "<p>Adjacent ommatidia point <i>1.5<sup>°</sup></i> apart. A feature crosses them <i>20 ms</i> apart. Estimated angular speed is</p><span class=\"fl-display\">\\omega \\approx \\frac{1.5^\\circ }{0.020\\ \\mathrm s}=75^\\circ \\ \\mathrm s^{-1}</span><p>Timing uncertainty and receptive-field overlap set the error.</p>",
    "heading": "Worked Example 23 - Angular speed sampling",
    "kind": "example"
   },
   {
    "body": "<p>For a Poisson count with mean <span class=\"fl-inline\">N</span>, the standard deviation is <span class=\"fl-inline\">\\sqrt N</span>. This describes noise in the count. The uncertainty of a fractional intensity change scales as <span class=\"fl-inline\">1/\\sqrt N</span> if the reference intensity is accurately known.</p><p>More collecting area raises <span class=\"fl-inline\">N</span>, but can worsen aberrations, depth of field or spatial sampling. The best aperture depends on whether the task is detecting a faint object, resolving two objects or tracking rapid motion.</p>",
    "heading": "Workshop 11 - Shot noise and aperture choice",
    "major": true
   },
   {
    "body": "<p>A larger facet raises the mean count in one integration from <span class=\"fl-inline\">25</span> to <span class=\"fl-inline\">100</span>. How does that affect detection of a <span class=\"fl-inline\">20\\%</span> increase over a precisely known mean?</p><p><b>Solution.</b> Compare the extra count with one standard deviation of the baseline. In the two cases the ratios are</p><span class=\"fl-display\">\\frac{0.20(25)}{\\sqrt{25}}=1,\\qquad \\frac{0.20(100)}{\\sqrt{100}}=2.</span><p>The full count divided by its own shot noise rises from <span class=\"fl-inline\">5</span> to <span class=\"fl-inline\">10</span>. Doubling the diameter can therefore quadruple the count yet only double the significance of the same fractional change. Comparing two noisy exposures would also require the variance of the reference.</p>",
    "heading": "Worked Example 24 - Detection improvement",
    "kind": "example"
   },
   {
    "body": "<p>Trichromatic color compares absorption among spectrally tuned receptors. Polarization vision compares absorption among orientation-tuned receptors. Both discard much of the full electromagnetic field while retaining behaviorally useful coordinates. Neither one receptor alone can distinguish strength from the property to which it is tuned: a weak preferred stimulus and a strong nonpreferred stimulus can match one channel.</p><p>Multiple channels solve this ambiguity by ratios or opponent differences, provided overall intensity changes affect them similarly. Calibration and adaptation are needed because receptor gains drift. This shared logic connects apparently different sensory capacities.</p>",
    "heading": "Workshop 12 - Color and polarization as parallel comparisons",
    "major": true
   },
   {
    "body": "<p>Average rate can hide important timing. A neuron may fire the same total number of spikes to two stimuli but with different onset latency or burst pattern. Fast escape behavior can use the first-spike time before a long-window rate is known. Population synchrony can mark abrupt global dimming, while sequential activity can represent motion.</p>",
    "heading": "Workshop 13 - Neural latency is part of the code",
    "major": true
   },
   {
    "body": "<p>Two stimuli each cause ten spikes in one second. For A the spikes are evenly spaced. For B all ten occur during the first <span class=\"fl-inline\">50\\,\\mathrm{ms}</span>. Can a one-second mean distinguish them?</p><p><b>Solution.</b> Both one-second rates are <span class=\"fl-inline\">10\\,\\mathrm{s^{-1}}</span>. Divide B into the initial burst and the rest.</p><span class=\"fl-display\">r_{\\rm burst}=\\frac{10}{0.050\\,\\mathrm s}=200\\,\\mathrm{s^{-1}},\\qquad r_{\\rm rest}=0.</span><p>The burst rate is twenty times the full-window mean. A trace of spike times preserves this onset signal. The one-second count alone loses it.</p>",
    "heading": "Worked Example 25 - Equal count, different message",
    "kind": "example"
   },
   {
    "body": "<p>Axon targeting can use graded molecular cues, cell-adhesion signals, timed growth, and activity-dependent competition. A coarse map may form chemically and then be refined by correlated activity. Cutting and rotating an eye tests the strength of these constraints but does not isolate a single molecule.</p><p>Modern experimental logic combines anatomical tracing, gene perturbation, controlled visual experience, and behavior. If a perturbation disrupts map order while leaving axon number intact, it supports a guidance role. If patterned activity refines receptive fields after coarse targeting, it supports experience-dependent plasticity. The alternatives are complementary rather than mutually exclusive.</p>",
    "heading": "Workshop 14 - Development is guidance plus activity",
    "major": true
   },
   {
    "body": "<p>Suppose each correction removes a fraction <span class=\"fl-inline\">g</span> of the current defocus. The error left after one step is</p><span class=\"fl-display\">e_{n+1}=(1-g)e_n</span><p>For <span class=\"fl-inline\">0&lt;g&lt;1</span> the error shrinks on the same side of focus. At <span class=\"fl-inline\">g=1</span> the ideal controller reaches focus in one step. For <span class=\"fl-inline\">1&lt;g&lt;2</span> it alternates while shrinking. At <span class=\"fl-inline\">g=2</span> it alternates without decaying, and for <span class=\"fl-inline\">g&gt;2</span> its magnitude grows. Extra delays would require a different stability calculation.</p>",
    "heading": "Workshop 15 - Feedback stability",
    "major": true
   },
   {
    "body": "<p>Start with <span class=\"fl-inline\">2.0\\,\\mathrm D</span> of defocus. For a gain of <span class=\"fl-inline\">0.60</span>, how many steps bring the error below <span class=\"fl-inline\">0.15\\,\\mathrm D</span>?</p><p><b>Solution.</b> Each step leaves <span class=\"fl-inline\">40\\%</span> of the preceding error. Iterate the same multiplier.</p><span class=\"fl-display\">e_n=(2.0\\,\\mathrm D)(0.40)^n</span><span class=\"fl-display\">(e_1,e_2,e_3)=(0.80,0.32,0.128)\\,\\mathrm D.</span><p>It takes three steps. With gain <span class=\"fl-inline\">1.40</span>, the multiplier would be <span class=\"fl-inline\">-0.40</span>. The error would have the same magnitude after three steps but the opposite sign. The ideal model isolates the effect of gain. Actual accommodation also involves delays and nonlinear response.</p>",
    "heading": "Worked Example 26 - Accommodation steps",
    "kind": "example"
   },
   {
    "body": "<p>Saying one species sees thirty times worse is incomplete unless the stimulus, wavelength, contrast, light level, motion, and criterion are matched. A bee may have poorer static angular resolution than a human yet outperform a human in ultraviolet discrimination, panoramic coverage, or fast flicker. Performance belongs to a task, not a single ladder.</p><p>A fair comparison measures threshold contrast for the same angular pattern and retinal illuminance relative to each species' sensitivity, then separately measures temporal and spectral tasks. Ecological relevance can be added afterward, not substituted for calibration.</p>",
    "heading": "Workshop 16 - Comparative claims require matched tasks",
    "major": true
   },
   {
    "body": "<p>For any visual phenomenon, build a chain: external optical field, eye transfer function, receptor absorption, transduction, retinal computation, axonal code, motor or perceptual outcome. Place evidence beside each arrow. If a step is unknown, say so rather than hiding it behind \"the brain interprets.\"</p><p>This discipline preserves wonder while improving explanation. Colored shadows need contextual comparison; night vision needs rhodopsin and neural pooling; insect acuity needs geometry and diffraction; contour enhancement needs lateral inhibition; object recognition needs later integration. No one mechanism replaces the others.</p>",
    "heading": "Workshop 17 - A complete causal explanation",
    "major": true
   },
   {
    "body": "<p>An animal turns toward a polarized light. Does that alone prove a polarization receptor?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p>No. A rotating polarizer can also change brightness, reflections or a learned position cue. Randomize the angle independently of the source position, match intensity at the animal and include a control with the polarization removed. A response that tracks the angle only in the polarized trials supports polarization sensitivity. Identifying a specific receptor takes further evidence.</p>"
   },
   {
    "body": "<p>Instead of asking whether two points are resolved, present sinusoidal gratings with different cycles per degree and measure the contrast needed for detection. The reciprocal threshold is contrast sensitivity. Human vision typically favors an intermediate spatial-frequency band: very coarse patterns are suppressed by center-surround comparison, while very fine patterns are limited by optics and sampling.</p><p>Acuity is therefore one endpoint of a contrast-sensitivity function, not the whole function. A species or retinal region can have similar coarse-pattern sensitivity yet different high-frequency cutoff. Motion and low illumination shift the usable band.</p>",
    "heading": "Workshop 18 - Spatial frequency and acuity",
    "major": true
   },
   {
    "body": "<p>At the detection threshold a grating repeats every <span class=\"fl-inline\">0.25^\\circ</span>. Its peak and trough luminances are <span class=\"fl-inline\">51</span> and <span class=\"fl-inline\">49\\,\\mathrm{cd/m^2}</span>. At which spatial frequency should we plot the contrast sensitivity, and how high is the point?</p><p><b>Solution.</b> Invert the angle per cycle for the horizontal coordinate. Compute the Michelson contrast before inverting it for the vertical coordinate.</p><span class=\"fl-display\">f=\\frac{1}{0.25^\\circ}=4\\ \\text{cycles per degree},</span><span class=\"fl-display\">C_{\\rm th}=\\frac{51-49}{51+49}=0.02,\\qquad S=\\frac1{C_{\\rm th}}=50.</span><p>Doubling both luminances leaves this contrast unchanged. Whether the observer's threshold also stays fixed requires a new measurement.</p>",
    "heading": "Worked Example 27 - From period to frequency",
    "kind": "example"
   },
   {
    "body": "<p>An event camera reports local brightness changes asynchronously rather than sending complete frames at fixed times. This resembles, without duplicating, retinal emphasis on temporal contrast. Event output can reduce redundant data and latency for fast motion, but it struggles with perfectly static texture and requires separate mechanisms for absolute intensity.</p><p>The analogy is useful only at the computational level. Silicon pixels, biological photoreceptors, and ganglion cells have different noise, adaptation, and energy constraints. \"Neuromorphic\" should mean an explicit borrowed principle, not a claim that hardware has an animal's perception.</p>",
    "heading": "Workshop 19 - Event cameras as a technological analogy",
    "major": true
   },
   {
    "body": "<p>Filling-in at the optic disc shows that perceived continuity is not direct measurement of every location. Test it by placing a patterned target so one feature lands at the blind spot while surrounding structure remains. Reports often extend the surrounding pattern, but performance on forced-choice information hidden entirely in the blind region stays at chance.</p><p>This distinction separates appearance from information. A person may sincerely see a continuous line without receiving the missing segment's unique symbol. Neural inference fills a plausible value; it does not access the occluded data.</p>",
    "heading": "Workshop 20 - Blind spots, filling-in, and evidence",
    "major": true
   },
   {
    "body": "<p>Before accepting an explanation, ask: Was the stimulus calibrated for the animal's spectral range? Was retinal rather than corneal geometry used? Were diffraction and photon noise both considered? Was a spike rate confused with spike size? Were uniform-light controls included for an edge claim? Was an evolved function inferred from appearance alone? Did the model state its spatial and temporal scale?</p><p>Answering these questions turns a captivating demonstration into a defensible experiment. The chapter's examples-from bee facets to frog fibers-are most valuable as templates for controlled inference.</p>",
    "heading": "Workshop 21 - Final audit questions",
    "major": true
   },
   {
    "body": "<p>Pupil area grows as <span class=\"fl-inline\">D^2</span>, the ideal circular-aperture blur angle falls as <span class=\"fl-inline\">1/D</span>, and the shot-noise-limited signal-to-noise ratio grows as <span class=\"fl-inline\">\\sqrt N</span>. Retinal sampling angle depends on receptor spacing divided by focal length. Enlarging the pupil alone leaves this last angle unchanged.</p><p>For a compound eye of radius <span class=\"fl-inline\">r</span> and facet diameter <span class=\"fl-inline\">\\delta</span>, the sampling angle scales as <span class=\"fl-inline\">\\delta/r</span> and the diffraction angle as <span class=\"fl-inline\">\\lambda/\\delta</span>. Balancing them predicts <span class=\"fl-inline\">\\delta\\sim\\sqrt{\\lambda r}</span>. Facet shape and waveguide physics can change the coefficient. If a detailed model predicts a vastly different scale, look for an additional constraint such as a minimum photon count.</p>",
    "heading": "Workshop 22 - Scaling laws before detailed simulation",
    "major": true
   },
   {
    "body": "<p>Double the diameter <span class=\"fl-inline\">D</span> of a circular aperture while holding focal length, wavelength, exposure and illumination fixed. Does this double the resolution of the whole system?</p><p><b>Solution.</b> With unchanged transmission the ratios for diffraction angle, photon count and shot-noise-limited signal-to-noise ratio are</p><span class=\"fl-display\">\\frac{\\theta'}{\\theta}=\\frac{D}{2D}=\\frac12,\\qquad \\frac{N'}{N}=\\frac{(2D)^2}{D^2}=4,\\qquad \\frac{\\sqrt{N'}}{\\sqrt N}=2.</span><p>For example, if receptor sampling already requires a separation of <span class=\"fl-inline\">3</span> arcminutes and diffraction improves from <span class=\"fl-inline\">2</span> to <span class=\"fl-inline\">1</span> arcminute, sampling still sets the coarser scale. Aberrations of marginal rays can impose an additional limit.</p>",
    "heading": "Worked Example 28 - Coupled scaling",
    "kind": "example"
   },
   {
    "body": "<p>Choose a visual technology such as a night-vision camera, drone sensor, retinal prosthesis, virtual-reality display or telescope eyepiece. Trace image formation, transduction, gain, spatial comparison, temporal coding and output. Give a shared operation and a material difference for each biological analogy. Propose a measurable test of a failure such as blur, low-light noise, edge halos, saturation or spectral mismatch.</p>",
    "heading": "Final transfer exercise",
    "major": true,
    "kind": "check",
    "answer": "<p><b>One design.</b> Test a drone camera that tracks a moving spot. State the illumination, viewing distance and speed. Specify the animal and viewing conditions before comparing measured performance with vision.</p><p><b>Image and detection.</b> A glass lens focuses light on silicon, while the eye uses the cornea and lens to focus on living tissue. Both convert a spatial light pattern to local signals. The camera pixel collects charge and a photoreceptor changes its membrane current through a biochemical cascade.</p><p><b>Gain and space.</b> Electronic gain and adaptation both alter sensitivity. A common electronic multiplier differs from local receptor adaptation. A digital filter can subtract a neighborhood mean as a retinal circuit compares center and surround. Its programmed coefficients can be held fixed while the circuit's effective weighting can adapt.</p><p><b>Time and output.</b> Frame differences and changes in firing rate can both signal motion. Frames are clocked samples and spikes have individual times. Both systems convey information downstream, through digital packets to a processor or through axons to other neurons.</p><p><b>Test.</b> Lock the gain and use linear, unfiltered images of a uniform field. Subtract the dark offset and calibrate counts in electrons. Under Poisson shot noise, an average of <span class=\"fl-inline\">100</span> photoelectrons per exposure predicts a standard deviation of <span class=\"fl-inline\">10</span>. Four times the illumination predicts</p><span class=\"fl-display\">\\sigma=\\sqrt{400}=20,\\qquad \\sigma/400=0.05.</span><p>Measure the same pixels over repeated exposures and compare with dark frames. A nonzero variance at zero illumination suggests another noise source. This test concerns the detector. Inferring a biological cause of tracking behavior would require a separate experiment.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<ul><li>Color appearance depends on spatial and temporal context, not only on the local spectrum.</li><li>Three cone pigments support trichromatic matches, while opponent and luminance-like channels reorganize receptor signals.</li><li>The cornea supplies most optical power; the lens accommodates and the iris trades light collection against optical quality.</li><li>Midbrain feedback controls pupils, focusing, and eye alignment.</li><li>Chiasmal routing groups the same visual hemifield from both eyes; visual cortex is retinotopic with foveal magnification.</li><li>Developmental experiments reveal specific neural targeting and limits of remapping in some animals.</li><li>Rod discs pack rhodopsin; retinal photoisomerization launches an amplified biochemical cascade.</li><li>Vitamin A supports retinal supply, but deficiency and supplementation are medical matters.</li><li>Compound eyes trade geometrical sampling, diffraction, sensitivity, field of view, and volume.</li><li>The approximate optimum facet size is <i>√(λ r)</i>.</li><li>Animal spectral sensitivities reveal ultraviolet and polarization information invisible to humans.</li><li>Vertebrate and cephalopod camera eyes are convergent but have opposite retinal orientations.</li><li>Action potentials are stereotyped; firing rate and timing encode stimulus strength and change.</li><li>Lateral inhibition enhances boundaries by comparing nearby signals.</li><li>Feature-selective retinal outputs transmit computed descriptions, not raw pixels.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">P=\\frac1f</span>",
    "heading": "Optical power"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{A_2}{A_1}=\\left(\\frac{D_2}{D_1}\\right)^2</span>",
    "heading": "Pupil-area ratio"
   },
   {
    "body": "<span class=\"fl-display\">E=\\frac{hc}{\\lambda }</span>",
    "heading": "Photon energy"
   },
   {
    "body": "<span class=\"fl-display\">Y=L+M,\\quad  R_G=L-M,\\quad  B_Y=S-k(L+M)</span>",
    "heading": "Toy opponent transform"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta\\theta \\approx \\frac{\\delta }r+\\frac{\\lambda }{\\delta }</span><span class=\"fl-display\">\\delta _{\\mathrm{opt}}=\\sqrt{\\lambda  r},\\quad \\Delta\\theta _{\\min}\\approx 2\\sqrt{\\frac{\\lambda }r}</span>",
    "heading": "Compound-eye blur model"
   },
   {
    "body": "<span class=\"fl-display\">\\theta _R\\approx 1.22\\frac{\\lambda }D</span>",
    "heading": "Circular-aperture diffraction estimate"
   },
   {
    "body": "<span class=\"fl-display\">y_i=e_i-\\sum_{j\\ne i}w_{ij}e_j</span>",
    "heading": "Linear lateral-inhibition model"
   },
   {
    "body": "<span class=\"fl-display\">r=\\frac N{\\Delta t}</span>",
    "heading": "Average firing rate"
   },
   {
    "body": "<p><b>Accommodation:</b> Change of crystalline-lens power to focus objects at different distances.</p><p><b>Action potential:</b> Stereotyped electrical impulse propagating along an axon.</p><p><b>Adaptation:</b> Change in visual response caused by recent or sustained stimulation.</p><p><b>Center-surround receptive field:</b> Organization in which central and neighboring stimulation have opposing effects.</p><p><b>Compound eye:</b> Eye composed of many directional sampling units called ommatidia.</p><p><b>Conjugated molecule:</b> Molecule with alternating bonding that supports delocalized electronic states and strong optical transitions.</p><p><b>Convergence:</b> Eye rotation toward a nearer common target.</p><p><b>Cortical magnification:</b> Disproportionately large cortical representation of a small retinal region, especially the fovea.</p><p><b>Lateral inhibition:</b> Reduction of a neuron's output by activity in neighboring pathways.</p><p><b>Ommatidium:</b> One optical-receptor unit of a compound eye.</p><p><b>Opponent channel:</b> Neural signal comparing cone classes or light-dark responses with opposite signs.</p><p><b>Optic chiasm:</b> Junction where selected optic-nerve fibers cross hemispheres.</p><p><b>Phototransduction:</b> Conversion of absorbed light into a cellular electrical response.</p><p><b>Receptive field:</b> Region and stimulus pattern that influence a neuron's activity.</p><p><b>Retinotopy:</b> Preservation of spatial neighborhood from retina into later neural maps.</p><p><b>Rhodopsin:</b> Rod photopigment made of opsin bound to retinal.</p><p><b>Vergence:</b> Opposite-direction rotations of the eyes that align them at a target depth.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
