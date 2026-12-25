'use strict';

// A local reference independent of the exercise bank. Only trusted entries
// below are typeset. Search terms and converter inputs stay in the form.
const PhysicsReference=(()=>{
  const groups=['Constants','SI units','Convert','Math','Astronomy','Elements'];
  const constants=[
    ['Motion and gravity',[
      ['g','Gravity near Earth','9.80 m/s²','free fall acceleration surface'],
      ['g₀','Standard gravity','9.80665 m/s²','reference acceleration g0 exact'],
      ['G','Gravitational constant','6.67430 × 10⁻¹¹ N m²/kg²','Newton gravity'],
      ['c','Light in vacuum','299 792 458 m/s','speed exact']
    ]],
    ['Thermal physics',[
      ['Nₐ','Avogadro constant','6.02214076 × 10²³ mol⁻¹','particles mole NA exact'],
      ['kᵦ','Boltzmann constant','1.380649 × 10⁻²³ J/K','gas thermal kB exact'],
      ['kᵦ','Boltzmann constant','8.61733 × 10⁻⁵ eV/K','thermal kB'],
      ['R','Ideal gas constant','8.31446 J/(mol K)','universal molar'],
      ['σ','Stefan–Boltzmann constant','5.67037 × 10⁻⁸ W/(m² K⁴)','sigma radiation'],
      ['b','Wien constant for wavelength','2.89777 × 10⁻³ m K','blackbody peak displacement'],
      ['Vₘ','Molar volume at 0 °C, 1 atm','22.414 L/mol','ideal gas STP'],
      ['Vₘ','Molar volume at 0 °C, 1 bar','22.711 L/mol','ideal gas STP']
    ]],
    ['Electricity and magnetism',[
      ['e','Elementary charge','1.602176634 × 10⁻¹⁹ C','electron proton exact'],
      ['kₑ','Coulomb constant','8.98755 × 10⁹ N m²/C²','electric force electrostatic ke'],
      ['ε₀','Vacuum permittivity','8.85419 × 10⁻¹² F/m','epsilon electric field e0'],
      ['μ₀','Vacuum permeability','1.256637 × 10⁻⁶ H/m','mu magnetic field mu0'],
      ['Z₀','Vacuum impedance','376.730 Ω','wave'],
      ['F','Faraday constant','96 485.3 C/mol','charge mole electrolysis'],
      ['e/mₑ','Electron charge magnitude per mass','1.75882 × 10¹¹ C/kg','specific'],
      ['μᵦ','Bohr magneton','9.27401 × 10⁻²⁴ J/T','mu B magnetic moment'],
      ['μₙ','Nuclear magneton','5.05078 × 10⁻²⁷ J/T','mu N magnetic moment']
    ]],
    ['Quanta and spectra',[
      ['h','Planck constant','6.62607015 × 10⁻³⁴ J s','photon exact'],
      ['ℏ','Reduced Planck constant','1.054572 × 10⁻³⁴ J s','hbar h bar'],
      ['hc','Photon energy × wavelength','1239.84 eV nm','Planck'],
      ['ℏc','Reduced Planck constant × c','197.327 MeV fm','hbar nuclear'],
      ['α','Fine-structure constant','1/137.036','alpha fine structure'],
      ['a₀','Bohr radius','5.29177 × 10⁻¹¹ m','hydrogen atom'],
      ['R∞','Rydberg constant','1.097373 × 10⁷ m⁻¹','stationary nucleus spectrum'],
      ['λ꜀','Electron Compton wavelength','2.42631 × 10⁻¹² m','scattering']
    ]],
    ['Mass and rest energy',[
      ['u','Atomic mass unit','1.66054 × 10⁻²⁷ kg','amu dalton'],
      ['uc²','Energy per atomic mass unit','931.494 MeV','amu'],
      ['mₑ','Electron mass','9.10938 × 10⁻³¹ kg','me'],
      ['mₑc²','Electron rest energy','0.510999 MeV','positron'],
      ['mₚ','Proton mass','1.67262 × 10⁻²⁷ kg','mp'],
      ['mₚc²','Proton rest energy','938.272 MeV','hydrogen nucleus'],
      ['mₙ','Neutron mass','1.67493 × 10⁻²⁷ kg','mn'],
      ['mₙc²','Neutron rest energy','939.565 MeV'],
      ['mμc²','Muon rest energy','105.658 MeV','mu'],
      ['n','Free neutron mass','1.00866492 u'],
      ['¹H','Hydrogen atom','1.00782503 u','isotope neutral'],
      ['²H','Deuterium atom','2.01410178 u','hydrogen isotope neutral'],
      ['⁴He','Helium-4 atom','4.00260325 u','helium isotope neutral']
    ]]
  ];
  const prefixes=[
    ['Q','quetta',30],['R','ronna',27],['Y','yotta',24],['Z','zetta',21],
    ['E','exa',18],['P','peta',15],['T','tera',12],['G','giga',9],['M','mega',6],
    ['k','kilo',3],['h','hecto',2],['da','deca',1],['d','deci',-1],['c','centi',-2],
    ['m','milli',-3],['µ','micro',-6],['n','nano',-9],['p','pico',-12],['f','femto',-15],
    ['a','atto',-18],['z','zepto',-21],['y','yocto',-24],['r','ronto',-27],['q','quecto',-30]
  ];
  const units=[
    ['Base units',[
      ['m','Meter','length','metre'],['s','Second','time'],['kg','Kilogram','mass'],
      ['A','Ampere','electric current'],['K','Kelvin','temperature'],
      ['mol','Mole','amount of substance'],['cd','Candela','luminous intensity']
    ]],
    ['Derived units',[
      ['rad','Radian · angle','m/m'],['sr','Steradian · solid angle','m²/m²'],
      ['Hz','Hertz · frequency','s⁻¹'],['N','Newton · force','kg m/s²'],
      ['Pa','Pascal · pressure','N/m²'],['J','Joule · work and energy','N m'],
      ['W','Watt · power','J/s'],['C','Coulomb · charge','A s'],
      ['V','Volt · potential difference','J/C'],['Ω','Ohm · resistance','V/A'],
      ['S','Siemens · conductance','A/V'],['F','Farad · capacitance','C/V'],
      ['Wb','Weber · magnetic flux','V s'],['T','Tesla · magnetic field','Wb/m²'],
      ['H','Henry · inductance','Wb/A'],['°C','Celsius · temperature','T/K − 273.15','centigrade'],
      ['lm','Lumen · luminous flux','cd sr'],['lx','Lux · illuminance','lm/m²'],
      ['Bq','Becquerel · activity','s⁻¹'],['Gy','Gray · absorbed dose','J/kg'],
      ['Sv','Sievert · equivalent dose','J/kg'],['kat','Katal · catalytic activity','mol/s']
    ]],
    ['Prefixes',prefixes.map(([symbol,name,k])=>[symbol,name,'10'+' '+String(k),k===-6?'μ':''])]
  ];

  const astronomy=[
    ['Course approximations',[
      ['M☉','Sun · mass','1.99 × 10³⁰ kg','solar'],
      ['R☉','Sun · radius','6.96 × 10⁸ m','solar'],
      ['L☉','Sun · power','3.90 × 10²⁶ W','solar luminosity'],
      ['M⊕','Earth · mass','5.98 × 10²⁴ kg','terrestrial'],
      ['R⊕','Earth · radius','6.37 × 10⁶ m','terrestrial'],
      ['T','Earth · sidereal rotation','23 h 56 min','period day'],
      ['M','Moon · mass','7.36 × 10²² kg','lunar'],
      ['R','Moon · radius','1.74 × 10⁶ m','lunar'],
      ['r','Earth to Moon','3.82 × 10⁸ m','distance lunar'],
      ['r','Earth to Sun','1.50 × 10¹¹ m','astronomical unit distance solar au'],
      ['H₀','Hubble constant used in Chapter 44','71.0 (km/s)/Mpc','recession expansion']
    ]],
    ['Orbit size and period',[
      ['Mercury',57.9,.241],['Venus',108,.615],['Earth',150,1],['Mars',228,1.88],
      ['Jupiter',778,11.9],['Saturn',1430,29.5],['Uranus',2870,84],['Neptune',4500,165],['Pluto',5900,248]
    ].map(([name,d,y])=>['',name,d+' million km · '+y+' y','planet orbit period distance from sun'])]
  ];
  const math=[
    ['Algebra and geometry',[
      ['Quadratic roots','ax² + bx + c = 0,  a ≠ 0',String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`],
      ['Fractional changes','Keep the first correction for small x and fixed n.',String.raw`(1+x)^n\approx 1+nx`],
      ['Logarithms','For positive a and b',String.raw`\ln(ab)=\ln a+\ln b`],
      ['Circle','Radius r',String.raw`C=2\pi r,\quad A=\pi r^2`],
      ['Sphere','Radius r',String.raw`A=4\pi r^2,\quad V=\tfrac43\pi r^3`],
      ['Cylinder','Closed ends, radius r, height h',String.raw`V=\pi r^2 h,\quad A=2\pi r(r+h)`],
      ['Triangle','Base b and perpendicular height h',String.raw`A=\tfrac12 bh`],
      ['Vectors','θ is the smaller angle between a and b.',String.raw`\mathbf a\cdot\mathbf b=ab\cos\theta`],
      ['Cross product','Magnitude of the vector product',String.raw`|\mathbf a\times\mathbf b|=ab\sin\theta`]
    ]],
    ['Trigonometry',[
      ['Unit circle','Pythagorean identity',String.raw`\sin^2 x+\cos^2 x=1`],
      ['Double angle','Sine',String.raw`\sin 2x=2\sin x\cos x`],
      ['Double angle','Cosine',String.raw`\cos 2x=1-2\sin^2 x`],
      ['Adding angles','Sine',String.raw`\sin(a+b)=\sin a\cos b+\cos a\sin b`],
      ['Adding angles','Cosine',String.raw`\cos(a+b)=\cos a\cos b-\sin a\sin b`],
      ['Small angles','Use radians and |x| much less than one.',String.raw`\sin x\approx x,\quad\cos x\approx 1-\tfrac{x^2}2`],
      ['Right triangle','Opposite, adjacent and hypotenuse',String.raw`\sin x=O/H,\quad\cos x=A/H`]
    ]],
    ['Calculus',[
      ['Power rule','Derivative',String.raw`\frac{d}{dx}x^n=nx^{n-1}`],
      ['Natural exponential','Derivative',String.raw`\frac{d}{dx}e^{ax}=ae^{ax}`],
      ['Logarithm','For x ≠ 0',String.raw`\frac{d}{dx}\ln|x|=1/x`],
      ['Sine and cosine','Derivatives in radians',String.raw`(\sin x)'=\cos x,\quad (\cos x)'=-\sin x`],
      ['Product rule','Both factors can change.',String.raw`(fg)'=f'g+fg'`],
      ['Chain rule','Differentiate the outside, then multiply by the inside derivative.',String.raw`[f(g(x))]'=f'(g(x))\,g'(x)`],
      ['Power integral','For n ≠ −1',String.raw`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C`],
      ['Reciprocal integral','Stay on one side of x = 0.',String.raw`\int\frac{dx}{x}=\ln|x|+C`],
      ['Sine integral','Angles in radians',String.raw`\int\sin x\,dx=-\cos x+C`],
      ['Cosine integral','Angles in radians',String.raw`\int\cos x\,dx=\sin x+C`],
      ['Definite integrals','If F′ = f throughout the interval',String.raw`\int_a^b f(x)\,dx=F(b)-F(a)`]
    ]]
  ];

  // Ordered by Z. Density in g/cm³ and heat capacity per gram from the course,
  // with abridged atomic weights from CIAAW. A dash means no value is used.
  const elements=[
    ["H", "Hydrogen", "1.0080", "0.08375 × 10⁻³", "14.4"],
    ["He", "Helium", "4.0026", "0.1664 × 10⁻³", "5.23"],
    ["Li", "Lithium", "6.94", "0.534", "3.58"],
    ["Be", "Beryllium", "9.0122", "1.848", "1.83"],
    ["B", "Boron", "10.81", "2.34", "1.11"],
    ["C", "Carbon", "12.011", "2.26", "0.691"],
    ["N", "Nitrogen", "14.007", "1.1649 × 10⁻³", "1.03"],
    ["O", "Oxygen", "15.999", "1.3318 × 10⁻³", "0.913"],
    ["F", "Fluorine", "18.998", "1.696 × 10⁻³ (0 °C)", "0.753"],
    ["Ne", "Neon", "20.180", "0.8387 × 10⁻³", "1.03"],
    ["Na", "Sodium", "22.990", "0.9712", "1.23"],
    ["Mg", "Magnesium", "24.305", "1.738", "1.03"],
    ["Al", "Aluminum", "26.982", "2.699", "0.900"],
    ["Si", "Silicon", "28.085", "2.33", "0.712"],
    ["P", "Phosphorus", "30.974", "1.83", "0.741"],
    ["S", "Sulfur", "32.06", "2.07", "0.707"],
    ["Cl", "Chlorine", "35.45", "3.214 × 10⁻³ (0 °C)", "0.486"],
    ["Ar", "Argon", "39.95", "1.6626 × 10⁻³", "0.523"],
    ["K", "Potassium", "39.098", "0.862", "0.758"],
    ["Ca", "Calcium", "40.078", "1.55", "0.624"],
    ["Sc", "Scandium", "44.956", "2.99", "0.569"],
    ["Ti", "Titanium", "47.867", "4.54", "0.523"],
    ["V", "Vanadium", "50.942", "6.11", "0.490"],
    ["Cr", "Chromium", "51.996", "7.19", "0.448"],
    ["Mn", "Manganese", "54.938", "7.44", "0.481"],
    ["Fe", "Iron", "55.845", "7.874", "0.447"],
    ["Co", "Cobalt", "58.933", "8.85", "0.423"],
    ["Ni", "Nickel", "58.693", "8.902", "0.444"],
    ["Cu", "Copper", "63.546", "8.96", "0.385"],
    ["Zn", "Zinc", "65.38", "7.133", "0.389"],
    ["Ga", "Gallium", "69.723", "5.907", "0.377"],
    ["Ge", "Germanium", "72.630", "5.323", "0.322"],
    ["As", "Arsenic", "74.922", "5.78", "0.331"],
    ["Se", "Selenium", "78.971", "4.79", "0.318"],
    ["Br", "Bromine", "79.904", "3.12 (liquid)", "0.293"],
    ["Kr", "Krypton", "83.798", "3.488 × 10⁻³", "0.247"],
    ["Rb", "Rubidium", "85.468", "1.532", "0.364"],
    ["Sr", "Strontium", "87.62", "2.54", "0.737"],
    ["Y", "Yttrium", "88.906", "4.469", "0.297"],
    ["Zr", "Zirconium", "91.222", "6.506", "0.276"],
    ["Nb", "Niobium", "92.906", "8.57", "0.264"],
    ["Mo", "Molybdenum", "95.95", "10.22", "0.251"],
    ["Tc", "Technetium", "—", "11.46", "0.209"],
    ["Ru", "Ruthenium", "101.07", "12.37", "0.239"],
    ["Rh", "Rhodium", "102.91", "12.41", "0.243"],
    ["Pd", "Palladium", "106.42", "12.02", "0.243"],
    ["Ag", "Silver", "107.87", "10.49", "0.234"],
    ["Cd", "Cadmium", "112.41", "8.65", "0.226"],
    ["In", "Indium", "114.82", "7.31", "0.233"],
    ["Sn", "Tin", "118.71", "7.2984", "0.226"],
    ["Sb", "Antimony", "121.76", "6.691", "0.205"],
    ["Te", "Tellurium", "127.60", "6.24", "0.201"],
    ["I", "Iodine", "126.90", "4.93", "0.218"],
    ["Xe", "Xenon", "131.29", "5.495 × 10⁻³", "0.159"],
    ["Cs", "Cesium", "132.91", "1.873", "0.243"],
    ["Ba", "Barium", "137.33", "3.594", "0.205"],
    ["La", "Lanthanum", "138.91", "6.189", "0.195"],
    ["Ce", "Cerium", "140.12", "6.768", "0.188"],
    ["Pr", "Praseodymium", "140.91", "6.773", "0.197"],
    ["Nd", "Neodymium", "144.24", "7.007", "0.188"],
    ["Pm", "Promethium", "—", "7.22", "—"],
    ["Sm", "Samarium", "150.36", "7.52", "0.197"],
    ["Eu", "Europium", "151.96", "5.243", "0.163"],
    ["Gd", "Gadolinium", "157.25", "7.90", "0.234"],
    ["Tb", "Terbium", "158.93", "8.229", "0.180"],
    ["Dy", "Dysprosium", "162.50", "8.55", "0.172"],
    ["Ho", "Holmium", "164.93", "8.79", "0.165"],
    ["Er", "Erbium", "167.26", "9.15", "0.167"],
    ["Tm", "Thulium", "168.93", "9.32", "0.159"],
    ["Yb", "Ytterbium", "173.05", "6.965", "0.155"],
    ["Lu", "Lutetium", "174.97", "9.849", "0.155"],
    ["Hf", "Hafnium", "178.49", "13.31", "0.144"],
    ["Ta", "Tantalum", "180.95", "16.6", "0.138"],
    ["W", "Tungsten", "183.84", "19.3", "0.134"],
    ["Re", "Rhenium", "186.21", "21.02", "0.134"],
    ["Os", "Osmium", "190.23", "22.59", "0.130"],
    ["Ir", "Iridium", "192.22", "22.5", "0.130"],
    ["Pt", "Platinum", "195.08", "21.45", "0.134"],
    ["Au", "Gold", "196.97", "19.32", "0.131"],
    ["Hg", "Mercury", "200.59", "13.55", "0.138"],
    ["Tl", "Thallium", "204.38", "11.85", "0.130"],
    ["Pb", "Lead", "207.2", "11.35", "0.129"],
    ["Bi", "Bismuth", "208.98", "9.747", "0.122"],
    ["Po", "Polonium", "—", "9.32", "—"],
    ["At", "Astatine", "—", "—", "—"],
    ["Rn", "Radon", "—", "9.96 × 10⁻³ (0 °C)", "0.092"],
    ["Fr", "Francium", "—", "—", "—"],
    ["Ra", "Radium", "—", "5.0", "—"],
    ["Ac", "Actinium", "—", "10.06", "0.092"],
    ["Th", "Thorium", "232.04", "11.72", "0.117"],
    ["Pa", "Protactinium", "231.04", "15.37 (estimated)", "—"],
    ["U", "Uranium", "238.03", "18.95", "0.117"],
    ["Np", "Neptunium", "—", "20.25", "—"],
    ["Pu", "Plutonium", "—", "19.8", "0.130"],
    ["Am", "Americium", "—", "13.67", "—"],
    ["Cm", "Curium", "—", "13.3", "—"],
    ["Bk", "Berkelium", "—", "14.79", "—"],
    ["Cf", "Californium", "—", "—", "—"],
    ["Es", "Einsteinium", "—", "—", "—"],
    ["Fm", "Fermium", "—", "—", "—"],
    ["Md", "Mendelevium", "—", "—", "—"],
    ["No", "Nobelium", "—", "—", "—"],
    ["Lr", "Lawrencium", "—", "—", "—"],
    ["Rf", "Rutherfordium", "—", "—", "—"],
    ["Db", "Dubnium", "—", "—", "—"],
    ["Sg", "Seaborgium", "—", "—", "—"],
    ["Bh", "Bohrium", "—", "—", "—"],
    ["Hs", "Hassium", "—", "—", "—"],
    ["Mt", "Meitnerium", "—", "—", "—"],
    ["Ds", "Darmstadtium", "—", "—", "—"],
    ["Rg", "Roentgenium", "—", "—", "—"],
    ["Cn", "Copernicium", "—", "—", "—"],
    ["Nh", "Nihonium", "—", "—", "—"],
    ["Fl", "Flerovium", "—", "—", "—"],
    ["Mc", "Moscovium", "—", "—", "—"],
    ["Lv", "Livermorium", "—", "—", "—"],
    ["Ts", "Tennessine", "—", "—", "—"],
    ["Og", "Oganesson", "—", "—", "—"]
  ];
  // Base unit = (input + offset) × scale. Difference scales have no offset.
  const e=1.602176634e-19,day=86400,year=365.25*day,au=149597870700,lb=.45359237,g=9.80665;
  const dimensions=[
    ['Length',[
      ['m',1],['cm',.01],['mm',.001],['µm',1e-6],['nm',1e-9],['pm',1e-12],['fm',1e-15],['Å',1e-10],
      ['km',1e3],['in',.0254],['ft',.3048],['yd',.9144],['mi',1609.344],['AU',au],['ly',299792458*year],
      ['pc',648000/Math.PI*au],['Mpc',1e6*648000/Math.PI*au]
    ]],
    ['Area',[['m²',1],['cm²',1e-4],['mm²',1e-6],['km²',1e6],['ha',1e4],['ft²',.3048**2],['in²',.0254**2],['mi²',1609.344**2],['barn',1e-28]]],
    ['Volume',[['m³',1],['L',1e-3],['mL',1e-6],['cm³',1e-6],['mm³',1e-9],['ft³',.3048**3],['in³',.0254**3],['US gal',231*.0254**3],['UK gal',.00454609]]],
    ['Mass',[['kg',1],['g',1e-3],['mg',1e-6],['µg',1e-9],['t',1e3],['oz',lb/16],['lb',lb],['u',1.66053906892e-27],['MeV/c²',1e6*e/299792458**2]]],
    ['Density',[['kg/m³',1],['g/cm³',1000],['g/mL',1000],['g/L',1],['lb/ft³',lb/.3048**3]]],
    ['Time',[['s',1],['min',60],['h',3600],['d',day],['year',year],['ms',1e-3],['µs',1e-6],['ns',1e-9],['ps',1e-12],['fs',1e-15]]],
    ['Speed',[['m/s',1],['km/h',1/3.6],['km/s',1000],['cm/s',.01],['ft/s',.3048],['mph',1609.344/3600],['knot',1852/3600],['c',299792458]]],
    ['Acceleration',[['m/s²',1],['g₀',g],['cm/s²',.01],['ft/s²',.3048]]],
    ['Angle',[['rad',1],['°',Math.PI/180],['rev',2*Math.PI],['arcmin',Math.PI/10800],['arcsec',Math.PI/648000]]],
    ['Rotation rate',[['rad/s',1],['rev/min',Math.PI/30],['rev/s',2*Math.PI],['°/s',Math.PI/180]]],
    ['Frequency',[['Hz',1],['kHz',1e3],['MHz',1e6],['GHz',1e9],['THz',1e12]]],
    ['Force',[['N',1],['kN',1e3],['dyn',1e-5],['lbf',lb*g],['kgf',g]]],
    ['Pressure',[['Pa',1],['atm',101325],['kPa',1e3],['MPa',1e6],['bar',1e5],['mbar',100],['torr',101325/760],['psi',lb*g/.0254**2]]],
    ['Energy',[['J',1],['kJ',1e3],['MJ',1e6],['erg',1e-7],['Wh',3600],['kWh',3.6e6],['cal',4.184],['kcal',4184],['eV',e],['keV',1e3*e],['MeV',1e6*e],['GeV',1e9*e],['TeV',1e12*e],['ft lbf',.3048*lb*g]]],
    ['Power',[['W',1],['kW',1e3],['MW',1e6],['hp',550*.3048*lb*g],['kcal/h',4184/3600]]],
    ['Temperature',[['K',1],['°C',1,273.15],['°F',5/9,459.67]]],
    ['Temperature difference',[['K',1],['°C',1],['°F',5/9]]],
    ['Charge',[['C',1],['mC',1e-3],['µC',1e-6],['nC',1e-9],['pC',1e-12],['e',e],['A h',3600],['mA h',3.6]]],
    ['Electric current',[['A',1],['mA',1e-3],['µA',1e-6],['nA',1e-9]]],
    ['Potential difference',[['V',1],['mV',1e-3],['µV',1e-6],['kV',1e3],['MV',1e6]]],
    ['Resistance',[['Ω',1],['kΩ',1e3],['MΩ',1e6],['mΩ',1e-3]]],
    ['Capacitance',[['F',1],['µF',1e-6],['nF',1e-9],['pF',1e-12],['mF',1e-3]]],
    ['Magnetic field',[['T',1],['G',1e-4],['mT',1e-3],['µT',1e-6],['nT',1e-9]]],
    ['Inductance',[['H',1],['mH',1e-3],['µH',1e-6],['nH',1e-9]]]
  ];
  function convert(value,from,to){
    const [,a,u=0]=from,[,b,v=0]=to;
    if(a===b&&u===v)return value;
    const x=(value+u)*(a/b);
    const result=x-v;
    return Math.abs(result)<4*Number.EPSILON*Math.abs(v)?0:result;
  }
  function pretty(value){
    if(value===0)return '0';
    const approx=+value.toPrecision(10);
    const rounded=Number.isFinite(approx)?approx:value;
    if(Math.abs(rounded)<1e-4||Math.abs(rounded)>=1e8){
      const [m,k]=rounded.toExponential().split('e');
      return m.replace('-','−')+' × 10<sup>'+Number(k).toString().replace('-','−')+'</sup>';
    }
    return rounded.toString().replace('-','−');
  }
  const notes=[
    'Use any value specified in the question first. These are convenient calculation values. Local gravity varies. The symbol u refers to the unified atomic mass unit.',
    'Prefixes are case sensitive. A millimeter is 10⁻³ m, so a square millimeter is 10⁻⁶ m². For mass, attach a single prefix to gram.',
    'Enter a number such as 2.4e−5. The converter carries the value through a common base unit. Results use up to ten significant digits.',
    'Use radians for the calculus formulas. In a definite integral, the upper and lower limits refer to the variable of integration.',
    'These rounded sizes, periods and distances follow the course. Use the given Hubble value only for problems that specify that model.',
    'Select an element or find its symbol, name or atomic number. The mass number of a particular isotope may differ from the atomic weight.'
  ];
  const sourceLink=(href,label)=>`<a href="${href}" target="_blank" rel="noreferrer">${label}</a>`;
  const nist=sourceLink('https://physics.nist.gov/cuu/pdf/all.pdf','NIST · CODATA 2022');
  const sources=[
    nist+' · Compare Appendix B, volume 1 p. 665 or volume 2 p. 831. The printed table predates the 2019 SI definitions.',
    sourceLink('https://www.bipm.org/en/measurement-units/si-base-units','BIPM · SI units')+' · '+sourceLink('https://www.bipm.org/en/measurement-units/si-prefixes','Prefixes')+' · Appendix A, volume 1 pp. 663–664 or volume 2 pp. 829–830.',
    sourceLink('https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors','NIST · Conversion factors')+' · Appendix D, volume 1 pp. 667–670 or volume 2 pp. 833–836.',
    'For more identities see Appendix E, volume 1 pp. 671–673 or volume 2 pp. 837–839.',
    'Appendix C, volume 1 p. 666 or volume 2 p. 832. Chapter 44 gives the expansion model.',
    sourceLink('https://ciaaw.org/abridged-atomic-weights.htm','CIAAW · Abridged atomic weights 2024')+' · Density and specific heat from Appendix F. See appendices F and G, volume 1 pp. 674–678 or volume 2 pp. 840–844.'
  ];
  const optional=['Length and time use the Julian year of 365.25 days.', 'The calorie is thermochemical, the horsepower mechanical and the pound a unit of mass. The pound-force uses standard gravity.'];
  const converterHints={
    Length:optional[0],Time:optional[0],Mass:optional[1],Energy:optional[1],Power:optional[1],Force:optional[1],
    Temperature:'Temperature readings use an offset. Choose Temperature difference for a rise or fall in temperature.',
    'Temperature difference':'Temperature intervals use scale factors only. A change of 1 °C equals a change of 1 K.',
    Area:'The length conversion factor is squared.',Volume:'The length conversion factor is cubed.',
    'Rotation rate':'Each revolution spans 2π radians.'
  };
  const asText=value=>String(value).normalize('NFKC').toLowerCase().replaceAll('µ','μ').replaceAll('−','-').trim();
  const plus=x=>x<0?' − '+pretty(-x):x>0?' + '+pretty(x):'';
  function converter(el){
    const makeOptions=labels=>labels.map((label,i)=>`<option value="${i}">${label}</option>`).join('');
    el.innerHTML=`<div class="fo-convert">
      <label>Quantity<select name="dimension">${makeOptions(dimensions.map(d=>d[0]))}</select></label>
      <label>Value<input name="amount" inputmode="text" autocomplete="off" spellcheck="false" maxlength="44" value="1"></label>
      <div class="fo-convert-row">
        <label>From<select name="from"></select></label>
        <button type="button" class="fo-swap" aria-label="Swap units">⇄</button>
        <label>To<select name="to"></select></label>
      </div>
      <output aria-live="polite" aria-label="Converted value"></output>
      <div class="fo-scale"></div>
      <p class="fo-ref-help"></p>
    </div>`;
    const [dimension,from,to]=el.querySelectorAll('select');
    const amount=el.querySelector('input'),result=el.querySelector('output'),scale=el.querySelector('.fo-scale');
    function update(){
      const [name,entries]=dimensions[+dimension.value];
      const u=entries[+from.value],v=entries[+to.value];
      const input=amount.value.trim().replaceAll('−','-');
      const valid=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(input);
      const value=Number(input),converted=convert(value,u,v);
      let error='';
      if(!valid)error='Enter a number or use e for a power of ten.';
      else if(!Number.isFinite(converted)||!Number.isFinite(value)||(value===0&&/[1-9]/.test(input.split(/e/i)[0])))error='This value is outside the calculator range.';
      else if(name==='Temperature'&&value+(u[2]||0)<0)error='The temperature is below absolute zero.';
      else if(value!==0&&converted===0&&name!=='Temperature')error='This value is too small to display.';
      result.innerHTML=error||pretty(converted)+' '+v[0];
      result.classList.toggle('fo-ref-error',!!error);
      amount.setAttribute('aria-invalid',!!error);
      scale.innerHTML=error?'':name==='Temperature'?
        `(${pretty(value)}${plus(u[2]||0)}) × ${pretty(u[1]/v[1])}${plus(-(v[2]||0))}`:
        `<span>${pretty(value)} ${u[0]}</span> × <span class="fo-ratio"><span>${pretty(u[1]/v[1])} ${v[0]}</span><span>1 ${u[0]}</span></span>`;
      el.querySelector('.fo-ref-help').textContent=converterHints[name]||'The ratio multiplies the starting value. The original units cancel.';
    }
    function populate(){
      const entries=dimensions[+dimension.value][1];
      from.innerHTML=to.innerHTML=makeOptions(entries.map(u=>u[0]));
      from.value='0';to.value='1';update();
    }
    dimension.addEventListener('change',populate);
    for(const x of [from,to,amount])x.addEventListener('input',update);
    el.querySelector('.fo-swap').addEventListener('click',()=>{
      const k=from.value;from.value=to.value;to.value=k;update();
    });
    populate();
  }

  let built=false;
  function init(panel){
    if(built)return;
    built=true;
    const tabs=panel.querySelector('.fo-ref-groups');
    const stage=panel.querySelector('.fo-ref-body');
    const filter=panel.querySelector('.fo-ref-find input');
    const help=panel.querySelector('.fo-ref-blurb');
    const hint=panel.querySelector('.fo-ref-source');
    const report=panel.querySelector('.fo-ref-status');
    const scroll=panel.querySelector('.fo-ref-scroll');
    tabs.innerHTML=groups.map((label,i)=>`<button type="button" data-group="${i}" aria-pressed="false">${label}</button>`).join('');
    const bodies=groups.map(()=>{
      const el=document.createElement('div');
      el.hidden=true;stage.append(el);
      return el;
    });
    let group=0,Z=1;
    const searches=groups.map(()=>'');
    const sourceSets=[constants,units,null,math,astronomy];
    function render(){
      const el=bodies[group],key=asText(filter.value);
      searches[group]=filter.value;
      scroll.scrollTop=0;
      const empty='<p class="fo-ref-empty">No matches in this section. Try a shorter name or symbol.</p>';
      if(group===2){
        if(!el.childElementCount)converter(el);
        return;
      }
      if(group===5){
        const matches=elements.map(([s,name],i)=>{
          const value=String(i+1);
          const alt=i===12?'aluminium':i===54?'caesium':'';
          const number=/^\d+$/.test(key);
          const rank=asText(s)===key||value===key||asText(name)===key?0:
            number?3:asText(name).startsWith(key)||asText(s).startsWith(key)||alt.startsWith(key)?1:
            asText(name).includes(key)||alt.includes(key)?2:3;
          return [i+1,rank];
        }).filter(t=>t[1]<3).sort((a,b)=>a[1]-b[1]);
        if(!matches.length){report.textContent='No elements found';el.innerHTML=empty;return;}
        if(!matches.some(([n,r])=>n===Z&&r===matches[0][1]))Z=matches[0][0];
        el.innerHTML=`<select class="fo-element-list" aria-label="Choose element">${matches.map(([n])=>{
          const [s,name]=elements[n-1];return `<option value="${n}">${n} · ${s} · ${name}</option>`;
        }).join('')}</select>
        <div class="fo-element-card"></div>
        <div class="fo-periodic" aria-label="Periodic table" role="group">${elements.map(([s,name],i)=>{
          const {row,col,block}=PhysicsElements.position(i+1);
          return `<button type="button" data-z="${i+1}" title="${i+1} · ${name}" aria-label="${i+1} ${name}" aria-pressed="false" tabindex="-1" class="fo-el-${block}" style="grid-row:${row};grid-column:${col}">${s}</button>`;
        }).join('')}</div>
        <p class="fo-ref-help">Density is in g/cm³ at 20 °C unless noted. Specific heat is in J/(g K) near 25 °C. Gas values refer to the usual molecular form at atmospheric pressure, with heat capacity at constant pressure. A dash means no value is used here. Values in parentheses indicate exceptions.</p>`;
        const list=el.querySelector('select'),card=el.querySelector('.fo-element-card'),grid=el.querySelector('.fo-periodic');
        function select(n){
          Z=n;
          const [sym,name,mass,density,heat]=elements[n-1];
          const {period,block}=PhysicsElements.position(n);
          list.value=String(n);
          report.textContent=n+' '+name;
          grid.querySelectorAll('button').forEach(b=>{
            const active=+b.dataset.z===Z;
            b.tabIndex=active?0:-1;b.setAttribute('aria-pressed',active);
          });
          card.innerHTML=`<div class="fo-el-name"><b>${sym}</b><div><strong>${name}</strong><span>Z = ${n} · Period ${period} · ${block} block</span></div></div>
            <dl>${[['Atomic weight',mass],['Density',density==='—'?density:density.replace(/( \(.*\))?$/, ' g/cm³$1')],['Specific heat',heat==='—'?heat:heat+' J/(g K)']].map(([label,value])=>
              `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
        }
        function choose(n){
          if(key){
            filter.value='';Z=n;render();
            el.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
          }else select(n);
        }
        list.addEventListener('change',()=>select(+list.value));
        grid.addEventListener('click',event=>{
          const b=event.target.closest('[data-z]');if(b)choose(+b.dataset.z);
        });
        grid.addEventListener('keydown',event=>{
          const inc={ArrowLeft:-1,ArrowRight:1,Home:1-Z,End:118-Z}[event.key];
          if(inc===undefined)return;
          event.preventDefault();choose(Math.min(118,Math.max(1,Z+inc)));
          el.querySelector('[aria-pressed="true"]')?.focus();
        });
        select(Z);return;
      }
      const tokens=key.split(/\s+/);
      let count=0;
      const output=sourceSets[group].map(([title,lines])=>{
        const visible=lines.filter(line=>{
          const text=asText(title+' '+line.join(' '));
          if(key.length===1&&group!==3){
            const sym=filter.value.trim().replaceAll('µ','μ');
            return line[0].replaceAll('µ','μ')===sym;
          }
          return tokens.every(k=>text.includes(k));
        });
        if(!visible.length)return '';
        count+=visible.length;
        const rows=visible.map(([s,t,value])=>{
          if(group===3){
            const math=katex.renderToString(value,{throwOnError:false,trust:false,strict:'ignore',displayMode:true});
            return `<div class="fo-rule"><dt>${s}<small>${t}</small></dt><dd>${math}</dd></div>`;
          }
          const symbol=({'Nₐ':'N<sub>A</sub>','kᵦ':'k<sub>B</sub>','μᵦ':'μ<sub>B</sub>','μₙ':'μ<sub>N</sub>','λ꜀':'λ<sub>C</sub>','mμc²':'m<sub>μ</sub>c²'})[s]||s;
          const val=title==='Prefixes'?'10<sup>'+value.split(' ')[1].replace('-','−')+'</sup>':value;
          return `<div><dt>${s?'<strong>'+symbol+'</strong>':''}${t}</dt><dd>${val}</dd></div>`;
        }).join('');
        return `<h3>${title}</h3><dl>${rows}</dl>`;
      }).join('');
      el.innerHTML=output||empty;
      report.textContent=count+' entr'+(count===1?'y':'ies');
    }
    function show(i){
      group=i;
      bodies.forEach((el,k)=>{el.hidden=k!==group;tabs.children[k].setAttribute('aria-pressed',k===group);});
      filter.value=searches[group];
      filter.closest('label').hidden=group===2;
      filter.placeholder=['Find a constant, e.g. Planck','Find a prefix or unit','','Find a rule, e.g. sine','Find a body or quantity','Name, symbol or atomic number'][group];
      report.textContent='';
      help.textContent=notes[i];
      hint.innerHTML=sources[i];
      render();
    }
    tabs.addEventListener('click',event=>{
      const tab=event.target.closest('button');
      if(tab)show(+tab.dataset.group);
    });
    filter.addEventListener('input',render);
    filter.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!event.isComposing){
        event.preventDefault();panel.close();
      }
    });
    show(0);
  }
  function open(){
    const panel=document.getElementById('fo-reference');
    init(panel);openDialog(panel);
  }
  return {open,convert,dimensions,elements,math,constants,prefixes,units};
})();
