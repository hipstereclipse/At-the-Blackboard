"use strict";
// One entry per recorded sentence. Symbols joined by + share the spotlight.
// @ gives the new position in the lesson's construction, in the units used by its drawing.
const lectureFigures = {
 "4.20": {
  vars:{"R":"ball radius","r":"probe radius","Q":"total free charge","ρ":"free charge per volume","D":"radial electric displacement field","E":"electric field at probe","V":"electric potential"},
  cues:[
   "R@1.15 Q ρ r E E Q r@0.5",
   "r@0.5 r r D+Q D D",
   "r@0.5 r Q ρ Q E",
   "r@0.5 ρ r R ρ+Q D E V",
   "ρ@1 r@0.333 r Q Q r Q Q"
  ]
 },
 "4.36": {
  vars:{"q":"free bead charge","P":"polarization","δ":"test sphere radius","R":"material radius","εᵣ":"relative permittivity","σᵦ":"bound charge per surface area","E":"electric field"},
  cues:["P@0.65 P q σᵦ δ@0.35","q@0.6 P P σᵦ δ@0.35","δ@0.7 δ@0.35 P P δ","q@0.65 q εᵣ P δ@0.28 P+δ","εᵣ@0.55 E q q P σᵦ@1.18"]
 },
 "4.24": {
  vars:{"a":"metal radius","b":"coating radius","E₀":"applied field","θ":"angle from the field axis","r":"probe radius","V":"voltage at probe","Eθ":"field along the meridian"},
  cues:["a@0 E₀ Eθ V@1","V@0 Eθ V@1 E₀ V","θ@0 V@1 V r@1.4 Eθ@2","V@0 a b b r@1.4 θ E₀ V Eθ@2","θ@1.25 V@1.6 Eθ r Eθ"]
 },
 "4.21": {
  vars:{"a":"inner conductor radius","b":"material boundary","c":"outer conductor radius","s":"probe radius","λ":"free charge per length","ε":"local permittivity","D":"radial electric displacement field","ΔV":"voltage drop"},
  cues:["a+c@0 λ ε@0.6 s@1","λ@0 s@0.2 D D D s+D@0.733333 D D+ε+ΔV","s@0.1 ε@0.7 λ ε ΔV@1","s@0 λ a b c s@0.5 ε@0.8 ΔV ΔV@1","a+b+c@0 ΔV@0.5 ε@0.8 ΔV ΔV@1 ΔV"]
 },
 "4.22": {
  vars:{"E₀":"applied field","P":"polarization","Eᵦ":"field of bound charge","Eᵢₙ":"net internal field","χ":"electric susceptibility"},
  cues:["E₀@0 Eᵦ P Eᵦ@1 Eᵢₙ Eᵢₙ","P@0.3 P@0.7 Eᵢₙ Eᵦ@1 P+Eᵢₙ","E₀@0 P@0.5 P P@1 Eᵦ Eᵢₙ","Eᵦ@1 E₀ Eᵢₙ P χ P+Eᵢₙ","E₀+χ@0 Eᵢₙ Eᵦ@1 Eᵦ Eᵢₙ Eᵢₙ"]
 },
 "4.26": {
  vars:{"Q":"free charge on metal","a":"metal radius","b":"coating radius","r":"shell radius","u":"energy per volume","W":"total stored energy","E":"electric field","D":"electric displacement"},
  cues:["Q@1 Q W u r@1.35","Q@0.5 Q Q@1 W u r@1.32","Q@1 r@1.35 E r@0.8 u","r@0.75 Q a b r@1.25 u u W","W@1 Q@2 E+D u W"]
 },
 "4.13": {
  vars:{"P":"frozen polarization","n":"outward unit normal","φ":"angle from P to normal","σᵦ":"surface bound charge density","Eᵢₙ":"internal electric field"},
  cues:["P@0 P n σᵦ φ@90","P@0 P P φ@60 Eᵢₙ","P@0 P n σᵦ φ@90 σᵦ","P@0 P n φ@60 σᵦ Eᵢₙ","n@0 σᵦ φ@60 σᵦ φ@90 σᵦ@150"]
 },
 "4.15": {
  vars:{"a":"inner wall radius","b":"outer wall radius","r":"test radius","P":"radial polarization","n":"normal out of material","k":"polarization strength","σᵦ":"bound charge per wall area","ρᵦ":"bound charge per bulk volume"},
  cues:["a+b@0 n n@1 ρᵦ@0.5","a+b@0 P n ρᵦ@0.6 σᵦ+ρᵦ","a@0 n n b+n@1 P σᵦ","n@0 a b r@0.5 k+P σᵦ ρᵦ σᵦ+ρᵦ","r@0.12 P@0.87 P ρᵦ ρᵦ"]
 },
 "4.27": {
  vars:{"P":"frozen polarization","R":"sphere radius","E":"field at test charge","D":"electric displacement","U":"field energy"},
  cues:["P@1 P P P U","P@1 U D P","E@0.6 E@1 U D P","P@1 P R E D U","P@1 P+E@2 U D"]
 },
 "4.30": {
  vars:{"p":"dipole moment","x":"position toward wide end","E":"local field","U":"dipole energy","Fₓ":"force along x"},
  cues:["p@0.25 x@0.6 E U@0.72 Fₓ","p@0.5 E p E@0.75 Fₓ U@0.35","p@0.7 x@0.62 p x@0.18 E U","U@0.22 p x@0.72 E U Fₓ","E@0.2 x@0.65 U E U@0.3 Fₓ"]
 },
 "4.35": {
  vars:{"d":"plate spacing","x":"slice position","εᵣ":"relative permittivity","Dₓ":"normal displacement","Pₓ":"polarization along x","ρᵦ":"bulk bound charge density"},
  cues:["Pₓ@0.18 εᵣ@0.65 x Pₓ ρᵦ","d@0.2 x@0.5 Dₓ εᵣ+Pₓ","x@0.4 Pₓ Pₓ ρᵦ Pₓ@0.91","x@0.2 d εᵣ@0.52 Dₓ Pₓ Pₓ@0.68 ρᵦ","Pₓ@0.5 Pₓ ρᵦ ρᵦ"]
 },
 "4.38": {
  vars:{"p":"central dipole moment","R":"dielectric radius","εᵣ":"relative permittivity","r":"probe distance","θ":"angle from dipole axis","pₑ":"effective exterior moment","V":"probe potential"},
  cues:["p@0.35 εᵣ@1.22 pₑ r@0.24","V@0.4 θ+r@1.28 p@0.3 R@1 V@0.3 pₑ@1.25","p@0.25 pₑ@1.35 pₑ p@0.28 R@1","r@0.4 p pₑ@1.32 R εᵣ r θ V@1","εᵣ@0.7 εᵣ R@1 pₑ@1.28 V"]
 },
 "4.40": {
  vars:{"R":"metal radius","V₀":"metal potential","r":"probe distance","ε":"permittivity below plane","E":"radial electric field","Dₙ":"normal displacement"},
  cues:["R@0.5 V₀ E V₀ E@0.9 Dₙ","V₀@0.3 V₀ R+Dₙ@0.8 V₀","r@0.35 r@0.75 E ε Dₙ Dₙ","V₀@0 R V₀ r@0.65 V₀+r ε Dₙ","ε@0.52 E Dₙ ε Dₙ Dₙ"]
 },
 "4.42": {
  vars:{"E":"averaged electric field","Eₗ":"local field at one atom","α":"atomic polarizability","p":"one atom’s dipole moment","N":"atoms per volume","P":"bulk polarization","εᵣ":"relative permittivity"},
  cues:["Eₗ@0 E Eₗ E+Eₗ P@1","E@0 Eₗ E+Eₗ Eₗ@1 P@0","Eₗ@0 P P P@1 Eₗ Eₗ","Eₗ@1 Eₗ α p N P εᵣ E+Eₗ","N@0.15 Eₗ N+P@0.3 Eₗ@0.85 P"]
 },
 "5.14": {
  vars:{"a":"wire radius","s":"counting radius","I":"total current","J":"current per area","k":"slope of J against radius","Iₑ":"enclosed current","B":"tangential magnetic field"},
  cues:["s@0.55 s Iₑ J s@0.8 B@1.16","I@0.7 B B B Iₑ J","s@0.38 s J@0.76 Iₑ Iₑ@1","Iₑ@0.4 J k+J a I s@0.6 Iₑ","J@1 J s@0.5 Iₑ B J"]
 },
 "5.15": {
  vars:{"J":"slab current density","z":"signed height","a":"slab half-thickness","L":"horizontal leg length","Bᵧ":"signed magnetic field","h":"height of upper leg"},
  cues:["J@0.45 J Bᵧ h@0.65","J@0.4 Bᵧ Bᵧ h h@0.8","z@0 J@0.45 J Bᵧ@0 z@0.4 Bᵧ z@0.8 z@1.35","h@0.48 J z a L h@1.25 Bᵧ","h@0.38 h@0.76 J Bᵧ h@1.1 J@1.38"]
 },
 "5.18": {
  vars:{"σ":"charge per plate area","v":"common plate speed","K":"signed sheet current","B₊":"upper sheet’s field","B₋":"lower sheet’s field","B":"combined magnetic field","Π":"magnetic force per area"},
  cues:["σ@0.4 v B B₊+B₋ Π@1","K@0.4 v v@0.6 K σ B₊+B₋","B@0.4 B B₋ Π B₋@1 B₊ Π","K@0.45 σ v K B₋@1 K+B₋ Π","B₊@1 B@1.18 B B₊ B₋ B₋"]
 },
 "5.16": {
  vars:{"q":"signed particle charge","m":"particle mass","v":"tangent velocity","B":"magnetic field","r":"arc radius","Δx":"drift displacement","Δt":"elapsed time"},
  cues:["v@0 B@0.9 Δx@1 v+B@1.2 Δx@2","v@0.05 v@0.4 r@0.7 B@1 v@1.55","v@0.82 v@1 B v@1.25 Δx@1.65 Δt@2","Δx@0 q m v B r@0.5 q Δx@1 Δt@2","r+v@0 Δt@1 Δx Δx+Δt@2 v"]
 },
 "5.37": {
  vars:{"I":"loop current","R":"loop radius","m":"magnetic moment","r":"observer distance","z":"axial coordinate","B":"axial field"},
  cues:["m@0.85 I@0.24 r@0.76 I@0.36 B","I@0.3 m m R+I m I r@1","z@0.3 I B B r@1 z B","m@0.3 I R m m r@0.72 z r+R","B@0.52 r@1 B r@0.12 r+R"]
 },
 "5.39": {
  vars:{"σ":"charge per surface area","R":"body radius","θ":"angle from spin axis","s":"orbit radius","ω":"angular speed","dq":"band charge","dI":"band current","dm":"band moment","A":"flat orbit area"},
  cues:["σ@55 ω dI A dm","dq@55 ω ω dI dm+A s","θ@18 ω@90 s@35 dq A","θ@45 σ R θ@60 s ω dq dI A dm","θ@30 s ω dI A+dm dq"]
 },
 "5.41": {
  vars:{"I":"wire current","s":"distance from wire","Bφ":"azimuthal field","q":"particle charge","m":"particle mass","φ̇":"angular speed","ż":"axial speed","Lz":"axial angular momentum"},
  cues:["Bφ@0.4 s@0.8 Lz Bφ Lz","Bφ@0.4 s@0.6 ż+φ̇ q Lz","Bφ@0.38 Bφ Lz s@0.76 φ̇","I@0.38 I s q m φ̇ ż ż+φ̇ Lz","s@0.4 Lz@0.8 φ̇ φ̇ φ̇+ż"]
 },
 "5.50": {
  vars:{"R":"coil radius","I":"common coil current","d":"coil separation","z":"probe offset","B":"on-axis magnetic field","κ":"midpoint curvature"},
  cues:["B@0.42 z κ κ d@1","B@0.65 z κ B I","z@0.5 z B κ d@1","κ@0.5 I R d z@1 B κ d@1","κ@0.5 z κ κ κ@1"]
 }
};
