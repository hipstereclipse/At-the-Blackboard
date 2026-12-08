// Quantity rows and setup equations from the four-page PHY 524 review.
const quantityRows = {
 "E": {
  "name": "Electric field",
  "meaning": "Force per test charge",
  "unit": "N/C = V/m",
  "page": 1,
  "symbol": "\\E",
  "forms": [
   "\\E=\\frac{\\mathbf F_e}{q}",
   "\\E=-\\nabla V",
   "\\E=\\frac{\\D-\\P}{\\epsilon_0}",
   "\\E=\\frac{\\D}{\\epsilon}\\ (\\mathrm{lin.})",
   "\\E=k_e\\int\\frac{\\hat{\\mathcal R}\\,dq'}{\\mathcal R^2}",
   "E_r=\\frac{Q_{\\rm enc}}{4\\pi\\epsilon_0r^2}\\ (\\mathrm{sph.})",
   "E_s=\\frac{\\lambda}{2\\pi\\epsilon s}\\ (\\mathrm{coax})",
   "\\E=-\\nabla V-\\partial_t\\mathbf A",
   "\\E_{\\rm self,in}=-\\frac{\\P}{2\\epsilon_0}\\ (4.13)",
   "\\E_{\\rm self,in}=-\\frac{\\P}{3\\epsilon_0}\\ (4.27)",
   "\\E_{\\rm in}=\\frac{2\\E_0}{k+1}\\ (4.22)",
   "\\E_{\\rm out}=\\frac{a^2[2(\\P\\cdot\\hat s)\\hat s-\\P]}{2\\epsilon_0s^2}\\ (4.13)",
   "\\E_{\\rm shell}=-\\frac{\\P}{\\epsilon_0}\\ (4.15)",
   "\\E_{4.24}=G[(1+2h_a)\\cos\\theta\\,\\hat r-(1-h_a)\\sin\\theta\\,\\hat\\theta]",
   "h_a=(\\frac{a}{r})^3"
  ]
 },
 "B": {
  "name": "Magnetic field",
  "meaning": "Field acting on moving charge",
  "unit": "T = N/(A·m)",
  "page": 1,
  "symbol": "\\B",
  "forms": [
   "\\B=\\nabla\\times\\mathbf A ",
   "\\B=\\mu_0(\\Hh+\\M)",
   "\\B=\\mu\\Hh\\ (\\mathrm{lin.})",
   "\\B=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\boldsymbol\\ell'\\times\\hat{\\mathcal R}}{\\mathcal R^2}",
   "B_\\phi=\\frac{\\mu_0 I_{\\rm enc}}{2\\pi s}\\ (\\mathrm{wire})",
   "B_z=\\frac{\\mu_0 IR^2}{2(R^2+z^2)^{\\frac{3}{2}}}\\ (\\mathrm{loop})",
   "B_{\\rm sol}=\\mu nI",
   "B_{\\rm tor}=\\frac{\\mu NI}{2\\pi s}",
   "\\B_{\\rm dip}=\\frac{\\mu_0[3(\\mathbf m\\!\\cdot\\!\\hat r)\\hat r-\\mathbf m]}{4\\pi r^3}",
   "B_{\\phi,\\rm in}=0\\ (\\mathrm{surface}\\ I),\\ \\frac{\\mu_0 Is^2}{2a^3}\\ (J\\propto s)\\ (5.14)",
   "B_y=-\\mu_0J\\,\\mathrm{sgn}(z)\\min(|z|,a)\\ (5.15)",
   "B_{\\rm gap}=\\mu_0\\sigma v\\ (5.18)",
   "B_{\\rm pair}=B_{\\rm loop}(z-\\frac{d}{2})+B_{\\rm loop}(z+\\frac{d}{2})",
   "B_{\\rm ctr}=\\frac{8\\mu_0I}{5\\sqrt5 R}\\ (5.50)"
  ]
 },
 "P": {
  "name": "Polarization",
  "meaning": "Electric dipole moment / volume",
  "unit": "C/m²",
  "page": 1,
  "symbol": "\\P",
  "forms": [
   "\\P=\\frac{\\sum_i\\mathbf p_i}{\\Delta\\mathcal V}",
   "\\P=N_v\\langle\\mathbf p\\rangle",
   "\\P=\\D-\\epsilon_0\\E",
   "\\P=\\epsilon_0\\chi_e\\E\\ (\\mathrm{lin.})",
   "\\P=(\\epsilon-\\epsilon_0)\\E\\ (\\mathrm{lin.})"
  ]
 },
 "D": {
  "name": "Electric displacement",
  "meaning": "Flux counts free charge",
  "unit": "C/m²",
  "page": 1,
  "symbol": "\\D",
  "forms": [
   "\\D=\\epsilon_0\\E+\\P",
   "\\D=\\epsilon\\E\\ (\\mathrm{lin.})",
   "D_r=\\frac{Q_{f,\\rm enc}}{4\\pi r^2}",
   "D_s=\\frac{\\lambda_f}{2\\pi s}",
   "D_x=\\frac{\\epsilon_0[V(0)-V(d)]}{d\\ln 2}\\quad (4.35,\\ k(x)=1+\\frac{x}{d})"
  ]
 },
 "I": {
  "name": "Current",
  "meaning": "Charge crossing / time",
  "unit": "A = C/s",
  "page": 1,
  "symbol": "I",
  "forms": [
   "I=\\frac{dq}{dt}",
   "I=\\int_S\\mathbf J\\cdot d\\mathbf a",
   "I=\\lambda v",
   "I=\\frac{V_R}{R}",
   "I_{\\rm ring}=\\frac{Q\\omega}{2\\pi}"
  ]
 },
 "J": {
  "name": "Volume current density",
  "meaning": "Current per cross section",
  "unit": "A/m²",
  "page": 1,
  "symbol": "\\mathbf J",
  "forms": [
   "\\mathbf J=\\rho\\mathbf v",
   "\\mathbf J=\\sum_i n_iq_i\\mathbf v_i",
   "\\mathbf J=\\sigma_c(\\E+\\mathbf u\\times\\B)",
   "J_{\\rm unif}=\\frac{I}{A}"
  ]
 },
 "K": {
  "name": "Sheet current density",
  "meaning": "Current per transverse width",
  "unit": "A/m",
  "page": 1,
  "symbol": "\\mathbf K",
  "forms": [
   "\\mathbf K=\\sigma\\mathbf v",
   "\\mathbf K=\\int\\mathbf J\\,dn",
   "K=\\frac{I}{w}\\ (\\mathrm{uniform})",
   "\\mathbf K_f=\\hat n\\times(\\Hh_2-\\Hh_1)"
  ]
 },
 "V": {
  "name": "Electric potential",
  "meaning": "Energy per test charge",
  "unit": "V = J/C",
  "page": 1,
  "symbol": "V",
  "forms": [
   "V=\\frac{U_q}{q}",
   "V=k_e\\int \\frac{dq'}{\\mathcal R}",
   "V_b-V_a=-\\int_a^b\\E\\cdot d\\boldsymbol\\ell",
   "V_{\\rm dip}=\\frac{k_e\\mathbf p\\cdot\\hat r}{r^2}",
   "V(0)=\\frac{\\rho_f R^2(2+\\frac{1}{k})}{6\\epsilon_0}\\ (4.20)",
   "V_{\\rm out}=\\frac{V_0 R}{r}\\ (4.40)",
   "V_{\\rm in,4.38}=\\frac{p\\cos\\theta}{4\\pi\\epsilon}[r^{-2}+\\frac{2(k-1)r}{(k+2)R^3}]",
   "V_{\\rm out,4.38}=\\frac{3p\\cos\\theta}{4\\pi\\epsilon_0(k+2)r^2}"
  ]
 },
 "q": {
  "name": "Charge",
  "meaning": "Particle or integrated source",
  "unit": "C",
  "page": 1,
  "symbol": "q,\\ Q",
  "forms": [
   "Q=\\int\\rho\\,d\\tau",
   "Q=\\int\\sigma\\,da",
   "Q=\\int\\lambda\\,d\\ell\\ \\text{(respective sources)}",
   "Q=C\\Delta V",
   "q_e=-e"
  ]
 },
 "mass": {
  "name": "Particle mass",
  "meaning": "Inertia of a carrier",
  "unit": "kg",
  "page": 1,
  "symbol": "m",
  "forms": [
   "m=\\frac{|q|Br_c}{v_\\perp}=\\frac{|q|B}{\\Omega_c}",
   "m=\\frac{p_{\\rm mech}}{v}\\ (\\mathrm{nonrel.})"
  ]
 },
 "moment": {
  "name": "Magnetic moment",
  "meaning": "Current × directed loop area",
  "unit": "A·m²",
  "page": 1,
  "symbol": "\\mathbf m",
  "forms": [
   "\\mathbf m=NI\\mathbf a",
   "\\mathbf m=\\tfrac12\\int\\mathbf r'\\times\\mathbf J\\,d\\tau'",
   "\\mathbf m=\\int\\M\\,d\\tau\\ \\text{(corresponding distributions)}",
   "\\mathbf m_{\\rm disk}=\\frac{QR^2\\boldsymbol\\omega}{4}",
   "\\mathbf m_{\\rm shell}=\\frac{QR^2\\boldsymbol\\omega}{3}\\ (5.39)",
   "\\mathbf m=\\gamma_g\\mathbf L_{\\rm mech}"
  ]
 },
 "sf": {
  "name": "Free surface charge",
  "meaning": "Free charge per area",
  "unit": "C/m²",
  "page": 1,
  "symbol": "\\sigma_f",
  "forms": [
   "\\sigma_f=\\frac{dQ_f}{da}",
   "\\sigma_f=D_{2n}-D_{1n}",
   "\\sigma_f=\\epsilon_2 E_{2n}-\\epsilon_1 E_{1n}\\ (\\mathrm{lin.})"
  ]
 },
 "sb": {
  "name": "Bound surface charge",
  "meaning": "Polarization ending at a face",
  "unit": "C/m²",
  "page": 1,
  "symbol": "\\sigma_b",
  "forms": [
   "\\sigma_b=\\P\\cdot\\hat n_{\\rm out}",
   "\\sigma_{b,\\rm int}=(\\P_1-\\P_2)\\cdot\\hat n",
   "(\\sigma_b(a),\\sigma_b(b))=(-\\frac{k_P}{a},\\frac{k_P}{b})\\ (4.15)"
  ]
 },
 "rho": {
  "name": "Volume charge",
  "meaning": "Charge per local volume",
  "unit": "C/m³",
  "page": 1,
  "symbol": "\\rho,\\rho_f",
  "forms": [
   "\\rho=\\frac{dQ}{d\\tau}",
   "\\rho=\\epsilon_0\\nabla\\cdot\\E",
   "\\rho=\\rho_f+\\rho_b",
   "\\rho_f=\\nabla\\cdot\\D=\\rho-\\rho_b"
  ]
 },
 "rb": {
  "name": "Bound volume charge",
  "meaning": "Bulk polarization charge",
  "unit": "C/m³",
  "page": 1,
  "symbol": "\\rho_b",
  "forms": [
   "\\rho_b=-\\nabla\\cdot\\P",
   "\\rho_b=-\\frac{k_P}{r^2}\\ (4.15)",
   "\\rho_b=-(1-\\frac{1}{k})q\\,\\delta^3(\\mathbf r)\\ (4.36)",
   "\\rho_b=-\\frac{D_xd}{(d+x)^2}",
   "\\sigma_b(0)=0",
   "\\sigma_b(d)=\\frac{D_x}{2}\\ (4.35)"
  ]
 },
 "sig": {
  "name": "Sheet / line charge",
  "meaning": "Charge per area / length",
  "unit": "C/m²; C/m",
  "page": 1,
  "symbol": "\\sigma,\\lambda",
  "forms": [
   "\\sigma=\\frac{dq}{da}=\\epsilon_0(E_{2n}-E_{1n})",
   "\\lambda=\\frac{dq}{d\\ell}",
   "\\lambda=\\frac{Q}{\\ell}\\ (\\mathrm{uniform})"
  ]
 },
 "alpha": {
  "name": "Polarizability",
  "meaning": "Induced moment / local field",
  "unit": "C·m²/V",
  "page": 1,
  "symbol": "\\alpha,\\alpha_{ij}",
  "forms": [
   "\\alpha=\\frac{p_{\\rm ind}}{E_{\\rm loc}}",
   "\\alpha=\\frac{3\\epsilon_0(k-1)}{N_v(k+2)}",
   "\\alpha_{\\rm cloud}=4\\pi\\epsilon_0a^3"
  ]
 },
 "p": {
  "name": "Electric dipole",
  "meaning": "Charge × separation (− to +)",
  "unit": "C·m",
  "page": 1,
  "symbol": "\\mathbf p",
  "forms": [
   "\\mathbf p=q\\mathbf d",
   "\\mathbf p=\\int\\mathbf r'\\,dq'",
   "\\mathbf p=\\int\\P\\,d\\tau",
   "\\mathbf p_{\\rm ind}=\\alpha\\E_{\\rm loc}",
   "p_i=\\sum_j\\alpha_{ij}E_{{\\rm loc},j}"
  ]
 },
 "F": {
  "name": "Force",
  "meaning": "Net push on charge or dipole",
  "unit": "N",
  "page": 1,
  "symbol": "\\mathbf F",
  "forms": [
   "\\mathbf F=\\frac{d\\mathbf p_{\\rm mech}}{dt}=q(\\E+\\mathbf v\\times\\B)",
   "\\mathbf F_{\\rm wire}=I\\int d\\boldsymbol\\ell\\times\\B_{\\rm ext}",
   "F_x>0\\ (4.30,\\ \\mathrm{wider\\ gap})",
   "\\mathbf F_p=(\\mathbf p\\cdot\\nabla)\\E=\\nabla(\\mathbf p\\cdot\\E)\\ (\\mathrm{static,\\ fixed}\\ \\mathbf p)",
   "\\mathbf F_{\\rm ind}=\\tfrac\\alpha2\\nabla E^2",
   "\\mathbf F_m=\\nabla(\\mathbf m\\cdot\\B)"
  ]
 },
 "U": {
  "name": "Energy / work",
  "meaning": "Stored energy or applied work",
  "unit": "J",
  "page": 1,
  "symbol": "U,W",
  "forms": [
   "U_q=qV",
   "U_p=-\\mathbf p\\cdot\\E",
   "U_{\\rm ind}=-\\frac{\\alpha E^2}{2}",
   "U_m=-\\mathbf m\\cdot\\B",
   "W=\\int\\mathbf F_{\\rm ext}\\cdot d\\boldsymbol\\ell",
   "U_C=\\frac{Q^2}{2C}=\\frac{C(\\Delta V)^2}{2}",
   "U_L=\\frac{LI^2}{2}",
   "W_E=\\tfrac12\\int\\E\\cdot\\D\\,d\\tau\\ (\\mathrm{reversible\\ linear})",
   "W_{4.26}=\\frac{Q^2}{8\\pi}[\\epsilon^{-1}(a^{-1}-b^{-1})+(\\epsilon_0 b)^{-1}]",
   "W_{\\rm field,4.27}=\\frac{2\\pi P^2R^3}{9\\epsilon_0}",
   "W_{ED}=0\\ (4.27)"
  ]
 },
 "density": {
  "name": "Energy density",
  "meaning": "Energy per local volume",
  "unit": "J/m³",
  "page": 1,
  "symbol": "u_E,u_B",
  "forms": [
   "u_E=\\frac{\\epsilon_0 E^2}{2}\\ (\\mathrm{field})",
   "u_E=\\frac{\\E\\cdot\\D}{2}",
   "u_B=\\frac{\\B\\cdot\\Hh}{2}\\ (\\mathrm{reversible\\ linear})"
  ]
 },
 "eps": {
  "name": "Permittivity",
  "meaning": "Vacuum / material response",
  "unit": "F/m",
  "page": 1,
  "symbol": "\\epsilon_0,\\epsilon",
  "forms": [
   "\\epsilon_0\\simeq8.854\\times10^{-12}",
   "\\epsilon=\\epsilon_0(1+\\chi_e)=k\\epsilon_0=\\frac{D}{E}\\ (\\mathrm{lin.})"
  ]
 },
 "chi": {
  "name": "Electric susceptibility / k",
  "meaning": "Response / relative permittivity",
  "unit": "1",
  "page": 1,
  "symbol": "\\chi_e,\\epsilon_r",
  "forms": [
   "\\chi_e=\\frac{P}{\\epsilon_0E}",
   "\\chi_e=k-1",
   "k=\\epsilon_r=\\frac{\\epsilon}{\\epsilon_0}",
   "\\frac{k-1}{k+2}=\\frac{N_v\\alpha}{3\\epsilon_0}"
  ]
 },
 "C": {
  "name": "Capacitance",
  "meaning": "Charge per potential drop",
  "unit": "F; F/m",
  "page": 1,
  "symbol": "C,C'",
  "forms": [
   "C=\\frac{Q}{\\Delta V}",
   "C=\\frac{\\epsilon A}{d}\\ (\\mathrm{plates})",
   "C'=\\frac{C}{\\ell}=\\frac{2\\pi\\epsilon_0}{\\ln(\\frac{b}{a})+k^{-1}\\ln(\\frac{c}{b})}\\ (4.21)"
  ]
 },
 "local": {
  "name": "Local / applied field",
  "meaning": "At atom / imposed externally",
  "unit": "V/m",
  "page": 1,
  "symbol": "\\E_{\\rm loc},\\E_0",
  "forms": [
   "\\E_{\\rm loc}=\\E+\\frac{\\P}{3\\epsilon_0}\\ (4.42)",
   "\\E_{\\rm in}=\\frac{3\\E_0}{k+2}\\ \\text{(linear sphere in vacuum)}"
  ]
 },
 "Qf": {
  "name": "Free / bound charge",
  "meaning": "Enclosed source totals",
  "unit": "C",
  "page": 1,
  "symbol": "Q_f,Q_b",
  "forms": [
   "Q_{f,\\rm enc}=\\oint\\D\\cdot d\\mathbf a",
   "Q_b=\\int\\rho_b d\\tau+\\oint\\sigma_b da",
   "Q_{b,\\rm surf}=(1-\\frac{1}{k})q\\ (4.36)"
  ]
 },
 "stress": {
  "name": "Force per area",
  "meaning": "Pressure on moving top plate",
  "unit": "Pa = N/m²",
  "page": 2,
  "symbol": "\\frac{F}{A}",
  "forms": [
   "f_{B,z}=+\\frac{\\mu_0\\sigma^2 v^2}{2}",
   "f_{E,z}=-\\frac{\\sigma^2}{2\\epsilon_0}",
   "|\\frac{f_B}{f_E}|=\\frac{v^2}{c^2}\\ (5.18,\\ +z\\ \\mathrm{up})"
  ]
 },
 "v": {
  "name": "Velocity",
  "meaning": "Particle / circuit motion",
  "unit": "m/s",
  "page": 2,
  "symbol": "\\mathbf v,\\mathbf u",
  "forms": [
   "\\mathbf v=\\frac{d\\mathbf r}{dt}=\\dot s\\hat s+s\\dot\\phi\\hat\\phi+\\dot z\\hat z",
   "\\mathbf u_{\\rm rot}=\\boldsymbol\\omega\\times\\mathbf r",
   "v_{\\rm selector}=\\frac{E}{B}"
  ]
 },
 "drift": {
  "name": "Drift velocity",
  "meaning": "Mean carrier / orbit drift",
  "unit": "m/s",
  "page": 2,
  "symbol": "\\mathbf v_d",
  "forms": [
   "\\mathbf v_d=\\frac{\\mathbf J}{n_q q}",
   "\\langle v_x\\rangle=\\frac{\\mathrm{sgn}(q)v\\sin\\theta}{\\theta}\\ (5.16)",
   "\\E_H=-\\mathbf v_d\\times\\B"
  ]
 },
 "acc": {
  "name": "Acceleration",
  "meaning": "Velocity change per time",
  "unit": "m/s²",
  "page": 2,
  "symbol": "\\mathbf a",
  "forms": [
   "\\mathbf a=\\frac{d\\mathbf v}{dt}=\\frac{\\mathbf F}{m}",
   "a_{\\rm cent}=\\frac{v_\\perp^2}{r_c}",
   "a_s=\\ddot s-s\\dot\\phi^2",
   "a_\\phi=s\\ddot\\phi+2\\dot s\\dot\\phi"
  ]
 },
 "pm": {
  "name": "Linear momentum",
  "meaning": "Mass times velocity",
  "unit": "kg·m/s",
  "page": 2,
  "symbol": "\\mathbf p_{\\rm mech}",
  "forms": [
   "\\mathbf p_{\\rm mech}=m\\mathbf v",
   "p_{z,\\rm can}=m\\dot z+qA_z\\quad\\text{(wire, axial symmetry)}"
  ]
 },
 "ang": {
  "name": "Angular momentum / inertia",
  "meaning": "Rotation about an axis",
  "unit": "J·s; kg·m²",
  "page": 2,
  "symbol": "\\mathbf L,I_z",
  "forms": [
   "\\mathbf L=\\mathbf r\\times\\mathbf p_{\\rm mech}",
   "L_z=I_z\\omega",
   "I_z=\\int s^2dm=MR^2\\ (\\mathrm{ring}),\\ \\frac{2MR^2}{5}\\ (\\mathrm{solid\\ sphere})"
  ]
 },
 "omega": {
  "name": "Angular / cyclotron rate",
  "meaning": "Angle swept per time",
  "unit": "rad/s",
  "page": 2,
  "symbol": "\\omega,\\Omega_c",
  "forms": [
   "\\omega=\\frac{d\\phi}{dt}=\\frac{2\\pi}{T}",
   "\\Omega_c=\\frac{|q|B}{m}=\\frac{v_\\perp}{r_c}"
  ]
 },
 "period": {
  "name": "Period / frequency",
  "meaning": "Time per turn / turns per time",
  "unit": "s; Hz",
  "page": 2,
  "symbol": "T,\\nu",
  "forms": [
   "T=\\frac{2\\pi}{|\\omega|}",
   "T=\\frac{1}{\\nu}",
   "T_c=\\frac{2\\pi m}{|q|B}",
   "\\nu=\\frac{|\\omega|}{2\\pi}"
  ]
 },
 "rc": {
  "name": "Orbit radius",
  "meaning": "Radius in a uniform B",
  "unit": "m",
  "page": 2,
  "symbol": "r_c",
  "forms": [
   "r_c=\\frac{mv_\\perp}{|q|B}",
   "r_c=\\frac{v_\\perp}{\\Omega_c}",
   "r_c=\\frac{v_\\perp T_c}{2\\pi}"
  ]
 },
 "r": {
  "name": "Radial / axial position",
  "meaning": "From origin / axis / axial height",
  "unit": "m",
  "page": 2,
  "symbol": "r,s,z",
  "forms": [
   "r=\\sqrt{x^2+y^2+z^2}",
   "s=\\sqrt{x^2+y^2}",
   "s=r\\sin\\theta",
   "z=r\\cos\\theta"
  ]
 },
 "xyz": {
  "name": "Cartesian position",
  "meaning": "Projections on fixed axes",
  "unit": "m",
  "page": 2,
  "symbol": "x,y,z",
  "forms": [
   "x=s\\cos\\phi=r\\sin\\theta\\cos\\phi",
   "y=s\\sin\\phi=r\\sin\\theta\\sin\\phi",
   "z=\\mathbf r\\cdot\\hat z"
  ]
 },
 "geom": {
  "name": "Radii, gap, length",
  "meaning": "Boundaries set by geometry",
  "unit": "m",
  "page": 1,
  "symbol": "a,b,c,R,d,\\ell",
  "forms": [
   "d=|\\mathbf r_2-\\mathbf r_1|",
   "\\ell=\\int d\\ell",
   "d_{\\rm Helmholtz}=R\\ (5.50)",
   "a=\\sqrt{\\frac{A_{\\rm disk}}{\\pi}}"
  ]
 },
 "angle": {
  "name": "Angles",
  "meaning": "Polar, azimuthal, relative",
  "unit": "rad",
  "page": 2,
  "symbol": "\\theta,\\phi,\\psi",
  "forms": [
   "\\theta=\\cos^{-1}(\\frac{z}{r})",
   "\\phi=\\operatorname{atan2}(y,x)",
   "\\psi=\\cos^{-1}(\\hat a\\cdot\\hat b)"
  ]
 },
 "area": {
  "name": "Area / vector area",
  "meaning": "Surface size and normal",
  "unit": "m²",
  "page": 2,
  "symbol": "A,\\mathbf a",
  "forms": [
   "\\mathbf a=A\\hat n\\ (\\mathrm{flat})",
   "A_{\\rm disk}=\\pi R^2",
   "A_{\\rm sphere}=4\\pi R^2",
   "A_{\\rm side}=2\\pi s\\ell"
  ]
 },
 "vol": {
  "name": "Volume",
  "meaning": "Extent of a source region",
  "unit": "m³",
  "page": 2,
  "symbol": "\\mathcal V",
  "forms": [
   "\\mathcal V=\\int d\\tau",
   "\\mathcal V_{\\rm sphere}=\\frac{4\\pi R^3}{3}",
   "\\mathcal V_{\\rm cyl}=\\pi R^2\\ell"
  ]
 },
 "elements": {
  "name": "Integration elements",
  "meaning": "Volume, area, path increment",
  "unit": "m³; m²; m",
  "page": 2,
  "symbol": "d\\tau,da,d\\ell",
  "forms": [
   "d\\tau=dx\\,dy\\,dz=s\\,ds\\,d\\phi\\,dz=r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi",
   "da_{r}=r^2\\sin\\theta\\,d\\theta\\,d\\phi"
  ]
 },
 "dir": {
  "name": "Unit directions",
  "meaning": "Surface normal / radial direction",
  "unit": "1",
  "page": 2,
  "symbol": "\\hat n,\\hat r,\\hat s",
  "forms": [
   "\\hat n=\\frac{d\\mathbf a}{da}",
   "\\hat r=\\frac{\\mathbf r}{r}",
   "\\hat s=\\hat x\\cos\\phi+\\hat y\\sin\\phi",
   "\\hat\\phi=-\\hat x\\sin\\phi+\\hat y\\cos\\phi"
  ]
 },
 "num": {
  "name": "Number density",
  "meaning": "Dipoles / carriers per volume",
  "unit": "m⁻³",
  "page": 2,
  "symbol": "N_v,n_q",
  "forms": [
   "N_v=\\frac{dN_{\\rm atoms}}{d\\tau}=\\frac{P}{\\langle p_\\parallel\\rangle}",
   "n_q=\\frac{J_x}{qv_{d,x}}"
  ]
 },
 "delta": {
  "name": "Point-source delta",
  "meaning": "Unit weight at origin",
  "unit": "m⁻³",
  "page": 2,
  "symbol": "\\delta^3",
  "forms": [
   "\\delta^3(\\mathbf r)=\\frac{\\nabla\\cdot(\\frac{\\hat r}{r^2})}{4\\pi}",
   "\\rho_{\\rm point}=q\\delta^3(\\mathbf r)"
  ]
 },
 "wire": {
  "name": "Wire-motion constants",
  "meaning": "Signed velocity scale / orbit constant",
  "unit": "m/s; m²/s",
  "page": 2,
  "symbol": "\\kappa,h",
  "forms": [
   "\\kappa=\\frac{q\\mu_0I}{2\\pi m}",
   "h=s^2\\dot\\phi",
   "\\dot z=v_{z0}+\\kappa\\ln(\\frac{s}{s_0})",
   "\\dot s=\\pm\\sqrt{v_0^2-\\frac{h^2}{s^2}-\\dot z^2}\\ (5.41)"
  ]
 },
 "coef": {
  "name": "Dielectric factors",
  "meaning": "Shell field scale / ratios",
  "unit": "V/m; 1; 1",
  "page": 2,
  "symbol": "G,h_a,\\eta",
  "forms": [
   "G=\\frac{3E_0}{k+2+2(k-1)(\\frac{a}{b})^3}\\ (4.24)",
   "h_a=(\\frac{a}{r})^3",
   "\\eta=1-\\frac{1}{k}\\ (4.36)"
  ]
 },
 "kconst": {
  "name": "Frozen-shell coefficient",
  "meaning": "Sets radial polarization",
  "unit": "C/m",
  "page": 2,
  "symbol": "k_P",
  "forms": [
   "k_P=rP_r=-r^2\\rho_b=b\\sigma_b(b)=-a\\sigma_b(a)\\quad (4.15,\\ a<r<b\\ \\mathrm{for\\ bulk})"
  ]
 },
 "coeff": {
  "name": "Potential expansion coefficients",
  "meaning": "Multiply regular and decaying radial modes",
  "unit": "V/mˡ; V·mˡ⁺¹",
  "page": 1,
  "symbol": "A_l,B_l",
  "forms": [
   "A_1=-E_0\\ (\\text{imposed uniform far field})",
   "B_1=\\frac{p_{\\rm eff}}{4\\pi\\epsilon_0}\\ (\\text{exterior dipole})"
  ]
 },
 "small": {
  "name": "Speed, size, charge-sign factors",
  "meaning": "Dimensionless problem parameters",
  "unit": "1",
  "page": 2,
  "symbol": "\\beta,\\xi,\\eta_q",
  "forms": [
   "\\beta=\\frac{v}{c}",
   "\\xi=\\frac{R}{z}\\ (5.37)",
   "\\eta_q=\\mathrm{sgn}(q)\\ (5.16)"
  ]
 }
};
const setupForms = {
 "sph": "4\\pi r^2D_r=Q_{f,\\mathrm{enc}},\\quad Q_{f,\\mathrm{enc}}=\\rho_f\\,\\frac{4\\pi r^3}{3}\\ (r<R)",
 "sV": "V(0)=\\int_0^R\\frac{D_{\\rm in}}{\\epsilon}\\,dr+\\int_R^\\infty\\frac{D_{\\rm out}}{\\epsilon_0}\\,dr",
 "sW": "W=\\frac{1}{2}QV(a)",
 "coD": "2\\pi sL D_s=\\lambda L,\\qquad\\frac{C}{L}=\\frac{\\lambda}{V_a-V_c}",
 "coV": "V_a-V_c=\\int_a^b\\frac{D_s}{\\epsilon_0}\\,ds+\\int_b^c\\frac{D_s}{\\epsilon}\\,ds",
 "pol": "E_{\\rm in}=E_0-\\frac{P}{2\\epsilon_0},\\qquad P=\\epsilon_0\\chi_e E_{\\rm in}",
 "shell": "V_{\\rm shell}=\\left(Ar+\\frac{B}{r^2}\\right)\\cos\\theta",
 "wire": "2\\pi s B_\\phi=\\mu_0I_{\\rm enc}",
 "wireI": "I_{\\rm enc}=2\\pi\\int_0^s J_z(s^{\\prime})\\,s^{\\prime}\\,ds^{\\prime}\\quad(s<a)",
 "slab": "2\\ell\\,|B_y|=\\mu_0 J\\,[2\\ell\\min(z,a)]\\quad (z>0)",
 "slabdir": "B_y(z>0)=-\\mu_0J\\min(z,a),\\quad B_y(-z)=-B_y(z)",
 "plate": "K=\\sigma v,\\quad B_{\\rm gap}=\\mu_0K,\\quad B_{\\rm lower}=\\frac{\\mu_0K}{2}",
 "force": "\\frac{\\mathbf F_m}{A}=\\mathbf K_{\\rm top}\\times\\mathbf B_{\\rm lower},\\qquad\\frac{|F_e|}{A}=\\frac{\\sigma^2}{2\\epsilon_0}",
 "ring": "dI=\\frac{\\omega\\,dq}{2\\pi},\\qquad dm_z=\\pi s^2\\,dI",
 "disk": "dq=2\\pi\\sigma s\\,ds,\\qquad 0\\leq s\\leq R",
 "band": "dq=2\\pi\\sigma R^2\\sin\\theta\\,d\\theta,\\quad s=R\\sin\\theta",
 "coil": "b(u)=\\frac{\\mu_0 I R^2}{2(R^2+u^2)^{\\frac{3}{2}}},\\quad m_z=I\\pi R^2",
 "pair": "B_z(z)=b\\!\\left(z-\\frac d2\\right)+b\\!\\left(z+\\frac d2\\right)",
 "comp": "E_r=-\\frac{\\partial V}{\\partial r},\\qquad E_\\theta=-\\frac{1}{r}\\frac{\\partial V}{\\partial \\theta}",
 "uniform": "\\rho_b=0,\\quad\\sigma_b=\\P\\cdot\\hat n,\\quad \\E_{\\rm sphere}=-\\frac{\\P}{3\\epsilon_0}",
 "ucyl": "\\E_{\\rm cyl}=-\\frac{\\P}{2\\epsilon_0},\\qquad \\E_{\\rm loc}=\\E+\\frac{\\P}{3\\epsilon_0}",
 "source": "\\P=\\frac{k}{r}\\hat r,\\quad \\rho_b=-\\frac{1}{r^2}\\frac{d}{dr}(r^2P_r)=-\\frac{k}{r^2}",
 "sides": "\\sigma_b(a)=-\\frac{k}{a},\\qquad \\sigma_b(b)=+\\frac{k}{b}",
 "potential": "U=-\\mathbf p\\cdot\\E=pE,\\quad F_x=-\\frac{dU}{dx}",
 "grade": "k(x)=1+\\frac{x}{d},\\quad E_x=\\frac{D_x}{\\epsilon_0 k(x)}",
 "gradeV": "V(0)-V(d)=\\int_0^d E_x\\,dx,\\qquad \\rho_b=-\\frac{dP_x}{dx}",
 "centralQ": "4\\pi r^2 D_r=q,\\qquad E_r=\\frac{D_r}{\\epsilon(r)}",
 "centralp": "V_{\\rm in}=\\left(\\frac{p}{4\\pi\\epsilon r^2}+Ar\\right)\\cos\\theta,\\quad V_{\\rm out}=\\frac{C\\cos\\theta}{r^2}",
 "seam": "V_{\\rm out}=\\frac{V_0R}{r},\\quad E_r(R)=\\frac{V_0}{R},\\quad E_z(z=0)=0\\ (r>R)",
 "seamQ": "\\sigma_{f,\\rm top}=\\epsilon_0 E_r,\\quad\\sigma_{f,\\rm bottom}=\\epsilon E_r",
 "arc": "B_0=\\frac{\\mu_0K}{2},\\quad r_c=\\frac{mv}{|q|B_0},\\quad\\Omega=\\frac{|q|B_0}{m}",
 "drift": "\\Delta x=2r_c,\\quad\\Delta t=\\frac{\\pi}{\\Omega},\\quad\\langle v_x\\rangle=\\frac{2v}{\\pi}",
 "wB": "B_\\phi=\\frac{\\mu_0 I}{2\\pi s},\\quad F_s=-q v_z B_\\phi,\\quad F_z=q v_s B_\\phi",
 "const": "F_\\phi=0\\ \\Rightarrow\\ s^2\\dot\\phi=\\mathrm{const},\\qquad\\mathbf F\\cdot\\mathbf v=0",
 "uExtra": "W_E=\\frac{\\epsilon_0}{2}\\int_{\\rm all} E^2\\,d\\tau,\\qquad \\mathbf P=N\\alpha\\mathbf E_{\\rm loc}",
 "helix": "|F_s|=\\frac{mv_\\phi^2}{s}\\quad(F_s<0)"
};
