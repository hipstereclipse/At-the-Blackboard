"use strict";
// Sentence numbers (zero based) are the reveal points in the existing worked takes.
// Each line remains visible while the next operation is explained.
const workedMath = {
 "4.20":[
  [0,"Spread 27 units uniformly",String.raw`Q=27,\qquad \rho=Q/\mathcal V_R`],
  [1,"Set the counting radius",String.raw`r=R/3`],
  [2,"Scale all three dimensions",String.raw`\frac{\mathcal V_r}{\mathcal V_R}=\left(\frac rR\right)^3=\frac1{27}`],
  [3,"Count the uniform charge",String.raw`Q_{\rm enc}=27\times\frac1{27}=1`],
  [7,"Count the bead at the same radius",String.raw`Q_{\rm enc,bead}=27`]],
 "4.36":[
  [0,"Halve the field inside",String.raw`E_{\rm in}=E_{\rm vacuum}/2`],
  [1,"Count all enclosed charge",String.raw`Q_{\rm tot}=\epsilon_0\oint\mathbf E\cdot d\mathbf a=q/2`],
  [4,"Subtract the free bead charge",String.raw`Q_{b,0}=q/2-q=-q/2`],
  [5,"Include the outer surface",String.raw`Q_{\rm outside}=q-q/2+q/2=q`]],
 "4.24":[
  [0,"Measure distance along the meridian",String.raw`\Delta\ell=r\Delta\theta=0.10\,\mathrm m`],
  [1,"Record the signed voltage change",String.raw`\Delta V=-0.20\,\mathrm V`],
  [2,"Divide the drop by distance",String.raw`E_\theta\simeq-\frac{-0.20}{0.10}=+2\,\mathrm{V/m}`],
  [3,"Repeat the angular step farther out",String.raw`\Delta\ell'=(2r)\Delta\theta=2\Delta\ell`]],
 "4.21":[
  [0,"Give both intervals the same radius ratio",String.raw`b/a=c/b=2`],
  [1,"Compare the two vacuum drops",String.raw`\Delta V_1=\Delta V_2=6\,\mathrm V`],
  [2,"Change only the outer material",String.raw`\epsilon_2=3\epsilon_0\ \Rightarrow\ E_2'=E_2/3`],
  [3,"Recalculate its drop",String.raw`\Delta V_2'=6/3=2\,\mathrm V`],
  [4,"Add the drops",String.raw`\Delta V=6+2=8\,\mathrm V`],
  [5,"Convert voltage to capacitance per length",String.raw`C/L=\lambda/\Delta V`]],
 "4.22":[
  [0,"Set the applied field and response",String.raw`E_0=4\,\mathrm{V/m},\quad\chi_e=2`],
  [1,"Try an internal field",String.raw`E_{\rm in}=2\,\mathrm{V/m}`],
  [2,"Compute the field of the exposed charges",String.raw`E_b=-\frac{P}{2\epsilon_0}=-\frac{\chi_e E_{\rm in}}2`],
  [3,"Give it its direction",String.raw`E_b=-2\,\mathrm{V/m}`],
  [4,"Check the original guess",String.raw`E_0+E_b=4-2=2\,\mathrm{V/m}`]],
 "4.26":[
  [0,"Write the energy of a small volume",String.raw`dW=u\,d\tau,\quad u=ED/2`],
  [1,"Hold geometry fixed and double the charge",String.raw`Q'=2Q`],
  [2,"Multiply the two field changes",String.raw`u'=\tfrac12(2E)(2D)=4u`],
  [4,"Add over the same volume",String.raw`W'=\int 4u\,d\tau=4W`]],
 "4.13":[
  [0,"Project onto the outward normal",String.raw`\sigma_b=P\cos\phi`],
  [1,"Face the patch along the dipoles",String.raw`\phi=0^\circ:\quad\sigma_b=P`],
  [3,"Tilt the patch",String.raw`\phi=60^\circ:\quad\sigma_b=P/2`],
  [4,"Turn the normal perpendicular",String.raw`\phi=90^\circ:\quad\sigma_b=0`]],
 "4.15":[
  [0,"Compare two radii in the shell",String.raw`r_2=2r_1,\quad a<r_1<r_2<b`],
  [1,"Track field and area separately",String.raw`P_2=P_1/2,\quad A_2=4A_1`],
  [2,"Multiply to get flux",String.raw`\Phi_2=(P_1/2)(4A_1)=2\Phi_1`],
  [4,"Subtract outgoing flux",String.raw`Q_{b,\rm layer}=-(\Phi_2-\Phi_1)=-\Phi_1`]],
 "4.27":[
  [0,"Prepare a second sphere",String.raw`P'=2P`],
  [1,"Scale the exposed charge and field",String.raw`\sigma_b'=2\sigma_b,\quad E'=2E`],
  [2,"Compare equal boxes of vacuum",String.raw`u'=\epsilon_0(2E)^2/2=4u`],
  [3,"Count the free charge added",String.raw`Q_f'=Q_f=0`]],
 "4.30":[
  [0,"Start with parallel plates",String.raw`\partial_x |E|=0`],
  [1,"Keep the dipole aligned",String.raw`U=-p|E|`],
  [2,"Compare neighboring positions",String.raw`\Delta U=0\quad\Rightarrow\quad F_x=0`],
  [4,"Widen the gap toward positive x",String.raw`\partial_x|E|<0\quad\Rightarrow\quad\partial_x U>0`],
  [5,"Follow decreasing energy",String.raw`F_x=-\partial_x U<0\quad(\text{aligned example})`]],
 "4.35":[
  [0,"Read the two faces",String.raw`P_L=2,\quad P_R=5\quad[\mu\mathrm C/\mathrm m^2]`],
  [1,"Subtract incoming from outgoing",String.raw`P_R-P_L=5-2=3\,\mu\mathrm C/\mathrm m^2`],
  [2,"Reverse the sign for bound charge",String.raw`Q_b/A=-(P_R-P_L)=-3\,\mu\mathrm C/\mathrm m^2`],
  [3,"Connect the endpoints to the bulk",String.raw`\int_L^R\rho_b\,dx=-\int_L^R dP_x`]],
 "4.38":[
  [0,"Test the vacuum limit",String.raw`k=\epsilon_r`],
  [1,"Remove dielectric contrast",String.raw`k=1\quad\Rightarrow\quad\chi_e=0`],
  [2,"Remove the induced surface charge",String.raw`P=0\quad\Rightarrow\quad\sigma_b=0`],
  [3,"Check what a distant probe infers",String.raw`p_{\rm eff}=\frac{3p}{k+2}\bigg|_{k=1}=p`]],
 "4.40":[
  [0,"Change the lower medium",String.raw`\epsilon_{\rm lower}=4\epsilon_0`],
  [1,"Project the radial field onto the normal",String.raw`E_z=\mathbf E\cdot\hat z=0`],
  [2,"Compare both normal displacements",String.raw`D_{z,2}=4\epsilon_0(0)=0=D_{z,1}`],
  [3,"Compare tangential displacements",String.raw`D_{x,2}=4\epsilon_0 E_x=4D_{x,1}`]],
 "4.42":[
  [0,"Take a dilute material",String.raw`N\alpha/(3\epsilon_0)\ll1`],
  [1,"Approximate the field at one atom",String.raw`E_{\rm loc}\simeq E,\quad p\simeq\alpha E`],
  [2,"Sum the atomic moments",String.raw`P=Np\quad\Rightarrow\quad P(2N)\simeq2P(N)`],
  [4,"Restore the neighbors’ contribution",String.raw`E_{\rm loc}=E+P/(3\epsilon_0)`]],
 "5.14":[
  [0,"Choose a uniform reference wire",String.raw`I=J\pi a^2`],
  [2,"Count the current at half radius",String.raw`I_{\rm enc}/I=(s/a)^2=1/4`],
  [3,"Divide current fraction by path fraction",String.raw`B(s)/B(a)=\frac{I_{\rm enc}/I}{s/a}`],
  [4,"Evaluate the field ratio",String.raw`B(a/2)/B(a)=(1/4)/(1/2)=1/2`]],
 "5.15":[
  [0,"Count the rectangle inside the slab",String.raw`I_{\rm enc}=J(2hL),\quad h=1\,\mathrm{cm}<a`],
  [1,"Double its height inside",String.raw`h'=2h=2\,\mathrm{cm}\le a`],
  [2,"Double the current through it",String.raw`I_{\rm enc}'=J(4hL)=2I_{\rm enc}`],
  [3,"Use both horizontal legs",String.raw`2L|B_y|=\mu_0 I_{\rm enc}\ \Rightarrow\ |B_y'|=2|B_y|`],
  [5,"Move beyond the faces",String.raw`h>a:\quad I_{\rm enc}=2aLJ\quad\text{(constant)}`]],
 "5.18":[
  [0,"Sample both sides of the upper plate",String.raw`B_{\rm ext}=(B_{\rm above}+B_{\rm gap})/2`],
  [1,"Use the two compass readings",String.raw`B_{\rm above}=0,\quad B_{\rm gap}=4`],
  [2,"Average in the same direction",String.raw`(0+4)/2=2`],
  [3,"Cancel the reversing self-field",String.raw`(-B_{\rm self}+B_{\rm self})/2=0`],
  [5,"Keep the lower sheet’s contribution",String.raw`B_{\rm lower}=2\quad\text{(field units)}`]],
 "5.16":[
  [0,"Set the radius and speed",String.raw`r=1\,\mathrm m,\quad v=\pi\,\mathrm{m/s}`],
  [1,"Time one semicircle",String.raw`\Delta t_1=\pi r/v=1\,\mathrm s`],
  [2,"Measure its straight displacement",String.raw`\Delta x_1=2r=2\,\mathrm m`],
  [3,"Add both arcs",String.raw`\Delta x=4\,\mathrm m,\quad\Delta t=2\,\mathrm s`],
  [4,"Divide displacement by time",String.raw`\langle v_x\rangle=4/2=2\,\mathrm{m/s}`]],
 "5.37":[
  [0,"Take the first far-field reading",String.raw`B(r)=8\quad (r\gg R)`],
  [1,"Double the distance",String.raw`r'=2r`],
  [2,"Apply the inverse cube",String.raw`B(2r)=8\left(\frac{r}{2r}\right)^3=1`],
  [4,"Check the approximation",String.raw`R/r\ll1`]],
 "5.39":[
  [0,"Pick the latitude",String.raw`\theta=30^\circ`],
  [1,"Project onto the orbit plane",String.raw`s=R\sin30^\circ=R/2`],
  [3,"Compare equal bits of charge",String.raw`dI=dq/T,\quad T=2\pi/\omega`],
  [4,"Calculate the moment ratio",String.raw`\frac{dm}{dm_{\rm eq}}=\frac{\pi(R/2)^2}{\pi R^2}=\frac14`],
  [5,"Sum over the band",String.raw`dm_{\rm band}=\pi s^2\,dq_{\rm band}/T`]],
 "5.41":[
  [0,"Double the distance to the wire",String.raw`s'=2s`],
  [1,"Conserve axial angular momentum",String.raw`L_z=ms^2\dot\phi=m(2s)^2\dot\phi'`],
  [2,"Solve for angular speed",String.raw`\dot\phi'=\dot\phi/4`],
  [3,"Convert to tangential speed",String.raw`v'_\phi=(2s)(\dot\phi/4)=v_\phi/2`]],
 "5.50":[
  [0,"Use a dimensionless position",String.raw`x=z/R,\quad f_2=1+x^2,\quad f_4=1+x^4`],
  [1,"Evaluate the quadratic change",String.raw`f_2(0.1)-1=(0.1)^2=0.01`],
  [2,"Evaluate the quartic change",String.raw`f_4(0.1)-1=(0.1)^4=0.0001`],
  [3,"Compare slopes at the center",String.raw`f_2'(0)=f_4'(0)=0`],
  [4,"Compare curvatures",String.raw`f_2''(0)=2,\quad f_4''(0)=0`]]
};

function showWorkedSteps(id,sentence){
 const list=$("workedSteps");
 list.replaceChildren(...workedMath[id].filter(([start])=>start<=sentence).map(([,explanation,tex])=>{
  const step=document.createElement("li"),caption=document.createElement("span");
  caption.textContent=explanation;
  step.append(caption,reviewMath(tex));
  return step;
 }));
 list.lastElementChild?.setAttribute("aria-current","step");
}
