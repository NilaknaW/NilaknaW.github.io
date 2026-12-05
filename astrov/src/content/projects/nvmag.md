---
title: "Nitrogen-Vacancy Center Magnetometry"
category: "Articles"
order: 4
image: "/assets/markdown/npu/nv-cover.png"
legacyPath: ""
---

# Nitrogen-Vacancy Center Magnetometry

Nitrogen-vacancy (NV) centers are point defects in the diamond lattice, formed by a nitrogen atom adjacent to a vacant lattice site (fig. 1). The negatively charged NV center contains six electrons, one each from the three adjacent carbon atoms, two from the nitrogen atom, and one from a donor nitrogen, which gives the negative charge.  

The two unpaired electrons from the donor and the nitrogen form a spin-triplet ground state. This spin structure produces zero-field splitting between the $m_s=0$ and $m_s=\pm1$ states, even without an external magnetic field. When an external magnetic field is applied, Zeeman effect further splits the energy levels. When using the optically detected magnetic resonance (ODMR) method, we excite the NV center using a 532 nm green laser and measure the red photoluminescence emitted from the diamond using a photodetector. When the applied microwave frequency matches the spin transition frequency, we can observe a dip in ODMR due to the reduction in photoluminescence power. Since this dip frequency depends on the external magnetic field, we can recover the field by analyzing the ODMR spectrum.[1-3]

NV centers in diamond provide a practical method for quantum sensing, particularly for magnetometry [1,2]. NV center magnetometry has been applied in several sensing applications, including voltage and current sensing [4], temperature sensing [5,6], and measurements such as photonic spin density [7]. More importantly for magnetic sensing applications, NV center magnetometry can be used to detect external AC and DC magnetic fields.

<p align="center">
<img src="/assets/markdown/wot/nvmag/nvcenter.png" width="40%">
</p>
<i>Figure 1: Nitrogen-vacancy (NV) center in the diamond lattice. The substitutional nitrogen atom is labelled N , the adjacent vacant lattice site is labelled V , and the line connecting them defines the NV axis.</i>

## Useful Theories in Quantum Mechanics
In quantum mechanics, the wavefunction $\psi$ describes the location and motion of a particle, and the Schrödinger equation can be used to find the wavefunction and energy levels of the system. For a particle of mass $m$ in a potential $V$, the total energy is represented by the Hamiltonian operator,

$\hat{H}=-\frac{\hbar^2}{2m}\nabla^2+V$

The time-independent Schrödinger equation is then expressed as

$\hat{H}\psi=E\psi$.

This has the form of an eigenvalue equation, where $\psi$ is the eigenfunction and $E$ is the corresponding energy eigenvalue. Therefore, solving the Hamiltonian eigenvalue problem gives the possible observable energy levels of the quantum system.

When an external magnetic field is applied, the interaction between the magnetic moment of the system and the field modifies these energy levels. This effect is known as the Zeeman effect. The applied magnetic field causes the energy levels to split according to the allowed magnetic quantum numbers [8].


## Zeeman Effect of a Spin-1 System

For a spin-1 system, the allowed spin projections are $m_s=-1,0,+1$. The spin angular momentum along the quantization axis is given by 

$L = m_s\hbar$.

For electron gyromagnetic ratio

$\gamma_e = g_e\frac{-e}{2m_e}$,

where $g_e=-2.0023$ is the electron $g$-factor, and Bohr magneton

$\mu_B = \frac{e\hbar}{2m_e}$,

the spin magnetic moment of an electron along the quantization axis is

$\mu_z=\gamma_e L = (-g_e\frac{e}{2m_e})(m_s\hbar)=-g_e\frac{e\hbar}{2m_e}m_s=-g_e \mu_B m_s.$

The interaction energy of a magnetic moment in an external magnetic field B is

$\Delta E = -\mu_z B  = g_e\mu_B m_s B$


By representing the energy shift in frequency gives

$\Delta E_f = \frac{\Delta E}{h}
    = \frac{g_e\mu_B }{h}m_s B$.
    

Defining the electron gyromagnetic ratio in frequency units as

$\gamma = \frac{g_e\mu_B}{h}
    \approx 28~\mathrm{GHz/T}$,

