"use strict";
// The three boards follow the recorded concept, physical picture and worked example.
const lectureBoards = {
  "4.20": [
    ["What crosses a closed surface?", "Enclosed free charge = ∮ D · d𝐚 = 4πr²Dᵣ for this concentric surface."],
    ["Shrink the counting surface", "Trace the dashed line. At uniform density every little volume inside counts equally. A point source contributes its whole charge as soon as the surface surrounds it."],
    ["Try it at one third of the radius", "r = R/3: volume fraction = (1/3)³. Equal density makes this the charge fraction too.\n\nFor the full problem, draw a line from infinity to the center and mark R on it. Convert D to E using the permittivity on each stretch, then add both voltage rises."]
  ],
  "4.36": [
    ["What polarization measures", "P is dipole moment per unit volume. Its SI unit is C/m², so its flux through a surface has the units of charge."],
    ["Follow the flux toward the bead", "If Pᵣ = C/r², a sphere of radius r passes 4πC. A sphere of radius r/2 passes 4πC too. An ordinary shell between them contains zero net bound charge."],
    ["Account for a disappearing shell", "For εᵣ = 2, E_in is half the vacuum field of q. Inside the dielectric, ε₀∮E · d𝐚 = q/2 measures total charge.\n\nLeave a little hole around r = 0 when you calculate −∇ · P in the bulk. Use −∮P · d𝐚 on a tiny sphere to inventory the hole, and P · n̂ at the outer wall to inventory the surface."]
  ],
  "4.24": [
    ["Why start from voltage?", "E = −∇V. A constant V along the metal surface gives zero tangential field there. Far away the applied field has V = −E₀z up to a constant."],
    ["Walk on the coating", "Near the equator, a step of angle Δθ spans a distance r Δθ. Divide the voltage change by that distance to measure the tangential field, including the minus sign."],
    ["Take a tiny angular step", "Eθ ≈ −ΔV/(r Δθ). A 0.2 V drop over 0.10 m gives +2 V/m along the walk.\n\nStart three columns for metal, coat and vacuum. The applied potential −E₀r cosθ selects the dipole mode. Its two radial terms are r and 1/r². At the outer interface match V and normal D. At the metal make V independent of θ."]
  ],
  "4.21": [
    ["Flux around a line of charge", "A length L encloses charge λL. Flux passes through curved area 2πsL. Both scale with L, so its arbitrary length drops out."],
    ["What a voltmeter adds", "Compare two vacuum intervals, a to 2a and 2a to 4a. The second is twice as wide but starts at half the field. Both give the same logarithm, ln 2."],
    ["Put numbers on the two drops", "For equal radius ratios and fixed λ, replacing vacuum by εᵣ = 3 divides that interval’s drop by three.\n\nLabel three radii a, b, c on one horizontal line. Put the material above each interval. Once their voltage drops are added, divide λ by that total to obtain capacitance per length."]
  ],
  "4.22": [
    ["The material feels its own field", "In a linear material P = ε₀χₑ E_in. Split the internal field into E_applied + E_bound before substituting."],
    ["Find a self-consistent guess", "If χₑ were zero, there would be no displaced charge and E_in would equal E₀. For χₑ > 0 the charges on the flanks reduce the field at the center."],
    ["Test a trial internal field", "Example: χₑ = 2 and E₀ = 4 V/m. Trial E_in = 2 V/m gives E_bound = −χₑE_in/2 = −2 V/m.\n\nDraw a forward arrow for E₀ and a backward arrow for the cylinder’s own field. Keep P as an unknown until you combine the material equation with the sum of those two arrows."]
  ],
  "4.26": [
    ["Count the work of charging", "At fixed geometry V rises in proportion to Q. The area under V versus Q is ½QV. Its local counterpart in a linear dielectric is u = ½ E · D."],
    ["Make two entries in the energy account", "Outside a sphere, u scales as 1/r⁴. A layer has volume 4πr² dr, so its energy scales as dr/r². Even the vacuum outside the coating contributes a finite amount."],
    ["Double the free charge", "Fixed geometry and linear material: Q → 2Q gives D → 2D, E → 2E, and u → 4u.\n\nDraw a thin shell of volume 4πr²dr. Write ½ EᵣDᵣ next to it, then mark the radii where the field or the permittivity changes. Each interval gets a separate energy integral."]
  ],
  "5.14": [
    ["A circular path around a current", "∮ B · dℓ = μ₀I_enc. Put the integration path through the point where you want the field. Current density J has units A/m²."],
    ["Count one ring at a time", "A thin ring has area 2πs ds. Compare rings of equal width at s and 2s. If J is proportional to s, their current contributions are in the ratio 1 to 4."],
    ["Calibrate with an easier wire", "Uniform J: at s = a/2, I_enc/I = 1/4 and B(s)/B(a) = (1/4)/(1/2) = 1/2.\n\nDraw a narrow ring inside your Ampèrian disk. Find its current from J times the ring area, add the rings, and require that at the wire’s surface their sum is the specified total I."]
  ],
  "5.15": [
    ["Build the slab out of sheets", "A sheet of thickness dz carries surface current dK = J dz. Its two field arrows are parallel to the sheet and perpendicular to its current."],
    ["Walk from the middle to the edge", "Take long rectangle edges of length L at heights ±h. For h < a the current through the rectangle is J(2hL). Sketch the extra area when h grows past a."],
    ["Count the layers that switch sides", "For 0 < h < a, raising a symmetric pair of edges from ±h to ±2h doubles the enclosed current if 2h ≤ a.\n\nDraw the rectangle in the yz plane. Point your thumb through it along +x. Mark both the traversal and the field on the upper and lower legs before taking a single dot product."]
  ],
  "5.18": [
    ["What charge crosses the line?", "A strip of width v Δt passes a line of length L. Its charge is σLv Δt. Divide by L Δt to obtain the signed surface current along the motion."],
    ["A compass and a force probe", "One infinite current sheet produces field magnitude μ₀|K|/2 on each side. Label each field arrow by its source plate before combining any arrows."],
    ["Compare readings on two sides", "At the upper sheet, take the mean of B just above and below. Its own antisymmetric field cancels in that mean.\n\nDraw each plate’s field separately. The pressure on the upper plate follows from K_upper × B_lower. Use the lower plate’s electric field for the electric pressure comparison as well."]
  ],
  "5.37": [
    ["A loop has an oriented area", "m = I𝐚. A loop of twice the radius encloses four times the area. At the same current its magnetic moment is four times as large."],
    ["Watch two opposite pieces of wire", "On the axis every source element is √(R² + z²) from the observation point. Pair opposite elements before integrating so only their axial components remain."],
    ["Move the observer twice as far", "In the far field at fixed angle, B(2r)/B(r) = 1/8. Compare fields only after checking that r is large relative to the loop.\n\nSet the positive normal with your right hand. At a distant point compare that normal with r̂. The two projections in 3(m · r̂)r̂ − m fix the signs on the axis and at the equator."]
  ],
  "5.39": [
    ["Turn charge into current", "A charge dq returns once per period T = 2π/ω. Its ring current is dq/T. For a disk, a narrow ring of width ds carries charge σ(2πs ds)."],
    ["Two areas on a spinning globe", "Unroll the latitude strip: its area is circumference × meridional width. Stretch a flat membrane across its circular rim: that area is π times the orbit radius squared."],
    ["Follow a ring at thirty degrees", "θ = 30°: orbit radius = R/2, orbit area = πR²/4, strip area ≈ πR × R dθ.\n\nGive the band’s charged area and the orbit’s enclosed area different labels. Write dq = σ dA_band, then dI = dq/T and dm = dI A_orbit. Only then integrate over the bands."]
  ],
  "4.13": [
    ["Charges at the ends of dipoles", "Surface bound charge is σᵦ = P · n̂. Its sign follows from whether the dipoles point out of or into the material."],
    ["Trace a row to the wall", "At an angle of 60° to the outward normal, the exposed surface density is P cos 60° = P/2. At a tangent the same projection vanishes."],
    ["Turn one surface patch", "σᵦ/P = cosφ. At φ = 0°, 60°, 90° the exposed fractions are 1, 1/2, 0.\n\nTake φ from the polarization arrow. Mark the two most highly charged patches and place a positive test charge between them to determine the sign of the internal field."]
  ],
  "4.15": [
    ["Count both walls of a hollow body", "At a material surface σᵦ = P · n̂. In the bulk ρᵦ = −∇ · P. A surface density and a volume density have different units."],
    ["Step out of the material", "Draw the region a < r < b as a strip. Leaving the strip at its left edge decreases r. Leaving it at its right edge increases r. Do that before assigning the signs."],
    ["Compare two spherical faces", "Pᵣ = k/r: the flux through a sphere is 4πkr. Across a layer of thickness Δr it increases by 4πk Δr.\n\nDraw outward normals on both sides of the material. To add charges, multiply each σᵦ by its own surface area and integrate ρᵦ over the material between the two walls."]
  ],
  "4.27": [
    ["Which preparation stores the energy?", "Electrostatic field energy U_field = (ε₀/2)∫E² dτ. A nonzero field in a finite volume contributes a positive amount."],
    ["Try a test charge", "If a test charge feels a force in vacuum outside the sphere, there is energy in that vacuum region. Account separately for the preparation of the frozen dipoles."],
    ["Test what the energy formula counts", "With a fixed polarization pattern, doubling P doubles E. The vacuum field-energy integral then grows by a factor of four.\n\nWrite down what is held fixed during each preparation. In the field-energy integral include the space outside the sphere, where a test charge still feels a force."]
  ],
  "4.30": [
    ["A pair of forces on a dipole", "For a fixed permanent dipole U = −p · E. Hold its orientation steady and move it a short distance. The force along the move is −ΔU/Δx in the small-step limit."],
    ["Compare two neighboring positions", "An aligned dipole in field E has energy −pE. In a neighboring field of magnitude 1.1E it has energy −1.1pE. Where could a freely moving dipole gain kinetic energy?"],
    ["Test a uniform-field limit", "Hold p and its direction fixed. If E has the same value at both locations, ΔU = 0 and the force component along the move vanishes.\n\nDraw +x toward the wide end and hold the dipole orientation fixed. Compare −p · E in two neighboring positions before assigning the sign of Fₓ."]
  ],
  "4.35": [
    ["Free charge fixes the displacement", "A box of cross-section A with no free charge obeys A[Dₓ(right) − Dₓ(left)] = 0. In each small slice, Eₓ = Dₓ/ε(x)."],
    ["What a thin slice leaves behind", "For a slice of thickness Δx, the bulk bound charge per unit area is approximately −[Pₓ(x + Δx) − Pₓ(x)]. Add adjacent slices and watch their shared terms cancel."],
    ["Count a small excess of dipole ends", "If Pₓ changes from 2 to 5 μC/m², the slab’s integrated bulk bound charge per area is −3 μC/m².\n\nDefine an x-axis from one plate to the other. Sketch Dₓ, then obtain Eₓ = Dₓ/ε(x) and Pₓ = Dₓ − ε₀Eₓ. The slope and endpoint values of Pₓ give different pieces of the bound charge."]
  ],
  "4.38": [
    ["Separate the source from its response", "The bare dipole potential in the local medium varies as cosθ/r². The contribution from the distant surface must stay finite at the center."],
    ["What a distant probe could measure", "Draw one probe just inside R and another just outside. Match their limiting potentials and normal displacements. Then test εᵣ = 1, where the exterior should recover the original p."],
    ["Remove the material on paper", "At εᵣ = 1 the boundary disappears. The exterior dipole coefficient must give p_eff = p and the extra regular interior term must vanish.\n\nWrite down the singular interior dipole term, a regular interior r cosθ term, and the decaying exterior cosθ/r² term. Use both interface matches before reading off the effective moment."]
  ],
  "4.40": [
    ["Test a candidate voltage", "In each homogeneous charge-free region ∇²V = 0. At the material interface V is continuous and D_normal is continuous in the absence of free surface charge."],
    ["Lay the field arrow on the interface", "Pick (x, 0, 0) outside the metal. A radial field points along x there, while the normal to the plane points along z. Their dot product is zero for any field magnitude."],
    ["Check one point on the plane", "At (x, 0, 0) the trial field has E_z = 0. Hence D_z = ε E_z = 0 on either side for every finite ε.\n\nCheck the trial V on the metal and at infinity, then test both sides of the flat boundary. Keep the tangential electric field and normal displacement separate."]
  ],
  "4.42": [
    ["From the macroscopic field to one site", "p = αE_local describes one atom. P = Np counts the dipole moment per unit volume. The field in the first equation is what the atom feels."],
    ["Subtract the field of a little sphere", "A uniformly polarized sphere produces −P/(3ε₀) inside. Sketch subtracting its contribution from the averaged field. This cavity argument assumes an isotropic environment."],
    ["Check the dilute limit", "For small number density N and finite α, P is small. The correction P/(3ε₀) is small too, giving P ≈ NαE to first order in N.\n\nWrite the single-atom response p = αE_local and the dipole density P = Np on adjacent lines. Substitute the cavity correction before solving for the macroscopic permittivity."]
  ],
  "5.16": [
    ["Why the track curves", "For velocity perpendicular to B, |q|vB = mv²/r. Equal field magnitudes on the two sides give equal arc radii. A static magnetic field does zero work."],
    ["Mark the sheet crossings", "For a perpendicular crossing one semicircle has path length πr and advances one diameter along the plane. Mark the direction of the next advance before adding displacements."],
    ["Use displacement for the drift", "If r = 1 m and v = π m/s, each semicircle takes 1 s. Two arcs advance 4 m along the plane in 2 s.\n\nDraw velocity and field arrows on each crossing. Keep the path length for the elapsed time and the displacement parallel to the sheet for the mean drift."]
  ],
  "5.41": [
    ["Resolve the motion near the wire", "Outside the wire B = μ₀I φ̂/(2πs). Resolve v into ŝ, φ̂ and ẑ components. The velocity component parallel to B contributes zero to qv × B."],
    ["Test for a twist about the axis", "For a particle at radius s, axial angular momentum is L_z = ms²φ̇. A force with no azimuthal component exerts zero torque about the wire."],
    ["Change the radius of the orbit", "L_z = ms²φ̇. At twice the radius, fixed L_z requires one quarter the angular speed and half the azimuthal speed.\n\nUse the azimuthal force to check angular momentum. For the axial force, write z̈ proportional to ṡ/s. The ratio ds/s tells you what function of radius appears after integration."]
  ],
  "5.50": [
    ["How uniform is a field?", "On axis, one loop gives B proportional to (R² + z²)⁻³ᐟ². To move its center to z₀, replace z by z − z₀ before adding the two fields."],
    ["Fold the field graph at the midpoint", "Symmetry gives B(+h) = B(−h). Compare both with B(0). If the midpoint value lies well above the two neighbors, the graph still has a peak despite the horizontal tangent."],
    ["Distinguish slope from curvature", "Near z = 0 compare 1 + (z/R)² with 1 + (z/R)⁴. At z/R = 0.1 the departures from 1 are 0.01 and 0.0001.\n\nCenter your z-axis halfway between the loops. Add their shifted fields, then evaluate the second derivative of the sum at zero. The first derivative vanishes for every spacing."]
  ]
};
