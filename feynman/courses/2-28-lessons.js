Feynman.add('2-28', 'lessons', [
 {
  "id": "1",
  "title": "The field energy of a point charge",
  "page": 3,
  "groups": [
   {
    "body": "<p>A charged sphere makes the ultraviolet difficulty visible: how much energy is stored in its electrostatic field, and what happens as the assumed radius shrinks to zero?</p>"
   },
   {
    "body": "<p>Take total charge <i>q</i> uniformly spread on a thin spherical shell of radius <i>a</i>. Outside, <i>E=q/(4πε<sub>0</sub>r<sup>2</sup>)</i>; inside, the ideal shell field vanishes. The calculation is classical, static, and excludes whatever nonelectromagnetic agency holds the charge together.</p><span class=\"fl-display\">U_\\mathrm{em}=\\int_a^\\infty\\frac{\\epsilon_0 E^2}2\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0 a}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a thin charged shell the field vanishes inside. In the exterior take <span class=\"fl-inline\">E_r=q/(4\\pi\\epsilon_0r^2)</span>. A spherical layer of thickness <span class=\"fl-inline\">dr</span> then contributes</p><span class=\"fl-display\">dU=\\frac{\\epsilon_0 E_r^2}{2}\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0}\\frac{dr}{r^2}.</span><p>Keep both limits finite until after integration.</p><span class=\"fl-display\">U(a,R)=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1a-\\frac1R\\right)</span><p>Taking <span class=\"fl-inline\">R</span> to infinity gives a finite exterior energy for any <span class=\"fl-inline\">a&gt;0</span>. Taking <span class=\"fl-inline\">a</span> to zero at fixed <span class=\"fl-inline\">q</span> instead makes that energy diverge. Even without knowing the interior structure, the region from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">2a</span> already contributes half the exterior energy. A self-similar smooth spherical charge profile changes the coefficient of the total energy while retaining the inverse-size scaling.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The infinity is not an isolated mathematical nuisance. If a point charge carries infinite field energy, changing its motion can require an infinite energy or momentum change. A finite cutoff makes a model calculable but introduces a size whose dynamics and stabilizing stresses must be specified.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The dimensions are energy because <i>q<sup>2</sup>/(4πε<sub>0</sub>a)</i> is charge times potential. Doubling <i>a</i> halves the exterior field energy. Integrating the equivalent assembly work gives the same result for a shell.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Classical continuum electrodynamics is being extrapolated to arbitrarily short distance. The result does not prove that an electron is a literal shell, and a quantum theory does not automatically remove every self-energy issue.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Calling the divergence harmless because only energy differences are measured fails when acceleration changes field momentum and makes the divergent coefficient observable as inertia.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The calculation is a prototype for cutoff dependence, model comparison, and the need to keep short-distance assumptions visible in any effective theory.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-05-16.webp\" alt=\"Point Charge Energy · inner middle outer · point-charge field energy diverges as the inner radius shrinks\"></button><figcaption>Spherical field-energy shells reveal the inverse-radius divergence at the short-distance cutoff.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Compare two spheres of radius <span class=\"fl-inline\">a</span> and total charge <span class=\"fl-inline\">q</span>. One is a thin shell and the other has uniform volume charge. A detector outside reads the same field for both. Does the field energy also agree?</p><p>They share the exterior energy <span class=\"fl-inline\">U_{\\rm out}=q^2/(8\\pi\\epsilon_0a)</span>. Inside the shell the field vanishes. Inside the uniform sphere, the enclosed fraction at radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">(r/a)^3</span>, so Gauss’s law gives <span class=\"fl-inline\">E_r=qr/(4\\pi\\epsilon_0a^3)</span>. Integrate over interior shells.</p><span class=\"fl-display\">U_{\\rm in}=\\frac{q^2}{8\\pi\\epsilon_0 a^6}\\int_0^a r^4\\,dr=\\frac{q^2}{40\\pi\\epsilon_0a}.</span><p>The solid sphere stores an extra fifth of the shell’s energy. Comparing the exterior fields alone leaves that difference invisible. Both models still have energy proportional to <span class=\"fl-inline\">1/a</span>, because shrinking a fixed total charge increases the field near its surface.</p>",
    "heading": "Worked example - The same exterior field with different stored energy",
    "kind": "example"
   },
   {
    "body": "<p>If you want 90 percent of the shell’s exterior energy to lie between <span class=\"fl-inline\">a</span> and a measuring sphere of radius <span class=\"fl-inline\">R</span>, how large should <span class=\"fl-inline\">R</span> be?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Energy beyond <span class=\"fl-inline\">R</span> is <span class=\"fl-inline\">q^2/(8\\pi\\epsilon_0R)</span>. Relative to the entire exterior energy, this leaves a fraction <span class=\"fl-inline\">a/R</span> outside the measuring sphere. Set <span class=\"fl-inline\">a/R=0.10</span> to find <span class=\"fl-inline\">R=10a</span>. The infinitely extended tail contains finite energy.</p>"
   },
   {
    "heading": "Self-check · Compress a charged shell",
    "kind": "check",
    "body": "<p>A thin shell is slowly contracted from radius <span class=\"fl-inline\">2a</span> to <span class=\"fl-inline\">a</span> with its charge <span class=\"fl-inline\">q</span> fixed. At all points with <span class=\"fl-inline\">r&gt;2a</span> the field is unchanged. Where does the extra field energy appear, and how much work must an external agent do against electric forces?</p>",
    "answer": "<p>Originally the region <span class=\"fl-inline\">a&lt;r&lt;2a</span> was inside the shell. It now contains the inverse-square field. Its energy is</p><span class=\"fl-display\">\\Delta U=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1a-\\frac1{2a}\\right)=\\frac{q^2}{16\\pi\\epsilon_0a}.</span><p>This equals the positive work against repulsion in the quasistatic limit. Any work associated with the shell’s material properties would have to be evaluated separately.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The field momentum of a moving charge",
  "page": 5,
  "groups": [
   {
    "body": "<p>A slowly moving charge carries magnetic field and therefore field momentum. How does integrating the momentum density turn the electromagnetic field into an inertial contribution?</p>"
   },
   {
    "body": "<p>For <i>v&lt;&lt; c</i>, retain the nearly Coulomb electric field and use <b><i>B</i></b> <i>=</i> <b><i>v</i></b> <i>×</i> <b><i>E</i></b> <i>/c<sup>2</sup></i>. The momentum density is <b><i>g</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b>. Spherical symmetry cancels transverse components, but the component parallel to <b><i>v</i></b> adds.</p><span class=\"fl-display\">\\mathbf P_\\mathrm{em}=\\frac43\\frac{U_\\mathrm{em}}{c^2}\\mathbf v=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}\\mathbf v</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>To first order in <span class=\"fl-inline\">v/c</span>, use the radial Coulomb field and <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span>. Resolve the momentum density by the triple-product identity.</p><span class=\"fl-display\">\\mathbf g=\\frac{\\epsilon_0}{c^2}\\left[E^2\\mathbf v-(\\mathbf E\\cdot\\mathbf v)\\mathbf E\\right]</span><p>Take <span class=\"fl-inline\">z</span> along <span class=\"fl-inline\">\\mathbf v</span>. The transverse components cancel between opposite azimuths. The remaining component is <span class=\"fl-inline\">\\epsilon_0 v E^2\\sin^2\\theta/c^2</span>. The angular part of the integral is</p><span class=\"fl-display\">\\int\\sin^2\\theta\\,d\\Omega=2\\pi\\int_0^\\pi\\sin^3\\theta\\,d\\theta=\\frac{8\\pi}{3}.</span><p>The electric energy uses the same radial integral with angular coefficient <span class=\"fl-inline\">4\\pi</span> and energy density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>. Dividing gives <span class=\"fl-inline\">P_z/U_{\\rm em}=4v/(3c^2)</span> to the order retained. The field in this calculation excludes the material that holds the charge together.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The coefficient of <b><i>v</i></b> behaves like a mass, but it is <i>4/3</i> times <i>U<sub>em</sub>/c<sup>2</sup></i>. That mismatch is a warning that the electromagnetic field alone is not a closed, mechanically stable system.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Momentum density is unchanged when the sign of <i>q</i> reverses because both fields reverse. It vanishes with <i>v</i>, points with <b><i>v</i></b>, and has units of momentum. The transverse integral vanishes by azimuthal symmetry.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The approximation neglects relativistic distortion of the moving field and says nothing about the stresses needed to maintain the shell. At high speed, a consistent calculation must transform the full energy-momentum system.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Multiplying energy by <i>v/c<sup>2</sup></i> before checking whether the chosen subsystem is closed hides the famous <i>4/3</i> discrepancy rather than resolving it.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Field momentum is measurable through recoil, forces, and conservation accounting. The method also illustrates why a distributed field can carry mechanical quantities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-06-18.webp\" alt=\"Moving Charge Momentum · v · the crossed electric and magnetic fields carry forward momentum\"></button><figcaption>Electric and magnetic fields of a slowly moving charge produce a forward momentum-density pattern.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Let a slowly moving spherical charge travel along <span class=\"fl-inline\">z</span>. At the same radius from its center, compare the forward momentum density at the pole with that at the equator. Then average over directions.</p><p>Insert <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span> into <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span>. The triple product removes the part of <span class=\"fl-inline\">\\mathbf v</span> parallel to the local radial field.</p><span class=\"fl-display\">g_z=\\frac{\\epsilon_0 v}{c^2}(E^2-E_z^2)=\\frac{\\epsilon_0 v E^2}{c^2}\\sin^2\\theta.</span><p>A pole contributes nothing in this approximation. The equator gives the largest contribution. To average over a sphere use <span class=\"fl-inline\">u=\\cos\\theta</span>, since an equal interval of <span class=\"fl-inline\">u</span> represents equal area.</p><span class=\"fl-display\">\\langle\\sin^2\\theta\\rangle=\\tfrac12\\int_{-1}^1(1-u^2)\\,du=\\frac23.</span><p>The energy density is <span class=\"fl-inline\">\\epsilon_0E^2/2</span>. Dividing the angle-averaged momentum density by that energy density therefore gives <span class=\"fl-inline\">4v/(3c^2)</span>, which is independent of radius and survives the radial integral.</p>",
    "heading": "Worked example - Which parts of a spherical shell carry forward momentum?",
    "kind": "example"
   },
   {
    "body": "<p>Someone averages <span class=\"fl-inline\">\\sin^2\\theta</span> uniformly from 0 to <span class=\"fl-inline\">\\pi</span> and gets <span class=\"fl-inline\">1/2</span>. Which physical regions have been overrepresented?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Equal widths in polar angle cover much smaller surface areas near the poles. Giving them the same weight as equatorial bands overcounts directions with almost zero forward momentum. The area element <span class=\"fl-inline\">2\\pi r^2\\sin\\theta\\,d\\theta</span> corrects this bias.</p>"
   },
   {
    "heading": "Self-check · The equatorial half of the solid angle",
    "kind": "check",
    "body": "<p>What fraction of the forward field momentum is in the angular belt <span class=\"fl-inline\">60^\\circ\\le\\theta\\le120^\\circ</span>? How does this compare with the fraction of electrostatic energy in that belt?</p>",
    "answer": "<p>In <span class=\"fl-inline\">u=\\cos\\theta</span> the belt runs from <span class=\"fl-inline\">-1/2</span> to <span class=\"fl-inline\">1/2</span>. It contains half the solid angle and therefore half the leading electric energy. The forward momentum has an extra angular weight.</p><span class=\"fl-display\">\\frac{\\int_{-1/2}^{1/2}(1-u^2)\\,du}{\\int_{-1}^{1}(1-u^2)\\,du}=\\frac{11/12}{4/3}=\\frac{11}{16}</span><p>About <span class=\"fl-inline\">68.8\\%</span> of the forward momentum is in that half of the directions. The polar regions carry relatively little forward momentum.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electromagnetic mass",
  "page": 6,
  "groups": [
   {
    "body": "<p>Can the observed inertia of a charged particle be explained entirely as electromagnetic field momentum, and why does the attractive idea fail in its simplest classical form?</p>"
   },
   {
    "body": "<p>Define a low-speed electromagnetic mass by <b><i>P</i></b><i><sub>em</sub>=m<sub>em</sub></i> <b><i>v</i></b>. Compare it with a possible mechanical mass and with the relativistic energy relation. Introduce the nominal classical electron radius <i>r<sub>e</sub>=q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>m<sub>e</sub>c<sup>2</sup>)</i> as a scale, not a measured hard radius.</p><span class=\"fl-display\">m_\\mathrm{em}=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}=\\frac43\\frac{U_\\mathrm{em}}{c^2},\\quad r_e=\\frac{q_e^2}{4\\pi\\epsilon_0m_ec^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a slowly moving charged shell the field momentum gives <span class=\"fl-inline\">P_{\\rm em}/v=4U_{\\rm em}/(3c^2)</span>. A closed system with rest energy <span class=\"fl-inline\">U_0</span> would instead have <span class=\"fl-inline\">P/v\\simeq U_0/c^2</span>. Why can the field part deviate from that rule?</p><p>Use <span class=\"fl-inline\">T^{zz}</span> for the flux of <span class=\"fl-inline\">z</span> momentum along <span class=\"fl-inline\">z</span>. In the static radial electric field <span class=\"fl-inline\">T^{zz}=u_E-\\epsilon_0 E_z^2</span> with <span class=\"fl-inline\">u_E=\\epsilon_0E^2/2</span>. Spherical symmetry gives the directional average <span class=\"fl-inline\">\\langle E_z^2\\rangle=E^2/3</span>, so</p><span class=\"fl-display\">\\int T^{zz}_{\\rm em}\\,dV=\\tfrac13 U_{\\rm em}.</span><p>To first order in a boost taking the object to velocity <span class=\"fl-inline\">+v\\hat{\\mathbf z}</span>, energy density and longitudinal momentum flux both contribute to the moving momentum density. For a subsystem with zero rest-frame momentum density,</p><span class=\"fl-display\">P_z\\simeq\\frac{v}{c^2}\\int(T^{00}+T^{zz})\\,dV.</span><p>The field’s two terms add to <span class=\"fl-inline\">4U_{\\rm em}/3</span>. In a localized static system in mechanical equilibrium the integrated total stresses cancel. Including the balancing material contribution then gives the closed-system result for the <b>total</b> rest energy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Electromagnetic energy does contribute to inertia, but a stable extended particle must include the energy and momentum of whatever balances electrostatic repulsion. Poincaré stresses repair total covariance while ending the claim that all mass has been explained by Maxwell fields alone.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The nominal radius is a useful scale of about <i>2.82 fm</i>, yet scattering does not reveal an electron surface at that radius. Any proposed decomposition must reproduce one total relativistic energy-momentum relation.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Separating observed mass into electromagnetic and mechanical pieces is model dependent. Modern renormalized quantum field theory uses different concepts and does not turn the classical shell into a literal electron model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The phrase classical electron radius does not mean that experiment found a spherical electron of radius <i>r<sub>e</sub></i>; it names a combination of constants with dimensions of length.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The episode teaches how conservation laws constrain composite models and how an appealing interpretation can fail because an omitted subsystem carries stress and momentum.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-08-16.webp\" alt=\"Electromagnetic Mass · electric magnetic inertia · energy and momentum contribute to system inertia\"></button><figcaption>Field energy, field momentum, mechanical support, and observed mass must be compared as one system.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use the shell model to fit a particle of measured mass <span class=\"fl-inline\">m</span> in two ways. Define <span class=\"fl-inline\">r_* = q^2/(4\\pi\\epsilon_0mc^2)</span>. What radius would a fit to energy give? What radius would a fit to momentum give?</p><p>Setting the electric energy equal to <span class=\"fl-inline\">mc^2</span> gives</p><span class=\"fl-display\">\\frac{q^2}{8\\pi\\epsilon_0a_E}=mc^2,\\qquad a_E=\\frac{r_*}{2}.</span><p>Matching the coefficient of low-speed field momentum to <span class=\"fl-inline\">m</span> instead gives</p><span class=\"fl-display\">\\frac{q^2}{6\\pi\\epsilon_0a_Pc^2}=m,\\qquad a_P=\\frac{2r_*}{3}.</span><p>The two fitted radii differ by a factor <span class=\"fl-inline\">4/3</span>. There is only one shell in the model. Something that holds its repelling parts together must also enter the energy and momentum balance before we treat the object as a closed system.</p>",
    "heading": "Worked example - Two proposed radii for the same mass",
    "kind": "example"
   },
   {
    "body": "<p>A different spherically symmetric profile reduces the electrostatic energy by a fixed factor at each radius. Does this alone repair the discrepancy in the slow-motion field calculation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Changing the radial profile changes the common radial integral in both quantities. The factor <span class=\"fl-inline\">4/3</span> came from the angular average of the transverse field and the factor <span class=\"fl-inline\">1/2</span> in the energy density. Neither changes for a new spherical radial profile in the same approximation.</p>"
   },
   {
    "heading": "Self-check · Include the stress of the support",
    "kind": "check",
    "body": "<p>In the shell rest frame the field stores <span class=\"fl-inline\">9\\,\\mathrm J</span> and a supporting structure has rest energy <span class=\"fl-inline\">6\\,\\mathrm J</span>. The integrated field momentum flux along <span class=\"fl-inline\">z</span> is <span class=\"fl-inline\">+3\\,\\mathrm J</span>, canceled by the support’s <span class=\"fl-inline\">-3\\,\\mathrm J</span>. Compare the coefficients of <span class=\"fl-inline\">v/c^2</span> in the momenta of the two parts after a slow boost.</p>",
    "answer": "<p>The field contributes <span class=\"fl-inline\">9+3=12\\,\\mathrm J</span> to the coefficient. The support contributes <span class=\"fl-inline\">6-3=3\\,\\mathrm J</span>. Adding gives</p><span class=\"fl-display\">P_z\\simeq(15\\,\\mathrm J)\\frac{v}{c^2}.</span><p>This equals the result for the total rest energy <span class=\"fl-inline\">9+6=15\\,\\mathrm J</span>. Using only the support’s rest energy in its momentum would have counted the field stress without its counterterm.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The force of an electron on itself",
  "page": 8,
  "groups": [
   {
    "body": "<p>Why can an accelerating extended charge exert a net retarded force on itself even though mutual forces cancel for rest or uniform motion?</p>"
   },
   {
    "body": "<p>Represent the charge as a small distribution of size <i>a</i>. Electromagnetic influence between different elements propagates at <i>c</i>, so an element responds to the earlier state of the others. Expand the resulting one-dimensional self-force in time derivatives when motion changes slowly over the light-crossing time <i>a/c</i>.</p><span class=\"fl-display\">F_\\mathrm{self}=-m_\\mathrm{em}\\frac{d^2x}{dt^2}+\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\frac{d^3x}{dt^3}+O\\left(\\frac{q^2 a}{4\\pi\\epsilon_0c^4}\\frac{d^4x}{dt^4}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">a_s</span> denote the size of the charge distribution, reserving <span class=\"fl-inline\">a(t)=\\ddot x</span> for its acceleration. A retarded contribution samples motion a time <span class=\"fl-inline\">\\Delta t</span> earlier, with <span class=\"fl-inline\">\\Delta t</span> of order <span class=\"fl-inline\">a_s/c</span>. For smooth motion one can expand</p><span class=\"fl-display\">a(t-\\Delta t)=a(t)-\\Delta t\\,\\dot a(t)+O(\\Delta t^2).</span><p>The spherical model’s near-field momentum contributes an inertial reaction <span class=\"fl-inline\">-m_{\\rm em}a</span> with <span class=\"fl-inline\">m_{\\rm em}\\propto1/a_s</span>. One extra retardation factor can therefore leave a finite coefficient multiplying <span class=\"fl-inline\">\\dot a</span>. The numerical coefficient requires the field calculation. For the shell, <span class=\"fl-inline\">m_{\\rm em}a_s/c=q^2/(6\\pi\\epsilon_0c^3)\\equiv K</span>.</p><p>Insert the displayed self-force, acting on the charge, in <span class=\"fl-inline\">m_{\\rm bare}a=F_{\\rm ext}+F_{\\rm self}</span>. Keeping terms through <span class=\"fl-inline\">\\dot a</span> gives</p><span class=\"fl-display\">(m_{\\rm bare}+m_{\\rm em})a=F_{\\rm ext}+K\\dot a.</span><p>The inertial term is combined with the measured mass. The derivative term can remain finite as the size parameter shrinks. This is a low-speed expansion for motion varying slowly over a light-crossing time.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The finite radiation-reaction term is required because an accelerated charge radiates. Its instantaneous power can differ from the far-zone Larmor power by a total time derivative associated with reversible near-field energy. For periodic motion that derivative averages to zero.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Uniform velocity gives no self-force. Constant acceleration makes the derivative-of-acceleration term vanish locally even though boundary histories matter, warning against a purely instantaneous energy story. For periodic motion, integration by parts recovers positive average radiated power.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The derivative expansion assumes smooth motion and a finite source model. Taken as an exact point-particle equation, the Abraham-Lorentz form admits runaway and preacceleration pathologies and requires careful boundary conditions or reduction of order.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Radiation reaction is not generally a friction force proportional to velocity. It depends on higher derivatives and exchanges energy with both radiation and the near field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The self-force connects local dynamics, far-field radiation, and conservation. It is a classic test of whether a proposed modification preserves all three.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-10-14.webp\" alt=\"Self Force Shell · retarded internal forces fail to cancel during acceleration\"></button><figcaption>Retarded forces between elements of an accelerating charged shell no longer cancel pairwise.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>After the inertial term is included in the measured mass, write the finite one-dimensional self-force as <span class=\"fl-inline\">F_r=K\\dot a</span>, with <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0c^3)</span>. Consider a smooth, nonrelativistic pulse <span class=\"fl-inline\">a(t)=a_0\\sin^2(\\pi t/T)</span> for <span class=\"fl-inline\">0&lt;t&lt;T</span>, zero outside. Here <span class=\"fl-inline\">a(t)</span> denotes acceleration.</p><p>The force changes sign at the pulse center. To find its net work, integrate by parts using <span class=\"fl-inline\">\\dot v=a</span>.</p><span class=\"fl-display\">W_r=K[av]_0^T-K\\int_0^T a^2\\,dt.</span><p>The endpoint term vanishes because the acceleration starts and ends at zero. The mean of <span class=\"fl-inline\">\\sin^4</span> over this half-cycle is <span class=\"fl-inline\">3/8</span>, so</p><span class=\"fl-display\">W_r=-\\frac38 K a_0^2T.</span><p>The work is negative and its magnitude equals the energy carried away by radiation. The pulse duration must be long compared with the light-crossing time of the model charge for the derivative expansion to be useful.</p>",
    "heading": "Worked example - A brief acceleration pulse and the work of the self-force",
    "kind": "example"
   },
   {
    "body": "<p>What is the impulse of this same finite self-force over the pulse? Is it consistent with the work just calculated?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The impulse is <span class=\"fl-inline\">K\\int_0^T\\dot a\\,dt=K[a(T)-a(0)]=0</span>. Work weights each force contribution by the instantaneous velocity. During the negative-force part of this pulse the particle’s velocity is greater, so cancellation in impulse still permits a nonzero negative work.</p>"
   },
   {
    "heading": "Self-check · Does an accelerating charge always feel a finite recoil term?",
    "kind": "check",
    "body": "<p>During part of a smooth pulse let the nonrelativistic acceleration be constant and nonzero at <span class=\"fl-inline\">a_0</span> for a time <span class=\"fl-inline\">T</span>. After including the inertial contribution in the mass, compare the work of <span class=\"fl-inline\">K\\dot a</span> over that interval with the radiated energy.</p>",
    "answer": "<p>In the constant portion <span class=\"fl-inline\">\\dot a=0</span>, so the finite term does no work. Yet the integrated radiated energy is <span class=\"fl-inline\">Ka_0^2T</span>. The identity for the power also contains an endpoint term.</p><span class=\"fl-display\">K[av]_{\\rm start}^{\\rm end}=Ka_0(v_{\\rm end}-v_{\\rm start})=Ka_0^2T</span><p>The endpoint term balances the radiated energy over that portion. Over a full pulse with zero acceleration at both ends the endpoint term vanishes, and the changes in acceleration must be included when computing the work.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Attempts to modify the Maxwell theory",
  "page": 10,
  "groups": [
   {
    "body": "<p>Can one eliminate divergent self-action without also losing radiation reaction, locality, superposition, or agreement with experiment?</p>"
   },
   {
    "body": "<p>Compare several strategies: forbid a particle from acting on itself, make the field equations nonlinear, combine retarded and advanced solutions, or absorb the divergent inertial coefficient into a measured mass. Each changes a different assumption and therefore carries a different cost.</p><span class=\"fl-display\">P_\\mathrm{Larmor}=\\frac{q^2a^2}{6\\pi\\epsilon_0 c^3},\\quad\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\dot a\\,v=\\frac d{dt}\\left(\\frac{q^2av}{6\\pi\\epsilon_0 c^3}\\right)-P_\\mathrm{Larmor}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Put <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0 c^3)</span> and use acceleration <span class=\"fl-inline\">a=\\dot v</span>. The product rule gives <span class=\"fl-inline\">d(av)/dt=\\dot a\\,v+a^2</span>. Integrating the mechanical power of the finite self-force <span class=\"fl-inline\">K\\dot a</span> over a chosen interval therefore gives</p><span class=\"fl-display\">W_{\\rm self}=K[a v]_{t_1}^{t_2}-\\int_{t_1}^{t_2}K a^2\\,dt.</span><p>The integral is the nonrelativistic energy radiated away. The endpoint term accounts for reversible exchange with the near field. Its sign can be checked by assigning the near-field contribution <span class=\"fl-inline\">U_{\\rm near}=-Kav</span> up to a constant. Then <span class=\"fl-inline\">W_{\\rm self}=-\\Delta U_{\\rm near}-U_{\\rm rad}</span>.</p><p>A model that drops the self-force but keeps the same radiation needs another mechanism for this energy balance. A nonlinear field law must also recover the observed weak-field response. Proposals involving advanced fields require a specification of boundary conditions and of which events can influence an observation.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A repair that solves one infinity can damage a successful part of the theory. The history is an example of constrained model building: conservation, relativity, causality, empirical precision, and mathematical consistency must be satisfied together.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For periodic motion the total derivative averages to zero and external work equals average radiation. In the limit of weak fields, any nonlinear replacement should recover ordinary Maxwell theory to high accuracy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>This chapter presents classical historical attempts. Modern quantum electrodynamics organizes self-energy through renormalization and measured parameters, yet conceptual and mathematical subtleties remain.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Declaring that a charge simply ignores its own field is not a harmless bookkeeping choice because the total field would no longer determine the force and radiative energy balance would be lost.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The audit framework applies broadly: list the success to preserve, the failure to repair, the new degrees of freedom, and a decisive experimental consequence.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-11-20.webp\" alt=\"Maxwell Modification Attempt · candidate density · local allocation · added divergence · local allocation · same total balance · local allocation · local bookkeeping can shift while observable totals stay fixed\"></button><figcaption>Historical repair strategies trade self-action, linearity, causality, and renormalized parameters.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Could ordinary drag <span class=\"fl-inline\">F_d=-bv</span> replace the finite self-force <span class=\"fl-inline\">K\\dot a</span>? Test it on two small nonrelativistic oscillations with the same velocity amplitude <span class=\"fl-inline\">v_0</span> and angular frequencies <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">2\\omega</span>.</p><p>For <span class=\"fl-inline\">v=v_0\\cos\\omega t</span>, differentiating twice gives <span class=\"fl-inline\">\\dot a=-\\omega^2v</span>. At the first frequency, the proposed drag fits the finite self-force exactly if <span class=\"fl-inline\">b=K\\omega^2</span>. Its mean power loss would be</p><span class=\"fl-display\">\\langle P_d\\rangle=\\tfrac12 b v_0^2.</span><p>At twice the frequency, Larmor power scales with the square of acceleration, giving <span class=\"fl-inline\">4K\\omega^2v_0^2/2</span>. The fitted drag still predicts the original rate. A single-frequency fit conceals the frequency dependence that a replacement law must reproduce.</p>",
    "heading": "Worked example - Testing a friction substitute at two frequencies",
    "kind": "example"
   },
   {
    "body": "<p>What would this same fitted drag predict during a long interval of uniform motion, and why is that a problem for an isolated charge in vacuum?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At fixed nonzero velocity a positive constant <span class=\"fl-inline\">b</span> would keep extracting power <span class=\"fl-inline\">bv^2</span>. Uniform motion has <span class=\"fl-inline\">a=\\dot a=0</span>, so both the classical radiation power and the derivative self-force vanish. A velocity-only drag would also require specifying a preferred rest frame.</p>"
   },
   {
    "heading": "Self-check · Keep the displacement amplitude fixed",
    "kind": "check",
    "body": "<p>The friction test in the worked example keeps the velocity amplitude fixed. Suppose instead that <span class=\"fl-inline\">x=x_0\\cos\\omega t</span> has fixed <span class=\"fl-inline\">x_0</span> when the frequency doubles. By what factors do mean Larmor power and the mean power lost to a fixed viscous drag increase?</p>",
    "answer": "<p>The speed amplitude is <span class=\"fl-inline\">\\omega x_0</span> and the acceleration amplitude is <span class=\"fl-inline\">\\omega^2x_0</span>. Averaging their squares gives</p><span class=\"fl-display\">\\langle P_{\\rm rad}\\rangle=\\tfrac12 K\\omega^4x_0^2,\\qquad \\langle P_{\\rm drag}\\rangle=\\tfrac12 b\\omega^2x_0^2.</span><p>The increases are factors of <span class=\"fl-inline\">16</span> and <span class=\"fl-inline\">4</span>, respectively. The choice of fixed quantity changes the scaling of both predictions while leaving a factor-of-four discrepancy after the first-frequency fit.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The nuclear force field",
  "page": 12,
  "groups": [
   {
    "body": "<p>What does the analogy between electromagnetism and a massive mediator teach about the short range of nuclear forces, and where does the analogy cease to be a complete theory?</p>"
   },
   {
    "body": "<p>A massless field has a static Green function proportional to <i>1/r</i>. Add a mass scale <i>μ</i> to a scalar field equation; the static solution becomes a Yukawa form. Identifying <i>μ=m<sub>π</sub> c/</i>ℏ gives a characteristic range set by the mediator Compton wavelength.</p><span class=\"fl-display\">(\\nabla ^2-\\mu ^2)\\phi =-g\\delta ^{(3)}(\\mathbf r),\\quad\\phi (r)=\\frac g{4\\pi r}e^{-\\mu  r},\\quad\\ell=\\mu ^{-1}=\\frac\\hbar {m_\\pi c}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">r&gt;0</span> the source term vanishes. The radial Laplacian obeys <span class=\"fl-inline\">\\nabla^2\\phi=(r\\phi)''/r</span>. With <span class=\"fl-inline\">u=r\\phi</span> and <span class=\"fl-inline\">\\mu&gt;0</span> the equation becomes</p><span class=\"fl-display\">u''-\\mu^2u=0,\\qquad u=Ae^{-\\mu r}+Be^{\\mu r}.</span><p>Decay at infinity requires <span class=\"fl-inline\">B=0</span>. To set the normalization, integrate the original equation over a small ball of radius <span class=\"fl-inline\">b</span>.</p><span class=\"fl-display\">4\\pi b^2\\phi'(b)-4\\pi\\mu^2\\int_0^b\\phi(r)r^2\\,dr=-g</span><p>The volume integral vanishes as <span class=\"fl-inline\">b^2</span> because <span class=\"fl-inline\">\\phi\\sim A/r</span> near zero. The surface term tends to <span class=\"fl-inline\">-4\\pi A</span>, fixing <span class=\"fl-inline\">A=g/(4\\pi)</span>. The exponential suppresses the long-distance tail while leaving the original short-distance singularity. The length <span class=\"fl-inline\">\\mu^{-1}=\\hbar/(m_\\pi c)</span> uses the reduced Compton wavelength.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A nonzero mediator mass naturally introduces a finite range. This historical meson-field idea captured an important scale, but the modern strong interaction is quantum chromodynamics; pion exchange is most useful as a low-energy description of the long-range part of the force between nucleons.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Letting <i>μ→0</i> restores a <i>1/r</i> potential. Increasing mediator mass shortens the range. The exponent <i>μ r</i> is dimensionless, and a pion-scale mass gives a range of order a femtometer.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A single scalar Yukawa field omits spin, isospin, multi-pion effects, quark and gluon dynamics, and short-range nuclear structure. It is an instructive effective model rather than a complete fundamental account.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A neutral composite particle can still possess electromagnetic self-energy because zero net charge does not imply zero internal charge distribution or magnetic moment.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The range-mass relation is used throughout particle and nuclear physics to infer which degrees of freedom can act over a given distance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-13-19.webp\" alt=\"Nuclear Force Range · a massive mediator produces a short-range field\"></button><figcaption>Massless and massive mediator equations produce long-range and exponentially screened fields.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A spherically symmetric scalar field has the form <span class=\"fl-inline\">\\phi(r)=A e^{-r/\\ell}/r</span>. Its value at 3 fm is measured to be one ninth of its value at 1 fm. Estimate the range without knowing the source strength.</p><p>The field weakens even when the exponential is absent, simply because of the <span class=\"fl-inline\">1/r</span> factor. Multiply the samples by their respective radii to isolate the extra suppression.</p><span class=\"fl-display\">\\frac{3\\phi(3\\,\\mathrm{fm})}{\\phi(1\\,\\mathrm{fm})}=\\frac13=e^{-2\\,\\mathrm{fm}/\\ell}.</span><span class=\"fl-display\">\\ell=\\frac{2\\,\\mathrm{fm}}{\\ln3}\\simeq1.82\\,\\mathrm{fm}.</span><p>Using <span class=\"fl-inline\">\\hbar c\\simeq197\\,\\mathrm{MeV\\,fm}</span>, the mass-energy scale of this model is <span class=\"fl-inline\">\\hbar c/\\ell\\simeq108\\,\\mathrm{MeV}</span>. The data here are illustrative. Two samples determine a range under the assumed form but cannot establish that a single scalar field describes a real nuclear interaction.</p>",
    "heading": "Worked example - Reading the range from two field samples",
    "kind": "example"
   },
   {
    "body": "<p>Plot <span class=\"fl-inline\">\\ln|r\\phi(r)/(r_0\\phi(r_0))|</span> against <span class=\"fl-inline\">r</span> for several radii. What slope does the model predict, and what does a massless mediator give?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The normalized product inside the logarithm is <span class=\"fl-inline\">\\exp[-(r-r_0)/\\ell]</span>. The plot is a straight line with slope <span class=\"fl-inline\">-1/\\ell</span>. In the massless limit <span class=\"fl-inline\">\\ell</span> tends to infinity, leaving slope zero. Curvature in accurate data would call the single-range model into question.</p>"
   },
   {
    "heading": "Self-check · What does the exponential change near the origin?",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">r\\ll\\ell</span>, compare the Yukawa potential with the massless potential <span class=\"fl-inline\">\\phi_C=g/(4\\pi r)</span>. Does a finite range make the potential finite at the source? What is the limiting <b>difference</b> of the two potentials?</p>",
    "answer": "<p>Expand <span class=\"fl-inline\">e^{-r/\\ell}=1-r/\\ell+O(r^2/\\ell^2)</span>. Then</p><span class=\"fl-display\">\\phi-\\phi_C=\\frac{g}{4\\pi r}(e^{-r/\\ell}-1)\\longrightarrow-\\frac{g}{4\\pi\\ell}.</span><p>The difference is finite. Both individual potentials still contain the same <span class=\"fl-inline\">1/r</span> singularity. Changing the long-distance behavior has left the leading short-distance term intact.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A thin spherical shell of radius <span class=\"fl-inline\">a</span> carries a uniform charge <span class=\"fl-inline\">q</span>. Calculate the exterior field energy and the work needed to compress it at fixed charge.</p><p><b>Solution.</b> Outside, <span class=\"fl-inline\">E=q/(4\\pi\\epsilon_0r^2)</span> radially. Multiply <span class=\"fl-inline\">\\epsilon_0E^2/2</span> by the volume of a spherical layer and integrate.</p><span class=\"fl-display\">U(a)=\\frac{q^2}{8\\pi\\epsilon_0}\\int_a^\\infty\\frac{dr}{r^2}=\\frac{q^2}{8\\pi\\epsilon_0a}.</span><p>This also equals <span class=\"fl-inline\">qV(a)/2</span> because the potential rises linearly as the shell is charged.</p><p><b>Extension.</b> Quasistatic compression to <span class=\"fl-inline\">b&lt;a</span> increases the field energy by <span class=\"fl-inline\">q^2(1/b-1/a)/(8\\pi\\epsilon_0)</span>. Halving the radius doubles the energy, so the required work against electric repulsion equals the initial <span class=\"fl-inline\">U(a)</span>.</p>",
    "heading": "Worked Example 1 - Energy outside a charged shell",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> What fraction of a charged shell’s field energy lies between <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">2a</span>? How far out must one go to include 90%?</p><p><b>Solution.</b> The radial weight is <span class=\"fl-inline\">dr/r^2</span>. Divide the energy inside radius <span class=\"fl-inline\">R\\ge a</span> by the total to cancel the constant prefactor.</p><span class=\"fl-display\">f(R)=\\frac{\\int_a^R r^{-2}\\,dr}{\\int_a^\\infty r^{-2}\\,dr}=\\frac{1/a-1/R}{1/a}=1-\\frac aR.</span><p>At <span class=\"fl-inline\">R=2a</span> the fraction is <span class=\"fl-inline\">1/2</span>. Setting <span class=\"fl-inline\">f=0.90</span> gives <span class=\"fl-inline\">a/R=0.10</span>, hence <span class=\"fl-inline\">R=10a</span>.</p><p><b>Check.</b> The exterior tail is <span class=\"fl-inline\">a/R</span>. The entire region beyond <span class=\"fl-inline\">2a</span> therefore holds the same energy as the first layer from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">2a</span>.</p>",
    "heading": "Worked Example 2 - Where the divergence resides",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Express the electromagnetic momentum of a slowly moving spherical shell in terms of its electrostatic energy.</p><p><b>Solution.</b> To first order in <span class=\"fl-inline\">v/c</span>, use <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span>. The momentum density <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span> has component <span class=\"fl-inline\">\\epsilon_0 v E^2\\sin^2\\theta/c^2</span> along the velocity. Transverse components cancel by symmetry.</p><span class=\"fl-display\">\\begin{aligned}P_\\parallel&amp;=\\frac{\\epsilon_0 v}{c^2}\\frac23\\int E^2\\,d^3r\\\\&amp;=\\frac43\\frac{U_{\\rm em}}{c^2}v.\\end{aligned}</span><p>The factor <span class=\"fl-inline\">2/3</span> is the spherical average of <span class=\"fl-inline\">\\sin^2\\theta</span>. The energy density supplies the other factor of two.</p><p><b>Check.</b> Momentum vanishes at rest and is even in <span class=\"fl-inline\">q</span>. Replacing <span class=\"fl-inline\">4/3</span> by one would silently treat the field as a closed body, leaving out the stresses needed to support the shell.</p>",
    "heading": "Worked Example 3 - Low-speed field momentum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Form a length from <span class=\"fl-inline\">q_e,m_e,c,\\epsilon_0</span> by comparing the Coulomb and rest-energy scales. How does it compare with the Compton wavelength?</p><p><b>Solution.</b> Define <span class=\"fl-inline\">r_e</span> by <span class=\"fl-inline\">q_e^2/(4\\pi\\epsilon_0r_e)=m_ec^2</span>. Using the Coulomb constant times <span class=\"fl-inline\">q_e^2</span> in energy–length units gives</p><span class=\"fl-display\">r_e=\\frac{q_e^2}{4\\pi\\epsilon_0m_ec^2}\\simeq\\frac{1.44\\,\\mathrm{MeV\\,fm}}{0.511\\,\\mathrm{MeV}}\\simeq2.82\\,\\mathrm{fm}.</span><p>This classical length follows from the chosen energy comparison. No physical electron surface was assumed.</p><p><b>Extension.</b> Write <span class=\"fl-inline\">\\alpha=q_e^2/(4\\pi\\epsilon_0\\hbar c)</span>. Then <span class=\"fl-inline\">r_e=\\alpha\\hbar/(m_ec)</span>, about <span class=\"fl-inline\">1/137</span> of the reduced Compton wavelength, or <span class=\"fl-inline\">\\alpha/(2\\pi)</span> times the ordinary wavelength <span class=\"fl-inline\">h/(m_ec)</span>.</p>",
    "heading": "Worked Example 4 - Nominal classical electron radius",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare masses inferred from energy and momentum for the electromagnetic field of the same spherical shell.</p><p><b>Solution.</b> Define <span class=\"fl-inline\">m_U=U_{\\rm em}/c^2</span> and <span class=\"fl-inline\">m_P=P_{\\rm em}/v</span> at small nonzero speed. Substituting the two field integrals gives</p><span class=\"fl-display\">\\frac{m_P}{m_U}=\\frac{q^2/(6\\pi\\epsilon_0ac^2)}{q^2/(8\\pi\\epsilon_0ac^2)}=\\frac43.</span><p>Both masses scale as <span class=\"fl-inline\">1/a</span>, so changing the radius cannot fix the discrepancy.</p><p><b>Check.</b> Electric pressure would expand the shell. A closed system must include the matter that supports it, along with its energy, momentum and stresses. Adding the same scalar mass to both expressions leaves their difference <span class=\"fl-inline\">U_{\\rm em}/(3c^2)</span> unchanged.</p>",
    "heading": "Worked Example 5 - The four-thirds mismatch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the electron time scale <span class=\"fl-inline\">\\tau=q_e^2/(6\\pi\\epsilon_0m_ec^3)</span>. What time dependence does it give to the free runaway solution?</p><p><b>Solution.</b> Factor out the classical radius to expose a light-travel time.</p><span class=\"fl-display\">\\tau=\\frac{2r_e}{3c}\\simeq\\frac{2(2.82\\times10^{-15}\\,\\mathrm m)}{3(3.00\\times10^8\\,\\mathrm{m/s})}=6.27\\times10^{-24}\\,\\mathrm s.</span><p>With no external force, the truncated equation <span class=\"fl-inline\">m_ea=m_e\\tau\\dot a</span> gives <span class=\"fl-inline\">\\dot a=a/\\tau</span> and hence <span class=\"fl-inline\">a(t)=a(0)e^{t/\\tau}</span>.</p><p><b>Check.</b> A nonzero free acceleration grows by a factor <span class=\"fl-inline\">e</span> in one <span class=\"fl-inline\">\\tau</span>. This solution varies far too rapidly for a slow-variation approximation. For smooth applied forces varying on a scale <span class=\"fl-inline\">T\\gg\\tau</span>, reduction of order instead treats the correction perturbatively.</p>",
    "heading": "Worked Example 6 - Radiation-reaction timescale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For smooth periodic one-dimensional motion, relate the work of the jerk term in the self-force to the Larmor power.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0c^3)</span> and <span class=\"fl-inline\">F_r=K\\dot a</span>. Since <span class=\"fl-inline\">\\dot v=a</span>, integration by parts over a period gives</p><span class=\"fl-display\">W_r=K\\int_0^T v\\dot a\\,dt=K[va]_0^T-K\\int_0^T a^2\\,dt.</span><p>The endpoints agree. Thus <span class=\"fl-inline\">\\langle F_r v\\rangle=-K\\langle a^2\\rangle=-\\langle P_{\\rm rad}\\rangle</span>. Maintaining the periodic orbit requires the drive to replace this energy.</p><p><b>Check.</b> At a turning point <span class=\"fl-inline\">v=0</span>, the mechanical power is zero even if <span class=\"fl-inline\">a\\ne0</span>. The instantaneous difference is the derivative <span class=\"fl-inline\">K\\,d(va)/dt</span>, which accounts for reversible exchange with the near field.</p>",
    "heading": "Worked Example 7 - Periodic energy balance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proposed model drops every force due to a charge’s own field but retains the usual radiation. Test its energy balance for a periodically driven charge.</p><p><b>Solution.</b> Dropping the self-force removes both the divergent inertia term and the finite radiation reaction. Take <span class=\"fl-inline\">x=X\\cos\\omega t</span>. The outgoing radiation still carries</p><span class=\"fl-display\">\\langle P_{\\rm rad}\\rangle=K\\langle a^2\\rangle=\\tfrac12 KX^2\\omega^4,\\qquad K=\\frac{q^2}{6\\pi\\epsilon_0c^3}.</span><p>If the only remaining force is <span class=\"fl-inline\">m\\dot v</span>, its work over the cycle is the change in kinetic energy, zero. The model predicts outgoing energy without identifying the source of the required work.</p><p><b>Experimental check.</b> For a steady radiating antenna compare the average drive power, after subtracting heating and other losses, with the outward electromagnetic flux. A replacement theory must account for both sides of that balance.</p>",
    "heading": "Worked Example 8 - A failed no-self-action rule",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the range of a mediator with rest energy <span class=\"fl-inline\">140\\,\\mathrm{MeV}</span>. Compare with a massless mediator.</p><p><b>Solution.</b> In the Yukawa factor <span class=\"fl-inline\">e^{-r/\\ell}</span> the inverse length is <span class=\"fl-inline\">mc/\\hbar</span>. Use <span class=\"fl-inline\">\\hbar c</span> in matching energy–length units.</p><span class=\"fl-display\">\\ell=\\frac{\\hbar c}{mc^2}\\simeq\\frac{197\\,\\mathrm{MeV\\,fm}}{140\\,\\mathrm{MeV}}\\simeq1.4\\,\\mathrm{fm}.</span><p>At this distance the potential has fallen to <span class=\"fl-inline\">1/e</span> of its unscreened <span class=\"fl-inline\">1/r</span> value.</p><p><b>Check.</b> Doubling the mass halves the range. As <span class=\"fl-inline\">m\\to0</span>, <span class=\"fl-inline\">\\ell\\to\\infty</span> and at fixed distance the exponential tends to one, leaving the long-range <span class=\"fl-inline\">1/r</span> potential.</p>",
    "heading": "Worked Example 9 - Yukawa range",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> How can a neutron have electromagnetic energy despite its zero net charge?</p><p><b>Solution.</b> Net charge is a signed sum. In a classical illustration, concentric shells carrying <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">b&gt;a</span> have zero external field but a nonzero field in between.</p><span class=\"fl-display\">U=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1a-\\frac1b\\right)&gt;0.</span><p>Neutrality cancels the charge monopole without forcing all electromagnetic structure to vanish. The shell calculation illustrates this distinction. A neutron has internal charged constituents and a magnetic moment.</p><p><b>Check.</b> Elastic electron scattering at finite momentum transfer probes the neutron’s electric form factor. The value at zero transfer gives total charge, while variation with transfer carries information about internal structure.</p>",
    "heading": "Worked Example 10 - Neutral does not mean field-free",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the point-charge energy diverge even though spherical layers at large <span class=\"fl-inline\">r</span> have increasing area?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The field energy density varies as <span class=\"fl-inline\">r^{-4}</span>. Including the area gives a radial weight <span class=\"fl-inline\">dr/r^2</span>. Its integral from <span class=\"fl-inline\">a</span> to infinity is <span class=\"fl-inline\">1/a</span>, finite at the distant end and divergent as the inner radius tends to zero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does reversing charge reverse electromagnetic momentum for fixed velocity?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. At fixed velocity both <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf B</span> reverse when the charge changes sign. The two signs cancel in <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span>, so the momentum density and its integral are unchanged.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is <span class=\"fl-inline\">r_e</span> an experimentally observed hard electron radius?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The equation <span class=\"fl-inline\">q_e^2/(4\\pi\\epsilon_0 r_e)=m_ec^2</span> defines an energy comparison. A shell self-energy calculation includes a factor of one half and would give a different inferred radius.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are Poincaré stresses relevant to relativity?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The electric field pushes the charge outward. The supporting stresses balance that force, and under a boost those stresses contribute to momentum. Relativistic energy and momentum must be computed for the complete supported system.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can average radiation loss agree with a higher-derivative self-force?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With <span class=\"fl-inline\">F_r=K\\dot a</span>, the product rule gives <span class=\"fl-inline\">F_rv=K\\,d(av)/dt-Ka^2</span>. The derivative integrates to zero over a period, leaving mechanical work equal to minus the radiated energy.</p>"
   },
   {
    "body": "<p><b>Question.</b> What happens to Yukawa range when mediator mass doubles?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The range <span class=\"fl-inline\">\\ell=\\hbar/(mc)</span> halves. At the old distance <span class=\"fl-inline\">\\ell</span>, the suppression factor therefore changes from <span class=\"fl-inline\">e^{-1}</span> to <span class=\"fl-inline\">e^{-2}</span> with the same coupling.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 23,
  "groups": [
   {
    "body": "<p>A divergence is not cured by saying that only differences matter when the divergent coefficient changes observable inertia. The nominal classical electron radius is not a measured material boundary. Field momentum cannot be assigned the transformation law of a complete particle while the binding subsystem is omitted. Radiation reaction is not ordinary velocity drag, and instantaneous mechanical power need not equal far-zone power because bound fields exchange energy. Deleting all self-action also deletes finite radiative consequences. Finally, the historical meson analogy is not identical to the modern fundamental theory of strong interactions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A classical charge distribution stores energy proportional to inverse size and carries momentum when moving. For a shell, the low-speed field momentum corresponds to <i>4U<sub>em</sub>/(3c<sup>2</sup>)</i>, exposing that an unsupported field configuration is not a closed relativistic object. Stabilizing stresses repair total energy-momentum but add nonelectromagnetic structure. Retarded internal interactions generate a divergent inertial term and a finite radiation-reaction term; periodic energy balance links the latter to Larmor radiation through a reversible near-field derivative. Proposed cures must preserve conservation, causality, weak-field Maxwell behavior, and experiment. A massive-field equation gives a Yukawa range ℏ<i>/(mc)</i>, an enduring effective-theory insight even though modern nuclear physics is richer than the historical scalar model.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">U_\\mathrm{em}=\\int_a^\\infty\\frac{\\epsilon_0 E^2}2\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0 a}</span>",
    "heading": "28-1 The field energy of a point charge"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf P_\\mathrm{em}=\\frac43\\frac{U_\\mathrm{em}}{c^2}\\mathbf v=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}\\mathbf v</span>",
    "heading": "28-2 The field momentum of a moving charge"
   },
   {
    "body": "<span class=\"fl-display\">m_\\mathrm{em}=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}=\\frac43\\frac{U_\\mathrm{em}}{c^2},\\quad r_e=\\frac{q_e^2}{4\\pi\\epsilon_0m_ec^2}</span>",
    "heading": "28-3 Electromagnetic mass"
   },
   {
    "body": "<span class=\"fl-display\">F_\\mathrm{self}=-m_\\mathrm{em}\\frac{d^2x}{dt^2}+\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\frac{d^3x}{dt^3}+O\\left(\\frac a{c^4}\\frac{d^4x}{dt^4}\\right)</span>",
    "heading": "28-4 The force of an electron on itself"
   },
   {
    "body": "<span class=\"fl-display\">P_\\mathrm{Larmor}=\\frac{q^2a^2}{6\\pi\\epsilon_0 c^3},\\quad\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\dot a\\,v=\\frac d{dt}\\left(\\frac{q^2av}{6\\pi\\epsilon_0 c^3}\\right)-P_\\mathrm{Larmor}</span>",
    "heading": "28-5 Attempts to modify the Maxwell theory"
   },
   {
    "body": "<span class=\"fl-display\">(\\nabla ^2-\\mu ^2)\\phi =-g\\delta ^{(3)}(\\mathbf r),\\quad\\phi (r)=\\frac g{4\\pi r}e^{-\\mu  r},\\quad\\ell=\\mu ^{-1}=\\frac\\hbar {m_\\pi c}</span>",
    "heading": "28-6 The nuclear force field"
   },
   {
    "body": "<ul><li><b>Self-energy.</b> Energy stored in the field sourced by an object itself.</li><li><b>Ultraviolet divergence.</b> A divergence caused by arbitrarily short distances or high spatial frequencies.</li><li><b>Field momentum.</b> Spatial integral of electromagnetic momentum density.</li><li><b>Electromagnetic mass.</b> The coefficient relating field momentum to low-speed velocity in a specified model.</li><li><b>Classical electron radius.</b> The length <i>q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>m<sub>e</sub>c<sup>2</sup>)</i>, not a measured hard surface.</li><li><b>Four-thirds problem.</b> Mismatch between shell field momentum and <i>U<sub>em</sub></i> <b><i>v</i></b> <i>/c<sup>2</sup></i>.</li><li><b>Poincare stress.</b> A nonelectromagnetic stress introduced to stabilize a classical charged body.</li><li><b>Retarded field.</b> A solution determined by source behavior at earlier light-cone time.</li><li><b>Radiation reaction.</b> Back-reaction associated with radiation and changing bound-field momentum.</li><li><b>Schott term.</b> A total-derivative contribution associated with reversible near-field energy.</li><li><b>Runaway.</b> An exponentially growing acceleration solution of a naive higher-derivative equation.</li><li><b>Reduction of order.</b> A perturbative replacement that removes spurious high-frequency solutions.</li><li><b>Renormalization.</b> Definition of measured parameters after combining cutoff-dependent contributions.</li><li><b>Yukawa field.</b> A massive-mediator field with an exponentially screened static potential.</li><li><b>Compton range.</b> The inverse mass length ℏ<i>/(mc)</i>.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
