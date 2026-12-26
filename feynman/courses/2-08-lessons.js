Feynman.add('2-08', 'lessons', [
 {
  "id": "1",
  "title": "The electrostatic energy of charges. A uniform sphere",
  "page": 4,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"443\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-assembly.svg\" alt=\"The two opposite-sign pairs at distance a contribute minus one unit each. The positive pair at twice that separation contributes plus one half unit. Their sum is minus three halves.\"></button><figcaption>There are two attractive pairs of separation a and one repulsive pair of separation 2a. Each arc represents a single pair.</figcaption></figure>"
   },
   {
    "body": "<p>Start with point charges infinitely far apart in vacuum. Choose zero mutual energy there, and bring the charges to their final positions slowly while holding those already in place fixed. With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>, the first charge costs no mutual work. The second costs <span class=\"fl-inline\">kq_1q_2/r_{12}</span>. At the position of the third the first two charges have already established a potential, so its cost is</p><span class=\"fl-display\">W_3=q_3\\left(\\frac{kq_1}{r_{13}}+\\frac{kq_2}{r_{23}}\\right).</span><p>Each pair first appears when the later of its two members arrives. This proves that the work for any number of charges is independent of their order of arrival.</p><span class=\"fl-display\">U=\\sum_{i&lt;j}\\frac{q_iq_j}{4\\pi\\epsilon_0r_{ij}}</span><p>A positive term requires work against repulsion. A negative one releases energy as charges approach. A negative total compares the prescribed configuration to complete separation. It does not guarantee a stable equilibrium or stability against every possible rearrangement. The divergent self-energies of ideal point charges have been excluded.</p>",
    "heading": "Pair energy and assembly work"
   },
   {
    "body": "<p><b>Problem.</b> Place <span class=\"fl-inline\">+q</span> at each end of a line segment of length <span class=\"fl-inline\">2a</span> and <span class=\"fl-inline\">-q</span> at its midpoint. Find the interaction energy relative to infinite separation. Use <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>.</p><p><b>Solution.</b> Bring in the first positive charge at no cost. The second requires work <span class=\"fl-inline\">kq^2/(2a)</span> against repulsion. At the midpoint the two positives produce a potential <span class=\"fl-inline\">2kq/a</span>. Bringing in the negative charge there contributes <span class=\"fl-inline\">-2kq^2/a</span>.</p><span class=\"fl-display\">U=\\frac{kq^2}{2a}-\\frac{2kq^2}{a}=-\\frac{3kq^2}{2a}.</span><p>The same sum counts one positive pair and two negative pairs exactly once each. The negative result means energy is released in assembling the specified geometry. Holding the charges there still requires constraints.</p>",
    "heading": "Worked Example 1 - Assembling three charges",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\phi_i</span> be the potential at charge <span class=\"fl-inline\">q_i</span> due to all the <b>other</b> charges. In the sum <span class=\"fl-inline\">\\sum_i q_i\\phi_i</span>, the pair <span class=\"fl-inline\">(1,2)</span> contributes both <span class=\"fl-inline\">q_1 kq_2/r_{12}</span> and <span class=\"fl-inline\">q_2 kq_1/r_{12}</span>. Divide by two to recover the assembly work. For a smooth localized density, <span class=\"fl-inline\">q_i</span> becomes <span class=\"fl-inline\">\\rho\\,dV</span> and <span class=\"fl-inline\">\\phi</span> is the potential it generates.</p><span class=\"fl-display\">U=\\frac12\\int\\rho \\phi \\,dV</span><p>There is another way to find this half. Build the entire charge cloud proportionally, increasing a parameter <span class=\"fl-inline\">s</span> from zero to one. At stage <span class=\"fl-inline\">s</span> the potential is <span class=\"fl-inline\">s\\phi</span>, and the added charge is <span class=\"fl-inline\">\\rho\\,dV\\,ds</span>. Integrating over <span class=\"fl-inline\">s</span> gives</p><span class=\"fl-display\">U=\\int_0^1 s\\,ds\\int\\rho\\phi\\,dV=\\frac12\\int\\rho\\phi\\,dV.</span><p>A prescribed external potential that is already present at full strength throughout assembly instead contributes <span class=\"fl-inline\">\\int\\rho\\phi_{\\rm ext}\\,dV</span>. The half applies to the field being built up with the charge.</p>",
    "heading": "Continuous charge and the factor one half"
   },
   {
    "body": "<p><b>Problem.</b> A uniformly charged solid sphere expands from radius <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">2a</span> at constant total charge <span class=\"fl-inline\">Q</span>, remaining uniform. What fraction of its initial electrostatic energy remains?</p><p><b>Solution.</b> Each pair of charge elements ends up twice as far apart, leaving half its original interaction energy. The exact uniform-sphere result has the same scaling.</p><span class=\"fl-display\">U(a)=\\frac{3kQ^2}{5a},\\qquad \\frac{U(2a)}{U(a)}=\\frac12.</span><p>The remaining half of the initial energy can be transferred to mechanical motion or extracted as work in a slow expansion. Holding the <b>charge density</b> fixed would instead increase the total charge eightfold and change the comparison.</p>",
    "heading": "Worked Example 2 - Uniform sphere scaling",
    "kind": "example"
   },
   {
    "body": "<p>Build a solid sphere of radius <span class=\"fl-inline\">a</span> and charge <span class=\"fl-inline\">Q</span> from the center outward at the final uniform volume density. When its radius has reached <span class=\"fl-inline\">r</span>, the charge and the next shell's increment follow from the volume.</p><span class=\"fl-display\">Q_r=Q\\frac{r^3}{a^3},\\qquad dQ=\\frac{3Qr^2}{a^3}\\,dr.</span><p>The assembled core produces potential <span class=\"fl-inline\">kQ_r/r</span> at the shell. Its interaction with the incoming charge gives the first-order work. The shell's own energy is quadratic in <span class=\"fl-inline\">dQ</span>.</p><span class=\"fl-display\">dU=\\frac{kQ_r}{r}\\,dQ=\\frac{3kQ^2}{a^6}r^4\\,dr.</span><p>The integrand goes to zero at the center. Since <span class=\"fl-inline\">\\int_0^a r^4\\,dr=a^5/5</span>, the total is</p><span class=\"fl-display\">U_{\\mathrm{uniform}}=\\frac35\\frac{Q^2}{4\\pi\\epsilon_0a}</span><p>This procedure counts each interaction as the outer partner arrives, so it needs no additional half. The <span class=\"fl-inline\">Q^2/a</span> scaling follows from Coulomb's law, while the coefficient <span class=\"fl-inline\">3/5</span> depends on how the charge is distributed.</p>",
    "heading": "Building a uniformly charged sphere"
   },
   {
    "body": "<p><b>Problem.</b> Compare a uniformly charged thin spherical shell and a uniformly charged solid sphere with the same total charge <span class=\"fl-inline\">Q</span> and radius <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> By Gauss’s law their exterior fields coincide. The shell has zero interior field, so its energy <span class=\"fl-inline\">kQ^2/(2a)</span> is entirely exterior. The solid sphere also stores energy in its interior field <span class=\"fl-inline\">E=kQr/a^3</span>.</p><span class=\"fl-display\">U_{\\rm in}=\\int_0^a\\frac{\\epsilon_0 E^2}{2}\\,4\\pi r^2\\,dr=\\frac{kQ^2}{10a}.</span><p>Adding this contribution raises the coefficient from <span class=\"fl-inline\">1/2</span> to <span class=\"fl-inline\">3/5</span>. The solid sphere therefore has <span class=\"fl-inline\">(3/5)/(1/2)=6/5</span> times the shell energy. Spreading some of the charge through the volume increases the average inverse separation of charge pairs.</p>",
    "heading": "Worked Example 3 - Shell versus uniform volume",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is there no one-half in an unordered pair sum?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The restriction <span class=\"fl-inline\">i&lt;j</span> assigns a unique order to each pair. Three charges then give <span class=\"fl-inline\">(1,2),(1,3),(2,3)</span>. A sum over <span class=\"fl-inline\">i\\ne j</span> includes the three reversed pairs too, so only the latter sum must be divided by two.</p>"
   },
   {
    "heading": "Self-check · When is most of the work done?",
    "kind": "check",
    "body": "<p>A sphere is assembled one uniform-density shell at a time from <span class=\"fl-inline\">r=0</span> to <span class=\"fl-inline\">a</span>. By the time its radius reaches <span class=\"fl-inline\">a/2</span>, what fraction of the final charge is present? What fraction of the final assembly work has been done?</p>",
    "answer": "<p>Charge scales with <span class=\"fl-inline\">r^3</span>, so the core contains <span class=\"fl-inline\">1/8</span> of the charge. The cumulative work scales with <span class=\"fl-inline\">r^5</span> because <span class=\"fl-inline\">dU</span> is proportional to <span class=\"fl-inline\">r^4\\,dr</span>. Thus only <span class=\"fl-inline\">1/32</span> of the work is done.</p><span class=\"fl-display\">\\frac{U_{\\rm core}}{U_{\\rm final}}=\\frac{(Q/8)^2}{Q^2}\\frac{a}{a/2}=\\frac1{32}.</span><p>The remaining shells account for <span class=\"fl-inline\">31/32</span> of the work, including their interaction with the core.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The energy of a condenser. Forces on charged conductors",
  "page": 6,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"401\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-source.svg\" alt=\"When the capacitance increases at fixed voltage without losses, the source delivers V squared times the capacitance change. Half becomes field energy and half becomes mechanical work.\"></button><figcaption>If the voltage is held fixed as capacitance increases, half of the source work increases the field energy. The other half is available for mechanical work.</figcaption></figure>"
   },
   {
    "body": "<p>At fixed geometry the voltage across a linear capacitor is <span class=\"fl-inline\">V(q)=q/C</span> while it holds charge <span class=\"fl-inline\">q</span>. Transfer another small positive charge <span class=\"fl-inline\">dq</span> to the positive electrode, removing the same amount from the negative one. In a reversible transfer the increase of field energy is <span class=\"fl-inline\">dU=V(q)\\,dq</span>.</p><span class=\"fl-display\">U=\\int_0^Q\\frac{q}{C}\\,dq=\\frac1C\\left[\\frac{q^2}{2}\\right]_0^Q.</span><p>Using the final relation <span class=\"fl-inline\">Q=CV</span> gives three ways to express this state energy.</p><span class=\"fl-display\">U=\\frac{Q^2}{2C}=\\frac12 QV=\\frac12 CV^2</span><p>On a graph of voltage versus charge the integral is the area of a triangle. A source that stays at the final voltage throughout an actual charging process delivers <span class=\"fl-inline\">QV</span>. The difference between that amount and the triangle must be accounted for elsewhere in the circuit. A nonlinear device still requires the integral of its reversible voltage curve, which need not be triangular.</p>",
    "heading": "Charging a capacitor"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">4.0\\,\\mu\\mathrm F</span> capacitor is charged from zero to <span class=\"fl-inline\">12\\,\\mathrm V</span>. Find the energy stored.</p><p><b>Solution.</b> As charge accumulates the voltage rises linearly, <span class=\"fl-inline\">V(q)=q/C</span>. A small added charge costs <span class=\"fl-inline\">V(q)\\,dq</span> in work. The area under the voltage–charge graph is a triangle with final charge <span class=\"fl-inline\">Q=CV=48\\,\\mu\\mathrm C</span> and height <span class=\"fl-inline\">12\\,\\mathrm V</span>.</p><span class=\"fl-display\">U=\\tfrac12 QV=\\tfrac12 CV^2=2.88\\times10^{-4}\\,\\mathrm J.</span><p>Using the final voltage for every increment would count twice the stored energy. The mean voltage during this accumulation, weighted by added charge, is <span class=\"fl-inline\">6\\,\\mathrm V</span>.</p>",
    "heading": "Worked Example 4 - Capacitor energy",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x</span> be a mechanical coordinate and let positive electric force point toward increasing <span class=\"fl-inline\">x</span>. Isolate the capacitor so that <span class=\"fl-inline\">Q</span> stays fixed. The field does mechanical work <span class=\"fl-inline\">F_{\\rm electric}\\,dx</span> at the expense of stored energy. For reversible motion,</p><span class=\"fl-display\">F_{\\mathrm{electric}}=-\\left(\\frac{\\partial U}{\\partial x}\\right)_Q</span><p>Differentiate <span class=\"fl-inline\">Q^2/[2C(x)]</span> before substituting the instantaneous voltage.</p><span class=\"fl-display\">F_{\\rm electric}=\\frac{Q^2}{2C^2}\\frac{dC}{dx}=\\frac12V^2\\frac{dC}{dx}.</span><p>The force favors increasing capacitance. If <span class=\"fl-inline\">x</span> is the gap between parallel plates then <span class=\"fl-inline\">C=\\epsilon_0 A/x</span> decreases with <span class=\"fl-inline\">x</span>, so the force is attractive. This approach incorporates the rearrangement of conductor charge through the dependence of <span class=\"fl-inline\">C</span> on geometry.</p>",
    "heading": "Virtual work at fixed charge"
   },
   {
    "body": "<p><b>Problem.</b> Isolated parallel plates of area <span class=\"fl-inline\">A</span> carry charges <span class=\"fl-inline\">\\pm Q</span> and are separated by a vacuum gap <span class=\"fl-inline\">d</span>. Find their attractive force, neglecting edge fields.</p><p><b>Solution.</b> Take increasing separation as positive. For fixed charge and <span class=\"fl-inline\">C=\\epsilon_0 A/d</span>, the stored energy is <span class=\"fl-inline\">Q^2/(2C)=Q^2d/(2\\epsilon_0 A)</span>. The force is the negative derivative at fixed <span class=\"fl-inline\">Q</span>.</p><span class=\"fl-display\">F_d=-\\left(\\frac{\\partial U}{\\partial d}\\right)_Q=-\\frac{Q^2}{2\\epsilon_0 A}.</span><p>The minus sign means attraction. The magnitude is <span class=\"fl-inline\">\\sigma^2A/(2\\epsilon_0)</span> for <span class=\"fl-inline\">\\sigma=Q/A</span>. In this approximation the field stays constant as the plates move, and the field volume increases linearly with the gap. That explains the constant force.</p>",
    "heading": "Worked Example 5 - Fixed-charge plate force",
    "kind": "example"
   },
   {
    "body": "<p>Keep the voltage fixed instead. As the geometry changes, <span class=\"fl-inline\">dQ=V\\,dC</span>, so the source delivers <span class=\"fl-inline\">V\\,dQ=V^2dC</span>. The field energy increases by just <span class=\"fl-inline\">dU_{\\rm cap}=V^2dC/2</span>.</p><p>Define <span class=\"fl-inline\">dW_{\\rm mech}</span> here as work <b>on</b> the capacitor by the external agent controlling the motion. In reversible motion the source and external agent together supply the change in field energy.</p><span class=\"fl-display\">dW_{\\mathrm{mech}}=dU_{\\mathrm{cap}}-V\\,dQ=-\\frac12 V^2dC</span><p>The electric force does the opposite work <b>on the moving part</b>.</p><span class=\"fl-display\">F_{\\rm electric}\\,dx=-dW_{\\rm mech}=\\frac12 V^2\\,dC.</span><p>This recovers the fixed-charge force at the same instantaneous geometry and voltage. During a finite displacement the voltage can evolve differently for the isolated device, so the force histories need not match. Circuit losses would require an additional term in the work balance.</p>",
    "heading": "What the voltage source supplies"
   },
   {
    "body": "<p><b>Problem.</b> A source holds a capacitor at fixed voltage <span class=\"fl-inline\">V</span> as a mechanical displacement increases its capacitance by <span class=\"fl-inline\">\\Delta C</span>. Compare the changes in stored energy, work from the source and mechanical work.</p><p><b>Solution.</b> The source delivers extra charge <span class=\"fl-inline\">\\Delta Q=V\\Delta C</span>. Every coulomb arrives at the fixed voltage, so the source does work <span class=\"fl-inline\">V\\Delta Q=V^2\\Delta C</span>. Meanwhile the field energy <span class=\"fl-inline\">CV^2/2</span> rises by only <span class=\"fl-inline\">V^2\\Delta C/2</span>.</p><span class=\"fl-display\">W_{\\rm electric}=V\\Delta Q-\\Delta U_{\\rm field}=\\tfrac12 V^2\\Delta C.</span><p>The electric force does positive work in the direction of increasing capacitance. For quasistatic motion without losses an external restraining agent does equal negative work. Counting the stored energy alone would miss the energy supplied as charge enters.</p>",
    "heading": "Worked Example 6 - Fixed-voltage source work",
    "kind": "example"
   },
   {
    "body": "<p>Take a small flat patch on a conductor in electrostatic equilibrium in vacuum. Resolve fields along its outward normal. The patch's own sheet field has opposite limiting values <span class=\"fl-inline\">\\pm\\sigma/(2\\epsilon_0)</span> on the two sides. The field from all other charges is continuous across the patch, so averaging cancels the self-field.</p><span class=\"fl-display\">E_{\\rm other}=\\frac{E_{\\rm out}+E_{\\rm in}}2=\\frac{\\sigma}{2\\epsilon_0}.</span><p>Here <span class=\"fl-inline\">E_{\\rm in}=0</span> and <span class=\"fl-inline\">E_{\\rm out}=\\sigma/\\epsilon_0</span>. Multiplying the field from the other charges by the surface charge per area gives an outward pressure</p><span class=\"fl-display\">p=\\frac{\\sigma ^2}{2\\epsilon_0 }=\\frac12\\epsilon_0 E^2</span><p>If the charge sign reverses, so does <span class=\"fl-inline\">E_{\\rm other}</span>, leaving their product positive. For parallel plates the pressure times the area reproduces the force magnitude from virtual work. This argument uses vacuum outside and a static conductor inside.</p>",
    "heading": "Why the conductor feels half the outside field"
   },
   {
    "body": "<p><b>Problem.</b> A conductor in vacuum has an electric field of <span class=\"fl-inline\">3.0\\times10^6\\,\\mathrm{V/m}</span> immediately outside its surface. Find the electrostatic pressure.</p><p><b>Solution.</b> The local surface charge is <span class=\"fl-inline\">\\sigma=\\epsilon_0 E_n</span>. The force on that surface element comes from the other charges. Their field at the element is the average of the limiting fields just outside and just inside, <span class=\"fl-inline\">E_n/2</span>, because the interior field is zero.</p><span class=\"fl-display\">p=\\sigma\\frac{E_n}{2}=\\frac{\\epsilon_0 E_n^2}{2}\\simeq39.8\\,\\mathrm{Pa}.</span><p>The pressure acts outward for either sign of charge. The factor of one half removes the element’s own field. Even this large field produces only tens of newtons per square metre.</p>",
    "heading": "Worked Example 7 - Electrostatic pressure",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can capacitor attraction reverse merely because a battery is connected?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. At a given geometry and voltage, both calculations give <span class=\"fl-inline\">F_x=V^2(dC/dx)/2</span>. Connecting a battery allows charge to enter or leave the plates. Differentiating only the capacitor energy at fixed voltage neglects the battery's work and gives the opposite sign.</p>"
   },
   {
    "heading": "Self-check · Widening a connected gap",
    "kind": "check",
    "body": "<p>Double the separation of ideal parallel plates quasistatically with the battery still attached. If the initial field energy is <span class=\"fl-inline\">U_0</span>, find the final field energy, the energy returned to the battery and the work supplied by the person pulling the plates apart.</p>",
    "answer": "<p>The capacitance and the charge both halve. At constant voltage the final field energy is <span class=\"fl-inline\">U_0/2</span>. The source receives charge <span class=\"fl-inline\">Q_0/2</span>, so it recovers <span class=\"fl-inline\">VQ_0/2=U_0</span>. Only half of this comes from the field.</p><span class=\"fl-display\">W_{\\rm pull}=\\Delta U_{\\rm cap}+U_0=-\\frac{U_0}{2}+U_0=\\frac{U_0}{2}.</span><p>The required positive pulling work is another check that the electric force is attractive.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The electrostatic energy of an ionic crystal",
  "page": 10,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"457\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-lattice.svg\" alt=\"In a square slice through a cubic ionic lattice a central positive ion is surrounded by negative nearest neighbors. Diagonal neighbors in the same plane have positive charge and contribute a repulsive term.\"></button><figcaption>A slice through a cubic ionic lattice shows competing contributions. The full energy sum also includes the layers in front of and behind this plane.</figcaption></figure>"
   },
   {
    "body": "<p>Place a positive ion at the origin of a sodium-chloride lattice. There are six nearest ions of opposite sign at distance <span class=\"fl-inline\">a</span>, twelve of like sign at <span class=\"fl-inline\">\\sqrt2\\,a</span> and eight of opposite sign at <span class=\"fl-inline\">\\sqrt3\\,a</span>. Factor <span class=\"fl-inline\">ke^2/a</span> out of the reference ion's interaction with its neighbors. The first terms are</p><span class=\"fl-display\">\\frac{U_{\\rm ref}}{ke^2/a}=-6+\\frac{12}{\\sqrt2}-\\frac{8}{\\sqrt3}+\\cdots.</span><p>Large contributions of opposite sign occur even after the nearest neighbors. An infinite ionic sum requires a prescribed convergence method such as Ewald summation. The first few shells illustrate the signs and geometry but give a poor numerical estimate.</p><p>Define <span class=\"fl-inline\">\\alpha</span> as the positive magnitude of the resulting dimensionless coefficient. Each formula unit contains two ions, and summing over reference ions counts every interaction twice. Those two factors cancel, giving the Coulomb energy per pair</p><span class=\"fl-display\">U_{\\mathrm{pair}}=-\\alpha \\frac{e^2}{4\\pi\\epsilon_0a}</span><p>For this structure <span class=\"fl-inline\">\\alpha\\simeq1.7476</span>. The coefficient depends on relative positions and signs. The common energy scale varies inversely with the spacing. Electronic overlap, polarization, zero-point motion and thermal vibrations lie outside this simple Coulomb sum.</p>",
    "heading": "Ionic binding and the Madelung sum"
   },
   {
    "body": "<p><b>Problem.</b> In an ionic crystal let <span class=\"fl-inline\">e^2/(4\\pi\\epsilon_0a)=5.12\\,\\mathrm{eV}</span> and the Madelung constant be <span class=\"fl-inline\">\\alpha=1.7476</span>. Estimate the Coulomb energy per ion pair relative to separated ions.</p><p><b>Solution.</b> For one reference ion, summing its interactions with the other ions gives <span class=\"fl-inline\">-\\alpha e^2/(4\\pi\\epsilon_0a)</span>. Summing over the two ions of a formula unit and dividing by two to avoid double counting leaves precisely one such factor per pair.</p><span class=\"fl-display\">U_{\\rm pair}=-1.7476(5.12\\,\\mathrm{eV})\\simeq-8.95\\,\\mathrm{eV}.</span><p>Electrostatic attraction lowers the energy. Short-range repulsion raises it at close separation. Vibrational energy also enters a comparison with measured dissociation energies, so this estimate describes the Coulomb part alone.</p>",
    "heading": "Worked Example 8 - Madelung estimate",
    "kind": "example"
   },
   {
    "body": "<p>For a purely attractive energy <span class=\"fl-inline\">-A/a</span> with <span class=\"fl-inline\">A&gt;0</span>, decreasing <span class=\"fl-inline\">a</span> always lowers the energy. At short range, overlapping electron clouds produce a steep repulsive contribution. Model it by a positive coefficient <span class=\"fl-inline\">B</span> and an exponent <span class=\"fl-inline\">n&gt;1</span>.</p><span class=\"fl-display\">U(a)=-\\frac Aa+\\frac B{a^n}\\quad (n&gt;1)</span><p>Let <span class=\"fl-inline\">a_0</span> be the equilibrium separation. Differentiate with respect to spacing and set the slope to zero.</p><span class=\"fl-display\">U'(a_0)=\\frac{A}{a_0^2}-\\frac{nB}{a_0^{n+1}}=0,\\qquad a_0^{n-1}=\\frac{nB}{A}.</span><p>This fixes the repulsive energy at equilibrium to <span class=\"fl-inline\">A/(na_0)</span>. Eliminate <span class=\"fl-inline\">B</span> from the energy and its second derivative.</p><span class=\"fl-display\">U(a_0)=-\\frac{A}{a_0}\\left(1-\\frac1n\\right),</span><span class=\"fl-display\">U''(a_0)=\\frac{(n-1)A}{a_0^3}&gt;0.</span><p>The positive curvature establishes a local minimum. The repulsion reduces the energy needed to separate the ions and determines how strongly the lattice resists small changes of spacing. Compressibility measurements can therefore constrain a model that a single binding energy would leave ambiguous.</p>",
    "heading": "Why attraction alone cannot select the lattice spacing"
   },
   {
    "body": "<p><b>Question.</b> Does a negative ionic lattice energy imply the pure Coulomb model predicts the observed spacing?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A negative value places the crystal below separated ions. To predict a stable spacing we also need <span class=\"fl-inline\">U'(a_0)=0</span> and positive curvature for a quadratic minimum. The Coulomb term alone has slope <span class=\"fl-inline\">A/a^2&gt;0</span> at every finite spacing.</p>"
   },
   {
    "heading": "Worked example 8A - Estimating the cost of compression",
    "kind": "example",
    "body": "<p>Suppose the magnitude of the Coulomb contribution at equilibrium is <span class=\"fl-inline\">A/a_0=9.0\\,\\mathrm{eV}</span> per pair and the repulsive exponent is <span class=\"fl-inline\">n=9</span>. Find the binding energy in this model and estimate the work per pair of reducing the spacing by one percent.</p><p><b>Solution.</b> Force balance fixes the repulsive contribution at <span class=\"fl-inline\">9.0/9=1.0\\,\\mathrm{eV}</span>. The energy is <span class=\"fl-inline\">-8.0\\,\\mathrm{eV}</span>, so complete separation costs <span class=\"fl-inline\">8.0\\,\\mathrm{eV}</span> per pair. The slope at equilibrium vanishes. Keep the leading quadratic change.</p><span class=\"fl-display\">\\Delta U\\simeq\\frac12U''(a_0)(0.01a_0)^2</span><span class=\"fl-display\">=\\frac12(9-1)(9.0\\,\\mathrm{eV})(0.01)^2=0.0036\\,\\mathrm{eV}.</span><p>A small fractional compression costs much less than dissociation. The curvature estimate neglects terms of third and higher order in the fractional change.</p>"
   },
   {
    "heading": "Self-check · Is the response symmetric?",
    "kind": "check",
    "body": "<p>At the same one percent change, does that quadratic estimate predict different work for compression and expansion? Use the full model to check which actually costs more.</p>",
    "answer": "<p>The quadratic term is unchanged by reversing the displacement. Put <span class=\"fl-inline\">s=a/a_0</span>. For this example the full energy change per pair is</p><span class=\"fl-display\">\\Delta U=(8-9/s+1/s^9)\\,\\mathrm{eV}.</span><p>At <span class=\"fl-inline\">s=0.99</span> it is about <span class=\"fl-inline\">3.76\\,\\mathrm{meV}</span>, and at <span class=\"fl-inline\">s=1.01</span> it is about <span class=\"fl-inline\">3.45\\,\\mathrm{meV}</span>. Compression costs more because the repulsion steepens rapidly as the ions approach.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Electrostatic energy in nuclei",
  "page": 12,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"454\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-protons.svg\" alt=\"A six by six grid shows six excluded diagonal entries, fifteen proton pairs above the diagonal and their fifteen reverse orderings below it.\"></button><figcaption>Read each cell as an ordered pair of protons. Excluding the diagonal leaves 30 ordered pairs. Keeping one triangle counts each of the 15 interactions once.</figcaption></figure>"
   },
   {
    "body": "<p>Mirror nuclei have their proton and neutron counts interchanged while the total mass number <span class=\"fl-inline\">A</span> stays fixed. Approximate charge symmetry of the strong interaction suggests comparing levels with the same spin, parity and corresponding internal structure. Similar excitation spacings across several levels are a useful test of that correspondence. Matching levels only by their order can fail if two levels cross.</p><p>Choose a consistent subtraction order, for example proton-richer minus neutron-richer. For a pair of corresponding states, separate the observed difference into</p><span class=\"fl-display\">\\Delta E_{\\mathrm{obs}}=\\Delta E_{\\mathrm{rest}}+\\Delta U_{\\mathrm{Coulomb}}+\\Delta E_{\\mathrm{structure}}</span><p>When comparing bare nuclear masses, include the change in the proton and neutron rest energies. Atomic masses also require consistent electron counts and binding corrections. What is left after the rest-energy subtraction can contain both Coulomb and structural shifts. Extracting a radius from it requires a model for the size of the latter.</p>",
    "heading": "Mirror nuclei as a controlled comparison"
   },
   {
    "body": "<p>Start with a uniform sphere of radius <span class=\"fl-inline\">R</span> and total charge <span class=\"fl-inline\">Ze</span>. Its Coulomb energy is <span class=\"fl-inline\">3kZ^2e^2/(5R)</span>. To see how this relates to distinct proton pairs, imagine sampling two independent points uniformly in that sphere. The continuum result includes a factor of one half from the double integral, so the mean inverse distance of a sampled pair is</p><span class=\"fl-display\">\\left\\langle\\frac1{r_{12}}\\right\\rangle=\\frac{2}{(Ze)^2}\\frac{3(Ze)^2}{5R}=\\frac{6}{5R}.</span><p>There are <span class=\"fl-inline\">Z(Z-1)/2</span> unordered pairs of distinct protons. Multiplying their count by the model's mean pair energy <span class=\"fl-inline\">ke^2\\langle1/r_{12}\\rangle</span> gives</p><span class=\"fl-display\">U_C\\approx \\frac35\\frac{Z(Z-1)e^2}{4\\pi\\epsilon_0R}</span><p>The two factors of two cancel. This expression has no self-pairs and vanishes at <span class=\"fl-inline\">Z=1</span>. It approximates the spatial distribution by independent uniform samples. Charge correlations, deformation and nuclear shell structure can modify that estimate.</p>",
    "heading": "Coulomb energy of a finite nucleus"
   },
   {
    "body": "<p><b>Problem.</b> A continuum estimate of nuclear Coulomb energy contains <span class=\"fl-inline\">Z^2</span>. Compare it with the distinct-proton factor <span class=\"fl-inline\">Z(Z-1)</span> for <span class=\"fl-inline\">Z=6</span>.</p><p><b>Solution.</b> With six choices for the first proton and five other protons for the second, the number of ordered pairs is <span class=\"fl-inline\">6\\times5=30</span>. There are 15 unordered pairs. Allowing a proton to pair with itself would add six spurious terms to the ordered count.</p><span class=\"fl-display\">\\frac{Z(Z-1)}{Z^2}=\\frac{30}{36}=\\frac56.</span><p>The same ratio holds if both counts are halved. Removing self-pairs reduces this estimate by one sixth, a substantial correction in a light nucleus. The fractional correction <span class=\"fl-inline\">1/Z</span> shrinks for large <span class=\"fl-inline\">Z</span>.</p>",
    "heading": "Worked Example 9 - Finite proton count",
    "kind": "example"
   },
   {
    "body": "<p>With a common nucleon number density <span class=\"fl-inline\">n_0</span>, a uniform sphere obeys <span class=\"fl-inline\">A=n_0(4\\pi R^3/3)</span>. Collect the density and geometric factors into <span class=\"fl-inline\">r_0=[3/(4\\pi n_0)]^{1/3}</span>.</p><span class=\"fl-display\">R=r_0A^{1/3}</span><p>The Coulomb energy then scales as <span class=\"fl-inline\">Z(Z-1)/A^{1/3}</span>. At a fixed proton fraction and large <span class=\"fl-inline\">A</span> this is approximately <span class=\"fl-inline\">A^{5/3}</span>, so the electrostatic cost per nucleon grows roughly as <span class=\"fl-inline\">A^{2/3}</span>. This change in cost affects nuclear stability. Scattering can test the inferred length scale, but a sharp model radius and a measured root-mean-square charge radius use different definitions.</p>",
    "heading": "Nuclear radius and density scaling"
   },
   {
    "body": "<p><b>Problem.</b> Compare the nuclear radii for mass numbers <span class=\"fl-inline\">A=64</span> and <span class=\"fl-inline\">A=8</span> in the constant-density model.</p><p><b>Solution.</b> At fixed nucleon density the volume is proportional to the mass number. Since spherical volume grows with the cube of radius, the common factors cancel in the ratio.</p><span class=\"fl-display\">\\left(\\frac{R_{64}}{R_8}\\right)^3=\\frac{64}{8}=8,\\qquad \\frac{R_{64}}{R_8}=2.</span><p>An eightfold increase in particle count doubles the radius. The argument uses an average density and roughly spherical shapes, so it gives a scale for comparing nuclei.</p>",
    "heading": "Worked Example 10 - Nuclear radius scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the mutual Coulomb energy estimate for a light nucleus contain <span class=\"fl-inline\">Z(Z-1)</span> in place of <span class=\"fl-inline\">Z^2</span>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each of the <span class=\"fl-inline\">Z</span> protons has <span class=\"fl-inline\">Z-1</span> other partners. This counts each pair twice, so the number of independent pairs is</p><span class=\"fl-display\">N_{\\rm pairs}=\\frac{Z(Z-1)}{2}.</span><p>The mutual energy must vanish for a single proton and contain just one pair for two protons. Keeping the self terms in <span class=\"fl-inline\">Z^2</span> fails that check. The fractional correction <span class=\"fl-inline\">1/Z</span> matters most for small nuclei.</p>"
   },
   {
    "heading": "Worked example 10A - Inferring a radius from a mirror shift",
    "kind": "example",
    "body": "<p>As a model exercise, take mirror partners with <span class=\"fl-inline\">Z=7</span> and <span class=\"fl-inline\">Z=6</span>, both at <span class=\"fl-inline\">A=13</span>. Suppose the proton-richer state is higher by <span class=\"fl-inline\">3.24\\,\\mathrm{MeV}</span> after subtracting rest-energy and structural contributions. Assume the same uniform radius for both and use <span class=\"fl-inline\">ke^2=1.44\\,\\mathrm{MeV\\,fm}</span>. Find <span class=\"fl-inline\">R</span>.</p><p><b>Solution.</b> The difference in the ordered distinct-pair factors is <span class=\"fl-inline\">7\\cdot6-6\\cdot5=12</span>. Taking the difference in the same order as the energies gives</p><span class=\"fl-display\">\\Delta U_C=\\frac35\\frac{12ke^2}{R}.</span><span class=\"fl-display\">R=\\frac{(3/5)(12)(1.44\\,\\mathrm{MeV\\,fm})}{3.24\\,\\mathrm{MeV}}=3.20\\,\\mathrm{fm}.</span><p>The positive difference is expected because the seventh proton has six new partners. These numbers illustrate the inversion of a model, without claiming a measured radius for either nucleus.</p>"
   },
   {
    "heading": "Self-check · Which radius is being compared?",
    "kind": "check",
    "body": "<p>What root-mean-square radius would the sharp, uniformly charged sphere of radius <span class=\"fl-inline\">3.20\\,\\mathrm{fm}</span> have? Can it be compared directly with the outer radius?</p>",
    "answer": "<p>A radial shell contributes in proportion to <span class=\"fl-inline\">r^2\\,dr</span>. Average <span class=\"fl-inline\">r^2</span> using this weight before taking the square root.</p><span class=\"fl-display\">\\langle r^2\\rangle=\\frac{\\int_0^R r^4\\,dr}{\\int_0^R r^2\\,dr}=\\frac35R^2.</span><p>Thus <span class=\"fl-inline\">r_{\\rm rms}=\\sqrt{3/5}\\,R\\simeq2.48\\,\\mathrm{fm}</span>. The two radii differ even for the same charge distribution.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Energy in the electrostatic field",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"443\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-gap.svg\" alt=\"The approximately uniform field occupies the gap of thickness d between two plates each of area A. With edge effects neglected, the total field energy is the density multiplied by A times d.\"></button><figcaption>The shaded gap contains nearly uniform energy density. Multiplying by the gap volume gives the stored energy when fringing is negligible.</figcaption></figure>"
   },
   {
    "body": "<p>Start with a smooth, localized charge distribution in vacuum. Take the potential to vanish at infinity. Replace <span class=\"fl-inline\">\\rho</span> in the assembly energy by <span class=\"fl-inline\">-\\epsilon_0\\nabla^2\\phi</span>.</p><span class=\"fl-display\">U=\\frac12\\int\\rho\\phi\\,dV=-\\frac{\\epsilon_0}{2}\\int\\phi\\nabla^2\\phi\\,dV.</span><p>The product rule separates a square from a divergence.</p><span class=\"fl-display\">\\phi\\nabla^2\\phi=\\nabla\\cdot(\\phi\\nabla\\phi)-|\\nabla\\phi|^2.</span><p>The divergence gives a flux through the outer boundary. With the stated falloff, this flux vanishes as the boundary recedes to infinity. The surviving term has a positive sign. Since <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>,</p><span class=\"fl-display\">U=\\frac{\\epsilon_0 }2\\int E^2\\,dV</span><p>This expression includes the work of building the entire smooth distribution. For two extended charge clouds the square contains both self-energies and their interaction. After subtraction of the separate self-energies, the remaining term <span class=\"fl-inline\">\\epsilon_0\\int\\mathbf E_1\\cdot\\mathbf E_2\\,dV</span> can be negative without contradicting the positive total.</p>",
    "heading": "From charge energy to field energy"
   },
   {
    "body": "<p><b>Problem.</b> Show that integrating <i>u<sub>E</sub></i> between parallel plates reproduces capacitor energy.</p><p><b>Solution.</b> Away from the plate edges, <span class=\"fl-inline\">E=V/d</span> throughout a volume <span class=\"fl-inline\">Ad</span>. Uniform energy density makes the integral a multiplication.</p><span class=\"fl-display\">U=\\frac{\\epsilon_0}{2}\\left(\\frac{V}{d}\\right)^2Ad=\\frac{\\epsilon_0 A}{2d}V^2.</span><p>Identify <span class=\"fl-inline\">\\epsilon_0A/d</span> as the plate capacitance <span class=\"fl-inline\">C</span>. This yields <span class=\"fl-inline\">CV^2/2</span>, the same result as assembling charge by integrating the rising voltage <span class=\"fl-inline\">q/C</span> from <span class=\"fl-inline\">q=0</span> to <span class=\"fl-inline\">q=CV</span>. The gap contains no free charge. The field there accounts for the stored energy in this approximation.</p>",
    "heading": "Worked Example 11 - Uniform capacitor field",
    "kind": "example"
   },
   {
    "body": "<p>The field expression assigns energy to a small vacuum volume <span class=\"fl-inline\">dV</span> even when no charges occupy it. Its electric energy per unit volume is</p><span class=\"fl-display\">u_E=\\frac12\\epsilon_0 E^2</span><p>A local conservation law must also explain how this energy changes. For time-dependent fields in vacuum include magnetic energy <span class=\"fl-inline\">u_B=B^2/(2\\mu_0)</span> and the flux <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>. Maxwell's equations give the stronger, dynamical balance</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V(u_E+u_B)\\,dV=-\\oint_{\\partial V}\\mathbf S\\cdot d\\mathbf a-\\int_V\\mathbf J\\cdot\\mathbf E\\,dV.</span><p>Positive outward flux removes energy from the region. Positive <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span> transfers it to matter. A wave can carry energy through an empty region entirely through the flux term. The static integration by parts identifies a stored energy consistent with this law, but cannot by itself determine the flux. In material media one must also specify how polarization and magnetization energy are counted.</p>",
    "heading": "Local storage and energy flow"
   },
   {
    "body": "<p>On a finite volume define <span class=\"fl-inline\">U=\\tfrac12\\int_V\\rho\\phi\\,dV</span>, using the actual potential including contributions from sources outside <span class=\"fl-inline\">V</span>. The divergence theorem now gives the full identity</p><span class=\"fl-display\">U=\\frac{\\epsilon_0 }2\\int E^2\\,dV-\\frac{\\epsilon_0 }2\\oint\\phi \\nabla \\phi \\cdot  d\\mathbf a</span><p>The second term is <span class=\"fl-inline\">+\\tfrac{\\epsilon_0}{2}\\oint_{\\partial V}\\phi\\mathbf E\\cdot d\\mathbf a</span> when written using the electric field. At large distance <span class=\"fl-inline\">R</span> from a localized net charge, <span class=\"fl-inline\">\\phi</span> falls as <span class=\"fl-inline\">1/R</span> and <span class=\"fl-inline\">|\\mathbf E|</span> as <span class=\"fl-inline\">1/R^2</span>. Multiplying by the enclosing area leaves a term of order <span class=\"fl-inline\">1/R</span>.</p><p>A finite computational box, a periodic cell or an ideal infinite capacitor needs its own boundary argument. In particular, the charge integral in a volume free of sources can vanish even when the field integral there is positive. Then the surface term must cancel it.</p>",
    "heading": "What remains at a finite boundary"
   },
   {
    "body": "<p><b>Question.</b> Can a charge-free region contain electrostatic energy?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Consider the vacuum between two large oppositely charged plates, far from their edges. There is no volume charge in the gap, yet the field there is nearly uniform. A small volume <span class=\"fl-inline\">\\Delta V</span> in the gap stores</p><span class=\"fl-display\">\\Delta U=\\frac{\\epsilon_0 E^2}{2}\\Delta V.</span><p>Zero charge density fixes the divergence of the field. Boundary charges can still produce a nonzero field throughout the gap.</p>"
   },
   {
    "heading": "Worked example 11A - A box cut out of a capacitor gap",
    "kind": "example",
    "body": "<p>Choose an imaginary rectangular box entirely in the uniform vacuum field <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf z}</span> between large charged plates. The box has cap area <span class=\"fl-inline\">A</span> and height <span class=\"fl-inline\">h</span>. Use <span class=\"fl-inline\">\\phi(z)=\\phi_0-Ez</span> with its lower cap at <span class=\"fl-inline\">z=0</span>. Evaluate both terms in the finite-volume identity.</p><p><b>Solution.</b> The field integral gives <span class=\"fl-inline\">\\epsilon_0 E^2Ah/2</span>. The sides carry no normal electric flux. The upper cap points along <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>, and the lower one points along <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>. Hence</p><span class=\"fl-display\">\\oint\\phi\\mathbf E\\cdot d\\mathbf a=EA[\\phi(h)-\\phi(0)]=-E^2Ah.</span><p>The surface contribution is <span class=\"fl-inline\">-\\epsilon_0 E^2Ah/2</span>. The two terms sum to zero, as required by <span class=\"fl-inline\">\\rho=0</span> throughout the box. The box still contains the positive field energy accounted for by the first term.</p>"
   },
   {
    "heading": "Self-check · Shifting the potential reference",
    "kind": "check",
    "body": "<p>Add the same constant <span class=\"fl-inline\">C</span> to the potential on both caps. How does the surface term change? What would the general change be for a closed box containing net charge <span class=\"fl-inline\">Q</span>?</p>",
    "answer": "<p>In the empty box the two added fluxes cancel. More generally the field is unchanged and Gauss's law gives</p><span class=\"fl-display\">\\Delta U_{\\rm surface}=\\frac{\\epsilon_0 C}{2}\\oint\\mathbf E\\cdot d\\mathbf a=\\frac{CQ}{2}.</span><p>This is exactly the change in <span class=\"fl-inline\">\\tfrac12\\int_V\\rho\\phi\\,dV</span>. It leaves the field energy unchanged and explains why the boundary reference must be specified.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The energy of a point charge",
  "page": 16,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"468\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii08-cutoff.svg\" alt=\"Both axes are scaled to the values at reference radius R. Halving the cutoff doubles exterior field energy. As the cutoff tends to zero, this energy grows without bound.\"></button><figcaption>The vertical axis gives exterior energy in units of its value at radius R. Halving the cutoff doubles this energy. No finite limit remains as the cutoff goes to zero.</figcaption></figure>"
   },
   {
    "body": "<p>Outside the origin a point charge has a radial field of magnitude <span class=\"fl-inline\">|q|/(4\\pi\\epsilon_0 r^2)</span>. Its energy density grows as <span class=\"fl-inline\">r^{-4}</span> toward the charge. The volume of a spherical layer contributes two powers of radius, leaving</p><span class=\"fl-display\">dU=\\frac{\\epsilon_0 E^2}{2}\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0}\\frac{dr}{r^2}.</span><p>Keep a finite inner radius <span class=\"fl-inline\">r_c&gt;0</span> and outer radius <span class=\"fl-inline\">R</span> while integrating. Then the contribution is</p><span class=\"fl-display\">U(r_c&lt;r&lt;R)=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1{r_c}-\\frac1R\\right).</span><p>Increasing the outer radius without bound removes the second term.</p><span class=\"fl-display\">U(r&gt;r_c)=\\frac{q^2}{8\\pi\\epsilon_0 r_c}</span><p>The divergence occurs only when we extend the classical point-charge law to arbitrarily small radius. In particular, a larger distant volume contributes a finite correction. Subtracting the same fixed self-energies when comparing separated point charges at different positions can give a finite interaction change even though a single ideal charge has infinite field energy.</p>",
    "heading": "Where the point-charge energy diverges"
   },
   {
    "body": "<p><b>Problem.</b> Find classical exterior energy for charge <i>q</i> outside radius <i>r<sub>c</sub></i>.</p><p><b>Solution.</b> The volume of a thin shell is <span class=\"fl-inline\">4\\pi r^2\\,dr</span>, and the Coulomb field falls as <span class=\"fl-inline\">1/r^2</span>. Multiply the shell volume by <span class=\"fl-inline\">\\epsilon_0E^2/2</span>.</p><span class=\"fl-display\">dU=\\frac{q^2}{8\\pi\\epsilon_0}\\frac{dr}{r^2}.</span><span class=\"fl-display\">U_{\\rm out}=\\frac{q^2}{8\\pi\\epsilon_0}\\left[-\\frac1r\\right]_{r_c}^{\\infty}=\\frac{q^2}{8\\pi\\epsilon_0r_c}.</span><p>The contribution from infinity vanishes. The shell between <span class=\"fl-inline\">r_c</span> and <span class=\"fl-inline\">2r_c</span> alone contains half this exterior energy. Halving the cutoff adds as much as was already present, explaining the sensitivity to the inner boundary.</p>",
    "heading": "Worked Example 12 - Cutoff self-energy",
    "kind": "example"
   },
   {
    "body": "<p>Replace the point by a uniformly charged thin shell of radius <span class=\"fl-inline\">a</span>. It has no internal electric field. Its exterior field is the original point-charge field for <span class=\"fl-inline\">r&gt;a</span>, so the exterior integral now accounts for the whole energy.</p><span class=\"fl-display\">U_{\\mathrm{shell}}=\\frac12\\frac{q^2}{4\\pi\\epsilon_0a}</span><p>A solid sphere with uniform volume density has exactly the same exterior field. Inside, however, <span class=\"fl-inline\">E(r)=kqr/a^3</span> for the radial component, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. The extra interior energy is</p><span class=\"fl-display\">U_{\\rm in}=\\frac{kq^2}{2a^6}\\int_0^a r^4\\,dr=\\frac{kq^2}{10a}.</span><p>Adding this to the shell value gives <span class=\"fl-inline\">3kq^2/(5a)</span>. Thus a cutoff fixes the exterior contribution but leaves the interior model undetermined. Both distributions become singular as <span class=\"fl-inline\">a\\to0</span>. Choosing a convenient cutoff supplies neither evidence for a particular particle radius nor a complete microscopic theory of self-energy.</p>",
    "heading": "What a finite radius changes"
   },
   {
    "body": "<p><b>Question.</b> Which integration limit causes the divergence of a point charge's electrostatic field energy?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The field falls as <span class=\"fl-inline\">1/r^2</span>, so its energy density falls as <span class=\"fl-inline\">1/r^4</span>. A spherical shell has volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>, leaving an integral proportional to</p><span class=\"fl-display\">\\int_a^R\\frac{dr}{r^2}=\\frac1a-\\frac1R.</span><p>Sending <span class=\"fl-inline\">R</span> to infinity removes the second term. Sending the inner radius <span class=\"fl-inline\">a</span> to zero makes the first term unbounded. The divergence comes from the immediate neighborhood of the charge.</p>"
   },
   {
    "heading": "Self-check · Identical exterior fields",
    "kind": "check",
    "body": "<p>A shell and a uniformly charged solid sphere have the same charge and outer radius <span class=\"fl-inline\">a</span>. An instrument measures the energy at all radii <span class=\"fl-inline\">r\\ge2a</span>. Can it distinguish them? What fraction of each total energy lies in its measurement region?</p>",
    "answer": "<p>The exterior fields coincide. Integrating from <span class=\"fl-inline\">2a</span> to infinity gives <span class=\"fl-inline\">kq^2/(4a)</span> in either experiment. Divide by each model's total energy.</p><span class=\"fl-display\">f_{\\rm shell}=\\frac{1/4}{1/2}=\\frac12,\\qquad f_{\\rm solid}=\\frac{1/4}{3/5}=\\frac5{12}.</span><p>The two measured energies are equal. Their fractions differ because the solid sphere also stores energy in its interior.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 19,
  "groups": [
   {
    "body": "<p>The pair sum emphasizes relationships between charges. Assembly work emphasizes a reversible path. Capacitor formulas compress geometry into capacitance. Field energy assigns a nonnegative density to space. For a well-posed finite classical system, these routes agree after their bookkeeping conventions are aligned. Disagreement is diagnostic: a missed pair gives a factor error, a forgotten voltage source gives a force-sign paradox, a dropped boundary term gives a domain error, and an ideal point source exposes a short-distance divergence.</p><p>A useful comparison is a charged conducting sphere. Capacitance gives <i>C=4πε<sub>0</sub>a</i>, hence <i>U=Q<sup>2</sup>/(8πε<sub>0</sub>a)</i>. Integrating the exterior Coulomb field gives the same result. Shrinking <i>a</i> reveals the same inverse-radius growth as a cutoff point-charge calculation. A uniform volume sphere instead has coefficient <i>3/5</i> multiplying <i>Q<sup>2</sup>/(4πε<sub>0</sub>a)</i>, because its field exists inside as well as outside and its pair separations differ. The coefficient remembers the charge distribution.</p>",
    "heading": "Synthesis: four ledgers for one electrostatic state"
   },
   {
    "body": "<p><b>Misconception: potential energy is always positive because field energy density is positive.</b> Mutual energy of unlike point charges can be negative relative to infinite separation. For distributions involving opposite charges, self and interaction terms must be distinguished; an idealized subtraction can leave a negative interaction energy even while each regularized total field density is nonnegative.</p><p><b>Misconception:</b> <i>U=CV<sup>2</sup>/2</i> <b>means increasing capacitance at fixed voltage must oppose attraction.</b> The battery is exchanging energy and charge. The capacitor alone is not the complete system.</p><p><b>Misconception: a Madelung sum alone predicts a crystal.</b> Pure attraction has no stable short-distance minimum. Repulsion and vibrational physics are indispensable corrections.</p><p><b>Misconception: similar mirror-nucleus spectra prove every nuclear force is identical.</b> They support approximate charge symmetry of strong interactions; Coulomb forces and smaller symmetry-breaking effects remain.</p><p><b>Misconception:</b> <i>u<sub>E</sub></i> <b>vanishes wherever</b> <i>ρ=0</i><b>.</b> A field can occupy empty space. Source location and energy location are different questions.</p><p><b>Misconception: a finite cutoff solves elementary-particle structure.</b> It regularizes a classical integral and exposes sensitivity; it does not establish a microscopic radius or mechanism.</p>",
    "heading": "Misconceptions and repairs",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 19,
  "groups": [
   {
    "body": "<ul><li>Sum Coulomb energy over unordered charge pairs.</li><li>Continuous charge energy <i>½∫ρφ dV</i> needs one half because total potential counts each pair twice.</li><li>A uniform charged sphere has energy proportional to <i>Q<sup>2</sup>/a</i> with coefficient <i>3/5</i> on the standard Coulomb scale.</li><li>Capacitor energy is <i>Q<sup>2</sup>/(2C)=QV/2=CV<sup>2</sup>/2</i>.</li><li>Mechanical force comes from an energy derivative under the actual electrical constraint.</li><li>At fixed voltage, include source work; capacitor energy alone is an incomplete ledger.</li><li>Electrostatic pressure on a vacuum conductor surface is <i>ε<sub>0</sub>E<sup>2</sup>/2</i>.</li><li>Ionic lattice binding is dominated by a signed geometric Coulomb sum plus short-range and vibrational corrections.</li><li>Mirror nuclei permit differential extraction of Coulomb energy from largely shared strong-interaction structure.</li><li>Field energy is <i>(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV</i> when the boundary term is treated correctly.</li><li>The classical point-charge self-energy diverges at the inner limit.</li></ul><p><b>Comparing energy calculations.</b> Identify the initial and final states and include any work done by external sources or supports. Decide whether a capacitor is isolated or connected to a fixed voltage before differentiating its energy. The pair sum for localized charges and the all-space field integral should agree when self-energies and boundary terms are treated consistently. At fixed geometry in a linear medium, doubling every charge doubles every potential and multiplies the electrostatic energy by four.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">U=\\sum_{i&lt;j}\\frac{q_iq_j}{4\\pi\\epsilon_0r_{ij}},\\quad  U=\\frac12\\int\\rho \\phi \\,dV</span><span class=\"fl-display\">U_{\\text{uniform sphere}}=\\frac35\\frac{Q^2}{4\\pi\\epsilon_0a},\\quad  U_{\\mathrm{shell}}=\\frac12\\frac{Q^2}{4\\pi\\epsilon_0a}</span><span class=\"fl-display\">U_{\\mathrm{capacitor}}=\\frac{Q^2}{2C}=\\frac12 QV=\\frac12 CV^2</span><span class=\"fl-display\">p=\\frac{\\sigma ^2}{2\\epsilon_0 }=\\frac12\\epsilon_0 E^2</span><span class=\"fl-display\">U_{\\mathrm{lattice}}=-\\alpha \\frac{e^2}{4\\pi\\epsilon_0a},\\quad  R=r_0A^{1/3}</span><span class=\"fl-display\">u_E=\\frac12\\epsilon_0 E^2,\\quad  U=\\frac{\\epsilon_0 }2\\int E^2\\,dV</span><span class=\"fl-display\">U(r&gt;r_c)=\\frac{q^2}{8\\pi\\epsilon_0 r_c}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Assembly work:</b> Reversible work required to construct a charge configuration from a reference state. <b>Capacitance:</b> The ratio <i>Q/V</i> for a linear two-conductor system. <b>Coulomb displacement energy:</b> An energy shift associated with changed proton-proton electrostatic interaction. <b>Electrostatic pressure:</b> Normal force per area associated with a conductor's surface field. <b>Field-energy density:</b> Vacuum energy per volume <i>ε<sub>0</sub>E<sup>2</sup>/2</i>. <b>Local conservation:</b> Accounting in which energy change in a region is tied to local work and boundary flow. <b>Madelung constant:</b> A dimensionless signed lattice sum fixed by crystal geometry. <b>Mirror nuclei:</b> Nuclei with interchanged proton and neutron counts used to compare charge-symmetric structure. <b>Regularization:</b> Introduction of a cutoff or finite structure to make a divergent expression finite and expose its dependence. <b>Self-energy:</b> Energy attributed to assembling or sustaining one charge distribution, distinct from mutual energy between separate ideal point charges. <b>Surface term:</b> Boundary contribution produced by an integration-by-parts transformation. <b>Virtual work:</b> Inference of generalized force from an infinitesimal energy change under a stated constraint.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
