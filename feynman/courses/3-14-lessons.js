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
    "body": "<p>For a uniform sample in a weak field <span class=\"fl-inline\">\\mathbf E</span>, let <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">p</span> be the conduction electron and hole densities. Write <span class=\"fl-inline\">e&gt;0</span> for the elementary charge. Use positive mobilities and approximate the band edges by parabolas with effective masses <span class=\"fl-inline\">m_n^*</span> and <span class=\"fl-inline\">m_p^*</span>.</p><span class=\"fl-display\">\\sigma =e(n\\mu _n+p\\mu _p),\\quad\\mu _n=\\frac{e\\tau _n}{m_n^*},\\quad\\mu _p=\\frac{e\\tau _p}{m_p^*}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Start from a filled band.</b> In volume <span class=\"fl-inline\">\\mathcal V</span> the band current density is</p><span class=\"fl-display\">\\mathbf j=-\\frac{e}{\\mathcal V}\\sum_{\\mathbf k} f(\\mathbf k)\\,\\mathbf v(\\mathbf k).</span><p>In a time-reversal symmetric band, states at opposite wave vectors have equal energies and opposite velocities. Equally occupied partners cancel. A completely filled band has no empty neighbors to accept a shift in occupation. Promoting one electron across the gap leaves a vacancy in the valence band.</p><p>Removing the electron at <span class=\"fl-inline\">\\mathbf k_e</span> changes the valence current by <span class=\"fl-inline\">+e\\mathbf v(\\mathbf k_e)/\\mathcal V</span>. A hole of charge <span class=\"fl-inline\">+e</span>, wave vector <span class=\"fl-inline\">-\\mathbf k_e</span> and that same velocity reproduces the change.</p><p><b>Drift in a weak field.</b> The equation <span class=\"fl-inline\">\\hbar\\dot{\\mathbf k}=q\\mathbf E</span> gives a mean drift velocity <span class=\"fl-inline\">q\\tau\\mathbf E/m^*</span> in the relaxation-time model. Insert the two charges separately.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf j_n&amp;=(-e)n(-\\mu_n\\mathbf E)=en\\mu_n\\mathbf E,\\\\ \\mathbf j_p&amp;=(+e)p(+\\mu_p\\mathbf E)=ep\\mu_p\\mathbf E.\\end{aligned}</span><p>Both conventional currents point along the field. For a bar of length <span class=\"fl-inline\">L</span> and cross section <span class=\"fl-inline\">S</span>, <span class=\"fl-inline\">I=jS</span> and <span class=\"fl-inline\">V=EL</span> then give <span class=\"fl-inline\">R=L/(\\sigma S)</span>.</p><p>Heating can create more carriers while phonon scattering reduces their mobilities. Compare the products <span class=\"fl-inline\">n\\mu_n</span> and <span class=\"fl-inline\">p\\mu_p</span> to predict resistance. At large fields the drift speed may saturate and the linear current law fails.</p>",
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
   },
   {
    "body": "<p>Heating an intrinsic bar doubles both densities. The electron and hole mobilities, initially in the ratio <span class=\"fl-inline\">3:1</span>, fall to half and a quarter of their original values respectively. With the dimensions fixed, by what factor does the resistance change?</p>",
    "heading": "Self-check - Counting carriers and scattering events",
    "kind": "check",
    "answer": "<p>Write the original mobilities as <span class=\"fl-inline\">3\\mu</span> and <span class=\"fl-inline\">\\mu</span> and the common density as <span class=\"fl-inline\">n_i</span>. The new conductivity relative to the original is</p><span class=\"fl-display\">\\frac{\\sigma'}{\\sigma}=\\frac{2n_i(3\\mu/2+\\mu/4)}{n_i(3\\mu+\\mu)}=\\frac78.</span><p>The resistance rises by the reciprocal factor <span class=\"fl-inline\">8/7</span>. The added carriers do not quite offset the loss of mobility.</p>"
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
    "body": "<p>In a uniform neutral region at equilibrium, an ionized donor has supplied an electron and carries fixed charge <span class=\"fl-inline\">+e</span>. An ionized acceptor has taken an electron, leaving a mobile hole and fixed charge <span class=\"fl-inline\">-e</span>. Use <span class=\"fl-inline\">N_D^+</span> and <span class=\"fl-inline\">N_A^-</span> for the densities of the charged dopants. Assume dilute, nondegenerate carriers.</p><span class=\"fl-display\">np=n_i^2(T),\\quad n+N_A^-=p+N_D^+,\\quad n_i\\propto T^{3/2}e^{-E_g/(2kT)}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Solve neutrality and mass action together.</b> Define the signed difference <span class=\"fl-inline\">D=N_D^+-N_A^-</span>. The net positive charge density divided by <span class=\"fl-inline\">e</span> is <span class=\"fl-inline\">p+N_D^+-n-N_A^-</span>. Setting this to zero gives <span class=\"fl-inline\">n-p=D</span>. Eliminate <span class=\"fl-inline\">p=n_i^2/n</span>.</p><span class=\"fl-display\">n^2-Dn-n_i^2=0,\\qquad s=\\sqrt{D^2+4n_i^2}.</span><p>For <span class=\"fl-inline\">n_i&gt;0</span>, <span class=\"fl-inline\">s&gt;|D|</span>. Only the positive root can represent an electron density. Subtract <span class=\"fl-inline\">D</span> to recover the holes.</p><span class=\"fl-display\">n=\\frac{s+D}{2},\\qquad p=\\frac{s-D}{2}.</span><p>For <span class=\"fl-inline\">D\\gg n_i</span>, <span class=\"fl-inline\">n\\simeq D</span> and <span class=\"fl-inline\">p\\simeq n_i^2/D</span>. With fully ionized donors alone, <span class=\"fl-inline\">D=N_D</span>. For large negative <span class=\"fl-inline\">D</span> the holes dominate and <span class=\"fl-inline\">n\\simeq n_i^2/|D|</span>. Calculating the minority population from the product avoids subtracting almost equal numbers.</p><p><b>Temperature dependence.</b> At freeze-out the ionized fractions must be calculated from occupations. In the fully ionized extrinsic regime the majority density follows the net dopant density. At high temperature <span class=\"fl-inline\">n_i\\gg |D|</span> can bring both populations close to <span class=\"fl-inline\">n_i</span>.</p><p>With parabolic bands and constant effective masses the effective densities of states each scale as <span class=\"fl-inline\">T^{3/2}</span>. The factor <span class=\"fl-inline\">e^{-E_g /(2kT)}</span> in <span class=\"fl-inline\">n_i</span> supplies the steep temperature dependence. For a constant gap, plotting <span class=\"fl-inline\">\\ln(n_i/T^{3/2})</span> in fixed units against <span class=\"fl-inline\">1/T</span> gives slope <span class=\"fl-inline\">-E_g/(2k)</span>. Degenerate carriers require Fermi–Dirac occupations, and large changes in the gap or electrostatic potential call for a revised model.</p>",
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
   },
   {
    "body": "<p>At a fixed temperature the ionized acceptors outnumber the ionized donors by <span class=\"fl-inline\">3n_i/2</span>. Find both mobile densities exactly in units of <span class=\"fl-inline\">n_i</span>. Is the approximation <span class=\"fl-inline\">p\\simeq|D|</span> accurate to ten percent here?</p>",
    "heading": "Self-check - Compensating an acceptor-rich sample",
    "kind": "check",
    "answer": "<p>Neutrality gives <span class=\"fl-inline\">n-p=D=-3n_i/2</span>. Since <span class=\"fl-inline\">np=n_i^2</span>, the sum is <span class=\"fl-inline\">s=\\sqrt{D^2+4n_i^2}=5n_i/2</span>. Combine the sum and difference.</p><span class=\"fl-display\">n=\\frac{s+D}{2}=\\frac{n_i}{2},\\qquad p=\\frac{s-D}{2}=2n_i.</span><p>The approximation <span class=\"fl-inline\">p\\simeq|D|</span> misses the minority electron contribution. Its relative error is <span class=\"fl-inline\">(2-1.5)/2=25\\%</span>, well outside ten percent.</p>"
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
    "body": "<p>Take conventional current along <span class=\"fl-inline\">+x</span> and field <span class=\"fl-inline\">B_z</span> along <span class=\"fl-inline\">+z</span>. The side contacts draw no current. For width <span class=\"fl-inline\">w</span> use the voltage convention <span class=\"fl-inline\">V_H=\\phi(0)-\\phi(w)=E_yw</span>. With thickness <span class=\"fl-inline\">t</span> along <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">j_x=I/(wt)</span>. First take just one mobile species of density <span class=\"fl-inline\">N</span> and charge <span class=\"fl-inline\">q</span>.</p><span class=\"fl-display\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=\\mathbf 0,\\quad R_H=\\frac{E_H}{jB}=\\frac1{qN}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>One carrier.</b> The magnetic force deflects carriers until the charge on the sides creates a balancing electric field. Since <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>,</p><span class=\"fl-display\">E_y=v_xB_z=\\frac{j_x B_z}{Nq},\\qquad V_H=\\frac{IB_z}{tNq}.</span><p>Electron drift reverses relative to <span class=\"fl-inline\">j_x</span>, giving a negative Hall coefficient. In SI, <span class=\"fl-inline\">R_H</span> has units <span class=\"fl-inline\">\\mathrm{m^3/C}</span>. With <span class=\"fl-inline\">|q|=e</span>, use <span class=\"fl-inline\">N=1/(e|R_H|)</span> and <span class=\"fl-inline\">\\mu=\\sigma|R_H|</span> in <span class=\"fl-inline\">\\mathrm{m^2/(V\\,s)}</span>.</p><p><b>Two carriers.</b> For <span class=\"fl-inline\">\\mu_n|B_z|,\\mu_p|B_z|\\ll1</span>, take <span class=\"fl-inline\">v_{nx}=-\\mu_nE_x</span> and <span class=\"fl-inline\">v_{px}=\\mu_pE_x</span> to first order. Each species contributes its longitudinal conductivity times <span class=\"fl-inline\">E_y-v_x B_z</span> to the transverse current. Only the <b>sum</b> must vanish.</p><span class=\"fl-display\">0=n\\mu_n(E_y+\\mu_nE_xB_z)+p\\mu_p(E_y-\\mu_pE_xB_z).</span><p>Use <span class=\"fl-inline\">j_x=e(n\\mu_n+p\\mu_p)E_x</span> to obtain</p><span class=\"fl-display\">R_H=\\frac{p\\mu_p^2-n\\mu_n^2}{e(p\\mu_p+n\\mu_n)^2}.</span><p>With <span class=\"fl-inline\">p=0</span> this reduces to <span class=\"fl-inline\">-1/(en)</span>, and with <span class=\"fl-inline\">n=0</span> it gives <span class=\"fl-inline\">+1/(ep)</span>. Each mobility enters the numerator squared because it controls both the magnetic deflection through the drift speed and the response to that deflection. The two measured coefficients cannot determine the two densities and two mobilities independently.</p><p><b>Separate the signal.</b> The half-difference <span class=\"fl-inline\">[V(B)-V(-B)]/2</span> rejects field-even longitudinal pickup from misaligned contacts. Reversing current alone also reverses the Hall voltage, while reversing both restores it. Strong fields or anisotropic bands may require the full conductivity tensor.</p>",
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
    "answer": "<p>For one carrier type, <span class=\"fl-inline\">\\sigma=eN\\mu</span> and <span class=\"fl-inline\">|R_H|=1/(eN)</span>. Their product eliminates the unknown density.</p><span class=\"fl-display\">\\mu=\\sigma|R_H|=(800)(1.2\\times10^{-4})\\,\\mathrm{m^2/(V\\,s)}=0.096\\,\\mathrm{m^2/(V\\,s)}.</span><p>The negative Hall sign identifies electrons in this model. Mobility is quoted as a positive magnitude. If both carrier types contribute appreciably, this product alone cannot determine either individual mobility.</p>"
   },
   {
    "body": "<p>Hole density is four times electron density, <span class=\"fl-inline\">p=4n</span>, but <span class=\"fl-inline\">\\mu_n=3\\mu_p</span>. Which species contributes more longitudinal current? What sign does the weak-field Hall coefficient have?</p>",
    "heading": "Self-check - A Hall signal with the minority sign",
    "kind": "check",
    "answer": "<p>The longitudinal weights <span class=\"fl-inline\">p\\mu_p</span> and <span class=\"fl-inline\">n\\mu_n</span> are in the ratio <span class=\"fl-inline\">4:3</span>, so holes supply more current. The Hall numerator scales as <span class=\"fl-inline\">4-9=-5</span> and the denominator as <span class=\"fl-inline\">(4+3)^2</span>. Thus <span class=\"fl-inline\">R_H=-5/(49en)</span> even though the electrons are fewer.</p>"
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
    "body": "<p>Place an abrupt junction at <span class=\"fl-inline\">x=0</span> with the p region on the left and the n region on the right. Take a common permittivity <span class=\"fl-inline\">\\epsilon</span>, fully ionized acceptors and donors, and nondegenerate neutral regions with <span class=\"fl-inline\">N_A,N_D\\gg n_i</span>. Denote the depleted widths by <span class=\"fl-inline\">x_p</span> and <span class=\"fl-inline\">x_n</span>.</p><span class=\"fl-display\">V_\\mathrm{bi}=\\frac{kT}e\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right),\\quad N_Ax_p=N_Dx_n</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Build the barrier.</b> After contact, electrons diffuse left and holes diffuse right. Recombination leaves exposed negative acceptors and positive donors. The resulting field points left, driving both types of majority carrier back toward their own side. In equilibrium the electrochemical potential is constant and drift cancels diffusion for each carrier.</p><p>In the neutral regions, <span class=\"fl-inline\">p_p\\simeq N_A</span> and <span class=\"fl-inline\">n_n\\simeq N_D</span>. Mass action gives <span class=\"fl-inline\">n_p\\simeq n_i^2/N_A</span> and <span class=\"fl-inline\">p_n\\simeq n_i^2/N_D</span>. The Boltzmann density ratio is</p><span class=\"fl-display\">e^{eV_{\\rm bi}/(kT)}=\\frac{n_n}{n_p}\\simeq\\frac{N_AN_D}{n_i^2}.</span><p>Taking the logarithm gives the built-in potential. Contact potentials enter any external measurement, so the equilibrium barrier cannot power a load.</p><p><b>Integrate the field.</b> Neglect mobile charge between <span class=\"fl-inline\">-x_p</span> and <span class=\"fl-inline\">x_n</span>. Integrating <span class=\"fl-inline\">dE_x/dx=\\rho/\\epsilon</span> from each neutral edge where the field vanishes gives</p><span class=\"fl-display\">E_x=\\frac{e}{\\epsilon}\\begin{cases}-N_A(x+x_p),&amp;-x_p\\le x\\le0,\\\\ N_D(x-x_n),&amp;0\\le x\\le x_n.\\end{cases}</span><p>Field continuity at zero requires <span class=\"fl-inline\">N_Ax_p=N_Dx_n</span>. With reverse bias <span class=\"fl-inline\">V_R\\ge0</span>, the two triangular areas under <span class=\"fl-inline\">-E_x</span> give</p><span class=\"fl-display\">V_{\\rm bi}+V_R=\\frac{e}{2\\epsilon}(N_Ax_p^2+N_Dx_n^2).</span><p>Use charge balance to solve for <span class=\"fl-inline\">W=x_p+x_n</span>.</p><span class=\"fl-display\">W=\\sqrt{\\frac{2\\epsilon(V_{\\rm bi}+V_R)}{e}\\left(\\frac1{N_A}+\\frac1{N_D}\\right)}.</span><p>The lightly doped side contains most of the width. Differentiating the charge per area <span class=\"fl-inline\">eN_Dx_n</span> with respect to reverse voltage gives the depletion capacitance per area <span class=\"fl-inline\">\\epsilon/W</span>.</p>",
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
   },
   {
    "body": "<p>If <span class=\"fl-inline\">N_A=9N_D</span>, what fraction of the depletion width lies on the n side? What fraction of the total potential change occurs there?</p>",
    "heading": "Self-check - Voltage sharing in an asymmetric junction",
    "kind": "check",
    "answer": "<p>Equal and opposite depletion charges require <span class=\"fl-inline\">N_Ax_p=N_Dx_n</span>, so <span class=\"fl-inline\">x_n=9x_p</span>. The n side contains <span class=\"fl-inline\">x_n/(x_n+x_p)=9/10</span> of the width. Each potential change is the area of a triangle under the field magnitude.</p><span class=\"fl-display\">\\frac{\\Delta V_n}{\\Delta V_{\\rm total}}=\\frac{|E_{\\max}|x_n/2}{|E_{\\max}|(x_n+x_p)/2}=\\frac9{10}.</span><p>The common peak field is why the two fractions agree. Most of the potential change occurs on the more lightly doped side.</p>"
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
    "body": "<p>Define <span class=\"fl-inline\">V&gt;0</span> to lower the junction barrier by energy <span class=\"fl-inline\">eV</span>, and write <span class=\"fl-inline\">V_T=kT/e</span> for the thermal voltage. Assume low injection, negligible depletion-region recombination and neutral regions long compared with the minority diffusion lengths. Use positive current for forward conduction.</p><span class=\"fl-display\">I=I_s(e^{eV/(kT)}-1)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Set the boundary values.</b> Lowering the barrier multiplies the minority concentrations at the depletion edges by <span class=\"fl-inline\">\\exp(V/V_T)</span>. For equilibrium electron density <span class=\"fl-inline\">n_{p0}</span> on the p side the excess is</p><span class=\"fl-display\">\\Delta n_p(0)=n_{p0}\\big[\\exp(V/V_T)-1\\big].</span><p>The excess hole density on the n side follows by replacing <span class=\"fl-inline\">n_{p0}</span> by <span class=\"fl-inline\">p_{n0}</span>. Subtracting the equilibrium densities ensures zero current at zero bias in the dark.</p><p><b>Follow the injected carriers.</b> At distance <span class=\"fl-inline\">s</span> into a long neutral p region, steady diffusion and recombination give</p><span class=\"fl-display\">D_n\\frac{d^2\\Delta n_p}{ds^2}=\\frac{\\Delta n_p}{\\tau_n},\\qquad L_n=\\sqrt{D_n\\tau_n}.</span><p>The decaying solution is <span class=\"fl-inline\">\\Delta n_p(0)e^{-s/L_n}</span>. The electron flux at the edge has magnitude <span class=\"fl-inline\">D_n|\\Delta n_p(0)|/L_n</span>. The hole flux on the other side contributes conventional current in the same direction. For junction area <span class=\"fl-inline\">S</span> their common voltage factor leaves</p><span class=\"fl-display\">I_s=eS\\left(\\frac{D_n n_{p0}}{L_n}+\\frac{D_p p_{n0}}{L_p}\\right).</span><p><b>Measure the local slope.</b> Differentiation gives <span class=\"fl-inline\">g_d=(I+I_s)/V_T</span>. With <span class=\"fl-inline\">I\\gg I_s</span>, <span class=\"fl-inline\">r_d=1/g_d\\simeq V_T/I</span> describes a small perturbation. The ratio <span class=\"fl-inline\">V/I</span> uses the entire excursion from zero. In the exponential regime <span class=\"fl-inline\">\\ln I</span> rises by one per <span class=\"fl-inline\">V_T</span>.</p><p>At moderate reverse bias <span class=\"fl-inline\">I\\simeq-I_s</span>. Depletion generation, tunneling and avalanche multiplication can all change the reverse current. Depletion recombination at low forward currents and series resistance, heating or high injection at high currents also change the measured slope.</p>",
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
   },
   {
    "body": "<p>Illumination adds a constant current <span class=\"fl-inline\">-I_{\\rm ph}</span> with <span class=\"fl-inline\">I_{\\rm ph}&gt;0</span>. What are the short-circuit current and the open-circuit voltage? How does the latter change if <span class=\"fl-inline\">I_{\\rm ph}</span> doubles with <span class=\"fl-inline\">I_{\\rm ph}\\gg I_s</span>?</p>",
    "heading": "Self-check - An illuminated diode at open circuit",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">V=0</span> the dark current vanishes, leaving <span class=\"fl-inline\">I_{\\rm sc}=-I_{\\rm ph}</span>. Opening the circuit makes the forward diode current balance the photocurrent.</p><span class=\"fl-display\">V_{\\rm oc}=V_T\\ln(1+I_{\\rm ph}/I_s).</span><p>For strong illumination, doubling the photocurrent adds approximately <span class=\"fl-inline\">V_T\\ln 2</span> to the open-circuit voltage at fixed temperature.</p>"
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
    "body": "<p>Use positive terminal current magnitudes in the forward-active region of a pnp transistor. A forward-biased emitter junction injects holes from a heavily doped p emitter into a lightly doped n base. A reverse-biased collector junction sweeps the surviving holes into the p collector. Neglect leakage for the current estimates.</p><span class=\"fl-display\">I_E=I_C+I_B,\\quad\\alpha =\\frac{I_C}{I_E},\\quad\\beta =\\frac{I_C}{I_B}=\\frac\\alpha {1-\\alpha }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Account for two losses.</b> Let <span class=\"fl-inline\">\\gamma</span> be the fraction of emitter current carried by holes injected into the base, and <span class=\"fl-inline\">a_T</span> the fraction of those holes reaching the collector. The remaining emitter current includes electrons injected back into the emitter. The two losses give</p><span class=\"fl-display\">\\begin{aligned}I_C&amp;=\\gamma a_T I_E,\\\\ I_B&amp;=\\big[(1-\\gamma)+\\gamma(1-a_T)\\big]I_E.\\end{aligned}</span><p>The first term of <span class=\"fl-inline\">I_B</span> accounts for back injection and the second for recombination in the base. A neutral base width <span class=\"fl-inline\">W_B\\ll L_p</span>, where <span class=\"fl-inline\">L_p</span> is the hole diffusion length, helps <span class=\"fl-inline\">a_T</span> approach one. A heavily doped emitter favors efficient injection.</p><p><b>Convert the gains.</b> Current conservation gives <span class=\"fl-inline\">\\alpha=\\gamma a_T</span> and <span class=\"fl-inline\">I_B=(1-\\alpha)I_E</span>. Dividing yields</p><span class=\"fl-display\">\\beta=\\frac{\\alpha}{1-\\alpha},\\qquad \\frac{d\\beta}{d\\alpha}=\\frac{1}{(1-\\alpha)^2}.</span><p>Reducing <span class=\"fl-inline\">\\alpha</span> from <span class=\"fl-inline\">0.99</span> to <span class=\"fl-inline\">0.98</span> doubles the base fraction and drops <span class=\"fl-inline\">\\beta</span> from 99 to 49. The emitter junction voltage controls injection approximately exponentially. The collector supply provides the output energy. For an npn transistor, interchange electrons and holes and reverse the bias polarities.</p><p><b>Check the biases.</b> In cutoff neither junction injects appreciably. In saturation both junctions are forward biased and store charge. Reverse-active operation swaps the injecting and collecting junctions and usually has lower gain because their structures differ.</p><p>Finite transit time and junction capacitances limit fast changes. A varying collector bias can modulate the base width (the Early effect), and excessive depletion can cause punch-through. Leakage, heating and breakdown also limit a steady gain estimate.</p>",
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
   },
   {
    "body": "<p>In the pnp model, take <span class=\"fl-inline\">\\gamma=0.99</span>, <span class=\"fl-inline\">a_T=0.98</span> and <span class=\"fl-inline\">I_E=1.00\\,\\mathrm{mA}</span>. How much base current is due to back injection and how much to recombination? Estimate <span class=\"fl-inline\">\\beta</span>.</p>",
    "heading": "Self-check - Separating injection efficiency from base transport",
    "kind": "check",
    "answer": "<p>Of the <span class=\"fl-inline\">1000\\,\\mu\\mathrm A</span> emitter current, <span class=\"fl-inline\">(1-\\gamma)I_E=10.0\\,\\mu\\mathrm A</span> is back injection. Recombination acts on the <span class=\"fl-inline\">990\\,\\mu\\mathrm A</span> of injected holes that enter the base.</p><span class=\"fl-display\">I_{\\rm rec}=(1-a_T)\\gamma I_E=0.02(990\\,\\mu\\mathrm A)=19.8\\,\\mu\\mathrm A.</span><p>Hence <span class=\"fl-inline\">I_B=10.0+19.8=29.8\\,\\mu\\mathrm A</span> and <span class=\"fl-inline\">I_C=I_E-I_B=970.2\\,\\mu\\mathrm A</span>. The current gain is <span class=\"fl-inline\">\\beta=I_C/I_B=970.2/29.8\\simeq32.6</span>.</p>"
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
    "body": "<p><b>Problem.</b> A sample carries conventional current along <span class=\"fl-inline\">+x</span> in a field <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B&gt;0</span>. Determine the direction of the Hall field, the sign of the charge accumulated at the negative <span class=\"fl-inline\">y</span> edge and the sign of <span class=\"fl-inline\">R_H=E_y/(j_xB)</span> for electrons and for holes.</p><p><b>Solution.</b> At transverse equilibrium <span class=\"fl-inline\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=0</span>. Electron drift is along <span class=\"fl-inline\">-x</span>, so <span class=\"fl-inline\">\\mathbf v_d\\times\\mathbf B</span> points along <span class=\"fl-inline\">+y</span>. The magnetic force on the negative carriers points toward <span class=\"fl-inline\">-y</span>. Negative charge accumulates there, and the balancing Hall field points toward <span class=\"fl-inline\">-y</span>. Hence <span class=\"fl-inline\">R_H&lt;0</span>.</p><p><b>Holes.</b> Positive carriers drift along <span class=\"fl-inline\">+x</span>. Now <span class=\"fl-inline\">\\mathbf v_d\\times\\mathbf B</span> points toward <span class=\"fl-inline\">-y</span> and positive charge builds up at the negative <span class=\"fl-inline\">y</span> edge. The Hall field points along <span class=\"fl-inline\">+y</span> and <span class=\"fl-inline\">R_H&gt;0</span>.</p><p><b>Check.</b> For either charge sign the <span class=\"fl-inline\">y</span> component of <span class=\"fl-inline\">\\mathbf v_d\\times\\mathbf B</span> is <span class=\"fl-inline\">-v_x B</span>. Balancing it with the electric field gives <span class=\"fl-inline\">E_y=v_xB</span>. With carrier number density <span class=\"fl-inline\">N</span> and a single carrier type,</p><span class=\"fl-display\">j_x=qNv_x,\\qquad R_H=\\frac{E_y}{j_xB}=\\frac{v_xB}{qNv_xB}=\\frac{1}{qN}.</span><p>Reversing the applied field at fixed current reverses the Hall voltage but leaves the inferred coefficient unchanged.</p>",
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
    "body": "<p><b>Problem.</b> A transistor base of width <span class=\"fl-inline\">W</span> is widened to <span class=\"fl-inline\">2W</span> at fixed minority-carrier diffusion coefficient <span class=\"fl-inline\">D</span> and lifetime <span class=\"fl-inline\">\\tau</span>. Estimate how the transit and recombination scales change. Compare with shortening the lifetime instead.</p><p><b>Solution.</b> From <span class=\"fl-inline\">\\langle x^2\\rangle=2Dt</span> the diffusion time across the base is of order <span class=\"fl-inline\">W^2/(2D)</span>. Compare it with the minority-carrier lifetime using the diffusion length <span class=\"fl-inline\">L=\\sqrt{D\\tau}</span>.</p><span class=\"fl-display\">\\frac{t_{\\rm tr}}{\\tau}\\sim\\frac{W^2}{2D\\tau}=\\frac12\\left(\\frac{W}{L}\\right)^2.</span><p>Doubling <span class=\"fl-inline\">W</span> quadruples the estimated transit time and the ratio <span class=\"fl-inline\">t_{\\rm tr}/\\tau</span>. Reducing <span class=\"fl-inline\">\\tau</span> by a factor of four at fixed width instead leaves the transit scale unchanged but halves <span class=\"fl-inline\">L</span>. The same ratio again grows by four.</p><p>Both changes favor recombination before collection. At fixed injection efficiency this reduces <span class=\"fl-inline\">\\alpha</span> and therefore <span class=\"fl-inline\">\\beta=\\alpha/(1-\\alpha)</span>. A precise gain requires the carrier profile and boundary conditions.</p>",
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
