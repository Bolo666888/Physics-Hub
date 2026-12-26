Feynman.add('2-33', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>At a fixed point on a stationary linear interface the incident and scattered fields must satisfy the boundary conditions at every instant. Different harmonic time factors could not cancel for all times. The incident, reflected and transmitted components therefore share the same frequency.</p>",
  "other": {
   "A": "<p>Amplitudes depend on the material properties and polarization. A stationary mirror and a weakly reflecting window can have very different reflection amplitudes.</p>",
   "C": "<p>A reflected plane wave usually reverses its normal wave number. Time symmetry constrains oscillation in time, not this spatial component.</p>",
   "D": "<p>An interface with an impedance mismatch can reflect strongly while leaving the incident frequency unchanged.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Along a uniform plane the boundary conditions must hold at every tangential position. Matching the spatial phases requires equal <span class=\"fl-inline\">\\mathbf k_\\parallel</span> for the incident, reflected and transmitted waves. Normal phase variation can differ because the media change across the boundary.</p>",
  "other": {
   "A": "<p>Moving away from the plane samples different materials. The normal wave number adjusts to the dispersion relation in each medium.</p>",
   "B": "<p>The incident and transmitted waves can have different speeds at the same frequency. Their wave-number magnitudes then differ.</p>",
   "C": "<p>Moving the observation point along a uniform plane cannot change the relative phase required by the boundary conditions. This constrains both in-plane components.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Incident and reflected waves occupy the same isotropic medium, so they share <span class=\"fl-inline\">|\\mathbf k|</span> at the common frequency. The common tangential component fixes the magnitude of the normal one. Reversing its sign gives equal angles to the normal and the reflected outgoing direction.</p>",
  "other": {
   "B": "<p>Reversing all components would retrace the incoming ray. At oblique incidence this would also reverse the tangential phase variation.</p>",
   "C": "<p>The reflected wave stays in the incident medium. Equal reflection angles do not require a vacuum on the far side.</p>",
   "D": "<p>For s polarization the electric field is entirely tangent to the surface and the same law of reflection holds.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Faraday's law is <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. Inserting the plane-wave phase gives <span class=\"fl-inline\">i\\mathbf k\\times\\mathbf E=i\\omega\\mathbf B</span>. Cancel <span class=\"fl-inline\">i</span> and divide by <span class=\"fl-inline\">\\omega</span>. Reversing the cross product would reverse the magnetic field.</p>",
  "other": {
   "A": "<p>Faraday's time derivative supplies a factor of <span class=\"fl-inline\">\\omega</span> multiplying <span class=\"fl-inline\">\\mathbf B</span>. Solving for the field requires division by that factor.</p>",
   "B": "<p>Exchanging the two vectors in the cross product reverses the magnetic field for a fixed propagation direction.</p>",
   "D": "<p>A dot product gives a scalar. For a transverse wave it even vanishes while the magnetic field remains finite.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 5,
  "why": "<p>At oblique incidence the surface normal and incident wave vector span a plane. The s direction is perpendicular to that plane, so its electric field is also tangent to the surface. Both polarizations share the same incident wave vector.</p>",
  "other": {
   "A": "<p>This describes p polarization. Its electric vector lies in the plane spanned by the ray direction and the normal.</p>",
   "B": "<p>A propagating s wave has a magnetic field in the incidence plane, fixed by the cross product of wave vector and electric field.</p>",
   "C": "<p>A wave vector normal to the surface specifies normal incidence. At the stated oblique angle the wave vector has a tangential part.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>A thin pillbox gives <span class=\"fl-inline\">\\mathbf n\\cdot(\\mathbf D_2-\\mathbf D_1)=\\sigma_f</span>. Side-face contributions vanish with height. If there is no free surface charge, the normal displacement is continuous even when the polarization changes.</p>",
  "other": {
   "A": "<p>At equal normal displacement, two different permittivities can give different normal electric fields. Bound surface charge can supply the jump.</p>",
   "B": "<p>Magnetic flux conservation makes <span class=\"fl-inline\">B_n</span> continuous. If permeability changes, <span class=\"fl-inline\">H_n</span> can change too.</p>",
   "D": "<p>A vanishing free charge in a thin pillbox directly constrains the difference in normal displacement across its two faces.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>Integrate the Ampère–Maxwell law around a narrow rectangular loop straddling the surface. A bounded displacement current contributes vanishing flux as the height goes to zero. With no free sheet current the parallel sides then require equal tangential <span class=\"fl-inline\">\\mathbf H</span>.</p>",
  "other": {
   "A": "<p>Even with continuous tangential electric field, different permittivities can give different tangential displacements.</p>",
   "B": "<p>Continuity of <span class=\"fl-inline\">H_t</span> allows <span class=\"fl-inline\">B_t</span> to change in proportion to the permeability in an isotropic medium.</p>",
   "D": "<p>This is a normal component. Its jump depends on electric charge and polarization rather than the absence of a current sheet.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Apply Faraday's law to a thin loop crossing the boundary. For bounded time-changing magnetic field the flux derivative vanishes with the loop area. The two surviving line integrals cancel, requiring equal tangential components of <span class=\"fl-inline\">\\mathbf E</span>.</p>",
  "other": {
   "B": "<p>A charged sheet can produce opposite normal electric fields on its two sides. The small-loop argument does not fix this component.</p>",
   "C": "<p>The normal component can jump while the tangential components agree, changing the total field magnitude.</p>",
   "D": "<p>In a shrinking loop the two sides running along the interface have equal and opposite contributions. This enforces continuity for every tangent.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 7,
  "why": "<p>For fixed tangential electric directions, continuity at normal incidence gives <span class=\"fl-inline\">1+r=t</span> and <span class=\"fl-inline\">n_1(1-r)=n_2t</span>. Eliminate <span class=\"fl-inline\">t</span> to obtain <span class=\"fl-inline\">r=(n_1-n_2)/(n_1+n_2)</span>. The reflected and incident waves are in the same medium, so <span class=\"fl-inline\">R=|r|^2</span>.</p>",
  "other": {
   "A": "<p>This predicts reflection even when the media are identical and can exceed the incident power by a large factor.</p>",
   "B": "<p>Equal indices make this ratio one. A matched boundary should give zero reflection and full transmission.</p>",
   "D": "<p>An index difference can be negative. A reflected power fraction needs a normalized amplitude and its absolute square.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>For s polarization the tangential electric field gives <span class=\"fl-inline\">1+r_s=t_s</span>. The tangential magnetic components contribute the normal direction cosines. With <span class=\"fl-inline\">Y_j=n_j\\cos\\theta_j</span> their equality gives <span class=\"fl-inline\">Y_1(1-r_s)=Y_2t_s</span>. Eliminate <span class=\"fl-inline\">t_s</span> to find</p><span class=\"fl-display\">r_s=\\frac{n_1\\cos\\theta_i-n_2\\cos\\theta_t}{n_1\\cos\\theta_i+n_2\\cos\\theta_t}.</span>",
  "other": {
   "B": "<p>This expression diverges for equal indices, when there should be no reflected wave. It also omits the incidence angle.</p>",
   "C": "<p>Snell's law gives this ratio as <span class=\"fl-inline\">n_2/n_1</span> at oblique incidence. It is generally nonzero even with perfectly matched media.</p>",
   "D": "<p>The product is nonzero at equal indices and carries no information about the direction of the magnetic field at the surface.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>With <span class=\"fl-inline\">\\mathbf e_p=\\mathbf e_s\\times\\hat{\\mathbf k}</span>, the reflected tangential electric direction has the opposite sign. Boundary matching gives <span class=\"fl-inline\">(1-r_p)\\cos\\theta_i=t_p\\cos\\theta_t</span> and <span class=\"fl-inline\">n_1(1+r_p)=n_2t_p</span>. Eliminating <span class=\"fl-inline\">t_p</span> yields</p><span class=\"fl-display\">r_p=\\frac{n_2\\cos\\theta_i-n_1\\cos\\theta_t}{n_2\\cos\\theta_i+n_1\\cos\\theta_t}.</span>",
  "other": {
   "A": "<p>These are the s-polarized admittance factors. For p polarization the electric field itself must be projected onto the tangent.</p>",
   "C": "<p>The difference vanishes by Snell's law for every transmitted ray. Only particular incidence conditions give zero p reflection at an unmatched interface.</p>",
   "D": "<p>At a matched boundary there is no reflection. Even for two different ordinary dielectrics the p reflection can vanish at the Brewster angle.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>For a propagating wave in a nonmagnetic transparent medium, the mean normal flux is proportional to <span class=\"fl-inline\">n|E|^2\\cos\\theta</span>. The amplitude coefficient compares electric magnitudes alone. Both the medium and the projection onto the interface normal can change at transmission.</p>",
  "other": {
   "A": "<p>For fixed intensity, increasing obliquity reduces the normal power per area. The projection factor depends on the angle.</p>",
   "C": "<p>A stationary linear interface preserves frequency. The energy flux can still change with the ratio of magnetic to electric amplitude.</p>",
   "D": "<p>A reflected wave carries a magnetic field and transports energy back into the incident medium. Transmission depends on both transmitted fields as well.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 9,
  "why": "<p>In a steady state there is no net accumulation of energy at a lossless boundary. Equating the incoming normal power with the sum of outgoing normal powers and dividing by the incident value gives <span class=\"fl-inline\">R_q+T_q=1</span> separately for each polarization <span class=\"fl-inline\">q</span>.</p>",
  "other": {
   "B": "<p>Both outgoing fractions are defined as positive. With zero reflection, subtraction would imply negative transmission.</p>",
   "C": "<p>Equal reflected and transmitted powers are a special case. In matched media the entire incident power crosses the boundary.</p>",
   "D": "<p>Vanishing total outgoing power would require loss or accumulation of all incoming energy. Neither occurs in steady lossless transmission.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>A negative real coefficient has argument <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>. In the stated amplitude basis the reflected field oscillates with opposite sign. The reflected power involves its absolute square, so a negative amplitude still gives positive reflectance.</p>",
  "other": {
   "A": "<p>A power fraction uses the modulus squared. For example a coefficient of <span class=\"fl-inline\">-0.2</span> gives a reflected fraction of <span class=\"fl-inline\">0.04</span>.</p>",
   "B": "<p>The ray direction and geometry determine where the reflected energy goes. The sign of a field component specifies phase.</p>",
   "D": "<p>The ordinary dielectric boundary conditions themselves give a negative tangential reflection coefficient for normal incidence from air into glass.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 10,
  "why": "<p>The p numerator vanishes for <span class=\"fl-inline\">n_2\\cos\\theta_i=n_1\\cos\\theta_t</span>. Together with Snell's law and distinct indices this yields <span class=\"fl-inline\">\\theta_i+\\theta_t=90^\\circ</span>. Replace <span class=\"fl-inline\">\\sin\\theta_t</span> with <span class=\"fl-inline\">\\cos\\theta_i</span> in Snell's law to find <span class=\"fl-inline\">\\tan\\theta_B=n_2/n_1</span>.</p>",
  "other": {
   "A": "<p>A critical-angle condition uses a sine and the smaller-to-larger index ratio. The p zero instead follows by making the reflected and transmitted rays perpendicular.</p>",
   "B": "<p>At normal incidence distinct indices give an impedance mismatch. Neither polarization then has zero reflection at a bare nonmagnetic interface.</p>",
   "D": "<p>From a lower to a higher index there is no critical angle, yet there is a Brewster angle.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 10,
  "why": "<p>At a sharp step, the forward wave on one side usually cannot satisfy both field boundary conditions by itself. A smooth transition spreads small reflections over many positions with different phases. If the impedance varies slowly on a wavelength scale and there is no turning point, the backward contributions can largely cancel.</p>",
  "other": {
   "A": "<p>A stratified index can conserve the tangential wave number at every depth. The ray direction changes continuously with the local index.</p>",
   "B": "<p>A stationary graded material preserves the incident frequency throughout the transition. Its local wavelength can vary.</p>",
   "C": "<p>The reduction comes from smooth field matching. No singular concentration of charge is required.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>With a fixed tangential electric direction, a normal-incidence boundary still requires <span class=\"fl-inline\">1+r=t</span> and <span class=\"fl-inline\">n_1(1-r)=\\widetilde n_2t</span>. Elimination gives <span class=\"fl-inline\">r=(n_1-\\widetilde n_2)/(n_1+\\widetilde n_2)</span>. Its phase can be neither zero nor <span class=\"fl-inline\">\\pi</span> in a metal.</p>",
  "other": {
   "A": "<p>A matched pair of real indices should produce zero reflection. The sum alone gives a finite result even in that limit.</p>",
   "B": "<p>The ratio becomes large for a highly conducting metal. A passive metal cannot reflect more power than it receives at normal incidence.</p>",
   "C": "<p>A complex index generally presents an impedance mismatch with a lossless incident medium. Part of the incident wave can return even when the rest is absorbed.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 11,
  "why": "<p>At a nonmagnetic metal surface with <span class=\"fl-inline\">\\widetilde n_2=n+i\\kappa</span>, the same <span class=\"fl-inline\">\\kappa^2</span> term appears above and below the line.</p><span class=\"fl-display\">R=\\frac{(n_1-n)^2+\\kappa^2}{(n_1+n)^2+\\kappa^2}</span><p>At fixed <span class=\"fl-inline\">n_1,n</span> the two terms dominate equally as <span class=\"fl-inline\">\\kappa</span> becomes large, so <span class=\"fl-inline\">R</span> tends to one.</p>",
  "other": {
   "A": "<p>Reflectance is the squared magnitude of a complex amplitude. Its sign cannot follow the sign of the reflected electric field.</p>",
   "C": "<p>Strong extinction describes attenuation of the wave that enters. The same optical properties can keep nearly all incident power outside the metal.</p>",
   "D": "<p>The boundary becomes highly mismatched as the imaginary part increases. Matching with a real incident index would require the imaginary part to vanish.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>Normalize incident power to one. A thick opaque sample has negligible outgoing transmission. With all reflection included, conservation gives <span class=\"fl-inline\">A=1-R</span>. The absorption of a good mirror can therefore be small despite a large local extinction coefficient.</p>",
  "other": {
   "A": "<p>Reflected energy leaves the sample. Adding it to the incident energy would imply absorption greater than one whenever any light is reflected.</p>",
   "C": "<p>Reflectance already measures a ratio of powers. Squaring it a second time gives no account of how much energy is left inside.</p>",
   "D": "<p>A real metal with finite resistivity can heat when illuminated. Zero absorption in this geometry would require unit total reflectance.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>The critical direction is reached when the transmitted ray is grazing, <span class=\"fl-inline\">\\theta_t=90^\\circ</span>. Snell's law then gives <span class=\"fl-inline\">n_1\\sin\\theta_c=n_2</span>. A critical angle below <span class=\"fl-inline\">90^\\circ</span> requires <span class=\"fl-inline\">n_2/n_1&lt;1</span>.</p>",
  "other": {
   "B": "<p>The incident index is larger, so this ratio exceeds one. A real incidence angle cannot have that sine.</p>",
   "C": "<p>The tangential component is proportional to the sine of the angle from the normal. A cosine would correspond to the complementary angle from the surface.</p>",
   "D": "<p>A critical angle approaching grazing incidence is the limit as the two positive indices approach equality. Finite contrast gives a smaller angle.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">k_0=\\omega/c</span>. The transmitted normal component obeys <span class=\"fl-inline\">k_{2z}^2=k_0^2(n_2^2-n_1^2\\sin^2\\theta_i)</span>. Above critical incidence the expression in parentheses is negative. The physical root in <span class=\"fl-inline\">z&gt;0</span> for <span class=\"fl-inline\">e^{ik_{2z}z}</span> is positive imaginary.</p>",
  "other": {
   "A": "<p>Only the component parallel to a uniform interface is matched. The normal component changes to satisfy the second medium's dispersion relation.</p>",
   "C": "<p>The normal component vanishes right at the critical angle. Farther above threshold the square of that component is strictly negative.</p>",
   "D": "<p>A negative real component would still give a positive square and propagating phase in the reverse direction. The transmitted field must decay in depth.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 13,
  "why": "<p>The tangential electric and magnetic factors that enter the normal Poynting flux are in quadrature for a single decaying evanescent wave in a lossless medium. Their cycle average in that direction vanishes. A real tangential wave number still allows energy flow parallel to the surface.</p>",
  "other": {
   "B": "<p>A traveling wave carries normal power because the relevant electric and magnetic components have a nonzero in-phase product. Here the product is in quadrature before averaging.</p>",
   "C": "<p>The electric and magnetic fields are finite near the interface. Energy density can be positive even with zero mean normal transport.</p>",
   "D": "<p>Both media are lossless and passive. The field exchanges energy locally during each cycle without providing net amplification.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 14,
  "why": "<p>The field penetration length is <span class=\"fl-inline\">1/\\kappa_e</span> with <span class=\"fl-inline\">\\kappa_e=(\\omega/c)\\sqrt{n_1^2\\sin^2\\theta_i-n_2^2}</span>. Approaching critical incidence from above makes the square root tend to zero. The ideal plane-wave decay length grows without bound.</p>",
  "other": {
   "A": "<p>At threshold the decay coefficient vanishes. Its reciprocal grows indefinitely in the plane-wave model.</p>",
   "B": "<p>The tangential wave number varies with incidence angle. Its excess above the second medium's propagating limit sets the decay rate.</p>",
   "D": "<p>The physical branch decreases away from the surface, giving a positive decay length throughout the evanescent regime.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>A second high-index body within the evanescent tail changes the boundary conditions. Both decaying and returning gap fields are then present. Together they can transport real normal power through the gap into a propagating wave in the second body.</p>",
  "other": {
   "B": "<p>Maxwell boundary conditions at both surfaces predict the transfer. There is an additional interface within the range of the field.</p>",
   "C": "<p>At an isolated interface with a lossless half-space the lone evanescent field carries no average normal power.</p>",
   "D": "<p>The nearby medium opens a propagating transmission channel. The effect can occur with no absorption in either body or the gap.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>Each film interface produces a reflected amplitude. The wave returning from the lower boundary accumulates a round-trip phase through the coating. Varying the layer index or thickness changes both the amplitude matching and the phase of the sum.</p>",
  "other": {
   "A": "<p>A stationary linear film preserves frequency at both faces. The reflected amplitudes can therefore interfere coherently.</p>",
   "B": "<p>The round trip adds a phase set by the film's index and thickness. The vacuum light speed stays fixed.</p>",
   "C": "<p>Continuity at both interfaces determines the returning amplitudes. Omitting either boundary misses the thickness dependence.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>A boundary parameter varying at angular frequency <span class=\"fl-inline\">\\Omega</span> multiplies the incident harmonic at <span class=\"fl-inline\">\\omega</span>. Products of the time factors contain sidebands at <span class=\"fl-inline\">\\omega\\pm\\Omega</span>. The modulation can supply or remove energy, allowing frequency conversion.</p>",
  "other": {
   "A": "<p>The drive that modulates the interface can supply or remove energy. A changing boundary can alter the outgoing optical frequency.</p>",
   "C": "<p>Multiplication by a periodic response produces sums and differences with the incident frequency. The carrier frequency still enters those combinations.</p>",
   "D": "<p>A fixed position does not ensure a time-independent material law. An externally varied permittivity can produce sidebands without moving the plane.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>The tangential magnitude is <span class=\"fl-inline\">(n\\omega/c)\\sin\\theta</span> when angles are measured from the normal. Equate it on both sides and cancel <span class=\"fl-inline\">\\omega/c</span> to obtain <span class=\"fl-inline\">n_1\\sin\\theta_i=n_2\\sin\\theta_t</span>.</p>",
  "other": {
   "A": "<p>Normal phase variation can differ because the two media have different wave-number magnitudes. Matching along the surface fixes only the common tangential part.</p>",
   "C": "<p>At oblique incidence equal angles with unequal indices would give different tangential phase gradients.</p>",
   "D": "<p>The Brewster condition sets a particular reflection amplitude to zero. Tangential phase matching also holds for angles with nonzero reflection.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 17,
  "why": "<p>The reflected wave is the outgoing solution in medium 1. With the incident energy traveling toward the surface, the reflected Poynting vector must point back into medium 1. In an ordinary positive-index material this selects the corresponding sign of <span class=\"fl-inline\">k_\\perp</span>.</p>",
  "other": {
   "B": "<p>The two outgoing waves go into opposite half-spaces and usually have different wave-number magnitudes. Matching applies along the plane.</p>",
   "C": "<p>An s-polarized reflected field is entirely tangent to the plane. Polarization alone cannot select which way energy travels.</p>",
   "D": "<p>Full reversal would change the tangential component as well. Specular reflection preserves that component, so only normal incidence retraces the ray.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The cross product has zero dot product with either factor. Thus the magnetic field is transverse to the propagation direction and orthogonal to the electric field. Their relative orientation gives forward energy flow along <span class=\"fl-inline\">\\mathbf k</span>.</p>",
  "other": {
   "A": "<p>A cross product is orthogonal to its first argument. A propagating magnetic field has zero longitudinal projection here.</p>",
   "B": "<p>A nonzero vector antiparallel to the electric field would have a nonzero dot product with it. The cross product enforces a zero dot product.</p>",
   "C": "<p>The transverse electric field has zero projection on the wave vector. Its magnetic partner is finite and points out of their plane.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 18,
  "why": "<p>The electric field must also be perpendicular to <span class=\"fl-inline\">\\mathbf k</span>. Within the plane containing the normal and <span class=\"fl-inline\">\\mathbf k</span>, this fixes the p direction up to sign. At oblique incidence it usually has both normal and tangential components.</p>",
  "other": {
   "B": "<p>This is s polarization. The p electric vector instead lies in the plane through the ray and the interface normal.</p>",
   "C": "<p>Transversality requires zero projection along the wave vector. The p direction lies within the incidence plane and is perpendicular to the ray.</p>",
   "D": "<p>A p wave has a magnetic field normal to the incidence plane. It can have a finite value at the material boundary.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 18,
  "why": "<p>For linear isotropic media <span class=\"fl-inline\">\\epsilon_1E_{1n}=\\epsilon_2E_{2n}</span>. At nonzero <span class=\"fl-inline\">D_n</span> a change of permittivity therefore changes <span class=\"fl-inline\">E_n</span>. Equivalently a discontinuity of normal polarization can supply bound surface charge.</p>",
  "other": {
   "A": "<p>The common displacement fixes a product of permittivity and normal electric field in each linear isotropic medium. Different factors give different electric fields.</p>",
   "C": "<p>The magnetic divergence law keeps <span class=\"fl-inline\">B_n</span> continuous. An electric polarization jump needs no accompanying magnetic discontinuity.</p>",
   "D": "<p>An ordinary sheet current controls the tangential magnetic-field jump. Surface charge, including bound charge, affects the normal electric field.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>The common tangential field obeys <span class=\"fl-inline\">\\mathbf B_{1t}=\\mu_1\\mathbf H_t</span> and <span class=\"fl-inline\">\\mathbf B_{2t}=\\mu_2\\mathbf H_t</span>. Matching the permeabilities ensures equal tangential induction. Equal permittivities alone do not impose this condition.</p>",
  "other": {
   "B": "<p>The magnetic relation uses permeability to convert a common <span class=\"fl-inline\">H_t</span> to <span class=\"fl-inline\">B_t</span>. Equal electric response leaves that conversion open.</p>",
   "C": "<p>This condition constrains an electric component normal to the surface. It gives no relation between the two magnetic response coefficients.</p>",
   "D": "<p>The equal products can match phase speeds while the permeabilities multiplying the shared tangential magnetic field remain unequal.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 20,
  "why": "<p>A generalized magnetic current contributes directly to the loop integral of <span class=\"fl-inline\">\\mathbf E</span>. A singular changing magnetic flux can likewise survive the shrinking-loop limit. Ordinary electric sheet current instead enters the boundary condition on <span class=\"fl-inline\">\\mathbf H</span>.</p>",
  "other": {
   "A": "<p>A static charge sheet changes the normal field through Gauss's law. It adds no electromotive term to the shrinking Faraday loop.</p>",
   "B": "<p>An electric current sheet enters the circulation law for <span class=\"fl-inline\">\\mathbf H</span>. With bounded varying flux the tangential electric field still matches.</p>",
   "D": "<p>A finite permittivity step can change normal electric field. It provides no finite flux through a loop whose area goes to zero.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 20,
  "why": "<p>The numerator <span class=\"fl-inline\">n_1-n_2</span> then vanishes and the optical admittances match. The boundary equations accept <span class=\"fl-inline\">r=0</span> and <span class=\"fl-inline\">t=1</span>. All the incident power is transmitted in this ideal case.</p>",
  "other": {
   "B": "<p>Matching optical admittances allows the incident wave to continue across the boundary with no returning component. Unit reflectance would block all transmission.</p>",
   "C": "<p>There is no universal reflected fraction for two arbitrary dielectrics. Here the reflected amplitude has an exactly vanishing numerator.</p>",
   "D": "<p>Changing the common index alters the phase speed on both sides equally. Reflection depends on the contrast at the boundary.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 21,
  "why": "<p>Both waves are in the incident medium and make the same angle to the normal. Their admittance and angle factors cancel in the ratio of normal flux magnitudes. Only the absolute square of the electric amplitude ratio remains.</p>",
  "other": {
   "A": "<p>A purely imaginary amplitude still reflects power. The real part alone can vanish or be negative.</p>",
   "B": "<p>This is the ratio of the electric-field magnitudes. The mean power of a plane wave scales quadratically with its amplitude.</p>",
   "D": "<p>This would assign zero reflection to every real amplitude, including an ordinary reflection between transparent media.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 21,
  "why": "<p>At normal incidence <span class=\"fl-inline\">\\hat{\\mathbf k}</span> reverses on reflection, so the reflected p unit vector reverses. Multiplying the signed coefficient by this reversed vector gives the same physical reflection law as for the fixed s direction. Both yield the same <span class=\"fl-inline\">R</span>.</p>",
  "other": {
   "A": "<p>The normal-incidence plane has no preferred transverse axis in this isotropic setup. Both linear polarizations must give the same power fraction.</p>",
   "B": "<p>A stationary interface returns the same frequency for both polarizations. The sign here comes from the chosen vector directions.</p>",
   "D": "<p>Reversing a unit vector in the reflected basis changes the coefficient used to describe a field. It has no effect on the material impedance.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 22,
  "why": "<p>Divide the transmitted normal flux <span class=\"fl-inline\">n_2|E_t|^2\\cos\\theta_t/(2Z_0)</span> by the incident one with <span class=\"fl-inline\">n_1,\\theta_i</span>. Here <span class=\"fl-inline\">Z_0</span> is the vacuum impedance. Cancellation gives the required admittance and projection ratio.</p>",
  "other": {
   "A": "<p>This is the reciprocal projection and admittance ratio. Transmission compares the outgoing normal flux to the incoming one in that order.</p>",
   "C": "<p>The index ratio suffices at normal incidence. At oblique incidence the two beams usually cross a unit surface at different angles.</p>",
   "D": "<p>Even at normal incidence, where both cosines equal one, the magnetic amplitudes per unit electric field depend on the two indices.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 23,
  "why": "<p>With no absorbing sheet, the flux just inside is still the incident flux minus the reflected flux. It decreases with depth as energy is dissipated. Over a finite layer the appropriate accounting is <span class=\"fl-inline\">R+T_{\\rm out}+A=1</span>, where <span class=\"fl-inline\">A</span> is the absorbed fraction within it.</p>",
  "other": {
   "A": "<p>Flux decreases with depth by the power deposited per area in the intervening material. Equal fluxes would imply zero net absorption there.</p>",
   "B": "<p>Loss permits both a real and an imaginary part of the reflected amplitude. Their relative sizes depend on the optical constants.</p>",
   "C": "<p>The time-averaged Poynting vector remains well defined. Its divergence measures how much energy the material receives from the field.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The ratio of reflected to incident normal flux magnitudes is <span class=\"fl-inline\">|r|^2=(-0.30)^2=0.090</span>. This is nine percent. The phase reversal affects interference with other fields.</p>",
  "other": {
   "A": "<p>The minus sign shifts the reflected field phase by half a cycle. The reflected fraction is a nonnegative power ratio.</p>",
   "B": "<p>This is the field magnitude ratio. Squaring <span class=\"fl-inline\">0.30</span> gives the smaller power fraction.</p>",
   "D": "<p>Subtracting an amplitude magnitude from one is not an energy balance. The incoming fraction left after reflection would be <span class=\"fl-inline\">1-0.09</span>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 24,
  "why": "<p>At <span class=\"fl-inline\">\\theta_B</span> the reflected p amplitude is zero. The s coefficient remains nonzero for distinct indices, so the reflected electric field points perpendicular to the incidence plane. Pure p input alone would leave no reflected beam in this idealization.</p>",
  "other": {
   "B": "<p>The p component is exactly the one suppressed in reflection at this angle. The incident s component still reflects.</p>",
   "C": "<p>Circular polarization requires two orthogonal components with a relative quarter-cycle phase. Only one component survives reflection here.</p>",
   "D": "<p>A preserved ratio would require equal power reflection factors. The p factor vanishes while the s factor remains positive.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 25,
  "why": "<p>A graded antireflection coating can transform the optical admittance gradually. A discrete thin film achieves a related effect by combining reflections with carefully chosen relative phases. Both approaches alter the wave matching at the entrance.</p>",
  "other": {
   "A": "<p>A stop reduces the amount of light reaching the interface. It leaves that interface's optical matching unchanged.</p>",
   "B": "<p>A mirror optimized for return is designed to reinforce the reflected wave at the operating wavelength.</p>",
   "D": "<p>A downstream analyzer selects light for detection after reflection. It cannot change how much power the original surface reflects in this setup.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>The incident and reflected waves share the same propagation medium. The power fraction is therefore <span class=\"fl-inline\">r r^*=(\\operatorname{Re}r)^2+(\\operatorname{Im}r)^2</span>. Simply squaring <span class=\"fl-inline\">r</span> can produce a complex number.</p>",
  "other": {
   "A": "<p>For example, <span class=\"fl-inline\">r=i/2</span> would give a negative ordinary square. Power requires a product with the complex conjugate.</p>",
   "B": "<p>This retains only the component in phase with the incident wave and discards the quadrature contribution to power.</p>",
   "C": "<p>This combines incident and reflected amplitudes at the surface. It describes a local field enhancement for a common basis.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 26,
  "why": "<p>A large impedance mismatch lets little power enter. The transmitted field can still decay over a short distance and deposit that power as heat. In an opaque passive metal the net absorbed fraction is <span class=\"fl-inline\">1-R</span>, small in this limit.</p>",
  "other": {
   "A": "<p>A small penetrating field can drive a nonzero current in the surface layer. Near-unit reflection leaves a small energy budget for heating.</p>",
   "C": "<p>Extinction describes attenuation inside the metal. A large complex index can increase the mismatch and make reflection stronger.</p>",
   "D": "<p>Power that has already left in the reflected beam cannot also be deposited as heat. Only the remainder is available.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>Account for power exiting the far surface. If <span class=\"fl-inline\">R</span> and <span class=\"fl-inline\">T</span> capture all outgoing light and the substrate contribution is separated, <span class=\"fl-inline\">A=1-R-T</span>. Ignoring the transmitted beam would overestimate the absorbed power by <span class=\"fl-inline\">T</span>.</p>",
  "other": {
   "A": "<p>This assigns every unreflected photon to absorption, including those detected on the far side of the film.</p>",
   "B": "<p>Transmitted power is outgoing energy. Increasing it at fixed incident and reflected power leaves less energy available to heat the film.</p>",
   "C": "<p>A transmitted field coefficient first needs conversion to a power fraction. That power leaves through the far surface and must be removed from the absorbed budget.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 27,
  "why": "<p>The transmitted sine required by phase matching is <span class=\"fl-inline\">(n_1/n_2)\\sin\\theta_i</span>. It can exceed one only if <span class=\"fl-inline\">n_1&gt;n_2</span> and incidence is sufficiently oblique. Arrival from the denser optical medium is necessary.</p>",
  "other": {
   "A": "<p>At incidence from lower index, even a grazing ray requires a transmitted sine below one. A traveling wave remains available.</p>",
   "B": "<p>The ratio of indices enters Snell's law in a specific order. Exchanging the two media can remove the critical angle entirely.</p>",
   "C": "<p>Changing polarization affects boundary amplitudes. It does not change the permitted transverse propagation directions in isotropic media.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 28,
  "why": "<p>The exponent becomes <span class=\"fl-inline\">-\\kappa_e z</span>. The field decreases exponentially into the second medium while the unchanged tangential component still produces phase variation along the interface. The field itself need not vanish at the boundary.</p>",
  "other": {
   "A": "<p>An oscillating factor of constant magnitude would require a real normal wave number. Here the spatial phase exponent is real and negative.</p>",
   "C": "<p>Growth would correspond to the opposite square root, <span class=\"fl-inline\">-i\\kappa_e</span>. An isolated passive half-space selects decay toward large positive depth.</p>",
   "D": "<p>The exponential is one at the surface. A field can match a nonzero boundary value before decaying into the second medium.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 28,
  "why": "<p>No mean energy leaves through the second half-space, so the reflected power fraction is one. Since <span class=\"fl-inline\">R=|r|^2</span>, the magnitude is one. The phase can still vary with angle and polarization.</p>",
  "other": {
   "B": "<p>Zero amplitude would leave all incident power to be transmitted or absorbed. Neither outward normal transfer nor dissipation is available here.</p>",
   "C": "<p>An evanescent field can store energy while carrying zero average normal power. Its presence does not require a power deficit in reflection.</p>",
   "D": "<p>Stored energy is returned over a cycle. A reflected magnitude above unity in this configuration would require an additional source of power.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 29,
  "why": "<p>The tangential wave number increases with <span class=\"fl-inline\">\\sin\\theta_i</span>. The normal decay constant then increases. Its reciprocal decreases toward the finite grazing limit <span class=\"fl-inline\">c/(\\omega\\sqrt{n_1^2-n_2^2})</span>.</p>",
  "other": {
   "A": "<p>Divergence of the penetration length occurs on approaching the critical angle from above. Moving toward grazing instead increases the tangential wave number.</p>",
   "B": "<p>Once the tangential component exceeds the second medium's wave number, it continues to increase all the way to grazing.</p>",
   "C": "<p>Geometry matters even at fixed indices. Different tangential projections require different imaginary normal components.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 29,
  "why": "<p>The amplitude reaching the far interface scales as <span class=\"fl-inline\">e^{-\\kappa_e d}</span>. At sufficiently large separation the transmitted power therefore scales approximately as <span class=\"fl-inline\">e^{-2\\kappa_e d}</span>, with a coefficient set by angle, indices and polarization.</p>",
  "other": {
   "A": "<p>A wider evanescent gap reduces the amplitude reaching the far face. Exponential growth would violate the isolated-interface limit.</p>",
   "B": "<p>The relevant dimensionless variable is the width divided by the decay length. Changing a positive width changes this ratio continuously.</p>",
   "C": "<p>Identical outer media still have to couple across a lower-index region. At large separation the returning surface has negligible influence on the first.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>For positive real indices, choose <span class=\"fl-inline\">n_f=\\sqrt{n_1n_2}</span> and <span class=\"fl-inline\">d=\\lambda_0/(4n_f)</span>. The interface reflection coefficients match and the round-trip phase is <span class=\"fl-inline\">\\pi</span>. Their contributions cancel in the numerator of the full film reflection amplitude.</p>",
  "other": {
   "A": "<p>A lossless film can transfer all of the incident power to the substrate. Destructive interference can suppress the backward wave.</p>",
   "C": "<p>A half-wave optical thickness produces a full-cycle round-trip phase. The stack then reflects like the original unmatched interface.</p>",
   "D": "<p>The film index controls the two interface amplitudes. After choosing the geometric mean index, its thickness can still be adjusted to obtain the phase shift.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> On <span class=\"fl-inline\">z=0</span> the normal phase term <span class=\"fl-inline\">k_z z</span> vanishes. Each wave contributes an amplitude times <span class=\"fl-inline\">e^{i(\\mathbf k_\\parallel\\cdot\\mathbf r_\\parallel-\\omega t)}</span>. A constant phase shift can be included in its complex amplitude.</p><p><b>(b)</b> At any surface point equality for all <span class=\"fl-inline\">t</span> requires the same harmonic frequency. At any time it must also hold for every in-plane displacement, which requires the same phase change per unit tangential distance.</p><span class=\"fl-display\">\\begin{aligned}\\omega_i&amp;=\\omega_r=\\omega_t\\\\\\mathbf k_{\\parallel i}&amp;=\\mathbf k_{\\parallel r}=\\mathbf k_{\\parallel t}\\end{aligned}</span><p><b>(c)</b> For isotropic medium <span class=\"fl-inline\">j</span> the remaining component obeys <span class=\"fl-inline\">k_{jz}^2=(n_j\\omega/c)^2-|\\mathbf k_\\parallel|^2</span>. Choose reflected and transmitted propagating solutions carrying energy away from the interface. In a passive half-space choose evanescent solutions decaying into its interior.</p><p><b>(d)</b> Periodicity only requires the same phase after translation by a whole period. Two phase advances can differ by <span class=\"fl-inline\">2\\pi m</span> for integer <span class=\"fl-inline\">m</span>. Thus <span class=\"fl-inline\">k_{x,\\rm out}=k_{x,\\rm in}+2\\pi m/d</span>. A static grating allows these diffraction orders at the original frequency.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Choose the incidence plane <span class=\"fl-inline\">xz</span> and set <span class=\"fl-inline\">k_0=\\omega/c</span>. The magnitude in medium 1 is <span class=\"fl-inline\">n_1k_0</span>, giving <span class=\"fl-inline\">k_x=n_1k_0\\sin\\theta_i</span> and <span class=\"fl-inline\">k_{iz}=n_1k_0\\cos\\theta_i</span>.</p><p><b>(b)</b> The reflected wave has the same tangential component and magnitude as the incident wave. Its outward direction requires <span class=\"fl-inline\">k_{rz}=-k_{iz}</span>. The transmitted wave shares <span class=\"fl-inline\">k_x</span> but its magnitude is <span class=\"fl-inline\">n_2k_0</span>. Thus</p><span class=\"fl-display\">\\theta_r=\\theta_i,\\quad n_1\\sin\\theta_i=n_2\\sin\\theta_t .</span><p><b>(c)</b> The reflected angle is <span class=\"fl-inline\">30^\\circ</span>. The transmitted sine is <span class=\"fl-inline\">(1/1.50)\\sin30^\\circ=1/3</span>, giving <span class=\"fl-inline\">\\theta_t\\simeq19.47^\\circ</span>. The increased index bends the ray toward the normal.</p><p><b>(d)</b> Keep the real, matched <span class=\"fl-inline\">k_x</span> and compute <span class=\"fl-inline\">k_{tz}=\\sqrt{\\widetilde n_2^2k_0^2-k_x^2}</span>. Choose the branch with nonnegative imaginary part in <span class=\"fl-inline\">e^{i(k_{tz}z-\\omega t)}</span> and outgoing energy in the propagating limit. A single real refraction angle can no longer encode both phase and attenuation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> In <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>, use <span class=\"fl-inline\">i\\mathbf k</span> for the gradient and <span class=\"fl-inline\">-i\\omega</span> for the time derivative. This gives <span class=\"fl-inline\">i\\mathbf k\\times\\mathbf E=i\\omega\\mathbf B</span>, hence</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mathbf k\\times\\mathbf E}{\\omega}.</span><p><b>(b)</b> Since <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf y}</span>, the magnetic amplitude is <span class=\"fl-inline\">(nE_0/c)\\hat{\\mathbf y}</span>. It is orthogonal to both <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf k</span>. The electric field is transverse in the given geometry too.</p><p><b>(c)</b> Two unknown outgoing electric amplitudes generally require two independent boundary equations. Matching tangential electric field supplies one. Express <span class=\"fl-inline\">\\mathbf H=\\mathbf B/\\mu_0</span> in terms of each electric amplitude using the cross product and then match tangential magnetic field to get the second.</p><p><b>(d)</b> Changing <span class=\"fl-inline\">\\mathbf k</span> to <span class=\"fl-inline\">-\\mathbf k</span> reverses <span class=\"fl-inline\">\\mathbf B</span> and <span class=\"fl-inline\">\\mathbf H</span>. The Poynting vector reverses as well. This sign change is the source of the subtraction of a reflected amplitude in the normal-incidence magnetic boundary equation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Faraday's law gives <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\mathbf l=-d\\Phi_B/dt</span>. Choose the upper long edge in medium 2 along <span class=\"fl-inline\">\\mathbf s</span>. The lower edge then runs opposite to <span class=\"fl-inline\">\\mathbf s</span>. The short edges contribute terms of order <span class=\"fl-inline\">h</span>.</p><p><b>(b)</b> For bounded <span class=\"fl-inline\">\\partial_t\\mathbf B</span> the flux derivative is of order <span class=\"fl-inline\">\\ell h</span>. Shrink <span class=\"fl-inline\">h</span>, divide by <span class=\"fl-inline\">\\ell</span> and then shrink <span class=\"fl-inline\">\\ell</span>. The survivor is <span class=\"fl-inline\">(\\mathbf E_2-\\mathbf E_1)\\cdot\\mathbf s=0</span> for every tangent, equivalently</p><span class=\"fl-display\">\\mathbf n\\times(\\mathbf E_2-\\mathbf E_1)=\\mathbf0 .</span><p><b>(c)</b> The short sides carried the normal field, and their lengths went to zero. The argument supplies no constraint on its jump. A surface charge can create a finite difference in the normal electric field.</p><p><b>(d)</b> In a generalized sheet model the integrated magnetic current can remain finite per unit edge length as <span class=\"fl-inline\">h</span> shrinks. With the stated sign and <span class=\"fl-inline\">\\mathbf K_m</span> tangential, the jump becomes <span class=\"fl-inline\">\\mathbf n\\times(\\mathbf E_2-\\mathbf E_1)=-\\mathbf K_m</span>. The ordinary dielectric result follows by setting it to zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Gauss's law gives <span class=\"fl-inline\">\\oint\\mathbf D\\cdot d\\mathbf A=Q_f</span>. For face area <span class=\"fl-inline\">A</span>, the outward normals are <span class=\"fl-inline\">\\mathbf n</span> on the medium 2 side and <span class=\"fl-inline\">-\\mathbf n</span> on the medium 1 side. The sidewall flux disappears with the pillbox height.</p><p><b>(b)</b> As the volume shrinks the free sheet still contributes <span class=\"fl-inline\">\\sigma_f A</span>. Divide the two surviving face terms by <span class=\"fl-inline\">A</span> to obtain</p><span class=\"fl-display\">\\mathbf n\\cdot(\\mathbf D_2-\\mathbf D_1)=\\sigma_f .</span><p><b>(c)</b> With zero sheet charge, <span class=\"fl-inline\">\\epsilon_2E_{2n}=\\epsilon_1E_{1n}</span>. Therefore <span class=\"fl-inline\">E_{2n}=E_{1n}/2</span>. The more polarizable medium has the smaller normal electric field at a given displacement.</p><p><b>(d)</b> Substitute <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span> and collect the polarization terms. The bound sheet is <span class=\"fl-inline\">\\sigma_b=\\mathbf n\\cdot(\\mathbf P_1-\\mathbf P_2)</span>.</p><span class=\"fl-display\">\\epsilon_0(E_{2n}-E_{1n})=\\sigma_f+\\sigma_b</span><p>This is Gauss's law for the total charge, with the same normal used throughout.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Gauss's law <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> gives zero outward flux. The two opposite pillbox faces survive in the thin limit, so <span class=\"fl-inline\">\\mathbf n\\cdot(\\mathbf B_2-\\mathbf B_1)=0</span> even for different permeabilities.</p><p><b>(b)</b> Use the Ampère–Maxwell law on a narrow loop straddling the boundary. Bounded displacement and volume currents give vanishing contributions with the area. The sheet current through the loop survives. Testing all loop orientations yields</p><span class=\"fl-display\">\\mathbf n\\times(\\mathbf H_2-\\mathbf H_1)=\\mathbf K_f .</span><p><b>(c)</b> If <span class=\"fl-inline\">\\mathbf K_f=0</span>, the tangential fields have a common value <span class=\"fl-inline\">\\mathbf H_t</span>. Therefore <span class=\"fl-inline\">\\mathbf B_{2t}-\\mathbf B_{1t}=(\\mu_2-\\mu_1)\\mathbf H_t</span>. Equal permeabilities guarantee continuity for every incident field. A vanishing tangential field can give equality even with unequal permeabilities.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\mu_1=\\mu_2=\\mu_0</span> and no free sheet current both normal and tangential <span class=\"fl-inline\">\\mathbf B</span> are continuous. So is <span class=\"fl-inline\">\\mathbf H</span>. The electric field can still have a normal jump when the permittivity changes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> The s electric field is parallel to the surface and perpendicular to the incidence plane. Taking its component on the common s direction gives <span class=\"fl-inline\">1+r_s=t_s</span>.</p><p><b>(b)</b> For a forward wave the magnetic amplitude is <span class=\"fl-inline\">nE/Z_0</span>, with <span class=\"fl-inline\">Z_0</span> the vacuum impedance. The component along the surface brings in <span class=\"fl-inline\">\\cos\\theta</span>. The reflected normal propagation direction reverses, changing that tangential magnetic sign. Hence</p><span class=\"fl-display\">n_1\\cos\\theta_i(1-r_s)=n_2\\cos\\theta_t\\,t_s .</span><p><b>(c)</b> Put <span class=\"fl-inline\">a=n_1\\cos\\theta_i</span> and <span class=\"fl-inline\">b=n_2\\cos\\theta_t</span>. Substitute <span class=\"fl-inline\">t_s=1+r_s</span> into <span class=\"fl-inline\">a(1-r_s)=bt_s</span>. Collecting the terms in <span class=\"fl-inline\">r_s</span> yields</p><span class=\"fl-display\">r_s=\\frac{a-b}{a+b},\\qquad t_s=\\frac{2a}{a+b}.</span><p><b>(d)</b> At normal incidence both cosines are one, so <span class=\"fl-inline\">r_s=(n_1-n_2)/(n_1+n_2)</span> and <span class=\"fl-inline\">t_s=2n_1/(n_1+n_2)</span>. Equal media give zero reflection and unit transmission amplitude, as they must.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> The incident and reflected directions are <span class=\"fl-inline\">(\\sin\\theta_i,0,\\pm\\cos\\theta_i)</span>. Crossing each with <span class=\"fl-inline\">\\hat{\\mathbf y}</span> on the left gives p vectors <span class=\"fl-inline\">(\\pm\\cos\\theta_i,0,-\\sin\\theta_i)</span>. Their tangential projections have opposite signs.</p><p><b>(b)</b> The magnetic vector is along the same s direction for each positive p amplitude. With incident electric amplitude one, the tangential equations are</p><span class=\"fl-display\">\\begin{aligned}(1-r_p)\\cos\\theta_i&amp;=t_p\\cos\\theta_t\\\\n_1(1+r_p)&amp;=n_2t_p .\\end{aligned}</span><p>Set <span class=\"fl-inline\">D=n_2\\cos\\theta_i+n_1\\cos\\theta_t</span>. Eliminate <span class=\"fl-inline\">t_p</span> with the second equation, then substitute back.</p><span class=\"fl-display\">r_p=\\frac{n_2\\cos\\theta_i-n_1\\cos\\theta_t}{D},\\quad t_p=\\frac{2n_1\\cos\\theta_i}{D}</span><p><b>(c)</b> At normal incidence <span class=\"fl-inline\">r_p=(n_2-n_1)/(n_2+n_1)=-r_s</span>. The reflected basis vector itself has changed sign. Projecting onto a fixed laboratory axis restores the same physical reflection rule for either polarization.</p><p><b>(d)</b> Under <span class=\"fl-inline\">\\mathbf e_{p,r}\\to-\\mathbf e_{p,r}</span> one must also use <span class=\"fl-inline\">r_p\\to-r_p</span>. The physical vector <span class=\"fl-inline\">r_p\\mathbf e_{p,r}</span> and the power <span class=\"fl-inline\">|r_p|^2</span> are unchanged. A phase quoted without its basis can look shifted by <span class=\"fl-inline\">\\pi</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> For a peak electric phasor the time average is <span class=\"fl-inline\">\\langle\\mathbf S\\rangle=\\operatorname{Re}(\\mathbf E\\times\\mathbf H^*)/2</span>. In a lossless nonmagnetic medium the magnetic amplitude is <span class=\"fl-inline\">n|E|/Z_0</span> and the flux follows the ray. Its normal magnitude is <span class=\"fl-inline\">n|E|^2\\cos\\theta/(2Z_0)</span> for acute ray angles to the normal.</p><p><b>(b)</b> Divide by the incident flux. Reflection uses the same index and angle. Transmission uses a different admittance and projected area.</p><span class=\"fl-display\">R_q=|r_q|^2,\\qquad T_q=\\frac{n_2\\cos\\theta_t}{n_1\\cos\\theta_i}|t_q|^2</span><p><b>(c)</b> Write <span class=\"fl-inline\">r_q=(a-b)/(a+b)</span>. For s choose <span class=\"fl-inline\">(a,b)=(n_1\\cos\\theta_i,n_2\\cos\\theta_t)</span>. For p choose <span class=\"fl-inline\">(a,b)=(n_2\\cos\\theta_i,n_1\\cos\\theta_t)</span>. In both cases <span class=\"fl-inline\">t_q=2n_1\\cos\\theta_i/(a+b)</span>. The flux factor gives <span class=\"fl-inline\">T_q=4ab/(a+b)^2</span>, so</p><span class=\"fl-display\">R_q+T_q=\\frac{(a-b)^2+4ab}{(a+b)^2}=1 .</span><p><b>(d)</b> When the angle or index is complex, evaluate the real normal component of <span class=\"fl-inline\">\\mathbf E_t\\times\\mathbf H_t^*/2</span> just inside the material. Divide by the incident normal flux. Additional energy dissipates as the wave penetrates, so specify where transmission is measured.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Setting the p numerator to zero gives <span class=\"fl-inline\">n_2\\cos\\theta_i=n_1\\cos\\theta_t</span>. Snell's law gives <span class=\"fl-inline\">n_1\\sin\\theta_i=n_2\\sin\\theta_t</span>. Equating the two expressions for <span class=\"fl-inline\">n_2/n_1</span> implies <span class=\"fl-inline\">\\sin\\theta_i\\cos\\theta_i=\\sin\\theta_t\\cos\\theta_t</span>.</p><p><b>(b)</b> The equal-angle solution at nonzero incidence would require equal indices. For the distinct pair the physical solution is <span class=\"fl-inline\">\\theta_B+\\theta_t=\\pi/2</span>. Use <span class=\"fl-inline\">\\sin\\theta_t=\\cos\\theta_B</span> in Snell's law to get</p><span class=\"fl-display\">\\tan\\theta_B=\\frac{n_2}{n_1}.</span><p><b>(c)</b> For air to glass <span class=\"fl-inline\">\\theta_B=\\tan^{-1}(1.50)\\simeq56.31^\\circ</span>. The transmitted angle is about <span class=\"fl-inline\">33.69^\\circ</span>. The p component is absent from the reflected beam, while a nonzero incident s component gives a purely s reflection.</p><p><b>(d)</b> An absorbing second medium generally makes both the index and the normal wave number complex. An exact p zero requires both real and imaginary parts of the numerator to vanish. Varying one real angle generally gives a nonzero minimum instead.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> Continuity of the tangential fields gives <span class=\"fl-inline\">1+r=t</span> and <span class=\"fl-inline\">1-r=nt</span>. Solve the two equations to obtain</p><span class=\"fl-display\">r=\\frac{1-n}{1+n},\\qquad t=\\frac{2}{1+n}.</span><p><b>(b)</b> The power transmitted into glass has an additional admittance factor <span class=\"fl-inline\">n</span>. Thus</p><span class=\"fl-display\">R=\\frac{(1-n)^2}{(1+n)^2},\\quad T=\\frac{4n}{(1+n)^2}.</span><p>Adding gives one. This test would fail if the electric transmission amplitude were simply squared.</p><p><b>(c)</b> At <span class=\"fl-inline\">n=1.50</span> one obtains <span class=\"fl-inline\">r=-0.20</span>, <span class=\"fl-inline\">t=0.80</span>, <span class=\"fl-inline\">R=0.04</span> and <span class=\"fl-inline\">T=0.96</span>. The minus sign denotes the reflected field phase in the fixed direction.</p><p><b>(d)</b> The first surface returns fraction <span class=\"fl-inline\">R</span>. The first back-surface return adds <span class=\"fl-inline\">(1-R)^2R</span>, and each further round trip multiplies that contribution by <span class=\"fl-inline\">R^2</span>. For averaged phases the geometric intensity sum is</p><span class=\"fl-display\">R_{\\rm pane}=R+\\frac{(1-R)^2R}{1-R^2}=\\frac{2R}{1+R}.</span><p>At <span class=\"fl-inline\">R=0.04</span> this gives about <span class=\"fl-inline\">7.69\\%</span>. If the returning waves retain a definite relative phase, add complex field amplitudes with their path phases before squaring. A coherent pane then produces interference fringes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> At one weak step use the fixed-axis Fresnel formula. If <span class=\"fl-inline\">|\\Delta n|\\ll n</span>, then</p><span class=\"fl-display\">r=\\frac{n-(n+\\Delta n)}{n+(n+\\Delta n)}\\simeq-\\frac{\\Delta n}{2n}.</span><p>Each partial reflection is small, but a large number can still add coherently.</p><p><b>(b)</b> A reflection from depth <span class=\"fl-inline\">z</span> accumulates the round-trip phase <span class=\"fl-inline\">2\\int_0^z k(z')\\,dz'</span>. Multiply each weak return by its phase factor before adding amplitudes. A smooth distribution of many phases tends to cancel the backward contributions. A periodic sequence can instead reinforce them.</p><p><b>(c)</b> A single jump gives <span class=\"fl-inline\">R=[(1-1.50)/(1+1.50)]^2=0.04</span>. If the local wave number changes slowly, <span class=\"fl-inline\">|dk/dz|\\ll k^2</span>, with smooth endpoints and no turning point, the forward wave can adapt with much smaller reflection. The endpoint indices alone do not specify <span class=\"fl-inline\">R</span> for a transition of finite extent.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">n_f=\\sqrt{1(1.50)}\\simeq1.225</span> for equal normal-incidence interface amplitudes. A thickness <span class=\"fl-inline\">d=\\lambda_0/(4n_f)\\simeq122.5\\,\\mathrm{nm}</span> gives a round-trip phase <span class=\"fl-inline\">\\pi</span> at the design wavelength. This cancellation is tuned to wavelength and angle. A gradual taper can cover a broader range if it remains slow throughout.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Continuity gives <span class=\"fl-inline\">1+r=t</span> and <span class=\"fl-inline\">1-r=(n+i\\kappa)t</span>. Substitution gives</p><span class=\"fl-display\">r=\\frac{1-n-i\\kappa}{1+n+i\\kappa}.</span><p><b>(b)</b> Compute <span class=\"fl-inline\">r r^*</span>, multiplying each complex numerator and denominator by its own conjugate.</p><span class=\"fl-display\">R=\\frac{(1-n)^2+\\kappa^2}{(1+n)^2+\\kappa^2}</span><p>This real nonnegative number compares incident and reflected power in the same medium.</p><p><b>(c)</b> With the given data <span class=\"fl-inline\">R=(0.64+9)/(1.44+9)\\simeq0.9234</span>. A thick opaque sample absorbs <span class=\"fl-inline\">1-R\\simeq0.0766</span> of the incident power. At fixed <span class=\"fl-inline\">n</span> and growing <span class=\"fl-inline\">\\kappa</span>, the <span class=\"fl-inline\">\\kappa^2</span> terms dominate and <span class=\"fl-inline\">R</span> tends to one, so less energy enters.</p><p><b>(d)</b> The incident magnetic admittance now contributes <span class=\"fl-inline\">n_1</span>. Replace the incident unit index in the two complex amplitude terms by <span class=\"fl-inline\">n_1</span>, giving</p><span class=\"fl-display\">R=\\frac{(n_1-n)^2+\\kappa^2}{(n_1+n)^2+\\kappa^2}.</span><p>If <span class=\"fl-inline\">\\kappa=0</span> and <span class=\"fl-inline\">n_1=n</span>, this correctly gives zero reflection.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> The attenuation coefficient determines how quickly energy already inside decays. Reflection controls the fraction that reaches the lossy material. At a specified depth both entrance transmission and subsequent attenuation matter.</p><p><b>(b)</b> No power exits at the back. Conservation gives <span class=\"fl-inline\">A=1-R</span>, so the bare and matched samples absorb <span class=\"fl-inline\">0.12</span> and <span class=\"fl-inline\">0.92</span> respectively. The deposited powers satisfy</p><span class=\"fl-display\">\\frac{P_{\\rm matched}}{P_{\\rm bare}}=\\frac{0.92}{0.12}\\simeq7.67 .</span><p><b>(c)</b> The coating changes the effective optical admittance at the entrance. Reflected amplitudes from its interfaces can partly cancel. More power is delivered to the absorbing material without changing its bulk attenuation coefficient. Strong microscopic loss alone therefore leaves the total absorption undetermined.</p><p><b>(d)</b> Use a reflecting back surface to suppress transmission and a resonant mode coupled to the entrance. At resonance adjust the entrance leakage rate to match the internal dissipation rate. The field leaking back can then cancel the direct reflection. With no other output channel the incident energy is dissipated.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> The modulus sets <span class=\"fl-inline\">R=|r|^2=0.64</span>. The argument is <span class=\"fl-inline\">\\phi=\\pi/3</span> relative to the incident electric phasor at the reference plane. A power meter on the isolated reflected beam cannot recover this phase.</p><p><b>(b)</b> Add the incident and reflected fields in the same transverse direction. With <span class=\"fl-inline\">\\rho=|r|</span> their normalized sum is <span class=\"fl-inline\">e^{ikz}+\\rho e^{i\\phi}e^{-ikz}</span>. Its squared magnitude is</p><span class=\"fl-display\">\\frac{|E(z)|^2}{|E_i|^2}=1+\\rho^2+2\\rho\\cos(2kz-\\phi).</span><p>This is a local field pattern. It is distinct from the net traveling power through the surface.</p><p><b>(c)</b> The second sample has the same reflected power. Its maxima occur at <span class=\"fl-inline\">2kz=2\\pi m</span>, while the first has <span class=\"fl-inline\">2kz=\\phi+2\\pi m</span>. The first pattern shifts toward <span class=\"fl-inline\">+z</span> by <span class=\"fl-inline\">\\phi/(2k)=\\lambda/12</span> modulo a half wavelength, where <span class=\"fl-inline\">\\lambda</span> is the incident-medium wavelength.</p><p><b>(d)</b> Interfere each reflected wave with the same coherent reference beam. Keep the reflecting planes at the same optical path and scan the reference phase. A displacement of one sixth of a fringe period corresponds to a phase magnitude <span class=\"fl-inline\">\\pi/3</span>. Calibrate the scan direction and any path offset to assign the sign.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> For a propagating transmitted wave, <span class=\"fl-inline\">|\\sin\\theta_t|\\le1</span>. The largest allowed tangential wave number occurs at <span class=\"fl-inline\">\\theta_t=90^\\circ</span>, where the wave travels parallel to the interface and its normal wave number vanishes.</p><p><b>(b)</b> The common tangential wave number is <span class=\"fl-inline\">n_1(\\omega/c)\\sin\\theta_i=n_2(\\omega/c)\\sin\\theta_t</span>. At grazing transmission this gives</p><span class=\"fl-display\">\\sin\\theta_c=\\frac{n_2}{n_1},\\qquad \\theta_c=\\sin^{-1}\\frac{n_2}{n_1}.</span><p><b>(c)</b> With incidence from the lower index, the transmitted sine would be a factor smaller than the incident sine. It can never reach one. A propagating solution is always available in the higher-index medium.</p><p><b>(d)</b> The threshold is <span class=\"fl-inline\">\\sin^{-1}(1/1.50)\\simeq41.81^\\circ</span>. At <span class=\"fl-inline\">40^\\circ</span> there is a propagating transmitted wave. At <span class=\"fl-inline\">45^\\circ</span> the transmitted field is evanescent and, for this single lossless boundary, all incident normal power is reflected.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">k_0=2\\pi/\\lambda_0</span>. Phase matching gives <span class=\"fl-inline\">k_\\parallel=n_1 k_0\\sin\\theta_i</span>. In air <span class=\"fl-inline\">k_{2z}^2=n_2^2k_0^2-k_\\parallel^2</span>. The dimensionless difference is <span class=\"fl-inline\">1-1.50^2/2=-0.125</span>, so no real normal propagation constant exists.</p><p><b>(b)</b> Choose <span class=\"fl-inline\">k_{2z}=i\\kappa_e</span> with positive imaginary part. The amplitude then decays as <span class=\"fl-inline\">e^{-\\kappa_e z}</span>.</p><span class=\"fl-display\">\\kappa_e=k_0\\sqrt{n_1^2\\sin^2\\theta_i-n_2^2}</span><p>The <span class=\"fl-inline\">1/e</span> distance is <span class=\"fl-inline\">\\lambda_0/(2\\pi\\sqrt{0.125})\\simeq270\\,\\mathrm{nm}</span>. The squared field has half this decay length.</p><p><b>(c)</b> For s polarization the tangential magnetic component is proportional to <span class=\"fl-inline\">-k_{2z}E_s</span>, in quadrature with the electric field. Their contribution to the real normal flux averages to zero. The corresponding p pair is also in quadrature. A real <span class=\"fl-inline\">k_\\parallel</span> still permits energy flow along the interface.</p><p><b>(d)</b> As <span class=\"fl-inline\">\\theta_i</span> decreases toward <span class=\"fl-inline\">\\theta_c</span>, the square root tends to zero. The amplitude penetration length <span class=\"fl-inline\">1/\\kappa_e</span> diverges in the ideal infinite plane-wave model. Exactly at the boundary the limiting wave has zero normal wave number.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> After substitution the numerator of each reflection coefficient is the conjugate of its denominator. For real <span class=\"fl-inline\">a,b</span>, <span class=\"fl-inline\">(a-ib)/(a+ib)</span> has magnitude one and phase <span class=\"fl-inline\">-2\\tan^{-1}(b/a)</span> when <span class=\"fl-inline\">a&gt;0</span>. Unit magnitude leaves that phase undetermined.</p><p><b>(b)</b> For s use <span class=\"fl-inline\">a=n_1\\cos45^\\circ</span>, <span class=\"fl-inline\">b=\\sqrt{0.125}</span>. For p use <span class=\"fl-inline\">a=n_2\\cos45^\\circ</span>, <span class=\"fl-inline\">b=(n_1/n_2)\\sqrt{0.125}</span>. The ratios are</p><span class=\"fl-display\">r_s=0.80-0.60i,\\quad r_p=0.28-0.96i .</span><p>The phases are approximately <span class=\"fl-inline\">-36.87^\\circ</span> and <span class=\"fl-inline\">-73.74^\\circ</span>. Their difference is <span class=\"fl-inline\">-36.87^\\circ</span>.</p><p><b>(c)</b> The amplitudes remain equal, but a relative phase different from zero or <span class=\"fl-inline\">\\pi</span> means the electric field no longer oscillates along one fixed line. The phase difference is also different from a quarter cycle, so the result is an ellipse with unequal axes.</p><p><b>(d)</b> Multiply each component by its own coefficient again. The ratio gains a factor <span class=\"fl-inline\">(r_p/r_s)^2</span>, giving a total retardance of approximately <span class=\"fl-inline\">-73.74^\\circ</span> modulo <span class=\"fl-inline\">360^\\circ</span>. In general the phases add across repeated reflections if the component axes are tracked consistently.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> There is one reflected amplitude in the first prism and one outward propagating transmitted amplitude in the second. In the finite gap keep both exponential solutions, <span class=\"fl-inline\">A e^{-\\kappa_e z}</span> and <span class=\"fl-inline\">B e^{+\\kappa_e z}</span>. These four unknowns share the same tangential phase.</p><p><b>(b)</b> Match tangential electric and magnetic fields at <span class=\"fl-inline\">z=0</span> and <span class=\"fl-inline\">z=d</span> to get four equations. For a wide gap the leading field reaching the second surface contains <span class=\"fl-inline\">e^{-\\kappa_e d}</span>. In weak coupling the leading transmitted power therefore behaves as</p><span class=\"fl-display\">T\\simeq C e^{-2\\kappa_e d},</span><p>where the prefactor depends on index, incidence angle and polarization. Multiple reflections affect the full small-gap result.</p><p><b>(c)</b> The second prism supports a propagating mode at the common tangential wave number. Its boundary produces a second gap component. The cross terms of the two exponentials in the Poynting flux can now give nonzero mean normal power. The reflected fraction falls below one.</p><p><b>(d)</b> At zero gap the two identical lossless media meet directly, so the ideal result is <span class=\"fl-inline\">T\\to1</span> and <span class=\"fl-inline\">R\\to0</span>. The large-gap asymptotic formula alone cannot enforce this limit. Both matching conditions at each interface must be retained.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> The elementary calculation assumes a flat, sharp interface, homogeneous isotropic media with specified optical constants, a known incidence direction and polarization, and no return from another surface. For the simplest real-index formulas the media must also be transparent and nonmagnetic.</p><p><b>(b)</b> Check for roughness, oxidation, contamination, film thickness and the back face. Test whether anisotropy or absorption matters at the chosen wavelength. Independently verify incidence angle, beam divergence, s and p content, incident power calibration and the detector's angular acceptance.</p><p><b>(c)</b> Roughness can redirect light outside the specular collection cone. A uniform film changes the amplitude sum through interference of its front and back reflections. Either mechanism can decrease the measured specular beam while the underlying bulk index remains fixed.</p><p><b>(d)</b> First compare the specular detector with an integrating sphere or angle-resolved scattering scan. A broad diffuse return favors roughness. Then scan wavelength and angle with controlled polarization. Reproducible moving interference minima consistent with one optical thickness support a coherent film. Both effects can coexist.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent surface-normal directions, phasor signs, and <i>p</i>-polarization unit-vector conventions receive full credit when declared consistently. An admittance derivation is equivalent to a direct <b><i>E</i></b> <i>,</i> <b><i>H</i></b> boundary calculation. For lossy media, a complex-angle or complex-normal-wave-number description is acceptable when it selects the passive branch. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include conserving the normal rather than tangential wave-vector component, squaring an amplitude without the transmitted flux factor, mixing <i>s</i> and <i>p</i> formulas, treating a negative amplitude as negative intensity, using real-angle Snell geometry in a strongly absorbing medium, or saying total internal reflection leaves zero field in the second medium. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