the energy splits of Zeeman effect for a spin-1 system can be writting as 

$\nu_0 = 0,\ \nu_m=-\gamma B,\ and \ \nu_p=\gamma B$

Justifications are based n quantum physics principles [8].



## NV Energy Levels and Fluorescence

The negatively charged NV center has a spin-triplet ground state, $^3A_2,$ with sublevels $m_s=0, -1, \And +1$. In the absence of an external magnetic field, spin-spin interaction separates the $m_s=0$ state from the $m_s=\pm1$ states, resulting in $D=2.87~\mathrm{GHz}$ energy which is known as zero-field splitting. The transitions are illustrated in fig. 2.
NV centers are typically excited using a 532 nm green laser, and it excites the NV center to spin-triplet excited state $^3E$ mainly through spin-conserving transitions: $^3A_2 \rightarrow ^3E$.
It can then return to the ground state by spin-conserving radiative decay, producing red photoluminescence in the 637-800 nm range, or through a non-radiative inter-system crossing (ISC) via singlet states: $^1A_1 \rightarrow ^1E$. 
This ISC is more likely for the $m_s=\pm1$ states than for $m_s=0$, so the fluorescence is lower when the NV population is in $m_s=\pm1$. Therefore, when a resonant microwave field drives the transition from $m_s=0$ to $m_s=\pm1$, a dip in photoluminescence is observed and can be used to recover the applied field. [1,2]

<p align="center">
<img src="/assets/markdown/wot/nvmag/energy.png" width="40%">
</p>
<i>Figure 2: Energy-state transitions of the NV- center showing optical excitation, photoluminescence, intersystem crossing, and Zeeman-split ODMR transitions.</i>


When an external magnetic field is applied, it increase the $m_s=\pm1$ split through the Zeeman effect, described by $H_B=\gamma \mathbf{B}\cdot\mathbf{S},$ where $\gamma \approx 28~\mathrm{GHz}$  is the gyromagnetic ratio, $\mathbf{S}$ is the electronic spin of the NV center, and $\mathbf{B}$ is the applied magnetic field. For a field aligned with the NV axis $B_z \hat{z},$ the energy levels become $E(m_s)=Dm_s^2+\gamma B_zm_s,$ resulting in magnetic resonance transition frequencies $f_{\pm}=D\pm\gamma B_z.$ Therefore, the applied magnetic field can be estimated by measuring the shift of the ODMR resonance dips. In ensemble diamonds, the four possible NV orientations allow reconstruction of the vector magnetic field from multiple resonance frequencies. [1]


## NV center Hamiltonian under Weak Magnetic Fields

As explained above, the NV center is a spin-1 system that responds to external magnetic fields through the Zeeman effect. To solve for the resonance frequencies, we need to consider the ground-state spin Hamiltonian of the NV center. When hyperfine interactions are neglected, the Hamiltonian is given by [2]

$H = hD S_z^2 + hE(S_x^2-S_y^2) + g_e\mu_B \mathbf{B}\cdot\mathbf{S}$,

where $D$ is the axial zero-field splitting parameter, $E$ is the off-axis zero-field splitting parameter caused by local strain in the diamond lattice, $S_x, S_y,$ and $S_z $ are spin-1 operators, $g_e$ is the electron $g$-factor, and $\mu_B$ is the Bohr magneton. The strain-related parameter $E$ is much smaller than $D$, where $D \approx 2.87~\mathrm{GHz}$. In general, $E \ll D$.

Taking $B_{\mathrm{NV}} = B_z$ as the magnetic-field component along the NV axis, the Hamiltonian can be expanded into parallel and transverse components as

$H = \underbrace{hD S_z^2 + g_e\mu_B B_{\mathrm{NV}}S_z}_{H_{\parallel}}+ \underbrace{g_e\mu_B(B_xS_x+B_yS_y)}_{H_{\perp}}+hE(S_x^2-S_y^2).$

From quantum mechanics, solving the Hamiltonian eigenvalue problem gives the possible energy levels of the system. Therefore, solving the NV spin Hamiltonian gives the magnetic-field-dependent resonance frequencies of the NV center.

