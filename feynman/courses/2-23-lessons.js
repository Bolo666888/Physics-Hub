Feynman.add('2-23', 'lessons', [
 {
  "id": "1",
  "title": "Real circuit elements",
  "page": 3,
  "groups": [
   {
    "body": "<p>Why do familiar resistors, inductors, capacitors, and wires stop behaving like their ideal symbols at sufficiently high frequency? Every component is an electromagnetic structure with finite dimensions. Electric field stores energy between separated conductors, magnetic field stores energy around current paths, finite conductivity dissipates energy, and accelerated charge can radiate. The ideal element is a useful dominant-term approximation within a measured band.</p>"
   },
   {
    "body": "<p>Represent a physical two-terminal component by a frequency-dependent impedance assembled from intended and parasitic parameters. A resistor may have lead inductance <i>L<sub>s</sub></i> and shunt capacitance <i>C<sub>p</sub></i>; an inductor has winding resistance and interturn capacitance; a capacitor has series resistance and lead inductance. The component size <i>d</i> is small but not automatically negligible compared with wavelength.</p><span class=\"fl-display\">Z_\\mathrm{real}(\\omega )=R_\\mathrm{loss}(\\omega )+iX(\\omega ),\\quad\\delta =\\sqrt{\\frac2{\\mu \\sigma \\omega }}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A changing current links magnetic flux around the leads and return path. A changing voltage creates electric fields between conductors. For example, modeling lead inductance <span class=\"fl-inline\">L_s</span> in series with a resistance <span class=\"fl-inline\">R</span> shunted by <span class=\"fl-inline\">C_p</span> gives</p><span class=\"fl-display\">Z=i\\omega L_s+\\frac{R}{1+i\\omega R C_p}.</span><p>The resistor dominates only while both <span class=\"fl-inline\">\\omega L_s/R</span> and <span class=\"fl-inline\">\\omega RC_p</span> are small. As frequency rises, the current distribution in the conductor itself can also change.</p><p>To see the skin-depth scale, take a uniform good conductor in <span class=\"fl-inline\">x&gt;0</span> with tangential electric field <span class=\"fl-inline\">E_y(x)e^{i\\omega t}</span>. Neglect displacement current relative to <span class=\"fl-inline\">\\sigma E</span>. Eliminating the magnetic field from the two curl equations gives</p><span class=\"fl-display\">\\frac{d^2E_y}{dx^2}=i\\mu\\sigma\\omega E_y.</span><p>The solution bounded deep inside is <span class=\"fl-inline\">E_y(x)=E_y(0)e^{-(1+i)x/\\delta}</span>, since <span class=\"fl-inline\">(1+i)^2/\\delta^2=i\\mu\\sigma\\omega</span>. Current density <span class=\"fl-inline\">\\sigma E_y</span> therefore decreases in amplitude by <span class=\"fl-inline\">e^{-1}</span> per skin depth and acquires a phase lag. When the conducting region is thin compared with the wire radius, less cross-sectional area carries most of the current and the effective resistance increases.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Parasitics are not mysterious defects pasted onto an otherwise nonphysical ideal object; they are the parts of the actual field distribution that the simplest symbol neglected. A resistor can become inductive, an inductor can become capacitive, and any component can resonate. Measuring magnitude without phase can hide this transition, so impedance characterization should record both.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At sufficiently low frequency the intended lumped parameter should dominate and the ideal behavior should be recovered. Skin depth decreases as the inverse square root of frequency, so high-frequency current occupies less conductor cross-section. Passivity requires nonnegative average loss. A fitted equivalent circuit should predict a second load or frequency point rather than merely reproduce the data used to fit it.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A small network of parasitic elements is valid only while a few field patterns dominate and propagation within the part can be neglected. Near many resonances or when dimensions approach wavelength, a distributed or full-wave model is needed. Material permeability, permittivity, and conductivity can themselves vary with frequency and amplitude.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A label such as one hundred ohms or one nanofarad is not a timeless identity. It is a specification with tolerance, test frequency, voltage, temperature, and mounting geometry. Calling a parasitic effect measurement error misses that the effect belongs to the electromagnetic object and may change when the leads or enclosure change.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Component self-resonance, printed-circuit return paths, packaging, and probe placement determine whether an intended filter or amplifier works. Engineers use impedance analyzers, network analyzers, field solvers, and calibrated fixtures to discover the frequency band over which a compact model is reliable.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-05-15.webp\" alt=\"Lumped To Distributed · repeated cells become a distributed wave medium\"></button><figcaption>A component's intended lumped parameter gives way to parasitics and distributed fields.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An instrument has a <span class=\"fl-inline\">1.0\\,\\mathrm{M\\Omega}</span> input resistor with <span class=\"fl-inline\">10\\,\\mathrm{pF}</span> of stray capacitance across its terminals. At what frequency does the stray branch carry as much current as the resistor?</p><p>The same voltage drives both branches. In a parallel circuit the useful comparison is between their current amplitudes <span class=\"fl-inline\">V/R</span> and <span class=\"fl-inline\">\\omega CV</span>. Equating them cancels the unknown voltage.</p><span class=\"fl-display\">f_*=\\frac{1}{2\\pi RC}=\\frac{1}{2\\pi(10^6)(10^{-11})}\\simeq15.9\\,\\mathrm{kHz}.</span><p>At that frequency the two currents have equal magnitudes and differ in phase by a quarter cycle. The total is <span class=\"fl-inline\">\\sqrt2</span> times the resistor current, so the impedance magnitude is <span class=\"fl-inline\">0.707\\,\\mathrm{M\\Omega}</span>. The instrument can already load a signal substantially even when the resistor itself is close to ideal.</p>",
    "heading": "Worked example - When a large resistor starts to look capacitive",
    "kind": "example"
   },
   {
    "body": "<p>A cable adds another 90 pF in parallel. What is the new crossover frequency, and why might a dc resistance check miss the problem?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Total capacitance is now 100 pF, ten times larger. The crossover drops to about 1.59 kHz. At dc, once the cable capacitance has charged, its current is zero. A resistance meter can therefore report the expected megohm while the same connection draws a large alternating current.</p>"
   },
   {
    "heading": "Self-check · How much heat is generated within one skin depth?",
    "kind": "check",
    "body": "<p>A thick uniform conductor has current amplitude proportional to <span class=\"fl-inline\">e^{-x/\\delta}</span>. What fraction of the time-averaged Joule heat per unit surface area is generated in <span class=\"fl-inline\">0&lt;x&lt;\\delta</span>? Assume a locally flat surface.</p>",
    "answer": "<p>Heating density is proportional to the <b>square</b> of the current amplitude. The common prefactor cancels from the fraction.</p><span class=\"fl-display\">\\frac{\\int_0^\\delta e^{-2x/\\delta}\\,dx}{\\int_0^\\infty e^{-2x/\\delta}\\,dx}=1-e^{-2}\\approx0.865</span><p>About <span class=\"fl-inline\">86.5\\%</span> of the heat is produced in the first skin depth. The current amplitude at that depth is still about <span class=\"fl-inline\">36.8\\%</span> of its surface value.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "A capacitor at high frequencies",
  "page": 5,
  "groups": [
   {
    "body": "<p>What becomes of a capacitor when one can no longer assume the same voltage everywhere on each plate? Current must travel through leads and along conductors, magnetic energy appears, and field changes propagate rather than occur simultaneously. The device can pass through a series self-resonance and ultimately support distributed standing-wave patterns.</p>"
   },
   {
    "body": "<p>Begin with capacitance <i>C</i>, effective series inductance <i>L<sub>s</sub></i>, and loss resistance <i>R<sub>s</sub></i>. The lowest approximation is a series RLC impedance. At still higher frequency, treat the plates and leads as distributed conductors with position-dependent voltage and current. Perfect-conductor boundaries are an ideal limit; finite conductivity supplies loss and penetration.</p><span class=\"fl-display\">Z(\\omega )\\simeq R_s+i\\omega  L_s+\\frac1{i\\omega  C},\\quad\\omega _\\mathrm{sr}\\simeq\\frac1{\\sqrt{L_sC}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A real capacitor stores electric energy between its electrodes and magnetic energy around its current path. In a simple series model, the same current passes through the effective resistance <span class=\"fl-inline\">R_s</span>, inductance <span class=\"fl-inline\">L_s</span> and capacitance <span class=\"fl-inline\">C</span>. Add the phasor drops to find</p><span class=\"fl-display\">\\widetilde V=\\widetilde I\\left[R_s+i\\left(\\omega L_s-\\frac1{\\omega C}\\right)\\right].</span><p>The reactive terms cancel at <span class=\"fl-inline\">\\omega^2L_sC=1</span>. For constant <span class=\"fl-inline\">R_s&gt;0</span>, <span class=\"fl-inline\">|Z|</span> takes its minimum <span class=\"fl-inline\">R_s</span> there. Below that frequency the net reactance is capacitive and above it the reactance is inductive.</p><p>The individual reactive voltages need not be small at cancellation. If the plates or return path are a significant fraction of a wavelength, different parts of the structure can have different phases and the three-element series model can miss additional resonances.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Self-resonance does not destroy energy conservation or make capacitance negative. It marks exchange between electric and magnetic storage in the structure. At resonance the terminal reactance can vanish while internal electric and magnetic fields are large. Loss prevents infinite amplitude, and the mounting fixture shifts the effective inductance and capacitance.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The product <i>L<sub>s</sub>C</i> has units of time squared, so its reciprocal square root is angular frequency. Increasing lead inductance lowers self-resonance. In the low-frequency limit the capacitive term dominates; in the high-frequency limit of the three-element approximation the inductive term dominates. A phase crossing near zero reactance is a direct experimental signature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The series RLC description gives one dominant resonance. Above it, higher plate modes, radiation, dielectric dispersion, skin effect, and fixture coupling matter. The numerical self-resonance measured in one package or board layout need not transfer to another geometry.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>It is wrong to keep shrinking ideal capacitive reactance toward zero at arbitrarily high frequency. The physical current path carries magnetic energy and delay. It is also wrong to infer that zero terminal reactance means zero stored energy; electric and magnetic contributions can be individually large and cancel only in the terminal phase relation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>High-speed bypass capacitors are chosen by impedance versus frequency, not capacitance alone. Several package sizes can cover different bands. A short, broad return path reduces effective inductance, while long probing leads can create an apparent resonance that belongs mainly to the measurement fixture.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-07-12.webp\" alt=\"High Frequency Capacitor · lead inductance and field variation spoil the lumped model\"></button><figcaption>Lead inductance and plate propagation produce capacitor self-resonance and higher modes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A <span class=\"fl-inline\">1.0\\,\\mathrm{nF}</span> capacitor has <span class=\"fl-inline\">10\\,\\mathrm{nH}</span> of total series inductance including its connections. A designer wants a small impedance at <span class=\"fl-inline\">100\\,\\mathrm{MHz}</span>. Ignoring the small series resistance for the moment, which effect dominates?</p><p>Compute the two reactances at the operating frequency before combining them.</p><span class=\"fl-display\">X_L=2\\pi f L_s=6.28\\,\\Omega,\\qquad |X_C|=\\frac1{2\\pi fC}=1.59\\,\\Omega.</span><p>Their signs oppose, leaving <span class=\"fl-inline\">X=+4.69\\,\\Omega</span>. The part behaves inductively at this frequency. Doubling <span class=\"fl-inline\">C</span> would halve the magnitude of the opposing capacitive term and increase the net reactance. Reducing the lead inductance to <span class=\"fl-inline\">2.5\\,\\mathrm{nH}</span> instead gives <span class=\"fl-inline\">X_L=1.57\\,\\Omega</span>, almost canceling the capacitive term. The real series resistance now matters.</p>",
    "heading": "Worked example - Why a shorter connection can beat a larger capacitor",
    "kind": "example"
   },
   {
    "body": "<p>If you cut the series inductance by a factor of four at fixed capacitance, how does the self-resonant frequency change? What happens to the minimum impedance in the constant-resistance model?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Cancellation requires <span class=\"fl-inline\">\\omega L_s=1/(\\omega C)</span>, so <span class=\"fl-inline\">f_{\\rm sr}</span> varies as <span class=\"fl-inline\">1/\\sqrt{L_s}</span>. It doubles, from about 50 MHz to about 101 MHz here. At cancellation the impedance is just <span class=\"fl-inline\">R_s</span>, so that model moves the minimum without changing its value.</p>"
   },
   {
    "heading": "Worked Example · Large internal voltages at a small terminal voltage",
    "kind": "example",
    "body": "<p>In the series model let <span class=\"fl-inline\">C=1.0\\,\\mathrm{nF}</span>, <span class=\"fl-inline\">L_s=10\\,\\mathrm{nH}</span> and <span class=\"fl-inline\">R_s=0.20\\,\\Omega</span>. At self-resonance the current is <span class=\"fl-inline\">0.10\\,\\mathrm A</span> rms. Estimate the voltage across each of the three model elements and the voltage across the complete part.</p><p><b>Solution.</b> At resonance the two reactance magnitudes are equal.</p><span class=\"fl-display\">\\omega_0L_s=\\frac1{\\omega_0 C}=\\sqrt{\\frac{L_s}{C}}\\approx3.16\\,\\Omega</span><p>Choose the current phasor as real. The three voltage drops in volts rms are</p><span class=\"fl-display\">\\widetilde V_R=0.020,\\quad\\widetilde V_L\\simeq0.316i,\\quad\\widetilde V_C\\simeq-0.316i.</span><p>The two imaginary drops cancel at the terminals. The net voltage is only <span class=\"fl-inline\">0.020\\,\\mathrm V</span> rms although each reactive voltage is about <span class=\"fl-inline\">15.8</span> times larger. The real power is <span class=\"fl-inline\">I^2R_s=2.0\\,\\mathrm{mW}</span>.</p>"
   },
   {
    "heading": "Self-check · Leave resonance on opposite sides",
    "kind": "check",
    "body": "<p>At which frequency does the model part have larger impedance magnitude, <span class=\"fl-inline\">2\\omega_0</span> or <span class=\"fl-inline\">\\omega_0/2</span>? Assume constant <span class=\"fl-inline\">R_s</span>.</p>",
    "answer": "<p>Write <span class=\"fl-inline\">x=\\omega/\\omega_0</span>. The reactance is</p><span class=\"fl-display\">X=\\sqrt{L_s/C}\\,(x-1/x).</span><p>The two values of <span class=\"fl-inline\">x</span> are reciprocals, giving <span class=\"fl-inline\">+1.5\\sqrt{L_s/C}</span> and <span class=\"fl-inline\">-1.5\\sqrt{L_s/C}</span>. Thus <span class=\"fl-inline\">\\sqrt{R_s^2+X^2}</span> is the same at both frequencies. The voltage leads the current at the higher frequency and lags it at the lower one.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "A resonant cavity",
  "page": 7,
  "groups": [
   {
    "body": "<p>Can electromagnetic energy oscillate in an enclosed volume without being represented by a separate coil and capacitor? Conducting walls reflect waves and impose boundary conditions, allowing standing electric and magnetic fields only at discrete resonant frequencies. A cavity is a distributed oscillator whose geometry replaces the concentrated elements of an LC circuit.</p>"
   },
   {
    "body": "<p>Use a closed cavity with perfectly conducting walls and a homogeneous vacuum interior. Inside, source-free Maxwell equations imply wave equations for <b><i>E</i></b> and <b><i>B</i></b>. At the wall the tangential electric field vanishes, and in the ideal time-harmonic model the normal magnetic flux condition follows consistently. Real walls later add finite-conductivity loss.</p><span class=\"fl-display\">\\nabla ^2\\mathbf E-\\frac1{c^2}\\frac{\\partial ^2\\mathbf E}{\\partial t^2}=\\mathbf 0,\\quad\\mathbf E_\\mathrm{tangent}=\\mathbf 0\\quad\\text{at a perfect conductor}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In vacuum, take the curl of <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. Substitute <span class=\"fl-inline\">\\nabla\\times\\mathbf B=c^{-2}\\partial_t\\mathbf E</span> to get</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf E)=-c^{-2}\\partial_t^2\\mathbf E.</span><p>The left side is <span class=\"fl-inline\">\\nabla(\\nabla\\cdot\\mathbf E)-\\nabla^2\\mathbf E</span>. The divergence term vanishes in the empty interior, leaving the wave equation. The boundary still has to be imposed on every face.</p><p>For a standing mode <span class=\"fl-inline\">\\mathbf E=\\mathbf F(\\mathbf r)\\cos\\omega t</span>, Faraday’s law gives the oscillating magnetic field</p><span class=\"fl-display\">\\mathbf B=-\\frac{\\nabla\\times\\mathbf F}{\\omega}\\sin\\omega t.</span><p>At a time of maximum electric energy the oscillating magnetic field vanishes throughout the cavity. A quarter period later the energy is magnetic. The ideal walls carry surface charge and current as required to support this pattern.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The cavity stores electric energy when electric amplitude is largest and magnetic energy one quarter cycle later when magnetic amplitude is largest. Total field energy remains constant in an ideal unforced cavity. Resonance is a global field pattern, not a signal located at one point. Different patterns can share a frequency if symmetry creates degeneracy.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A resonant frequency must scale inversely with every uniformly scaled cavity length. The electric field must satisfy the conductor boundary at every wall, not only at one cross-section. Substituting the field into divergence and curl equations checks whether a guessed scalar standing wave is a valid electromagnetic mode.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Perfect walls imply no loss and indefinitely persistent oscillation. Real cavities lose energy to surface resistance, dielectrics, apertures, radiation, and attached couplers. Very small cavities or extreme frequencies require material dispersion and sometimes quantum descriptions of stored excitations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A cavity is not an empty box with a single universal frequency. Geometry and polarization create many modes. A scalar sine product that vanishes at walls may still violate the vector divergence condition. The conductor does not require every electric component to vanish just inside the cavity; it requires the tangential component to vanish, while surface charge can support a normal component.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Cavities select microwave frequencies, accelerate charged particles, stabilize oscillators, measure material properties, and enhance interaction between fields and matter. The design task chooses geometry, mode, coupling location, and loss budget together rather than specifying frequency alone.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-09-13.webp\" alt=\"Rectangular Cavity · conducting boundaries select discrete standing modes\"></button><figcaption>Conducting walls constrain a standing electromagnetic field in a rectangular volume.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In an empty rectangular metal box with side lengths <span class=\"fl-inline\">a,b,d</span>, try an electric field along <span class=\"fl-inline\">y</span> with peak amplitude <span class=\"fl-inline\">E_0</span>. Its spatial factor is</p><span class=\"fl-display\">F(x,z)=\\sin(\\pi x/a)\\sin(\\pi z/d).</span><p>Could <span class=\"fl-inline\">E_y=E_0F\\cos\\omega t</span> be a cavity mode? At the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">z</span> walls both tangential electric components vanish. At the <span class=\"fl-inline\">y</span> walls the field is normal, which a conducting wall can support with surface charge. The divergence is zero because <span class=\"fl-inline\">E_y</span> is independent of <span class=\"fl-inline\">y</span>.</p><p>Differentiate each sine twice. The wave equation gives</p><span class=\"fl-display\">\\omega^2=c^2\\pi^2\\left(\\frac{1}{a^2}+\\frac{1}{d^2}\\right).</span><p>For <span class=\"fl-inline\">a=0.30\\,\\mathrm m</span> and <span class=\"fl-inline\">d=0.40\\,\\mathrm m</span>, the resonant frequency is <span class=\"fl-inline\">625\\,\\mathrm{MHz}</span>. Varying <span class=\"fl-inline\">b</span> alone leaves this ideal frequency unchanged because the field has no variation along <span class=\"fl-inline\">y</span>.</p>",
    "heading": "Worked example - Closing a box around a standing field",
    "kind": "example"
   },
   {
    "body": "<p>Would a field along <span class=\"fl-inline\">y</span> proportional only to <span class=\"fl-inline\">\\sin(\\pi x/a)</span> work in the same closed box? Assume no variation along <span class=\"fl-inline\">z</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>It vanishes on the <span class=\"fl-inline\">x</span> walls, but on the two end walls at fixed <span class=\"fl-inline\">z</span> the <span class=\"fl-inline\">y</span> direction is tangential. The proposed field generally has a nonzero tangential component there. A function can solve the interior wave equation at some frequency and still fail the conducting boundary condition.</p>"
   },
   {
    "heading": "Self-check · Locate magnetic nodes in the standing mode",
    "kind": "check",
    "body": "<p>For the worked field <span class=\"fl-inline\">\\mathbf F=E_0\\sin(\\pi x/a)\\sin(\\pi z/d)\\hat{\\mathbf y}</span>, find the magnetic field at the center <span class=\"fl-inline\">x=a/2,z=d/2</span>. At <span class=\"fl-inline\">x=0,z=d/2</span>, which magnetic component survives and what is its peak magnitude?</p>",
    "answer": "<p>Write <span class=\"fl-inline\">F=F_y</span>. The spatial curl is <span class=\"fl-inline\">(-\\partial_zF,0,\\partial_xF)</span>. Both derivatives vanish at the center because each contains a cosine equal to zero there. The electric antinode is a magnetic node. At the <span class=\"fl-inline\">x=0</span> wall <span class=\"fl-inline\">\\partial_zF=0</span> while <span class=\"fl-inline\">\\partial_xF=\\pi E_0/a</span>, giving</p><span class=\"fl-display\">B_z=-\\frac{\\pi E_0}{a\\omega}\\sin\\omega t.</span><p>This field lies along the wall. Its peak magnitude is <span class=\"fl-inline\">\\pi E_0/(a\\omega)</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Cavity modes",
  "page": 9,
  "groups": [
   {
    "body": "<p>How are the many possible cavity field patterns classified and counted? Separation of variables turns boundary conditions into allowed wave-number components. Maxwell's divergence equations and wall conditions then remove invalid scalar combinations and organize the remaining solutions into transverse-electric and transverse-magnetic families relative to a chosen axis.</p>"
   },
   {
    "body": "<p>Take an empty rectangular cavity with dimensions <span class=\"fl-inline\">a,b,d</span> and perfectly conducting walls. The sinusoidal factors that fit the wall positions have wave numbers</p><span class=\"fl-display\">k_x=\\frac{m\\pi}{a},\\quad k_y=\\frac{n\\pi}{b},\\quad k_z=\\frac{p\\pi}{d}.</span><p>Each directional second derivative multiplies a separated field by the negative square of its wave number. The wave equation therefore gives <span class=\"fl-inline\">\\omega^2=c^2(k_x^2+k_y^2+k_z^2)</span>, or</p><span class=\"fl-display\">\\omega _{mnp}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2+\\left(\\frac{p\\pi}d\\right)^2}</span><p>The indices are nonnegative integers. This equation gives a candidate frequency. To count a mode, we must construct a nonzero vector field satisfying the wall conditions and Gauss’s law.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At each wall the tangential electric components must vanish. To arrange this, use <span class=\"fl-inline\">s_x=\\sin(k_xx)</span> and <span class=\"fl-inline\">c_x=\\cos(k_xx)</span>, with corresponding definitions in <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>. A set of spatial amplitudes satisfying the wall conditions is</p><span class=\"fl-display\">F_x=A_x c_xs_ys_z,\\quad F_y=A_y s_xc_ys_z,\\quad F_z=A_z s_xs_yc_z.</span><p>For three positive indices the divergence is</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf F=-(k_xA_x+k_yA_y+k_zA_z)s_xs_ys_z.</span><p>Thus one linear constraint leaves two independent polarizations. They can be combined into modes transverse electric and transverse magnetic to a chosen axis. Faraday’s equation supplies the magnetic components.</p><p>If one index is zero, its sine vanishes identically. Only the component with a cosine in that coordinate survives and its divergence vanishes automatically. Two zero indices kill every component. Distinct frequencies have orthogonal mode fields in this ideal lossless cavity. Within a degenerate set one can choose an orthogonal basis.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A mode label identifies an entire spatial vector pattern and frequency. Nodes and antinodes determine where a coupler excites or detects that pattern. Degenerate modes have different patterns but equal ideal frequency; a geometric perturbation can split them. Orthogonality permits a general cavity field to be expanded as a sum of independently evolving ideal modes.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Uniformly doubling every dimension halves every eigenfrequency. Permuting equal side lengths should leave the spectrum unchanged and can expose degeneracy. An index assignment that makes all field components zero is not a mode. Integrals of distinct normalized modes over the cavity should vanish under the appropriate energy inner product.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed formula is a frequency skeleton for a rectangular perfectly conducting cavity, not a complete polarization specification. Dielectrics replace wave speed and can make it position dependent. Openings and couplers perturb both frequency and mode shape, while strong loss makes ideal orthogonality approximate.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Not every triple of nonnegative integers gives both a TE and a TM mode. The all-zero choice gives no oscillating field. Frequency alone does not identify a unique pattern when degeneracy is present. A measured peak may contain hybridized modes when symmetry is broken or ports couple them.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mode maps guide antenna placement, accelerator-cell design, microwave spectroscopy, imaging, and suppression of unwanted resonances. Moving a small probe through the cavity samples nodes and antinodes; changing one dimension and tracking peak motion tests the predicted modal index.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-11-12.webp\" alt=\"Cavity Modes · conducting boundaries select discrete standing modes\"></button><figcaption>Several allowed cavity patterns illustrate nodes, indices, and possible degeneracy.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a rectangular cavity let <span class=\"fl-inline\">a=b=d=0.20\\,\\mathrm m</span>. Compare a mode varying once along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">z</span> with one varying once along <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>. Take the electric fields along <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">x</span> respectively, with no variation along their own axes.</p><p>Interchanging <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> leaves the box unchanged, so the two frequencies agree. For the first mode</p><span class=\"fl-display\">f_{101}=\\frac c2\\sqrt{a^{-2}+d^{-2}}\\simeq1.061\\,\\mathrm{GHz}.</span><p>Increase <span class=\"fl-inline\">a</span> alone to <span class=\"fl-inline\">0.25\\,\\mathrm m</span>. The first frequency becomes <span class=\"fl-inline\">(c/2)\\sqrt{16+25}\\,\\mathrm{m^{-1}}\\simeq0.960\\,\\mathrm{GHz}</span>. The second remains at <span class=\"fl-inline\">1.061\\,\\mathrm{GHz}</span> because it has no <span class=\"fl-inline\">x</span> dependence. The change of shape separates a pair that previously shared a frequency.</p>",
    "heading": "Worked example - Splitting two resonances by moving one wall",
    "kind": "example"
   },
   {
    "body": "<p>Keeping <span class=\"fl-inline\">a=b</span>, move only the two end walls to increase <span class=\"fl-inline\">d</span>. Will these two modes separate in the ideal cavity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Each squared frequency contains exactly the same <span class=\"fl-inline\">1/d^2</span> term. Both frequencies fall together. The symmetry interchanging <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> remains intact, which protects this particular degeneracy even though the common frequency changes.</p>"
   },
   {
    "heading": "Worked Example · Count the lowest modes of a cube",
    "kind": "example",
    "body": "<p>An empty conducting cube has side <span class=\"fl-inline\">a</span>. How many independent electric field patterns occur at its lowest nonzero frequency? Count spatial modes, without counting different time phases of a single oscillation separately.</p><p><b>Solution.</b> A single positive index cannot give a nonzero field. The smallest permitted value of <span class=\"fl-inline\">m^2+n^2+p^2</span> is therefore <span class=\"fl-inline\">2</span>. The triples are <span class=\"fl-inline\">(1,1,0)</span>, <span class=\"fl-inline\">(1,0,1)</span> and <span class=\"fl-inline\">(0,1,1)</span>.</p><span class=\"fl-display\">f_{\\rm lowest}=\\frac{c}{2a}\\sqrt2</span><p>For <span class=\"fl-inline\">(1,1,0)</span> the only surviving electric component points along <span class=\"fl-inline\">z</span> and varies as <span class=\"fl-inline\">\\sin(\\pi x/a)\\sin(\\pi y/a)</span>. The other two triples give a field along <span class=\"fl-inline\">y</span> and along <span class=\"fl-inline\">x</span>, respectively. The three patterns are independent and share one frequency.</p>"
   },
   {
    "heading": "Self-check · Two polarizations at one index triple",
    "kind": "check",
    "body": "<p>For the cube’s <span class=\"fl-inline\">(1,1,1)</span> mode, can the amplitudes be proportional to <span class=\"fl-inline\">(1,1,1)</span>? Give two independent allowed amplitude triples.</p>",
    "answer": "<p>The cube’s three wave numbers have a common nonzero value <span class=\"fl-inline\">k</span>. The divergence condition on the electric field therefore reduces to one constraint.</p><span class=\"fl-display\">k(A_x+A_y+A_z)=0\\quad\\Longrightarrow\\quad A_z=-(A_x+A_y).</span><p>The proposed triple <span class=\"fl-inline\">(1,1,1)</span> fails because its sum is three. Choose <span class=\"fl-inline\">(A_x,A_y)=(1,-1)</span> and <span class=\"fl-inline\">(1,1)</span> in turn. The complete triples are</p><span class=\"fl-display\">(1,-1,0),\\qquad(1,1,-2).</span><p>Their dot product is <span class=\"fl-inline\">1-1+0=0</span>, so they are independent. Both modes have the same spatial indices and frequency <span class=\"fl-inline\">c\\sqrt3/(2a)</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Cavities and resonant circuits",
  "page": 11,
  "groups": [
   {
    "body": "<p>In what sense is a cavity equivalent to an LC resonator, and how do loss and coupling appear? For one isolated mode, a single generalized amplitude obeys the same second-order oscillator equation as charge in an LC circuit. Field energy supplies effective electric and magnetic storage; wall and dielectric losses supply damping; ports supply drive and extraction.</p>"
   },
   {
    "body": "<p>Select one cavity mode near angular frequency <i>ω<sub>0</sub></i> and assume neighboring modes are sufficiently separated. Let <i>U</i> be its cycle-averaged stored energy and <i>P<sub>loss</sub></i> the cycle-averaged dissipated power. Weak linear coupling lets the mode be represented by an equivalent RLC resonator, but the element values depend on how port voltage and current are defined.</p><span class=\"fl-display\">Q=\\frac{\\omega_0  U}{P_\\mathrm{loss}},\\quad\\Delta\\omega \\simeq\\frac{\\omega_0 }Q,\\quad U(t)=U_0e^{-\\omega_0  t/Q}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a single isolated cavity mode the field pattern is fixed and its amplitude oscillates. Electric and magnetic energies alternate as they do in a lumped <span class=\"fl-inline\">LC</span> oscillator. Let <span class=\"fl-inline\">U</span> denote the total stored energy averaged over the rapid oscillation. After the drive is removed, use <span class=\"fl-inline\">P_{\\rm loss}=\\omega_0U/Q</span> for a constant loaded quality factor.</p><span class=\"fl-display\">\\frac{dU}{dt}=-\\frac{\\omega_0}{Q}U,\\qquad \\ln\\frac{U(t)}{U(0)}=-\\frac{\\omega_0t}{Q}</span><p>Since energy is quadratic in field amplitude, the amplitude envelope has time constant <span class=\"fl-inline\">\\tau_A=2Q/\\omega_0</span>. Let <span class=\"fl-inline\">\\gamma=1/\\tau_A</span>. For a weakly damped isolated mode the response near resonance to a continuous drive at detuning <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span> has the shape</p><span class=\"fl-display\">\\frac{|A(\\Delta)|^2}{|A(0)|^2}\\simeq\\frac{\\gamma^2}{\\gamma^2+\\Delta^2}.</span><p>The two half-power points are <span class=\"fl-inline\">\\Delta=\\pm\\gamma</span>. Their full separation is <span class=\"fl-inline\">2\\gamma=\\omega_0/Q</span> in angular frequency, or <span class=\"fl-inline\">f_0/Q</span> in hertz. Loading by a detector can broaden this line and shorten the decay measured in the time domain.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quality factor measures stored energy compared with energy lost per radian, not simply how high a plotted peak looks. A high-Q cavity rings for many cycles and has narrow bandwidth, while strong coupling can deliberately lower loaded Q. At ideal resonance the cycle-averaged electric and magnetic energies are equal even though they exchange during the cycle.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Quality factor is dimensionless. The energy decay time is <i>Q/ω<sub>0</sub></i>; field amplitude decays twice as slowly in the exponent because energy is proportional to squared amplitude. Measuring both bandwidth and ringdown should give consistent Q when a single weakly damped mode dominates. Input power at steady state balances total loss.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple bandwidth relation assumes a Lorentzian isolated mode and weak damping. Multiple overlapping modes, nonlinear materials, frequency-dependent loss, and strong non-Hermitian coupling require a multi-mode description. An equivalent LC model predicts port behavior only after its normalization and coupling are specified.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A cavity does not literally contain a hidden coil and discrete capacitor. The equivalence concerns one mode's equation and energy bookkeeping. Unloaded, external, and loaded Q are different. Amplitude ringdown and energy ringdown differ by a factor of two in their decay exponents, a frequent source of incorrect lifetime estimates.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Measure resonance frequency to infer geometry or material permittivity, measure bandwidth or ringdown to infer loss, and adjust coupling to trade stored field against usable bandwidth. Cavities in clocks, filters, particle accelerators, and quantum experiments are all designed by managing these same oscillator parameters.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-13-15.webp\" alt=\"Energy Exchange · stored energy and loss set resonance width and quality factor\"></button><figcaption>Electric and magnetic field energies exchange through one resonant cycle.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-13-16.webp\" alt=\"Quality Factor · stored energy and loss set resonance width and quality factor\"></button><figcaption>Resonance bandwidth and ringdown provide complementary measurements of quality factor.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A cavity resonates at <span class=\"fl-inline\">3.0\\,\\mathrm{GHz}</span>. Its wall losses alone give <span class=\"fl-inline\">Q_w=12{,}000</span>. A pickup would give <span class=\"fl-inline\">Q_p=6000</span> if it were the only channel removing energy. Find the measured linewidth with both channels active.</p><p>At a given stored energy <span class=\"fl-inline\">U</span>, each channel removes power <span class=\"fl-inline\">\\omega_0 U/Q_i</span>. The powers add, so the reciprocals of the quality factors add.</p><span class=\"fl-display\">\\frac{1}{Q_L}=\\frac{1}{12{,}000}+\\frac{1}{6000}=\\frac{1}{4000}.</span><p>The loaded half-power bandwidth is <span class=\"fl-inline\">f_0/Q_L=750\\,\\mathrm{kHz}</span>. Two thirds of the energy leaving the mode goes into the pickup, because its power loss rate is twice the wall loss rate. A linewidth measurement now describes the cavity and probe together.</p>",
    "heading": "Worked example - Separating wall loss from power delivered to a probe",
    "kind": "example"
   },
   {
    "body": "<p>The drive is switched off. A detector measures field amplitude. How long does it take that amplitude to fall by a factor of <span class=\"fl-inline\">e</span> in the loaded cavity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Energy is proportional to squared amplitude. If energy decays as <span class=\"fl-inline\">e^{-\\omega_0t/Q_L}</span>, amplitude decays as <span class=\"fl-inline\">e^{-\\omega_0t/(2Q_L)}</span>. Its time constant is</p><span class=\"fl-display\">\\tau_A=\\frac{2Q_L}{\\omega_0}=\\frac{4000}{\\pi(3.0\\times10^9)}\\,\\mathrm s\\simeq0.424\\,\\mu\\mathrm s.</span><p>A detector proportional to stored energy would report half that time constant.</p>"
   },
   {
    "heading": "Self-check · Cross-check decay and linewidth",
    "kind": "check",
    "body": "<p>A detector measures a field amplitude that halves every <span class=\"fl-inline\">0.294\\,\\mu\\mathrm s</span> after switch-off. What half-power linewidth in hertz follows for a single weakly damped mode? Is that consistent with the worked cavity’s <span class=\"fl-inline\">750\\,\\mathrm{kHz}</span> linewidth?</p>",
    "answer": "<p>For amplitude <span class=\"fl-inline\">A(t)=A_0e^{-t/\\tau_A}</span>, the half-time is <span class=\"fl-inline\">t_{1/2}=\\tau_A\\ln2</span>. In hertz the full width is</p><span class=\"fl-display\">\\Delta f=\\frac{1}{\\pi\\tau_A}=\\frac{\\ln2}{\\pi t_{1/2}}\\simeq7.50\\times10^5\\,\\mathrm{Hz}.</span><p>This agrees with the loaded linewidth. In the same interval the energy falls to one quarter, so reading the detector as an energy meter would introduce a factor-of-two error.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A nominal <span class=\"fl-inline\">50\\,\\Omega</span> resistor has <span class=\"fl-inline\">50\\,\\mathrm{nH}</span> of lead inductance. At what angular frequency does the lead reactance reach ten percent of the resistance? How would a small capacitance across the terminals alter the model?</p><p><b>Solution.</b> With <span class=\"fl-inline\">e^{i\\omega t}</span> time dependence the lead voltage adds in quadrature, giving <span class=\"fl-inline\">Z=R+i\\omega L_s</span>. Set <span class=\"fl-inline\">\\omega L_s=0.1R</span>.</p><span class=\"fl-display\">\\omega=\\frac{5\\,\\Omega}{50\\,\\mathrm{nH}}</span><span class=\"fl-display\">=10^8\\,\\mathrm{rad/s}.</span><p>At about <span class=\"fl-inline\">15.9\\,\\mathrm{MHz}</span> the impedance is <span class=\"fl-inline\">(50+5i)\\,\\Omega</span>. Its magnitude is only <span class=\"fl-inline\">50.25\\,\\Omega</span> to two decimals, but its phase is already <span class=\"fl-inline\">+5.71^\\circ</span>. The phase reveals the lead effect early.</p><p><b>Check.</b> A parallel capacitance <span class=\"fl-inline\">C_p</span> changes the total admittance to</p><span class=\"fl-display\">Y=\\frac1{R+i\\omega L_s}+i\\omega C_p.</span><p>The extra path matters once <span class=\"fl-inline\">\\omega C_p |R+i\\omega L_s|</span> is appreciable. Halving <span class=\"fl-inline\">L_s</span> by shortening the leads doubles the frequency for the same inductive error, provided shunt effects are still small.</p>",
    "heading": "Worked Example 1 - High-frequency resistor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a good conductor the field amplitude has fallen to <span class=\"fl-inline\">1/e</span> of its surface value at a depth of <span class=\"fl-inline\">40\\,\\mathrm{\\mu m}</span>. Find this depth when the frequency quadruples. What happens to the resistance of a thick conductor with the same surface current pattern?</p><p><b>Solution.</b> For constant permeability <span class=\"fl-inline\">\\mu</span> and conductivity <span class=\"fl-inline\">\\sigma</span>, field diffusion gives attenuation <span class=\"fl-inline\">e^{-z/\\delta}</span> with skin depth</p><span class=\"fl-display\">\\delta=\\sqrt{\\frac{2}{\\mu\\sigma\\omega}}.</span><p>At <span class=\"fl-inline\">4\\omega</span> the ratio of depths is <span class=\"fl-inline\">1/\\sqrt4=1/2</span>. The new skin depth is <span class=\"fl-inline\">20\\,\\mathrm{\\mu m}</span>. The original <span class=\"fl-inline\">40\\,\\mathrm{\\mu m}</span> now spans two skin depths, so the amplitude there is <span class=\"fl-inline\">e^{-2}</span> times the surface value.</p><p><b>Check.</b> In the thick-conductor limit the surface resistance is <span class=\"fl-inline\">R_s=1/(\\sigma\\delta)</span>. It doubles when frequency quadruples. At fixed frequency, reducing <span class=\"fl-inline\">\\sigma</span> by a factor of four doubles penetration yet also doubles <span class=\"fl-inline\">R_s</span>, because the material conducts less efficiently.</p>",
    "heading": "Worked Example 2 - Skin-depth scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A winding with series resistance <span class=\"fl-inline\">r</span> and inductance <span class=\"fl-inline\">L</span> has an effective interturn capacitance <span class=\"fl-inline\">C_p</span> in parallel with the winding. At what nonzero frequency does the net susceptance vanish? Identify the behavior on either side.</p><p><b>Solution.</b> The two paths share the same voltage, so their admittances add. Separate the imaginary part by multiplying the numerator and denominator of the winding term by the conjugate of its denominator.</p><span class=\"fl-display\">Y=\\frac{r-i\\omega L}{r^2+\\omega^2L^2}+i\\omega C_p,</span><span class=\"fl-display\">\\operatorname{Im}Y=\\omega\\left(C_p-\\frac{L}{r^2+\\omega^2 L^2}\\right).</span><p>At a nonzero crossing the bracket vanishes. Therefore</p><span class=\"fl-display\">\\omega_{\\rm sr}^2=\\frac1{LC_p}-\\frac{r^2}{L^2}.</span><p>A positive crossing requires <span class=\"fl-inline\">r^2&lt;L/C_p</span>. Below it the susceptance is negative and the impedance is inductive. Above it the capacitance dominates in this model.</p><p><b>Check.</b> For small <span class=\"fl-inline\">r</span> the frequency approaches <span class=\"fl-inline\">1/\\sqrt{LC_p}</span>. Adding turns can increase both <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C_p</span>, bringing the first resonance down and narrowing the useful inductive range.</p>",
    "heading": "Worked Example 3 - Inductor self-resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">100\\,\\mathrm{nF}</span> capacitor has <span class=\"fl-inline\">10\\,\\mathrm{nH}</span> of series inductance and a small series resistance <span class=\"fl-inline\">r</span>. Find the first self-resonant frequency. How does the device behave above it?</p><p><b>Solution.</b> The loop inductance and the capacitor carry the same current, so</p><span class=\"fl-display\">Z=r+i\\left(\\omega L_s-\\frac1{\\omega C}\\right).</span><p>The reactances cancel when <span class=\"fl-inline\">\\omega^2 L_sC=1</span>. The measured minimum magnitude is then <span class=\"fl-inline\">r</span>, and</p><span class=\"fl-display\">f_{\\rm sr}=\\frac{1}{2\\pi\\sqrt{L_s C}}</span><span class=\"fl-display\">\\approx5.03\\,\\mathrm{MHz}.</span><p>Below this frequency the imaginary part is negative. Above it the component looks inductive until other distributed effects become important.</p><p><b>Check.</b> Reducing the loop inductance to <span class=\"fl-inline\">2.5\\,\\mathrm{nH}</span> divides <span class=\"fl-inline\">L_sC</span> by four and doubles <span class=\"fl-inline\">f_{\\rm sr}</span> to about <span class=\"fl-inline\">10.1\\,\\mathrm{MHz}</span>. At resonance large individual reactive voltages can still cancel at the terminals.</p>",
    "heading": "Worked Example 4 - Capacitor series resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A test fixture adds a series impedance <span class=\"fl-inline\">Z_s</span> followed by a shunt admittance <span class=\"fl-inline\">Y_p</span> across the device. At one frequency the short and open readings are <span class=\"fl-inline\">Z_{\\rm sc}</span> and <span class=\"fl-inline\">Z_{\\rm oc}</span>. Recover the device admittance from a measured impedance <span class=\"fl-inline\">Z_m</span>.</p><p><b>Solution.</b> The series impedance is outside the parallel combination. If the device admittance is <span class=\"fl-inline\">Y_d</span>, the instrument sees</p><span class=\"fl-display\">Z_m=Z_s+\\frac{1}{Y_p+Y_d}.</span><p>A short bypasses the shunt, giving <span class=\"fl-inline\">Z_{\\rm sc}=Z_s</span>. An open leaves only the fixture shunt, so <span class=\"fl-inline\">Y_p=1/(Z_{\\rm oc}-Z_{\\rm sc})</span>. Subtract the series contribution before inverting.</p><span class=\"fl-display\">Y_d=\\frac{1}{Z_m-Z_{\\rm sc}}</span><span class=\"fl-display\">\\qquad-\\frac{1}{Z_{\\rm oc}-Z_{\\rm sc}}.</span><p><b>Check.</b> Inserting the open reading gives zero device admittance. Repeat the sweep with a second fixture and its own calibration. A moving peak in the raw data that disappears after correction is evidence of fixture loading. If corrected results disagree, the two-element fixture model may be inadequate.</p>",
    "heading": "Worked Example 5 - Fixture de-embedding",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A wave travels at <span class=\"fl-inline\">2.0\\times10^8\\,\\mathrm{m/s}</span> along a capacitor plate of length <span class=\"fl-inline\">0.10\\,\\mathrm m</span>. At <span class=\"fl-inline\">100\\,\\mathrm{MHz}</span>, estimate the phase difference between the feed and the far end. Would a single node meet a <span class=\"fl-inline\">5^\\circ</span> phase tolerance?</p><p><b>Solution.</b> The one-way propagation time is <span class=\"fl-inline\">\\tau=\\ell/v=0.50\\,\\mathrm{ns}</span>. The drive period is <span class=\"fl-inline\">10\\,\\mathrm{ns}</span>, so the delay spans one twentieth of a cycle. For a traveling wave the phase lag is</p><span class=\"fl-display\">\\Delta\\phi=\\omega\\tau=2\\pi f\\ell/v</span><span class=\"fl-display\">=0.10\\pi\\,\\mathrm{rad}=18^\\circ.</span><p>The single-node approximation misses the specified tolerance. This is a propagation estimate. Reflections can further change the voltage pattern.</p><p><b>Check.</b> Halving either the length or the frequency gives <span class=\"fl-inline\">9^\\circ</span>. Halving both gives <span class=\"fl-inline\">4.5^\\circ</span>, within the specified phase tolerance for this estimate.</p>",
    "heading": "Worked Example 6 - Plate propagation time",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two closely spaced conducting plates extend a distance <span class=\"fl-inline\">a=0.30\\,\\mathrm m</span> along <span class=\"fl-inline\">x</span>. Conducting end walls short the plates together at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=a</span>. Estimate the lowest standing-wave frequency for a field across the gap, first in vacuum and then for a nonmagnetic filling with <span class=\"fl-inline\">\\epsilon_r=4</span>.</p><p><b>Solution.</b> The gap electric field is normal to the plates but tangential to each shorting wall. It must vanish at the two walls. Neglecting variation across the width, the first nonzero pattern is proportional to <span class=\"fl-inline\">\\sin(\\pi x/a)</span>. Its half wavelength fits the length.</p><span class=\"fl-display\">\\lambda_1=2a,\\quad f_1=\\frac{v}{2a},</span><span class=\"fl-display\">v=\\frac{c}{\\sqrt{\\epsilon_r}}.</span><p>The vacuum frequency is about <span class=\"fl-inline\">500\\,\\mathrm{MHz}</span>. The filling halves the wave speed and reduces the frequency to about <span class=\"fl-inline\">250\\,\\mathrm{MHz}</span>.</p><p><b>Check.</b> The pattern has a maximum halfway along the plates and nodes at the shorted ends. A pair of open edges would require different boundary conditions. Plate length alone does not impose electric-field nodes.</p>",
    "heading": "Worked Example 7 - Parallel-plate cavity scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Between perfectly conducting planes at <span class=\"fl-inline\">z=0</span> and <span class=\"fl-inline\">z=d</span>, a vacuum wave has electric field along <span class=\"fl-inline\">x</span> and varies only with <span class=\"fl-inline\">z</span> and time. Find the allowed angular frequencies and the interior node of the second mode.</p><p><b>Solution.</b> The reflected wave cancels the incident tangential electric field at <span class=\"fl-inline\">z=0</span>. Combining the waves gives a standing field of the form</p><span class=\"fl-display\">E_x=E_0\\sin(kz)\\cos(\\omega t).</span><p>The second conductor requires <span class=\"fl-inline\">\\sin(kd)=0</span>. Excluding the identically zero pattern, <span class=\"fl-inline\">kd=m\\pi</span> for positive integers <span class=\"fl-inline\">m</span>. Vacuum propagation then gives</p><span class=\"fl-display\">\\omega_m=ck_m=\\frac{m\\pi c}{d}.</span><p>For <span class=\"fl-inline\">m=2</span> the interior node is at <span class=\"fl-inline\">z=d/2</span> and the two lobes have opposite signs.</p><p><b>Check.</b> Doubling <span class=\"fl-inline\">d</span> halves each frequency at fixed <span class=\"fl-inline\">m</span>. The second mode of the wider cavity has the original fundamental frequency.</p>",
    "heading": "Worked Example 8 - One-dimensional cavity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum cavity has perfectly conducting walls at the ends of lengths <span class=\"fl-inline\">a=0.30\\,\\mathrm m</span>, <span class=\"fl-inline\">b=0.40\\,\\mathrm m</span> and <span class=\"fl-inline\">d=0.10\\,\\mathrm m</span>. A mode has only a <span class=\"fl-inline\">z</span> component of electric field, proportional to <span class=\"fl-inline\">\\sin(\\pi x/a)\\sin(\\pi y/b)</span>. Find its frequency and the effect of scaling every length by three.</p><p><b>Solution.</b> The pattern vanishes where <span class=\"fl-inline\">E_z</span> is tangential to the side walls. At the end walls it is normal, so it can be nonzero there. It is independent of <span class=\"fl-inline\">z</span> and has zero divergence. Thus the indices are <span class=\"fl-inline\">(1,1,0)</span> and the squared wave numbers add.</p><span class=\"fl-display\">k^2=\\left(\\frac{\\pi}{a}\\right)^2+\\left(\\frac{\\pi}{b}\\right)^2,</span><span class=\"fl-display\">f=\\frac{ck}{2\\pi}=\\frac c2\\sqrt{a^{-2}+b^{-2}}.</span><p>The square root is <span class=\"fl-inline\">25/6</span> per meter, so <span class=\"fl-inline\">f\\approx625\\,\\mathrm{MHz}</span>. There is no <span class=\"fl-inline\">d</span> term because the mode is uniform in that direction.</p><p><b>Check.</b> Tripling all dimensions divides each nonzero wave number by three. The same pattern in scaled coordinates resonates at about <span class=\"fl-inline\">208\\,\\mathrm{MHz}</span>.</p>",
    "heading": "Worked Example 9 - Rectangular frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proposed field in the same rectangular cavity is <span class=\"fl-inline\">E_z=E_0\\cos(\\pi x/a)\\sin(\\pi y/b)</span> with no other electric component. It has the same interior Helmholtz eigenvalue as the previous mode. Can it occur with perfectly conducting walls?</p><p><b>Solution.</b> An ideal conductor requires <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E=\\mathbf0</span> everywhere on its surface. At <span class=\"fl-inline\">x=0</span> the field is tangential because it points along <span class=\"fl-inline\">z</span>. On this wall,</p><span class=\"fl-display\">E_z(0,y)=E_0\\sin(\\pi y/b).</span><p>At <span class=\"fl-inline\">y=b/2</span> it equals <span class=\"fl-inline\">E_0</span>. One such point rules out the entire proposed mode. Checking a corner alone would have missed the violation.</p><p><b>Check.</b> Replacing the cosine by <span class=\"fl-inline\">\\sin(\\pi x/a)</span> restores nodes at both <span class=\"fl-inline\">x</span> walls while preserving the <span class=\"fl-inline\">y</span> nodes. A normal electric field at the two <span class=\"fl-inline\">z</span> walls is allowed because conductor surface charge can support it.</p>",
    "heading": "Worked Example 10 - Boundary-condition rejection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a cubic vacuum cavity of side <span class=\"fl-inline\">a</span> let <span class=\"fl-inline\">k=\\pi/a</span>. A trial electric phasor has just one component <span class=\"fl-inline\">E_x=E_0\\cos(kx)\\sin(ky)\\sin(kz)</span>. Check the walls and the divergence. Can a second component repair the field?</p><p><b>Solution.</b> The component is normal to the <span class=\"fl-inline\">x</span> walls and vanishes at the <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> walls. It satisfies the conductor condition and the scalar Helmholtz equation with squared wave number <span class=\"fl-inline\">3k^2</span>. But</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=-kE_0\\sin(kx)\\sin(ky)\\sin(kz).</span><p>This is nonzero at the center, contradicting Gauss' law in the empty interior. Add a component whose <span class=\"fl-inline\">y</span> derivative cancels that term.</p><span class=\"fl-display\">E_y=-E_0\\sin(kx)\\cos(ky)\\sin(kz).</span><p>It has the same eigenvalue and vanishes wherever it is tangential. The new divergence is zero.</p><p><b>Check.</b> With <span class=\"fl-inline\">e^{-i\\omega t}</span> time dependence set <span class=\"fl-inline\">\\mathbf B=(\\nabla\\times\\mathbf E)/(i\\omega)</span>. The identity <span class=\"fl-inline\">\\nabla\\times\\nabla\\times\\mathbf E=-\\nabla^2\\mathbf E</span> now applies because the divergence vanishes. It gives the other vacuum curl law when <span class=\"fl-inline\">\\omega=c\\sqrt3\\,k</span>.</p>",
    "heading": "Worked Example 11 - Divergence audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two <span class=\"fl-inline\">z</span>-polarized electric patterns in a cubic cavity have indices <span class=\"fl-inline\">(2,1,0)</span> and <span class=\"fl-inline\">(1,2,0)</span>. Explain the degeneracy and predict which pattern has the lower frequency when only the <span class=\"fl-inline\">x</span> dimension is lengthened.</p><p><b>Solution.</b> Each field is proportional to <span class=\"fl-inline\">\\sin(m\\pi x/a)\\sin(n\\pi y/b)</span>, with no <span class=\"fl-inline\">z</span> dependence. For <span class=\"fl-inline\">a=b</span> the two squared wave numbers are both <span class=\"fl-inline\">5\\pi^2/a^2</span>. The patterns have different nodal planes but share frequency <span class=\"fl-inline\">c\\sqrt5/(2a)</span>.</p><p><b>Perturbation.</b> Keep <span class=\"fl-inline\">b</span> fixed and make <span class=\"fl-inline\">a&gt;b</span>. Squaring and subtracting the frequencies gives</p><span class=\"fl-display\">f_{210}^2-f_{120}^2=\\frac{3c^2}{4}\\left(\\frac1{a^2}-\\frac1{b^2}\\right).</span><p>The difference is negative. The pattern with two half waves along <span class=\"fl-inline\">x</span> shifts down more because more of its squared wave number came from that direction.</p><p><b>Check.</b> Restoring <span class=\"fl-inline\">a=b</span> removes the splitting. Measuring frequency alone then cannot distinguish the two spatial patterns.</p>",
    "heading": "Worked Example 12 - Mode degeneracy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two source-free modes of a closed, perfectly conducting cavity have different positive frequencies <span class=\"fl-inline\">\\omega_1</span> and <span class=\"fl-inline\">\\omega_2</span>. The filling is lossless, with real, positive, frequency-independent <span class=\"fl-inline\">\\epsilon</span> and <span class=\"fl-inline\">\\mu</span>. Why do their electric energies add without an integrated cross term?</p><p><b>Solution.</b> Each electric mode satisfies</p><span class=\"fl-display\">\\nabla\\times(\\mu^{-1}\\nabla\\times\\mathbf E_j)</span><span class=\"fl-display\">=\\omega_j^2\\epsilon\\mathbf E_j.</span><p>Multiply the second mode's equation by <span class=\"fl-inline\">\\mathbf E_1^*</span> using a dot product and integrate. Moving the outer curl onto <span class=\"fl-inline\">\\mathbf E_1^*</span> by integration by parts gives no surface term because the tangential electric field vanishes. Define</p><span class=\"fl-display\">S=\\int_V\\epsilon\\mathbf E_1^*\\cdot\\mathbf E_2\\,dV.</span><p>The integrated left side is the overlap of the two curls weighted by <span class=\"fl-inline\">1/\\mu</span>. Using the conjugated first equation to evaluate that same overlap gives <span class=\"fl-inline\">\\omega_1^2S</span>, while the second equation gives <span class=\"fl-inline\">\\omega_2^2S</span>. Hence</p><span class=\"fl-display\">(\\omega_2^2-\\omega_1^2)S=0.</span><p>The frequencies differ, so <span class=\"fl-inline\">S=0</span>. The curl overlap also vanishes, giving the corresponding magnetic orthogonality through Faraday's law.</p><p><b>Check.</b> At a particular point the fields may interfere. It is the volume integral of the cross term that vanishes. At equal frequencies the subtraction proves no such result, though one can choose an orthogonal basis. Losses or open ports can invalidate the boundary argument.</p>",
    "heading": "Worked Example 13 - Mode orthogonality",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A single standing mode in an ideal cavity starts with all energy <span class=\"fl-inline\">U_0</span> in the electric field. Find both field energies at <span class=\"fl-inline\">T/8</span>, <span class=\"fl-inline\">T/4</span> and <span class=\"fl-inline\">T/2</span> for period <span class=\"fl-inline\">T</span>. What changes with weak wall loss?</p><p><b>Solution.</b> Choose the electric amplitude proportional to <span class=\"fl-inline\">\\cos\\omega t</span>. Faraday's law gives a magnetic amplitude proportional to <span class=\"fl-inline\">\\sin\\omega t</span> because the initial magnetic field is zero. The integrated energies depend on the squares of these amplitudes. Conservation fixes the peak of each at <span class=\"fl-inline\">U_0</span>.</p><span class=\"fl-display\">U_E=U_0\\cos^2(\\omega t),\\qquad</span><span class=\"fl-display\">U_B=U_0\\sin^2(\\omega t).</span><p>At <span class=\"fl-inline\">T/8</span> each stores half the energy. At <span class=\"fl-inline\">T/4</span> all the energy is magnetic. At <span class=\"fl-inline\">T/2</span> it is electric again, with the electric field reversed.</p><p><b>Check.</b> The sum stays <span class=\"fl-inline\">U_0</span> even though energy moves between the two forms twice per cycle. With weak loss and constant quality factor <span class=\"fl-inline\">Q</span>, the cycle-averaged total obeys <span class=\"fl-inline\">dU/dt=-\\omega U/Q</span>. Its envelope decays as <span class=\"fl-inline\">U_0e^{-\\omega t/Q}</span>.</p>",
    "heading": "Worked Example 14 - Electric-magnetic exchange",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a resistor look inductive at high frequency?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Current in the leads and return path creates magnetic flux. The extra voltage <span class=\"fl-inline\">L_s\\,di/dt</span> gives the impedance a positive imaginary part <span class=\"fl-inline\">i\\omega L_s</span> for the <span class=\"fl-inline\">e^{i\\omega t}</span> convention. The resistor can still dissipate ordinary Joule heat while its terminal voltage leads the current.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does capacitor self-resonance mean physically?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At series resonance <span class=\"fl-inline\">\\omega L_s=1/(\\omega C)</span>. The inductive and capacitive voltages have equal magnitudes and opposite phases, leaving a purely resistive terminal drop. Electric and magnetic energy can still be exchanged inside the component.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a cavity a resonator without a discrete coil?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The fields store energy throughout the cavity. A changing electric field accompanies a circulating magnetic field and a changing magnetic field induces an electric field. The conducting walls select standing patterns, so each allowed pattern can exchange electric and magnetic energy periodically without a separate coil.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a scalar standing wave that vanishes on walls automatically define a Maxwell mode?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A scalar standing wave supplies only a spatial factor. In an empty cavity the electric field must also have zero divergence and zero tangential components on every conducting wall. Faraday's law must then give a magnetic field consistent with the other curl law at the same frequency.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does mode degeneracy mean?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Two linearly independent modes can have the same frequency. For example, swapping the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> indices of a mode in a cube can move its nodal planes while leaving the sum of squared wave numbers unchanged. Distorting the cube can split that frequency.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is high Q associated with narrow bandwidth?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A large <span class=\"fl-inline\">Q</span> means a small fraction of stored energy is lost per cycle. A drive can build a large coherent response over many cycles only if it remains close to resonance. For an isolated weakly damped mode the half-power width is <span class=\"fl-inline\">\\Delta\\omega\\approx\\omega_0/Q</span>. Doubling <span class=\"fl-inline\">Q</span> halves that width at fixed <span class=\"fl-inline\">\\omega_0</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do amplitude and energy ringdown times differ?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> If a field amplitude falls as <span class=\"fl-inline\">e^{-t/\\tau_A}</span>, its squared magnitude falls as <span class=\"fl-inline\">e^{-2t/\\tau_A}</span>. Energy is quadratic in the fields, so its decay time is <span class=\"fl-inline\">\\tau_U=\\tau_A/2</span>. Compare equal fractions of the two envelopes to measure these times.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes an equivalent LC description useful but limited?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Near one isolated resonance a circuit with <span class=\"fl-inline\">1/\\sqrt{LC}=\\omega_0</span> reproduces the oscillator frequency. Coupling and loss parameters can also match the port response. Those measurements alone cannot locate a nodal plane or predict the frequencies of other spatial modes.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>A real component is not its schematic symbol at every frequency. Parasitics are geometric field storage, not arbitrary corrections. A capacitor above self-resonance need not remain capacitive, and zero terminal reactance does not mean zero internal energy. A cavity mode must satisfy all vector Maxwell equations and every boundary, not merely a scalar sine condition. Not every integer triple belongs to every polarization family. Frequency does not uniquely identify a degenerate pattern. Quality factor is stored energy divided by loss per radian, not peak height alone; loaded and unloaded Q differ, and energy decays twice as fast in the exponent as field amplitude.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Finite geometry gives every circuit element resistance, electric storage, magnetic storage, propagation, and sometimes radiation. A practical capacitor first behaves capacitively, then reaches an LC self-resonance, and later requires a distributed field model. Conducting walls create cavity standing waves by forcing tangential electric field to vanish. Separation of variables quantizes wave-number components, while Maxwell constraints select valid vector modes and their degeneracies. One isolated mode behaves like a damped LC oscillator: electric and magnetic energies exchange, loss produces exponential ringdown, and high Q produces narrow bandwidth. Couplers, probes, materials, and wall conductivity turn these ideas into measurable resonance spectra.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">Z_\\mathrm{real}(\\omega )=R_\\mathrm{loss}(\\omega )+iX(\\omega ),\\quad\\delta =\\sqrt{\\frac2{\\mu \\sigma \\omega }}</span>",
    "heading": "23-1 Real circuit elements"
   },
   {
    "body": "<span class=\"fl-display\">Z(\\omega )\\simeq R_s+i\\omega  L_s+\\frac1{i\\omega  C},\\quad\\omega _\\mathrm{sr}\\simeq\\frac1{\\sqrt{L_sC}}</span>",
    "heading": "23-2 A capacitor at high frequencies"
   },
   {
    "body": "<span class=\"fl-display\">\\nabla ^2\\mathbf E-\\frac1{c^2}\\frac{\\partial ^2\\mathbf E}{\\partial t^2}=\\mathbf 0,\\quad\\mathbf E_\\mathrm{tangent}=\\mathbf 0\\quad\\text{at a perfect conductor}</span>",
    "heading": "23-3 A resonant cavity"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _{mnp}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2+\\left(\\frac{p\\pi}d\\right)^2}</span>",
    "heading": "23-4 Cavity modes"
   },
   {
    "body": "<span class=\"fl-display\">Q=\\frac{\\omega_0  U}{P_\\mathrm{loss}},\\quad\\Delta\\omega \\simeq\\frac{\\omega_0 }Q,\\quad U(t)=U_0e^{-\\omega_0  t/Q}</span>",
    "heading": "23-5 Cavities and resonant circuits"
   },
   {
    "body": "<ul><li><b>parasitic element.</b> Unintended but physical electric storage, magnetic storage, or loss associated with component geometry.</li><li><b>skin depth.</b> The characteristic penetration distance of an alternating field into a conductor.</li><li><b>self-resonance.</b> A frequency where a component's electric and magnetic terminal reactances cancel.</li><li><b>distributed model.</b> A description in which voltage, current, or fields vary significantly with position.</li><li><b>perfect conductor.</b> An ideal boundary with zero tangential electric field.</li><li><b>cavity resonator.</b> A bounded region that supports discrete standing electromagnetic fields.</li><li><b>mode.</b> A complete spatial field eigenpattern with a corresponding frequency.</li><li><b>mode index.</b> An integer counting spatial variation along a coordinate.</li><li><b>TE mode.</b> A mode with no electric-field component along the chosen classification axis.</li><li><b>TM mode.</b> A mode with no magnetic-field component along the chosen classification axis.</li><li><b>degeneracy.</b> Equality of eigenfrequency for distinct field patterns.</li><li><b>orthogonality.</b> Vanishing modal overlap under the appropriate energy inner product.</li><li><b>quality factor.</b> Angular frequency times stored energy divided by average loss power.</li><li><b>ringdown.</b> Free decay of stored mode energy after the drive is removed.</li><li><b>loaded Q.</b> Quality factor including internal loss and energy extracted through external ports.</li><li><b>electric antinode.</b> A location where a mode's electric-field amplitude is locally large.</li><li><b>equivalent resonant circuit.</b> A lumped oscillator model of one normalized cavity mode at a specified port.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
