Feynman.add('1-51', 'lessons', [
 {
  "id": "1",
  "title": "Bow waves",
  "page": 5,
  "groups": [
   {
    "body": "<p>A point source moves at fixed speed <span class=\"fl-inline\">v_s</span> through a uniform medium. A small disturbance travels in every direction at speed <span class=\"fl-inline\">c_w</span>. At the present instant, a wavelet emitted <span class=\"fl-inline\">\\tau</span> seconds ago has radius <span class=\"fl-inline\">c_w\\tau</span>, and its center lies <span class=\"fl-inline\">v_s\\tau</span> behind the source.</p><p><b>Can a tangent reach the source?</b> For <span class=\"fl-inline\">v_s&lt;c_w</span> the source lies inside every older wavefront. Fronts bunch ahead and spread behind, producing a Doppler shift. At <span class=\"fl-inline\">v_s=c_w</span> the source just keeps pace with the forward edge of each front. For <span class=\"fl-inline\">v_s&gt;c_w</span> it lies outside every older front, so we can draw tangents from the source.</p><p><b>Why do all the tangents coincide?</b> Join the center of an older front to its tangency point. This radius meets the tangent at a right angle. The hypotenuse is the distance the source has moved, so the angle <span class=\"fl-inline\">\\theta</span> from the backward track to the tangent satisfies</p><span class=\"fl-display\">\\sin \\theta =\\frac{c_w\\tau }{v_s\\tau }=\\frac{c_w}{v_s}</span><p>The emission age cancels. Every earlier center and radius therefore gives the same pair of tangent rays in a plane through the path. Rotating these rays about the path gives a cone.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-06-14.webp\" alt=\"A source outrunning its wavefronts builds an envelope of disturbances\"></button><figcaption>Successive wavelets from a moving source form a common tangent only when the source outruns the waves.</figcaption></figure><p>Write the source speed in units of the wave speed,</p><span class=\"fl-display\">M=\\frac{v_s}{c_w}</span><p>The resulting Mach-angle relation is</p><span class=\"fl-display\">\\sin \\theta =\\frac1M,\\quad  M&gt;1</span><p>Here <span class=\"fl-inline\">\\theta</span> is the half-angle. The full opening in an axial section is <span class=\"fl-inline\">2\\theta</span>. The half-angle approaches <span class=\"fl-inline\">90^\\circ</span> as <span class=\"fl-inline\">M\\to1^+</span> and narrows to about <span class=\"fl-inline\">1/M</span> radians at large <span class=\"fl-inline\">M</span>.</p>",
    "heading": "The envelope construction",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An aircraft travels at <span class=\"fl-inline\">510\\,\\mathrm{m/s}</span> where small sound disturbances travel at <span class=\"fl-inline\">340\\,\\mathrm{m/s}</span>. Find the Mach number and the cone half-angle.</p><p><b>Solution.</b> In one second the aircraft advances <span class=\"fl-inline\">510\\,\\mathrm m</span> while a sound sphere grows by <span class=\"fl-inline\">340\\,\\mathrm m</span> in radius. Dividing the two distances gives</p><span class=\"fl-display\">M=\\frac{510}{340}=1.50</span><p>The radius is the side opposite the angle at the aircraft. Its ratio to the hypotenuse is the reciprocal of the Mach number, so</p><span class=\"fl-display\">\\theta =\\sin ^{-1}\\left(\\frac1{1.50}\\right)=41.8^\\circ</span><p>The full opening is <span class=\"fl-inline\">83.6^\\circ</span>. The fairly broad cone is consistent with a speed only moderately above the sound speed. A stationary listener hears the front when the cone sweeps past, after the aircraft has crossed the nearest point on its track.</p>",
    "heading": "Worked Example 1 - Mach angle of an aircraft",
    "kind": "example"
   },
   {
    "body": "<p>A source moves at <span class=\"fl-inline\">0.80c_w</span>. Substitution into the Mach-angle relation gives <span class=\"fl-inline\">\\sin\\theta=1.25</span>. What does that result mean?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>In time <span class=\"fl-inline\">\\tau</span> the source has moved only <span class=\"fl-inline\">0.80c_w\\tau</span>, less than the radius <span class=\"fl-inline\">c_w\\tau</span> of an earlier wavefront. A tangent from an interior point is impossible. The sine greater than one flags the failure of the supersonic construction.</p>"
   },
   {
    "body": "<p>The cone is an envelope built from disturbances emitted throughout the source's past trajectory. Material on the cone is not a fixed sheet attached to the source. Individual disturbances travel outward through the medium while continued emission continually renews the envelope. This distinction explains why a sonic boom can be heard far from a flight path and why the boom follows the aircraft along an extended corridor.</p><p>For a long, supersonic body, different parts create compression and expansion features. Atmospheric gradients, vehicle acceleration, finite size, and nonlinear propagation alter the ideal cone. Nevertheless, the simple construction identifies the causal geometry and provides the correct weak-wave far-field angle.</p><p>Sound is not produced only by a vibrating loudspeaker with a chosen tone. A body moving supersonically must displace and compress air. Because it outruns small pressure signals that could warn the gas ahead, disturbances accumulate on a front. The object therefore generates sound through its motion even if it has no periodic source frequency.</p>",
    "heading": "A cone is a history, not a ray emitted sideways",
    "major": true
   },
   {
    "body": "<p>In a transparent isotropic medium, the phase speed of light of angular frequency <span class=\"fl-inline\">\\omega</span> is <span class=\"fl-inline\">c/n(\\omega)</span>. A charged particle can move faster than this phase speed while still satisfying <span class=\"fl-inline\">v_s&lt;c</span>. The threshold condition for emission in that band is</p><span class=\"fl-display\">\\beta  n(\\omega )&gt;1,\\quad \\beta =\\frac{v_s}c</span><p>As the particle polarizes the medium, radiation emitted at successive points can add coherently. In a time interval <span class=\"fl-inline\">\\tau</span> the emission point advances by <span class=\"fl-inline\">v_s\\tau</span>. Project that displacement along the forward wave normal. For equal phase it must match the advance <span class=\"fl-inline\">c\\tau/n</span> of the earlier wavefront,</p><span class=\"fl-display\">v_s\\tau\\cos\\theta_C=\\frac{c\\tau}{n}.</span><p>The observed direction of emission thus satisfies</p><span class=\"fl-display\">\\cos \\theta _C=\\frac c{nv_s}=\\frac1{\\beta  n}</span><p>The Cherenkov angle is measured to a wave normal. The Mach angle is measured to a tangent. Since these are perpendicular, the two acute angles are complementary at the same speed ratio. Dispersion makes the threshold and emission angle frequency dependent. Measuring the direction and timing helps identify a particle’s speed and trajectory.</p><p>The particle outruns a phase in matter. Both the particle and any information it conveys still obey the vacuum speed limit.</p>",
    "heading": "Bow waves and Cherenkov light",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A transparent material has <span class=\"fl-inline\">n=1.50</span> over the band of interest. Find the threshold speed and the emission angle at <span class=\"fl-inline\">v_s=0.90c</span>.</p><p><b>Solution.</b> The threshold occurs when the particle just keeps up with the phase,</p><span class=\"fl-display\">v_{\\mathrm{th}}=\\frac cn=0.667c</span><p>A finite cone opens above that speed. At <span class=\"fl-inline\">\\beta=0.90</span> the product <span class=\"fl-inline\">\\beta n=1.35</span> exceeds one, giving</p><span class=\"fl-display\">\\cos \\theta _C=\\frac1{(0.90)(1.50)}=0.7407,\\quad \\theta _C=42.2^\\circ</span><p>Near threshold the cosine approaches one and the emission angle closes toward zero. This is consistent with the angle being measured to the wave normal.</p>",
    "heading": "Worked Example 2 - Cherenkov threshold",
    "kind": "example"
   },
   {
    "body": "<p>The derivation assumed a single wave speed independent of amplitude, direction, and frequency. Real sound speed changes with temperature, and a strong compression heats the gas. A strong front therefore propagates differently from a weak acoustic wave. Water waves are dispersive, so each wavelength has a different phase speed and a moving boat does not simply trail one Mach cone. These limitations are not failures of the envelope idea; they identify the additional physics needed in later sections.</p>",
    "heading": "What the simple cone leaves out",
    "major": true
   },
   {
    "heading": "Self-check · One speed ratio, two angles",
    "kind": "check",
    "body": "<p>A supersonic source has <span class=\"fl-inline\">v_s/c_w=2</span>. In a separate transparent medium a charged particle has <span class=\"fl-inline\">\\beta n=2</span>. Why is one quoted angle <span class=\"fl-inline\">30^\\circ</span> and the other <span class=\"fl-inline\">60^\\circ</span>?</p>",
    "answer": "<p>The Mach angle is the inclination of the wavefront to the backward track. Its sine is <span class=\"fl-inline\">c_w/v_s=1/2</span>, so the half-angle is <span class=\"fl-inline\">30^\\circ</span>. In an ideal isotropic dielectric the Cherenkov angle is measured from the forward track to the wave normal. Its cosine is <span class=\"fl-inline\">1/(\\beta n)=1/2</span>, giving <span class=\"fl-inline\">60^\\circ</span>. A tangent and the radius at the point of contact are perpendicular, so the two acute angles are complementary.</p>"
   },
   {
    "heading": "Worked example 2A - Which sound reaches the listener first?",
    "kind": "example",
    "body": "<p><b>Problem.</b> An aircraft travels horizontally at <span class=\"fl-inline\">550\\,\\mathrm{m/s}</span> at height <span class=\"fl-inline\">2.20\\,\\mathrm{km}</span> in uniform still air with <span class=\"fl-inline\">c_w=330\\,\\mathrm{m/s}</span>. It crosses directly overhead at <span class=\"fl-inline\">t=0</span>. When does the ideal cone reach the listener? Did that disturbance leave the aircraft at <span class=\"fl-inline\">t=0</span>?</p><p><b>Solution.</b> The speed ratio is <span class=\"fl-inline\">5/3</span>. Since <span class=\"fl-inline\">\\sin\\theta=3/5</span>, the tangent triangle gives <span class=\"fl-inline\">\\tan\\theta=3/4</span>. For the cone to reach the listener the aircraft must be a horizontal distance <span class=\"fl-inline\">x</span> ahead,</p><span class=\"fl-display\">x=\\frac{2200\\,\\mathrm m}{3/4}\\simeq2933\\,\\mathrm m.</span><p>The arrival time is <span class=\"fl-inline\">x/v_s=5.33\\,\\mathrm s</span>. The radius from the earlier emission point to the listener is perpendicular to the cone. Its horizontal distance behind the overhead point is <span class=\"fl-inline\">2200\\tan\\theta=1650\\,\\mathrm m</span>. The aircraft passed there <b>3.00 s before</b> crossing overhead.</p><p>The path length from that point is <span class=\"fl-inline\">\\sqrt{2200^2+1650^2}=2750\\,\\mathrm m</span>. Its travel time is <span class=\"fl-inline\">8.33\\,\\mathrm s</span>, giving the same arrival time <span class=\"fl-inline\">-3.00+8.33=5.33\\,\\mathrm s</span>.</p>"
   },
   {
    "heading": "Self-check · The overhead signal",
    "kind": "check",
    "body": "<p>A short pulse is emitted exactly as the aircraft in the example passes overhead. Does it arrive before or after the cone, and by how much?</p>",
    "answer": "<p>The pulse emitted overhead follows the shortest path, yet starts later. Its arrival time after the crossing is <span class=\"fl-inline\">2200/330=20/3\\,\\mathrm s</span>. The cone arrives at <span class=\"fl-inline\">2200/[(3/4)550]=16/3\\,\\mathrm s</span>. Subtract the unrounded times,</p><span class=\"fl-display\">\\Delta t=\\frac{20-16}{3}\\,\\mathrm s=\\frac43\\,\\mathrm s\\approx1.33\\,\\mathrm s.</span><p>The overhead pulse arrives <b>after</b> the cone. The earlier emission of the cone disturbance more than compensates for its longer path.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Shock waves",
  "page": 8,
  "groups": [
   {
    "body": "<p>In the linear acoustic approximation, pressure perturbations are tiny compared with ambient pressure. The wave equation assigns the same speed to a crest, a trough, and every intermediate part of the waveform. A sinusoid keeps its shape. Strong compressions do not satisfy that approximation.</p><p>In a gas, compression raises both pressure and temperature. The local sound speed for an ideal gas is</p><span class=\"fl-display\">c=\\sqrt{\\frac{\\gamma  p}{\\rho }}=\\sqrt{\\gamma  R_{\\mathrm{specific}}T}</span><p>where <i>γ=C<sub>p</sub>/C<sub>v</sub></i>, <i>p</i> is pressure, <i>ρ</i> is density, and <i>R<sub>specific</sub></i> is the gas constant per unit mass. The compressed, warmer part of a finite-amplitude pulse supports faster propagation than undisturbed gas. Later, more strongly compressed portions catch earlier, weaker portions. The leading face steepens.</p><p>Expansion portions behave oppositely: lower pressure tends to reduce the characteristic speed, causing a gradual spreading called a rarefaction fan rather than a stable downward jump. This asymmetry helps explain why a sharp compression shock can persist while a proposed \"upside-down shock\" generally fans out.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-09-13.webp\" alt=\"Supersonic motion produces a Mach cone with a definite angle · Mach angle\"></button><figcaption>Amplitude-dependent speed steepens compressions into a thin shock and curves a strong Mach front near its source.</figcaption></figure>",
    "heading": "Linear waves versus nonlinear steepening",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the ratio of ideal-gas sound speeds in regions at <i>432 K</i> and <i>300 K</i>, assuming the same gas and nearly constant <i>γ</i>.</p><p><b>Calculation.</b> Since <i>c ∝ √(T)</i>,</p><span class=\"fl-display\">\\frac{c_2}{c_1}=\\sqrt{\\frac{432}{300}}=1.20</span><p><b>Interpretation.</b> A forty-four percent temperature increase gives a twenty percent speed increase. A compressed rear portion can therefore overtake the front appreciably.</p><p><b>Check.</b> Speed scales with the square root, so its fractional change should be smaller than the temperature's fractional change.</p>",
    "heading": "Worked Example 3 - Temperature and acoustic speed",
    "kind": "example"
   },
   {
    "body": "<p>The continuum wave equation treats pressure, density, and velocity as smooth fields. Continued nonlinear steepening would create an infinite slope in a naive, nondissipative model. A real gas has molecular collisions, viscosity, and heat conduction. When the front thickness approaches a few molecular mean free paths, the assumptions behind the ideal continuum description fail. Microscopic transport spreads the transition over a small but finite distance and converts organized wave energy into disordered internal energy.</p><p>A shock is consequently both a propagating front and an irreversible thermodynamic process. Pressure, density, temperature, and material velocity jump across it. The correct relations come from conservation of mass, momentum, and total energy across a control volume. Entropy increases. One must not impose isentropy across a real shock, even though regions away from it may evolve approximately adiabatically.</p><p>The reference-frame-safe statement uses speeds relative to the moving material. If the front moves at laboratory speed <i>D</i> and the material velocities are <i>u<sub>1</sub></i> upstream and <i>u<sub>2</sub></i> downstream, define shock-frame flow speeds <i>w<sub>1</sub>=D-u<sub>1</sub></i> and <i>w<sub>2</sub>=D-u<sub>2</sub></i>. A stable compressive shock has <i>w<sub>1</sub>&gt;c<sub>1</sub></i> ahead and <i>w<sub>2</sub>&lt;c<sub>2</sub></i> behind. Thus information cannot run ahead into the untouched medium, while downstream characteristics can communicate with the front. That causal pattern is why an observer cannot receive an ordinary acoustic warning before the front arrives.</p>",
    "heading": "Why the front is thin but not mathematical",
    "major": true
   },
   {
    "body": "<p>Near a supersonic projectile, pressure changes are large. The higher-amplitude region near the nose travels more rapidly than weak disturbances farther along the cone, curving the front. Farther away geometric spreading reduces amplitude. The disturbance approaches the small-signal regime, and the front approaches the straight far-field Mach angle.</p><p>A powerful explosion provides an extreme case. Initially the blast front is much faster than ambient sound because energy density and overpressure are enormous. As the swept region grows, energy is shared over more mass and area, the front weakens, and its speed approaches ordinary sound speed. \"The speed of sound\" is therefore not a universal upper limit for a shock. It is the speed of infinitesimal disturbances in a specified equilibrium state.</p>",
    "heading": "Curved fronts and blast waves",
    "major": true
   },
   {
    "body": "<p>Why is it wrong to calculate the speed of a strong blast front by inserting the ambient temperature into <i>c=√(γ R<sub>specific</sub>T)</i> and declaring that value exact?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> That formula gives the infinitesimal acoustic speed in the undisturbed state. A strong shock changes pressure, density, temperature, and flow velocity substantially; its front speed follows nonlinear conservation relations and can exceed the ambient acoustic speed.</p>"
   },
   {
    "body": "<p>A hydraulic bore is a moving step between two water depths in a channel. It is a useful mechanical analog of a compressive shock because deeper shallow-water waves travel faster and can overtake a front. Consider a rectangular channel of unit width. Ahead of the bore, water is at rest with depth <i>h<sub>1</sub></i>. Behind it, the depth is <i>h<sub>2</sub>&gt;h<sub>1</sub></i> and water moves in the laboratory at speed <i>v</i>. The front moves into the still water at speed <i>u</i>.</p><p>Place two fixed sections on opposite sides of the bore. During <span class=\"fl-inline\">\\Delta t</span> the extra area of deep water in a side view is <span class=\"fl-inline\">u\\Delta t(h_2-h_1)</span>. Inflow supplies <span class=\"fl-inline\">vh_2\\Delta t</span> per unit width and the water ahead is still. Equating the two volumes per unit width gives</p><span class=\"fl-display\">vh_2=u(h_2-h_1)</span><p>The hydrostatic pressure on a vertical face of depth <i>h</i> grows linearly from zero at the surface to <i>ρ gh</i> at the bottom. Its resultant force per unit channel width is</p><span class=\"fl-display\">F(h)=\\int_0^h\\rho  gy\\,dy=\\frac12\\rho  gh^2</span><p>The net horizontal force between the two faces is therefore</p><span class=\"fl-display\">F_{\\mathrm{net}}=\\frac12\\rho  g(h_2^2-h_1^2)</span><p>The moving part of this fixed region grows in length at rate <span class=\"fl-inline\">u</span>, gaining momentum at rate <span class=\"fl-inline\">\\rho h_2uv</span> per unit width. Inflow already supplies momentum at rate <span class=\"fl-inline\">\\rho h_2v^2</span>. The pressure force must supply the difference,</p><span class=\"fl-display\">F_{\\mathrm{net}}=\\rho h_2v(u-v).</span><p>Use <span class=\"fl-inline\">v=u(h_2-h_1)/h_2</span> and <span class=\"fl-inline\">u-v=uh_1/h_2</span>. After cancelling <span class=\"fl-inline\">\\rho(h_2-h_1)</span> for a nonzero jump, the balance becomes</p><span class=\"fl-display\">\\tfrac12g(h_1+h_2)=\\frac{h_1}{h_2}u^2.</span><p>Solving for the squared speed gives</p><span class=\"fl-display\">u^2=\\frac{gh_2(h_1+h_2)}{2h_1}</span><p>In the laboratory the water behind the front moves at</p><span class=\"fl-display\">v=u\\left(1-\\frac{h_1}{h_2}\\right)</span><p><b>Check.</b> The mean pressure on either face is half its bottom value. Using the bottom pressure over the entire face would double the predicted force and overestimate the front speed by a factor <span class=\"fl-inline\">\\sqrt2</span>.</p>",
    "heading": "A hydraulic bore as a conservation problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A bore advances into water of depth <i>h<sub>1</sub>=1.00 m</i>, leaving depth <i>h<sub>2</sub>=1.50 m</i>. Find <i>u</i> and <i>v</i> using <i>g=9.81 m/s<sup>2</sup></i>.</p><p><b>Calculation.</b> The front speed is</p><span class=\"fl-display\">u=\\sqrt{\\frac{(9.81)(1.50)(1.00+1.50)}{2(1.00)}}=4.29\\ \\mathrm{m\\,s^{-1}}</span><p>Continuity gives</p><span class=\"fl-display\">v=(4.29)\\left(1-\\frac{1.00}{1.50}\\right)=1.43\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation.</b> The pattern moves faster than the water behind it. The bore is a propagating rearrangement, not a slab of water carried bodily at the front speed.</p><p><b>Check.</b> The undisturbed shallow-water speed is <i>√(gh<sub>1</sub>)=3.13 m/s</i>, lower than <i>u</i>, as expected for a compressive bore.</p>",
    "heading": "Worked Example 4 - Bore speed and material speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that the bore result becomes the long, small-amplitude shallow-water speed when <i>h<sub>2</sub>=h<sub>1</sub>+ε</i> with <i>ε&lt;&lt; h<sub>1</sub></i>.</p><p><b>Calculation.</b> Substitute <i>h<sub>2</sub>=h<sub>1</sub>+ε</i>:</p><span class=\"fl-display\">u^2=g\\frac{(h_1+\\varepsilon)(2h_1+\\varepsilon)}{2h_1}</span><p>As <span class=\"fl-inline\">\\varepsilon/h_1\\to 0</span>, the two factors approach <i>h<sub>1</sub></i> and <i>2h<sub>1</sub></i>, so</p><span class=\"fl-display\">u^2\\to gh_1,\\quad  u\\to\\sqrt{gh_1}</span><p><b>Interpretation.</b> The linear shallow-water wave is the weak-jump limit of the nonlinear bore.</p><p><b>Check.</b> <i>gh</i> has dimensions of speed squared.</p>",
    "heading": "Worked Example 5 - Small-height limit",
    "kind": "example"
   },
   {
    "body": "<p>Mass and momentum conservation determine the ideal bore speeds, but a strong bore also churns, breaks, and creates turbulence. Mechanical energy of the organized flow is degraded into internal energy. If one checks only the smooth-flow mechanical-energy expression, it appears to be \"lost\"; in a complete energy ledger it becomes heat, small-scale motion, sound, and eventually internal energy. Total energy remains conserved while useful macroscopic mechanical energy decreases and entropy increases.</p><p>Trying to maintain an abrupt step with <i>h<sub>2</sub>&lt;h<sub>1</sub></i> reverses the sign of the required dissipation in the ideal jump analysis. It would require spontaneous creation of organized mechanical energy. Such a downward jump cannot remain a simple stable bore; it spreads into a rarefaction. The lesson is not that decreasing water depth is impossible, but that its dynamically admissible structure differs from a compressive hydraulic jump.</p><p>For a gas shock, conservation of internal as well as kinetic energy is essential. The gas behind the shock is hotter, and entropy rather than remaining constant increases. Calling the shock \"adiabatic\" because the thin layer exchanges little heat with the distant environment does not make it isentropic: viscous and thermal processes inside the layer generate entropy.</p>",
    "heading": "Energy degradation and allowed shock direction",
    "major": true
   },
   {
    "body": "<p>Does the turbulent energy loss in a hydraulic bore violate conservation of energy?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The decrease is in organized mechanical energy described by a simplified bulk-flow ledger. Turbulence and viscosity convert it into small-scale kinetic energy and internal energy. A complete total-energy balance closes.</p>"
   },
   {
    "heading": "Worked example 5A - Mechanical energy lost at a bore",
    "kind": "example",
    "body": "<p>For the jump from <span class=\"fl-inline\">h_1=1.00\\,\\mathrm m</span> to <span class=\"fl-inline\">h_2=1.50\\,\\mathrm m</span>, how much organized mechanical energy is lost per kilogram of passing water? Take <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span> and work in the frame of the front.</p><p><b>Solution.</b> In this frame the discharge per unit width is <span class=\"fl-inline\">q=uh_1=(u-v)h_2</span>. The speeds on the two sides are <span class=\"fl-inline\">q/h_1</span> and <span class=\"fl-inline\">q/h_2</span>. The specific mechanical energy divided by <span class=\"fl-inline\">g</span>, called the head, is <span class=\"fl-inline\">H_i=h_i+q^2/(2gh_i^2)</span> in the uniform regions over a level bed. Hence</p><span class=\"fl-display\">H_1-H_2=h_1-h_2+\\frac{q^2}{2g}\\left(\\frac1{h_1^2}-\\frac1{h_2^2}\\right).</span><p>The front speed gives <span class=\"fl-inline\">q^2=gh_1h_2(h_1+h_2)/2</span>. Factoring out the jump in depth gives</p><span class=\"fl-display\">H_1-H_2=(h_2-h_1)\\left[\\frac{(h_1+h_2)^2}{4h_1h_2}-1\\right]</span><span class=\"fl-display\">=\\frac{(h_2-h_1)^3}{4h_1h_2}.</span><p>The head loss is <span class=\"fl-inline\">0.0208\\,\\mathrm m</span>. Multiplying by <span class=\"fl-inline\">g</span> gives <span class=\"fl-inline\">0.204\\,\\mathrm{J/kg}</span>, transferred from the organized flow into turbulence and ultimately internal energy. Total energy is conserved.</p>"
   },
   {
    "heading": "Self-check · Halving the jump in depth",
    "kind": "check",
    "body": "<p>At fixed <span class=\"fl-inline\">h_1=1.00\\,\\mathrm m</span>, reduce the downstream depth from <span class=\"fl-inline\">1.50\\,\\mathrm m</span> to <span class=\"fl-inline\">1.25\\,\\mathrm m</span>. Is the new head loss exactly one eighth of its former value?</p>",
    "answer": "<p>The numerator shrinks by a factor of eight, but the denominator also decreases. The ratio is</p><span class=\"fl-display\">\\frac{1}{8}\\frac{1.50}{1.25}=0.150.</span><p>The new head loss is <span class=\"fl-inline\">0.003125\\,\\mathrm m</span>. The ratio approaches <span class=\"fl-inline\">1/8</span> in the weak-jump limit, where both downstream depths are very close to <span class=\"fl-inline\">h_1</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Waves in solids",
  "page": 13,
  "groups": [
   {
    "body": "<p>A fluid at rest resists compression but cannot sustain a static shear stress: after a tangential distortion, it flows rather than restoring a fixed shape. A solid resists both changes of volume and changes of shape. It therefore supports longitudinal and transverse elastic waves.</p><p>In a <b>longitudinal</b> wave, material displacement is parallel to propagation. Regions alternately compress and dilate. In an isotropic solid this is commonly called a P wave, especially in seismology. In a <b>transverse</b> or shear wave, displacement is perpendicular to propagation. There are two independent transverse polarization directions in three-dimensional isotropic material. These are called S waves in seismology.</p><p>For a homogeneous isotropic solid of density <i>ρ</i>, bulk modulus <i>K</i>, and shear modulus <i>G</i>, ideal body-wave speeds are</p><span class=\"fl-display\">v_P=\\sqrt{\\frac{K+\\frac43G}{\\rho }},\\quad  v_S=\\sqrt{\\frac G{\\rho }}</span><p>Both moduli contribute to a longitudinal deformation, while only shear rigidity restores a transverse one. For ordinary stable isotropic solids, <i>v<sub>P</sub>&gt;v<sub>S</sub></i>. In a fluid at rest, <i>G=0</i>, so the bulk longitudinal speed remains finite while <i>v<sub>S</sub>=0</i>: an ordinary fluid cannot carry an S body wave.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-13-16.webp\" alt=\"Solids support both longitudinal and transverse elastic waves · longitudinal · transverse\"></button><figcaption>Longitudinal motion is parallel to propagation; two transverse polarizations move perpendicular to it.</figcaption></figure>",
    "heading": "Why solids support two families",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An isotropic solid has <i>K=50.0 GPa</i>, <i>G=30.0 GPa</i>, and <i>ρ=7800 kg/m<sup>3</sup></i>. Find <i>v<sub>P</sub></i> and <i>v<sub>S</sub></i>.</p><p><b>Calculation.</b> For the P wave,</p><span class=\"fl-display\">v_P=\\sqrt{\\frac{50.0\\times10^9+\\frac43(30.0\\times10^9)}{7800}}=3.40\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>For the S wave,</p><span class=\"fl-display\">v_S=\\sqrt{\\frac{30.0\\times10^9}{7800}}=1.96\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p><b>Check.</b> A modulus divided by density has units <i>m<sup>2</sup>/s<sup>2</sup></i>, and <i>v<sub>P</sub>&gt;v<sub>S</sub></i>.</p>",
    "heading": "Worked Example 6 - Elastic wave speeds",
    "kind": "example"
   },
   {
    "body": "<p>In an isotropic solid, any transverse direction perpendicular to the propagation direction can be chosen as a polarization. In a single crystal, stiffness depends on crystallographic direction. Speed and polarization can therefore depend on travel direction, and the simple distinction into one pure longitudinal and two pure transverse modes may become mixtures called quasi-longitudinal and quasi-transverse modes.</p><p>At a boundary, continuity of displacement and stress generally requires several outgoing waves. An incident P wave can generate reflected and transmitted P and S waves; an oblique S wave can do the same. This <b>mode conversion</b> is crucial in seismology. The absence of direct S propagation through a fluid layer does not imply that no S arrival can ever appear on the far side: a P wave may travel through the fluid and convert back to S upon leaving it.</p><p>Sound in a gas is usually called unpolarized because its displacement is longitudinal; there is no independent orientation perpendicular to propagation. Shear waves and electromagnetic waves possess transverse polarization degrees of freedom. The analogy is structural, not complete: elastic waves require matter and have displacement fields, while electromagnetic waves can propagate in vacuum.</p>",
    "heading": "Polarization, crystals, and mode conversion",
    "major": true
   },
   {
    "body": "<p>Why does <i>G=0</i> eliminate a shear body wave but not necessarily every surface disturbance on a liquid?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> A bulk S wave needs a shear restoring force throughout the medium, so <i>v<sub>S</sub>=√(G/ρ)=0</i>. A liquid surface wave instead uses gravity and surface tension as restoring forces and combines horizontal and vertical fluid motion. It is not a bulk shear wave.</p>"
   },
   {
    "body": "<p>The continuum model pretends that displacement is defined at every point. A crystal actually samples displacement at discrete atomic sites separated by a lattice spacing <i>a</i>. A one-dimensional monatomic chain of equal masses <i>m</i> linked by identical springs of stiffness <i>κ</i> illustrates the consequence. If <i>u<sub>n</sub></i> is the displacement of atom <i>n</i>, then</p><span class=\"fl-display\">m\\frac{d^2u_n}{dt^2}=\\kappa(u_{n+1}-2u_n+u_{n-1})</span><p>Try a traveling normal mode <i>u<sub>n</sub>=Ae<sup>i(nka-ω t)</sup></i>. Substitution gives the dispersion relation</p><span class=\"fl-display\">\\omega ^2=\\frac{4\\kappa}m\\sin ^2\\left(\\frac{ka}2\\right)</span><p>For <i>ka&lt;&lt;1</i>, <i>sin(ka/2)≈ ka/2</i>, so</p><span class=\"fl-display\">\\omega \\approx  a\\sqrt{\\frac\\kappa m}|k|</span><p>The long-wave phase speed is approximately constant, as a continuum theory predicts. Near <i>k=π/a</i>, neighboring atoms move in opposite phases and <i>ω</i> reaches its maximum <i>2√(κ/m)</i>. Wave numbers beyond the first interval do not represent new patterns because discrete sampling makes them equivalent to lower wave numbers. The shortest distinct wavelength is of order <i>2a</i>, with adjacent atoms opposing one another.</p><p>The group velocity for <i>0&lt;k&lt;π/a</i> is</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}=a\\sqrt{\\frac\\kappa m}\\cos \\left(\\frac{ka}2\\right)</span><p>It decreases toward zero at the zone edge. Thus \"sound speed\" ceases to be a single constant at atomic wavelengths. The collective elastic-wave description and the coupled-atom description are not rival stories; they are long-scale and short-scale views of the same normal modes. Quantizing those modes leads to phonons, central to the heat capacity and thermal conductivity of solids.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-15-18.webp\" alt=\"A discrete lattice departs from the long-wavelength linear law · wave number · frequency · discrete lattice · linear limit\"></button><figcaption>A discrete atomic chain is nearly nondispersive at long wavelength but flattens near the shortest lattice mode.</figcaption></figure>",
    "heading": "Atomic spacing and the shortest wavelength",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A one-dimensional chain has <i>m=4.00×10<sup>−26</sup> kg</i> and <i>κ=16.0 N/m</i>. Find <i>ω<sub>max</sub></i> and <i>f<sub>max</sub></i>.</p><p><b>Calculation.</b> At <i>k=π/a</i>,</p><span class=\"fl-display\">\\omega _{\\max}=2\\sqrt{\\frac\\kappa m}=2\\sqrt{\\frac{16.0}{4.00\\times10^{-26}}}=4.00\\times10^{13}\\ \\mathrm{rad\\,s^{-1}}</span><p>Then</p><span class=\"fl-display\">f_{\\max}=\\frac{\\omega _{\\max}}{2\\pi}=6.37\\times10^{12}\\ \\mathrm{Hz}</span><p><b>Check.</b> Spring stiffness divided by mass has units of inverse seconds squared. The terahertz scale is plausible for lattice vibrations.</p>",
    "heading": "Worked Example 7 - Maximum lattice frequency",
    "kind": "example"
   },
   {
    "body": "<p>An earthquake launches elastic waves over wavelengths far longer than atomic spacing. P waves usually arrive first because they travel faster. S waves follow. If the effective path length is <i>D</i> and constant representative speeds are <i>v<sub>P</sub></i> and <i>v<sub>S</sub></i>, then</p><span class=\"fl-display\">t_P=\\frac D{v_P},\\quad  t_S=\\frac D{v_S},\\quad \\Delta t=D\\left(\\frac1{v_S}-\\frac1{v_P}\\right)</span><p>Solving for distance gives</p><span class=\"fl-display\">D=\\frac{\\Delta t}{1/v_S-1/v_P}</span><p>Real Earth is neither homogeneous nor flat, so professional location uses curved rays, depth-dependent velocities, several stations, and an unknown origin time. Still, the simple equation captures why an arrival-time difference contains distance information.</p>",
    "heading": "Earthquake waves as probes",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Compressional and shear signals travel at <span class=\"fl-inline\">v_P=8.0\\ \\mathrm{km/s}</span> and <span class=\"fl-inline\">v_S=4.5\\ \\mathrm{km/s}</span> in a uniform medium. The shear signal arrives <span class=\"fl-inline\">70\\ \\mathrm s</span> later. Estimate the path length if both signals followed the same route.</p><p><b>Solution.</b> Let the unknown start time be <span class=\"fl-inline\">t_0</span>. The arrivals satisfy <span class=\"fl-inline\">t_P=t_0+D/v_P</span> and <span class=\"fl-inline\">t_S=t_0+D/v_S</span>. Subtract the earlier reading from the later one. The start time cancels.</p><span class=\"fl-display\">t_S-t_P=D\\left(\\frac1{v_S}-\\frac1{v_P}\\right).</span><p>Divide by the difference in travel time per kilometer.</p><span class=\"fl-display\">D=\\frac{70}{1/4.5-1/8.0}\\ \\mathrm{km}=720\\ \\mathrm{km}</span><p>At <span class=\"fl-inline\">720\\ \\mathrm{km}</span> the P travel time is <span class=\"fl-inline\">90\\ \\mathrm s</span> and the S travel time is <span class=\"fl-inline\">160\\ \\mathrm s</span>. The inferred distance depends on the speed model. Different paths or speeds varying with depth require the corresponding travel-time curves.</p>",
    "heading": "Worked Example 8 - Distance from the S minus P arrival time",
    "kind": "example"
   },
   {
    "body": "<p>Density, compressibility, and shear rigidity change with depth, so seismic speeds vary. Rays bend continuously in gradients and refract or reflect at discontinuities. Many paths and arrivals can follow one earthquake. By fitting thousands of travel times, seismologists infer a radial velocity structure rather than cutting the planet open.</p><p>The liquid outer core does not transmit ordinary S body waves because its static shear modulus is essentially zero. P waves do enter it, refract strongly, and can later convert at boundaries. The modern distinction matters: Earth's <b>outer core</b> is liquid, whereas its <b>inner core</b> is solid. The broad S-wave shadow and P-wave refraction were decisive evidence for the core structure. The absence of one phase on one path is not sufficient by itself; a global network and predicted path geometry are required.</p>",
    "heading": "Refraction, shadow zones, and Earth's interior",
    "major": true
   },
   {
    "body": "<p>Earth as a whole has normal modes, just as a bell or coupled oscillator system does. A great earthquake excites many modes at once. A seismometer records displacement or velocity versus time, not a ready-made list of frequencies. Fourier analysis extracts the contribution near angular frequency <i>ω</i> by projecting the record <i>x(t)</i> onto sine and cosine references:</p><span class=\"fl-display\">A(\\omega )=\\int x(t)\\cos (\\omega  t)\\,dt,\\quad  B(\\omega )=\\int x(t)\\sin (\\omega  t)\\,dt</span><p>Components at other frequencies tend to average toward zero over a sufficiently long observation, while a matching component accumulates coherently. Peaks in <i>A<sup>2</sup>+B<sup>2</sup></i> identify resonant frequencies. Mode shapes and frequency splitting contain information about elastic structure, rotation, ellipticity, and lateral heterogeneity.</p><p>The lecture describes closely spaced periods near 54 minutes and considers asymmetry or rotation as causes. In modern language, an ideal spherically symmetric, nonrotating Earth gives degenerate modes; rotation and departures from spherical symmetry lift that degeneracy and split spectral peaks. The example illustrates how tiny deviations from a simple model can be measured through high-resolution spectra.</p>",
    "heading": "Free oscillations and Fourier analysis",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Convert periods <i>54.7 min</i> and <i>53.1 min</i> to frequencies in millihertz and find their separation.</p><p><b>Calculation.</b> One minute is <span class=\"fl-inline\">60\\,\\mathrm s</span>. Take the reciprocal of each period in seconds and multiply by <span class=\"fl-inline\">1000</span> to convert from hertz to millihertz.</p><span class=\"fl-display\">f_1=\\frac1{54.7(60)}\\ \\mathrm{Hz}=0.3047\\ \\mathrm{mHz},\\quad  f_2=\\frac1{53.1(60)}\\ \\mathrm{Hz}=0.3139\\ \\mathrm{mHz}</span><p>Subtract the lower frequency from the higher one,</p><span class=\"fl-display\">\\Delta f=0.0092\\ \\mathrm{mHz}</span><p><b>Interpretation.</b> A finite record of duration <span class=\"fl-inline\">T_{\\rm obs}</span> has a characteristic Fourier resolution of <span class=\"fl-inline\">1/T_{\\rm obs}</span>. With the unrounded frequencies the duration needed for one cycle of relative phase slip is</p><span class=\"fl-display\">T_{\\rm obs}\\sim\\frac{1}{9.18\\times10^{-6}\\,\\mathrm{Hz}}</span><span class=\"fl-display\">\\simeq1.09\\times10^5\\,\\mathrm s\\simeq30.3\\,\\mathrm h.</span><p>This is a resolution estimate. Noise, damping and the choice of time window may require a longer record.</p>",
    "heading": "Worked Example 9 - Period resolution",
    "kind": "example"
   },
   {
    "heading": "Self-check · More samples or more time?",
    "kind": "check",
    "body": "<p>You have 12 hours of seismic data sampled once per second. Will doubling the sample rate or extending the record to 48 hours better resolve the two modes separated by <span class=\"fl-inline\">0.0092\\,\\mathrm{mHz}</span>?</p>",
    "answer": "<p>Extend the record. The Fourier bin spacing is <span class=\"fl-inline\">1/T_{\\rm obs}</span>. At the two record lengths it is</p><span class=\"fl-display\">\\Delta f_{12}=\\frac{1}{43{,}200\\,\\mathrm s}\\approx0.0231\\,\\mathrm{mHz},</span><span class=\"fl-display\">\\Delta f_{48}=\\frac{1}{172{,}800\\,\\mathrm s}\\approx0.00579\\,\\mathrm{mHz}.</span><p>Only the second spacing is smaller than <span class=\"fl-inline\">0.0092\\,\\mathrm{mHz}</span>. Both modes are already well below the original Nyquist frequency of <span class=\"fl-inline\">0.5\\,\\mathrm{Hz}</span>. Doubling the sampling rate leaves the bin spacing unchanged. Noise and the choice of window can still affect whether two peaks are distinguishable.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Surface waves",
  "page": 18,
  "groups": [
   {
    "body": "<p>A surface crest moves horizontally, but an individual parcel of deep water does not travel with that crest. Near the surface, a small-amplitude parcel follows an approximately circular orbit: it rises, moves forward near a crest, descends, and moves backward near a trough. The motion combines vertical and horizontal components with a quarter-cycle phase relation. In finite depth the orbits become ellipses, and at a rigid bottom the vertical component must vanish.</p><p>The circular-orbit radius decays with depth approximately as <i>e<sup>kz</sup></i>, where the undisturbed surface is <i>z=0</i> and water occupies <i>z&lt;0</i>. Large <i>k</i>, corresponding to short wavelength, produces faster decay. Most motion is confined within roughly one wavelength of the surface. The water is approximately incompressible for these slow gravity waves; horizontal flow supplies or removes water as the surface rises or falls.</p><p>In ideal linear waves the orbits close, so there is no net material transport over a cycle. Real finite-amplitude waves produce a small forward Stokes drift, and wind, breaking, viscosity, and currents add transport. Saying \"water particles move in circles\" is therefore a valuable first approximation, not a universal exact claim.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-18-12.webp\" alt=\"Surface particles orbit while the wave pattern advances\"></button><figcaption>Deep-water particles trace shrinking circular paths with depth while the surface phase travels horizontally.</figcaption></figure>",
    "heading": "Why water waves are neither purely transverse nor longitudinal",
    "major": true
   },
   {
    "body": "<p>A cork rises and falls as a crest passes. Does that observation prove the wave itself moves vertically?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The cork follows the nearby water. In deep water it also moves forward under a crest and backward under a trough. Watch two corks separated by a quarter wavelength along the direction of travel. The second reaches its highest point a quarter period after the first. This delay measures the horizontal motion of the crest even though neither cork travels with it.</p>"
   },
   {
    "body": "<p>For a small-amplitude surface wave on an inviscid, incompressible fluid, the full gravity-wave dispersion relation for depth <i>h</i> is</p><span class=\"fl-display\">\\omega ^2=gk\\tanh(kh)</span><p>\"Deep water\" means <i>kh&gt;&gt;1</i>, or depth much larger than the vertical decay scale (1/k), not literally infinite ocean depth. Then <span class=\"fl-inline\">\\tanh(kh)\\to 1</span>, giving</p><span class=\"fl-display\">\\omega ^2=gk</span><p>The phase velocity is</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=\\sqrt{\\frac gk}=\\sqrt{\\frac{g\\lambda }{2\\pi}}</span><p>Longer deep-water gravity waves have larger phase speed. Density does not appear because both inertia and hydrostatic restoring force scale with density and the factor cancels. Dimensional analysis using <i>g</i> and <i>λ</i> predicts the dependence <i>√(gλ)</i>, but only dynamics supplies the dimensionless factor <i>1/√(2π)</i>.</p><p>The formula excludes significant surface tension. With surface tension <i>σ</i>, deep-water waves satisfy approximately</p><span class=\"fl-display\">\\omega ^2=gk+\\frac{\\sigma }{\\rho }k^3</span><p>Gravity dominates long wavelengths; capillarity dominates very short ones. This extension shows why one must state the physical regime before treating a dispersion relation as universal.</p><p>In the pure-capillary limit, <i>σ k<sup>3</sup>/ρ&gt;&gt; gk</i>, so</p><span class=\"fl-display\">\\omega ^2\\approx \\frac{\\sigma }{\\rho }k^3,\\quad  v_p=\\frac{\\omega }k=\\sqrt{\\frac{\\sigma  k}{\\rho }}=\\sqrt{\\frac{2\\pi\\sigma }{\\rho \\lambda }}</span><p>Unlike deep-water gravity waves, these capillary ripples move faster at shorter wavelength. Their narrow-band group velocity is <i>v<sub>g</sub>=3v<sub>p</sub>/2</i>, again showing that a visible crest speed and an envelope speed need not agree.</p>",
    "heading": "Deep-water gravity-wave dispersion",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the phase speed and period of a deep-water gravity wave of wavelength <span class=\"fl-inline\">100\\ \\mathrm m</span>. Use <span class=\"fl-inline\">g=9.81\\ \\mathrm{m/s^2}</span> and neglect surface tension.</p><p><b>Solution.</b> The dispersion relation is <span class=\"fl-inline\">\\omega^2=gk</span>. Divide by <span class=\"fl-inline\">k^2</span> and take the positive root for the speed of a crest. Inserting <span class=\"fl-inline\">k=2\\pi/\\lambda</span> gives <span class=\"fl-inline\">v_p=\\sqrt{g\\lambda/(2\\pi)}</span>.</p><span class=\"fl-display\">v_p=\\sqrt{\\frac{(9.81)(100)}{2\\pi}}=12.5\\ \\mathrm{m\\,s^{-1}}</span><p>A crest travels one wavelength per period, so <span class=\"fl-inline\">T=\\lambda/v_p</span>.</p><span class=\"fl-display\">T=\\frac{100}{12.5}=8.00\\ \\mathrm s</span><p>A direct check uses <span class=\"fl-inline\">T=2\\pi/\\omega=\\sqrt{2\\pi\\lambda/g}\\approx8.003\\ \\mathrm s</span>. The packet envelope travels more slowly. Differentiating <span class=\"fl-inline\">\\sqrt{gk}</span> gives <span class=\"fl-inline\">v_g=v_p/2\\approx6.25\\ \\mathrm{m/s}</span>.</p>",
    "heading": "Worked Example 10 - Deep-water phase speed",
    "kind": "example"
   },
   {
    "body": "<p>A localized disturbance is a superposition of nearby wave numbers. Their interference produces an envelope. For a narrow band centered on <i>k</i>, the envelope moves at</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}</span><p>For deep-water gravity waves, <i>ω=√(gk)</i>, so</p><span class=\"fl-display\">v_g=\\frac12\\sqrt{\\frac gk}=\\frac{v_p}2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-51T-20-17.webp\" alt=\"Carrier phase and packet envelope can travel at different speeds · phase · group\"></button><figcaption>A packet transports its envelope at group velocity while individual crests pass through it at phase velocity.</figcaption></figure><p>Individual crests therefore move through the packet at twice the envelope speed. A crest appears at the rear, grows as components reinforce, advances through the group, weakens at the front, and disappears. No parcel or fixed crest must be created from nothing; the evolving interference pattern redistributes amplitude.</p><p>For linear waves, energy transport is associated with the group velocity under standard conditions. If a distant boat creates a range of long gravity wavelengths, the longer components have larger group speed and arrive first. Later arrivals tend to have shorter wavelength and higher frequency. This changing sequence is a direct signature of dispersion.</p>",
    "heading": "Group velocity and the moving envelope",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two deep-water components with wavelengths <i>100 m</i> and <i>25.0 m</i> travel <i>10.0 km</i>. Estimate their group arrival times.</p><p><b>Calculation.</b> The travel time of a packet of central wavelength <span class=\"fl-inline\">\\lambda</span> is <span class=\"fl-inline\">t=L/v_g</span> with <span class=\"fl-inline\">v_g=\\tfrac12\\sqrt{g\\lambda/(2\\pi)}</span>. For <span class=\"fl-inline\">100\\,\\mathrm m</span>, <span class=\"fl-inline\">v_p\\simeq12.4952\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">v_g\\simeq6.2476\\,\\mathrm{m/s}</span>. Hence</p><span class=\"fl-display\">t_{100}\\simeq\\frac{10\\,000}{6.2476}\\,\\mathrm s\\simeq26.7\\,\\mathrm{min}.</span><p>For <span class=\"fl-inline\">25.0\\,\\mathrm m</span>, taking the square root of the wavelength ratio gives <span class=\"fl-inline\">1/2</span>. Both speeds halve, giving <span class=\"fl-inline\">v_p\\simeq6.2476\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">v_g\\simeq3.1238\\,\\mathrm{m/s}</span>. Keeping the extra digits until the end gives</p><span class=\"fl-display\">t_{25}\\simeq\\frac{10\\,000}{3.1238}\\,\\mathrm s\\simeq53.4\\,\\mathrm{min}.</span><p><b>Interpretation.</b> The longer waves arrive about <span class=\"fl-inline\">26.7\\,\\mathrm{min}</span> earlier. Since <span class=\"fl-inline\">t_{25}=2t_{100}</span>, the delay equals the travel time of the longer waves.</p><p><b>Check.</b> The wavelength ratio is four, so the speed ratio is two and the travel-time ratio is one half.</p>",
    "heading": "Worked Example 11 - Arrival-time dispersion",
    "kind": "example"
   },
   {
    "body": "<p>When <i>kh&lt;&lt;1</i>, <i>tanh(kh)≈ kh</i>. The finite-depth dispersion relation becomes</p><span class=\"fl-display\">\\omega ^2\\approx  ghk^2,\\quad  v_p\\approx \\sqrt{gh}</span><p>In this long-wave, shallow-water limit, phase speed is nearly independent of wavelength and equals group speed. Depth, not wavelength, sets the speed. The result matches the small-height bore limit derived earlier, connecting linear surface waves to the nonlinear front.</p><p>This comparison prevents a common category error. The deep-water formula <i>v<sub>p</sub>=√(gλ/(2π))</i> cannot be used merely because the absolute water depth seems large. One must compare depth with wavelength through <i>kh=2π h/λ</i>. Likewise, <i>√(gh)</i> is not the general speed of every water wave; it is the long-wave shallow-water limit.</p>",
    "heading": "Shallow water as a contrasting limit",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A wave has <i>λ=40.0 m</i> in water <i>h=20.0 m</i> deep. Evaluate <i>kh</i> and compare deep- and shallow-limit speeds.</p><p><b>Calculation.</b> Compare the water depth with the vertical decay length, one inverse wave number. Their ratio is</p><span class=\"fl-display\">kh=\\frac{2\\pi h}{\\lambda }=\\pi=3.14</span><p>The deep estimate is</p><span class=\"fl-display\">v_{p,\\mathrm{deep}}=\\sqrt{\\frac{(9.81)(40.0)}{2\\pi}}=7.90\\ \\mathrm{m\\,s^{-1}}</span><p>The finite-depth formula multiplies the deep-water speed by <span class=\"fl-inline\">\\sqrt{\\tanh\\pi}\\simeq0.99813</span>. With the unrounded deep-water speed of <span class=\"fl-inline\">7.90268\\,\\mathrm{m/s}</span> this gives <span class=\"fl-inline\">7.88794\\,\\mathrm{m/s}</span>, or <span class=\"fl-inline\">7.89\\,\\mathrm{m/s}</span>. The shallow estimate <span class=\"fl-inline\">\\sqrt{gh}\\simeq14.0\\,\\mathrm{m/s}</span> assumes <span class=\"fl-inline\">kh\\ll1</span> and overestimates this speed by about <span class=\"fl-inline\">78\\%</span>.</p><p><b>Check.</b> Because <i>kh</i> is several times one, the bottom has little influence.</p>",
    "heading": "Worked Example 12 - Deciding whether water is deep",
    "kind": "example"
   },
   {
    "body": "<p>Follow one crest of a plane wave past a boat moving with velocity <span class=\"fl-inline\">\\mathbf U</span>. Its phase at the hull changes at the rate <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf U-\\omega</span>. A component of the steady wake must keep the same phase there. If <span class=\"fl-inline\">\\alpha</span> is the angle between the wave normal and the track, this requires</p><span class=\"fl-display\">\\omega=\\mathbf k\\cdot\\mathbf U,\\qquad v_p=U\\cos\\alpha.</span><p>Project the <b>boat velocity onto the wave normal</b>. In nondispersive sound <span class=\"fl-inline\">v_p=c_w</span> selects a single angle to the normal for <span class=\"fl-inline\">U&gt;c_w</span>. In deep water the phase speed depends on wavelength, so a range of directions can satisfy this condition.</p><p>To locate the energy, follow a packet. In still water it travels at <span class=\"fl-inline\">\\mathbf v_g</span>, the gradient of <span class=\"fl-inline\">\\omega</span> in wave-vector space. From the boat, its velocity is <span class=\"fl-inline\">\\mathbf v_g-\\mathbf U</span>. The difference between the crest and packet motions accounts for the transverse and diverging families of crests seen behind a boat.</p>",
    "heading": "Boat wakes in a dispersive medium",
    "major": true
   },
   {
    "body": "<p>Why can a boat moving slower than the phase speed of some surface-wave components still leave a complicated wake rather than no wake at all?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> A component with <span class=\"fl-inline\">v_p&gt;U</span> would require <span class=\"fl-inline\">\\cos\\alpha&gt;1</span>, but other components can satisfy <span class=\"fl-inline\">v_p=U\\cos\\alpha</span>. In the ideal deep-water gravity model, <span class=\"fl-inline\">v_p</span> decreases at shorter wavelengths, allowing waves with <span class=\"fl-inline\">v_p\\le U</span>. This argument assumes a hull that excites the relevant wavelengths. At sufficiently short wavelengths surface tension changes the dispersion law.</p>"
   },
   {
    "heading": "Worked example 12A - Where does energy go in a steady wake?",
    "kind": "example",
    "body": "<p>A boat moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">10.0\\,\\mathrm{m/s}</span> through still deep water. The normal to one family of crests points <span class=\"fl-inline\">60^\\circ</span> from <span class=\"fl-inline\">+x</span> toward <span class=\"fl-inline\">+y</span>. Find the wavelength and the path of the wave energy as seen from the boat. Neglect surface tension.</p><p><b>Solution.</b> The phase condition selects <span class=\"fl-inline\">v_p=10.0\\cos60^\\circ=5.00\\,\\mathrm{m/s}</span>. The deep-water law gives</p><span class=\"fl-display\">\\lambda=\\frac{2\\pi v_p^2}{g}=\\frac{2\\pi(5.00)^2}{9.81}\\,\\mathrm m</span><span class=\"fl-display\">\\simeq16.0\\,\\mathrm m.</span><p>The group speed in the water frame is <span class=\"fl-inline\">v_p/2=2.50\\,\\mathrm{m/s}</span>. Project along the wave normal, then subtract the boat velocity,</p><span class=\"fl-display\">v'_{g,x}=2.50\\cos60^\\circ-10.0=-8.75\\,\\mathrm{m/s},</span><span class=\"fl-display\">v'_{g,y}=2.50\\sin60^\\circ\\simeq2.17\\,\\mathrm{m/s}.</span><p>In one second the packet falls <span class=\"fl-inline\">8.75\\,\\mathrm m</span> behind the hull and moves <span class=\"fl-inline\">2.17\\,\\mathrm m</span> to the side. Its path makes an angle <span class=\"fl-inline\">\\arctan(2.165/8.75)\\simeq13.9^\\circ</span> with the backward track. The wave normal and the direction of energy travel in the boat frame are different.</p>"
   },
   {
    "heading": "Self-check · Which wave normal puts the packet farthest to the side?",
    "kind": "check",
    "body": "<p>In the same ideal model, let <span class=\"fl-inline\">\\beta</span> be the angle between the packet path in the boat frame and the backward track. Does a wave normal at <span class=\"fl-inline\">\\alpha=90^\\circ</span> give the widest wake? Use <span class=\"fl-inline\">q=\\tan\\alpha</span> to find the maximum <span class=\"fl-inline\">\\beta</span> over <span class=\"fl-inline\">0\\le\\alpha&lt;90^\\circ</span>.</p>",
    "answer": "<p>The components are <span class=\"fl-inline\">v'_{g,x}=U(\\cos^2\\alpha/2-1)</span> and <span class=\"fl-inline\">v'_{g,y}=U\\sin\\alpha\\cos\\alpha/2</span>. The ratio of sideways to backward speed is</p><span class=\"fl-display\">\\tan\\beta=\\frac{\\sin\\alpha\\cos\\alpha}{2-\\cos^2\\alpha}</span><span class=\"fl-display\">=\\frac{q}{1+2q^2}.</span><p>This tends to zero at both ends of the range. Differentiating gives <span class=\"fl-inline\">(1-2q^2)/(1+2q^2)^2</span>, which changes from positive to negative at <span class=\"fl-inline\">q=1/\\sqrt2</span>. Thus <span class=\"fl-inline\">\\alpha\\simeq35.3^\\circ</span> and the limiting half-angle is <span class=\"fl-inline\">\\beta=\\arctan(1/\\sqrt8)\\simeq19.5^\\circ</span>. The most visible crests need not lie at this limit because a real hull excites some wavelengths more strongly than others.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 22,
  "groups": [
   {
    "body": "<p>When a wave problem seems visually complicated, reduce it to a sequence of decisions.</p><p><b>Step 1: Identify the regime.</b> Compare source speed with the relevant small-wave speed. Compare wavelength with water depth or lattice spacing. Estimate whether the amplitude is small relative to the background state.</p><p><b>Step 2: Name the velocity.</b> Write <i>v<sub>s</sub></i>, <i>v<sub>p</sub></i>, <i>v<sub>g</sub></i>, <i>u</i>, or material velocity rather than an ambiguous <i>v</i>. A correct formula used for the wrong velocity is still a wrong solution.</p><p><b>Step 3: Choose the governing idea.</b> Use geometry for a moving-source envelope; mass, momentum, and energy across a front; elasticity for solid waves; a dispersion relation for packets and surface waves; Fourier projection for modes.</p><p><b>Step 4: State assumptions.</b> Examples include homogeneous medium, constant source velocity, weak wave, inviscid fluid, deep or shallow water, isotropic solid, and constant representative seismic speed.</p><p><b>Step 5: Audit limits.</b> A Mach angle must disappear below threshold. A strong-bore formula must approach <i>√(gh)</i> for a weak height step. A lattice dispersion must become linear for <i>ka&lt;&lt;1</i>. Deep-water group speed must be half phase speed. An S-wave speed must vanish with shear modulus.</p><p><b>Step 6: Interpret causally.</b> Ask what can signal what. A shock outruns small disturbances ahead; a packet envelope carries a disturbance while crests pass through; a missing seismic phase indicates a property only after possible conversions and paths have been considered.</p>",
    "heading": "Integrated problem-solving strategy",
    "major": true
   },
   {
    "heading": "Further deductions and connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The envelope construction can be phrased as a retarded-time problem. Suppose the source position is <i>x<sub>s</sub>(t)=v<sub>s</sub> t</i>. An observation at position <b><i>r</i></b> and time <i>t</i> can receive a disturbance emitted at an earlier time <i>t<sub>e</sub></i> only if</p><span class=\"fl-display\">|\\mathbf r-\\mathbf r_s(t_e)|=c_w(t-t_e)</span><p>For a subsonic source, a typical observation event has one relevant retarded emission time. For a supersonic source, the geometry may supply two emissions inside the cone, one repeated solution exactly on the cone, and no solution ahead of it. The repeated solution is the mathematical signature of the envelope: neighboring emission times reach the observer together, concentrating the disturbance. This description links elementary circle geometry to the more general method used for radiation from moving sources.</p><p>It also clarifies the Doppler-to-shock transition. Below threshold, wavefront spacing is compressed ahead and expanded behind. At threshold, forward spacing tends toward zero in the ideal construction. Above threshold, the source has crossed its own earlier fronts, and the relevant locus is an envelope rather than merely compressed periodic fronts. A periodic supersonic source can show both a carrier frequency and a shock geometry, but the cone itself does not require periodic vibration.</p>",
    "heading": "A. Retarded emission unifies the moving-source pictures"
   },
   {
    "body": "<p>Flux equations look simplest in the frame traveling with a steady front. Let upstream material approach a one-dimensional shock with speed <i>w<sub>1</sub></i> and leave with speed <i>w<sub>2</sub></i>, both measured relative to the front. Mass conservation per unit area gives</p><span class=\"fl-display\">\\rho _1w_1=\\rho _2w_2=j</span><p>where <i>j</i> is mass flux. Momentum conservation gives</p><span class=\"fl-display\">p_1+\\rho _1w_1^2=p_2+\\rho _2w_2^2</span><p>Total-energy conservation, including enthalpy <i>H</i> per unit mass, gives</p><span class=\"fl-display\">H_1+\\frac{w_1^2}2=H_2+\\frac{w_2^2}2</span><p>These are schematic Rankine-Hugoniot relations for a stationary planar shock with no external work or heat flux far from the layer. They show why mass and momentum alone are insufficient for a gas: pressure work and internal energy determine the temperature jump. They also show why \"the gas behind moves faster\" is frame-dependent. Velocities transform between laboratory and front frames, whereas the predicted state changes do not depend on which inertial frame is used consistently.</p><p>Entropy adds the admissibility test <i>s<sub>2</sub>&gt;s<sub>1</sub></i> for a physical compressive shock. Conservation equations may possess algebraic branches, but the second law selects the branch that can arise without an external entropy-reversing machine. This is the gas-dynamic counterpart of rejecting an upside-down hydraulic bore that would need negative dissipation.</p>",
    "heading": "B. Why conservation across a moving front needs a careful frame"
   },
   {
    "body": "<p>Imagine small signal pulses riding on the flows immediately ahead of and behind a shock. Ahead, the shock advances faster than the local small-signal sound speed, so a warning pulse launched at the front cannot escape forward into the untouched gas. Behind, signals moving toward the shock can catch it. The front is therefore supplied by upstream material and dynamically supported by conditions behind it, while the upstream region cannot adjust in advance.</p><p>This characteristic picture is more informative than saying only \"the shock is supersonic.\" Supersonic relative to which material and which state must be specified. It also gives a causal check for proposed solutions: if all characteristics diverged away from a supposed compression front, nothing would maintain its jump. If too many entered from an unspecified side, the problem would lack enough boundary data. Advanced shock theory formalizes these statements, but the elementary causal reasoning already guards against sign and frame errors.</p>",
    "heading": "C. Information, characteristics, and the direction of a shock"
   },
   {
    "body": "<p>An elastic modulus measures how sharply energy rises when matter is deformed. Bulk compression by fractional volume change <i>ε<sub>V</sub></i> stores energy density approximately <i>Kε<sub>V</sub><sup>2</sup>/2</i>. Simple shear by strain <i>ε<sub>S</sub></i> stores approximately <i>Gε<sub>S</sub><sup>2</sup>/2</i>. A large modulus means a strong restoring stress for a given strain and therefore, at fixed density, a high wave speed. A large density means more inertia and therefore a lower speed at fixed modulus.</p><p>This energy viewpoint explains the square-root form of elastic speeds without detailed algebra. A wave equation balances an inertial term proportional to density times acceleration against a spatial restoring term proportional to a modulus. A trial sinusoid then gives <i>ρω<sup>2</sup>~(modulus)k<sup>2</sup></i>, so <i>ω/k~√(modulus/ρ)</i>. The precise longitudinal combination (K+4G/3) requires the three-dimensional strain calculation, but the scaling and the inequality between P and S speeds are already intelligible.</p>",
    "heading": "D. Elastic moduli as stored-energy curvatures"
   },
   {
    "body": "<p>In the simple P-S exercise, speeds are assumed known and distance is unknown. Earth science reverses and enlarges the task. Earthquake origin positions, origin times, and velocity structure may all be imperfectly known. A catalog of observed arrival times is compared with predicted times from a trial model. The model is adjusted until residuals shrink, with uncertainty estimates and regularization used because several structures can sometimes fit the same finite data.</p><p>Different measurements constrain different features. Direct P and S times constrain bulk paths; reflected and converted phases highlight boundaries; surface-wave dispersion samples depth-dependent shear structure; normal-mode frequencies average properties globally; attenuation constrains anelastic loss. Agreement among independent kinds of data makes the interior model convincing. Thus the lecture's central epistemic lesson is broader than the fact \"the core is liquid\": inaccessible structure can be inferred when a forward theory predicts many redundant observable consequences.</p>",
    "heading": "E. From travel times to an inverse problem"
   },
   {
    "body": "<p>Take two waves with close wave numbers <i>k±Δ k/2</i> and frequencies <i>ω±Δω/2</i>. Adding them and using a trigonometric identity gives a rapidly oscillating carrier multiplied by a slowly varying envelope. The carrier phase moves at approximately <i>ω/k</i>. The envelope phase satisfies</p><span class=\"fl-display\">\\Delta k\\,x-\\Delta\\omega \\,t=\\text{constant}</span><p>so its speed is <i>Δω/Δ k</i>, approaching <i>dω/dk</i> as the separation shrinks. This derivation makes group velocity a consequence of interference rather than a second independent substance moving through the medium.</p><p>For deep-water gravity waves, a crest crosses the packet because <i>v<sub>p</sub>&gt;v<sub>g</sub></i>. In a different dispersion relation, group speed could exceed phase speed, have the opposite sign, or require extra care near strong absorption. The derivative remains a local property of <i>ω(k)</i>, but equating it blindly with information velocity outside a transparent, narrow-band regime can be misleading. Here, for ordinary weak water waves, the packet interpretation is reliable.</p>",
    "heading": "F. A compact derivation of packet motion"
   },
   {
    "body": "<p>The energy density of a linear wave alternates between kinetic and potential contributions. In a packet, energy is concentrated where the components reinforce. Conservation of energy gives a flux through the packet boundary. For standard lossless dispersive systems, averaging over rapid oscillations shows that energy flux divided by mean energy density equals <i>v<sub>g</sub></i>. This is why swell arrival is predicted with group rather than crest velocity.</p><p>Suppose a camera follows a single crest. It sees that crest enter the front of the packet and fade, apparently losing energy. That loss does not mean local energy disappears. Interference shifts the visible crest pattern while the envelope energy continues at its own speed. A second camera following the envelope sees new crests form at the rear and old ones vanish at the front. Together the views separate phase bookkeeping from energy bookkeeping.</p>",
    "heading": "G. Energy flux explains why group speed matters"
   },
   {
    "body": "<p>Several ratios decide which simplified theory applies:</p><ul><li><i>M=v<sub>s</sub>/c<sub>w</sub></i> selects subsonic, sonic, or supersonic moving-source geometry.</li><li>A pressure ratio such as <i>Δ p/p<sub>0</sub></i> estimates whether linear acoustics is adequate.</li><li><i>ka</i> compares wavelength with lattice spacing and diagnoses atomic-scale dispersion.</li><li><i>kh</i> compares surface-wave decay depth with fluid depth and selects deep or shallow behavior.</li><li>A fractional bore height <i>(h<sub>2</sub>-h<sub>1</sub>)/h<sub>1</sub></i> separates weak waves from strong hydraulic jumps.</li><li>A spectral bandwidth <i>Δ k/k</i> indicates whether one group velocity accurately represents a packet.</li></ul><p>These parameters are more transferable than any isolated numerical threshold. They express a general habit of physics: compare competing scales before choosing an equation. An answer that provides a precise number without checking the controlling dimensionless ratio may be less informative than an estimate that identifies the correct regime.</p>",
    "heading": "H. Dimensionless parameters organize the entire chapter"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 26,
  "groups": [
   {
    "body": "<p><b>Repair.</b> The cone is the envelope of spherical wavelets emitted at many earlier source positions. Its geometry records the source's history.</p>",
    "heading": "Misconception 1: A Mach cone is sound fired continuously at one sideways angle",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A material object can outrun sound in a gas and a charged particle can outrun light's phase speed in a dielectric while remaining below <i>c</i>. The relevant speed and medium must be stated.</p>",
    "heading": "Misconception 2: Nothing can move faster than \"the speed of waves\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The usual sound speed is a small-amplitude property of a specified equilibrium state. A strong shock is nonlinear and changes the state through which it travels.</p>",
    "heading": "Misconception 3: A shock violates the rule that sound travels at one speed",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Adiabatic means no heat crosses the selected boundary. A shock can be approximately adiabatic overall while viscosity and heat conduction inside it generate entropy.</p>",
    "heading": "Misconception 4: Adiabatic means isentropic",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Organized bulk energy becomes turbulence and internal energy. Total energy is conserved; useful mechanical energy is degraded.</p>",
    "heading": "Misconception 5: Mechanical energy lost in a bore has ceased to exist",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> That speed requires the long-wave shallow-water limit. Deep-water gravity waves depend on wavelength.</p>",
    "heading": "Misconception 6: A slow hydraulic wave always travels at √(gh)",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Solids support at least P and S body waves, with different speeds. Crystals can be anisotropic, and boundaries can convert modes.</p>",
    "heading": "Misconception 7: A solid has one speed of sound",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Atomic discreteness limits distinct spatial patterns. The zone-edge mode has neighboring atoms moving oppositely and wavelength of order twice the spacing.</p>",
    "heading": "Misconception 8: The shortest lattice wavelength is zero if frequency is high enough",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The liquid outer core blocks direct S body waves; the inner core is solid, and P-S conversion at boundaries can create indirect S phases.</p>",
    "heading": "Misconception 9: No S wave through the core means the whole core is solid-free and no S arrival can appear beyond it",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Small-amplitude fluid parcels orbit locally while the phase travels. Real waves may have modest drift, but phase speed is not bulk-water speed.</p>",
    "heading": "Misconception 10: Water in a wave travels forward at the crest speed",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They agree in a nondispersive linear relation <i>ω ∝ k</i>. In deep-water gravity waves, <i>v<sub>g</sub>=v<sub>p</sub>/2</i>.</p>",
    "heading": "Misconception 11: Group velocity is always the same as phase velocity",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It predicts the scale <i>√(gλ)</i> but cannot determine <i>1/√(2π)</i> or select the correct physical assumptions.</p>",
    "heading": "Misconception 12: Dimensional analysis proves the exact deep-water formula",
    "kind": "alert"
   },
   {
    "body": "<ul><li>A source moving faster than a nondispersive wave speed creates an envelope of old wavefronts. Its Mach-cone half-angle satisfies <i>sinθ=c<sub>w</sub>/v<sub>s</sub>=1/M</i>.</li><li>Cherenkov radiation is the electromagnetic analog for a charged particle outrunning the phase speed of light in a dielectric, not vacuum light speed.</li><li>Strong compressions propagate nonlinearly. Warmer, higher-pressure portions catch weaker portions, steepening a wave into a shock.</li><li>Molecular transport keeps a shock front finite and generates entropy. A shock requires mass, momentum, and total-energy conservation, not an isentropic assumption.</li><li>A hydraulic bore illustrates conservation across a moving front. For the stated depths, <i>u<sup>2</sup>=gh<sub>2</sub>(h<sub>1</sub>+h<sub>2</sub>)/(2h<sub>1</sub>)</i>, approaching <i>gh</i> for a weak step.</li><li>Strong bores degrade organized mechanical energy into turbulence and heat; downward jumps spread rather than demanding negative dissipation.</li><li>Solids support longitudinal P waves and transverse S waves because they resist compression and shear. A fluid's vanishing shear modulus removes ordinary S body waves.</li><li>Atomic discreteness makes short-wavelength elastic waves dispersive and bounds the distinct wave number. Lattice vibrations connect sound to solid-state thermal physics.</li><li>Seismic P-S timing, refraction, reflection, conversion, and normal-mode spectra reveal Earth's interior. The outer core is liquid and the inner core solid.</li><li>Deep-water surface particles move approximately in circles whose radii decay with depth. The phase advances while matter mostly oscillates locally.</li><li>Deep-water gravity waves obey <i>ω<sup>2</sup>=gk</i>, so <i>v<sub>p</sub>=√(g/k)</i> and <i>v<sub>g</sub>=v<sub>p</sub>/2</i>. Longer components arrive sooner over long distances.</li><li>Shallow long waves obey <i>v<sub>p</sub>≈ v<sub>g</sub>≈√(gh)</i>. A depth-to-wavelength comparison selects the appropriate limit.</li><li>A boat wake is richer than an acoustic cone because water-wave phase and group speeds depend on wavelength.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">M=\\frac{v_s}{c_w},\\quad \\sin \\theta =\\frac{c_w}{v_s}=\\frac1M,\\quad  M&gt;1</span><span class=\"fl-display\">\\cos \\theta _C=\\frac1{\\beta  n},\\quad \\beta =\\frac{v_s}c,\\quad \\beta  n&gt;1</span>",
    "heading": "Moving sources"
   },
   {
    "body": "<span class=\"fl-display\">c_{\\mathrm{gas}}=\\sqrt{\\frac{\\gamma  p}{\\rho }}=\\sqrt{\\gamma  R_{\\mathrm{specific}}T}</span><span class=\"fl-display\">v_P=\\sqrt{\\frac{K+4G/3}{\\rho }},\\quad  v_S=\\sqrt{\\frac G{\\rho }}</span>",
    "heading": "Acoustic and elastic speeds"
   },
   {
    "body": "<span class=\"fl-display\">vh_2=u(h_2-h_1),\\quad  u^2=\\frac{gh_2(h_1+h_2)}{2h_1},\\quad  v=u\\left(1-\\frac{h_1}{h_2}\\right)</span><p>For <span class=\"fl-inline\">h_2\\to h_1=h</span>, <span class=\"fl-inline\">u\\to\\sqrt{gh}</span>.</p>",
    "heading": "Hydraulic bore"
   },
   {
    "body": "<span class=\"fl-display\">\\omega ^2=\\frac{4\\kappa}m\\sin ^2\\left(\\frac{ka}2\\right),\\quad \\omega _{\\max}=2\\sqrt{\\frac\\kappa m}</span><span class=\"fl-display\">v_g=a\\sqrt{\\frac\\kappa m}\\cos \\left(\\frac{ka}2\\right)\\quad (0&lt;k&lt;\\pi/a)</span>",
    "heading": "Monatomic lattice"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta t=D\\left(\\frac1{v_S}-\\frac1{v_P}\\right),\\quad  D=\\frac{\\Delta t}{1/v_S-1/v_P}</span>",
    "heading": "Seismic timing"
   },
   {
    "body": "<span class=\"fl-display\">\\omega ^2=gk\\tanh(kh),\\quad  k=\\frac{2\\pi}{\\lambda }</span><p>Deep water, <i>kh&gt;&gt;1</i>:</p><span class=\"fl-display\">\\omega ^2=gk,\\quad  v_p=\\frac{\\omega }k=\\sqrt{\\frac gk}=\\sqrt{\\frac{g\\lambda }{2\\pi}},\\quad  v_g=\\frac{d\\omega }{dk}=\\frac{v_p}2</span><p>Shallow water, <i>kh&lt;&lt;1</i>:</p><span class=\"fl-display\">\\omega ^2\\approx  ghk^2,\\quad  v_p\\approx  v_g\\approx \\sqrt{gh}</span><p>Deep gravity-capillary extension:</p><span class=\"fl-display\">\\omega ^2=gk+\\frac{\\sigma }{\\rho }k^3</span>",
    "heading": "Surface gravity waves"
   },
   {
    "body": "<p><b>Amplitude:</b> Maximum size of a wave disturbance relative to equilibrium.</p><p><b>Anisotropy:</b> Dependence of a material property or wave speed on direction.</p><p><b>Bow wave:</b> Pattern produced when a moving disturbance creates surface or other waves; its exact geometry depends on dispersion.</p><p><b>Cherenkov radiation:</b> Coherent light emitted when a charged particle exceeds electromagnetic phase speed in a dielectric.</p><p><b>Continuum approximation:</b> Treatment of matter as smoothly distributed rather than molecular or atomic.</p><p><b>Dispersion:</b> Dependence of propagation behavior on frequency or wavelength, represented by nonlinear <i>ω(k)</i>.</p><p><b>Envelope:</b> Slowly varying outline of a superposition or packet of waves.</p><p><b>Fourier analysis:</b> Decomposition of a signal into sinusoidal frequency components.</p><p><b>Front velocity:</b> Velocity of a leading edge or abrupt transition.</p><p><b>Group velocity:</b> Derivative <i>dω/dk</i>; packet and energy velocity under standard narrow-band conditions.</p><p><b>Hydraulic bore:</b> Traveling jump in water depth in a channel.</p><p><b>Isotropic:</b> Having the same relevant properties in every direction.</p><p><b>Mach cone:</b> Conical wavefront envelope made by a source traveling faster than a nondispersive wave speed.</p><p><b>Mach number:</b> Ratio <i>M=v<sub>s</sub>/c<sub>w</sub></i> of source speed to reference wave speed.</p><p><b>Mode conversion:</b> Creation of different wave types at a boundary, such as P to S or S to P.</p><p><b>Normal mode:</b> Collective oscillation with a characteristic frequency and fixed spatial pattern.</p><p><b>P wave:</b> Longitudinal elastic body wave, normally faster than an S wave.</p><p><b>Phase velocity:</b> Speed <i>v<sub>p</sub>=ω/k</i> of a constant phase such as a crest.</p><p><b>Rarefaction:</b> Spreading expansion disturbance, contrasted with a steep compressive shock.</p><p><b>S wave:</b> Transverse elastic body wave requiring shear rigidity.</p><p><b>Shock wave:</b> Thin nonlinear compressive front across which state variables change and entropy is generated.</p><p><b>Surface gravity wave:</b> Interface wave restored primarily by gravity.</p><p><b>Wave packet:</b> Localized superposition of a band of wave numbers.</p><p><b>Wave vector:</b> Vector whose magnitude is <i>k=2π/λ</i> and whose direction labels phase propagation.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