For weak magnetic fields, where $H_{\perp} \ll H_{\parallel}$, the resonance frequencies can be approximated as below, when the transverse component is small compared to zero-field splitting scale $B_{\perp} = (B_x^2+B_y^2)^{1/2} \ll {hD}/{g_e\mu_B} \approx 100~\mathrm{mT}$.

$\nu_{\pm}(B_{\mathrm{NV}})
=    D    \pm    \sqrt{    \left(    \frac{g_e\mu_B}{h}B_{\mathrm{NV}}    \right)^2    +    E^2    }$ .

When the applied field is very weak, such that $g_e\mu_B B_{\mathrm{NV}} \ll hE$, the resonance frequencies approach

$\nu_{\pm} \approx D \pm E$,

and the NV center becomes less sensitive to magnetic-field changes. 

Therefore, for sensing very weak magnetic fields, a bias magnetic field satisfying $B_{\mathrm{bias}} \gg {hE}/{g_e\mu_B}$ can be used to overcome the strain-related split. Then, the resonance frequencies become

$\nu_{\pm}=D\pm\frac{g_e\mu_B}{h}B_{\mathrm{NV}}$.

Substituting the equation for the electron gyromagnetic ratio, we can write the above equation as

$\nu_{\pm} = D \pm \gamma B_{\mathrm{NV}}$.

Hence, the external magnetic field projected along the NV axis can be estimated from the splitting between the two resonance frequencies.

## References
[1] K. Jensen, P. Kehayias, and D. Budker, <a href="http://link.springer.com/10.1007/978-3-319-34070-8_18">“Magnetometry with Nitrogen-Vacancy Centers in
Diamond,”</a> in High Sensitivity Magnetometers, A. Grosz, M. J. Haji-Sheikh, and S. C.
Mukhopadhyay, Eds. Springer International Publishing, vol. 19, pp. 553–576.

[2] L. Rondin, J.-P. Tetienne, T. Hingant, J.-F. Roch, P. Maletinsky, and V. Jacques, <a href="http://arxiv.org/abs/1311.5214">“Magnetometry
with nitrogen-vacancy defects in diamond,”</a> vol. 77, no. 5, p. 056503.

[3] J. Stegemann, M. Peters, L. Horsthemke, N. Langels, P. Gl¨osek¨otter, S. Heusler, and M. Gregor,
<a href="https://iopscience.iop.org/article/10.1088/1361-6404/acbe7c">“Modular low-cost 3D printed setup for experiments with NV centers in diamond,”</a> vol. 44, no. 3, p.035402. 

[4] J. Liu, H. Hu, H. Wang, and F. Zeng, <a href="https://ieeexplore.ieee.org/document/11406929/">“A Voltage and Current Sensing Device Based
on Diamond Nitrogen-vacancy Quantum Sensing,”</a> in 2025 6th International Symposium on
New Energy and Electrical Technology (ISNEET). IEEE, pp. 758–763. 

[5] L. Lorenzelli, <a href="http://hdl.handle.net/20.500.11850/488879">“Development of a Scanning Nitrogen-Vacancy Center Magnetometer for Variable
Temperature Experiments,”</a> p. 134 p. 

[6] M. Arceiz, J. Posada, J. C. Guerra, A. Fern´andez-Garc´ıa, F. Hidalgo, E. Torrontegui, P. Acedo, and
C. De Dios, <a href="https://ieeexplore.ieee.org/document/11109239/">“Portable Quantum Sensor for Simultaneous Temperature and Magnetic Field Measurement
Using Nitrogen-Vacancy Ensembles in Diamond,”</a> in 2025 Conference on Lasers and Electro-Optics
Europe &amp; European Quantum Electronics Conference (CLEO/Europe-EQEC). IEEE, pp. 1–1.

[7] F. Kalhor, L.-P. Yang, L. Bauer, and Z. Jacob, <a href="https://ieeexplore.ieee.org/document/9592864/">“Quantum Sensing of Photonic Spin Density using a
Single Nitrogen-Vacancy Center,”</a> in 2021 IEEE Photonics Conference (IPC). IEEE, pp. 1–2.

[8] P. W. Atkins, Physical Chemistry, 5th ed. Oxford: Oxford University Press, 1994.