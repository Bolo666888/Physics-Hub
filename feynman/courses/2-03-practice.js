Feynman.add('2-03', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 5,
   "prompt": "<p>How do you compute the work of a position-dependent force <span class=\"fl-inline\">\\mathbf A</span> along a curved path <span class=\"fl-inline\">\\mathbf r(u)</span>?</p>",
   "choices": [
    "Integrate <span class=\"fl-inline\">\\mathbf A\\cdot\\mathbf r'(u)</span> with respect to <span class=\"fl-inline\">u</span>.",
    "Integrate <span class=\"fl-inline\">|\\mathbf A|</span> with respect to arc length.",
    "Integrate <span class=\"fl-inline\">\\mathbf A\\cdot\\mathbf r(u)</span> with respect to <span class=\"fl-inline\">u</span>.",
    "Integrate the tangential force with respect to any parameter, omitting the speed factor."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-02",
   "page": 5,
   "prompt": "<p>A student integrates the force magnitude along a curve to find work. The same position-dependent force acts on a second trip along the same route in the same direction at twice the speed. Which correction applies?</p>",
   "choices": [
    "Keep the magnitude integral and double the work.",
    "Integrate the tangential force over time and halve the work.",
    "Use the normal component of force and keep the work unchanged.",
    "Integrate the tangential force over distance and keep the work unchanged."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-03",
   "page": 5,
   "prompt": "<p>A smooth, single-valued scalar <span class=\"fl-inline\">\\psi</span> is defined on a region containing two paths from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span>. What is the line integral of <span class=\"fl-inline\">\\nabla\\psi</span> along either path?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\psi(P)-\\psi(Q)</span>",
    "<span class=\"fl-inline\">\\psi(P)+\\psi(Q)</span>",
    "<span class=\"fl-inline\">\\psi(Q)-\\psi(P)</span>",
    "The path length times the mean magnitude of the gradient."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-04",
   "page": 5,
   "prompt": "<p>Two routes across a potential landscape give the same integral of its gradient. A student says every vector field must have this property. What justifies the agreement here?</p>",
   "choices": [
    "Both routes can be parameterized by arc length.",
    "Both integrate the gradient of a single-valued scalar.",
    "The field is continuous on both routes.",
    "The two routes have the same endpoint displacement, which suffices for any field."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-05",
   "page": 6,
   "prompt": "<p>Why does a conservative force do zero net work around a closed path?</p>",
   "choices": [
    "The force vanishes at every point on the path.",
    "The potential energy returns to its initial value.",
    "The force is perpendicular to every displacement.",
    "The second half of the path must retrace the first."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-06",
   "page": 6,
   "prompt": "<p>A student shrinks loops about a point in a smooth potential field. Every closed integral of the gradient is zero. What follows about the gradient at the point?</p>",
   "choices": [
    "It must vanish because each loop has zero integral.",
    "Its magnitude tends to zero with the perimeter.",
    "It can be nonzero even if every loop integral vanishes.",
    "It must be tangent to each of the shrinking loops."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-07",
   "page": 6,
   "prompt": "<p>What test establishes path independence for a vector field proposed as the gradient of a single-valued potential?</p>",
   "choices": [
    "Every allowed closed loop must have zero circulation. Testing just one loop is insufficient.",
    "One zero loop proves global path independence.",
    "Path-independent integrals change under endpoint-preserving deformation.",
    "A nongradient field must have nonzero curl at every point."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-08",
   "page": 6,
   "prompt": "<p>A student gets equal work on two routes between the same endpoints and concludes that work is always path independent. What can be inferred?</p>",
   "choices": [
    "Agreement on two routes establishes path independence for every route.",
    "The field must have nonzero curl everywhere.",
    "The two routes give zero circulation around their combined loop. Other loops still need to be considered.",
    "Even a nonzero difference in work between two allowed paths could never settle the question."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-09",
   "page": 7,
   "prompt": "<p>An open disk in a fixed field has signed flux <span class=\"fl-inline\">\\Phi</span> for one normal. What flux is reported using the opposite normal?</p>",
   "choices": [
    "<span class=\"fl-inline\">-\\Phi</span>",
    "<span class=\"fl-inline\">\\Phi</span>",
    "<span class=\"fl-inline\">|\\Phi|</span> for either choice",
    "Zero because the surface is open."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-10",
   "page": 7,
   "prompt": "<p>A student claims an open curved patch has no flux sign convention. Given a regular parameterization <span class=\"fl-inline\">\\mathbf r(u,v)</span>, how can you choose its oriented area element?</p>",
   "choices": [
    "Use <span class=\"fl-inline\">(\\partial_u\\mathbf r\\times\\partial_v\\mathbf r)\\,du\\,dv</span> in a specified order.",
    "Use <span class=\"fl-inline\">|\\partial_u\\mathbf r\\times\\partial_v\\mathbf r|\\,du\\,dv</span> alone.",
    "Use <span class=\"fl-inline\">(\\partial_u\\mathbf r+\\partial_v\\mathbf r)\\,du\\,dv</span>.",
    "Use the position vector <span class=\"fl-inline\">\\mathbf r\\,du\\,dv</span> for every patch."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-11",
   "page": 7,
   "prompt": "<p>A surface is parameterized by <span class=\"fl-inline\">\\mathbf r(u,v)=(3u,4v,0)</span>. Which oriented area vector multiplies <span class=\"fl-inline\">du\\,dv</span> for the ordered pair <span class=\"fl-inline\">(u,v)</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">(0,0,1)</span>",
    "<span class=\"fl-inline\">(0,0,-12)</span>",
    "<span class=\"fl-inline\">(0,0,12)</span>",
    "<span class=\"fl-inline\">(3,4,0)</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-12",
   "page": 7,
   "prompt": "<p>A student uses the dot product of the surface tangents to measure a patch. What happens to the correct vector area when the parameter order is reversed, with no compensating change of sign?</p>",
   "choices": [
    "The area vector is unchanged because the dot product is symmetric.",
    "The vector reverses and its magnitude stays the same.",
    "Its magnitude becomes the reciprocal of the original.",
    "It rotates into the tangent plane."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-13",
   "page": 8,
   "prompt": "<p>A uniform field of magnitude <span class=\"fl-inline\">F</span> makes an angle <span class=\"fl-inline\">\\theta</span> with the chosen normal to a flat patch of area <span class=\"fl-inline\">S</span>. Which formula gives its signed flux for all angles?</p>",
   "choices": [
    "<span class=\"fl-inline\">FS\\cos\\theta</span>",
    "<span class=\"fl-inline\">FS\\sin\\theta</span>",
    "<span class=\"fl-inline\">FS|\\cos\\theta|</span>",
    "<span class=\"fl-inline\">FS</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-14",
   "page": 8,
   "prompt": "<p>A uniform vertical field <span class=\"fl-inline\">F\\hat{\\mathbf z}</span> crosses an upward-oriented graph <span class=\"fl-inline\">z=f(x,y)</span>. A patch of actual area <span class=\"fl-inline\">dS</span> projects to <span class=\"fl-inline\">dx\\,dy</span> in the horizontal plane. Which flux contribution is correct for any slope?</p>",
   "choices": [
    "<span class=\"fl-inline\">F\\,dS</span>",
    "<span class=\"fl-inline\">F\\,dx\\,dy</span>",
    "<span class=\"fl-inline\">F\\sqrt{f_x^2+f_y^2}\\,dx\\,dy</span>",
    "<span class=\"fl-inline\">-F\\,dx\\,dy</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-15",
   "page": 8,
   "prompt": "<p>A constant vector field passes through a rectangular box. How should the six faces be treated when finding the net outward flux?</p>",
   "choices": [
    "Use the same normal on all six faces.",
    "Add the magnitudes of all six fluxes.",
    "Count only faces where the field leaves the box.",
    "Use opposite normals on each opposing pair of faces."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-16",
   "page": 8,
   "prompt": "<p>A hollow ball contains material only in <span class=\"fl-inline\">a&lt;r&lt;b</span>. Which outward normals belong to the material volume at <span class=\"fl-inline\">r=a</span> and <span class=\"fl-inline\">r=b</span>, respectively?</p>",
   "choices": [
    "<span class=\"fl-inline\">+\\hat{\\mathbf r},+\\hat{\\mathbf r}</span>",
    "<span class=\"fl-inline\">+\\hat{\\mathbf r},-\\hat{\\mathbf r}</span>",
    "<span class=\"fl-inline\">-\\hat{\\mathbf r},+\\hat{\\mathbf r}</span>",
    "<span class=\"fl-inline\">-\\hat{\\mathbf r},-\\hat{\\mathbf r}</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-17",
   "page": 9,
   "prompt": "<p>The divergence of a smooth vector field is known throughout a bounded volume <span class=\"fl-inline\">V</span>. Which quantity can be found from those data alone?</p>",
   "choices": [
    "The flux through any open portion of the boundary.",
    "The net outward flux through the entire boundary.",
    "The normal component at every boundary point.",
    "The circulation along every closed curve inside <span class=\"fl-inline\">V</span>."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-18",
   "page": 9,
   "prompt": "<p>A complicated open surface <span class=\"fl-inline\">S</span> and a flat cap together enclose a volume. The volume integral of the divergence of a smooth field is <span class=\"fl-inline\">Q</span> and the cap’s outward flux is <span class=\"fl-inline\">P</span>. What is the outward flux through <span class=\"fl-inline\">S</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">Q</span>",
    "<span class=\"fl-inline\">P-Q</span>",
    "<span class=\"fl-inline\">Q+P</span>",
    "<span class=\"fl-inline\">Q-P</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-19",
   "page": 9,
   "prompt": "<p>A small rectangular cell of volume <span class=\"fl-inline\">\\Delta V</span> is aligned with the coordinate axes. What is the leading contribution to outward flux from its two faces perpendicular to <span class=\"fl-inline\">x</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">2A_x\\,\\Delta y\\,\\Delta z</span>",
    "<span class=\"fl-inline\">(\\partial_y A_x)\\Delta V</span>",
    "<span class=\"fl-inline\">(\\partial_x A_y)\\Delta V</span>",
    "<span class=\"fl-inline\">(\\partial_x A_x)\\Delta V</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-20",
   "page": 9,
   "prompt": "<p>Adjacent cells in a partition share a face. For a smooth field, how does that interface contribute when the cells’ net outward fluxes are added?</p>",
   "choices": [
    "Both cells count the same positive flux.",
    "Only the larger cell contributes.",
    "The two signed contributions cancel.",
    "Cancellation requires a uniform field throughout the two cells."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-21",
   "page": 10,
   "prompt": "<p>Heat flows at <span class=\"fl-inline\">6\\,\\mathrm W</span> from one cell to its neighbor through a common face. How much does that interface contribute to their combined net outward power?</p>",
   "choices": [
    "<span class=\"fl-inline\">12\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">6\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">0\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">-6\\,\\mathrm W</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-22",
   "page": 10,
   "prompt": "<p>One cell is divided into eight smaller cells. A smooth physical field is unchanged and each flux integral is exact. What happens to the sum of net outward fluxes?</p>",
   "choices": [
    "It increases eightfold.",
    "It increases by twice the absolute flux through every new internal face.",
    "It becomes zero because all faces are now paired.",
    "It equals the original cell’s net outward flux."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-23",
   "page": 10,
   "prompt": "<p>A fixed region receives internal heating power <span class=\"fl-inline\">P</span> and has signed outward heat flow <span class=\"fl-inline\">H</span>. With no other energy transfers, what is the storage rate <span class=\"fl-inline\">dU/dt</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">H-P</span>",
    "<span class=\"fl-inline\">P-H</span>",
    "<span class=\"fl-inline\">P+H</span>",
    "<span class=\"fl-inline\">-P-H</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-24",
   "page": 10,
   "prompt": "<p>A heater supplies <span class=\"fl-inline\">80\\,\\mathrm W</span> to a solid that loses <span class=\"fl-inline\">95\\,\\mathrm W</span> through its boundary. With no other energy transfers, what is the instantaneous rate of change of thermal energy?</p>",
   "choices": [
    "<span class=\"fl-inline\">+175\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">-15\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">+15\\,\\mathrm W</span>",
    "<span class=\"fl-inline\">-95\\,\\mathrm W</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-25",
   "page": 11,
   "prompt": "<p>A solid at rest with smooth fields has no internal sources. Energy balance holds for every fixed subvolume, with volumetric heat capacity <span class=\"fl-inline\">c_V</span> and heat-flux density <span class=\"fl-inline\">\\mathbf h</span>. Which local relation follows before specifying a conduction law?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\mathbf h=-\\kappa\\nabla T</span>",
    "<span class=\"fl-inline\">c_V\\partial_t T=-\\nabla\\cdot\\mathbf h</span>",
    "<span class=\"fl-inline\">c_V\\partial_t T=\\nabla\\cdot\\mathbf h</span>",
    "<span class=\"fl-inline\">\\nabla\\cdot\\mathbf h=0</span> at all times"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-26",
   "page": 11,
   "prompt": "<p>A student says Gauss’s theorem alone gives the heat equation <span class=\"fl-inline\">\\partial_t T=(\\kappa/c_V)\\nabla^2T</span> in a source-free solid with constant properties. What additional physical input is needed beyond energy conservation?</p>",
   "choices": [
    "Fourier’s relation between flux and temperature gradient.",
    "A spherical boundary for every control volume.",
    "Zero temperature gradient on every internal face.",
    "A requirement that heat flow always point outward."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-27",
   "page": 11,
   "prompt": "<p>A polygonal path has circulation <span class=\"fl-inline\">+3\\,\\mathrm{m^2/s}</span> in a steady velocity field when followed counterclockwise. What is the circulation for the clockwise trip?</p>",
   "choices": [
    "<span class=\"fl-inline\">0\\,\\mathrm{m^2/s}</span>",
    "<span class=\"fl-inline\">+3\\,\\mathrm{m^2/s}</span>",
    "<span class=\"fl-inline\">-3\\,\\mathrm{m^2/s}</span>",
    "<span class=\"fl-inline\">+6\\,\\mathrm{m^2/s}</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-28",
   "page": 11,
   "prompt": "<p>A student wants to integrate the component of a vector field perpendicular to a flat disk to get circulation around its rim. What should be integrated instead for clockwise traversal?</p>",
   "choices": [
    "The component along the disk’s normal over its area.",
    "The radial component times arc length.",
    "The magnitude of the field times arc length.",
    "The component along the clockwise tangent times arc length."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-29",
   "page": 12,
   "prompt": "<p>Which statement most accurately applies <b>piecewise circulation</b> to a rectangular loop in a nonuniform field?</p>",
   "choices": [
    "Integrate each side with a consistent traversal. For a smooth field the corners add no separate term.",
    "Use outward normals on the four sides.",
    "Every side must use increasing <span class=\"fl-inline\">x</span>.",
    "Corner angles add a finite extra circulation even for a smooth bounded field."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-30",
   "page": 12,
   "prompt": "<p>A student plans to compute circulation around a rectangular boundary by dotting the field with the outward normal on each side. Which correction is appropriate?</p>",
   "choices": [
    "Use outward normals and require increasing <span class=\"fl-inline\">x</span> on each side.",
    "Add a fixed corner term for every turn of the path.",
    "The four segment integrals are insufficient even after their orientations are fixed.",
    "Use the tangent on each side, keeping the direction of traversal consistent around the whole rectangle."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-31",
   "page": 12,
   "prompt": "<p>The curl of a smooth vector field <span class=\"fl-inline\">\\mathbf A</span> is known on an oriented surface <span class=\"fl-inline\">S</span>. Which integral gives its circulation along the positively oriented boundary?</p>",
   "choices": [
    "The flux of <span class=\"fl-inline\">\\mathbf A</span> through <span class=\"fl-inline\">S</span>.",
    "The integral of <span class=\"fl-inline\">|\\nabla\\times\\mathbf A|</span> over <span class=\"fl-inline\">S</span>.",
    "The integral of <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A</span> over <span class=\"fl-inline\">S</span>.",
    "The signed flux of <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span> through <span class=\"fl-inline\">S</span>."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-32",
   "page": 12,
   "prompt": "<p>The upward component of a velocity field’s curl is <span class=\"fl-inline\">2\\,\\mathrm{s^{-1}}</span> everywhere on a flat horizontal patch of area <span class=\"fl-inline\">3\\,\\mathrm{m^2}</span>. A student tries to use the divergence theorem. What is the circulation around the edge, counterclockwise from above?</p>",
   "choices": [
    "<span class=\"fl-inline\">0\\,\\mathrm{m^2/s}</span>",
    "<span class=\"fl-inline\">6\\,\\mathrm{m^2/s}</span>",
    "<span class=\"fl-inline\">-6\\,\\mathrm{m^2/s}</span>",
    "It requires the volume integral of the divergence."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-33",
   "page": 13,
   "prompt": "<p>A small square of side <span class=\"fl-inline\">h</span> lies in the <span class=\"fl-inline\">xy</span> plane. For a smooth field, which expression gives its leading counterclockwise circulation viewed from <span class=\"fl-inline\">+z</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">(\\partial_x A_y-\\partial_y A_x)h^2</span>",
    "<span class=\"fl-inline\">(\\partial_y A_x-\\partial_x A_y)h^2</span>",
    "<span class=\"fl-inline\">(\\partial_x A_x+\\partial_y A_y)h^2</span>",
    "<span class=\"fl-inline\">(\\partial_x A_y-\\partial_y A_x)h</span>"
   ],
   "section": "6"
  },
  {
   "id": "MCQ-34",
   "page": 13,
   "prompt": "<p>A surface is tiled with consistently oriented patches. Which quantity, summed in the limit of small patches, gives circulation along the outer rim?</p>",
   "choices": [
    "Divergence times patch area.",
    "Curl magnitude times patch perimeter.",
    "Normal curl component times enclosed volume.",
    "Normal curl component times patch area."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-35",
   "page": 13,
   "prompt": "<p>A disk in the <span class=\"fl-inline\">xy</span> plane has normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>. At the point <span class=\"fl-inline\">(R,0,0)</span> on its circular rim, which direction is the positive tangent in Stokes’ theorem?</p>",
   "choices": [
    "<span class=\"fl-inline\">+\\hat{\\mathbf y}</span>",
    "<span class=\"fl-inline\">-\\hat{\\mathbf y}</span>",
    "<span class=\"fl-inline\">+\\hat{\\mathbf x}</span>",
    "<span class=\"fl-inline\">-\\hat{\\mathbf x}</span>"
   ],
   "section": "6"
  },
  {
   "id": "MCQ-36",
   "page": 13,
   "prompt": "<p>From above a horizontal disk, a student says clockwise is always positive. When is clockwise the positive boundary direction in that view?</p>",
   "choices": [
    "Only when the disk normal points upward.",
    "Whenever the curl has a positive vertical component.",
    "Only when the disk normal points downward.",
    "For either normal if the rim is circular."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-37",
   "page": 14,
   "prompt": "<p>Which statement most accurately applies <b>surface independence</b> to two surfaces sharing one boundary?</p>",
   "choices": [
    "Different surface areas guarantee different curl fluxes.",
    "Surface independence never requires regularity of the field.",
    "With a smooth field and consistent orientation, the two curl fluxes equal the same boundary circulation.",
    "The vector field must vanish between the surfaces."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-38",
   "page": 14,
   "prompt": "<p>A student replaces a flat disk with a bulging membrane spanning the same rim and predicts a different flux of the curl because the membrane has more area. Which conclusion is justified?</p>",
   "choices": [
    "The larger surface necessarily has larger flux for the same field.",
    "With a smooth field and consistent orientation, the flux is unchanged because both surfaces have the same boundary circulation.",
    "Equal flux would require the vector field to be zero between the two surfaces.",
    "No comparison is possible until the exact area of the membrane is known."
   ],
   "section": "6"
  },
  {
   "id": "MCQ-39",
   "page": 14,
   "prompt": "<p>A smooth field <span class=\"fl-inline\">\\mathbf A</span> has zero curl throughout a simply connected region. Which conclusion must hold?</p>",
   "choices": [
    "The field vanishes throughout the region.",
    "Its divergence vanishes throughout the region.",
    "It has a single-valued scalar potential throughout the region.",
    "Its flux vanishes through every open surface."
   ],
   "section": "7"
  },
  {
   "id": "MCQ-40",
   "page": 14,
   "prompt": "<p>A student equates a curl-free field with an absent field. Which observation is compatible with zero curl in a smooth region?</p>",
   "choices": [
    "Positive circulation around every small circle.",
    "A nonzero uniform field with zero work around each contractible loop.",
    "Nonzero work on a path immediately followed by its exact reverse, for the same fixed field.",
    "A nonzero normal curl component on a small disk."
   ],
   "section": "7"
  },
  {
   "id": "MCQ-41",
   "page": 15,
   "prompt": "<p>A smooth flow has zero divergence everywhere in and on a closed box. Which statement must hold?</p>",
   "choices": [
    "The net outward flux of the whole box is zero.",
    "The flux of each individual face is zero.",
    "Every streamline is a closed loop.",
    "The field is the gradient of a scalar potential."
   ],
   "section": "7"
  },
  {
   "id": "MCQ-42",
   "page": 15,
   "prompt": "<p>A box sits in a uniform magnetic field <span class=\"fl-inline\">B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B&gt;0</span>. Its horizontal top has area <span class=\"fl-inline\">S</span>. Which pair gives the outward magnetic flux through the top and through the entire box, respectively?</p>",
   "choices": [
    "<span class=\"fl-inline\">0,0</span>",
    "<span class=\"fl-inline\">BS,0</span>",
    "<span class=\"fl-inline\">BS,2BS</span>",
    "<span class=\"fl-inline\">0,BS</span>"
   ],
   "section": "7"
  },
  {
   "id": "MCQ-43",
   "page": 15,
   "prompt": "<p>A vortex field <span class=\"fl-inline\">\\mathbf A=\\hat{\\boldsymbol\\phi}/r</span> is defined off the <span class=\"fl-inline\">z</span> axis, with <span class=\"fl-inline\">r</span> the cylindrical radius. What is its circulation around a circle of radius <span class=\"fl-inline\">R</span> centered on that axis in the <span class=\"fl-inline\">xy</span> plane, counterclockwise from above?</p>",
   "choices": [
    "<span class=\"fl-inline\">0</span>",
    "<span class=\"fl-inline\">2\\pi R</span>",
    "<span class=\"fl-inline\">2\\pi/R</span>",
    "<span class=\"fl-inline\">2\\pi</span>"
   ],
   "section": "7"
  },
  {
   "id": "MCQ-44",
   "page": 15,
   "prompt": "<p>A field is smooth and curl-free off an excluded axis, yet a loop winding once about the axis has nonzero circulation. Why does this agree with Stokes’ theorem?</p>",
   "choices": [
    "The theorem applies only to planar loops.",
    "The circulation should use the radial component.",
    "Reversing the traversal would make the circulation zero.",
    "Every spanning surface for that loop meets the excluded axis."
   ],
   "section": "7"
  },
  {
   "id": "MCQ-45",
   "page": 16,
   "prompt": "<p>The field <span class=\"fl-inline\">\\mathbf A=C\\hat{\\mathbf r}/r^2</span> has zero divergence for <span class=\"fl-inline\">r&gt;0</span>, with <span class=\"fl-inline\">C&gt;0</span>. What is its outward flux through a sphere of radius <span class=\"fl-inline\">R</span> about the origin?</p>",
   "choices": [
    "<span class=\"fl-inline\">0</span>",
    "<span class=\"fl-inline\">4\\pi C</span>",
    "<span class=\"fl-inline\">4\\pi C/R^2</span>",
    "<span class=\"fl-inline\">4\\pi CR^2</span>"
   ],
   "section": "7"
  },
  {
   "id": "MCQ-46",
   "page": 16,
   "prompt": "<p>To apply Gauss’s theorem to <span class=\"fl-inline\">\\mathbf A=C\\hat{\\mathbf r}/r^2</span> with <span class=\"fl-inline\">C&gt;0</span>, a small ball around the singularity is removed. What is the inner boundary’s contribution to the shell’s outward flux as the hole shrinks?</p>",
   "choices": [
    "<span class=\"fl-inline\">-4\\pi C</span>",
    "<span class=\"fl-inline\">+4\\pi C</span>",
    "It tends to zero.",
    "It grows without bound."
   ],
   "section": "7"
  },
  {
   "id": "MCQ-47",
   "page": 16,
   "prompt": "<p>In order, which operators connect a path to its endpoints, an oriented surface to its boundary curve, and a volume to its closed surface?</p>",
   "choices": [
    "Gradient, curl, divergence.",
    "Gradient, divergence, curl.",
    "Divergence, curl, gradient.",
    "Curl, gradient, divergence."
   ],
   "section": "8"
  },
  {
   "id": "MCQ-48",
   "page": 16,
   "prompt": "<p>A student wants to relate a line integral around the rim of an open bowl to a field measurement over the bowl. Which quantity on the surface gives the oriented circulation for a smooth field?</p>",
   "choices": [
    "The divergence of the field.",
    "The normal component of the field.",
    "The normal component of its curl.",
    "The magnitude of its gradient."
   ],
   "section": "8"
  },
  {
   "id": "MCQ-49",
   "page": 17,
   "prompt": "<p>A spherically symmetric radial field has known total outward flux <span class=\"fl-inline\">\\Phi</span> on a concentric sphere of radius <span class=\"fl-inline\">R</span>. What makes it possible to recover the radial field at each point on that sphere?</p>",
   "choices": [
    "Symmetry makes the normal component the same at every point.",
    "The divergence theorem gives every component at every point for any shape.",
    "Closed surfaces necessarily have zero flux.",
    "The field must vanish inside the sphere."
   ],
   "section": "8"
  },
  {
   "id": "MCQ-50",
   "page": 17,
   "prompt": "<p>A smooth field in a region of volume <span class=\"fl-inline\">V</span> has constant divergence <span class=\"fl-inline\">q</span>. Which boundary quantity is determined even when the region has no useful symmetry?</p>",
   "choices": [
    "The field direction at each point.",
    "The circulation of every boundary loop.",
    "The flux through each half of the boundary separately.",
    "The total outward flux <span class=\"fl-inline\">qV</span>."
   ],
   "section": "8"
  },
  {
   "id": "FRQ-01",
   "page": 17,
   "title": "Parameterizing a curved path",
   "prompt": "<p>Let <span class=\"fl-inline\">\\mathbf A=(y,x)</span> and follow <span class=\"fl-inline\">C</span> given by <span class=\"fl-inline\">\\mathbf r(t)=(t,t^2)</span> from <span class=\"fl-inline\">t=0</span> to <span class=\"fl-inline\">t=2</span>.</p><p><b>(a) (3 points)</b> Find <span class=\"fl-inline\">d\\mathbf r</span>.</p><p><b>(b) (3 points)</b> Evaluate <span class=\"fl-inline\">\\mathbf A</span> along the path.</p><p><b>(c) (3 points)</b> Compute <span class=\"fl-inline\">\\int_C\\mathbf A\\cdot d\\mathbf r</span>.</p><p><b>(d) (3 points)</b> Find a scalar potential and verify the result.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-02",
   "page": 17,
   "title": "Gradient theorem on two routes",
   "prompt": "<p>Let <span class=\"fl-inline\">\\psi=x^2+xy+y^2</span>, <span class=\"fl-inline\">P=(0,0)</span> and <span class=\"fl-inline\">Q=(1,2)</span>.</p><p><b>(a) (3 points)</b> Compute <span class=\"fl-inline\">\\nabla\\psi</span>.</p><p><b>(b) (3 points)</b> Use the gradient theorem to integrate <span class=\"fl-inline\">\\nabla\\psi</span> from <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">Q</span>.</p><p><b>(c) (3 points)</b> Verify along <span class=\"fl-inline\">P\\to(1,0)\\to Q</span> by direct integration.</p><p><b>(d) (3 points)</b> Find the integral from <span class=\"fl-inline\">Q</span> back to <span class=\"fl-inline\">P</span>.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-03",
   "page": 18,
   "title": "Testing a proposed potential",
   "prompt": "<p>A planar field is <span class=\"fl-inline\">\\mathbf A=(2xy+y,x^2+x+3y^2)</span>.</p><p><b>(a) (3 points)</b> Test whether <span class=\"fl-inline\">\\mathbf A</span> can be a gradient on the whole plane.</p><p><b>(b) (3 points)</b> Construct a potential <span class=\"fl-inline\">\\psi</span> with <span class=\"fl-inline\">\\nabla\\psi=\\mathbf A</span>.</p><p><b>(c) (3 points)</b> Integrate the field from <span class=\"fl-inline\">(0,0)</span> to <span class=\"fl-inline\">(1,1)</span>.</p><p><b>(d) (3 points)</b> Find the circulation around any closed loop.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-04",
   "page": 18,
   "title": "Flux through a tilted disk",
   "prompt": "<p>A disk of radius <span class=\"fl-inline\">0.30\\,\\mathrm m</span> has unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}=(3,0,4)/5</span> in a uniform field <span class=\"fl-inline\">\\mathbf A=10\\hat{\\mathbf z}</span>.</p><p><b>(a) (3 points)</b> Find the disk area.</p><p><b>(b) (3 points)</b> Find the signed normal component of the field.</p><p><b>(c) (3 points)</b> Compute the flux in field units times square meters.</p><p><b>(d) (3 points)</b> State the flux for the opposite orientation.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-05",
   "page": 18,
   "title": "Flux through a parameterized surface",
   "prompt": "<p>The upward-oriented surface <span class=\"fl-inline\">S</span> is given by <span class=\"fl-inline\">\\mathbf r(u,v)=(u,v,uv)</span> for <span class=\"fl-inline\">0\\le u,v\\le1</span>. Let <span class=\"fl-inline\">\\mathbf A=\\hat{\\mathbf z}</span>.</p><p><b>(a) (3 points)</b> Find the parameter tangents.</p><p><b>(b) (3 points)</b> Find an upward vector area element.</p><p><b>(c) (3 points)</b> Compute the flux of <span class=\"fl-inline\">\\mathbf A</span> through <span class=\"fl-inline\">S</span>.</p><p><b>(d) (3 points)</b> Interpret it using projected area.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-06",
   "page": 18,
   "title": "Gauss theorem on a sphere",
   "prompt": "<p>Let <span class=\"fl-inline\">\\mathbf A=kr\\hat{\\mathbf r}=k(x,y,z)</span> for constant <span class=\"fl-inline\">k</span>. Consider a sphere of radius <span class=\"fl-inline\">R</span> centered at the origin.</p><p><b>(a) (3 points)</b> Compute the divergence.</p><p><b>(b) (3 points)</b> Use Gauss’s theorem to find the outward flux.</p><p><b>(c) (3 points)</b> Verify by direct surface integration.</p><p><b>(d) (3 points)</b> Explain the scaling with <span class=\"fl-inline\">R</span>.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-07",
   "page": 19,
   "title": "Cube flux by two routes",
   "prompt": "<p>Let <span class=\"fl-inline\">\\mathbf A=(x^2,y^2,z^2)</span> in the cube <span class=\"fl-inline\">0\\le x,y,z\\le a</span>.</p><p><b>(a) (3 points)</b> Compute <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A</span>.</p><p><b>(b) (3 points)</b> Evaluate its integral over the volume.</p><p><b>(c) (3 points)</b> Find the net outward flux directly from the faces.</p><p><b>(d) (3 points)</b> Compare both results and identify the faces with zero flux.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-08",
   "page": 19,
   "title": "Volume with a cavity",
   "prompt": "<p>A smooth field has constant divergence <span class=\"fl-inline\">s</span> in the material between concentric spheres of radii <span class=\"fl-inline\">0&lt;a&lt;b</span>.</p><p><b>(a) (3 points)</b> State the shell’s outward normals on both boundaries.</p><p><b>(b) (3 points)</b> Find its total outward flux.</p><p><b>(c) (3 points)</b> Relate this to fluxes measured using each sphere’s own outward-from-center normal.</p><p><b>(d) (3 points)</b> What follows for <span class=\"fl-inline\">s=0</span>?</p>",
   "section": "3"
  },
  {
   "id": "FRQ-09",
   "page": 19,
   "title": "Integral heat balance",
   "prompt": "<p>A fixed region <span class=\"fl-inline\">V</span> has constant volumetric heat capacity <span class=\"fl-inline\">c_V</span>, heat-flux density <span class=\"fl-inline\">\\mathbf h</span> and uniform source power per volume <span class=\"fl-inline\">s</span>. Use the outward normal.</p><p><b>(a) (3 points)</b> Write the stored thermal energy relative to a fixed reference.</p><p><b>(b) (3 points)</b> Write its rate balance.</p><p><b>(c) (3 points)</b> Convert the boundary term to a volume integral.</p><p><b>(d) (3 points)</b> Infer the local equation for smooth fields when the balance holds for arbitrary subvolumes.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-10",
   "page": 19,
   "title": "Diffusion and insulated boundaries",
   "prompt": "<p>A fixed, source-free body satisfies <span class=\"fl-inline\">\\partial_t T=D\\nabla^2T</span> with constant <span class=\"fl-inline\">D&gt;0</span> and <span class=\"fl-inline\">\\nabla T\\cdot\\hat{\\mathbf n}=0</span> on its outer boundary.</p><p><b>(a) (3 points)</b> Integrate the diffusion equation over its volume.</p><p><b>(b) (3 points)</b> Apply Gauss’s theorem.</p><p><b>(c) (3 points)</b> Show that the mean temperature is conserved.</p><p><b>(d) (3 points)</b> Explain what can still change inside.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-11",
   "page": 19,
   "title": "Circulation around a rectangle",
   "prompt": "<p>For <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span>, traverse the boundary of <span class=\"fl-inline\">0\\le x\\le a</span>, <span class=\"fl-inline\">0\\le y\\le b</span> counterclockwise in the <span class=\"fl-inline\">xy</span> plane as seen from <span class=\"fl-inline\">+z</span>.</p><p><b>(a) (3 points)</b> Evaluate the bottom and right segments.</p><p><b>(b) (3 points)</b> Evaluate the top and left segments.</p><p><b>(c) (3 points)</b> Find the total circulation.</p><p><b>(d) (3 points)</b> Verify with Stokes’ theorem.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-12",
   "page": 20,
   "title": "Stokes theorem on a circle",
   "prompt": "<p>Let <span class=\"fl-inline\">\\mathbf A=(-y/2,x/2,0)</span>. A circle of radius <span class=\"fl-inline\">R</span> centered at the origin in the <span class=\"fl-inline\">xy</span> plane is traversed counterclockwise as viewed from <span class=\"fl-inline\">+z</span>.</p><p><b>(a) (3 points)</b> Compute the curl.</p><p><b>(b) (3 points)</b> Use Stokes’ theorem to find the circulation.</p><p><b>(c) (3 points)</b> Verify directly along the circle.</p><p><b>(d) (3 points)</b> Give the result for clockwise traversal.</p>",
   "section": "6"
  },
  {
   "id": "FRQ-13",
   "page": 20,
   "title": "A nonflat spanning surface",
   "prompt": "<p>A loop <span class=\"fl-inline\">C</span> bounds a flat disk <span class=\"fl-inline\">S_1</span> and a smooth bulging cap <span class=\"fl-inline\">S_2</span>. The field <span class=\"fl-inline\">\\mathbf A</span> is smooth on both surfaces and throughout the enclosed volume.</p><p><b>(a) (3 points)</b> Compare the curl fluxes with compatible orientations.</p><p><b>(b) (3 points)</b> Justify the comparison using Stokes’ theorem.</p><p><b>(c) (3 points)</b> Give a second argument using a closed surface.</p><p><b>(d) (3 points)</b> Discuss how the location of a singularity affects the two arguments.</p>",
   "section": "6"
  },
  {
   "id": "FRQ-14",
   "page": 20,
   "title": "Curl-free but topologically nontrivial",
   "prompt": "<p>On the punctured plane let <span class=\"fl-inline\">\\mathbf A=(-y,x)/(x^2+y^2)</span>.</p><p><b>(a) (3 points)</b> Write the field in polar form.</p><p><b>(b) (3 points)</b> Find the ordinary curl for <span class=\"fl-inline\">r&gt;0</span>.</p><p><b>(c) (3 points)</b> Compute circulation around a counterclockwise circle centered at the origin.</p><p><b>(d) (3 points)</b> Explain the result using the domain of Stokes’ theorem.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-15",
   "page": 20,
   "title": "Divergence-free flux tube",
   "prompt": "<p>A steady incompressible flow follows a tube whose side wall is tangent to the velocity. At inlet and outlet the cross-sectional areas are <span class=\"fl-inline\">A_1,A_2</span> and the approximately uniform normal speeds are <span class=\"fl-inline\">v_1,v_2</span>.</p><p><b>(a) (3 points)</b> Choose a closed control volume and determine the side flux.</p><p><b>(b) (3 points)</b> Apply Gauss’s theorem.</p><p><b>(c) (3 points)</b> Derive the speed-area relation.</p><p><b>(d) (3 points)</b> Predict the outlet speed if the area halves.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-16",
   "page": 21,
   "title": "Constructing a vector potential",
   "prompt": "<p>A uniform field is <span class=\"fl-inline\">\\mathbf B=B_0\\hat{\\mathbf z}</span>.</p><p><b>(a) (3 points)</b> Verify that it has zero divergence.</p><p><b>(b) (3 points)</b> Choose a vector potential of the form <span class=\"fl-inline\">\\mathbf C=\\alpha(-y,x,0)</span> and propose <span class=\"fl-inline\">\\alpha</span>.</p><p><b>(c) (3 points)</b> Compute its curl to check your choice.</p><p><b>(d) (3 points)</b> Explain why the potential is not unique.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-17",
   "page": 21,
   "title": "Inverse-square singular source",
   "prompt": "<p>Let <span class=\"fl-inline\">\\mathbf A=C\\hat{\\mathbf r}/r^2</span> for <span class=\"fl-inline\">r&gt;0</span> and constant <span class=\"fl-inline\">C\\ne0</span>. Consider concentric spheres of radii <span class=\"fl-inline\">0&lt;a&lt;b</span> about the origin.</p><p><b>(a) (3 points)</b> Find each flux using the outward-from-center normal.</p><p><b>(b) (3 points)</b> Compute the divergence for <span class=\"fl-inline\">r&gt;0</span>.</p><p><b>(c) (3 points)</b> Apply Gauss’s theorem to the shell <span class=\"fl-inline\">a&lt;r&lt;b</span>.</p><p><b>(d) (3 points)</b> Reconcile the shell balance with the nonzero individual fluxes.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-18",
   "page": 21,
   "title": "Comparing theorem dimensions",
   "prompt": "<p>Three tasks use a known gradient, a known divergence and a known curl, respectively. Assume smooth fields and admissible domains.</p><p><b>(a) (3 points)</b> State the theorem for finding a scalar change between endpoints.</p><p><b>(b) (3 points)</b> State the theorem for finding net outward flux through a closed surface.</p><p><b>(c) (3 points)</b> State the theorem for finding circulation around a loop.</p><p><b>(d) (3 points)</b> Explain how to assign consistent orientations in the last two cases.</p>",
   "section": "8"
  },
  {
   "id": "FRQ-19",
   "page": 21,
   "title": "Method-choice challenge",
   "prompt": "<p>The field <span class=\"fl-inline\">\\mathbf A=(3x,3y,3z)</span> crosses an irregular closed boundary enclosing volume <span class=\"fl-inline\">V_0</span>. The detailed shape is unknown.</p><p><b>(a) (3 points)</b> Compute its divergence.</p><p><b>(b) (3 points)</b> Find the total outward flux.</p><p><b>(c) (3 points)</b> Explain why the shape is unnecessary.</p><p><b>(d) (3 points)</b> Does the theorem determine <span class=\"fl-inline\">\\mathbf A\\cdot\\hat{\\mathbf n}</span> at every boundary point?</p>",
   "section": "3"
  },
  {
   "id": "FRQ-20",
   "page": 21,
   "title": "Local and global synthesis",
   "prompt": "<p>A smooth vector field in a simply connected region has <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span> and <span class=\"fl-inline\">\\nabla\\times\\mathbf A=\\mathbf0</span>.</p><p><b>(a) (3 points)</b> State the closed-flux consequence, specifying the required domain.</p><p><b>(b) (3 points)</b> State the closed-circulation consequence.</p><p><b>(c) (3 points)</b> Construct a scalar potential and find its Laplacian.</p><p><b>(d) (3 points)</b> Must the field vanish? Supply a counterexample or suitable additional conditions.</p>",
   "section": "7"
  }
 ]
});
