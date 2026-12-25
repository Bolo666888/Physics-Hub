Feynman.add('3-14', 'lessons', [
 {
  "id": "1",
  "title": "Electrons and holes in semiconductors",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a nearly full valence band and a nearly empty conduction band both carry current?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. How can a nearly full valence band and a nearly empty conduction band both carry current? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">\\sigma =e(n\\mu _n+p\\mu _p),\\quad\\mu _n=\\frac{e\\tau _n}{m_n^*},\\quad\\mu _p=\\frac{e\\tau _p}{m_p^*}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A filled band has zero net current because occupied states occur in velocity-cancelling pairs and Pauli exclusion prevents a weak field from shifting electrons into already occupied neighbors. Thermal excitation across the gap creates one conduction electron and one missing valence electron. Relative to the filled-band reference, the missing negative-charge contribution behaves as a positive hole. Under an electric field, electron and hole conventional currents point in the same direction even though their particle drift velocities and charges differ. Adding the two drift contributions gives the conductivity formula. Effective masses and collision times are band- and material-dependent. The conductivity formula can be audited at the level of current density. Electrons drift opposite <b><i>E</i></b>, but their charge is negative, so <b><i>j</i></b><i><sub>n</sub>=enμ<sub>n</sub></i> <b><i>E</i></b>. Holes drift with <b><i>E</i></b> and give <b><i>j</i></b><i><sub>p</sub>=epμ<sub>p</sub></i> <b><i>E</i></b>. The terms therefore add. For a uniform bar, <i>I=jS</i> and <i>V=EL</i>, yielding <i>R=L/(σ S)</i>. A nearly full band should instead be evaluated relative to its completely filled reference: deleting one electron removes its charge-current contribution, which is exactly reproduced by a positive hole with the opposite crystal momentum. This reference-state construction, rather than a claim about a literal positive particle, fixes the signs consistently. A useful microscopic check starts from the band current <b><i>j</i></b> <i>=-eΣ</i> <b><i><sub>k</sub></i></b> <i>f(</i> <b><i>k</i></b> <i>)</i> <b><i>v</i></b> <i>(</i> <b><i>k</i></b> <i>)/V</i>. In an equilibrium crystal with time-reversal symmetry, <i>E(</i> <b><i>k</i></b> <i>)=E(-</i> <b><i>k</i></b> <i>)</i> while <b><i>v</i></b> <i>(-</i> <b><i>k</i></b> <i>)=-</i> <b><i>v</i></b> <i>(</i> <b><i>k</i></b> <i>)</i>; equally occupied pairs cancel. For a completely filled band the cancellation is exact over the entire Brillouin zone. If the state at <b><i>k</i></b><i><sub>e</sub></i> is removed, the new current is the negative of that electron's former contribution. Calling the vacancy a hole with charge <i>+e</i>, wave vector <b><i>k</i></b><i><sub>h</sub>=-</i> <b><i>k</i></b><i><sub>e</sub></i>, and the corresponding hole velocity reproduces that change without summing every remaining electron. Near a parabolic band edge, an electric force changes crystal wave vector according to ℏ<i>(d(</i> <b><i>k</i></b> <i>)/dt)=q</i> <b><i>E</i></b>. During a mean relaxation time <i>τ</i>, the mean drift speed is <i>|q|τ E/m<sup>*</sup></i>, leading to <i>μ=|q|τ/m<sup>*</sup></i>. Density and mobility play distinct roles: doubling a carrier population doubles its conductivity term only if its mobility is unchanged. Heating often raises thermally generated density while increasing phonon scattering and lowering mobility, so the net resistivity trend must be calculated rather than inferred from either factor alone. The low-field model also presumes that the drift speed remains far below characteristic band velocities; velocity saturation makes current sublinear at large fields.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Semiconductor transport is sparse-carrier transport on top of inert filled bands. Electron and hole language avoids tracking almost every valence electron individually.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A full band must give zero current. Conductivity must be nonnegative and have inverse-resistivity units. Turning off either density removes only that carrier's term, and reversing the electric field reverses current without changing <i>σ</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The Drude-like mobility formula assumes weak fields, well-defined quasiparticles, and a mean relaxation time. Degeneracy, velocity saturation, ballistic motion, or nonlocal transport require more complete models.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A hole is not a free positron in the lattice; it is an unoccupied valence-band state with positive response relative to the filled reference.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Resistivity control, photoconductivity, thermally activated transport, and electron-hole devices begin with the two-carrier conductivity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-05-21.webp\" alt=\"Band Carriers · conduction band · valence band · e · hole · excitation creates a mobile conduction electron and a mobile missing valence electron\"></button><figcaption>A small population of conduction electrons and valence holes carries current around inert filled bands.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A short light pulse creates electron-hole pairs in a uniform sample. Immediately afterward the conductivity has increased by <span class=\"fl-inline\">3.2\\,\\mathrm{S/m}</span>. Estimate the added pair density if the electron and hole mobilities are 0.14 and <span class=\"fl-inline\">0.060\\,\\mathrm{m^2/(V\\,s)}</span>. Assume both mobilities stay fixed.</p><p>Each pair adds one electron and one hole. Their drift velocities have opposite signs, but the opposite charges make the two conventional currents point in the same direction. Thus</p><span class=\"fl-display\">\\Delta\\sigma=e\\,\\Delta n(\\mu_n+\\mu_p).</span><p>With <span class=\"fl-inline\">e\\simeq1.60\\times10^{-19}</span> C the added density is <span class=\"fl-inline\">3.2/[1.60\\times10^{-19}(0.20)]=10^{20}\\,\\mathrm{m^{-3}}</span>. Counting only the electron contribution would overestimate the required number of pairs.</p>",
    "heading": "Worked example - Measuring excess carriers with a light pulse",
    "kind": "example"
   },
   {
    "body": "<p>If every excess pair has the same constant probability per unit time of recombination and the excess conductivity halves in 5 microseconds, what excess conductivity remains after 15 microseconds?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With fixed mobilities the excess conductivity follows the excess density. Three half-lives reduce the initial increase by a factor of eight to <span class=\"fl-inline\">0.40\\,\\mathrm{S/m}</span>. The original dark conductivity must be added to obtain the total.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Impure semiconductors",
  "page": 5,
  "groups": [
   {
    "body": "<p>How can a small density of donor or acceptor atoms control majority carriers while equilibrium still requires minority carriers?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. How can a small density of donor or acceptor atoms control majority carriers while equilibrium still requires minority carriers? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">np=n_i^2(T),\\quad n+N_A^-=p+N_D^+,\\quad n_i\\propto T^{3/2}e^{-E_g/(2kT)}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A donor has a weakly bound extra electron and, when ionized, leaves a positively charged fixed ion while supplying a conduction electron. An acceptor captures a valence electron and leaves a mobile hole plus a negatively charged fixed ion. Thermal equilibrium fixes the electron-hole product primarily through the energy gap and temperature; doping shifts the balance but does not abolish the minority carrier. Charge neutrality supplies the second equation. In a fully ionized n-type sample with <i>N<sub>D</sub>&gt;&gt; n<sub>i</sub></i>, <i>n≈ N<sub>D</sub></i> and <i>p≈ n<sub>i</sub><sup>2</sup>/N<sub>D</sub></i>. The p-type result follows by exchange. For a fully ionized donor-only crystal, eliminate <i>p</i> from <i>n-p=N<sub>D</sub></i> and <i>np=n<sub>i</sub><sup>2</sup></i>. The physical root is <i>n=[N<sub>D</sub>+√(N<sub>D</sub><sup>2</sup>+4n<sub>i</sub><sup>2</sup>)]/2</i>; the other quadratic root is negative and cannot be a density. Then <i>p=n<sub>i</sub><sup>2</sup>/n</i>. The exact result continuously connects the intrinsic regime to <i>n≈ N<sub>D</sub></i>, <i>p≈ n<sub>i</sub><sup>2</sup>/N<sub>D</sub></i> when <i>N<sub>D</sub>&gt;&gt; n<sub>i</sub></i>. With compensation, replace <i>N<sub>D</sub></i> by the signed net ionized density only after writing the full neutrality equation. Freeze-out requires the donor occupation fraction as another unknown, and degeneracy requires Fermi-Dirac rather than Boltzmann statistics. Donor and acceptor labels describe electron transfer relative to the host bands. An ionized donor has released an electron and therefore carries fixed charge <i>+e</i>; an ionized acceptor has captured an electron and carries fixed charge <i>-e</i>. For uniform material the complete neutrality statement is <i>p+N<sub>D</sub><sup>+</sup>=n+N<sub>A</sub><sup>−</sup></i>, not merely <i>n=p</i>. Together with <i>np=n<sub>i</sub><sup>2</sup></i>, it determines both mobile populations once ionization states are known. In a compensated sample define <i>D=N<sub>D</sub><sup>+</sup>-N<sub>A</sub><sup>−</sup></i>. Then <i>n-p=D</i> and the physical roots are <i>n=[D+√(D<sup>2</sup>+4n<sub>i</sub><sup>2</sup>)]/2</i>, <i>p=[-D+√(D<sup>2</sup>+4n<sub>i</sub><sup>2</sup>)]/2</i>; both remain nonnegative for either sign of <i>D</i>. This exact form avoids switching formulas by hand at compensation. At very low temperature, incomplete ionization produces freeze-out and <i>N<sub>D</sub><sup>+</sup></i> or <i>N<sub>A</sub><sup>−</sup></i> must be obtained from occupation probabilities. In the intermediate extrinsic interval, the majority population is approximately the net ionized dopant density. At high temperature, intrinsic pair creation can overwhelm doping so <i>n≈ p≈ n<sub>i</sub></i>. The simplified law <i>n<sub>i</sub> ∝ T<sup>3/2</sup></i><span class=\"fl-inline\">e^{-E_g /(2kT)}</span> explains why the intrinsic crossover is steep. A plot of <i>ln(n<sub>i</sub>/T<sup>3/2</sup>)</i> against <i>1/T</i> has slope <i>-E<sub>g</sub>/(2k)</i> when the gap and effective densities may be treated as constant. Degenerate carrier populations, band-gap narrowing, and spatially varying electrostatic potential invalidate that dilute, uniform treatment.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Doping changes carrier populations by many orders of magnitude without requiring a comparable density of mobile impurity atoms. Fixed ionized dopants balance mobile charge in the bulk.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check neutrality, units of density, the intrinsic limit <i>n=p=n<sub>i</sub></i>, and the inverse response of minority density when majority density rises at fixed temperature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Incomplete ionization, degenerate doping, band-gap narrowing, compensation, and nonuniform electrostatics require extensions beyond the simple mass-action and full-ionization approximation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An n-type semiconductor is not negatively charged overall; positive donor ions balance its excess mobile electrons.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Doping profiles set resistivity, junction fields, contact behavior, sensor response, and transistor terminal roles.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-07-15.webp\" alt=\"Doping Mass Action · donor doping · n-type: electrons · acceptor doping · p-type: holes · equilibrium · n times p fixed · doping shifts carrier balance while thermal generation and recombination set the product\"></button><figcaption>Donors and acceptors shift majority populations while neutrality and mass action retain minority carriers.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A nondegenerate semiconductor has fully ionized donor and acceptor concentrations of <span class=\"fl-inline\">5.0\\times10^{15}</span> and <span class=\"fl-inline\">4.8\\times10^{15}\\,\\mathrm{cm^{-3}}</span>. At this temperature <span class=\"fl-inline\">n_i=10^{10}\\,\\mathrm{cm^{-3}}</span>. Estimate both carrier densities in thermal equilibrium.</p><p>Charge neutrality fixes the difference, while the mass-action law fixes the product.</p><span class=\"fl-display\">n-p=2.0\\times10^{14}\\,\\mathrm{cm^{-3}},\\qquad np=n_i^2.</span><p>The difference greatly exceeds <span class=\"fl-inline\">n_i</span>, so take <span class=\"fl-inline\">n\\simeq2.0\\times10^{14}\\,\\mathrm{cm^{-3}}</span>. The minority density follows.</p><span class=\"fl-display\">p=\\frac{10^{20}}{2.0\\times10^{14}}=5.0\\times10^5\\,\\mathrm{cm^{-3}}.</span><p>The resulting small <span class=\"fl-inline\">p/n</span> confirms the approximation. Using the donor concentration alone would miss most of the compensation.</p>",
    "heading": "Worked example - When two dopants almost compensate",
    "kind": "example"
   },
   {
    "body": "<p>If donors and acceptors were exactly equal and still fully ionized, what would neutrality and mass action predict? Would the mobility have to equal that of an undoped crystal?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Neutrality gives <span class=\"fl-inline\">n=p</span> and mass action gives <span class=\"fl-inline\">n=p=n_i</span>. Charged impurities are still present and can scatter carriers. Matching equilibrium concentrations does not require matching the mobilities or the conductivity.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The Hall effect",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do a magnetic field and transverse voltage reveal the sign and density of the dominant mobile carrier?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. How do a magnetic field and transverse voltage reveal the sign and density of the dominant mobile carrier? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=\\mathbf 0,\\quad R_H=\\frac{E_H}{jB}=\\frac1{qN}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Drive a longitudinal current through a sample and apply a perpendicular magnetic field. Moving carriers are deflected sideways until accumulated surface charge creates a transverse Hall field that cancels the magnetic force. With a consistent orientation, <b><i>E</i></b><i><sub>H</sub>=-</i> <b><i>v</i></b><i><sub>d</sub>×</i> <b><i>B</i></b>. Since current density is <b><i>j</i></b> <i>=Nq</i> <b><i>v</i></b><i><sub>d</sub></i>, their ratio gives the single-carrier Hall coefficient. Its sign identifies q: negative for electron-dominated conduction and positive for hole-dominated conduction. Its magnitude gives carrier density only within the one-carrier approximation. With both carrier types, mobilities weight the result. The elementary Hall inversion assumes one carrier type. In the weak-field two-carrier model, <i>R<sub>H</sub>=(pμ<sub>p</sub><sup>2</sup>-nμ<sub>n</sub> <sup>2</sup>)/[e(pμ<sub>p</sub>+nμ<sub>n</sub>)<sup>2</sup>]</i>. The squared mobilities show why the Hall sign can follow the more mobile minority population rather than the more numerous population. Meanwhile <i>σ=e(nμ<sub>n</sub>+pμ<sub>p</sub>)</i>. Measuring both quantities therefore provides two constraints but not four independent carrier parameters. Antisymmetrizing the transverse voltage, <i>[V<sub>H</sub>(B)-V<sub>H</sub>(-B)]/2</i>, removes the even-in-field longitudinal pickup caused by imperfect contacts. Reversing the current provides a second sign check tied to the declared geometry. To fix the Hall sign without memorization, first declare axes. Let conventional current be along <i>+x</i> and magnetic field along <i>+z</i>. Write the actual carrier drift as <b><i>v</i></b><i><sub>d</sub>=</i> <b><i>j</i></b> <i>/(Nq)</i>; this automatically reverses the electron drift relative to conventional current. At steady state the transverse force vanishes, <i>q(</i> <b><i>E</i></b><i><sub>H</sub>+</i> <b><i>v</i></b><i><sub>d</sub>×</i> <b><i>B</i></b> <i>)=0</i>. Hence <i>E<sub>y</sub>=R<sub>H</sub>j<sub>x</sub>B<sub>z</sub></i> with <i>R<sub>H</sub>=1/(qN)</i> for one carrier type. The sign of the measured terminal voltage then follows from the declared positive <i>y</i> contact, and electron and hole cases emerge from the same cross product. Dimensional analysis gives <i>[R<sub>H</sub>]=m<sup>3</sup>/C</i> in SI, so <i>N=1/(e|R<sub>H</sub>|)</i>. Combining this with <i>σ=eNμ</i> gives <i>μ=σ|R<sub>H</sub>|</i>, whose units are <i>m<sup>2</sup>/(V s)</i>. With electrons and holes together, solving their transverse force responses yields <i>R<sub>H</sub>=(pμ<sub>p</sub><sup>2</sup>-nμ<sub>n</sub><sup>2</sup>)/[e(pμ<sub>p</sub>+nμ<sub>n</sub>)<sup>2</sup>]</i> in the weak-field approximation. The mobility squares explain why Hall polarity identifies the weighted dominant response, not necessarily the numerically larger population. Experimentally, reverse <i>B</i>, reverse current, and reverse both. The true Hall signal is odd under either single reversal and unchanged when both reverse. Taking the odd-in-field component suppresses the longitudinal voltage mixed in by imperfect contact alignment; strong fields or several anisotropic bands require a conductivity-tensor analysis instead of the scalar formula.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Hall effect separates carrier sign from conventional current direction and provides a direct density diagnostic that ordinary longitudinal resistance cannot supply alone.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Reverse <i>B</i> or current and the Hall voltage must reverse; reverse both and it must retain sign. Check <i>R<sub>H</sub></i> units and verify that larger density gives smaller magnitude.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Contact misalignment, magnetoresistance, several bands, unequal electron-hole mobilities, and strong magnetic fields complicate the elementary formula.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The Hall voltage sign must be determined from a full cross-product and terminal convention, not memorized without geometry.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hall probes, carrier-density measurements, magnetic sensors, and semiconductor type identification use transverse force balance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-09-14.webp\" alt=\"Hall Effect · B · + + + + + + · transverse Hall voltage reveals the dominant carrier sign · force balance connects the Hall field to density when one carrier type dominates\"></button><figcaption>Transverse magnetic deflection and surface charge reveal dominant carrier sign and density.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A thin rectangular sample carries 10 mA. At <span class=\"fl-inline\">B=+0.50</span> T the transverse voltmeter reads <span class=\"fl-inline\">-2.6</span> mV, and at <span class=\"fl-inline\">B=-0.50</span> T it reads <span class=\"fl-inline\">+3.4</span> mV. The sample thickness along the field is 0.20 mm. Separate the Hall signal from a field-even contact offset.</p><p>Use the convention <span class=\"fl-inline\">V_H=R_H IB/t</span>. The half-difference removes any common offset and the half-sum isolates it.</p><span class=\"fl-display\">V_H(+B)=\\frac{-2.6-3.4}{2}\\,\\mathrm{mV}=-3.0\\,\\mathrm{mV}.</span><p>The offset is <span class=\"fl-inline\">+0.40</span> mV. Substitute the corrected value.</p><span class=\"fl-display\">\\begin{aligned}R_H&amp;=\\frac{(-0.0030)(0.00020)}{0.010\\times0.50}\\\\&amp;=-1.2\\times10^{-4}\\,\\mathrm{m^3/C}.\\end{aligned}</span><p>The sign indicates electron conduction within the single-carrier model.</p>",
    "heading": "Worked example - Removing a voltage offset by reversing the field",
    "kind": "example"
   },
   {
    "body": "<p>The longitudinal conductivity is <span class=\"fl-inline\">800\\,\\mathrm{S/m}</span>. What mobility does this Hall coefficient imply in the same single-carrier approximation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For one carrier type <span class=\"fl-inline\">\\sigma=eN\\mu</span> and <span class=\"fl-inline\">|R_H|=1/(eN)</span>. Multiplying gives <span class=\"fl-inline\">\\mu=\\sigma|R_H|=0.096\\,\\mathrm{m^2/(V\\,s)}</span>. Strong two-carrier conduction would require a different interpretation.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Semiconductor junctions",
  "page": 9,
  "groups": [
   {
    "body": "<p>What equilibrium field appears when p-type and n-type material are joined, and why does it stop unlimited diffusion?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. What equilibrium field appears when p-type and n-type material are joined, and why does it stop unlimited diffusion? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">V_\\mathrm{bi}=\\frac{kT}e\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right),\\quad N_Ax_p=N_Dx_n</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Immediately after contact, majority electrons diffuse from n to p and majority holes diffuse from p to n, where they recombine. They leave behind immobile positive donor ions on the n side and negative acceptor ions on the p side. This depleted space charge creates an electric field directed from positive donors toward negative acceptors and a potential barrier opposing further majority diffusion. Equilibrium occurs when drift and diffusion currents cancel and one electrochemical potential is constant. Under full ionization and nondegenerate statistics, the carrier-density ratios give the built-in potential. Charge neutrality of the depletion layer gives the width relation shown. Within the abrupt depletion approximation, Poisson's equation is <i>dE/dx=ρ/ε</i>, with <i>ρ=-eN<sub>A</sub></i> on the depleted p side and <i>ρ=+eN<sub>D</sub></i> on the depleted n side. The field is therefore piecewise linear and vanishes at the neutral edges. Its continuity at the junction gives <i>N<sub>A</sub>x<sub>p</sub>=N<sub>D</sub>x<sub>n</sub></i>, the same relation obtained from total charge neutrality. Integrating <i>-E</i> gives the potential drop. Under an added reverse voltage <i>V<sub>R</sub></i>, the total width grows roughly as the square root of <i>V<sub>bi</sub>+V<sub>R</sub></i>, while the depletion capacitance per area <i>C'/A=ε/W</i> falls. These linked charge, field, voltage, and capacitance predictions form a stringent model audit. The built-in potential can be derived from equilibrium carrier ratios rather than treated as an added battery. Far from an abrupt junction, full ionization gives <i>p<sub>p</sub>≈ N<sub>A</sub></i> on the p side and <i>n<sub>n</sub>≈ N<sub>D</sub></i> on the n side, while mass action gives <i>n<sub>p</sub>=n<sub>i</sub><sup>2</sup>/N<sub>A</sub></i> and <i>p<sub>n</sub>=n<sub>i</sub><sup>2</sup>/N<sub>D</sub></i>. Boltzmann statistics relate the density change across an electrostatic potential change, and combining the two sides yields <i>eV<sub>bi</sub>=kTln(N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub><sup>2</sup>)</i>. The logarithm is dimensionless, and one constant equilibrium electrochemical potential is maintained. Inside the depletion approximation, mobile carriers are neglected compared with exposed dopants. If the metallurgical junction is <i>x=0</i>, then <i>dE/dx=-eN<sub>A</sub>/ε</i> for <i>-x<sub>p</sub>&lt;x&lt;0</i> and <i>dE/dx=eN<sub>D</sub>/ε</i> for <i>0&lt;x&lt;x<sub>n</sub></i>. Zero field at the neutral edges and field continuity imply <i>N<sub>A</sub>x<sub>p</sub>=N<sub>D</sub>x<sub>n</sub></i>. Integrating the triangular field gives <i>V<sub>bi</sub>+V<sub>R</sub>=e(N<sub>A</sub>x<sub>p</sub><sup>2</sup>+N<sub>D</sub>x<sub>n</sub><sup>2</sup>)/(2ε)</i> under reverse bias <i>V<sub>R</sub></i>. Solving with charge balance gives the total width <i>W=[2ε(V<sub>bi</sub>+V<sub>R</sub>)(N<sub>A</sub>+N<sub>D</sub>)/(eN<sub>A</sub>N<sub>D</sub>)]<sup>1/2</sup></i>. Thus the lightly doped side contains most of the width and the depletion capacitance per unit area, <i>ε/W</i>, decreases with reverse voltage. A real external voltage measurement includes contact potentials, so the internal equilibrium barrier is not freely available as terminal energy.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A junction is a self-consistent redistribution of carriers and electrostatic potential. The equilibrium barrier is real even though an external voltmeter between identical-material ohmic contacts does not simply read the built-in potential.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The total uncovered donor charge must equal total uncovered acceptor charge. At equilibrium net current is zero, not each microscopic drift or diffusion current separately. Higher doping gives the narrower depletion side.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The abrupt-junction, depletion, full-ionization, and Boltzmann approximations omit graded profiles, interface traps, tunneling, high injection, and degeneracy.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Carriers do not disappear leaving a permanently unbalanced bulk; the uncovered fixed ions are confined near the junction and their field limits diffusion.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Solar cells, photodiodes, LEDs, rectifiers, and bipolar transistors all depend on depletion fields and minority-carrier injection.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-11-13.webp\" alt=\"Pn Junction · p region n region · depletion · diffusion leaves fixed ions whose internal electric field opposes further transfer\"></button><figcaption>Diffusion exposes fixed dopants and creates a depletion field and built-in barrier.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An abrupt symmetric junction has built-in potential 0.70 V and equilibrium depletion width <span class=\"fl-inline\">W_0=0.40\\,\\mu\\mathrm m</span>. Estimate its width and peak field at 2.1 V reverse bias using the depletion approximation.</p><p>Fixed ion density makes the field vary linearly on each side. For a symmetric junction its peak is proportional to the half-width. The potential drop is the triangular area under the field magnitude, <span class=\"fl-inline\">V_{\\rm drop}=E_{\\max}W/2</span>, so it scales as <span class=\"fl-inline\">W^2</span>.</p><span class=\"fl-display\">W=W_0\\sqrt{\\frac{0.70+2.1}{0.70}}=0.80\\,\\mu\\mathrm m.</span><p>The maximum field is <span class=\"fl-inline\">2(2.8)/(0.80\\times10^{-6})=7.0\\times10^6</span> V/m. This estimate neglects mobile charge inside the depleted region and assumes no breakdown.</p>",
    "heading": "Worked example - How reverse bias changes the depletion width",
    "kind": "example"
   },
   {
    "body": "<p>The small-signal junction capacitance is approximately <span class=\"fl-inline\">\\epsilon A/W</span> at fixed bias. What happens to it in the change just calculated, and why?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>It halves because the depletion width doubles. A larger separation of the incremental opposite charges requires a greater voltage change to move the same amount of charge, reducing <span class=\"fl-inline\">dQ/dV</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Rectification at a semiconductor junction",
  "page": 11,
  "groups": [
   {
    "body": "<p>Why does changing the applied voltage by only a few thermal voltages produce strongly asymmetric current?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. Why does changing the applied voltage by only a few thermal voltages produce strongly asymmetric current? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">I=I_s(e^{eV/(kT)}-1)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Define positive <i>V</i> as forward bias that lowers the junction barrier for majority carriers. Their minority-carrier concentrations at the depletion edges increase by the Boltzmann factor <i>e<sup>eV/(kT)</sup></i>. Diffusion through the neutral regions and recombination set the scale <i>I<sub>s</sub></i>. Subtracting the equilibrium counterflow gives the ideal diode law. For forward bias of several <i>kT/e</i>, current rises exponentially; for moderate reverse bias the exponential term is negligible and <i>I→-I<sub>s</sub></i>. The law joins continuously at <i>V=0</i>, and its small-signal conductance is the voltage derivative. The ideal diode law contains several useful local consequences. Differentiation gives <i>g<sub>d</sub>=dI/dV=(e/kT)I<sub>s</sub>e<sup>eV/(kT)</sup></i>. In strong forward bias, <i>I&gt;&gt; I<sub>s</sub></i>, so <i>r<sub>d</sub>=g<sub>d</sub><sup>−1</sup>≈ kT/(eI)</i>; this incremental resistance is not the large-signal ratio <i>V/I</i>. A semilog plot has ideal slope <i>e/(kT)</i> only where diffusion dominates and series voltage drop is negligible. In moderate reverse bias the current tends to <i>-I<sub>s</sub></i>, but sufficiently strong fields introduce generation, tunneling, or avalanche multiplication. Illumination superposes a current source, shifting the entire curve and allowing short-circuit current or open-circuit voltage to extract optical response. The diode equation follows from two boundary conditions and a transport problem. Forward voltage lowers the barrier by <i>eV</i>, so the excess minority concentrations at the depletion edges are proportional to <i>e<sup>eV/(kT)</sup>-1</i>. In the neutral regions, diffusion carries these injected minorities away while recombination makes their excess decay over diffusion lengths. Electron injection on one side and hole injection on the other produce positive current terms with the same voltage factor; collecting the material, geometry, and equilibrium-density factors defines <i>I<sub>s</sub></i>. This gives <i>I=I<sub>s</sub>[e<sup>eV/(kT)</sup>-1]</i>. The subtraction is essential: at <i>V=0</i>, the thermally opposed flows cancel and <i>I=0</i>. When <i>eV&gt;&gt; kT</i>, increasing voltage by <i>kT/e</i> multiplies the dominant ideal current by <i>e</i>. When <i>-eV&gt;&gt; kT</i> but breakdown is absent, the exponential is negligible and <i>I≈-I<sub>s</sub></i>; minority generation sustains a small current rather than an absolute open circuit. The local slope is <i>g<sub>d</sub>=(e/kT)(I+I<sub>s</sub>)</i>, so in strong forward bias <i>r<sub>d</sub>≈ kT/(eI)</i>. This differential resistance governs a small perturbation about a bias point and differs from <i>V/I</i>. Low-current depletion recombination changes the ideality slope; high current introduces series resistance, heating, and high-level injection. Reverse fields can eventually produce tunneling or avalanche multiplication, which is a separate regime and cannot be represented by extending the finite saturation current indefinitely.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Rectification comes from the voltage-sensitive injection boundary condition, not from a mechanical one-way valve. Both carrier types contribute to the conventional current.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>V=0</i>, <i>I=0</i>. Forward current has the chosen positive sign; moderate reverse current saturates. The exponent is dimensionless and the tangent conductance is positive.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Series resistance, high-level injection, recombination inside the depletion region, tunneling, heating, and avalanche breakdown alter the ideal law.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Reverse saturation does not mean a reverse-biased junction can tolerate unlimited voltage; breakdown is a distinct high-field regime.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rectifiers, exponential sensors, logarithmic circuits, photovoltaic response, and LED injection use the junction current law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-13-15.webp\" alt=\"Diode Iv · voltage · current · forward rise · reverse leakage · bias changes the barrier asymmetrically, producing rectification\"></button><figcaption>Bias-dependent carrier injection produces exponential forward current and reverse saturation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In the forward exponential region, an ideal diode requires an additional 60 mV to increase its current from 0.10 mA to 1.0 mA. What temperature does the current ratio imply? Assume the same temperature for both readings and negligible series resistance.</p><p>For <span class=\"fl-inline\">I\\gg I_s</span> the diode law reduces to <span class=\"fl-inline\">I\\simeq I_s e^{eV/(k_BT)}</span>. Dividing the readings removes the unknown saturation current.</p><span class=\"fl-display\">\\frac{k_BT}{e}=\\frac{V_2-V_1}{\\ln(I_2/I_1)}=\\frac{60\\,\\mathrm{mV}}{\\ln10}\\simeq26.1\\,\\mathrm{mV}.</span><p>With <span class=\"fl-inline\">k_B/e\\simeq86.2\\,\\mu\\mathrm{V/K}</span>, the inferred temperature is about 302 K. The logarithm acts on the dimensionless current ratio.</p>",
    "heading": "Worked example - Using two currents to infer a junction temperature",
    "kind": "example"
   },
   {
    "body": "<p>If an appreciable series resistance contributes an extra positive voltage drop at the higher current, which way does the inferred temperature shift if that resistance is ignored?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The measured voltage difference contains the extra term <span class=\"fl-inline\">R_s(I_2-I_1)</span>. At fixed current ratio this raises the numerator, so the ideal-diode formula overestimates the temperature. A nonunit ideality factor can also change the inferred slope.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The transistor",
  "page": 13,
  "groups": [
   {
    "body": "<p>How can a small base current or voltage control a much larger collector current in a three-layer semiconductor structure?</p>"
   },
   {
    "body": "<p>Describe extended crystal states by energy bands and describe transport by carrier densities, charges, effective masses, and mean collision times. How can a small base current or voltage control a much larger collector current in a three-layer semiconductor structure? Keep equilibrium population laws distinct from nonequilibrium current laws, and choose one voltage and current sign convention before interpreting a device.</p><span class=\"fl-display\">I_E=I_C+I_B,\\quad\\alpha =\\frac{I_C}{I_E},\\quad\\beta =\\frac{I_C}{I_B}=\\frac\\alpha {1-\\alpha }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Consider a pnp device: a heavily doped p emitter injects holes across a forward-biased emitter-base junction into a thin, lightly doped n base. Most holes cross the base before recombining and are swept into the p collector by the reverse-biased collector-base junction. Only the small recombining fraction must be supplied through the base terminal. Charge conservation gives the current identity. If <i>α</i> is close to one, dividing by the small base fraction <i>1-α</i> produces a large <i>β</i>. An npn transistor follows the same logic with electrons as the injected minority carriers and all polarities reversed. Transistor gain follows from carrier survival and terminal bookkeeping. If a fraction <i>α</i> of emitter current reaches the collector, then the recombining fraction supplies <i>I<sub>B</sub>=(1-α)I<sub>E</sub></i>. Consequently <i>β=I<sub>C</sub>/I<sub>B</sub>=α/(1-α)</i>, so a small change in <i>α</i> near one produces a much larger fractional change in <i>β</i>. A base much thinner than the minority diffusion length promotes collection, but excessive thinning invites punch-through and base-width modulation. Forward-active operation requires the emitter-base junction forward biased and collector-base junction reverse biased. With both junctions forward biased, stored charge and reverse injection place the device in saturation, where the simple gain relation is no longer the complete description. A bipolar transistor uses the minority-carrier profile created by one junction as the input to a second junction. In forward-active pnp operation, the emitter-base junction injects holes into the n base. If the neutral-base width <i>W<sub>B</sub></i> is short compared with the hole diffusion length <i>L<sub>p</sub></i>, only a small fraction recombines before reaching the reverse-biased collector junction. The collector field then sweeps the surviving holes out. Define <i>α=I<sub>C</sub>/I<sub>E</sub></i>; charge conservation gives <i>I<sub>B</sub>=I<sub>E</sub>-I<sub>C</sub>=(1-α)I<sub>E</sub></i>, and therefore <i>β=I<sub>C</sub>/I<sub>B</sub>=α/(1-α)</i>. For example, changing <i>α</i> from <i>0.99</i> to <i>0.98</i> changes <i>β</i> from <i>99</i> to <i>49</i>, illustrating why modest additional recombination sharply reduces common-emitter gain. The base-emitter voltage controls injection exponentially, while the collector supply provides the output energy. No carrier or energy is created by the gain relation. Biases also classify device regimes: cutoff lacks forward emitter injection; forward active combines forward emitter-base and reverse collector-base bias; saturation forward biases both junctions and stores charge; reverse active exchanges the two terminal roles but usually has poorer gain because emitter and collector structures are asymmetric. Finite transit time and junction capacitances limit high-frequency response, while Early effect, leakage, heating, punch-through, and breakdown alter the elementary steady-state picture. The complementary npn analysis follows by exchanging holes with electrons and reversing the voltage polarities consistently.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Amplification is carrier-flow control plus energy supplied by the collector circuit. The transistor does not create charge or energy; a small input controls a larger power flow from a bias source.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Terminal currents obey Kirchhoff's law. <i>α&lt;1</i>, and <i>β</i> grows as <i>α→1</i>. A thick or highly recombining base lowers both gains.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple active-region model omits saturation, cutoff leakage, Early effect, capacitance, finite transit time, heating, and breakdown.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Large current gain is not the claim that one base carrier becomes <i>β</i> collector carriers; it is a ratio of terminal currents in steady state.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Analog amplifiers, digital switches, current sources, and semiconductor logic exploit injection through one junction and collection by the other.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-14T-15-28.webp\" alt=\"Transistor Flow · emitter · injects carriers · thin base · few recombine · collector · captures flow · small base control · a small base signal controls a larger collector current supplied by the external circuit\"></button><figcaption>A thin base passes most injected minority carriers to a reverse-biased collector, enabling gain.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A transistor in its forward-active region has current gain <span class=\"fl-inline\">\\beta=80</span>. Its emitter is grounded and the collector connects through <span class=\"fl-inline\">2.0\\,\\mathrm{k\\Omega}</span> to a 9.0 V supply. The base current rises from 20 to 30 microamperes. Predict the collector voltage change assuming the gain stays fixed.</p><p>The collector current grows from 1.6 to 2.4 mA. The resistor drop therefore grows from 3.2 to 4.8 V. Subtract these drops from the supply.</p><span class=\"fl-display\">V_{C1}=5.8\\,\\mathrm V,\\qquad V_{C2}=4.2\\,\\mathrm V.</span><p>The collector voltage falls by 1.6 V when the base current increases by 10 microamperes. The negative sign comes from observing the supply voltage left after the resistor drop. Both voltages leave room for the assumed operating regime.</p>",
    "heading": "Worked example - Converting a base-current change into an output voltage",
    "kind": "example"
   },
   {
    "body": "<p>Could the same gain rule be extrapolated to a base current of 100 microamperes in this circuit? Use the supply and collector resistance to check.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The rule would require 8.0 mA and a resistor drop of 16 V. Even a collector voltage of zero would allow only <span class=\"fl-inline\">9.0/2000=4.5</span> mA through the resistor. The transistor leaves the forward-active regime and the linear gain approximation fails.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A sample has <span class=\"fl-inline\">n=4.0\\times10^{20}\\,\\mathrm{m^{-3}}</span>, <span class=\"fl-inline\">p=1.0\\times10^{20}\\,\\mathrm{m^{-3}}</span> and mobilities <span class=\"fl-inline\">\\mu_n=0.10</span> and <span class=\"fl-inline\">\\mu_p=0.050</span> in <span class=\"fl-inline\">\\mathrm{m^2/(V\\,s)}</span>. Estimate the conductivity and the fraction of drift current carried by holes. Use <span class=\"fl-inline\">e=1.60\\times10^{-19}\\,\\mathrm C</span>.</p><p><b>Solution.</b> Electron drift is opposite the applied field, but electron charge is negative. Both carrier types therefore contribute conventional current along the field. Their conductivities are</p><span class=\"fl-display\">\\sigma_n=en\\mu_n=6.4\\,\\mathrm{S/m},</span><span class=\"fl-display\">\\sigma_p=ep\\mu_p=0.80\\,\\mathrm{S/m}.</span><p>The sum is <span class=\"fl-inline\">7.2\\,\\mathrm{S/m}</span>. The units follow from charge times density times mobility, giving <span class=\"fl-inline\">\\mathrm{A/(V\\,m)}</span>.</p><p><b>Current check.</b> The two components share the same field, so the hole fraction is <span class=\"fl-inline\">\\sigma_p/(\\sigma_n+\\sigma_p)=0.80/7.2=1/9</span>. A minority species can carry substantial current if its mobility is sufficiently high.</p>",
    "heading": "Worked Example 1 - Two-carrier conductivity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a nondegenerate intrinsic semiconductor take <span class=\"fl-inline\">E_g=1.00\\,\\mathrm{eV}</span> and <span class=\"fl-inline\">k_B=8.62\\times10^{-5}\\,\\mathrm{eV/K}</span>. Estimate the ratio of intrinsic densities at <span class=\"fl-inline\">330\\,\\mathrm K</span> and <span class=\"fl-inline\">300\\,\\mathrm K</span>, holding the effective masses fixed.</p><p><b>Solution.</b> The model gives <span class=\"fl-inline\">n_i(T)=C T^{3/2}e^{-E_g/(2k_BT)}</span>. Take the ratio before evaluating either density. The common prefactor <span class=\"fl-inline\">C</span> cancels.</p><span class=\"fl-display\">\\frac{n_i(T_2)}{n_i(T_1)}=\\left(\\frac{T_2}{T_1}\\right)^{3/2}e^u,</span><span class=\"fl-display\">u=\\frac{E_g}{2k_B}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right).</span><p>Here <span class=\"fl-inline\">u\\simeq1.76</span>, positive for heating. The ratio is about <span class=\"fl-inline\">1.1^{3/2}e^{1.76}\\simeq6.69</span>. A ten percent temperature increase produces a much larger density increase.</p><p><b>Gap check.</b> If the gap varies, replace the exponent by <span class=\"fl-inline\">[E_g(T_1)/T_1-E_g(T_2)/T_2]/(2k_B)</span>. A smaller gap at the higher temperature increases the ratio further for the same initial gap.</p>",
    "heading": "Worked Example 2 - Intrinsic activation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At equilibrium a nondegenerate semiconductor has fully ionized donors of density <span class=\"fl-inline\">N_D</span> and intrinsic density <span class=\"fl-inline\">n_i</span>. Solve for both mobile densities. Then include fully ionized acceptors of density <span class=\"fl-inline\">N_A</span>.</p><p><b>Solution.</b> With donors alone, neutrality requires <span class=\"fl-inline\">n-p=N_D</span>. Substitute <span class=\"fl-inline\">p=n_i^2/n</span> from the equilibrium mass-action law. The resulting quadratic <span class=\"fl-inline\">n^2-N_Dn-n_i^2=0</span> has one positive root,</p><span class=\"fl-display\">n=\\frac{N_D+\\sqrt{N_D^2+4n_i^2}}{2},\\quad p=\\frac{n_i^2}{n}.</span><p>For <span class=\"fl-inline\">N_D\\gg n_i</span> the majority density approaches <span class=\"fl-inline\">N_D</span> and the minority density approaches <span class=\"fl-inline\">n_i^2/N_D</span>. The product remains <span class=\"fl-inline\">n_i^2</span>.</p><p><b>Compensation check.</b> With acceptors, neutrality becomes <span class=\"fl-inline\">n+N_A=p+N_D</span>. Replace <span class=\"fl-inline\">N_D</span> in the quadratic by <span class=\"fl-inline\">N_D-N_A</span>. Equal donor and acceptor densities restore <span class=\"fl-inline\">n=p=n_i</span>. For excess acceptors the roles reverse and holes are the majority carriers.</p>",
    "heading": "Worked Example 3 - Donor-doped neutrality",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A sample carries conventional current along <span class=\"fl-inline\">+x</span> in a field <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B&gt;0</span>. Determine the direction of the Hall field, the sign of the charge accumulated at the negative <span class=\"fl-inline\">y</span> edge and the sign of <span class=\"fl-inline\">R_H=E_y/(j_xB)</span> for electrons and for holes.</p><p><b>Solution.</b> At transverse equilibrium <span class=\"fl-inline\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=0</span>. Electron drift is along <span class=\"fl-inline\">-x</span>, so <span class=\"fl-inline\">\\mathbf v_d\\times\\mathbf B</span> points along <span class=\"fl-inline\">+y</span>. The magnetic force on the negative carriers points toward <span class=\"fl-inline\">-y</span>. Negative charge accumulates there, and the balancing Hall field points toward <span class=\"fl-inline\">-y</span>. Hence <span class=\"fl-inline\">R_H&lt;0</span>.</p><p><b>Holes.</b> Positive carriers drift along <span class=\"fl-inline\">+x</span>. Now <span class=\"fl-inline\">\\mathbf v_d\\times\\mathbf B</span> points toward <span class=\"fl-inline\">-y</span> and positive charge builds up at the negative <span class=\"fl-inline\">y</span> edge. The Hall field points along <span class=\"fl-inline\">+y</span> and <span class=\"fl-inline\">R_H&gt;0</span>.</p><p><b>Check.</b> In both cases <span class=\"fl-inline\">E_y=v_xB</span> and <span class=\"fl-inline\">j_x=qNv_x</span>, giving <span class=\"fl-inline\">R_H=1/(qN)</span>. Reversing <span class=\"fl-inline\">B</span> at fixed current reverses the Hall voltage but leaves the inferred coefficient unchanged.</p>",
    "heading": "Worked Example 4 - Hall sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A sample described by a single carrier type has <span class=\"fl-inline\">R_H=-1.25\\times10^{-3}\\,\\mathrm{m^3/C}</span> and conductivity <span class=\"fl-inline\">\\sigma=80\\,\\mathrm{S/m}</span>. Infer the carrier sign, density and mobility. Use <span class=\"fl-inline\">e=1.60\\times10^{-19}\\,\\mathrm C</span>.</p><p><b>Solution.</b> In the one-carrier model <span class=\"fl-inline\">R_H=1/(qN)</span>. Because the density is positive, the negative coefficient identifies electrons. Use the magnitude only after assigning the sign.</p><span class=\"fl-display\">N=\\frac1{e|R_H|}=5.0\\times10^{21}\\,\\mathrm{m^{-3}}.</span><p>The conductivity is <span class=\"fl-inline\">eN\\mu_n</span>. Substituting the inferred density gives</p><span class=\"fl-display\">\\mu_n=\\sigma|R_H|=0.100\\,\\mathrm{m^2/(V\\,s)}.</span><p><b>Check.</b> Multiplying the three factors <span class=\"fl-inline\">eN\\mu_n</span> recovers <span class=\"fl-inline\">80\\,\\mathrm{S/m}</span>. A larger Hall magnitude would imply a lower density at fixed charge. With both electrons and holes important, a single inverse coefficient does not give either individual density.</p>",
    "heading": "Worked Example 5 - Hall density",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At one temperature a nondegenerate junction has <span class=\"fl-inline\">N_A=10^{16}\\,\\mathrm{cm^{-3}}</span>, <span class=\"fl-inline\">N_D=10^{15}\\,\\mathrm{cm^{-3}}</span>, <span class=\"fl-inline\">n_i=10^{10}\\,\\mathrm{cm^{-3}}</span> and <span class=\"fl-inline\">k_BT/e=25.9\\,\\mathrm{mV}</span>. Calculate its built-in potential and distinguish two assumptions about heating.</p><p><b>Solution.</b> In the neutral regions the electron densities are approximately <span class=\"fl-inline\">N_D</span> and <span class=\"fl-inline\">n_i^2/N_A</span> for complete ionization. Their ratio is the Boltzmann factor for the built-in potential. Thus</p><span class=\"fl-display\">V_{\\rm bi}=\\frac{k_BT}{e}\\ln\\!\\frac{N_AN_D}{n_i^2}</span><span class=\"fl-display\">=(0.0259\\,\\mathrm V)\\ln(10^{11})\\simeq0.656\\,\\mathrm V.</span><p>The density units cancel inside the logarithm. A ratio spanning eleven orders of magnitude gives a voltage below one volt.</p><p><b>Heating check.</b> Artificially holding all three densities fixed makes <span class=\"fl-inline\">V_{\\rm bi}</span> proportional to absolute temperature. In a real temperature scan <span class=\"fl-inline\">n_i</span> changes rapidly, reducing the logarithm as <span class=\"fl-inline\">n_i</span> grows. Recalculate both factors before inferring the voltage trend.</p>",
    "heading": "Worked Example 6 - Built-in potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In an abrupt junction the acceptor density is four times the donor density. A depletion region of total width <span class=\"fl-inline\">W=1.0\\,\\mathrm{\\mu m}</span> spans the interface. Find its penetration into each side and generalize the balance to graded doping.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">x_p</span> and <span class=\"fl-inline\">x_n</span> be positive widths. In the depletion approximation the exposed acceptors are negative and the donors positive. Equal magnitudes of charge per area give <span class=\"fl-inline\">eN_Ax_p=eN_Dx_n</span>. Combining this with <span class=\"fl-inline\">x_p+x_n=W</span> gives</p><span class=\"fl-display\">x_p=\\frac{N_DW}{N_A+N_D},\\quad</span><span class=\"fl-display\">x_n=\\frac{N_AW}{N_A+N_D}.</span><p>The p side contributes <span class=\"fl-inline\">0.20\\,\\mathrm{\\mu m}</span> and the n side <span class=\"fl-inline\">0.80\\,\\mathrm{\\mu m}</span>. The more lightly doped side must extend farther to expose the same charge. Equal densities would divide the width equally.</p><p><b>Graded check.</b> For position-dependent densities replace the uniform products by their integrals, taking <span class=\"fl-inline\">x=0</span> at the junction.</p><span class=\"fl-display\">\\int_{-x_p}^0 N_A(x)\\,dx=\\int_0^{x_n}N_D(x)\\,dx.</span><p>This relation and the measured total width determine the split when the net dopant densities on each side are known.</p>",
    "heading": "Worked Example 7 - Depletion-width partition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Increase the forward voltage of an ideal diode by one thermal voltage <span class=\"fl-inline\">V_T=k_BT/e</span>. By what factor does its current rise? Compare strong forward bias with zero initial bias and with an ideality factor <span class=\"fl-inline\">\\eta</span>.</p><p><b>Solution.</b> At fixed temperature write <span class=\"fl-inline\">x=V/V_T</span>. The exact ideal-diode equation is <span class=\"fl-inline\">I(V)=I_s(e^x-1)</span>. For nonzero initial current the ratio is</p><span class=\"fl-display\">\\frac{I(V+V_T)}{I(V)}=\\frac{e^{x+1}-1}{e^x-1}.</span><p>When <span class=\"fl-inline\">x\\gg1</span>, both subtractions of one are negligible and the ratio approaches Euler's number <span class=\"fl-inline\">\\exp(1)\\approx2.72</span>. Near room temperature the voltage increment is only about <span class=\"fl-inline\">26\\,\\mathrm{mV}</span>.</p><p><b>Limit check.</b> At <span class=\"fl-inline\">V=0</span> the initial current is zero, so the ratio is undefined. The new current is <span class=\"fl-inline\">I_s[\\exp(1)-1]</span>. With exponent <span class=\"fl-inline\">V/(\\eta V_T)</span> the same voltage step gives a strong-forward ratio <span class=\"fl-inline\">\\exp(1/\\eta)</span>.</p>",
    "heading": "Worked Example 8 - Diode thermal scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Differentiate the ideal diode equation to find the incremental resistance. For <span class=\"fl-inline\">V_T=25.9\\,\\mathrm{mV}</span> and forward current <span class=\"fl-inline\">I=2.0\\,\\mathrm{mA}\\gg I_s</span>, find the terminal resistance to small changes if the device also has <span class=\"fl-inline\">5.0\\,\\Omega</span> in series.</p><p><b>Solution.</b> Differentiate at the operating point with temperature fixed.</p><span class=\"fl-display\">g_d=\\frac{dI}{dV}=\\frac{I_s}{V_T}e^{V/V_T}</span><span class=\"fl-display\">=\\frac{I+I_s}{V_T},\\qquad r_d=\\frac{V_T}{I+I_s}.</span><p>At the stated current the junction alone has <span class=\"fl-inline\">r_d\\simeq0.0259/0.0020=12.95\\,\\Omega</span>. The terminal voltage is <span class=\"fl-inline\">V_{\\rm j}+IR_s</span>, so its derivative with respect to current is <span class=\"fl-inline\">r_d+R_s=17.95\\,\\Omega</span>.</p><p><b>Check.</b> Doubling the forward current approximately halves the junction contribution while leaving the series term unchanged. This local ratio of small changes generally differs from the dc ratio <span class=\"fl-inline\">V/I</span>.</p>",
    "heading": "Worked Example 9 - Small-signal diode resistance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a transistor the collector current is <span class=\"fl-inline\">98\\%</span> of the emitter current. Find the base current and common-emitter gain <span class=\"fl-inline\">\\beta</span> for <span class=\"fl-inline\">I_E=5.0\\,\\mathrm{mA}</span>. Recover the common-base gain <span class=\"fl-inline\">\\alpha</span> from <span class=\"fl-inline\">\\beta</span>.</p><p><b>Solution.</b> Use positive terminal-current magnitudes with <span class=\"fl-inline\">I_E=I_C+I_B</span>. Since <span class=\"fl-inline\">\\alpha=I_C/I_E=0.98</span>, the collector carries <span class=\"fl-inline\">4.90\\,\\mathrm{mA}</span> and the base carries <span class=\"fl-inline\">0.10\\,\\mathrm{mA}</span>. Dividing gives</p><span class=\"fl-display\">\\beta=\\frac{I_C}{I_B}=\\frac{\\alpha}{1-\\alpha}=49.</span><p>The gain is large because only a small fraction of emitter current goes to the base.</p><p><b>Inverse check.</b> Rearrange <span class=\"fl-inline\">\\beta(1-\\alpha)=\\alpha</span> to obtain <span class=\"fl-inline\">\\alpha=\\beta/(1+\\beta)=49/50</span>. The currents still add to the supplied <span class=\"fl-inline\">5.0\\,\\mathrm{mA}</span>. No charge is created by the gain.</p>",
    "heading": "Worked Example 10 - Transistor gain conversion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A transistor base of width <span class=\"fl-inline\">W</span> is widened to <span class=\"fl-inline\">2W</span> at fixed minority-carrier diffusion coefficient <span class=\"fl-inline\">D</span> and lifetime <span class=\"fl-inline\">\\tau</span>. Estimate how the transit and recombination scales change. Compare with shortening the lifetime instead.</p><p><b>Solution.</b> For a simple diffusion estimate, <span class=\"fl-inline\">\\langle x^2\\rangle=2Dt</span> gives a traversal scale <span class=\"fl-inline\">t_{\\rm tr}\\sim W^2/(2D)</span>. Doubling <span class=\"fl-inline\">W</span> multiplies this timescale by four. Carriers spend longer in the base and are more likely to recombine before collection. The transport fraction falls, lowering <span class=\"fl-inline\">\\alpha</span> and hence <span class=\"fl-inline\">\\beta=\\alpha/(1-\\alpha)</span> if injection conditions stay fixed.</p><p><b>Lifetime check.</b> The diffusion length is <span class=\"fl-inline\">L=\\sqrt{D\\tau}</span>. Reducing <span class=\"fl-inline\">\\tau</span> by a factor of four halves <span class=\"fl-inline\">L</span>, so <span class=\"fl-inline\">W/L</span> doubles just as it does for a doubled width. Both changes worsen collection. The diffusion estimate sets the scale. A precise gain requires the carrier profile and boundary conditions.</p>",
    "heading": "Worked Example 11 - Base recombination",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does a completely filled band make no small drift current?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A filled ordinary band includes both members of each opposite-velocity pair. A small shift of all occupied wave numbers still fills every available state in the band. The net drift contribution stays zero unless occupations change, for example by creating holes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can an n-type sample be electrically neutral?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. With fully ionized donors and no acceptors the net charge density is <span class=\"fl-inline\">e(p+N_D-n)</span>. Mobile electrons can outnumber mobile holes while the positive charge of the fixed donor ions makes the total zero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are minority carriers never simply set to zero in equilibrium?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In nondegenerate thermal equilibrium <span class=\"fl-inline\">np=n_i^2</span>. For a nonzero intrinsic density and finite majority density the minority density must be nonzero. It can be negligible in the bulk conductivity and still be important for junction current.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does Hall polarity identify?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> After fixing the current direction, field direction and voltage leads, the sign of <span class=\"fl-inline\">E_y/(j_x B_z)</span> identifies the carrier charge in the single-carrier model. Reversing the magnetic field isolates the Hall voltage from a fixed contact offset. Several carrier types complicate the sign interpretation.</p>"
   },
   {
    "body": "<p><b>Question.</b> What stops unlimited diffusion across a p-n junction?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Diffusion uncovers immobile positive donors and negative acceptors. Their electric field drives mobile carriers back across the junction. At equilibrium each species has a drift current equal and opposite to its diffusion current, even though microscopic motion continues.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes a diode rectify?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Forward bias lowers the injection barrier and increases the minority-carrier concentration at the depletion edges exponentially. Reverse bias raises the barrier and leaves a small reverse current in the ideal regime. Equal positive and negative voltages therefore produce very different current magnitudes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why must a transistor base be thin?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A thin base gives injected minority carriers less time to recombine before reaching the collector. With <span class=\"fl-inline\">W</span> small compared with the diffusion length, a larger fraction reaches the collector and less base current is required for the same collector current.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where does amplified output power come from?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The input controls a collector current drawn from the bias supply. A change in this current changes the power delivered to the load. The supply provides that power while the emitter, base and collector currents still obey charge conservation.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Do not call a hole a positron, infer net bulk charge from the n-type or p-type label, set minority density to zero at equilibrium, determine Hall sign without a geometry, assume each equilibrium drift and diffusion current vanishes separately, treat the built-in potential as a freely extractable battery voltage, extend the ideal diode exponential through breakdown, or interpret transistor current gain as creation of charge or energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Nearly empty conduction bands and nearly full valence bands support electron and hole transport with conductivity <i>e(nμ<sub>n</sub>+pμ<sub>p</sub>)</i>. Donors and acceptors set majority populations while mass action and neutrality determine minorities and fixed-ion balance. A transverse Hall field identifies dominant carrier sign and density. At a p-n junction, diffusion exposes dopants and builds a depletion field until drift cancels diffusion. Bias changes the injection barrier, producing the ideal rectifying law. In a bipolar transistor, one junction injects minority carriers through a thin base and the other collects them; charge conservation and the small recombination fraction relate emitter, collector, and base currents and produce gain.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\sigma =e(n\\mu _n+p\\mu _p),\\quad\\mu _n=\\frac{e\\tau _n}{m_n^*},\\quad\\mu _p=\\frac{e\\tau _p}{m_p^*}</span>",
    "heading": "14-1 Electrons and holes in semiconductors"
   },
   {
    "body": "<span class=\"fl-display\">np=n_i^2(T),\\quad n+N_A^-=p+N_D^+,\\quad n_i\\propto T^{3/2}e^{-E_g/(2kT)}</span>",
    "heading": "14-2 Impure semiconductors"
   },
   {
    "body": "<span class=\"fl-display\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=\\mathbf 0,\\quad R_H=\\frac{E_H}{jB}=\\frac1{qN}</span>",
    "heading": "14-3 The Hall effect"
   },
   {
    "body": "<span class=\"fl-display\">V_\\mathrm{bi}=\\frac{kT}e\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right),\\quad N_Ax_p=N_Dx_n</span>",
    "heading": "14-4 Semiconductor junctions"
   },
   {
    "body": "<span class=\"fl-display\">I=I_s(e^{eV/(kT)}-1)</span>",
    "heading": "14-5 Rectification at a semiconductor junction"
   },
   {
    "body": "<span class=\"fl-display\">I_E=I_C+I_B,\\quad\\alpha =\\frac{I_C}{I_E},\\quad\\beta =\\frac{I_C}{I_B}=\\frac\\alpha {1-\\alpha }</span>",
    "heading": "14-6 The transistor"
   },
   {
    "body": "<ul><li><b>conduction electron.</b> Occupied state in a nearly empty upper band.</li><li><b>hole.</b> Missing electron state in a nearly filled valence band.</li><li><b>mobility.</b> Drift-speed coefficient per electric field.</li><li><b>intrinsic carrier.</b> Electron or hole created thermally in an undoped equilibrium crystal.</li><li><b>donor.</b> Impurity that can supply a conduction electron.</li><li><b>acceptor.</b> Impurity that can accept a valence electron and create a hole.</li><li><b>mass action.</b> Equilibrium relation fixing the electron-hole density product.</li><li><b>Hall coefficient.</b> Transverse field divided by current density and magnetic field.</li><li><b>depletion region.</b> Junction zone depleted of mobile majority carriers and containing fixed dopant charge.</li><li><b>built-in potential.</b> Equilibrium electrostatic barrier across a junction.</li><li><b>forward bias.</b> Applied junction voltage that lowers the majority-carrier barrier.</li><li><b>reverse saturation current.</b> Minority-carrier scale of ideal moderate reverse current.</li><li><b>rectification.</b> Asymmetric current response under voltage reversal.</li><li><b>base transport factor.</b> Fraction of emitter current reaching the collector.</li><li><b>current gain.</b> Ratio of controlled collector current to base current in active operation.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
