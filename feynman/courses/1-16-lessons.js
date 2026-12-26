Feynman.add('1-16', 'lessons', [
 {
  "id": "1",
  "title": "Relativity and the philosophers",
  "page": 4,
  "groups": [
   {
    "body": "<p>Relativity is sometimes summarized as \"everything depends on the observer.\" That is too weak to be useful and too broad to be true. The theory distinguishes:</p><ul><li><b>coordinate-dependent quantities</b>, such as energy, momentum, coordinate time, and distant simultaneity;</li><li><b>invariants</b>, such as spacetime interval, proper time along a specified path, invariant mass, and causal class; and</li><li><b>covariant laws</b>, whose form is preserved while components transform.</li></ul><p>Two observers can disagree about the energy of a particle and still describe one objective four-momentum. They can disagree about whether spacelike events are simultaneous and still agree that no causal signal connects them. A transformation rule makes the disagreement testable.</p><p>Philosophical claims become physics when they specify operations and predictions. \"At the same time\" requires a synchronization procedure. \"At the same place\" requires a coordinate lattice or local detector. \"The same mass\" requires distinguishing invariant system mass from frame energy divided by <i>c<sup>2</sup></i>.</p>",
    "heading": "What \"relative\" means in physics"
   },
   {
    "body": "<p>What reaches an observer's eye or detector has propagation delay. A frame coordinate is assigned after correcting for signal travel under an agreed procedure. The relativistic Doppler effect concerns transformed wave four-momentum; the relativity of simultaneity concerns synchronized distant clocks. Confusing these levels creates false paradoxes.</p><p>The one-way speed of light involves a distant-clock synchronization convention, but closed-path experiments, clock reunions, collision products, and phase comparisons remain quantitative. Conventional coordinate choices do not make physical predictions arbitrary.</p>",
    "heading": "Observation is not raw appearance"
   },
   {
    "body": "<p>A detector at the origin receives two flashes together. The sources are stationary in the lab, one <span class=\"fl-inline\">300\\,\\mathrm m</span> away and the other <span class=\"fl-inline\">900\\,\\mathrm m</span> away. Which emission was earlier in the lab?</p><p>For a signal received at time <span class=\"fl-inline\">t_r</span> from a known distance <span class=\"fl-inline\">d</span>, assign the emission time <span class=\"fl-inline\">t_e=t_r-d/c</span>. Light from the distant source took about <span class=\"fl-inline\">3\\,\\mu\\mathrm s</span> to arrive, compared with <span class=\"fl-inline\">1\\,\\mu\\mathrm s</span> for the nearby one. The far flash therefore left <span class=\"fl-inline\">2\\,\\mu\\mathrm s</span> earlier. This correction already matters within one frame. Only after assigning both event coordinates can we ask what time separation a moving frame assigns.</p>",
    "heading": "From arrival times to event times"
   },
   {
    "body": "<p>A particle of invariant mass <span class=\"fl-inline\">m</span> is at rest in <span class=\"fl-inline\">S</span>. Its four-momentum has only a time component.</p><span class=\"fl-display\">E=mc^2,\\quad \\mathbf p=\\mathbf 0</span><p>Frame <span class=\"fl-inline\">S'</span> moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.80c</span>. The particle therefore moves toward negative <span class=\"fl-inline\">x</span> in <span class=\"fl-inline\">S'</span>. Use <span class=\"fl-inline\">\\beta=4/5</span> and <span class=\"fl-inline\">\\gamma=5/3</span> in the component transformation.</p><span class=\"fl-display\">E'=\\gamma(E-\\beta p_xc)=\\tfrac53mc^2,</span><span class=\"fl-display\">p'_xc=\\gamma(p_xc-\\beta E)=-\\tfrac43mc^2.</span><p>In decimals the readings are</p><span class=\"fl-display\">E'\\approx1.667\\,mc^2,\\quad p'_x\\approx-1.333\\,mc</span><p>Taking the difference of the squares gives a factor <span class=\"fl-inline\">(25-16)/9=1</span>. Hence both observers infer the same mass from</p><span class=\"fl-display\">E^2-p^2c^2=m^2c^4</span><p>The invariant fixes a relation between the measurements. The sign of the momentum still requires a direction of motion.</p>",
    "heading": "Worked Example 1 - Different energy, same invariant mass",
    "kind": "example"
   },
   {
    "body": "<p>Does coordinate dependence mean an observer may choose any energy value?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>No. Once the relative frame is specified, Lorentz transformation fixes the value. Relativity constrains disagreement.</p><p><b>Misconception - Relativity proves there are no facts.</b> It supplies invariant facts and precise relations among frame-dependent measurements.</p>"
   },
   {
    "heading": "Self-check · A sign that the mass test misses",
    "kind": "check",
    "body": "<p>A detector in <span class=\"fl-inline\">S'</span> reports <span class=\"fl-inline\">E'=5mc^2/3</span> and <span class=\"fl-inline\">p'_x=+4mc/3</span> for the same particle. Does this pair pass the mass test? Does it describe a particle at rest in <span class=\"fl-inline\">S</span>?</p>",
    "answer": "<p>Squaring loses the sign, so the mass test still passes. Invert the specified boost, keeping the reported momentum positive.</p><span class=\"fl-display\">p_xc=\\gamma(p'_xc+\\beta E')=\\frac{40}{9}mc^2.</span><p>This is incompatible with rest in <span class=\"fl-inline\">S</span>. Using <span class=\"fl-inline\">-4mc/3</span> instead would cancel the two terms exactly.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The twin paradox",
  "page": 5,
  "groups": [
   {
    "body": "<p>Twin A remains in one inertial frame. Twin B travels outward, changes velocity, and returns. They begin and end together, so their elapsed clock readings are proper times along two different paths between the same reunion events:</p><span class=\"fl-display\">\\tau=\\int\\sqrt{1-\\frac{v(t)^2}{c^2}}\\,dt</span><p>In flat spacetime, the inertial straight worldline between fixed timelike events maximizes proper time. The path with turnaround accumulates less.</p><p>The scenario is not symmetric because A stays in one inertial frame while B changes inertial frames. Acceleration identifies that difference, but the elapsed-time gap can be calculated even if turnaround acceleration is arbitrarily brief. It is the complete path geometry, not mechanical damage proportional to acceleration, that determines proper time.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-06-15.webp\" alt=\"Earth twin · turnaround · Different worldlines between reunions accumulate different proper times\"></button><figcaption>Two worldlines leave one event and reunite; the inertial path accumulates more proper time.</figcaption></figure>",
    "heading": "One pair of reunion events, two worldlines"
   },
   {
    "body": "<p>Twin B travels to a star <i>8.00</i> light-years away in Earth's frame at <i>0.80c</i>, immediately reverses, and returns at the same speed.</p><p>Earth-frame time per leg is</p><span class=\"fl-display\">\\Delta t_{\\mathrm{leg}}=\\frac{8.00\\ \\mathrm{ly}}{0.80c}=10.0\\ \\mathrm{yr}</span><p>Earth twin A ages <i>20.0</i> years. With <i>γ=1.667</i>, traveler time per leg is</p><span class=\"fl-display\">\\Delta\\tau_{\\mathrm{leg}}\\approx\\frac{10.0}{1.667}\\approx6.00\\ \\mathrm{yr}</span><p>so B ages <i>12.0</i> years. The difference is <i>8.00</i> years.</p><p><b>Check.</b> The traveler sees the Earth-star distance contracted to <i>8.00/1.667=4.80</i> light-years, traversed in <i>6.00</i> years at <i>0.80c</i>, agreeing with the proper-time result.</p>",
    "heading": "Worked Example 2 - Instantaneous-turnaround model",
    "kind": "example"
   },
   {
    "body": "<p>During the outbound inertial leg, B uses one set of distant events as simultaneous with the current spacecraft event. After turning around, B uses a different inertial frame and a different simultaneity slice. In the idealized instantaneous-turnaround description, the Earth time assigned as \"now\" jumps forward.</p><p>For the preceding example, at the turnaround event Earth-frame coordinates are <i>x=8.00 ly</i>, <i>t=10.0 yr</i>. The outbound frame assigns Earth events simultaneous with turnaround using one tilted line; the inbound frame uses the opposite tilt. The difference between assigned Earth times is</p><span class=\"fl-display\">\\Delta t_{\\mathrm{jump}}=\\frac{2vL}{c^2}=2(0.80)(8.00)\\ \\mathrm{yr}=12.8\\ \\mathrm{yr}</span><p>Along the outbound and inbound coasting segments, B says Earth clocks run slow; the changed simultaneity assignment accounts for the net asymmetry.</p>",
    "heading": "The simultaneity jump"
   },
   {
    "body": "<p>The twins can avoid distant simultaneity language by exchanging regular light pulses. Outbound B receives Earth pulses at a redshifted rate. After turnaround, B receives them blueshifted. The periods of redshift and blueshift differ, and the total received pulse count agrees with the final clock readings.</p><p>For recession at speed <i>β</i>, the frequency factor is</p><span class=\"fl-display\">k_-=\\sqrt{\\frac{1-\\beta}{1+\\beta}}</span><p>For approach,</p><span class=\"fl-display\">k_+=\\sqrt{\\frac{1+\\beta}{1-\\beta}}=\\frac1{k_-}</span><p>This account is operational, but the abrupt change in received frequency after turnaround is delayed by signal travel. It describes observation history, whereas the proper-time integral describes path geometry. Both agree at reunion.</p>",
    "heading": "Doppler-signal account"
   },
   {
    "body": "<p>Let Earth transmit one pulse per Earth year throughout the <i>20</i>-year journey at <i>β=0.80</i>. Then</p><span class=\"fl-display\">k_-=\\sqrt{\\frac{0.20}{1.80}}=\\frac13,\\quad k_+=3</span><p>The traveler's total proper time is <i>12</i> years. To determine how long each received frequency lasts, use the light-cone intersections rather than merely dividing the trip into outbound and inbound travel legs. For an emission at Earth time <i>t<sub>e</sub></i>, outbound reception satisfies</p><span class=\"fl-display\">ct_r-vt_r=ct_e\\quad\\Rightarrow\\quad t_r=\\frac{t_e}{1-\\beta}</span><p>The last outbound-received Earth pulse at the turnaround <i>t<sub>r</sub>=10 yr</i> was emitted at <i>t<sub>e</sub>=2 yr</i>. Thus B receives the pulses representing the first <i>2</i> years of Earth time during the <i>6</i>-year outbound proper time, at the redshifted rate <i>1/3</i>.</p><p>After turnaround, the pulses representing Earth times from <i>2</i> through <i>20</i> years-an <i>18</i>-year emission interval-arrive during the <i>6</i>-year inbound proper time, at the blueshifted rate <i>3</i>. The total transmitted Earth-time interval represented is therefore</p><span class=\"fl-display\">N_{\\mathrm{represented}}=2+18=20\\ \\text{years}</span><p>With one pulse emitted per year, the traveler receives the full <i>20</i>-pulse sequence, apart from whichever endpoint-counting convention is chosen. This agrees with the Doppler factors and reunion ages. The exercise also exposes a useful distinction: turnaround changes the traveler's velocity immediately, but pulses already in flight preserve the causal order fixed at emission.</p>",
    "heading": "Worked Example 3 - Pulse counting",
    "kind": "example"
   },
   {
    "body": "<p>If turnaround lasts finite time, integrate the clock rate through it. Different acceleration profiles can yield the same endpoint worldline or different ones. Acceleration need not be large to produce a large age difference: a long journey at high speed with gentle turns can accumulate substantial proper-time difference.</p><p>General relativity is not required to compute the flat-spacetime worldline, but an accelerating traveler may use an effective gravitational description during turnaround. That description reproduces the changing distant-clock assignment if applied consistently.</p>",
    "heading": "Acceleration with finite duration"
   },
   {
    "body": "<p>If both twins accelerate symmetrically along mirror-image paths and reunite, must one be younger?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>No. In the symmetry frame the twins have opposite velocities of equal magnitude at every corresponding time. Each clock accumulates</p><span class=\"fl-display\">\\Delta\\tau=\\int_{t_1}^{t_2}\\sqrt{1-v(t)^2/c^2}\\,dt.</span><p>Reversing the sign of velocity leaves the integrand unchanged. Both twins can accelerate yet record equal elapsed times at reunion.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Transformation of velocities",
  "page": 8,
  "groups": [
   {
    "body": "<p>Let <span class=\"fl-inline\">S'</span> move at velocity <span class=\"fl-inline\">v</span> along the <span class=\"fl-inline\">x</span> axis of <span class=\"fl-inline\">S</span>. Use two neighboring events on the particle’s path to form each velocity. For a fixed boost the Lorentz factor <span class=\"fl-inline\">\\gamma=\\gamma_v</span> is constant, so the transformed differences are</p><span class=\"fl-display\">dx'=\\gamma(dx-v\\,dt)</span><span class=\"fl-display\">dt'=\\gamma\\left(dt-\\frac{v\\,dx}{c^2}\\right)</span><p>Put <span class=\"fl-inline\">dx=u_x\\,dt</span> in both equations and divide the first by the second. The common <span class=\"fl-inline\">\\gamma_v</span> cancels, leaving</p><span class=\"fl-display\">u'_x=\\frac{u_x-v}{1-u_xv/c^2}</span><p><b>Transverse motion.</b> The other two displacements are <span class=\"fl-inline\">dy'=dy</span> and <span class=\"fl-inline\">dz'=dz</span>. The time between the same events is <span class=\"fl-inline\">dt'=\\gamma_v(1-u_xv/c^2)\\,dt</span>. Dividing the transverse displacements by this new time leaves a factor of <span class=\"fl-inline\">\\gamma_v</span> in each denominator,</p><span class=\"fl-display\">u'_y=\\frac{u_y}{\\gamma_v(1-u_xv/c^2)}</span><span class=\"fl-display\">u'_z=\\frac{u_z}{\\gamma_v(1-u_xv/c^2)}</span><p>For the inverse, interchange the frame labels and replace <span class=\"fl-inline\">v</span> by <span class=\"fl-inline\">-v</span>. The Lorentz factor remains unchanged.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-09-16.webp\" alt=\"frame speed u object speed v&#x27; · combined speed remains below c · Relativistic velocity composition replaces simple addition\"></button><figcaption>Longitudinal and transverse velocity components transform through a common Lorentz time denominator.</figcaption></figure>",
    "heading": "Derivation by differentiating coordinates"
   },
   {
    "body": "<p>A ray traveling along <span class=\"fl-inline\">+x</span> has <span class=\"fl-inline\">u_x=c</span>. Its transformed speed is</p><span class=\"fl-display\">u'_x=\\frac{c-v}{1-v/c}=c</span><p>For a ray along <span class=\"fl-inline\">-x</span> the corresponding fraction is <span class=\"fl-inline\">(-c-v)/(1+v/c)=-c</span>. For a massive particle moving along the axis, put <span class=\"fl-inline\">u_x/c=\\tanh\\eta</span> and <span class=\"fl-inline\">v/c=\\tanh\\xi</span>. The subtraction identity for <span class=\"fl-inline\">\\tanh</span> gives</p><span class=\"fl-display\">\\frac{u'_x}{c}=\\tanh(\\eta-\\xi).</span><p>Any finite difference of these signed rapidities still gives a speed magnitude below <span class=\"fl-inline\">c</span>. Applying the inverse transformation adds the rapidities.</p>",
    "heading": "Why light stays at the same speed"
   },
   {
    "body": "<p>Measure both speeds in units of <span class=\"fl-inline\">c</span>. Put <span class=\"fl-inline\">a=u_x/c</span> and <span class=\"fl-inline\">b=v/c</span>. How far is the transformed speed from the limiting value? Square the transformation and form the difference from one.</p><span class=\"fl-display\">1-\\left(\\frac{u'_x}{c}\\right)^2=\\frac{(1-ab)^2-(a-b)^2}{(1-ab)^2}.</span><p>Expanding cancels the two terms linear in <span class=\"fl-inline\">ab</span>. What remains factors neatly.</p><span class=\"fl-display\">1-\\left(\\frac{u'_x}{c}\\right)^2=\\frac{(1-a^2)(1-b^2)}{(1-ab)^2}.</span><p>For two subluminal speeds the right side is positive, even when the velocities point in opposite directions. For a light ray along either direction of the axis, <span class=\"fl-inline\">a^2=1</span> makes it zero in every inertial frame.</p>",
    "heading": "Checking the speed limit directly"
   },
   {
    "body": "<p><b>Problem.</b> A spacecraft moves at <span class=\"fl-inline\">0.80c</span> relative to Earth and launches a probe forward at <span class=\"fl-inline\">0.70c</span> relative to the spacecraft. How fast does Earth see the probe move?</p><p><b>Solution.</b> The given probe velocity is primed, so use the inverse transformation. The plus sign in the numerator also appears in the time denominator,</p><span class=\"fl-display\">u=\\frac{0.80c+0.70c}{1+(0.80)(0.70)}=\\frac{1.50}{1.56}c\\approx0.9615c</span><p>Using <span class=\"fl-inline\">1.50c</span> alone would add velocities measured with different time coordinates. The corrected speed exceeds both starting speeds while remaining below <span class=\"fl-inline\">c</span>. Substituting <span class=\"fl-inline\">u/c=25/26</span> back into the forward transformation recovers the launch speed <span class=\"fl-inline\">0.70c</span>.</p>",
    "heading": "Worked Example 4 - Spacecraft launches a probe",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A ship moves at <span class=\"fl-inline\">v=0.60c</span> along <span class=\"fl-inline\">+x</span>. A probe leaves the ship along <span class=\"fl-inline\">+y'</span> at <span class=\"fl-inline\">0.80c</span>. Find its velocity and angle of travel in the Earth frame.</p><p><b>Solution.</b> The launch has <span class=\"fl-inline\">u'_x=0</span>. The inverse longitudinal formula therefore gives the ship’s velocity along <span class=\"fl-inline\">x</span>,</p><span class=\"fl-display\">u_x=\\frac{u'_x+v}{1+u'_xv/c^2}=0.60c</span><p>The ship-frame transverse displacement is unchanged by the boost, but along the probe trajectory <span class=\"fl-inline\">dt=\\gamma_v dt'</span> with <span class=\"fl-inline\">\\gamma_v=1.25</span>. Consequently</p><span class=\"fl-display\">u_y=\\frac{u'_y}{\\gamma_v(1+u'_xv/c^2)}=\\frac{0.80c}{1.25}=0.64c</span><p>The two perpendicular components combine to give</p><span class=\"fl-display\">u=\\sqrt{0.60^2+0.64^2}\\,c\\approx0.877c</span><p>Its direction measured from <span class=\"fl-inline\">+x</span> is <span class=\"fl-inline\">\\arctan(0.64/0.60)\\simeq46.8^\\circ</span>. The transverse launch in the ship becomes an oblique track on Earth.</p>",
    "heading": "Worked Example 5 - Transverse launch",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\theta</span> be the angle between the photon’s <b>propagation direction</b> and <span class=\"fl-inline\">+x</span> in <span class=\"fl-inline\">S</span>. Set <span class=\"fl-inline\">u_x=c\\cos\\theta</span>. The transformed light speed is still <span class=\"fl-inline\">c</span>, so dividing the longitudinal transformation by <span class=\"fl-inline\">c</span> gives</p><span class=\"fl-display\">\\cos\\theta'=\\frac{\\cos\\theta-\\beta}{1-\\beta\\cos\\theta}</span><p>The angle toward the source uses the opposite direction to photon propagation. For a transverse ray seen from a frame moving at <span class=\"fl-inline\">+0.60c</span>, the ray has <span class=\"fl-inline\">\\cos\\theta'=-0.60</span>. The apparent source lies toward positive <span class=\"fl-inline\">x'</span> with direction cosine <span class=\"fl-inline\">+0.60</span>. This distinction explains why a rapidly moving observer sees apparent source positions crowded toward the forward direction. Aberration changes directions, while the Doppler effect changes measured frequency.</p>",
    "heading": "Light aberration"
   },
   {
    "body": "<p>A probe moves purely transverse to the <span class=\"fl-inline\">x</span> axis in <span class=\"fl-inline\">S</span>. Can it also have zero <span class=\"fl-inline\">x'</span> velocity in <span class=\"fl-inline\">S'</span> moving at nonzero <span class=\"fl-inline\">v</span> along <span class=\"fl-inline\">x</span>?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>No. Substituting <span class=\"fl-inline\">u_x=0</span> gives <span class=\"fl-inline\">u'_x=-v</span>. Although <span class=\"fl-inline\">dy'=dy</span>, the elapsed time becomes <span class=\"fl-inline\">dt'=\\gamma_vdt</span>, giving <span class=\"fl-inline\">u'_y=u_y/\\gamma_v</span>.</p>"
   },
   {
    "heading": "Self-check · Turning the launch around",
    "kind": "check",
    "body": "<p>The spacecraft moving at <span class=\"fl-inline\">0.80c</span> launches its probe <b>backward</b> at speed <span class=\"fl-inline\">0.70c</span> in the ship frame. Does the probe travel toward or away from a stationary observer on Earth left behind the ship?</p>",
    "answer": "<p>Use <span class=\"fl-inline\">u'_x=-0.70c</span> in the inverse transformation,</p><span class=\"fl-display\">\\frac{u_x}{c}=\\frac{0.80-0.70}{1-(0.80)(0.70)}=\\frac5{22}\\simeq0.227.</span><p>The probe still recedes from Earth. Its smaller positive velocity lets the ship pull farther ahead.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Relativistic mass",
  "page": 11,
  "groups": [
   {
    "body": "<p>Newtonian momentum <b><i>p</i></b><i>=m</i><b><i>v</i></b> is conserved in all Galilean frames if mass is constant. Under Lorentz velocity transformation, that expression does not remain a valid conserved quantity at high speeds. Collision symmetry points to</p><span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v</span><p>Historically one could write <b><i>p</i></b><i>=m<sub>rel</sub></i><b><i>v</i></b>, where</p><span class=\"fl-display\">m_{\\mathrm{rel}}=\\gamma m</span><p>The numerical factor is frame-dependent and equals total energy divided by <i>c<sup>2</sup></i>. Modern language assigns the <i>γ</i> to momentum and energy, leaving <i>m</i> invariant.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-11-18.webp\" alt=\"As speed increases, the red relativistic momentum curve rises above the straight line for mass times speed.\"></button><figcaption>The red curve gives the momentum <span class=\"fl-inline\">p=\\gamma mv</span> that conserves total momentum in both collision frames. Its flat tip marks the plotting limit as <span class=\"fl-inline\">v</span> approaches <span class=\"fl-inline\">c</span>.</figcaption></figure>",
    "heading": "The conservation problem"
   },
   {
    "body": "<p>Consider two identical particles in their center-of-momentum frame. They approach with equal and opposite velocities and scatter elastically in a symmetric way. Choose a configuration in which a small transverse momentum component reverses while the total transverse momentum remains zero. Now view the same collision from a frame boosted along <i>x</i>.</p><p>The transverse velocity transformation contains</p><span class=\"fl-display\">u'_y=\\frac{u_y}{\\gamma_v(1-u_xv/c^2)}</span><p>The particles' transverse velocities change by factors that depend on their longitudinal velocities. If momentum were simply <i>m</i><b><i>u</i></b> with a speed-independent coefficient, the boosted before-and-after transverse momentum balance would generally fail. Requiring the same collision to conserve momentum in every inertial frame fixes the coefficient to be proportional to <i>γ<sub>u</sub></i>:</p><span class=\"fl-display\">p_y=\\gamma_u mu_y</span><p>Rotational symmetry in a particle's own frame then gives</p><span class=\"fl-display\">\\mathbf p=\\gamma_u m\\mathbf u</span><p>The argument is not that conservation is assumed in one frame and hoped for in another. Lorentz covariance demands a momentum definition whose components transform consistently, and collision symmetry supplies an operational test.</p>",
    "heading": "Transverse-collision argument"
   },
   {
    "body": "<p>Suppose a particle with dominant <i>x</i>-velocity <i>u</i> receives a small transverse impulse, changing <i>u<sub>y</sub></i> by <i>δ u<sub>y</sub></i> without appreciably changing speed. Its transverse momentum change is</p><span class=\"fl-display\">\\delta p_y=\\gamma_u m\\,\\delta u_y</span><p>View the event from a frame moving at <i>v=u</i>, so the particle is momentarily longitudinally at rest. The transverse velocity transforms approximately as</p><span class=\"fl-display\">\\delta u'_y=\\frac{\\delta u_y}{\\gamma_u(1-u^2/c^2)}=\\gamma_u\\delta u_y</span><p>In that momentary frame, low-speed transverse response is <i>mδ u<sub>y</sub>'</i>. Transforming the impulse consistently reproduces the factor <i>γ<sub>u</sub></i> in the original transverse momentum. The detailed force transformation matters, but the collision construction avoids assigning a preferred frame.</p>",
    "heading": "A more explicit small-deflection comparison"
   },
   {
    "body": "<p>Now let two identical particles of invariant mass <i>m</i> approach with equal and opposite velocities <i>± u</i> in their center-of-momentum frame and stick. Initial total momentum is zero. Each has energy <i>γ<sub>u</sub> mc<sup>2</sup></i>, so the stationary composite has invariant mass</p><span class=\"fl-display\">M=2\\gamma_u m</span><p>This exceeds <i>2m</i> because the initial kinetic energy becomes internal energy:</p><span class=\"fl-display\">(M-2m)c^2=2(\\gamma_u-1)mc^2</span><p>Historical language says the moving particles carried increased relativistic mass. Modern language says their total center-of-momentum energy becomes the invariant mass of the composite. If energy later escapes as heat or radiation, the final composite mass decreases accordingly.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-13-20.webp\" alt=\"rest mass m · invariant mass · rest energy E0 · mc^2 · conversion factor c^2 · Mass differences account for binding and reaction energy\"></button><figcaption>Two equal opposite momenta stick; kinetic energy becomes internal energy and increases composite invariant mass.</figcaption></figure>",
    "heading": "Inelastic collision and composite mass"
   },
   {
    "body": "<p>Two particles each have invariant mass <i>1.00 kg</i> and speeds <i>0.60c</i> in opposite directions. With <i>γ=1.25</i>, they stick at rest. The composite mass is</p><span class=\"fl-display\">M=2(1.25)(1.00)=2.50\\ \\mathrm{kg}</span><p>The original rest-mass sum was <i>2.00 kg</i>. The additional <i>0.50 kg</i> is the mass equivalent of the initial kinetic energy:</p><span class=\"fl-display\">K_{\\mathrm{total}}=2(0.25)(1.00\\ \\mathrm{kg})c^2=(0.50\\ \\mathrm{kg})c^2</span><p>This ideal example uses enormous macroscopic energy, but its bookkeeping is exact.</p>",
    "heading": "Worked Example 6 - Perfectly inelastic relativistic collision",
    "kind": "example"
   },
   {
    "body": "<p>If one insists on Newton-like <i>F=ma</i>, different effective factors appear:</p><span class=\"fl-display\">F_\\parallel=\\gamma^3 ma_\\parallel,\\quad F_\\perp=\\gamma ma_\\perp</span><p>This direction dependence is incompatible with one scalar velocity-dependent \"mass\" simplifying every force equation. Four-force and four-momentum provide the cleaner covariant structure.</p>",
    "heading": "Longitudinal and transverse inertia"
   },
   {
    "body": "<p>If two particles stick and no energy escapes, can final invariant mass exceed the sum of constituent invariant masses?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>Yes. In the center-of-momentum frame the stuck object is at rest. Its rest energy equals the entire incoming energy, including the kinetic energy in that frame.</p><span class=\"fl-display\">Mc^2=(m_1+m_2)c^2+K_1+K_2.</span><p>The extra energy remains inside the composite as internal energy. If the incoming particles had relative motion, <span class=\"fl-inline\">M</span> exceeds <span class=\"fl-inline\">m_1+m_2</span> under the stated assumptions.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Relativistic energy",
  "page": 14,
  "groups": [
   {
    "body": "<p>Keep the work-energy definition</p><span class=\"fl-display\">dK=\\mathbf F\\cdot d\\mathbf x</span><p>In one dimension,</p><span class=\"fl-display\">dK=v\\,dp</span><p>Using <i>p=γ mv</i>,</p><span class=\"fl-display\">dp=m\\gamma^3\\,dv</span><p>so</p><span class=\"fl-display\">dK=m\\gamma^3 v\\,dv</span><p>Since</p><span class=\"fl-display\">d\\gamma=\\gamma^3\\frac{v\\,dv}{c^2}</span><p>integration from rest gives</p><span class=\"fl-display\">K=(\\gamma-1)mc^2</span><p>Adding rest energy defines</p><span class=\"fl-display\">E=\\gamma mc^2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-16-16.webp\" alt=\"Total energy rises with momentum from a horizontal tangent at the dashed rest-energy line.\"></button><figcaption>The energy curve starts at <span class=\"fl-inline\">E=mc^2</span> when <span class=\"fl-inline\">p=0</span>. Its height above the dashed line is the kinetic energy <span class=\"fl-inline\">K=(\\gamma-1)mc^2</span>.</figcaption></figure>",
    "heading": "Derivation from work"
   },
   {
    "body": "<p>For <i>β&lt;&lt;1</i>,</p><span class=\"fl-display\">\\gamma=1+\\frac12\\beta^2+\\frac38\\beta^4+\\cdots</span><p>so</p><span class=\"fl-display\">K=\\frac12mv^2+\\frac38m\\frac{v^4}{c^2}+\\cdots</span><p>Classical kinetic energy is the leading term. The next term estimates when corrections matter.</p>",
    "heading": "Low-speed expansion"
   },
   {
    "body": "<p>From <i>E=γ mc<sup>2</sup></i> and <i>p=γ mv</i>,</p><span class=\"fl-display\">E^2-p^2c^2=\\gamma^2 m^2c^4(1-\\beta^2)=m^2c^4</span><p>Therefore</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-16T-17-14.webp\" alt=\"pc · mc^2 · E · Energy and momentum form one invariant relation\"></button><figcaption>Energy and momentum are components of four-momentum constrained to an invariant mass shell.</figcaption></figure><p>For a massless particle,</p><span class=\"fl-display\">E=pc</span><p>For a massive particle,</p><span class=\"fl-display\">\\mathbf v=\\frac{\\mathbf p c^2}E</span>",
    "heading": "Energy-momentum relation"
   },
   {
    "body": "<p><b>Problem.</b> A particle of rest mass <span class=\"fl-inline\">m</span> travels at <span class=\"fl-inline\">0.90c</span>. Compare its relativistic kinetic energy with the value predicted by Newtonian mechanics.</p><p><b>Solution.</b> Compute the Lorentz factor first. It gives the ratio of total energy to rest energy.</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-0.90^2}}\\approx2.294</span><p>Subtract the rest energy from the total, <span class=\"fl-inline\">K=\\gamma mc^2-mc^2</span>. This subtraction ensures that a particle at rest has zero kinetic energy.</p><span class=\"fl-display\">K\\approx(2.294-1)mc^2=1.294\\,mc^2</span><p>In the classical expression the same speed gives</p><span class=\"fl-display\">K_{\\mathrm{cl}}=\\frac12m(0.90c)^2=0.405\\,mc^2</span><p>The ratio <span class=\"fl-inline\">0.405/1.294\\approx0.313</span> means the classical calculation gives only about <span class=\"fl-inline\">31\\%</span> of the required kinetic energy. As <span class=\"fl-inline\">v</span> approaches <span class=\"fl-inline\">c</span> the Lorentz factor keeps growing even as the possible increase in speed shrinks.</p>",
    "heading": "Worked Example 7 - Kinetic energy at 0.90c",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proton has momentum <span class=\"fl-inline\">p=2.00\\,\\mathrm{GeV}/c</span> and rest energy <span class=\"fl-inline\">m_pc^2=0.938\\,\\mathrm{GeV}</span>. Find its total energy, kinetic energy and speed in units of <span class=\"fl-inline\">c</span>.</p><p><b>Solution.</b> The energy–momentum relation is <span class=\"fl-inline\">E^2=(pc)^2+(m_pc^2)^2</span>. Multiplying the quoted momentum by <span class=\"fl-inline\">c</span> gives <span class=\"fl-inline\">2.00\\,\\mathrm{GeV}</span>. Both terms under the square root now have the same units.</p><span class=\"fl-display\">E=\\sqrt{(2.00)^2+(0.938)^2}\\ \\mathrm{GeV}\\approx2.209\\ \\mathrm{GeV}</span><p>Only the energy above the rest value is kinetic.</p><span class=\"fl-display\">K=E-m_pc^2\\approx1.271\\ \\mathrm{GeV}</span><p>Finally, divide <span class=\"fl-inline\">pc=\\gamma m_pvc</span> by <span class=\"fl-inline\">E=\\gamma m_pc^2</span>. The common factor cancels and leaves <span class=\"fl-inline\">v/c</span>.</p><span class=\"fl-display\">\\beta=\\frac{pc}E\\approx\\frac{2.00}{2.209}\\approx0.905</span><p>The result is below one, as required for a massive particle. Using the kinetic energy in this ratio would give an impossible superluminal speed.</p>",
    "heading": "Worked Example 8 - Energy from momentum",
    "kind": "example"
   },
   {
    "body": "<p>For a system with total energy <i>E<sub>tot</sub></i> and total momentum <b><i>P</i></b>,</p><span class=\"fl-display\">M_{\\mathrm{sys}}^2c^4=E_{\\mathrm{tot}}^2-P^2c^2</span><p>The center-of-momentum frame has <b><i>P</i></b><i>=0</i>, so</p><span class=\"fl-display\">E_{\\mathrm{CM}}=M_{\\mathrm{sys}}c^2</span><p>This is the energy available for creating rest mass and internal excitation after satisfying conservation laws.</p>",
    "heading": "Center-of-momentum energy"
   },
   {
    "body": "<p>Suppose a projectile of energy <i>E</i> hits an identical target of mass <i>m</i> at rest. The invariant squared center-of-momentum energy is</p><span class=\"fl-display\">s=(p_1+p_2)^2 c^2=2m^2c^4+2mc^2E</span><p>Even if <i>E</i> is huge, center-of-momentum energy grows only as <i>√(E)</i> because much laboratory energy remains in center-of-momentum motion.</p><p>For equal and opposite colliding beams, total momentum can vanish in the laboratory, so nearly all beam energy is center-of-momentum energy. This is why colliders are effective for producing heavy particles.</p>",
    "heading": "Fixed target versus colliding beams"
   },
   {
    "body": "<p>Two proton beams each have total proton energy <i>7.00 TeV</i> and collide head-on. Neglecting crossing angle,</p><span class=\"fl-display\">E_{\\mathrm{CM}}=14.0\\ \\mathrm{TeV}</span><p>If a <i>7.00 TeV</i> proton instead hits a stationary proton,</p><span class=\"fl-display\">E_{\\mathrm{CM}}\\approx\\sqrt{2m_p c^2E}</span><p>at high energy. With <i>m<sub>p</sub>c<sup>2</sup>=0.938 GeV</i> and <i>E=7000 GeV</i>,</p><span class=\"fl-display\">E_{\\mathrm{CM}}\\approx\\sqrt{2(0.938)(7000)}\\ \\mathrm{GeV}\\approx115\\ \\mathrm{GeV}</span><p>The collider provides over one hundred times more center-of-momentum energy from the same projectile energy scale.</p>",
    "heading": "Worked Example 9 - Collider advantage",
    "kind": "example"
   },
   {
    "body": "<p>At threshold in the center-of-momentum frame, final products have no relative kinetic energy; they move together only as required by total momentum. Let the sum of final invariant masses be <i>M<sub>f</sub></i>. Threshold requires</p><span class=\"fl-display\">s_{\\mathrm{threshold}}=M_f^2c^4</span><p>For projectile <i>a</i> hitting target <i>b</i> at rest,</p><span class=\"fl-display\">s=m_a^2c^4+m_b^2c^4+2m_bc^2E_a</span><p>Solving this invariant equation gives the minimum projectile total energy.</p>",
    "heading": "Threshold reactions"
   },
   {
    "body": "<p>Consider</p><span class=\"fl-display\">p+p\\to p+p+\\pi^0</span><p>with one proton initially at rest. Use <i>m<sub>p</sub>c<sup>2</sup>=938.3 MeV</i> and <i>m<sub>π</sub> c<sup>2</sup>=135.0 MeV</i>. At threshold,</p><span class=\"fl-display\">s_f=(2m_p+m_\\pi)^2c^4</span><p>Initial</p><span class=\"fl-display\">s_i=2m_p^2c^4+2m_pc^2E_{\\mathrm{beam}}</span><p>Thus</p><span class=\"fl-display\">E_{\\mathrm{beam}}=\\frac{(2m_p+m_\\pi)^2-2m_p^2}{2m_p}c^2\\approx1218.0\\ \\mathrm{MeV}</span><p>The kinetic threshold is</p><span class=\"fl-display\">K_{\\mathrm{beam}}=E_{\\mathrm{beam}}-m_pc^2\\approx279.7\\ \\mathrm{MeV}</span><p>This exceeds the pion rest energy <i>135.0 MeV</i> because momentum conservation requires final center-of-momentum motion in the laboratory.</p>",
    "heading": "Worked Example 10 - Creating an extra pion",
    "kind": "example"
   },
   {
    "body": "<p>Four-momentum transforms under a boost along <i>x</i>:</p><span class=\"fl-display\">E'=\\gamma_v(E-vp_x)</span><span class=\"fl-display\">p'_x=\\gamma_v\\left(p_x-\\frac{vE}{c^2}\\right)</span><span class=\"fl-display\">p'_y=p_y,\\quad p'_z=p_z</span><p>Energy is not invariant, but energy-momentum conservation is covariant. If sums match before and after a reaction in one frame, transforming every term preserves equality.</p>",
    "heading": "Energy transformation"
   },
   {
    "body": "<p>A system has total energy <i>E=10.0 GeV</i> and total momentum <i>P<sub>x</sub>=6.00 GeV/c</i>. Set <i>P<sub>x</sub>'=0</i>:</p><span class=\"fl-display\">0=P_x-\\frac{vE}{c^2}\\quad\\Rightarrow\\quad\\frac vc=\\frac{P_x c}E=0.600</span><p>Its invariant mass energy is</p><span class=\"fl-display\">Mc^2=\\sqrt{E^2-P^2c^2}=\\sqrt{100-36}=8.00\\ \\mathrm{GeV}</span><p>Transforming energy with <i>γ=1.25</i>:</p><span class=\"fl-display\">E'=1.25(10.0-0.600\\times6.00)=8.00\\ \\mathrm{GeV}</span><p>as required in the center-of-momentum frame.</p>",
    "heading": "Worked Example 11 - Finding the center-of-momentum frame",
    "kind": "example"
   },
   {
    "body": "<p>The power relation remains</p><span class=\"fl-display\">\\frac{dE}{dt}=\\mathbf F\\cdot \\mathbf v</span><p>A magnetic force perpendicular to velocity changes momentum direction but does no work, so energy and speed remain constant in the ideal case. An electric field parallel to velocity changes energy. Radiation emitted by accelerated charges carries four-momentum, so the particle-plus-field system must be used for exact conservation.</p>",
    "heading": "Power and radiation"
   },
   {
    "body": "<p>If a magnetic field bends a relativistic particle without changing speed, does its momentum change?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>Yes. The magnetic force is perpendicular to the velocity, so its power <span class=\"fl-inline\">q(\\mathbf v\\times\\mathbf B)\\cdot\\mathbf v</span> vanishes. The speed and <span class=\"fl-inline\">\\gamma</span> stay fixed, but the direction of <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span> changes. If the velocity turns through an angle <span class=\"fl-inline\">\\alpha</span>,</p><span class=\"fl-display\">|\\Delta\\mathbf p|^2=2p^2(1-\\cos\\alpha).</span><p>For a right-angle turn the impulse has magnitude <span class=\"fl-inline\">\\sqrt2\\,p</span>, even though the energy is constant. After a complete circle the net impulse is zero.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 22,
  "groups": [
   {
    "heading": "Deeper synthesis",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For collinear motion define rapidity <i>φ</i> by <i>β=tanhφ</i>. A boost subtracts rapidities:</p><span class=\"fl-display\">\\phi'=\\phi-\\phi_v</span><p>Then</p><span class=\"fl-display\">\\tanh(\\phi-\\phi_v)=\\frac{\\tanh\\phi-\\tanh\\phi_v}{1-\\tanh\\phi\\tanh\\phi_v}</span><p>which is the longitudinal velocity transformation. Rapidity ranges from <i>-∞</i> to <i>+∞</i>, while velocity remains between <i>-c</i> and <i>+c</i>.</p><p>Proper velocity, sometimes called celerity, is</p><span class=\"fl-display\">\\mathbf w=\\gamma\\mathbf v=\\frac{d\\mathbf x}{d\\tau}</span><p>It can exceed <i>c</i> numerically because it is distance in one frame divided by traveler proper time; it is not a signal speed measured in one frame. Momentum is simply <b><i>p</i></b><i>=m</i><b><i>w</i></b>.</p>",
    "heading": "Rapidity and velocity transformation"
   },
   {
    "body": "<p>At <i>v=0.80c</i>, <i>γ=1.667</i>, so</p><span class=\"fl-display\">w=\\gamma v\\approx1.333c</span><p>This does not violate the speed limit because coordinate speed remains <i>0.80c</i>. A traveler covers <i>1.333</i> light-years of Earth-frame distance per traveler year during uniform motion.</p>",
    "heading": "Worked Example 12 - Proper velocity",
    "kind": "example"
   },
   {
    "body": "<p>For particles <i>i</i>,</p><span class=\"fl-display\">P^\\mu=\\sum_i p_i^\\mu</span><p>The system mass is</p><span class=\"fl-display\">M^2c^4=\\left(\\sum_i E_i\\right)^2-c^2\\left|\\sum_i\\mathbf p_i\\right|^2</span><p>It includes kinetic energy in the center-of-momentum frame, binding energy, excitation, and thermal energy. It is not generally <i>Σ<sub>i</sub> m<sub>i</sub></i>.</p><p>If the system emits a photon and the photon escapes the chosen boundary, the remaining system energy and momentum change, so its invariant mass changes. If the boundary includes the photon, total four-momentum and total invariant mass remain those of the original isolated system.</p>",
    "heading": "Invariant mass of many-particle systems"
   },
   {
    "body": "<p>A sealed box contains gas with an additional <i>1.00×10<sup>9</sup> J</i> of random thermal energy. In the box center-of-momentum frame, random molecular momenta sum to zero on average, but energies add. The mass increase is</p><span class=\"fl-display\">\\Delta M=\\frac{10^9}{c^2}\\approx1.11\\times10^{-8}\\ \\mathrm{kg}</span><p>Cooling the box by radiating that energy lowers the remaining box mass; box plus escaped radiation retains the original total four-momentum.</p>",
    "heading": "Worked Example 13 - Heated gas in a box",
    "kind": "example"
   },
   {
    "body": "<p>Experimental particle physics often measures charged-particle momentum from curvature and energy from calorimeters. Candidate decay products are combined:</p><span class=\"fl-display\">M_{\\mathrm{candidate}}^2c^4=\\left(\\sum_i E_i\\right)^2-c^2\\left|\\sum_i\\mathbf p_i\\right|^2</span><p>A peak in reconstructed invariant mass can reveal a short-lived parent even though the parent decayed before direct detection. This modern practice is a direct application of the chapter's energy-momentum geometry.</p>",
    "heading": "Collision reconstruction"
   },
   {
    "body": "<p>Two massless decay products have energies <i>3.00 GeV</i> and <i>4.00 GeV</i>, with angle <i>60.0°</i> between momenta. For massless particles,</p><span class=\"fl-display\">M^2c^4=2E_1E_2(1-\\cos\\theta)</span><p>Thus</p><span class=\"fl-display\">Mc^2=\\sqrt{2(3.00)(4.00)(1-0.500)}=\\sqrt{12.0}\\approx3.46\\ \\mathrm{GeV}</span><p>The parent invariant mass is <i>3.46 GeV/c<sup>2</sup></i>, independent of laboratory boost.</p>",
    "heading": "Worked Example 14 - Reconstructing a parent",
    "kind": "example"
   },
   {
    "body": "<p>The collision example clarifies the chapter's opening. Different laboratories can measure different daughter energies and angles, yet reconstruct the same parent invariant mass. Objectivity resides in the covariant structure, not in one privileged list of components.</p><p>Likewise, the twins need not agree on distant simultaneity during the trip, but they agree on reunion events and each clock's reading. Relativity turns frame dependence into cross-checkable prediction.</p>",
    "heading": "Philosophical discipline revisited"
   },
   {
    "heading": "Extended development and transfer",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Physics needs definitions that connect symbols to possible procedures. A coordinate time can be assigned by a lattice of synchronized clocks. A radar distance can be assigned from emission and reception times. Energy can be inferred from work, calorimetry, curvature in a magnetic field together with momentum relations, or complete reaction kinematics.</p><p>No single procedure is sacred. Different procedures are physically equivalent when theory predicts the same result after all corrections. For example, a particle momentum may be measured by magnetic bending or reconstructed from decay products. Agreement tests both detector models and relativistic dynamics.</p><p>Coordinate convention also differs from physical arbitrariness. One may choose metres or feet, Cartesian or polar axes, or either standard metric signature. Those choices change components, not outcomes. One may choose a distant-clock synchronization convention, but closed-loop light timing, proper time at reunion, and collision invariants remain constrained. The theory's content lies partly in the transformation group and invariant relations.</p><p>This distinction helps evaluate philosophical statements:</p><ul><li>\"Measurements depend on the observer\" is incomplete because it omits the transformation law.</li><li>\"Only what is directly seen is real\" confuses received signals with reconstructed events.</li><li>\"All descriptions are equally valid\" is false when one description violates invariants or conservation.</li><li>\"An invariant is the only real quantity\" is also too strong; frame-dependent energy is measurable and predicts detector response.</li></ul><p>Relativity is neither naive absolutism nor unrestricted relativism. It is structured perspectival description.</p>",
    "heading": "Operational definitions without philosophical overreach"
   },
   {
    "body": "<p>An observer sends a pulse at wristwatch time <i>2.00 s</i>, and the reflected pulse returns at <i>8.00 s</i>. In that observer's inertial radar coordinates, the reflection event has</p><span class=\"fl-display\">t_{\\mathrm{radar}}=\\frac{2.00+8.00}2=5.00\\ \\mathrm s</span><span class=\"fl-display\">r_{\\mathrm{radar}}=\\frac{c(8.00-2.00)}2=3.00c\\ \\mathrm s\\approx9.00\\times10^8\\ \\mathrm m</span><p>The reception time <i>8.00 s</i> is not the assigned remote-event time. Subtracting propagation delay is part of coordinate reconstruction.</p>",
    "heading": "Worked Example 15 - Radar assignment",
    "kind": "example"
   },
   {
    "body": "<p>Return to the <i>8.00</i>-light-year trip at <i>0.80c</i>. Use units where <i>c=1 ly/yr</i>. The outbound worldline is</p><span class=\"fl-display\">x=0.80t,\\quad 0\\le t\\le10</span><p>The inbound worldline is</p><span class=\"fl-display\">x=8.00-0.80(t-10)=16.0-0.80t,\\quad 10\\le t\\le20</span><p>For either coasting segment,</p><span class=\"fl-display\">d\\tau=dt\\sqrt{1-0.80^2}=0.60\\,dt</span><p>Thus each 10-year Earth segment contributes 6 traveler years.</p><p>The Minkowski interval between departure <i>(0,0)</i> and reunion <i>(20,0)</i> is</p><span class=\"fl-display\">\\Delta s^2=(20\\ \\mathrm{ly})^2</span><p>Earth follows the inertial path connecting those endpoints and records <i>τ<sub>A</sub>=20 yr</i>. The traveler's broken path contains two timelike pieces, each with interval <i>6 ly</i>, yielding <i>τ<sub>B</sub>=12 yr</i>. Proper times along different paths need not add to the direct interval as Euclidean distances would.</p>",
    "heading": "Twin geometry in coordinates"
   },
   {
    "body": "<p>For the outbound frame moving at <i>+v</i>, events simultaneous with turnaround satisfy</p><span class=\"fl-display\">t'=\\gamma(t-vx/c^2)=\\text{constant}</span><p>At the turnaround event <i>(t<sub>T</sub>,L)</i>, find the Earth event <i>(t<sub>E</sub>,0)</i> with the same <i>t'</i>:</p><span class=\"fl-display\">\\gamma t_E=\\gamma\\left(t_T-\\frac{vL}{c^2}\\right)</span><span class=\"fl-display\">t_{E,\\mathrm{out}}=t_T-\\frac{vL}{c^2}</span><p>With <i>t<sub>T</sub>=10 yr</i>, <i>v=0.80c</i>, <i>L=8.00 ly</i>:</p><span class=\"fl-display\">t_{E,\\mathrm{out}}=10-6.4=3.6\\ \\mathrm{yr}</span><p>For the inbound frame with velocity <i>-v</i>,</p><span class=\"fl-display\">t_{E,\\mathrm{in}}=t_T+\\frac{vL}{c^2}=16.4\\ \\mathrm{yr}</span><p>The change is <i>12.8</i> years. During outbound coasting, the traveler says Earth has aged only <i>3.6</i> years by the turnaround simultaneity slice. Immediately after the idealized frame switch, the assigned Earth time is <i>16.4</i> years. Earth itself does not jump or run discontinuously; the traveler changes the distant simultaneity convention.</p>",
    "heading": "Simultaneity assignment at turnaround"
   },
   {
    "body": "<p>A traveler moves at <i>0.60c</i> for <i>20.0</i> Earth years outbound and the same inbound. With <i>γ=1.25</i>, Earth ages <i>40.0</i> years while the traveler ages</p><span class=\"fl-display\">\\tau=2\\frac{20.0}{1.25}=32.0\\ \\mathrm{yr}</span><p>The distance reached is <i>12.0</i> light-years. The simultaneity jump at turnaround is</p><span class=\"fl-display\">\\Delta t_{\\mathrm{jump}}=\\frac{2vL}{c^2}=2(0.60)(12.0)=14.4\\ \\mathrm{yr}</span><p>The age difference is <i>8.0</i> years, not equal to the simultaneity jump; the jump is combined with slow-rate assignments along both inertial legs.</p>",
    "heading": "Worked Example 16 - A slower, longer twin trip",
    "kind": "example"
   },
   {
    "body": "<p>An accelerometer carried by the traveler measures proper acceleration <i>α</i>. For constant proper acceleration along one dimension from rest,</p><span class=\"fl-display\">v(t)=\\frac{\\alpha t}{\\sqrt{1+(\\alpha t/c)^2}}</span><span class=\"fl-display\">\\gamma(t)=\\sqrt{1+\\left(\\frac{\\alpha t}c\\right)^2}</span><span class=\"fl-display\">\\tau=\\frac c\\alpha\\operatorname{arsinh}\\left(\\frac{\\alpha t}c\\right)</span><p>Coordinate speed approaches <i>c</i> while proper acceleration remains finite. A realistic twin trajectory can use such segments, coasting, and symmetric deceleration. Integrating <i>dτ</i> still gives the age.</p><p>Acceleration is locally measurable, unlike uniform speed. Yet age difference cannot be inferred from peak acceleration alone. A short intense turnaround and a long gentle turnaround can be arranged to connect nearly the same endpoints and yield similar proper times.</p>",
    "heading": "Finite acceleration and proper acceleration"
   },
   {
    "body": "<p>Two travelers leave Earth in opposite directions with identical speed histories and return symmetrically. Which traveler is younger?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p>Neither traveler is younger. In the Earth frame the speed histories are equal even while the velocities have opposite signs. Both clocks accumulate</p><span class=\"fl-display\">\\Delta\\tau=\\int_{\\rm departure}^{\\rm return}\\sqrt{1-v(t)^2/c^2}\\,dt.</span><p>Reversing the sign of the velocity leaves the integrand unchanged, including during the symmetric turnarounds.</p>"
   },
   {
    "body": "<p>The component formulas can also be derived from four-velocity. A particle has</p><span class=\"fl-display\">U^\\mu=\\gamma_u(c,u_x,u_y,u_z)</span><p>Under an <i>x</i>-boost,</p><span class=\"fl-display\">{U'}^0=\\gamma_v\\gamma_u(c-\\beta_vu_x)</span><span class=\"fl-display\">{U'}^1=\\gamma_v\\gamma_u(u_x-v)</span><span class=\"fl-display\">{U'}^2=\\gamma_u u_y</span><p>Because <i>u<sub>i</sub>'=cU'<sup>i</sup>/U'<sup>0</sup></i>, division produces the velocity formulas. This derivation shows why transverse components share the longitudinal denominator: all are divided by the transformed temporal component.</p><p>It also gives the particle Lorentz-factor transformation:</p><span class=\"fl-display\">\\gamma_{u'}=\\gamma_v\\gamma_u\\left(1-\\frac{u_xv}{c^2}\\right)</span><p>This identity is valuable for checking energy transformations because <i>E'=γ<sub>u'</sub>mc<sup>2</sup></i>.</p>",
    "heading": "General velocity transformation from four-velocity"
   },
   {
    "body": "<p><b>Problem.</b> In <span class=\"fl-inline\">S</span> a particle moves with <span class=\"fl-inline\">u_x=0.60c</span>, <span class=\"fl-inline\">u_y=0.30c</span> and <span class=\"fl-inline\">u_z=0</span>. Find its speed and direction in <span class=\"fl-inline\">S'</span> moving along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">v=0.40c</span>.</p><p><b>Solution.</b> The common time factor includes <span class=\"fl-inline\">D=1-u_xv/c^2=0.76</span>. The boosted longitudinal component is</p><span class=\"fl-display\">u'_x=\\frac{0.60-0.40}{1-(0.60)(0.40)}c=\\frac{0.20}{0.76}c\\approx0.263c</span><p>For the transverse component, divide the unchanged transverse distance by the new time. Since <span class=\"fl-inline\">\\gamma_v=1/\\sqrt{0.84}\\simeq1.091</span>,</p><span class=\"fl-display\">u'_y\\approx\\frac{0.30c}{(1.091)(0.76)}\\approx0.362c</span><p>Add the squared components before taking the square root,</p><span class=\"fl-display\">u'\\approx\\sqrt{0.263^2+0.362^2}\\,c\\approx0.447c</span><p>The original speed was <span class=\"fl-inline\">\\sqrt{0.60^2+0.30^2}\\,c\\simeq0.671c</span>. The direction turns from <span class=\"fl-inline\">\\arctan(0.30/0.60)=26.6^\\circ</span> to about <span class=\"fl-inline\">54.0^\\circ</span> from the positive boost axis. A decrease in total speed can accompany an increase in the transverse component.</p><p><b>Check.</b> The particle’s proper time is common to both frames. Since <span class=\"fl-inline\">dt'=\\gamma_vD\\,dt</span>, the new Lorentz factor is <span class=\"fl-inline\">\\gamma_{u'}=\\gamma_vD\\gamma_u</span>. Substituting the original speed gives</p><span class=\"fl-display\">\\gamma_u=1/\\sqrt{1-0.45}\\approx1.348</span><span class=\"fl-display\">\\gamma_{u'}=\\frac{0.76}{\\sqrt{0.84}\\sqrt{0.55}}\\approx1.118</span><p>Inverting the last relation gives <span class=\"fl-inline\">u'/c=\\sqrt{1-1/\\gamma_{u'}^2}\\simeq0.447</span>.</p>",
    "heading": "Worked Example 17 - Oblique particle transformation",
    "kind": "example"
   },
   {
    "body": "<p>Use four-velocity norm:</p><span class=\"fl-display\">U^\\mu U_\\mu=c^2</span><p>Lorentz transformations preserve the norm and future time direction. Therefore</p><span class=\"fl-display\">\\gamma_{u'}^2(c^2-u'^2)=c^2</span><p>Finite positive <i>γ<sub>u'</sub></i> implies <i>u'<sup>2</sup>&lt;c<sup>2</sup></i>. The proof works for arbitrary directions and avoids lengthy component algebra.</p>",
    "heading": "Proof that a subluminal velocity stays subluminal"
   },
   {
    "body": "<p>For light, let direction cosine <i>n<sub>x</sub>=cosθ</i>. The transformation gives</p><span class=\"fl-display\">\\cos\\theta'=\\frac{\\cos\\theta-\\beta}{1-\\beta\\cos\\theta}</span><p>The inverse with <i>v→-v</i> describes how radiation directions transform into a moving observer's frame. At relativistic speeds, much of an initially broad angular distribution concentrates into a forward cone, often called relativistic beaming or the headlight effect. Intensity also changes through Doppler and solid-angle factors; direction change alone is not the full radiative transformation.</p>",
    "heading": "Aberration and headlight effect"
   },
   {
    "body": "<p><b>Problem.</b> A light ray moves along <span class=\"fl-inline\">+y</span> in <span class=\"fl-inline\">S</span>. What propagation angle does <span class=\"fl-inline\">S'</span> measure if it moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.60c</span>?</p><p><b>Solution.</b> The incident ray has <span class=\"fl-inline\">\\cos\\theta=0</span>. Insert this in the longitudinal velocity rule and divide by the invariant light speed,</p><span class=\"fl-display\">\\cos\\theta'=\\frac{0-0.60}{1-0}=-0.60</span><p>The negative longitudinal component puts the propagation direction in the second quadrant,</p><span class=\"fl-display\">\\theta'=\\cos^{-1}(-0.60)\\approx126.9^\\circ</span><p>This is the angle measured from <span class=\"fl-inline\">+x'</span>. The transverse component is <span class=\"fl-inline\">c/\\gamma_v=0.80c</span>, so the two components have magnitude <span class=\"fl-inline\">\\sqrt{0.60^2+0.80^2}\\,c=c</span>. Looking back along the ray, the source instead appears at <span class=\"fl-inline\">53.1^\\circ</span> to the forward axis.</p>",
    "heading": "Worked Example 18 - Aberration of a transverse ray",
    "kind": "example"
   },
   {
    "body": "<p>Assume an isotropic momentum law</p><span class=\"fl-display\">\\mathbf p=f(u)\\mathbf u</span><p>where <i>f(u)→ m</i> at low speed. Consider a symmetric elastic collision and view it from two frames related by a longitudinal boost. Before and after collision, the transverse components reverse in a controlled way. Because the same interaction cannot violate momentum conservation merely by changing inertial frame, the transverse impulse calculated in one frame must map into a conserved transverse balance in the other.</p><p>Velocity transformation contributes a factor</p><span class=\"fl-display\">\\frac1{\\gamma_v(1-u_xv/c^2)}</span><p>The particle speed and hence <i>f</i> also change. The functional equation required for all boost speeds has solution</p><span class=\"fl-display\">f(u)=\\frac m{\\sqrt{1-u^2/c^2}}=\\gamma_u m</span><p>Thus</p><span class=\"fl-display\">\\mathbf p=\\gamma_u m\\mathbf u</span><p>The collision argument is historically important because it derives the velocity-dependent coefficient from relativity plus conservation, rather than importing four-vectors first.</p>",
    "heading": "Collision covariance in more detail"
   },
   {
    "body": "<p>Imagine two identical particles moving with equal and opposite small <i>y</i>-components while sharing a large <i>x</i>-motion. A symmetric apparatus reverses their <i>y</i>-components. In a frame comoving with the common <i>x</i>-motion, the collision is purely transverse and ordinary low-speed transverse momentum balance uses invariant mass <i>m</i>.</p><p>In the original frame, transverse velocities are smaller by the Lorentz time factor, but the transverse momentum change must transform so the apparatus recoil balances. The multiplier <i>γ</i> restores frame-independent conservation. Calling <i>γ m</i> \"transverse relativistic mass\" is possible, but the quantity changes with the chosen common boost.</p><p>The same momentum law also conserves longitudinal momentum. Four-vector notation later makes this automatic:</p><span class=\"fl-display\">p^\\mu=mU^\\mu</span>",
    "heading": "Transverse collision thought experiment"
   },
   {
    "body": "<p>In the center-of-momentum frame, two equal particles stick at rest with</p><span class=\"fl-display\">M=2\\gamma_u m</span><p>Now boost the whole event at speed <i>V</i>. Before collision, total four-momentum transforms to</p><span class=\"fl-display\">P^\\mu_{\\mathrm{before}}=\\left(\\frac{\\gamma_VMc^2}c,\\gamma_VM\\mathbf V\\right)</span><p>After collision, the composite of invariant mass <i>M</i> moves at <b><i>V</i></b>, with exactly the same four-momentum. Energy and momentum conservation therefore hold in every frame.</p><p>Historical relativistic-mass language says the moving composite has</p><span class=\"fl-display\">m_{\\mathrm{rel,composite}}=\\gamma_V M</span><p>Modern language says its invariant mass is <i>M</i>, its energy is <i>γ<sub>V</sub>Mc<sup>2</sup></i>, and its momentum is <i>γ<sub>V</sub>M</i><b><i>V</i></b>. The latter avoids changing the meaning of mass between sentences.</p>",
    "heading": "Inelastic collision viewed from another frame"
   },
   {
    "body": "<p>Use the two <i>1.00 kg</i> particles at <i>±0.60c</i>, giving <i>M=2.50 kg</i>. View the entire collision from a frame where the center of momentum moves at <i>0.80c</i>, <i>γ<sub>V</sub>=1.667</i>.</p><p>The composite after collision has the mass-equivalent energy</p><span class=\"fl-display\">E_f/c^2=\\frac53(2.50\\ \\mathrm{kg})\\approx4.167\\ \\mathrm{kg}</span><p>and momentum</p><span class=\"fl-display\">p_f=\\frac53(2.50\\ \\mathrm{kg})(0.80c)\\approx3.333\\ \\mathrm{kg}\\,c</span><p>Transforming the two initial particle four-momenta and adding gives the same totals. The system invariant remains</p><span class=\"fl-display\">\\sqrt{E_f^2-p_f^2c^2}/c^2=2.50\\ \\mathrm{kg}</span>",
    "heading": "Worked Example 19 - Inelastic collision in a boosted frame",
    "kind": "example"
   },
   {
    "body": "<p>A boost along <span class=\"fl-inline\">x</span> mixes the first two entries of the four-momentum <span class=\"fl-inline\">p^\\mu=(E/c,p_x,p_y,p_z)</span>. With <span class=\"fl-inline\">\\beta_v=v/c</span>, its time component transforms as</p><span class=\"fl-display\">\\frac{E'}c=\\gamma_v\\left(\\frac Ec-\\beta_vp_x\\right)</span><p>Multiplying by <span class=\"fl-inline\">c</span> puts both terms in energy units,</p><span class=\"fl-display\">E'=\\gamma_v(E-vp_x)</span><p>The spatial entry along the boost transforms in the same way with <span class=\"fl-inline\">p_x</span> and <span class=\"fl-inline\">E/c</span> interchanged,</p><span class=\"fl-display\">p'_x=\\gamma_v\\left(p_x-\\frac{vE}{c^2}\\right)</span><p>The transverse entries <span class=\"fl-inline\">p_y,p_z</span> stay fixed. A transverse velocity can still change because <span class=\"fl-inline\">u_y=p_yc^2/E</span> contains the transformed energy. In particular,</p><span class=\"fl-display\">\\frac{u'_y}{u_y}=\\frac E{E'}=\\frac1{\\gamma_v(1-vu_x/c^2)}</span><p>when <span class=\"fl-inline\">u_y\\ne0</span>. This agrees with the velocity transformation obtained using clocks.</p><p>As a sign check, put the particle at rest in <span class=\"fl-inline\">S</span>. Then <span class=\"fl-inline\">p_x=0</span> and <span class=\"fl-inline\">E=mc^2</span>, giving</p><span class=\"fl-display\">E'=\\gamma_v mc^2,\\quad p'_x=-\\gamma_v mv</span><p>The ratio <span class=\"fl-inline\">p'_x c^2/E'</span> recovers the expected velocity <span class=\"fl-inline\">-v</span>.</p>",
    "heading": "How momentum and energy transform"
   },
   {
    "body": "<p><b>Problem.</b> In <span class=\"fl-inline\">S</span> a particle has <span class=\"fl-inline\">E=5.00\\,\\mathrm{GeV}</span>, <span class=\"fl-inline\">p_x=3.00\\,\\mathrm{GeV}/c</span> and <b>zero transverse momentum</b>. Is a frame moving along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.60c</span> its rest frame?</p><p><b>Solution.</b> Here <span class=\"fl-inline\">\\beta_v=0.60</span> and <span class=\"fl-inline\">\\gamma_v=1.25</span>. Transform the pair <span class=\"fl-inline\">(E,p_xc)</span> so both entries use energy units. Subtract <span class=\"fl-inline\">\\beta_vp_xc</span> from <span class=\"fl-inline\">E</span> and multiply by <span class=\"fl-inline\">\\gamma_v</span>,</p><span class=\"fl-display\">E'=1.25(5.00-0.60\\times3.00)=4.00\\ \\mathrm{GeV}</span><p>For the longitudinal momentum the roles of the two entries exchange,</p><span class=\"fl-display\">p'_x=1.25(3.00-0.60\\times5.00)\\ \\mathrm{GeV}/c=0</span><p>The transverse components started at zero and remain zero. All three momentum components vanish, so <span class=\"fl-inline\">S'</span> is the rest frame. The invariant computed in <span class=\"fl-inline\">S</span> confirms the result,</p><span class=\"fl-display\">E^2-p^2c^2=(25-9)\\ \\mathrm{GeV}^2=16\\ \\mathrm{GeV}^2</span><p>Taking the positive root gives <span class=\"fl-inline\">mc^2=4.00\\,\\mathrm{GeV}=E'</span>. Vanishing <span class=\"fl-inline\">p'_x</span> alone would have been insufficient if the particle had transverse motion.</p>",
    "heading": "Worked Example 20 - Transforming a massive particle",
    "kind": "example"
   },
   {
    "body": "<p>Suppose an isolated collision satisfies</p><span class=\"fl-display\">\\sum_i E_i^{\\mathrm{before}}=\\sum_f E_f^{\\mathrm{after}}</span><p>and the three momentum-component equalities in <i>S</i>. Transform every four-momentum by the same Lorentz matrix. Linearity guarantees that transformed sums also match. Energy is conserved in <i>S'</i>, although its common before-and-after value may differ from the value in <i>S</i>.</p><p>This resolves a frequent wording error. \"Conserved\" means unchanged through a physical process for a closed system in one frame. \"Invariant\" means unchanged when the same state is described in another frame. Total energy is conserved but not invariant; system mass is invariant but may change if one changes which subsystem is selected.</p>",
    "heading": "Energy conservation versus energy invariance"
   },
   {
    "body": "<p>Let projectile <span class=\"fl-inline\">a</span> have total energy <span class=\"fl-inline\">E_a</span> and invariant mass <span class=\"fl-inline\">m_a</span>. Let the target <span class=\"fl-inline\">b</span> of mass <span class=\"fl-inline\">m_b</span> be at rest in the laboratory. Their four-momenta are</p><span class=\"fl-display\">P_a^\\mu=\\left(\\frac{E_a}c,\\mathbf p_a\\right),\\quad P_b^\\mu=(m_bc,\\mathbf 0)</span><p>To find the energy available in the center-of-momentum frame, square the <b>sum</b>. Each individual square supplies a rest-mass term. Since the target has no spatial momentum, the cross term contains only its time component,</p><span class=\"fl-display\">s=(P_a+P_b)^2c^2=m_a^2c^4+m_b^2c^4+2m_bc^2E_a</span><p>For an endothermic reaction into free massive particles, the minimum final invariant mass occurs when all products are at rest relative to each other. Denote the sum of their masses by <span class=\"fl-inline\">M_f</span>. At threshold,</p><span class=\"fl-display\">s=M_f^2c^4</span><p>Equate the two values of <span class=\"fl-inline\">s</span> and isolate <span class=\"fl-inline\">2m_bc^2E_a</span>. Dividing by <span class=\"fl-inline\">2m_bc^2</span> gives the required <b>total</b> projectile energy,</p><span class=\"fl-display\">E_{a,\\mathrm{th}}=\\frac{M_f^2-m_a^2-m_b^2}{2m_b}c^2</span><p>Subtract <span class=\"fl-inline\">m_ac^2</span> for the threshold kinetic energy. In this form it is clear why the answer can exceed the increase of rest energy,</p><span class=\"fl-display\">K_{a,\\rm th}=\\frac{M_f^2-(m_a+m_b)^2}{2m_b}c^2.</span><p>The products still carry the incoming total momentum in the laboratory. If the right side is negative, kinematics alone requires no positive minimum kinetic energy.</p>",
    "heading": "Reaction threshold for a stationary target"
   },
   {
    "body": "<p><b>Problem.</b> A photon creates an electron and a positron beside a stationary nucleus of mass <span class=\"fl-inline\">M</span>. The nucleus remains in its original internal state,</p><span class=\"fl-display\">\\gamma+Z\\to e^-+e^++Z</span><p>How much energy must the photon supply, including recoil?</p><p><b>Solution.</b> The incoming photon has zero invariant mass. The final rest masses sum to <span class=\"fl-inline\">M+2m_e</span>. Insert these into the stationary-target formula,</p><span class=\"fl-display\">\\begin{aligned}E_{\\gamma,\\rm th}&amp;=\\frac{(M+2m_e)^2-M^2}{2M}c^2\\\\&amp;=2m_ec^2\\left(1+\\frac{m_e}{M}\\right).\\end{aligned}</span><p>For a heavy nucleus the leading contribution is</p><span class=\"fl-display\">2m_ec^2=1.022\\ \\mathrm{MeV}</span><p>The exact threshold is slightly higher by <span class=\"fl-inline\">2m_e^2c^2/M</span>. The small extra energy accounts for the motion of the products together in the laboratory at threshold. The nucleus takes most of the momentum when <span class=\"fl-inline\">M\\gg m_e</span>.</p><p>A lone photon in empty space has a null four-momentum. The pair has positive invariant mass in every frame. An additional participant is essential for conserving four-momentum.</p>",
    "heading": "Worked Example 21 - Pair production near a nucleus",
    "kind": "example"
   },
   {
    "body": "<p>Center-of-momentum energy determines which final masses are kinematically accessible. It does not determine how often a process occurs. Event rate also depends on luminosity, cross section, detector acceptance, and efficiency. A higher-energy collider may open a channel, while high luminosity supplies enough collisions to observe a rare process.</p><p>This separation mirrors the chapter's philosophical discipline: kinematics states what is possible under conservation; dynamics and quantum theory determine probabilities.</p>",
    "heading": "Collider luminosity versus energy"
   },
   {
    "body": "<p>In a known uniform magnetic field, a charged track of radius <span class=\"fl-inline\">r</span> in the plane perpendicular to <span class=\"fl-inline\">\\mathbf B</span> turns at angular speed <span class=\"fl-inline\">v_\\perp/r</span>. Its transverse momentum changes direction at that rate. Equating <span class=\"fl-inline\">p_\\perp v_\\perp/r</span> to the magnetic force magnitude <span class=\"fl-inline\">|q|v_\\perp B</span> gives, in SI units,</p><span class=\"fl-display\">p_\\perp=|q|Br</span><p>A helical track also has a parallel momentum. Recover the full magnitude from the track pitch before using it with the energy. Calorimeters measure deposited energy, and timing or Cherenkov measurements can constrain speed. Combining independently reconstructed <span class=\"fl-inline\">p</span> and total <span class=\"fl-inline\">E</span> tests</p><span class=\"fl-display\">E^2-p^2c^2=m^2c^4</span><p>A mass estimate depends on field calibration, alignment, energy leakage and inactive material. Timing offsets and accidental combinations can also shape a reconstructed mass distribution. A candidate peak needs comparison with resolution and background models.</p>",
    "heading": "What a detector measures"
   },
   {
    "body": "<p><b>Problem.</b> A detector reconstructs momentum magnitude <span class=\"fl-inline\">1.20\\,\\mathrm{GeV}/c</span> and total energy <span class=\"fl-inline\">1.50\\,\\mathrm{GeV}</span> for one particle. Find its mass and speed.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">pc=1.20\\,\\mathrm{GeV}</span> to compare quantities with the same units. Since <span class=\"fl-inline\">E&gt;pc</span>, the invariant is positive. The positive square root gives the rest energy,</p><span class=\"fl-display\">mc^2=\\sqrt{E^2-p^2c^2}=\\sqrt{1.50^2-1.20^2}\\ \\mathrm{GeV}=0.900\\ \\mathrm{GeV}</span><p>The inferred mass is <span class=\"fl-inline\">0.900\\,\\mathrm{GeV}/c^2</span>. Dividing <span class=\"fl-inline\">p=\\gamma mv</span> by <span class=\"fl-inline\">E=\\gamma mc^2</span> eliminates both <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">\\gamma</span>,</p><span class=\"fl-display\">\\beta=\\frac{pc}E=0.800</span><p>Thus <span class=\"fl-inline\">v=0.800c</span>. The independent ratio <span class=\"fl-inline\">E/(mc^2)=1.50/0.900=5/3</span> agrees with <span class=\"fl-inline\">1/\\sqrt{1-0.800^2}</span>.</p>",
    "heading": "Worked Example 22 - Mass from detector measurements",
    "kind": "example"
   },
   {
    "body": "<p>Can two frames disagree about a particle's total energy but agree whether a proposed decay conserves energy?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p>Yes, if the proposed decay conserves four-momentum. For a boost along <span class=\"fl-inline\">x</span>, let <span class=\"fl-inline\">\\Delta</span> denote the final total minus the initial total. Then</p><span class=\"fl-display\">\\Delta E'=\\gamma(\\Delta E-u\\,\\Delta p_x).</span><p>Individual particle energies can change while <span class=\"fl-inline\">\\Delta E=\\Delta p_x=0</span> ensures <span class=\"fl-inline\">\\Delta E'=0</span>. An energy balance alone in one frame would leave the momentum term unchecked.</p>"
   },
   {
    "body": "<p>A parent of invariant mass <span class=\"fl-inline\">M</span> decays at rest into two daughters of masses <span class=\"fl-inline\">m_1,m_2</span>. Their momenta are equal and opposite, with common magnitude <span class=\"fl-inline\">p^*</span>. Write <span class=\"fl-inline\">E_1+E_2=Mc^2</span> using the energy of each daughter,</p><span class=\"fl-display\">Mc^2=\\sqrt{(p^*)^2c^2+m_1^2c^4}+\\sqrt{(p^*)^2c^2+m_2^2c^4}</span><p><b>Eliminate the momentum first.</b> The squared energies contain the same momentum term. Subtract them and factor the left side,</p><span class=\"fl-display\">(E_1-E_2)(E_1+E_2)=(m_1^2-m_2^2)c^4.</span><p>Divide by <span class=\"fl-inline\">Mc^2</span> for the difference, then add the known sum and halve it,</p><span class=\"fl-display\">E_1=\\frac{M^2+m_1^2-m_2^2}{2M}c^2.</span><p>Swap the labels for <span class=\"fl-inline\">E_2</span>. Substituting <span class=\"fl-inline\">E_1</span> into <span class=\"fl-inline\">(p^*c)^2=E_1^2-m_1^2c^4</span> and factoring the difference of squares gives</p><span class=\"fl-display\">p^*c=\\frac{c^2}{2M}\\sqrt{M^2-(m_1+m_2)^2}\\,\\allowbreak\\sqrt{M^2-(m_1-m_2)^2}</span><p>Physical decay requires <span class=\"fl-inline\">M\\ge m_1+m_2</span>. At equality the momentum vanishes. If both daughters are massless, each carries energy <span class=\"fl-inline\">p^*c=Mc^2/2</span>.</p>",
    "heading": "Two-body decay kinematics"
   },
   {
    "body": "<p><b>Problem.</b> A parent at rest with rest energy <span class=\"fl-inline\">5.00\\,\\mathrm{GeV}</span> decays into daughters with rest energies <span class=\"fl-inline\">3.00\\,\\mathrm{GeV}</span> and <span class=\"fl-inline\">1.00\\,\\mathrm{GeV}</span>. Find their momenta, energies and kinetic energy shares.</p><p><b>Solution.</b> Use the sum <span class=\"fl-inline\">3+1=4</span> and difference <span class=\"fl-inline\">3-1=2</span> in the factored momentum expression. With rest energies in GeV, the common magnitude satisfies</p><span class=\"fl-display\">p^*c=\\frac{\\sqrt{[25-(3+1)^2][25-(3-1)^2]}}{2(5)}\\ \\mathrm{GeV}</span><p>The two bracketed factors reduce to <span class=\"fl-inline\">9</span> and <span class=\"fl-inline\">21</span>, giving</p><span class=\"fl-display\">p^*c=\\frac{\\sqrt{(9)(21)}}{10}\\ \\mathrm{GeV}\\approx1.375\\ \\mathrm{GeV}</span><p>The directions are opposite. Substituting this same magnitude in each daughter’s energy formula gives</p><span class=\"fl-display\">E_1\\approx\\sqrt{1.375^2+3.00^2}\\approx3.300\\ \\mathrm{GeV}</span><span class=\"fl-display\">E_2\\approx\\sqrt{1.375^2+1.00^2}\\approx1.700\\ \\mathrm{GeV}</span><p>An independent check uses <span class=\"fl-inline\">E_1-E_2=(3^2-1^2)/5=1.60\\,\\mathrm{GeV}</span> and <span class=\"fl-inline\">E_1+E_2=5.00\\,\\mathrm{GeV}</span>. Subtracting the rest energies leaves <span class=\"fl-inline\">0.300\\,\\mathrm{GeV}</span> and <span class=\"fl-inline\">0.700\\,\\mathrm{GeV}</span> of kinetic energy. The lighter daughter gets more of the <span class=\"fl-inline\">1.00\\,\\mathrm{GeV}</span> available at equal momentum.</p>",
    "heading": "Worked Example 23 - Two-body decay at rest",
    "kind": "example"
   },
   {
    "body": "<p>In an isolated elastic collision the particles retain their invariant masses. Subtracting the same sum of rest energies from the conserved total energy before and after proves conservation of total kinetic energy in any given inertial frame. Individual energies and scattering angles can still change between frames.</p><p>An inelastic process can put energy into excitation, new rest mass or radiation. The complete four-momentum is conserved in either case. For one particle the invariant momentum transfer is</p><span class=\"fl-display\">t=(p_{\\mathrm{final}}-p_{\\mathrm{initial}})^2c^2</span><p>With the time-positive metric, an elastic deflection in the center-of-momentum frame leaves that particle’s energy fixed. Thus <span class=\"fl-inline\">t=-c^2|\\Delta\\mathbf p|^2</span> in that frame, and <span class=\"fl-inline\">t</span> has the same value in every other inertial frame. The invariant <span class=\"fl-inline\">s</span> measures the total center-of-momentum energy squared, while <span class=\"fl-inline\">t</span> measures the change along a particular particle’s path through the collision.</p>",
    "heading": "Elastic scattering and invariants"
   },
   {
    "body": "<p><b>Problem.</b> A photon of energy <span class=\"fl-inline\">E</span> reverses direction when it scatters from a stationary target of mass <span class=\"fl-inline\">M</span> that retains its internal state. How much energy can the photon retain?</p><p><b>Solution.</b> Write the outgoing energy as <span class=\"fl-inline\">E'</span>. The target receives <span class=\"fl-inline\">p_{\\rm recoil}=(E+E')/c</span>, because the outgoing photon momentum is negative. The energy transferred is <span class=\"fl-inline\">K=E-E'</span>. Insert these in the target’s energy–momentum relation,</p><span class=\"fl-display\">(Mc^2+E-E')^2=M^2c^4+(E+E')^2.</span><p>After cancellation, <span class=\"fl-inline\">2Mc^2(E-E')=4EE'</span>. Solving for the photon energy gives</p><span class=\"fl-display\">E'=\\frac{E}{1+2E/(Mc^2)}.</span><p>For <span class=\"fl-inline\">E/(Mc^2)=0.0100</span> the photon keeps about <span class=\"fl-inline\">98.0\\%</span> of its energy while reversing its momentum. In the limit <span class=\"fl-inline\">E\\ll Mc^2</span>, the target momentum is close to <span class=\"fl-inline\">2E/c</span>, and the energy loss approaches <span class=\"fl-inline\">2E^2/(Mc^2)</span>. This agrees with the slow-recoil expression</p><span class=\"fl-display\">K_{\\mathrm{recoil}}\\approx\\frac{p_{\\mathrm{recoil}}^2}{2M}</span><p>A heavy nucleus can take appreciable momentum at a small cost in kinetic energy. That is also why the recoil participant matters in pair production.</p>",
    "heading": "Worked Example 24 - Elastic recoil check",
    "kind": "example"
   },
   {
    "body": "<p>The twin scenario is not limited to imaginary humans. Unstable particles act as clocks through proper decay probability. Atomic clocks transported along different trajectories accumulate different proper times. Satellite clocks combine motion and gravitational potential effects. Storage-ring particles undergo continuous acceleration yet exhibit time dilation based on their speed and proper time, showing that acceleration does not simply \"reset\" or destroy the clock effect.</p><p>When interpreting a clock experiment:</p><ul><li>1 identify the worldline of each clock;</li><li>2 integrate special-relativistic proper time along motion;</li><li>3 include gravitational potential and curvature if required;</li><li>4 model environmental shifts such as temperature, magnetic field, and acceleration sensitivity;</li><li>5 compare clocks locally or transfer time with calibrated signal delay.</li></ul><p>The age difference is a path observable after reunion or reliable time transfer. A visual comparison from afar includes Doppler and propagation effects that must be separated.</p>",
    "heading": "Clock experiments and the twin geometry"
   },
   {
    "body": "<p>Ignore gravity and Earth rotation details. A clock moves at <i>300 m s<sup>−1</sup></i> for <i>10.0</i> hours relative to an inertial laboratory. For <i>β&lt;&lt;1</i>,</p><span class=\"fl-display\">\\Delta t-\\Delta\\tau\\approx\\frac12\\frac{v^2}{c^2}\\Delta t</span><p>With <i>Δ t=3.60×10<sup>4</sup> s</i>,</p><span class=\"fl-display\">\\Delta t-\\Delta\\tau\\approx\\frac12\\frac{(300)^2}{(3.00\\times10^8)^2}(3.60\\times10^4)=1.80\\times10^{-8}\\ \\mathrm s</span><p>The moving clock loses about <i>18 ns</i> from special-relativistic motion in this simplified model. A real flight also needs gravitational altitude and rotating-Earth corrections.</p>",
    "heading": "Worked Example 25 - Circumnavigating clock estimate",
    "kind": "example"
   },
   {
    "body": "<p>The invariant-mass convention is not merely fashionable. It allows particle tables to list one mass for a particle, independent of accelerator frame. It makes the mass shell</p><span class=\"fl-display\">p^\\mu p_\\mu=m^2c^2</span><p>geometric. It avoids statements such as \"a photon has mass because it has energy,\" which blur zero invariant mass with nonzero <i>E/c<sup>2</sup></i>.</p><p>Historical relativistic mass can still be useful when reading older texts:</p><span class=\"fl-display\">m_{\\mathrm{rel}}=\\frac E{c^2}=\\gamma m</span><p>Then <b><i>p</i></b><i>=m<sub>rel</sub></i><b><i>v</i></b>. But one must remember:</p><ul><li><i>m<sub>rel</sub></i> depends on frame;</li><li>a composite's <i>E/c<sup>2</sup></i> depends on system momentum as well as invariant mass;</li><li>force is not generally <i>m<sub>rel</sub></i><b><i>a</i></b>;</li><li>light has <i>m<sub>rel</sub>=E/c<sup>2</sup></i> in this language but zero invariant mass.</li></ul><p>Translating rather than dismissing the historical terminology preserves the source argument while preventing convention mixing.</p>",
    "heading": "Mass language across subfields"
   },
   {
    "body": "<p>Relativistic conservation applies to particles plus fields. When charged particles interact electromagnetically, fields carry energy and momentum. Radiation reaction, emitted photons, and stored field energy can make particle-only momentum appear nonconserved if the system boundary is incomplete.</p><p>A compressed spring, charged capacitor, heated cavity, and stressed solid all have energy contributions to system mass. Pressure and stress also enter the relativistic energy-momentum tensor in a full field description. The simple particle four-vector is the entry point to this broader framework.</p>",
    "heading": "Energy in fields and complete systems"
   },
   {
    "body": "<p>A charged isolated capacitor stores <i>U=500 J</i>. Relative to the same discharged complete device, its invariant mass is larger by</p><span class=\"fl-display\">\\Delta M=\\frac U{c^2}\\approx\\frac{500}{8.99\\times10^{16}}\\approx5.56\\times10^{-15}\\ \\mathrm{kg}</span><p>The electric field energy is part of the device system. Discharging into an internal resistor converts field energy to heat without changing complete-system mass until energy leaves as radiation or conduction.</p>",
    "heading": "Worked Example 26 - Capacitor mass increase",
    "kind": "example"
   },
   {
    "body": "<p>Relativistic formulas can be exact within a model and still omit relevant physics. A point-particle collision may ignore radiation. A twin calculation may ignore gravity. A threshold calculation may ignore binding energy and target thermal motion. A detector reconstruction may assume massless particles or perfect calibration.</p><p>A good solution states:</p><ul><li>which system is isolated;</li><li>which masses are invariant inputs;</li><li>whether quantities are total or kinetic;</li><li>which frame defines the given values;</li><li>whether a low-speed or high-energy approximation is used; and</li><li>which omitted effect would dominate the next correction.</li></ul>",
    "heading": "Approximation hierarchy"
   },
   {
    "body": "<p>A reaction conserves total energy in the laboratory. Must the numerical total energy be the same in the center-of-momentum frame?</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p>No. For an isolated system of invariant mass <span class=\"fl-inline\">M</span> and laboratory momentum <span class=\"fl-inline\">\\mathbf P</span>, the two totals satisfy</p><span class=\"fl-display\">E_{\\rm lab}^2=M^2c^4+|\\mathbf P|^2c^2,\\qquad E_{\\rm cm}=Mc^2.</span><p>A moving center of momentum makes the laboratory value larger. Conservation compares the totals before and after the reaction in the <b>same</b> frame.</p>"
   },
   {
    "body": "<p>Relativistic dynamics is tested every time accelerator magnets steer a beam whose speed is already extremely close to <i>c</i> while momentum continues to rise. Beam energy, radio-frequency work, magnetic rigidity, collision products, and reconstructed invariant masses form redundant checks. If momentum were <i>m</i><b><i>v</i></b>, high-energy curvature would be radically different. If energy were only <span class=\"fl-inline\">\\tfrac12mv^2</span>, reaction thresholds and calorimeter totals would fail.</p><p>Cosmic rays supply natural high-energy beams. Their atmospheric showers require relativistic energy-momentum conservation, particle lifetimes, and center-of-momentum transformations. Precision clocks and unstable-particle decay test proper time. No one experiment establishes the entire framework; agreement across dynamics, timing, spectroscopy, and reactions gives the theory its strength.</p><p>Null tests also matter. Experiments search for energy-dependent light speed, preferred directions, anomalous dispersion, or species-dependent transformations. Results are stated as bounds within explicit models. The continued success of Lorentz symmetry does not eliminate the scientific value of testing it at higher energy or precision.</p>",
    "heading": "Modern evidence portfolio"
   },
   {
    "body": "<p>An antiproton of total energy <i>10.0 GeV</i> hits a proton at rest. Treat both rest energies as <i>0.938 GeV</i>. The invariant is</p><span class=\"fl-display\">s=2m_p^2c^4+2m_pc^2E_{\\bar p}</span><p>Numerically,</p><span class=\"fl-display\">s=2(0.938)^2+2(0.938)(10.0)\\approx20.52\\ \\mathrm{GeV}^2</span><p>Therefore</p><span class=\"fl-display\">E_{\\mathrm{CM}}=\\sqrt s\\approx4.53\\ \\mathrm{GeV}</span><p>Although laboratory total energy including the target is <i>10.938 GeV</i>, only <i>4.53 GeV</i> is center-of-momentum energy. The remainder is associated with motion of the center of momentum.</p><p>If instead two <i>10.0 GeV</i> beams collide head-on, the laboratory is the center-of-momentum frame and <i>E<sub>CM</sub>=20.0 GeV</i>. This comparison isolates the collider advantage without invoking a specific reaction.</p>",
    "heading": "Worked Example 27 - Fixed-target center-of-momentum energy",
    "kind": "example"
   },
   {
    "body": "<p>Relativistic answers should obey several inequalities:</p><ul><li>for a massive particle, <i>E&gt;pc</i> and <i>E≥ mc<sup>2</sup></i>;</li><li><i>K≥0</i>;</li><li><i>|</i><b><i>v</i></b><i>|=pc<sup>2</sup>/E&lt;c</i>;</li><li>system invariant mass satisfies <i>Mc<sup>2</sup>≤ E<sub>tot</sub></i>, with equality only in the center-of-momentum frame;</li><li>a fixed-target threshold exceeds the naive new-rest-mass energy when recoil is required;</li><li>a traveler's proper time on a moving inertial segment is no greater than that frame's coordinate time.</li></ul><p>These checks catch sign errors before detailed recalculation. For example, obtaining <i>E&lt;pc</i> for a massive particle makes <i>m<sup>2</sup>&lt;0</i> in the stated theory. Obtaining a fixed-target pion threshold equal to the pion rest energy ignores momentum conservation. Obtaining twin proper time greater than Earth time for the specified straight Earth path indicates an inverted <i>γ</i>.</p>",
    "heading": "Numerical reasonableness checks"
   },
   {
    "body": "<p>The chapter's apparently separate formulas are one geometric structure. Proper time comes from the spacetime displacement norm. Velocity comes from four-velocity ratios. Momentum is invariant mass times four-velocity. Energy is the temporal component of four-momentum. The mass shell is its norm. Collision conservation is vector addition in Minkowski spacetime.</p><p>Chapter 17 makes that geometry explicit. The practical benefit is already visible: an invariant calculation can replace a complicated sequence of velocity transformations, and a spacetime diagram can expose a twin or signal error before algebra begins.</p>",
    "heading": "From components to geometry"
   },
   {
    "body": "<p>A numerical answer should identify whether an energy is total, kinetic, rest, or center-of-momentum energy. A quoted mass should identify whether it is invariant mass or the historical <i>E/c<sup>2</sup></i>. A velocity should name both the object and the frame. A collision should state the system boundary and whether radiation escapes.</p><p>Graphs also need interpretation. A plot of kinetic energy against speed rises gently at low speed and steeply near <i>c</i>; it does not cross a vertical barrier at finite energy. A momentum vector diagram must add components, not magnitudes. A spacetime worldline slope depends on axis convention, so a diagram should label <i>ct</i> and <i>x</i>.</p><p>When reading older sources, translate notation before comparing formulas. If \"mass\" means <i>γ m</i>, then <i>E=mc<sup>2</sup></i> in that notation describes total energy, while modern <i>E=mc<sup>2</sup></i> with invariant <i>m</i> describes rest energy only. Both can be algebraically consistent, but mixing them within one calculation double-counts <i>γ</i>.</p><p>Clear language is therefore part of conservation bookkeeping. It prevents a frame-dependent component from being mistaken for an invariant and keeps historical insight compatible with modern practice.</p><p>Every worked result should end with an invariant, a limiting case, or a conservation check; doing so turns notation discipline into an independent verification method.</p><p>That final check is especially valuable when several frames and energy definitions appear together.</p><p>In collaborative work, write the frame label on every intermediate energy and momentum until all terms are combined. Transform the completed four-vector, not isolated numbers copied from another frame. This simple habit prevents most hidden inconsistencies in threshold, decay, and twin calculations.</p>",
    "heading": "Communication habits for relativistic dynamics"
   },
   {
    "heading": "Problem-solving framework",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For twins, specify departure, turnaround, and reunion. For signals, distinguish emission from reception. For collisions, define initial and final system boundaries.</p>",
    "heading": "Define worldlines and events"
   },
   {
    "body": "<p>The center-of-momentum frame simplifies reactions. A particle rest frame simplifies proper time. A target-rest laboratory frame may match the apparatus. Invariants connect them.</p>",
    "heading": "Choose the useful frame"
   },
   {
    "body": "<p>Velocity components share a denominator. Energy mixes with longitudinal momentum. Do not transform energy while leaving momentum in the old frame.</p>",
    "heading": "Transform complete components"
   },
   {
    "body": "<span class=\"fl-display\">E^2-p^2c^2=m^2c^4,\\quad s=(P_{\\mathrm{total}})^2c^2</span><p>Invariants often solve threshold and reconstruction problems without finding every velocity.</p>",
    "heading": "Use invariants"
   },
   {
    "body": "<p>When <i>β&lt;&lt;1</i>,</p><span class=\"fl-display\">\\mathbf p\\approx m\\mathbf v,\\quad K\\approx\\frac12mv^2</span><p>If a formula does not recover these, inspect signs and <i>c</i> factors.</p>",
    "heading": "Check the classical limit"
   },
   {
    "body": "<p>Ask whether radiation, heat, or products remain inside the chosen system. Mass of a subsystem may change while total four-momentum of an isolated larger system is conserved.</p>",
    "heading": "Interpret system mass"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 42,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"The twin effect is caused by clocks being damaged by acceleration.\"</b> Proper time depends on the full worldline; brief acceleration marks a frame change but need not cause mechanical damage.</li><li>2 <b>\"Each twin sees the other slow, so reunion is impossible to predict.\"</b> Reciprocity applies within inertial segments; the paths and simultaneity assignments are not globally symmetric.</li><li>3 <b>\"Velocity components transform independently.\"</b> All components share transformed time, so transverse velocity also changes.</li><li>4 <b>\"Two large subluminal speeds can add above</b> <i>c</i><b>.\"</b> Lorentz velocity addition remains subluminal.</li><li>5 <b>\"Relativistic mass is a second kind of invariant mass.\"</b> It is the frame-dependent quantity <i>E/c<sup>2</sup></i>.</li><li>6 <b>\"Momentum conservation must be changed in relativity.\"</b> The definition of momentum changes so total four-momentum remains conserved.</li><li>7 <b>\"Kinetic energy is conserved in every collision.\"</b> Only elastic collisions conserve total kinetic energy; total energy and momentum are conserved generally.</li><li>8 <b>\"A fixed-target beam's entire energy creates new particles.\"</b> Much energy remains as center-of-momentum motion.</li><li>9 <b>\"A composite mass is the sum of constituent masses.\"</b> Internal kinetic and binding energy alter system invariant mass.</li><li>10 <b>\"Energy is invariant because it is conserved.\"</b> Conservation compares states in one frame; invariance compares frames.</li></ul>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Relativity distinguishes transformed components, invariants, and covariant laws; it does not make measurements arbitrary.</li><li>Twin elapsed times are proper-time lengths of different worldlines between shared events.</li><li>Turnaround changes the traveler's inertial frame and simultaneity assignment; acceleration is not a universal clock-damage cause.</li><li>Longitudinal velocity transforms by <i>(u<sub>x</sub>-v)/(1-u<sub>x</sub>v/c<sup>2</sup>)</i>.</li><li>Transverse velocity changes because time transforms even though transverse coordinate does not.</li><li>Relativistic velocity addition preserves <i>c</i> and keeps material speeds subluminal.</li><li>Collision covariance motivates <b><i>p</i></b><i>=γ m</i><b><i>v</i></b>.</li><li>Historical relativistic mass <i>m<sub>rel</sub>=γ m=E/c<sup>2</sup></i> is frame-dependent; invariant mass is preferred.</li><li>In a perfectly inelastic center-of-momentum collision, kinetic energy increases composite invariant mass.</li><li>Work integration gives <i>K=(γ-1)mc<sup>2</sup></i> and <i>E=γ mc<sup>2</sup></i>.</li><li>Energy and momentum satisfy <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sup>2</sup>c<sup>4</sup></i>.</li><li>Center-of-momentum energy, not laboratory energy alone, controls production thresholds.</li><li>Colliding beams use energy more efficiently than fixed-target beams.</li><li>Many-particle invariant mass is built from total four-momentum and can reveal unseen short-lived parents.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">d\\tau=dt\\sqrt{1-\\frac{v^2}{c^2}}</span><span class=\"fl-display\">k_{\\mathrm{recede}}=\\sqrt{\\frac{1-\\beta}{1+\\beta}},\\quad k_{\\mathrm{approach}}=\\frac1{k_{\\mathrm{recede}}}</span>",
    "heading": "Proper time and Doppler factors"
   },
   {
    "body": "<span class=\"fl-display\">u'_x=\\frac{u_x-v}{1-u_xv/c^2}</span><span class=\"fl-display\">u'_y=\\frac{u_y}{\\gamma_v(1-u_xv/c^2)},\\quad u'_z=\\frac{u_z}{\\gamma_v(1-u_xv/c^2)}</span>",
    "heading": "Velocity transformation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v,\\quad E=\\gamma mc^2,\\quad K=(\\gamma-1)mc^2</span><span class=\"fl-display\">E^2=p^2c^2+m^2c^4,\\quad \\mathbf v=\\frac{\\mathbf p c^2}E</span>",
    "heading": "Momentum and energy"
   },
   {
    "body": "<span class=\"fl-display\">E'=\\gamma_v(E-vp_x)</span><span class=\"fl-display\">p'_x=\\gamma_v\\left(p_x-\\frac{vE}{c^2}\\right),\\quad p'_y=p_y,\\quad p'_z=p_z</span>",
    "heading": "Energy-momentum transformation"
   },
   {
    "body": "<span class=\"fl-display\">M_{\\mathrm{sys}}^2c^4=E_{\\mathrm{tot}}^2-P_{\\mathrm{tot}}^2c^2</span><span class=\"fl-display\">s=m_a^2c^4+m_b^2c^4+2m_bc^2E_a\\quad\\text{for target }b\\text{ at rest}</span>",
    "heading": "System invariants"
   },
   {
    "body": "<p><b>Aberration</b> - Frame-dependent change in a light ray's observed direction.</p><p><b>Center-of-momentum frame</b> - Frame where vector total momentum of a system is zero.</p><p><b>Center-of-momentum energy</b> - Total energy in the center-of-momentum frame, equal to system invariant mass times <i>c<sup>2</sup></i>.</p><p><b>Covariance</b> - Preservation of a law's form under an allowed coordinate transformation.</p><p><b>Doppler factor</b> - Ratio connecting received and emitted frequency for specified relative motion and geometry.</p><p><b>Invariant mass</b> - Frame-independent norm of a particle or system total four-momentum.</p><p><b>Proper time</b> - Clock time accumulated along a timelike worldline.</p><p><b>Proper velocity</b> - <i>γ</i><b><i>v</i></b><i>=d</i><b><i>x</i></b><i>/dτ</i>, not a one-frame signal speed.</p><p><b>Rapidity</b> - Hyperbolic boost parameter <i>φ</i> satisfying <i>tanhφ=v/c</i>.</p><p><b>Relativistic mass</b> - Historical frame-dependent quantity <i>E/c<sup>2</sup>=γ m</i>.</p><p><b>Threshold energy</b> - Minimum incident energy permitting a reaction while conserving total four-momentum.</p><p><b>Twin effect</b> - Different proper times accumulated on different worldlines between reunion events.</p><p><b>Velocity addition</b> - Lorentz-compatible composition law for velocities between inertial frames.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
