Feynman.add('2-27', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 5,
  "why": "<p>Imagine charge in box A falls by <span class=\"fl-inline\">1\\,\\mathrm C</span> while the charge in a distant box B increases by the same amount. Their sum is fixed. If no current crosses either box, the changes violate local conservation in each box separately.</p>",
  "other": {
   "B": "<p>Pass a charged bunch through a small box. Its density rises as charge enters and falls as charge leaves, with the same total charge in the larger system throughout.</p>",
   "C": "<p>A loss in A can cancel a gain in B in this sum. The sum alone gives no account of transport across either boundary.</p>",
   "D": "<p>A charged sphere can keep a steady excess of positive charge with no current. Local balance constrains changes and allows a nonzero initial charge.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 5,
  "why": "<p>Positive divergence measures net current leaving a small volume per unit volume. Its negative gives the local rate of charge accumulation. Integrating over a fixed volume and applying the divergence theorem gives</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\rho\\,dV=-\\oint_{\\partial V}\\mathbf J\\cdot d\\mathbf a.</span>",
  "other": {
   "B": "<p>At a point with net outflow, this sign would give increasing charge density. The outward current must deplete the charge inside.</p>",
   "C": "<p>This is the special case of a steady density. It excludes the accumulation of charge on a capacitor plate as it charges.</p>",
   "D": "<p>The conventional current already includes the transported charge per volume. For a single carrier species <span class=\"fl-inline\">\\mathbf J=\\rho\\mathbf v</span>, so multiplying again counts that density twice.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 6,
  "why": "<p>With the normal pointing out, the continuity equation sets the enclosed charge rate equal to minus the net outward current. For example, <span class=\"fl-inline\">+2\\,\\mathrm A</span> outward means <span class=\"fl-inline\">dQ/dt=-2\\,\\mathrm{C/s}</span>. Reversing every current reverses that rate.</p>",
  "other": {
   "B": "<p>An increase requires more signed charge flowing in than out. That would give a negative integral with this outward normal.</p>",
   "C": "<p>The flux fixes a derivative. A box initially carrying <span class=\"fl-inline\">-3\\,\\mathrm C</span> can lose <span class=\"fl-inline\">1\\,\\mathrm C</span> of positive charge and end up at <span class=\"fl-inline\">-4\\,\\mathrm C</span>.</p>",
   "D": "<p>Currents of <span class=\"fl-inline\">3\\,\\mathrm A</span> out and <span class=\"fl-inline\">1\\,\\mathrm A</span> in give a positive integral despite the inward current on one patch.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 6,
  "why": "<p>Suppose two events separated along <span class=\"fl-inline\">x</span> have <span class=\"fl-inline\">\\Delta t=0</span> and <span class=\"fl-inline\">\\Delta x\\ne0</span>. A frame moving along <span class=\"fl-inline\">x</span> assigns them a time difference</p><span class=\"fl-display\">\\Delta t'=-\\frac{\\gamma v\\Delta x}{c^2}.</span><p>The local relation <span class=\"fl-inline\">\\partial_\\mu J^\\mu=0</span> holds in every frame without relying on a simultaneous transfer between distant points.</p>",
  "other": {
   "A": "<p>A spacelike separation has no frame in which the events coincide in space. For <span class=\"fl-inline\">\\Delta t=0</span> the longitudinal separation becomes <span class=\"fl-inline\">\\gamma\\Delta x</span>.</p>",
   "B": "<p>Reversing a boost along the separation reverses the sign of the transformed time difference. Either event can occur first in the new coordinates.</p>",
   "D": "<p>Equality of the charges refers to what is transferred. The Lorentz transformation of the times also involves the distance between the two events.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 6,
  "why": "<p>For a continuously differentiable current in a volume with a piecewise smooth closed boundary, use the divergence theorem with the outward normal.</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf J\\cdot d\\mathbf a=\\int_V\\nabla\\cdot\\mathbf J\\,dV</span><p>A singular source inside calls for a weak formulation or explicit treatment of the singularity.</p>",
  "other": {
   "A": "<p>Divergence counts excess outward flux per volume with a positive sign. The minus sign belongs in the relation of outward current to the rate of change of charge.</p>",
   "B": "<p>Sources and sinks of equal strengths cancel in the net flux. The absolute value would make their contributions add.</p>",
   "D": "<p>The curl measures circulation. For <span class=\"fl-inline\">\\mathbf J=k\\mathbf r</span> the curl vanishes while the divergence is <span class=\"fl-inline\">3k</span>, giving a finite flux for <span class=\"fl-inline\">k\\ne0</span>.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 7,
  "why": "<p>A continuous residual that is positive at a point stays positive throughout some small neighborhood. Its integral there cannot be zero. The same argument excludes a negative value. For a point charge, use <span class=\"fl-inline\">\\rho=q\\delta^3(\\mathbf x-\\mathbf r(t))</span> and <span class=\"fl-inline\">\\mathbf J=\\rho\\dot{\\mathbf r}</span> in the integrated or distributional equation.</p>",
  "other": {
   "A": "<p>The function <span class=\"fl-inline\">R=x</span> integrates to zero on a cube centered at the origin. The two halves still have opposite nonzero residuals.</p>",
   "B": "<p>Put the origin at that center. A residual proportional to <span class=\"fl-inline\">x</span> still cancels between the two hemispheres for every radius.</p>",
   "D": "<p>A sine wave with one complete period across each cell averages to zero in each one. Resolving smaller regions reveals its variation.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 7,
  "why": "<p>A moving boundary of velocity <span class=\"fl-inline\">\\mathbf w</span> sweeps charge into or out of the volume. The Reynolds transport theorem adds that swept amount to the integral of the local rate, giving the relative-current form</p><span class=\"fl-display\">\\frac{dQ}{dt}=-\\oint_{\\partial V(t)}(\\mathbf J-\\rho\\mathbf w)\\cdot d\\mathbf a .</span><p>A surface moving with a single carrier population encloses a fixed amount when <span class=\"fl-inline\">\\mathbf J=\\rho\\mathbf w</span>.</p>",
  "other": {
   "A": "<p>Even in a stationary charge cloud with <span class=\"fl-inline\">\\mathbf J=0</span>, an expanding surface encloses more charge. The swept volume contributes to the balance.</p>",
   "C": "<p>A boundary moving with the charges has <span class=\"fl-inline\">\\mathbf J=\\rho\\mathbf w</span>. The plus sign would double the current when there is no relative crossing.</p>",
   "D": "<p>Holding the boundary fixed would set this expression to zero. Charges can still cross that fixed boundary with current density <span class=\"fl-inline\">\\mathbf J</span>.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 8,
  "why": "<p>The component <span class=\"fl-inline\">\\Pi_{ij}</span> records transport of the <span class=\"fl-inline\">i</span> component of momentum through a plane normal to <span class=\"fl-inline\">j</span>. This allows sideways transfer as well as normal pressure. Energy is a scalar, so its flux <span class=\"fl-inline\">\\mathbf S</span> requires only the direction of crossing.</p>",
  "other": {
   "A": "<p>A shearing force transfers tangential momentum through the surface. An isotropic pressure describes only a special case.</p>",
   "B": "<p>Rotate the surface from perpendicular to parallel to a beam. The crossing rate changes while the beam momentum direction stays fixed.</p>",
   "C": "<p>A particle moving obliquely can carry <span class=\"fl-inline\">x</span> momentum across a plane of constant <span class=\"fl-inline\">y</span>. That contribution is an off-diagonal entry.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 8,
  "why": "<p>Draw a closed surface and label its outward normal. If only field energy is counted, <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span> represents power transferred to matter per volume. Counting both fields and matter cancels that internal exchange, while material energy crossing the surface must still be included.</p>",
  "other": {
   "A": "<p>A capacitor can store energy while it charges. Whether input equals output depends on how much energy accumulates in the chosen system.</p>",
   "B": "<p>If the charges and fields are both inside the energy account, work on the charges transfers energy internally. Counting it again as an external loss double counts it.</p>",
   "C": "<p>A pulse may enter one face and leave through another. Both contributions enter the change of stored energy.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 8,
  "why": "<p>In SI take <span class=\"fl-inline\">J^\\mu=(c\\rho,\\mathbf J)</span> with <span class=\"fl-inline\">x^0=ct</span>. Contracting the derivative with the current cancels the two time-component conversion factors.</p><span class=\"fl-display\">\\partial_\\mu J^\\mu=\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0</span><p>This scalar equation states the local balance in every inertial frame.</p>",
  "other": {
   "A": "<p>A steady circulating current can have nonzero spatial curl while its divergence vanishes. The antisymmetric derivatives would forbid such a flow.</p>",
   "C": "<p>A static charge cloud can have a nonuniform density. These equations would force every component to be constant in both space and time.</p>",
   "D": "<p>In the rest frame of nonzero stationary charge density the current has only a time component. Its squared length has magnitude <span class=\"fl-inline\">c^2\\rho^2</span>, yet charge is conserved.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 9,
  "why": "<p>Dot <span class=\"fl-inline\">q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span> with the particle's velocity. The cross product is perpendicular to that velocity, leaving only <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span>. If <span class=\"fl-inline\">\\mathbf E</span> is perpendicular as well, the instantaneous mechanical power is zero.</p>",
  "other": {
   "B": "<p>This isolates a term that vanishes identically. A charge accelerating along an electric field can still gain kinetic energy.</p>",
   "C": "<p>This would predict the same power for motion along and against the field. Reversing the velocity reverses the power at a given point.</p>",
   "D": "<p>The cross product is largest for transverse motion. In that geometry the electric force is perpendicular to the displacement and does no work.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 9,
  "why": "<p>Add <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span> over carriers in a small region and divide by its volume. The sum of charge times velocity per volume is <span class=\"fl-inline\">\\mathbf J</span>. In an ohmic resistor with <span class=\"fl-inline\">\\sigma&gt;0</span> this gives</p><span class=\"fl-display\">p_{\\rm matter}=\\mathbf J\\cdot\\mathbf E=\\sigma E^2\\ge0.</span>",
  "other": {
   "A": "<p>In an ohmic conductor the current is parallel to the electric field. This expression vanishes even when the conductor heats up.</p>",
   "B": "<p>That is the exchange term in the field's own balance. The matter account takes the opposite sign.</p>",
   "D": "<p>Energy arriving by flux can also build up the local field. The power delivered to matter excludes the amount <span class=\"fl-inline\">\\partial_t u</span> going into storage.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>A positive dot product means that the electric force does positive work on the carriers. The field equation contains <span class=\"fl-inline\">-\\mathbf J\\cdot\\mathbf E</span> for this exchange. A driven generator region can have the opposite sign and return energy to the fields.</p>",
  "other": {
   "A": "<p>Dotting each magnetic force with its carrier velocity gives zero. The transfer here measures work by the electric field.</p>",
   "B": "<p>In a steady resistor, the inflow of field energy balances the continuous transfer to thermal motion. Neither stored field energy nor current needs to change.</p>",
   "C": "<p>A generator region would have the opposite sign. Here <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span> enters the matter account as a positive power density.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 10,
  "why": "<p>Integrate the local equation over a fixed volume and use the divergence theorem. The power leaving and the power given to matter both reduce stored field energy.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d}{dt}\\int_V u\\,dV={}&amp;-\\oint_{\\partial V}\\mathbf S\\cdot d\\mathbf a\\\\&amp;-\\int_V\\mathbf J\\cdot\\mathbf E\\,dV.\\end{aligned}</span>",
  "other": {
   "A": "<p>Set the divergence to zero in an absorbing region. This sign predicts a gain of stored field energy while the field also delivers work to matter.</p>",
   "C": "<p>Without charges a pulse leaving a volume reduces the stored energy. This equation would give an increase for positive net outflow.</p>",
   "D": "<p>This reverses both signs when solving for <span class=\"fl-inline\">\\partial_t u</span>. Net outflow and work done by the field each decrease the energy left in the field.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 11,
  "why": "<p>In steady state the field energy inside a surface enclosing the resistor is constant. For positive absorbed power <span class=\"fl-inline\">VI</span> the signed surface flux is</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf S\\cdot d\\mathbf a=-VI.</span><p>A <span class=\"fl-inline\">12\\,\\mathrm V</span> drop with <span class=\"fl-inline\">2\\,\\mathrm A</span> through the resistor therefore means <span class=\"fl-inline\">24\\,\\mathrm W</span> flows inward.</p>",
  "other": {
   "B": "<p>Heat leaving the resistor is a material energy loss. An additional outward electromagnetic flux would drain the field while it is doing work on the carriers.</p>",
   "C": "<p>For steady fields <span class=\"fl-inline\">\\partial_t(B^2/2\\mu_0)=0</span>. A sustained power supply cannot come from depletion of that fixed store.</p>",
   "D": "<p>Integrate Poynting's theorem with both zero flux and zero storage change. It predicts zero total electrical work, in conflict with <span class=\"fl-inline\">I^2R&gt;0</span>.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 11,
  "why": "<p>A non-electrical drive can push the current against the local electric field. Inside the active region of a generator, <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E&lt;0</span> gives a positive source <span class=\"fl-inline\">-\\mathbf J\\cdot\\mathbf E</span> in the field-energy equation. That power can flow to an external load.</p>",
  "other": {
   "A": "<p>In that model <span class=\"fl-inline\">\\mathbf J=\\sigma\\mathbf E</span> gives <span class=\"fl-inline\">\\sigma E^2\\geq0</span>. An additional drive can push charge against the electric force.</p>",
   "C": "<p>The field receives energy from matter, but a large enough positive divergence of <span class=\"fl-inline\">\\mathbf S</span> can carry it away as fast as it arrives or faster.</p>",
   "D": "<p>Any obtuse angle gives a negative dot product. For instance, at <span class=\"fl-inline\">120^\\circ</span> the result is <span class=\"fl-inline\">-JE/2</span>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 11,
  "why": "<p>A particle stream crossing a boundary carries kinetic and possibly internal energy. An open control volume must include that flux in addition to electromagnetic power. A boundary impermeable to matter removes the particle term even if radiation still passes through.</p>",
  "other": {
   "A": "<p>A neutral beam carries kinetic energy through the boundary while transporting no net charge. Its energy per particle and crossing rate both matter.</p>",
   "B": "<p>A steady beam can cross both ends of the volume while the total kinetic energy inside remains fixed. Storage and boundary transport are separate terms.</p>",
   "D": "<p>Even in a field-free region a moving particle enters with energy acquired earlier. Its local rate of electromagnetic work may be zero at the crossing.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 12,
  "why": "<p>The balance specifies <span class=\"fl-inline\">\\partial_t u+\\nabla\\cdot\\mathbf S=-\\mathbf J\\cdot\\mathbf E</span>. Maxwell's equations supply a useful pair of field expressions. Adding <span class=\"fl-inline\">\\nabla\\cdot\\mathbf C</span> to <span class=\"fl-inline\">u</span> and subtracting <span class=\"fl-inline\">\\partial_t\\mathbf C</span> from <span class=\"fl-inline\">\\mathbf S</span> leaves the combination unchanged for smooth <span class=\"fl-inline\">\\mathbf C</span>.</p>",
  "other": {
   "A": "<p>The equation involves the divergence. Adding the curl of a smooth vector field to <span class=\"fl-inline\">\\mathbf S</span> preserves that divergence but can change the circulation.</p>",
   "C": "<p>A change in local energy density by a divergence can be offset by a change in the energy flux. Additional physical criteria are needed to select a particular pair.</p>",
   "D": "<p>A pulse passing through empty space changes the energy at a point even though <span class=\"fl-inline\">\\mathbf J=0</span>. Flux convergence or divergence supplies the missing term.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 12,
  "why": "<p>The Ampère–Maxwell law contains the current density explicitly. Solve it for <span class=\"fl-inline\">\\mathbf J</span> before taking the dot product with <span class=\"fl-inline\">\\mathbf E</span>.</p><span class=\"fl-display\">\\mathbf J=\\frac{\\nabla\\times\\mathbf B}{\\mu_0}-\\epsilon_0\\partial_t\\mathbf E</span><p>The cross-product identity then introduces <span class=\"fl-inline\">\\nabla\\times\\mathbf E</span>, which Faraday's law converts to a magnetic time derivative.</p>",
  "other": {
   "A": "<p>Faraday's law gives the curl of the electric field from the changing magnetic field. It supplies the magnetic energy derivative later in the calculation.</p>",
   "B": "<p>The electric divergence gives charge density. Even a measurement of its time derivative specifies only the divergence of the current through continuity.</p>",
   "D": "<p>In a charging vacuum gap the conduction current vanishes and the magnetic curl can be finite. The electric time derivative must be included to extract the source current.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 13,
  "why": "<p>Use the divergence product rule on <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span>. For the power term after inserting the current, the useful rearrangement is</p><span class=\"fl-display\">\\begin{aligned}\\mathbf E\\cdot(\\nabla\\times\\mathbf B)={}&amp;\\mathbf B\\cdot(\\nabla\\times\\mathbf E)\\\\&amp;-\\nabla\\cdot(\\mathbf E\\times\\mathbf B).\\end{aligned}</span><p>The last term becomes the signed surface transport after integration.</p>",
  "other": {
   "A": "<p>This is the divergence of <span class=\"fl-inline\">\\mathbf B\\times\\mathbf E</span>. Swapping the factors reverses the flux direction.</p>",
   "B": "<p>Interchanging the fields reverses the cross product while leaving this sum unchanged. The two product-rule terms must have opposite signs.</p>",
   "D": "<p>This drops the derivative acting on <span class=\"fl-inline\">\\mathbf E</span>. It works for curl-free electric fields but misses the magnetic storage term in induction.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 13,
  "why": "<p>Faraday's law sets <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. Dot with <span class=\"fl-inline\">\\mathbf B</span> and use the derivative of a squared norm.</p><span class=\"fl-display\">\\mathbf B\\cdot(\\nabla\\times\\mathbf E)=-\\tfrac12\\partial_t B^2</span><p>The factor <span class=\"fl-inline\">1/\\mu_0</span> then gives the negative time derivative of magnetic energy density on the matter-power side.</p>",
  "other": {
   "A": "<p>A constitutive law such as <span class=\"fl-inline\">\\mathbf J=\\sigma\\mathbf E</span> relates the material current to the field. The required conversion holds even in a vacuum with <span class=\"fl-inline\">\\mathbf J=0</span>.</p>",
   "B": "<p>The Lorenz condition relates the divergence of <span class=\"fl-inline\">\\mathbf A</span> to the time derivative of the scalar potential. The curl of the physical electric field is independent of that choice.</p>",
   "C": "<p>Gauss's electric law gives a divergence. A traveling wave can have <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span> and a changing magnetic field, so a curl equation is still needed.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 13,
  "why": "<p>Poynting's theorem combines the two half-square derivatives into a single positive field energy density.</p><span class=\"fl-display\">u=\\frac{\\epsilon_0 E^2}{2}+\\frac{B^2}{2\\mu_0}</span><p>For a purely magnetic field the first term vanishes. Doubling that magnetic field then quadruples the stored energy per volume.</p>",
  "other": {
   "A": "<p>Dividing the flux magnitude by <span class=\"fl-inline\">c</span> works for a single traveling vacuum wave. A static electric field alone stores energy while its Poynting vector is zero.</p>",
   "B": "<p>Each term is twice the stored energy. Integrating <span class=\"fl-inline\">\\epsilon_0 E\\,dE</span> from zero to <span class=\"fl-inline\">E</span> gives <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>, and the magnetic term has the same factor.</p>",
   "D": "<p>For a plane wave the two terms have equal magnitudes. Subtracting them would assign zero energy to a pulse that can heat an absorber.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>The divergence term in the energy equation identifies both the order of the fields and the SI coefficient. Using <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span> gives two equivalent forms.</p><span class=\"fl-display\">\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0}=\\epsilon_0 c^2\\mathbf E\\times\\mathbf B</span><p>For fields along <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">+y</span> respectively, the flow is toward <span class=\"fl-inline\">+z</span>.</p>",
  "other": {
   "A": "<p>A plane wave has perpendicular electric and magnetic fields. Their dot product would give zero power transport even in that case.</p>",
   "B": "<p>Use <span class=\"fl-inline\">1/\\mu_0=\\epsilon_0 c^2</span>. This expression is short one factor of speed and has the units of energy density.</p>",
   "C": "<p>Take <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">+y</span>. The reversed product points toward <span class=\"fl-inline\">-z</span>, opposite the energy flow.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>The energy density depends separately on <span class=\"fl-inline\">E^2</span> and <span class=\"fl-inline\">B^2</span>, while the flux magnitude is <span class=\"fl-inline\">EB|\\sin\\theta|/\\mu_0</span>. Parallel fields store positive energy with zero flux. Rotating one field by <span class=\"fl-inline\">90^\\circ</span> at fixed magnitudes maximizes the flux and leaves the energy density unchanged.</p>",
  "other": {
   "A": "<p>For fixed magnitudes the flux is proportional to <span class=\"fl-inline\">|\\sin\\theta|</span>. It peaks at a right angle and vanishes when the fields are parallel.</p>",
   "B": "<p>Equal magnitudes of the two energy terms make their sum twice either contribution. Their relative orientation only enters the flux.</p>",
   "C": "<p>Take the limit of a tiny parallel magnetic field with <span class=\"fl-inline\">E</span> fixed. The nonzero electric energy density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> remains even as the magnetic contribution tends to zero.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Surface integration of the normal flux gives power, so the vector has units of watts per square meter. Dividing by <span class=\"fl-inline\">c^2</span> converts energy flux to momentum density.</p><span class=\"fl-display\">[\\mathbf S/c^2]=\\frac{\\mathrm{kg}}{\\mathrm{m^2\\,s}}</span><p>This is momentum in <span class=\"fl-inline\">\\mathrm{kg\\,m/s}</span> per cubic meter.</p>",
  "other": {
   "B": "<p>Integrating these units over area would give joules per meter. To turn a volume density into a flux for a traveling wave, multiply by the propagation speed.</p>",
   "C": "<p>These are the units of <span class=\"fl-inline\">B/\\mu_0</span> in vacuum. Multiplying by the electric field in volts per meter gives <span class=\"fl-inline\">\\mathrm{V\\,A/m^2}=\\mathrm{W/m^2}</span>.</p>",
   "D": "<p>Force per charge measures electric field. The Poynting vector also depends on the magnetic field and integrates over an area to give power.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>The increase in stored energy gives <span class=\"fl-inline\">0.40\\,\\mathrm J/(0.10\\,\\mathrm s)=4.0\\,\\mathrm W</span>. Orient the closed surface outward, so the stated inflow has a negative sign in the balance.</p><span class=\"fl-display\">R=\\frac{\\Delta U}{\\Delta t}+\\Phi_{\\rm out}+P_{\\rm matter}</span><span class=\"fl-display\">R=(4.0-7.0+2.8)\\,\\mathrm W=-0.2\\,\\mathrm W.</span><p>The imbalance is about <span class=\"fl-inline\">2.9\\%</span> of the incoming power. Refine the mesh and time step while keeping the same physical region. Compare <span class=\"fl-inline\">|R|</span> to the same nonzero power scale and inspect subregions for errors that cancel in the total.</p>",
  "other": {
   "A": "<p>The <span class=\"fl-inline\">7.0\\,\\mathrm W</span> is entering the region. Counting that inflow as positive outward power would add all three magnitudes.</p>",
   "C": "<p>This subtracts the material uptake as well as the inflow. Power leaving the field to heat the matter enters the residual with a positive sign.</p>",
   "D": "<p>This is the unaccounted part of the input, computed as inflow minus both uses. The residual in the question is defined in the opposite order.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 15,
  "why": "<p>In a dispersive dielectric the polarization depends on earlier fields. Bound charges can keep moving and storing energy after the applied field changes. A complete balance must include that response through material work or an appropriate storage term, with no double counting.</p>",
  "other": {
   "A": "<p>A displaced bound electron can oscillate after the applied drive ceases. Its kinetic and restoring energies require their own accounting in the model.</p>",
   "B": "<p>A lossless bound oscillator returns energy to the field during part of each cycle. Only the irreversibly dissipated portion contributes to heating.</p>",
   "C": "<p>In a dispersive medium the same instantaneous values of the fields can occur with different oscillator velocities. An instantaneous quadratic expression need not capture that history.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 16,
  "why": "<p>The balance constrains the combination <span class=\"fl-inline\">\\partial_t u+\\nabla\\cdot\\mathbf S</span>. Given a smooth <span class=\"fl-inline\">\\mathbf C</span> with appropriate units, take</p><span class=\"fl-display\">\\Delta u=\\nabla\\cdot\\mathbf C,\\qquad \\Delta\\mathbf S=-\\partial_t\\mathbf C.</span><p>Their net contribution vanishes because the time derivative commutes with the divergence. A finite region may also need a boundary correction.</p>",
  "other": {
   "A": "<p>A time-dependent addition changes <span class=\"fl-inline\">\\partial_t u</span>. With the flux and material power fixed, that change appears as an unbalanced source.</p>",
   "C": "<p>Given <span class=\"fl-inline\">\\partial_t u</span> and the work rate, the balance fixes <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S</span>. A divergence-free addition to the flux is one permitted special case.</p>",
   "D": "<p>Gauge changes leave <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf B</span> unchanged. A redistribution of the terms in the energy balance is a separate operation.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 16,
  "why": "<p>Substituting the paired changes adds <span class=\"fl-inline\">\\partial_t(\\nabla\\cdot\\mathbf C)-\\nabla\\cdot(\\partial_t\\mathbf C)=0</span>. Integrating the change in density shows where the energy assignment can differ in a finite volume.</p><span class=\"fl-display\">U'_V-U_V=\\oint_{\\partial V}\\mathbf C\\cdot d\\mathbf a</span>",
  "other": {
   "B": "<p>The added divergence enters with the same sign as the new storage rate. The result has an extra <span class=\"fl-inline\">2\\partial_t(\\nabla\\cdot\\mathbf C)</span>.</p>",
   "C": "<p>A time-independent divergence would allow this choice. In general a changing density assignment also changes the required transport.</p>",
   "D": "<p>This cancels the new contribution but discards the original flux. Taking <span class=\"fl-inline\">\\mathbf C=0</span> makes the problem clear whenever <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S\\ne0</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 17,
  "why": "<p>The divergence theorem turns the density change into the outward flux of <span class=\"fl-inline\">\\mathbf C</span>. If <span class=\"fl-inline\">\\mathbf C</span> is smooth and supported strictly inside the region, every boundary value is zero. The total then agrees even though the density can change inside.</p>",
  "other": {
   "A": "<p>On a ball centered at the origin, <span class=\"fl-inline\">\\mathbf C=\\alpha\\mathbf r</span> averages to zero by symmetry, yet its divergence is <span class=\"fl-inline\">3\\alpha</span> throughout the ball.</p>",
   "B": "<p>This suffices but is too restrictive. A constant nonzero vector can enter one face and leave the opposite face with zero net outward flux.</p>",
   "C": "<p>A radial field proportional to <span class=\"fl-inline\">\\mathbf r</span> has zero curl and a nonzero outward flux through a centered sphere. The relevant derivative is the divergence.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 17,
  "why": "<p>The usual vacuum density is a sum of nonnegative local squares, and its accompanying flux gives a direct balance with the measured power <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span>. Together they predict results such as the energy delivered to a resistor and the energy transported by a pulse.</p>",
  "other": {
   "A": "<p>Linked changes <span class=\"fl-inline\">\\Delta u=\\nabla\\cdot\\mathbf C</span> and <span class=\"fl-inline\">\\Delta\\mathbf S=-\\partial_t\\mathbf C</span> can leave the balance unchanged. The local square form has additional advantages.</p>",
   "C": "<p>A charged capacitor in electrostatic equilibrium can store energy with <span class=\"fl-inline\">\\mathbf B=0</span>. The equality holds for a single traveling plane wave.</p>",
   "D": "<p>Boost across a pure electric field and the moving observer can measure a magnetic field as well as a different electric field. Energy density is frame dependent.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 17,
  "why": "<p>Use <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span> to expand <span class=\"fl-inline\">\\nabla\\cdot(\\phi\\mathbf E)</span>. Integration by parts gives the difference of the two energy expressions as</p><span class=\"fl-display\">U_s-U_f=\\frac{\\epsilon_0}{2}\\oint\\phi\\mathbf E\\cdot d\\mathbf a .</span><p>The totals agree if this term vanishes. The local densities can still differ.</p>",
  "other": {
   "A": "<p>Integration by parts acts on <span class=\"fl-inline\">\\phi\\mathbf E</span>. Even when the net electric flux vanishes, different boundary potentials can give different weights to the incoming and outgoing flux.</p>",
   "B": "<p>In the gap of a charged capacitor, <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">E\\ne0</span>. The surface term accounts for the mismatch in this charge-free subvolume.</p>",
   "D": "<p>Equal total energies can have different local integrands. A time-dependent balance also needs a compatible energy flux and a material work term.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 18,
  "why": "<p>A gauge transformation preserves the electric and magnetic fields. In particular it preserves the measured force <span class=\"fl-inline\">q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span> and the standard field-based energy density and flux. An energy redistribution can change the assigned density and flux together while preserving their balance.</p>",
  "other": {
   "A": "<p>The gauge transformation changes the potentials together so their contributions to the electric field cancel exactly. The full field remains fixed.</p>",
   "B": "<p>The work rate <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span> is determined by the physical fields and sources. Neither operation supplies extra mechanical power.</p>",
   "C": "<p>A vector potential that vanishes throughout a region has zero curl there. A nonzero magnetic field already rules out that gauge.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 18,
  "why": "<p>For a traveling vacuum wave, <span class=\"fl-inline\">\\mathbf B=\\hat{\\mathbf k}\\times\\mathbf E/c</span> with the electric field transverse to propagation. Thus <span class=\"fl-inline\">B=E/c</span>, making the two energy contributions equal.</p><span class=\"fl-display\">u=\\frac{\\epsilon_0E^2}{2}+\\frac{E^2}{2\\mu_0 c^2}=\\epsilon_0E^2</span><p>Using the electric energy alone would underestimate the total by a factor of two.</p>",
  "other": {
   "B": "<p>The SI units give <span class=\"fl-inline\">\\mathrm{(V/m)/T=m/s}</span>. A conversion with units of speed is required between these field magnitudes.</p>",
   "C": "<p>A <span class=\"fl-inline\">1\\,\\mathrm{nT}</span> wave amplitude corresponds to about <span class=\"fl-inline\">0.30\\,\\mathrm{V/m}</span>. Multiplication by <span class=\"fl-inline\">c</span> produces the electric unit, while division gives an extra inverse speed squared.</p>",
   "D": "<p>A factor of <span class=\"fl-inline\">\\sqrt2</span> connects peak to rms values of a sinusoid. Here the fields are compared at the same phase, so the same amplitude convention applies to both.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 19,
  "why": "<p>Since <span class=\"fl-inline\">B=E/c</span> in a traveling plane wave, <span class=\"fl-inline\">S=EB/\\mu_0=\\epsilon_0 c E^2</span> while <span class=\"fl-inline\">u=\\epsilon_0 E^2</span>. This gives <span class=\"fl-inline\">S=cu</span> at each instant, including field zeros. For a sinusoid with peak field <span class=\"fl-inline\">E_0</span>, averaging gives</p><span class=\"fl-display\">\\langle S\\rangle=c\\langle u\\rangle=\\tfrac12\\epsilon_0 c E_0^2.</span>",
  "other": {
   "B": "<p>Twice the electric energy density gives the total wave energy density. Using <span class=\"fl-inline\">2u</span> here would count the magnetic contribution a second time.</p>",
   "C": "<p>The fields of a single traveling wave are perpendicular and in phase. Both reverse together, so their cross product has a fixed direction and vanishes only at field zeros for a linearly polarized sinusoid.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">1/2</span> from averaging a sinusoid applies to both <span class=\"fl-inline\">S</span> and <span class=\"fl-inline\">u</span>. It does not change their instantaneous ratio where the fields are nonzero.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 19,
  "why": "<p>Insert <span class=\"fl-inline\">E=E_0\\cos(\\omega t)</span> at a fixed point into <span class=\"fl-inline\">S=\\epsilon_0 cE^2</span>. The cycle average of <span class=\"fl-inline\">\\cos^2</span> is <span class=\"fl-inline\">1/2</span>. Equivalently <span class=\"fl-inline\">E_{\\rm rms}=E_0/\\sqrt2</span>, giving</p><span class=\"fl-display\">\\langle S\\rangle=\\frac{\\epsilon_0 cE_0^2}{2}=\\epsilon_0 cE_{\\rm rms}^2 .</span>",
  "other": {
   "A": "<p>This is the intensity at a crest. A full period also includes phases where the field vanishes, reducing the average by the factor <span class=\"fl-inline\">\\langle\\cos^2\\rangle</span>.</p>",
   "B": "<p>Using the cycle average of the electric energy alone omits the matching magnetic energy. Including it doubles this estimate.</p>",
   "D": "<p>The electric field has zero mean, but the magnetic field reverses with it. Their cross product transports energy in the same direction in both half-cycles.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 19,
  "why": "<p>Take the increasing electric field along <span class=\"fl-inline\">+z</span> and the magnetic field around it along <span class=\"fl-inline\">+\\hat{\\boldsymbol\\phi}</span>. Their cross product points radially inward. For radius <span class=\"fl-inline\">a</span> and gap height <span class=\"fl-inline\">h</span>, the inward power through the side is</p><span class=\"fl-display\">2\\pi ah|S_r|=\\epsilon_0\\pi a^2 h E\\dot E .</span><p>This equals the growth rate of electric energy in the ideal gap.</p>",
  "other": {
   "A": "<p>The gap field is axial and <span class=\"fl-inline\">\\mathbf S</span> is perpendicular to it. In the uniform-field approximation no power crosses the flat gap faces.</p>",
   "C": "<p>The cross product is perpendicular to <span class=\"fl-inline\">\\mathbf B</span>. The axial electric and azimuthal magnetic directions select the radial direction.</p>",
   "D": "<p>For <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\dot{\\mathbf E}</span> along <span class=\"fl-inline\">+z</span>, the right-hand rule gives <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">+\\hat{\\boldsymbol\\phi}</span>. The product <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\boldsymbol\\phi}</span> points inward.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 20,
  "why": "<p>A circular path of radius <span class=\"fl-inline\">a</span> encloses changing electric flux <span class=\"fl-inline\">\\pi a^2 E</span>. The displacement term gives</p><span class=\"fl-display\">2\\pi aB_\\phi=\\mu_0\\epsilon_0\\pi a^2\\dot E .</span><p>Divide by the circumference and use <span class=\"fl-inline\">\\mu_0\\epsilon_0=c^{-2}</span>. For positive axial field increasing in time, the radial energy flux is <span class=\"fl-inline\">S_r=-EB_\\phi/\\mu_0=-\\epsilon_0 aE\\dot E/2</span>.</p>",
  "other": {
   "A": "<p>The enclosed area is <span class=\"fl-inline\">\\pi a^2</span> and the circumference is <span class=\"fl-inline\">2\\pi a</span>. Their ratio leaves <span class=\"fl-inline\">a/2</span> in the circulation equation.</p>",
   "B": "<p>That wave relation involves the instantaneous electric field. In a slowly charging capacitor the magnetic field responds to the time derivative, falling to zero when charging stops and transients die away.</p>",
   "C": "<p>No conduction current crosses the gap, but the electric flux through the circular loop changes. Its displacement current is <span class=\"fl-inline\">\\epsilon_0\\pi a^2\\dot E</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 20,
  "why": "<p>For wire radius <span class=\"fl-inline\">a</span>, length <span class=\"fl-inline\">L</span>, drop <span class=\"fl-inline\">V</span> and steady current <span class=\"fl-inline\">I</span> along the axis, the relevant fields are <span class=\"fl-inline\">E_z=V/L</span> and <span class=\"fl-inline\">B_\\phi=\\mu_0I/(2\\pi a)</span>. Their cross product gives</p><span class=\"fl-display\">S_r=-\\frac{VI}{2\\pi aL}.</span><p>Multiplying by the side area yields outward power <span class=\"fl-inline\">-VI</span>, exactly the negative of the heating rate.</p>",
  "other": {
   "A": "<p>The electric field's axial component does work on the carriers. Crossing it with the azimuthal magnetic field supplies a radial component of energy flow through the side.</p>",
   "C": "<p>The wire takes electrical energy from the field. Its heat can escape outward by other mechanisms, but Joule dissipation requires a net inward supply of electromagnetic power.</p>",
   "D": "<p>Steady operation fixes stored energy. It still takes positive power <span class=\"fl-inline\">I^2R</span> to maintain the current, with a matching field-energy inflow.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 21,
  "why": "<p>The radial electric field crossed with the azimuthal magnetic field points along the cable. For radii <span class=\"fl-inline\">a&lt;b</span>, voltage <span class=\"fl-inline\">V</span> and current <span class=\"fl-inline\">I</span>, the flux density varies as <span class=\"fl-inline\">1/r^2</span>. Sum the annular contributions.</p><span class=\"fl-display\">P=\\int_a^b\\frac{VI}{2\\pi r^2\\ln(b/a)}\\,2\\pi r\\,dr=VI</span>",
  "other": {
   "A": "<p>An ideal conductor has vanishing electric field in the bulk in steady state. The voltage difference creates the radial electric field in the gap between the conductors.</p>",
   "C": "<p>This follows the direction of the electric field. Taking <span class=\"fl-inline\">\\hat{\\mathbf r}\\times\\hat{\\boldsymbol\\phi}</span> instead gives the axial power flow.</p>",
   "D": "<p>Steady voltage and current can supply a constant power <span class=\"fl-inline\">VI</span> to a load. The field energy in a segment stays fixed when equal powers enter and leave.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 21,
  "why": "<p>Put a stationary charge in the central region of a long steady solenoid. Its radial electric component crosses the axial magnetic field to give an azimuthal Poynting vector. A complete loop can carry a steady circulating flux with zero divergence and no local energy buildup.</p>",
  "other": {
   "A": "<p>For static fields with no sources, Poynting's theorem gives <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S=0</span>. A vector can have zero divergence while remaining nonzero.</p>",
   "B": "<p>This imposes a traveling-wave amplitude ratio. Static crossed fields with different ratios also have a nonzero cross product.</p>",
   "D": "<p>A steady flow can cross opposite faces in equal amounts. The net flux tests local accumulation and exchange, leaving room for through-flow.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 21,
  "why": "<p>Cut a sector from a region of steady circulating energy flow. Energy crosses one radial cut inward and the other outward at the same rate. Counting only one cut predicts a spurious change of stored energy. Adding every face gives zero net transport through the closed surface.</p>",
  "other": {
   "B": "<p>Even a large <span class=\"fl-inline\">\\mathbf S</span> transports no energy across a face to which it is tangent. The required contribution is set by the normal flux over the whole area.</p>",
   "C": "<p>Outward normals on the two cuts point with and against the circulation. For equal crossing rates the signed contributions cancel.</p>",
   "D": "<p>A stationary detector can intercept a beam. The boundary need not move for fields to transport power across it.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 22,
  "why": "<p>In vacuum the momentum per unit volume is the energy flux divided by <span class=\"fl-inline\">c^2</span>. Substituting the field expression and using <span class=\"fl-inline\">1/(\\mu_0 c^2)=\\epsilon_0</span> gives</p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0\\mathbf E\\times\\mathbf B.</span><p>The SI units are momentum per cubic meter.</p>",
  "other": {
   "A": "<p>Both field contributions are already included in the wave relation <span class=\"fl-inline\">S=cu</span>. A factor of one half would give only half the observed impulse for complete absorption.</p>",
   "B": "<p>Dividing a flux in <span class=\"fl-inline\">\\mathrm{W/m^2}</span> by a speed gives <span class=\"fl-inline\">\\mathrm{J/m^3}</span>. To obtain momentum per volume one more division by speed is needed.</p>",
   "C": "<p>The conversion must reduce <span class=\"fl-inline\">\\mathrm{kg/s^3}</span> to <span class=\"fl-inline\">\\mathrm{kg/(m^2\\,s)}</span>. Multiplying by a squared speed moves both exponents in the wrong direction.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 22,
  "why": "<p>In a traveling plane wave, the momentum density points along <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span>, in the direction of propagation. The coefficient follows from substituting <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> into <span class=\"fl-inline\">\\mathbf g=\\mathbf S/c^2</span>.</p>",
  "other": {
   "A": "<p>For <span class=\"fl-inline\">\\mathbf E</span> along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">y</span>, the momentum of a plane wave is along <span class=\"fl-inline\">+z</span>. Reversing the order reverses that prediction.</p>",
   "B": "<p>This gives the energy flux. To convert it to momentum density, divide by <span class=\"fl-inline\">c^2</span> and use the vacuum relation <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span>.</p>",
   "D": "<p>Even a pulse capable of pushing a mirror has perpendicular electric and magnetic fields in the plane-wave limit. This dot product would assign it zero momentum.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 23,
  "why": "<p>For energy density <span class=\"fl-inline\">u</span> moving in one direction, <span class=\"fl-inline\">S=cu</span> and <span class=\"fl-inline\">g=S/c^2=u/c</span>. Integrate over the pulse volume to find</p><span class=\"fl-display\">P=\\int\\frac{u}{c}\\,dV=\\frac Uc .</span><p>A target that fully absorbs the pulse receives this much forward impulse in the absence of other momentum transfers.</p>",
  "other": {
   "B": "<p>Energy divided by speed squared has the dimensions of mass. A momentum also requires one power of speed in the numerator relative to those mass units.</p>",
   "C": "<p>Two equally energetic counterpropagating pulses could have zero total momentum. Here every contribution travels in the same direction and adds.</p>",
   "D": "<p>Multiplying <span class=\"fl-inline\">\\mathrm{kg\\,m^2/s^2}</span> by <span class=\"fl-inline\">\\mathrm{m/s}</span> introduces extra length and inverse-time factors. Dividing by speed gives <span class=\"fl-inline\">\\mathrm{kg\\,m/s}</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 23,
  "why": "<p>A surface element of area <span class=\"fl-inline\">A</span> intercepts energy <span class=\"fl-inline\">IA\\Delta t</span> in time <span class=\"fl-inline\">\\Delta t</span>. Complete absorption transfers momentum <span class=\"fl-inline\">IA\\Delta t/c</span>. Dividing by the area and the time gives</p><span class=\"fl-display\">p_{\\rm abs}=\\frac Ic .</span><p>A perfect mirror would reverse the incoming momentum and receive twice the pressure.</p>",
  "other": {
   "B": "<p>This is the incident momentum per unit volume. Each second a length <span class=\"fl-inline\">c</span> times one second of the beam reaches the target, converting density into momentum flux.</p>",
   "C": "<p>A stationary mirror sends the incoming momentum back in the opposite direction. Absorption removes it from the beam once, with no return beam.</p>",
   "D": "<p>The expected pressure has units <span class=\"fl-inline\">\\mathrm{N/m^2}</span>. Dividing the incident power per area by speed converts watts to newtons. Multiplication cannot do that.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 23,
  "why": "<p>An incident packet carries forward momentum <span class=\"fl-inline\">U/c</span>. Reversing it gives the beam a momentum change of <span class=\"fl-inline\">-2U/c</span>. For an opaque surface reflecting fraction <span class=\"fl-inline\">R</span> and absorbing the rest, the pressure is</p><span class=\"fl-display\">p=\\frac{I}{c}[(1-R)+2R]=(1+R)\\frac Ic .</span><p>The mirror limit <span class=\"fl-inline\">R=1</span> doubles the absorber pressure at the same intensity.</p>",
  "other": {
   "B": "<p>The incident and reflected energy fluxes have opposite normal directions. A stationary perfect mirror takes no net energy from a steady beam.</p>",
   "C": "<p>Reflection at a stationary ideal mirror preserves the photon frequency. The momentum changes sign while its magnitude stays fixed.</p>",
   "D": "<p>The outgoing beam carries negative normal momentum. Including that outgoing contribution explains the extra impulse on the mirror.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 24,
  "why": "<p>The flux must specify both the transported momentum component and the surface orientation. With the convention <span class=\"fl-inline\">\\mathbf f=\\nabla\\cdot\\mathbf T-\\partial_t\\mathbf g</span>, the Maxwell stress gives the traction</p><span class=\"fl-display\">t_i=\\sum_j T_{ij}n_j .</span><p>The outward field momentum flux per unit area is the negative of this traction.</p>",
  "other": {
   "A": "<p>A static electric field with <span class=\"fl-inline\">\\mathbf B=0</span> has zero Poynting vector but can exert pressure on a plate. The momentum flux includes stresses even then.</p>",
   "B": "<p>A density specifies how much momentum occupies a volume. It supplies no second index for the normal of a surface through which momentum is transported.</p>",
   "C": "<p>The electric stress along a uniform field differs in sign from the transverse stress. An isotropic pressure would predict the same normal stress on both faces.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 24,
  "why": "<p>Over a fixed region containing the particles, the net force on matter can be balanced by a field momentum change and a stress integral.</p><span class=\"fl-display\">\\mathbf F_m=\\oint\\mathbf T\\cdot d\\mathbf a-\\frac{d\\mathbf P_f}{dt}</span><p>Accounting for both contributions allows conservation even if the simultaneous particle forces fail to cancel.</p>",
  "other": {
   "A": "<p>A particle momentum defined at an earlier time does not measure the present rate of change in the chosen region. The intervening fields transport momentum.</p>",
   "B": "<p>Those central pair forces cancel identically. For moving sources they omit magnetic and propagation effects responsible for the imbalance.</p>",
   "D": "<p>Far-zone radiation can be absent while momentum in nearby fields changes. The balance needs both a local storage term and transport through the chosen boundary.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 25,
  "why": "<p>Stationary crossed fields can give <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B\\ne\\mathbf0</span>. If the integrated field momentum is nonzero in a closed system with fixed center of energy, internal mechanical momentum compensates it. Slowly reducing the magnet current changes the stored momentum. Include impulses on the charge, magnet and supports in the balance.</p>",
  "other": {
   "A": "<p>A fixed center of energy constrains the sum of mechanical and electromagnetic momenta. It does not require each term to vanish separately.</p>",
   "C": "<p>The cross product <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span> contains no time derivatives. Static fields from charges and steady currents can give a nonzero contribution.</p>",
   "D": "<p>Oppositely directed contributions can cancel. A symmetric azimuthal circulation, for instance, has zero vector sum around each complete ring.</p>"
  }
 },
 "FRQ-01": {
  "page": 25,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\rho</span> be charge per unit volume and <span class=\"fl-inline\">\\mathbf J</span> the current per unit area. In a region with no creation or destruction of net charge,</p><span class=\"fl-display\">\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0.</span><p>The two terms both have units <span class=\"fl-inline\">\\mathrm{C/(m^3\\,s)}</span>. The divergence measures net outward flow per unit volume.</p><p><b>(b)</b> For a fixed volume <span class=\"fl-inline\">V</span>, integrate the equation and move the time derivative outside. Use the divergence theorem on the other term.</p><span class=\"fl-display\">Q_V=\\int_V\\rho\\,dV</span><span class=\"fl-display\">\\frac{dQ_V}{dt}=-\\oint_{\\partial V}\\mathbf J\\cdot\\hat{\\mathbf n}\\,da</span><p>The unit normal points out of the closed surface.</p><p><b>(c)</b> If <span class=\"fl-inline\">5\\,\\mathrm A</span> leaves through one face and <span class=\"fl-inline\">2\\,\\mathrm A</span> enters through another with no other current, the outward flux is <span class=\"fl-inline\">3\\,\\mathrm A</span>. Inside, <span class=\"fl-inline\">Q_V</span> falls at <span class=\"fl-inline\">3\\,\\mathrm{C/s}</span>. For a steady density the net flux must vanish even if current crosses individual faces.</p><p><b>(d)</b> Consider a proposed rule <span class=\"fl-inline\">Q_A=Q_0-It</span> and <span class=\"fl-inline\">Q_B=It</span> for two separated boxes with <span class=\"fl-inline\">\\mathbf J=0</span> everywhere, during <span class=\"fl-inline\">0&lt;t&lt;Q_0/I</span> with <span class=\"fl-inline\">I&gt;0</span>. The sum is always <span class=\"fl-inline\">Q_0</span>. A surface around <span class=\"fl-inline\">A</span> has zero current yet encloses charge changing at rate <span class=\"fl-inline\">-I</span>. That contradiction exposes the failure of local continuity.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define charge density. Define current density. Give the local equation and its sign.</li><li><b>Part (b), 3 points.</b> Form the enclosed charge. Interchange differentiation and integration for fixed <span class=\"fl-inline\">V</span>. Convert divergence to outward flux.</li><li><b>Part (c), 3 points.</b> Use opposite signs for inflow and outflow. Relate a positive outward current to decreasing charge. Explain the steady case.</li><li><b>Part (d), 3 points.</b> Construct separated gain and loss. Verify constant total charge. Exhibit a local volume with the wrong balance.</li></ul><h4>Alternative approach</h4><p>A pipe with oriented end currents gives the one-dimensional version. With no side flow, accumulation equals the current entering the left end minus the current leaving the right.</p><h4>Common errors</h4><p>Constancy over one large volume does not establish continuity in every smaller one. The surface integral includes inward contributions with their signs.</p><h4>Further check</h4><p>In SI <span class=\"fl-inline\">J^\\mu=(c\\rho,\\mathbf J)</span> and <span class=\"fl-inline\">\\partial_\\mu=(c^{-1}\\partial_t,\\nabla)</span>. Their contraction <span class=\"fl-inline\">\\partial_\\mu J^\\mu=0</span> gives exactly the local equation because the time factors cancel.</p>"
 },
 "FRQ-02": {
  "page": 26,
  "why": "<p><b>(a)</b> The set of points inside <span class=\"fl-inline\">V(t)</span> changes with time. A boundary moving into a region of stationary charge can enclose more charge even when the lab current is zero. Integrating only <span class=\"fl-inline\">\\partial_t\\rho</span> would miss this change.</p><p><b>(b)</b> Let <span class=\"fl-inline\">\\mathbf w</span> be the local velocity of the boundary. In time <span class=\"fl-inline\">dt</span> an area <span class=\"fl-inline\">da</span> sweeps the signed volume <span class=\"fl-inline\">(\\mathbf w\\cdot\\hat{\\mathbf n})\\,da\\,dt</span>. Add the charge in this layer to the change within the previous domain.</p><span class=\"fl-display\">\\begin{aligned}\\frac{dQ_{V(t)}}{dt}&amp;=\\int_{V(t)}\\partial_t\\rho\\,dV\\\\&amp;+\\oint_{\\partial V(t)}\\rho\\mathbf w\\cdot\\hat{\\mathbf n}\\,da.\\end{aligned}</span><p><b>(c)</b> Substitute <span class=\"fl-inline\">\\partial_t\\rho=-\\nabla\\cdot\\mathbf J</span> and use the divergence theorem. Define the relative current <span class=\"fl-inline\">\\mathbf J_{\\rm rel}=\\mathbf J-\\rho\\mathbf w</span>.</p><span class=\"fl-display\">\\frac{dQ_{V(t)}}{dt}=-\\oint_{\\partial V(t)}\\mathbf J_{\\rm rel}\\cdot\\hat{\\mathbf n}\\,da</span><p>A tangential motion of the boundary sweeps no volume.</p><p><b>(d)</b> Expand a spherical measuring surface of radius <span class=\"fl-inline\">R(t)</span> through a stationary uniform charge density. Then <span class=\"fl-inline\">Q=4\\pi\\rho R^3/3</span>. Differentiating gives <span class=\"fl-inline\">4\\pi R^2\\rho\\dot R</span>, exactly the swept-layer contribution for zero lab current.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the time-dependent domain. Distinguish lab current from boundary crossing. Explain a change without lab transport.</li><li><b>Part (b), 3 points.</b> Define the boundary velocity. Compute the normal swept volume. Add its density contribution.</li><li><b>Part (c), 3 points.</b> Insert local continuity. Identify the relative flux with its sign. Check tangential or fixed-boundary motion.</li><li><b>Part (d), 3 points.</b> Supply a physical example. Compute the charge directly. Verify the moving-boundary law.</li></ul><h4>Alternative approach</h4><p>The Reynolds transport theorem gives the two contributions in part (b) directly. Its surface uses the boundary velocity, which can differ from the velocity of the charge carriers.</p><h4>Common errors</h4><p>Counting the lab flux together with the relative flux double counts transport. A moving boundary contributes only through its normal speed.</p><h4>Further check</h4><p>If one carrier population moves with <span class=\"fl-inline\">\\mathbf u</span> and <span class=\"fl-inline\">\\mathbf J=\\rho\\mathbf u</span>, a surface following that flow has <span class=\"fl-inline\">\\mathbf w=\\mathbf u</span> and encloses constant charge. Other species drifting through the surface can spoil this conclusion for the total.</p>"
 },
 "FRQ-03": {
  "page": 27,
  "why": "<p><b>(a)</b> For a carrier of signed charge <span class=\"fl-inline\">q</span> and lab velocity <span class=\"fl-inline\">\\mathbf v</span>, the local electromagnetic force is</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>Use the velocity of that carrier when computing mechanical work.</p><p><b>(b)</b> During <span class=\"fl-inline\">dt</span> the particle moves through <span class=\"fl-inline\">\\mathbf v\\,dt</span>. Dividing its work by <span class=\"fl-inline\">dt</span> gives</p><span class=\"fl-display\">\\frac{dW}{dt}=\\mathbf F\\cdot\\mathbf v=q\\mathbf E\\cdot\\mathbf v .</span><p>The magnetic cross product is perpendicular to the velocity. It can turn the trajectory but supplies no instantaneous mechanical power.</p><p><b>(c)</b> Sum over species of number density <span class=\"fl-inline\">n_s</span> and mean velocity <span class=\"fl-inline\">\\mathbf v_s</span>. The electric field is common to the carriers in the local volume element, so</p><span class=\"fl-display\">\\mathbf J=\\sum_s n_s q_s\\mathbf v_s</span><span class=\"fl-display\">p_{\\rm matter}=\\mathbf J\\cdot\\mathbf E .</span><p>Current density times electric field has units <span class=\"fl-inline\">\\mathrm{A\\,V/m^3}=\\mathrm{W/m^3}</span>.</p><p><b>(d)</b> A positive dot product transfers energy from fields to matter. A negative one transfers energy from matter into the fields, as when an external drive forces current against the electric field. Perpendicular current and field exchange no power locally.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the electric term. Give the magnetic term in order. Identify the carrier velocity.</li><li><b>Part (b), 3 points.</b> Convert work to power. Show why the magnetic dot product vanishes. Obtain the signed electric contribution.</li><li><b>Part (c), 3 points.</b> Sum the signed species currents. Factor out the local field. Check the power-density units.</li><li><b>Part (d), 3 points.</b> Interpret positive transfer. Interpret negative transfer. Give a zero-power case.</li></ul><h4>Alternative approach</h4><p>For a single moving carrier population, dot the force density <span class=\"fl-inline\">\\rho\\mathbf E+\\mathbf J\\times\\mathbf B</span> with its velocity. For multiple streams apply that step to each stream before summing.</p><h4>Common errors</h4><p>The product <span class=\"fl-inline\">JE</span> uses magnitudes and misses the direction of transfer. A magnetic force can be large even when the entire electromagnetic power is zero.</p><h4>Further check</h4><p>In a passive resistor with <span class=\"fl-inline\">\\mathbf J=\\sigma\\mathbf E</span> and <span class=\"fl-inline\">\\sigma&gt;0</span>, matter gains <span class=\"fl-inline\">\\sigma E^2</span> per unit volume per second. In the active region of a generator, a non-electrical drive can sustain <span class=\"fl-inline\">\\mathbf J</span> opposite to <span class=\"fl-inline\">\\mathbf E</span>, giving a negative dot product.</p>"
 },
 "FRQ-04": {
  "page": 27,
  "why": "<p><b>(a)</b> Take a fixed volume <span class=\"fl-inline\">V</span> with outward normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. Let <span class=\"fl-inline\">U_f=\\int_V u\\,dV</span> be field energy, <span class=\"fl-inline\">\\Phi_S=\\oint_{\\partial V}\\mathbf S\\cdot\\hat{\\mathbf n}\\,da</span> the outward field power and <span class=\"fl-inline\">P_m=\\int_V\\mathbf J\\cdot\\mathbf E\\,dV</span> the power given to matter. Then</p><span class=\"fl-display\">\\frac{dU_f}{dt}+\\Phi_S=-P_m.</span><p>All three terms are powers.</p><p><b>(b)</b> Convert the closed flux to the volume integral of <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S</span>. Moving the time derivative inside the fixed volume gives a zero integral for every such volume. For smooth fields its integrand must vanish.</p><span class=\"fl-display\">\\partial_t u+\\nabla\\cdot\\mathbf S=-\\mathbf J\\cdot\\mathbf E</span><p><b>(c)</b> Positive outward power leaves the field subsystem. Positive work also reduces field energy by transferring it to matter. For example, with <span class=\"fl-inline\">3\\,\\mathrm W</span> leaving and <span class=\"fl-inline\">2\\,\\mathrm W</span> absorbed inside, the field loses <span class=\"fl-inline\">5\\,\\mathrm J</span> per second.</p><p><b>(d)</b> Let <span class=\"fl-inline\">\\Phi_m</span> include all outward material energy transport. With no other energy sources, the matter balance has the opposite exchange term.</p><span class=\"fl-display\">\\frac{dU_m}{dt}+\\Phi_m=P_m</span><span class=\"fl-display\">\\frac{d(U_f+U_m)}{dt}=-(\\Phi_S+\\Phi_m)</span><p>The internal field-to-matter transfer cancels. Any external mechanical supply must be included consistently.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the field subsystem. Integrate storage, flux and work. Give the signed balance.</li><li><b>Part (b), 3 points.</b> Apply the divergence theorem. Use the arbitrariness of the volume. Write the differential law.</li><li><b>Part (c), 3 points.</b> Interpret the outward convention. Interpret positive matter work. Check the combined sign.</li><li><b>Part (d), 3 points.</b> Give matter the opposite work term. Cancel the internal exchange. Retain all boundary transports.</li></ul><h4>Alternative approach</h4><p>A moving-volume form also follows by replacing the outward energy flux with the flux relative to the surface, subtracting the swept energy density times the local boundary velocity.</p><h4>Common errors</h4><p>A steady state may have both nonzero flux and work. Dropping accumulation in a transient or dropping the material flux when changing subsystems spoils the balance.</p><h4>Further check</h4><p>A beam entering with <span class=\"fl-inline\">8\\,\\mathrm W</span> of kinetic energy and leaving with <span class=\"fl-inline\">12\\,\\mathrm W</span> has net outward kinetic power <span class=\"fl-inline\">4\\,\\mathrm W</span>. At steady state the fields must deliver <span class=\"fl-inline\">4\\,\\mathrm W</span> to that beam if no other forces do work.</p>"
 },
 "FRQ-05": {
  "page": 28,
  "why": "<p><b>(a)</b> In vacuum with microscopic sources, solve the Ampère–Maxwell equation for the current density and dot with <span class=\"fl-inline\">\\mathbf E</span>. Move the displacement current to the other side first.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf J\\cdot\\mathbf E={}&amp;\\frac{\\mathbf E\\cdot(\\nabla\\times\\mathbf B)}{\\mu_0}\\\\&amp;-\\epsilon_0\\mathbf E\\cdot\\partial_t\\mathbf E.\\end{aligned}</span><p>The last term is <span class=\"fl-inline\">-\\partial_t(\\epsilon_0 E^2/2)</span>.</p><p><b>(b)</b> Use the product rule for the divergence of a cross product and solve for the electric curl product.</p><span class=\"fl-display\">\\begin{aligned}\\mathbf E\\cdot(\\nabla\\times\\mathbf B)={}&amp;\\mathbf B\\cdot(\\nabla\\times\\mathbf E)\\\\&amp;-\\nabla\\cdot(\\mathbf E\\times\\mathbf B).\\end{aligned}</span><p>The divergence term will become the outward flux when integrated over a volume.</p><p><b>(c)</b> Faraday's law gives <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span>. Its contribution to the power is</p><span class=\"fl-display\">-\\frac{\\mathbf B\\cdot\\partial_t\\mathbf B}{\\mu_0}=-\\partial_t\\left(\\frac{B^2}{2\\mu_0}\\right).</span><p>Both energy terms come from the same identity <span class=\"fl-inline\">\\partial_t|\\mathbf F|^2=2\\mathbf F\\cdot\\partial_t\\mathbf F</span>.</p><p><b>(d)</b> Collect the time derivatives and move the flux term to the left.</p><span class=\"fl-display\">u=\\frac{\\epsilon_0E^2}{2}+\\frac{B^2}{2\\mu_0},\\qquad\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0}</span><span class=\"fl-display\">\\partial_t u+\\nabla\\cdot\\mathbf S=-\\mathbf J\\cdot\\mathbf E</span><p>The positive work done on matter is a loss for the field subsystem.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Start from the sourced curl of <span class=\"fl-inline\">\\mathbf B</span>. Keep the displacement-current sign. Identify electric energy storage.</li><li><b>Part (b), 3 points.</b> Give the cross-product identity. Isolate the required term. Preserve the flux sign and order.</li><li><b>Part (c), 3 points.</b> Use Faraday's minus sign. Obtain the magnetic half-square. Justify the factors of one half.</li><li><b>Part (d), 3 points.</b> Identify the total field energy density. Define the Poynting vector. State the complete signed theorem.</li></ul><h4>Alternative approach</h4><p>Expand the curl products in Cartesian components. Pairing each derivative with its partner gives the three derivatives of the Poynting vector and the same two storage terms.</p><h4>Common errors</h4><p>Reversing <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> would make an outward traveling plane wave carry energy inward. Dropping either factor of one half doubles its corresponding storage rate.</p><h4>Further check</h4><p>In units with <span class=\"fl-inline\">c=\\epsilon_0=\\mu_0=1</span>, use <span class=\"fl-inline\">E_y=B_z=\\cos(x-t)</span> and <span class=\"fl-inline\">\\mathbf J=0</span>. Then <span class=\"fl-inline\">u=S_x=\\cos^2(x-t)</span>. At <span class=\"fl-inline\">x-t=\\pi/4</span> the time derivative is <span class=\"fl-inline\">+1</span> and the spatial derivative is <span class=\"fl-inline\">-1</span>. Centered differences with equal steps cancel to rounding error.</p>"
 },
 "FRQ-06": {
  "page": 29,
  "why": "<p><b>(a)</b> The electric term is half the product of electric field and electric displacement. In SI the product has units</p><span class=\"fl-display\">\\frac{\\mathrm V}{\\mathrm m}\\frac{\\mathrm C}{\\mathrm{m^2}}=\\frac{\\mathrm J}{\\mathrm{m^3}}.</span><p>Similarly <span class=\"fl-inline\">B(B/\\mu_0)</span> has units <span class=\"fl-inline\">\\mathrm{T\\,A/m}=\\mathrm{N/m^2}=\\mathrm{J/m^3}</span>. Thus both terms can be added as energy per volume.</p><p><b>(b)</b> The factor <span class=\"fl-inline\">B/\\mu_0</span> has units of amperes per meter. Multiplying it by electric field gives</p><span class=\"fl-display\">[S]=\\frac{\\mathrm V}{\\mathrm m}\\frac{\\mathrm A}{\\mathrm m}=\\frac{\\mathrm W}{\\mathrm{m^2}}.</span><p>A surface integral of the normal component is power.</p><p><b>(c)</b> For nonzero static fields pointing along the same line, <span class=\"fl-inline\">E^2</span> and <span class=\"fl-inline\">B^2</span> are positive while <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B=0</span>. The fields store energy with zero Poynting flux, including when they point in opposite directions.</p><p><b>(d)</b> In a source-free steady region, <span class=\"fl-inline\">\\mathbf J=0</span> and <span class=\"fl-inline\">\\partial_t u=0</span>. Poynting's theorem therefore gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf S=0.</span><p>A constant nonzero <span class=\"fl-inline\">\\mathbf S</span> meets this requirement. As much energy enters a closed box as leaves it, even though individual faces carry power.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Check the electric contribution. Check the magnetic contribution. Interpret the shared units.</li><li><b>Part (b), 3 points.</b> Identify the magnetic factor. Obtain flux units. Interpret the surface integral.</li><li><b>Part (c), 3 points.</b> Evaluate the cross product. Assess stored energy. Distinguish storage from transport.</li><li><b>Part (d), 3 points.</b> Set the source and storage terms to zero. Infer zero divergence. Give a nonzero example.</li></ul><h4>Alternative approach</h4><p>In base SI units <span class=\"fl-inline\">u</span> is <span class=\"fl-inline\">\\mathrm{kg/(m\\,s^2)}</span> and <span class=\"fl-inline\">S</span> is <span class=\"fl-inline\">\\mathrm{kg/s^3}</span>. Dividing the latter by the former gives a speed, as for a traveling wave.</p><h4>Common errors</h4><p>Static fields need not have zero cross product. The local equation constrains the divergence, while a detector across one face measures a component of the flux.</p><h4>Further check</h4><p>In an annulus take a radial field <span class=\"fl-inline\">\\mathbf E=(C/r)\\hat{\\mathbf r}</span> and a uniform axial field <span class=\"fl-inline\">\\mathbf B=B_0\\hat{\\mathbf z}</span>. The steady flux <span class=\"fl-inline\">\\mathbf S=-CB_0\\hat{\\boldsymbol\\phi}/(\\mu_0 r)</span> circulates. It has zero divergence for <span class=\"fl-inline\">r&gt;0</span> since the azimuthal component is independent of angle.</p>"
 },
 "FRQ-07": {
  "page": 30,
  "why": "<p><b>(a)</b> For a fixed cell let <span class=\"fl-inline\">U^n</span> be the field energy at time <span class=\"fl-inline\">t_n</span>. Evaluate the outward face powers <span class=\"fl-inline\">\\Phi_f</span> and matter power <span class=\"fl-inline\">P_m</span> over the same time step, using averages or midpoint estimates. Form a signed residual in watts.</p><span class=\"fl-display\">R=\\frac{U^{n+1}-U^n}{\\Delta t}+\\sum_f\\Phi_f+P_m</span><p>Each face uses its outward normal.</p><p><b>(b)</b> Sample <span class=\"fl-inline\">\\mathbf E,\\mathbf B</span> for <span class=\"fl-inline\">u</span> at both endpoints. Interpolate staggered components to common locations and times for <span class=\"fl-inline\">\\mathbf S</span> and <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span>. Multiply by the corresponding face areas or cell volumes before adding contributions.</p><p><b>(c)</b> Divide <span class=\"fl-inline\">|R|</span> by a nonzero characteristic power, such as the sum of absolute term magnitudes during an active interval. For a fixed physical test, reduce the spatial and time steps together. A consistent convergent calculation should approach zero normalized error. Second-order errors should fall by roughly four on halving both steps in the asymptotic regime.</p><p><b>(d)</b> A truncation error generally falls under refinement. Omitting a face leaves a discrepancy near that face's missing power. Inconsistent source samples can produce an error that tracks the drive. Also check whether the material model requires energy storage beyond the vacuum formula.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Difference the energy at two times. Sum signed powers on every face. Include the matter power with consistent units.</li><li><b>Part (b), 3 points.</b> Identify the field and current samples. Align staggered samples. Use correct area and volume weights.</li><li><b>Part (c), 3 points.</b> Define a useful normalization. Refine space and time. State the expected trend.</li><li><b>Part (d), 3 points.</b> Identify a discretization error. Diagnose an incomplete surface. Identify a source or constitutive mismatch.</li></ul><h4>Alternative approach</h4><p>A norm of the local residual can identify opposing cell errors hidden by cancellation in a single total. Use a fixed, physically meaningful normalization if the reference power crosses zero.</p><h4>Common errors</h4><p>Using just the largest face or combining flux at one time with current work at another creates an apparent imbalance even with accurate field values.</p><h4>Further check</h4><p>Suppose the accumulation, net outward flux and matter power are <span class=\"fl-inline\">-10.0</span>, <span class=\"fl-inline\">6.0</span> and <span class=\"fl-inline\">4.1</span> watts. Then <span class=\"fl-inline\">R=0.1\\,\\mathrm W</span>, about <span class=\"fl-inline\">0.50\\%</span> of the sum of magnitudes. Error bounds of <span class=\"fl-inline\">0.04</span>, <span class=\"fl-inline\">0.05</span> and <span class=\"fl-inline\">0.03</span> watts allow a worst-case total of <span class=\"fl-inline\">0.12\\,\\mathrm W</span>, large enough to account for this residual.</p>"
 },
 "FRQ-08": {
  "page": 30,
  "why": "<p><b>(a)</b> For a smooth vector <span class=\"fl-inline\">\\mathbf C</span> with units of energy per area, redistribute field energy and flux together.</p><span class=\"fl-display\">u'=u+\\nabla\\cdot\\mathbf C</span><span class=\"fl-display\">\\mathbf S'=\\mathbf S-\\partial_t\\mathbf C</span><p>The added terms have units of energy per volume and power per area, respectively.</p><p><b>(b)</b> Substitute both definitions into <span class=\"fl-inline\">\\partial_t u'+\\nabla\\cdot\\mathbf S'</span>. The extra contribution is</p><span class=\"fl-display\">\\partial_t(\\nabla\\cdot\\mathbf C)-\\nabla\\cdot(\\partial_t\\mathbf C)=0</span><p>because space and time derivatives commute. The local matter power remains <span class=\"fl-inline\">-\\mathbf J\\cdot\\mathbf E</span> on the field side.</p><p><b>(c)</b> For a fixed volume <span class=\"fl-inline\">V</span>, the difference in stored energies is</p><span class=\"fl-display\">U'_V-U_V=\\oint_{\\partial V}\\mathbf C\\cdot\\hat{\\mathbf n}\\,da .</span><p>The totals agree if the surface integral vanishes. Otherwise the outward powers differ by the negative time derivative of that surface term.</p><p><b>(d)</b> A detector still measures its actual absorbed energy. Integrating the field balance over time gives the same work on charges, since the altered storage change cancels the altered net outward flow. An isolated value assigned to energy inside a finite region can depend on the chosen convention.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify a smooth auxiliary field. Shift the density. Pair the change with an opposite flux derivative.</li><li><b>Part (b), 3 points.</b> Substitute both changes. Cancel commuting derivatives. Recover the same exchange term.</li><li><b>Part (c), 3 points.</b> Convert the change to a boundary integral. State when totals agree. Relate a changing boundary term to flux.</li><li><b>Part (d), 3 points.</b> Name a measured quantity. Explain the integrated cancellation. Distinguish a local assignment from the complete transfer.</li></ul><h4>Alternative approach</h4><p>Adding the curl of a smooth vector to the flux with fixed density is another allowed change of this balance law. Its divergence vanishes identically.</p><h4>Common errors</h4><p>Changing the density alone generally changes the local law. Claiming identical finite-volume energies also requires a boundary check.</p><h4>Further check</h4><p>A gauge transformation changes <span class=\"fl-inline\">\\phi,\\mathbf A</span> while preserving <span class=\"fl-inline\">\\mathbf E,\\mathbf B</span>, so it leaves the usual field-based <span class=\"fl-inline\">u,\\mathbf S</span> individually unchanged. The redistribution above changes the density and flux themselves while preserving their combined conservation equation.</p>"
 },
 "FRQ-09": {
  "page": 31,
  "why": "<p><b>(a)</b> For a localized, regular static charge distribution in vacuum choose <span class=\"fl-inline\">\\phi\\to0</span> at infinity. The assembly energy can be written in source form or in field form over all space.</p><span class=\"fl-display\">U=\\frac12\\int\\rho\\phi\\,dV</span><span class=\"fl-display\">=\\frac{\\epsilon_0}{2}\\int E^2\\,dV</span><p>The factor of one half counts each interacting pair once.</p><p><b>(b)</b> Use <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span> and <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span> in the product rule.</p><span class=\"fl-display\">\\nabla\\cdot(\\phi\\mathbf E)=-E^2+\\frac{\\rho\\phi}{\\epsilon_0}</span><p>Rearrangement shows that the two candidate densities differ by a divergence. Integrating converts their difference to a surface term.</p><p><b>(c)</b> On a finite region the source expression minus the field expression equals</p><span class=\"fl-display\">U_s-U_f=\\frac{\\epsilon_0}{2}\\oint\\phi\\mathbf E\\cdot d\\mathbf a .</span><p>For a localized distribution, <span class=\"fl-inline\">\\phi</span> falls at least as <span class=\"fl-inline\">1/r</span> and <span class=\"fl-inline\">E</span> as <span class=\"fl-inline\">1/r^2</span>. The surface area grows as <span class=\"fl-inline\">r^2</span>, leaving a boundary term that vanishes at infinity. Point-source self-energies require separate treatment.</p><p><b>Example of the boundary term.</b> Take a uniformly charged solid sphere of radius <span class=\"fl-inline\">R</span> and charge <span class=\"fl-inline\">Q</span>. With <span class=\"fl-inline\">x=r/R</span> and <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>, the interior field and potential are</p><span class=\"fl-display\">E_r=\\frac{kQ}{R^2}x,\\qquad\\phi=\\frac{kQ}{2R}(3-x^2).</span><p>Integrate the source density over the sphere using <span class=\"fl-inline\">dq=3Qx^2\\,dx</span>. The total is</p><span class=\"fl-display\">U=\\frac{3kQ^2}{4R}\\int_0^1(3-x^2)x^2\\,dx</span><span class=\"fl-display\">=\\frac{3kQ^2}{5R}.</span><p>The source integral has already reached this value at <span class=\"fl-inline\">r=R</span>. The field integral inside is only <span class=\"fl-inline\">kQ^2/(10R)</span> because its radial integrand is proportional to <span class=\"fl-inline\">x^4</span>. At the surface the difference equals <span class=\"fl-inline\">\\tfrac12 Q\\phi(R)=kQ^2/(2R)</span>. This is exactly the energy stored in the exterior field.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-2-27-09.svg\" width=\"720\" height=\"487\" alt=\"At one radius the source integral reaches the total energy while the field integral reaches only one sixth. The field curve continues to rise outside the charged sphere and approaches the same total from below.\"></button><figcaption>Each integral stops at radius <span class=\"fl-inline\">r</span> and is divided by the all-space energy <span class=\"fl-inline\">U</span>. At <span class=\"fl-inline\">r=R</span> the gap is <span class=\"fl-inline\">5U/6</span>. At larger radii it falls as <span class=\"fl-inline\">5UR/(6r)</span>, tending to zero.</figcaption></figure><p><b>(d)</b> A region of empty space between charged plates can have <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">E\\ne0</span>. The source and field densities already differ there in electrostatics. A time-dependent balance also requires magnetic energy and the Poynting flux, which this integral identity does not determine.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the source integral. Give the vacuum field integral. Explain the common factor.</li><li><b>Part (b), 3 points.</b> Substitute Gauss's law. Apply the electrostatic gradient relation. Identify the divergence.</li><li><b>Part (c), 3 points.</b> Give the signed surface term. Justify the falloff. State regularity or finite-boundary restrictions.</li><li><b>Part (d), 3 points.</b> Distinguish pointwise and integrated equality. Give a concrete counterexample. Name the additional dynamic terms.</li></ul><h4>Alternative approach</h4><p>In a parallel-plate capacitor the source calculation gives <span class=\"fl-inline\">QV/2</span> while the field calculation gives <span class=\"fl-inline\">\\epsilon_0 E^2Ad/2</span> for plate area <span class=\"fl-inline\">A</span> and gap <span class=\"fl-inline\">d</span>. They agree using <span class=\"fl-inline\">Q=\\epsilon_0 EA</span> and <span class=\"fl-inline\">V=Ed</span>.</p><h4>Common errors</h4><p>Discarding a finite boundary term can make two correct integrals look inconsistent. The factor of one half must be retained even when the final potential is already known.</p><h4>Further check</h4><p>Surround a finite spherical charge distribution of total charge <span class=\"fl-inline\">Q</span> by a sphere of radius <span class=\"fl-inline\">R</span> outside it. The surface term is <span class=\"fl-inline\">Q^2/(8\\pi\\epsilon_0 R)</span>. Integrating the Coulomb energy density from <span class=\"fl-inline\">R</span> to infinity gives that same omitted exterior energy.</p>"
 },
 "FRQ-10": {
  "page": 32,
  "why": "<p><b>(a)</b> For a single traveling plane wave in vacuum, the two transverse fields are mutually perpendicular, with the magnetic direction fixed by propagation.</p><span class=\"fl-display\">\\mathbf B=\\frac{\\hat{\\mathbf k}\\times\\mathbf E}{c}</span><p>Thus <span class=\"fl-inline\">B=E/c</span> and the cross product points along <span class=\"fl-inline\">\\hat{\\mathbf k}</span>.</p><p><b>(b)</b> Since <span class=\"fl-inline\">1/(\\mu_0c^2)=\\epsilon_0</span>, magnetic and electric storage each contribute <span class=\"fl-inline\">\\epsilon_0E^2/2</span>. Adding them and evaluating the cross product gives the instantaneous quantities</p><span class=\"fl-display\">u=\\epsilon_0 E^2,\\qquad\\mathbf S=\\epsilon_0c E^2\\hat{\\mathbf k}.</span><p>They vanish together at a field zero.</p><p><b>(c)</b> Write the signed electric component as <span class=\"fl-inline\">E_0\\cos(\\mathbf k\\cdot\\mathbf x-\\omega t)</span>. At a fixed point the cosine squared averages to one half over a period.</p><span class=\"fl-display\">\\langle u\\rangle=\\frac{\\epsilon_0E_0^2}{2}</span><span class=\"fl-display\">\\langle\\mathbf S\\rangle=\\frac{\\epsilon_0cE_0^2}{2}\\hat{\\mathbf k}</span><p>Here <span class=\"fl-inline\">E_0</span> is the peak amplitude.</p><p><b>(d)</b> The instantaneous relation is <span class=\"fl-inline\">\\mathbf S=cu\\hat{\\mathbf k}</span>. In a short time <span class=\"fl-inline\">dt</span> the wave crosses a perpendicular area <span class=\"fl-inline\">A</span> with a slice of thickness <span class=\"fl-inline\">c\\,dt</span>. The energy in that slice, <span class=\"fl-inline\">uAc\\,dt</span>, agrees with the energy delivered by the flux.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the transverse geometry. Relate the magnitudes. Orient the field pair.</li><li><b>Part (b), 3 points.</b> Show equal electric and magnetic terms. Add them for <span class=\"fl-inline\">u</span>. Obtain the signed energy-flow direction.</li><li><b>Part (c), 3 points.</b> Define the peak field. Average its square. Give the mean energy and intensity.</li><li><b>Part (d), 3 points.</b> Form the flux-to-density ratio. Interpret the speed. Show the energy crossing a known area.</li></ul><h4>Alternative approach</h4><p>With <span class=\"fl-inline\">E_{\\rm rms}=E_0/\\sqrt2</span> the intensity is <span class=\"fl-inline\">\\epsilon_0c E_{\\rm rms}^2</span>. This expression already includes the time average.</p><h4>Common errors</h4><p>Averaging the electric field first would give zero for a sinusoid. Energy depends on the mean square, and the magnetic contribution is just as large as the electric one.</p><h4>Further check</h4><p>A unidirectional pulse with total energy <span class=\"fl-inline\">U</span> has <span class=\"fl-inline\">\\mathbf g=\\mathbf S/c^2=u\\hat{\\mathbf k}/c</span>. Integrating over the pulse gives momentum <span class=\"fl-inline\">(U/c)\\hat{\\mathbf k}</span>, the impulse for complete absorption in vacuum.</p>"
 },
 "FRQ-11": {
  "page": 33,
  "why": "<p><b>(a)</b> The gap volume is <span class=\"fl-inline\">\\pi a^2h</span>. Multiply by <span class=\"fl-inline\">\\epsilon_0E^2/2</span> and differentiate at fixed geometry.</p><span class=\"fl-display\">U=\\frac{\\epsilon_0}{2}\\pi a^2h E^2</span><span class=\"fl-display\">\\dot U=\\epsilon_0\\pi a^2h E\\dot E</span><p>The rate is positive during the specified charging stage.</p><p><b>(b)</b> Place a circular loop of radius <span class=\"fl-inline\">a</span> just inside the rim in the gap. There is no conduction current through the disk. The changing electric flux produces circulation.</p><span class=\"fl-display\">2\\pi a B_\\phi=\\mu_0\\epsilon_0\\pi a^2\\dot E</span><span class=\"fl-display\">B_\\phi(a)=\\frac{a\\dot E}{2c^2}</span><p>A growing <span class=\"fl-inline\">+z</span> field produces the positive azimuthal direction.</p><p><b>(c)</b> The cylindrical basis gives <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\boldsymbol\\phi}=-\\hat{\\mathbf r}</span>. Energy flows radially inward through the side wall.</p><span class=\"fl-display\">\\mathbf S(a)=-\\frac{\\epsilon_0 a}{2}E\\dot E\\,\\hat{\\mathbf r}</span><p>In this approximation neither end cap carries normal Poynting flux.</p><p><b>(d)</b> Use the curved area <span class=\"fl-inline\">2\\pi ah</span>. The negative of the signed outward power gives the positive power entering the gap.</p><span class=\"fl-display\">-\\oint\\mathbf S\\cdot d\\mathbf a=-2\\pi ah S_r(a)</span><span class=\"fl-display\">=\\epsilon_0\\pi a^2 h E\\dot E=\\dot U</span><p>Reversing the charging rate at fixed positive <span class=\"fl-inline\">E</span> sends the energy back out.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the gap volume. Write the electric energy. Differentiate the field square.</li><li><b>Part (b), 3 points.</b> Choose the loop and orientation. Use the displacement term. Solve for the rim field.</li><li><b>Part (c), 3 points.</b> Form the field cross product. Determine its inward direction. Evaluate its magnitude.</li><li><b>Part (d), 3 points.</b> Include the closed boundary. Integrate with outward normals. Match the energy rate and sign.</li></ul><h4>Alternative approach</h4><p>Inside the disk <span class=\"fl-inline\">B_\\phi(r)=r\\dot E/(2c^2)</span>. Then <span class=\"fl-inline\">r^{-1}\\partial_r(rS_r)=-\\epsilon_0E\\dot E</span>, which verifies the local balance before integration.</p><h4>Common errors</h4><p>The plane-wave rule <span class=\"fl-inline\">B=E/c</span> fails here. The magnetic field depends on the changing electric flux. Using the end-cap area would also count the wrong direction of energy transport.</p><h4>Further check</h4><p>To include fringing, integrate the nonuniform fields over the gap and exterior and evaluate flux over the complete chosen boundary. A corrected capacitance gives <span class=\"fl-inline\">U=CV^2/2</span> in the quasistatic limit. The simple uniform rim value alone cannot determine the correction.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> A cylindrical Gaussian surface gives <span class=\"fl-inline\">E_r=\\lambda/(2\\pi\\epsilon_0 r)</span> for inner line charge <span class=\"fl-inline\">\\lambda</span>. Integrate from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span> to match the specified voltage.</p><span class=\"fl-display\">V=\\frac{\\lambda}{2\\pi\\epsilon_0}\\ln\\frac ba</span><span class=\"fl-display\">E_r=\\frac{V}{r\\ln(b/a)}</span><p>For <span class=\"fl-inline\">V&gt;0</span> the electric field points outward.</p><p><b>(b)</b> A circular path of radius <span class=\"fl-inline\">a&lt;r&lt;b</span> encloses <span class=\"fl-inline\">I</span> but excludes the return current. With positive traversal around <span class=\"fl-inline\">+z</span>,</p><span class=\"fl-display\">2\\pi r B_\\phi=\\mu_0 I,\\qquad B_\\phi=\\frac{\\mu_0 I}{2\\pi r}.</span><p>An external loop encloses zero net current in the ideal geometry.</p><p><b>(c)</b> Radial electric field crossed with azimuthal magnetic field points along <span class=\"fl-inline\">+z</span> for <span class=\"fl-inline\">VI&gt;0</span>. The signed result is</p><span class=\"fl-display\">\\mathbf S=\\frac{VI}{2\\pi r^2\\ln(b/a)}\\hat{\\mathbf z}.</span><p>The flux is greatest near the inner conductor. Reversing either <span class=\"fl-inline\">I</span> or <span class=\"fl-inline\">V</span> reverses the energy flow.</p><p><b>(d)</b> Sum annuli of area <span class=\"fl-inline\">2\\pi r\\,dr</span> between the conductors.</p><span class=\"fl-display\">P=\\frac{VI}{\\ln(b/a)}\\int_a^b\\frac{dr}{r}=VI</span><p>The radius dependence cancels. The ideal conductors guide the fields while the power crosses the dielectric gap between them.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply cylindrical Gauss law. Integrate to obtain the potential difference. Eliminate the line charge.</li><li><b>Part (b), 3 points.</b> Identify the linked current. Apply the circulation law. Determine magnitude and orientation.</li><li><b>Part (c), 3 points.</b> Form <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B/\\mu_0</span>. Track the direction. Find the radial dependence.</li><li><b>Part (d), 3 points.</b> Use the annular area. Evaluate the logarithm. Recover the signed circuit power.</li></ul><h4>Alternative approach</h4><p>The transverse electromagnetic line solution gives the same ratio of radial to azimuthal fields for a specified voltage and current. Integrate their cross product over the same annulus.</p><h4>Common errors</h4><p>Using a disk area times a single field value treats the strongly varying flux as uniform. The return current lies outside every loop in the gap.</p><h4>Further check</h4><p>Terminate the line in a steady resistor with no reflected or radiated power. The flux bends into the load, where <span class=\"fl-inline\">\\int\\mathbf J\\cdot\\mathbf E\\,dV=VI</span>. The outward field flux for a surface enclosing the load is therefore <span class=\"fl-inline\">-VI</span>.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> A distribution of surface charge maintains the longitudinal field <span class=\"fl-inline\">E_z=V/L</span>. The current produces a magnetic field around the wire. Just at the surface its tangential magnitude follows from Ampère's law.</p><span class=\"fl-display\">B_\\phi(a)=\\frac{\\mu_0I}{2\\pi a}</span><p>An additional radial electric field outside would affect the axial flux, leaving the side's normal flux unchanged.</p><p><b>(b)</b> Since <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\boldsymbol\\phi}=-\\hat{\\mathbf r}</span>, the outward component is negative.</p><span class=\"fl-display\">S_r(a)=-\\frac{E_z B_\\phi(a)}{\\mu_0}=-\\frac{VI}{2\\pi aL}</span><p>Thus the field feeds the resistor through the cylindrical side even when all field values are steady.</p><p><b>(c)</b> The two end contributions cancel for a uniform segment. The side area is <span class=\"fl-inline\">2\\pi aL</span>. Inside, the uniform current density is <span class=\"fl-inline\">J_z=I/(\\pi a^2)</span>.</p><span class=\"fl-display\">-2\\pi a L S_r(a)=VI</span><span class=\"fl-display\">\\int_V\\mathbf J\\cdot\\mathbf E\\,dV=J_z E_z\\pi a^2 L=VI</span><p>The inward power accounts for the local heating.</p><p><b>(d)</b> The circuit formula <span class=\"fl-inline\">VI=I^2R</span> gives the energy converted to heat per second. The field calculation additionally predicts where that energy crosses into the conductor and how it is deposited. Steady field energy means that influx and dissipation balance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the role of surface charge. Relate axial field to voltage drop. Find the oriented surface magnetic field.</li><li><b>Part (b), 3 points.</b> Use the cylindrical cross product. Evaluate the radial component. Interpret its sign.</li><li><b>Part (c), 3 points.</b> Integrate over the side. Address the ends. Match the volume heating integral.</li><li><b>Part (d), 3 points.</b> State the circuit prediction. Identify the spatial information. Explain steady nonzero power.</li></ul><h4>Alternative approach</h4><p>One can start at the load on a coaxial line and integrate the incoming field flux over a surface enclosing it. With no outgoing field power the same <span class=\"fl-inline\">VI</span> goes into the material.</p><h4>Common errors</h4><p>A steady current still needs a longitudinal field in a finite-resistance wire. Treating the wire as a perfect conductor would remove the very heating being calculated.</p><h4>Further check</h4><p>Inside the wire, <span class=\"fl-inline\">I_{\\rm enc}=I r^2/a^2</span> gives <span class=\"fl-inline\">S_r(r)=S_r(a)r/a</span>. The inward power at radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">VI\\,r^2/a^2</span>. At half radius one quarter of the input power remains to heat the core, so the steady energy transfer extends throughout the cross section.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> Place a stationary positive charge on the axis of a long solenoid carrying steady current. In its nearly uniform central region take <span class=\"fl-inline\">\\mathbf B=B_0\\hat{\\mathbf z}</span>. In the transverse plane through the charge, its electric field is radial and points outward.</p><p><b>(b)</b> The cross product of the radial field with the axial field points along the negative azimuthal direction.</p><span class=\"fl-display\">\\mathbf S=-\\frac{E_r B_0}{\\mu_0}\\hat{\\boldsymbol\\phi}</span><p>At fixed radius in that plane the vector follows a circle. Above and below the plane only the electric component perpendicular to the axis contributes.</p><p><b>(c)</b> In the stationary vacuum region away from the charge and windings, <span class=\"fl-inline\">\\partial_t u=0</span> and <span class=\"fl-inline\">\\mathbf J=0</span>. Poynting's theorem requires <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S=0</span>. Here the only component is azimuthal and its magnitude does not change with angle.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf S=\\frac1r\\partial_\\phi S_\\phi=0</span><p>Each small sector has equal incoming and outgoing power.</p><p><b>(d)</b> The standard Poynting vector gives a consistent circulating flux. A different convention can add a smooth curl to a flux without changing its divergence. Neither description supplies a steady net source of extractable energy from a closed surface.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify a static charge. Identify the magnetic field source. Describe where the fields are perpendicular.</li><li><b>Part (b), 3 points.</b> Form the cross product. Determine its sense. Explain the closed flow lines.</li><li><b>Part (c), 3 points.</b> Establish the source-free steady balance. Check the divergence. Explain absence of accumulation.</li><li><b>Part (d), 3 points.</b> Interpret the standard assignment. Identify a divergence-free redistribution. State the constraint on net transfer.</li></ul><h4>Alternative approach</h4><p>An annular region between charged coaxial cylinders placed in an axial magnetic field gives a radial electric field with the same circulation and no point singularity in the gap.</p><h4>Common errors</h4><p>Nonzero <span class=\"fl-inline\">\\mathbf S</span> alone says nothing about accumulation. The local balance uses its divergence. Inserting an absorber also changes the original static problem.</p><h4>Further check</h4><p>If the axial field is slowly reduced, Faraday's law inside the solenoid gives <span class=\"fl-inline\">E_\\phi=-(r/2)\\dot B_0</span>. For <span class=\"fl-inline\">\\dot B_0&lt;0</span> this induced component points along <span class=\"fl-inline\">+\\hat{\\boldsymbol\\phi}</span>. Its cross product with <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> gives an outward flux as the magnetic energy falls.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> In vacuum the electromagnetic momentum per unit volume is related to the energy crossing unit area per unit time by</p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}.</span><p>Since <span class=\"fl-inline\">[\\mathbf S]=\\mathrm{W/m^2}</span>, dividing by speed squared gives <span class=\"fl-inline\">\\mathrm{kg/(m^2\\,s)}</span>, the units of momentum density.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and use <span class=\"fl-inline\">\\epsilon_0\\mu_0c^2=1</span>.</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span><p>The momentum points along the energy flux.</p><p><b>(c)</b> For a stream of lab number density <span class=\"fl-inline\">N</span>, let each particle have total energy <span class=\"fl-inline\">\\mathcal E=\\gamma mc^2</span> and momentum <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span>. The energy flux is <span class=\"fl-inline\">N\\mathcal E\\mathbf v</span> and the momentum density is <span class=\"fl-inline\">N\\mathbf p</span>. Their ratio follows from</p><span class=\"fl-display\">\\mathbf p=\\frac{\\mathcal E}{c^2}\\mathbf v.</span><p>This check needs the rest energy as part of <span class=\"fl-inline\">\\mathcal E</span>.</p><p><b>(d)</b> A vacuum wave traveling along <span class=\"fl-inline\">\\hat{\\mathbf k}</span> carries <span class=\"fl-inline\">\\mathbf S=cu\\hat{\\mathbf k}</span>. Thus <span class=\"fl-inline\">\\mathbf g=(u/c)\\hat{\\mathbf k}</span>. For a pulse traveling in one direction, integration over all its volume gives</p><span class=\"fl-display\">\\mathbf P_{\\rm pulse}=\\frac{U}{c}\\hat{\\mathbf k}.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the vector relation. Use two powers of the speed. Verify units.</li><li><b>Part (b), 3 points.</b> Substitute the field expression. Convert the SI factor. State the direction.</li><li><b>Part (c), 3 points.</b> Use a common lab density. Write energy flux and momentum density. Verify the total-energy identity.</li><li><b>Part (d), 3 points.</b> Insert the wave flux. Obtain the momentum density. Integrate to find the pulse momentum.</li></ul><h4>Alternative approach</h4><p>The symmetric stress-energy tensor has equal time-space and space-time entries. In <span class=\"fl-inline\">x^0=ct</span> units these entries encode <span class=\"fl-inline\">\\mathbf S/c</span> and <span class=\"fl-inline\">c\\mathbf g</span>, respectively.</p><h4>Common errors</h4><p>Dividing intensity by <span class=\"fl-inline\">c</span> gives a pressure scale for light. A second factor of <span class=\"fl-inline\">1/c</span> is required to turn that transport rate into momentum per volume.</p><h4>Further check</h4><p>For static fields <span class=\"fl-inline\">\\mathbf E=E_0\\hat{\\mathbf x}</span> and <span class=\"fl-inline\">\\mathbf B=B_0\\hat{\\mathbf y}</span>, a uniform region of volume <span class=\"fl-inline\">V</span> contains field momentum <span class=\"fl-inline\">\\epsilon_0 E_0B_0V\\hat{\\mathbf z}</span>. To infer the momentum of the whole apparatus one must include the sources and any other field regions.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> In time <span class=\"fl-inline\">\\Delta t</span> the incident energy on area <span class=\"fl-inline\">A</span> is <span class=\"fl-inline\">U=IA\\Delta t</span>. Its forward momentum is <span class=\"fl-inline\">U/c</span>. If the target absorbs it all, dividing the transferred momentum by area and duration gives</p><span class=\"fl-display\">p_{\\rm abs}=\\frac{U}{cA\\Delta t}=\\frac Ic.</span><p><b>(b)</b> The reflected beam carries momentum <span class=\"fl-inline\">-U/c</span> along the original axis. The target receives the difference between incoming and outgoing momenta.</p><span class=\"fl-display\">p_{\\rm refl}=\\frac{U/c-(-U/c)}{A\\Delta t}=\\frac{2I}{c}</span><p><b>(c)</b> Absorption stops the forward beam. Reflection first removes its forward momentum and then supplies equal backward momentum. The ideal mirror can reverse momentum at essentially unchanged photon energy when its recoil speed is negligible.</p><p><b>(d)</b> Let <span class=\"fl-inline\">R,T</span> be power fractions and <span class=\"fl-inline\">\\alpha=1-R-T</span> the absorbed fraction. The outgoing signed momentum flux is <span class=\"fl-inline\">(T-R)I/c</span>. Subtract it to obtain</p><span class=\"fl-display\">p=(1+R-T)\\frac Ic=(\\alpha+2R)\\frac Ic.</span><p>A perfectly transmitting target with no deflection has zero pressure in this model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Find incident energy. Convert to momentum. Divide by area and time.</li><li><b>Part (b), 3 points.</b> Give the outgoing sign. Subtract the outgoing momentum. Obtain the pressure.</li><li><b>Part (c), 3 points.</b> Distinguish stopping from reversal. Compare the momentum changes. Account for energy in the ideal limit.</li><li><b>Part (d), 3 points.</b> Normalize the fractions. Include transmitted and reflected momentum with their signs. Check a limiting case.</li></ul><h4>Alternative approach</h4><p>Counting photons with energy <span class=\"fl-inline\">h\\nu</span> and momentum magnitude <span class=\"fl-inline\">h\\nu/c</span> gives a number flux <span class=\"fl-inline\">I/(h\\nu)</span>. Multiplying by the mean momentum transfer per photon yields the same pressure.</p><h4>Common errors</h4><p>Doubling the reflected energy would violate the ideal energy balance. Dropping transmitted momentum would incorrectly assign a pressure to an unobstructed beam.</p><h4>Further check</h4><p>For a beam at angle <span class=\"fl-inline\">\\theta</span> to the normal, with intensity measured perpendicular to the beam, interception per unit target area adds <span class=\"fl-inline\">\\cos\\theta</span> and the normal momentum adds another <span class=\"fl-inline\">\\cos\\theta</span>. A specular mirror therefore has normal pressure <span class=\"fl-inline\">2I\\cos^2\\theta/c</span>.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> Momentum has three components. Across a plane with a chosen normal, each component can cross at its own rate per area. Varying the normal gives a second index. A tensor maps the surface normal to a three-component traction, including shear along the surface.</p><p><b>(b)</b> Use the vacuum Maxwell stress convention in which the surface term for force is <span class=\"fl-inline\">+\\mathbf T\\cdot\\hat{\\mathbf n}</span>. With <span class=\"fl-inline\">u=\\epsilon_0E^2/2+B^2/(2\\mu_0)</span>,</p><span class=\"fl-display\">T_{ij}=\\epsilon_0E_i E_j+\\frac{B_i B_j}{\\mu_0}-u\\delta_{ij}.</span><p>The diagonal subtraction supplies the isotropic term. Each entry has units of pressure.</p><p><b>(c)</b> The traction on a surface element with outward normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> has components <span class=\"fl-inline\">t_i=\\sum_j T_{ij}n_j</span>. The outward field momentum flux has the opposite sign in this convention. Integrating traction over the entire surface gives the surface term in the force law.</p><p><b>(d)</b> The force per volume on matter is</p><span class=\"fl-display\">\\mathbf f=\\nabla\\cdot\\mathbf T-\\partial_t\\mathbf g,\\qquad\\mathbf g=\\frac{\\mathbf S}{c^2}.</span><p>Section 27-6 develops the momentum density and motivates a tensor for the flux. The explicit Maxwell stress formula here extends that argument. The time derivative accounts for momentum temporarily stored in the fields.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the transported vector. Identify the independent surface orientation. Explain the two indices.</li><li><b>Part (b), 3 points.</b> Give the electric product. Include the magnetic product. Subtract the energy density on the diagonal.</li><li><b>Part (c), 3 points.</b> Contract the normal index. Interpret force per area. State the flux sign.</li><li><b>Part (d), 3 points.</b> Include field momentum storage. Relate force to stress divergence. Identify the scope of the extension.</li></ul><h4>Alternative approach</h4><p>One may define the flux tensor <span class=\"fl-inline\">\\boldsymbol\\Pi=-\\mathbf T</span> and write <span class=\"fl-inline\">\\partial_t\\mathbf g+\\nabla\\cdot\\boldsymbol\\Pi=-\\mathbf f</span>. Both signs must change together.</p><h4>Common errors</h4><p>Treating the stress as a vector loses the dependence on surface orientation. Dropping the isotropic term would predict zero normal pressure for a transverse light wave.</p><h4>Further check</h4><p>A plane wave along <span class=\"fl-inline\">+z</span> has <span class=\"fl-inline\">E_z=B_z=0</span>, so <span class=\"fl-inline\">T_{zz}=-u</span>. On the entry face of an absorbing target the outward normal is <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>. Its traction is <span class=\"fl-inline\">+u\\hat{\\mathbf z}</span>, giving mean pressure <span class=\"fl-inline\">I/c</span>.</p>"
 },
 "FRQ-18": {
  "page": 38,
  "why": "<p><b>(a)</b> Two separated charges respond to fields propagated from earlier source events. Each magnetic force also uses the receiving charge's own velocity. The forces evaluated at one lab time can therefore be noncentral and need not be equal and opposite.</p><p><b>(b)</b> For each species add the electric and magnetic Lorentz forces per unit volume. With <span class=\"fl-inline\">\\rho=\\sum n_s q_s</span> and <span class=\"fl-inline\">\\mathbf J=\\sum n_s q_s\\mathbf v_s</span>, the result is</p><span class=\"fl-display\">\\mathbf f_{\\rm matter}=\\rho\\mathbf E+\\mathbf J\\times\\mathbf B.</span><p>Integrating gives the electromagnetic contribution to the matter force.</p><p><b>(c)</b> The field momentum and its time derivative also enter the balance. In vacuum,</p><span class=\"fl-display\">\\mathbf P_f=\\int_V\\epsilon_0\\mathbf E\\times\\mathbf B\\,dV .</span><p>An imbalance of the particle forces can coincide with an opposite change of field momentum or a transport of momentum through the boundary.</p><p><b>(d)</b> For a fixed volume with no particles crossing and no external mechanical force, combine the matter force with the field balance. In the positive-traction convention,</p><span class=\"fl-display\">\\frac{d}{dt}(\\mathbf P_m+\\mathbf P_f)=\\oint_{\\partial V}\\mathbf T\\cdot\\hat{\\mathbf n}\\,da.</span><p>The total inside is constant if the net momentum flux vanishes. For an open volume include mechanical transport as well as electromagnetic stress.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the delay. Include the velocity dependence. Explain why a particle pair can have net force.</li><li><b>Part (b), 3 points.</b> Form charge density. Form current density. Combine the two force terms.</li><li><b>Part (c), 3 points.</b> Give the field density. Integrate over the chosen region. Explain the role of field transport.</li><li><b>Part (d), 3 points.</b> Combine matter and field storage. Include the entire stress integral. Explain when the total is constant.</li></ul><h4>Alternative approach</h4><p>A covariant formulation uses the sum of matter and field stress-energy tensors. Their internal force densities cancel when the two local balances are added.</p><h4>Common errors</h4><p>Counting the momentum in the fields while ignoring the stress at the boundary leaves the test incomplete. A subsystem can lose momentum even if the isolated system conserves it.</p><h4>Further check</h4><p>Let positive <span class=\"fl-inline\">A</span> move along <span class=\"fl-inline\">+x</span> toward the present location of positive <span class=\"fl-inline\">B</span>, which moves along <span class=\"fl-inline\">+y</span>. In the uniform-incident-motion approximation, <span class=\"fl-inline\">A</span> produces zero magnetic field on its axis at <span class=\"fl-inline\">B</span>. At <span class=\"fl-inline\">A</span>, the field of <span class=\"fl-inline\">B</span> has a <span class=\"fl-inline\">+z</span> magnetic component, producing a <span class=\"fl-inline\">-y</span> force on <span class=\"fl-inline\">A</span> with no opposite particle force along <span class=\"fl-inline\">y</span>.</p>"
 },
 "FRQ-19": {
  "page": 39,
  "why": "<p><b>(a)</b> Static charge and steady current can produce overlapping, nonparallel fields. The local density <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span> may then be nonzero. To decide whether there is a net field momentum, integrate as a vector.</p><span class=\"fl-display\">\\mathbf P_f=\\int\\mathbf g\\,dV</span><p>A symmetric circulation can cancel in the integral. A nonsymmetric charge and magnet arrangement can leave a nonzero total.</p><p><b>(b)</b> Reduce the magnet current slowly. The magnetic field and hence the stored field momentum change. Faraday induction can impart an impulse to the charges, and boundary stresses and the power supply can transmit further impulse. Slow variation reduces radiation without eliminating the integrated force.</p><p><b>(c)</b> In a steady current, carriers moving in opposite directions through different potentials can transport unequal energies. Momentum depends on energy as well as velocity. Internal mechanical momentum can therefore persist in an apparatus with no bulk translation. In a stationary isolated system with fixed center of energy, this contribution and any support momentum must balance a net field momentum.</p><p><b>(d)</b> Enclose the charge, magnet, supply and supports. Record their mechanical impulses and reconstruct the field momentum before and after reducing the current. Include any radiation crossing the boundary. For zero external impulse the test is</p><span class=\"fl-display\">\\Delta\\mathbf P_m+\\Delta\\mathbf P_f+\\mathbf P_{\\rm out}=\\mathbf0.</span><p>Keep a consistent surface convention so that radiated momentum is counted once.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify a crossed-field region. Write the vector integral. Check possible cancellation.</li><li><b>Part (b), 3 points.</b> Change a source. Identify induction or stress. Distinguish small force from small impulse.</li><li><b>Part (c), 3 points.</b> Identify internal energy transport. Explain how mechanical momentum can survive bulk rest. Relate the compensating momentum to isolation.</li><li><b>Part (d), 3 points.</b> Choose a complete system. Measure storage changes and escape. Test the signed total.</li></ul><h4>Alternative approach</h4><p>For a qualitative charge-magnet example specify the direction of the overlapping fields and track the impulse delivered to each source as the current is changed.</p><h4>Common errors</h4><p>A nonzero local cross product alone cannot establish nonzero total momentum. Omitting the supports or current source can also hide the mechanical part of the balance.</p><h4>Further check</h4><p>For the total symmetric stress-energy tensor, <span class=\"fl-inline\">T^{0i}=T^{i0}</span> connects energy transport with momentum density. For an isolated localized system <span class=\"fl-inline\">d(U\\mathbf R_{\\rm energy})/dt=c^2\\mathbf P_{\\rm total}</span>. A stationary center of energy and constant total energy thus require vanishing total momentum.</p>"
 },
 "FRQ-20": {
  "page": 40,
  "why": "<p><b>(a)</b> Choose a thick absorbing target in vacuum illuminated normally along <span class=\"fl-inline\">+z</span>. A steady uniform beam of mean intensity <span class=\"fl-inline\">I</span> covers area <span class=\"fl-inline\">A</span>. Use a closed surface with entrance normal <span class=\"fl-inline\">-\\hat{\\mathbf z}</span>. Assume negligible reflection, transmission, reradiation and target motion during the measurement. The electromagnetic state is steady on average while the target warms.</p><p><b>(b)</b> In the incident wave <span class=\"fl-inline\">E=cB</span>. Equal electric and magnetic energy terms give <span class=\"fl-inline\">u=\\epsilon_0E^2</span> and <span class=\"fl-inline\">\\mathbf S=cu\\hat{\\mathbf z}</span>. Only the entrance carries time-averaged field power, with outward flux <span class=\"fl-inline\">-IA</span>. Consequently</p><span class=\"fl-display\">\\left\\langle\\int_V\\mathbf J\\cdot\\mathbf E\\,dV\\right\\rangle=IA.</span><p>The target gains energy at that rate.</p><p><b>(c)</b> The incident mean momentum density is <span class=\"fl-inline\">I\\hat{\\mathbf z}/c^2</span>. For transverse fields <span class=\"fl-inline\">T_{zz}=-u</span>, so on the entrance face the mean traction points along <span class=\"fl-inline\">+z</span>. There is no mean change of stored field momentum.</p><span class=\"fl-display\">\\langle F_z\\rangle=\\frac{IA}{c},\\qquad p=\\frac{I}{c}</span><p>A support holding the target fixed supplies the opposite force.</p><p><b>(d)</b> Verify watts for <span class=\"fl-inline\">IA</span> and newtons for <span class=\"fl-inline\">IA/c</span>. Check all faces for stray radiation, compare the heating rate with calorimetry and measure the support reaction. Turning the beam off should reduce both rates to zero after transients. A source-free slice of the incident beam should have equal incoming and outgoing powers. Reflection changes the pressure and a transient requires storage terms.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a physical device. Define the closed volume and normals. State the incident and outgoing conditions.</li><li><b>Part (b), 3 points.</b> Compute the field energy and flux. Sum the signed boundary power. Match the matter work.</li><li><b>Part (c), 3 points.</b> Use the momentum density. Contract the stress with the entrance normal. Recover the target force and pressure.</li><li><b>Part (d), 3 points.</b> Check units and directions. Give independent measurements and a limiting case. State which idealizations affect the result.</li></ul><h4>Alternative approach</h4><p>A cable with a resistive termination also works. Integrate the transverse fields to obtain <span class=\"fl-inline\">VI</span>, measure the heat deposited in the load and include the conductor forces and surface stresses in the momentum balance.</p><h4>Common errors</h4><p>Counting only the front face is justified here by the stated absorption and geometry. Changing the boundary to cut the support or a material stream requires its mechanical transport or reaction as well.</p><h4>Further check</h4><p>For a numerical test, record <span class=\"fl-inline\">R_E=\\dot U_f+\\Phi_S+P_m</span> and <span class=\"fl-inline\">\\mathbf R_p=\\dot{\\mathbf P}_f+\\mathbf F_m-\\oint\\mathbf T\\cdot d\\mathbf a</span> at each step. Here <span class=\"fl-inline\">\\mathbf F_m</span> is the electromagnetic force on matter. Compare residual magnitudes to incident power and force, then refine the grid and time step to see whether the errors decrease.</p>"
 }
});
