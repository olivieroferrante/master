window.SSP_DRILL = {
"macros": {
"\\vk": "\\mathbf{k}",
"\\vq": "\\mathbf{q}",
"\\vr": "\\mathbf{r}",
"\\vR": "\\mathbf{R}",
"\\vG": "\\mathbf{G}",
"\\vg": "\\mathbf{g}",
"\\va": "\\mathbf{a}",
"\\vb": "\\mathbf{b}",
"\\vA": "\\mathbf{A}",
"\\vB": "\\mathbf{B}",
"\\vE": "\\mathbf{E}",
"\\vj": "\\mathbf{j}",
"\\vv": "\\mathbf{v}",
"\\vp": "\\mathbf{p}",
"\\dd": "\\mathrm{d}",
"\\ii": "\\mathrm{i}",
"\\ee": "\\mathrm{e}",
"\\kB": "k_{\\mathrm B}",
"\\EF": "E_{\\mathrm F}",
"\\kF": "k_{\\mathrm F}",
"\\Tc": "T_{\\mathrm c}",
"\\ket": "|#1\\rangle",
"\\bra": "\\langle #1|",
"\\braket": "\\langle #1|#2\\rangle",
"\\avg": "\\langle #1\\rangle",
"\\Ham": "\\hat H",
"\\AA": "\\text{Å}",
"\\coul": "\\frac{e^2}{4\\pi\\varepsilon_0}",
"\\vect": "\\mathbf{#1}"
},
"items": [
{
"id": "1.1",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:condensed\">§1.1</a>–<a class=\"xr\" href=\"#b/sec:scales\">§1.2</a> Condensed matter and scales",
"k": "S",
"s": false,
"q": "<p>What is condensed matter, and how do crystals, amorphous solids and quasicrystals differ? Why does the course study only crystals?</p>",
"a": "<p><b>Condensed matter</b> is a macroscopic body whose atoms are in permanent contact. Unlike a gas, its density is practically fixed because the atoms already touch. The forces that hold it together are ultimately electric: attraction and repulsion between nuclei and electrons.</p><p><b>Solid or liquid.</b> In a solid the relative positions of the atoms are fixed, apart from small vibrations. In a liquid the atoms stay in contact but slide past each other.</p><p><b>Three kinds of solid order.</b></p><ul><li>A <em>crystal</em> has a pattern that repeats periodically. </li><li>An <em>amorphous</em> solid, such as glass, has order only between nearest neighbours. </li><li>A <em>quasicrystal</em> (1982) is ordered but not periodic. </li></ul><p>Soft matter (polymers, liquid crystals, biological matter) sits between solids and liquids.</p><p><b>Why crystals.</b> Periodicity makes the problem solvable. If we know one repeating unit and how neighbouring units are related, we know the whole crystal. This idea comes back, as the Bloch theorem, in almost every chapter.</p>",
"secs": [
"sec:condensed",
"sec:scales"
],
"secn": [
"1.1",
"1.2"
],
"figs": []
},
{
"id": "1.2",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:condensed\">§1.1</a>–<a class=\"xr\" href=\"#b/sec:scales\">§1.2</a> Condensed matter and scales",
"k": "C",
"s": false,
"q": "<p>Give the orders of magnitude of: atom size, interatomic distance, nucleus size, atoms per cm$^3$, binding energy, $\\kB T$ at room temperature, phonon energies.</p>",
"a": "<ul><li>Atom: $\\sim1$&thinsp;Å. Interatomic distance: 2–5&thinsp;Å. </li><li>Nucleus: $10^5$ times smaller than the atom. So the atom is mostly empty, and the ion can be treated as a small charged object. </li><li>About $10^{23}$ atoms per cm$^3$. </li><li>Binding energy: a few eV per atom. </li><li>$\\kB T\\approx25$&thinsp;meV at 300&thinsp;K. </li><li>Lattice vibrations: 10–100&thinsp;meV. </li></ul><p><b>The point to say out loud:</b> with $10^{23}$ interacting particles nothing is solved exactly. Every result is the end of a chain of approximations, and at each step you must know which approximation is made and why it is reasonable.</p>",
"secs": [
"sec:condensed",
"sec:scales"
],
"secn": [
"1.1",
"1.2"
],
"figs": []
},
{
"id": "1.3",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a> Ions classical, electrons quantum",
"k": "S",
"s": true,
"q": "<p>State the criterion that decides whether a particle in a crystal must be treated as a wave.</p>",
"a": "<p>Compare two lengths:</p><ul><li>the de Broglie wavelength $\\lambda=h/p=h/\\sqrt{2mE}$ <a class=\"xr\" href=\"#b/eq:debroglie\">(1.1)</a>, using $E=p^2/2m$; </li><li>the distance over which the potential felt by the particle changes. In a crystal this is the lattice parameter $a$, because the potential has the period of the lattice. </li></ul><p><b>If $\\lambda\\ll a$:</b> we can build a wave packet much smaller than $a$. Inside the packet the potential is almost constant, so the packet moves like a classical point following Newton's law (Ehrenfest). Classical mechanics is enough.</p><p><b>If $\\lambda\\gtrsim a$:</b> the wave spreads over several atoms, sees many wells at once and interferes with itself. Interference cannot be described by a trajectory, so we need quantum mechanics.</p><p><b>No sharp border.</b> What matters is the ratio $\\lambda/a$, and it can change with temperature (see the next items).</p><p><b>Physically:</b> first, there are two kinds of particle in the solid. The <em>core electrons</em> stay bound to their nucleus and hardly change; for lithium ($1s^2\\,2s^1$) these are the two $1s$ electrons. The <em>valence electrons</em>, here the $2s$ electron, are shared by the crystal. So the solid is <b>ions</b> (nucleus plus core electrons) and <b>valence electrons</b>, and the criterion is applied to each separately.</p>",
"secs": [
"sec:ionsclassical"
],
"secn": [
"1.4"
],
"figs": []
},
{
"id": "1.4",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a> Ions classical, electrons quantum",
"k": "D",
"s": true,
"q": "<p>Derive the thermal wavelength of an ion and evaluate it for Na at 300&thinsp;K. Conclude.</p>",
"a": "<p><b>Step 1, the ion's energy.</b> An ion at temperature $T$ has three translational degrees of freedom. By equipartition each carries $\\frac12\\kB T$ (<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a>), so the mean kinetic energy is $E=\\frac32\\kB T$.</p><p><b>Step 2, the wavelength.</b> Put this $E$ into <a class=\"xr\" href=\"#b/eq:debroglie\">(1.1)</a>: </p><div class=\"dm\">$$ \\lambda_{\\mathrm{th}}=\\frac{h}{\\sqrt{2m\\cdot\\frac32\\kB T}}=\\frac{h}{\\sqrt{3m\\kB T}}\\qquad(1.2). $$</div><p><b>Step 3, numbers for Na.</b></p><ul><li>$m=23\\times1.66\\cdot10^{-27}=3.8\\cdot10^{-26}$&thinsp;kg. </li><li>$\\kB T=1.38\\cdot10^{-23}\\times300=4.1\\cdot10^{-21}$&thinsp;J. </li><li>$3m\\kB T=4.7\\cdot10^{-46}$&thinsp;kg$^2$m$^2$/s$^2$, whose square root is $2.2\\cdot10^{-23}$. </li><li>$\\lambda_{\\mathrm{th}}=6.6\\cdot10^{-34}/2.2\\cdot10^{-23}\\approx3\\cdot10^{-11}$&thinsp;m $=0.3$&thinsp;Å. </li></ul><p><b>Step 4, compare.</b> The Na–Na distance is 3.7&thinsp;Å, about 12 times larger than $\\lambda_{\\mathrm{th}}$. So $\\lambda_{\\mathrm{th}}\\ll a$: the ions are classical particles.</p><p><b>Consequence.</b> Lattice vibrations are first treated classically, as masses on springs (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>). Only their energy is quantised later, which gives phonons (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>).</p><p><b>Remark.</b> $\\lambda_{\\mathrm{th}}\\propto1/\\sqrt{m}$. Heavier ions are even more classical; light ones such as H and He at low $T$ are the exceptions (quantum solids).</p>",
"o": {
"intro": "",
"steps": [
"<p><b>The ion's energy.</b> An ion at temperature $T$ has three translational degrees of freedom. By equipartition each carries $\\frac12\\kB T$ (<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a>), so the mean kinetic energy is $E=\\frac32\\kB T$.</p>",
"<p><b>The wavelength.</b> Put this $E$ into <a class=\"xr\" href=\"#b/eq:debroglie\">(1.1)</a>: </p><div class=\"dm\">$$ \\lambda_{\\mathrm{th}}=\\frac{h}{\\sqrt{2m\\cdot\\frac32\\kB T}}=\\frac{h}{\\sqrt{3m\\kB T}}\\qquad(1.2). $$</div>",
"<p><b>Numbers for Na.</b></p><ul><li>$m=23\\times1.66\\cdot10^{-27}=3.8\\cdot10^{-26}$&thinsp;kg. </li><li>$\\kB T=1.38\\cdot10^{-23}\\times300=4.1\\cdot10^{-21}$&thinsp;J. </li><li>$3m\\kB T=4.7\\cdot10^{-46}$&thinsp;kg$^2$m$^2$/s$^2$, whose square root is $2.2\\cdot10^{-23}$. </li><li>$\\lambda_{\\mathrm{th}}=6.6\\cdot10^{-34}/2.2\\cdot10^{-23}\\approx3\\cdot10^{-11}$&thinsp;m $=0.3$&thinsp;Å. </li></ul>",
"<p><b>Compare.</b> The Na–Na distance is 3.7&thinsp;Å, about 12 times larger than $\\lambda_{\\mathrm{th}}$. So $\\lambda_{\\mathrm{th}}\\ll a$: the ions are classical particles.</p>"
]
},
"secs": [
"sec:ionsclassical"
],
"secn": [
"1.4"
],
"figs": []
},
{
"id": "1.5",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a> Ions classical, electrons quantum",
"k": "C",
"s": false,
"q": "<p>A valence electron has $E\\approx10$&thinsp;eV. What are $\\lambda$ and $v$? Do we need relativity?</p>",
"a": "<p><b>Wavelength.</b> $\\lambda=h/\\sqrt{2mE}$ with $m=9.1\\cdot10^{-31}$&thinsp;kg and $E=1.6\\cdot10^{-18}$&thinsp;J: </p><div class=\"dm\">$$ \\sqrt{2mE}=1.7\\cdot10^{-24}\\text{ kg\\,m/s},\\qquad \\lambda\\approx3.9\\text{\\,\\AA}. $$</div><p> Useful shortcut: $\\lambda[\\text{\\AA}]\\approx12.3/\\sqrt{E[\\text{eV}]}$.</p><p><b>Conclusion.</b> $\\lambda\\approx a$, so the electron wave spreads over several atoms and interferes: electrons are quantum particles. That is why the whole of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a>–<a class=\"xr\" href=\"#b/ch:transport\">9</a> solves Schrödinger equations.</p><p><b>Speed.</b> $v=\\sqrt{2E/m}\\approx1.9\\cdot10^6$&thinsp;m/s, of order $10^6$&thinsp;m/s $\\approx c/300$. Relativistic corrections go as $(v/c)^2\\sim10^{-5}$, so non-relativistic quantum mechanics is enough.</p><p><b>Compared with the ion.</b> The electron is $4\\cdot10^4$ times lighter than a Na ion and has $\\sim400$ times more energy. Its $\\lambda$ is about ten times larger than the ion's: two different worlds in the same crystal.</p>",
"secs": [
"sec:ionsclassical"
],
"secn": [
"1.4"
],
"figs": []
},
{
"id": "1.6",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a> Ions classical, electrons quantum",
"k": "C",
"s": false,
"q": "<p>How does $\\lambda_{\\mathrm{th}}$ change with temperature, and what happens when it becomes comparable to the distance between particles?</p>",
"a": "<p><b>Scaling.</b> From <a class=\"xr\" href=\"#b/eq:lambdath\">(1.2)</a>, $\\lambda_{\\mathrm{th}}\\propto T^{-1/2}$: cooling makes the waves longer.</p><p><b>What happens at overlap.</b> When $\\lambda_{\\mathrm{th}}$ reaches the distance between particles, the waves of neighbouring particles overlap and the particles can no longer be told apart. Their quantum statistics (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a>) now matters. For bosons a macroscopic quantum state can form, with many particles in one state: a <b>Bose–Einstein condensate</b>. This has been seen in dilute atomic gases at about 100&thinsp;nK, where low density requires a very low $T$.</p><p><b>Relatives.</b> Superfluid helium and superconductors (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>) are related phenomena. In a superconductor the electrons, which are fermions, first pair into bosons (Cooper pairs).</p><p><b>The message.</b> Classical or quantum is not a property of a particle. It depends on $\\lambda/a$, which depends on $m$ and $T$.</p>",
"secs": [
"sec:ionsclassical"
],
"secn": [
"1.4"
],
"figs": []
},
{
"id": "1.7",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:whyform\">§1.3</a>–<a class=\"xr\" href=\"#b/sec:bonds\">§1.5</a> Why solids form; bonds",
"k": "S",
"s": false,
"q": "<p>Why does a solid form at all? Describe the energy of two atoms as a function of their distance, and say what the harmonic approximation is.</p>",
"a": "<p><b>Why it forms.</b> For the same reason a molecule forms: two O atoms make O$_2$ because $E_{\\mathrm{O_2}}&lt;2E_{\\mathrm O}$. A solid forms when, at that temperature and pressure, the condensed arrangement has a lower free energy than the gas or the liquid.</p><p><b>The pair curve $U(r)$</b> (<a class=\"xr\" href=\"#b/fig:potential\">Fig.&nbsp;1.1</a>):</p><ul><li>At large $r$: attraction. This is the bond, and $U$ goes to zero from below. </li><li>At small $r$: strong repulsion, because the electron clouds of the cores overlap (Pauli principle and Coulomb repulsion). </li><li>The minimum is at the equilibrium distance $a$, and its depth is the binding energy. </li></ul><p><b>Harmonic approximation.</b> Expand around the minimum. The first derivative is zero there, so </p><div class=\"dm\">$$ U(r)\\approx U_0+\\tfrac12K(r-a)^2,\\qquad K=U''(a). $$</div><p> Each bond becomes a spring of constant $K$. This is the starting point of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>.</p><p><b>What it misses.</b> The real curve is <em>asymmetric</em>: steep on the compression side, soft on the stretching side. The cubic term in the expansion is what produces thermal expansion (<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a>) and phonon–phonon collisions.</p>",
"secs": [
"sec:whyform",
"sec:bonds"
],
"secn": [
"1.3",
"1.4",
"1.5"
],
"figs": [
"fig:potential"
]
},
{
"id": "1.8",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:whyform\">§1.3</a>–<a class=\"xr\" href=\"#b/sec:bonds\">§1.5</a> Why solids form; bonds",
"k": "S",
"s": false,
"q": "<p>List the five types of bond with an example each. Why do they matter?</p>",
"a": "<ul><li><b>Ionic</b> (NaCl): an electron is transferred, and the ions attract by Coulomb force. </li><li><b>Covalent</b> (diamond, Si): electrons are shared in directed bonds between neighbours. </li><li><b>Metallic</b> (Na, Cu): valence electrons are shared by the whole crystal, a “sea” around the ions. </li><li><b>Hydrogen bond</b> (ice). </li><li><b>Van der Waals</b> (solid argon): the weakest, from fluctuating dipoles. </li></ul><p><b>Why they matter.</b> The type of bond decides the mechanical, electrical, optical and magnetic properties. Explaining the properties of a material from its bonds is one of the main goals of solid state physics. The metallic bond is the one the electron chapters treat most, with free electrons and nearly free electrons.</p>",
"secs": [
"sec:whyform",
"sec:bonds"
],
"secn": [
"1.3",
"1.4",
"1.5"
],
"figs": [
"fig:potential"
]
},
{
"id": "1.9",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:whyform\">§1.3</a>–<a class=\"xr\" href=\"#b/sec:bonds\">§1.5</a> Why solids form; bonds",
"k": "C",
"s": false,
"q": "<p>Why is it hard to predict which crystal structure a material chooses? Give two examples of elements with several structures.</p>",
"a": "<p><b>Why it is hard.</b> A structure is chosen by minimising the (free) energy. The energy differences between candidate structures are often smaller than the errors of our best approximations, such as DFT (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a>). So the calculation cannot reliably tell which structure wins.</p><p><b>Examples.</b> Carbon exists as diamond and graphite; iron as bcc and fcc. Both switch structure with temperature or pressure. The free energies cross because the entropy term $-TS$ (vibrations) differs between the structures.</p>",
"secs": [
"sec:whyform",
"sec:bonds"
],
"secn": [
"1.3",
"1.4",
"1.5"
],
"figs": []
},
{
"id": "1.10",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:whyform\">§1.3</a>–<a class=\"xr\" href=\"#b/sec:bonds\">§1.5</a> Why solids form; bonds",
"k": "C",
"s": false,
"q": "<p>What holds solid argon together, if the atoms have closed shells and no permanent dipole?</p>",
"a": "<p><b>The puzzle.</b> Argon has closed shells, so there is no electron to share or transfer and no permanent dipole. Yet it solidifies at 84&thinsp;K.</p><p><b>London's explanation (1930), which is quantum mechanical.</b></p><ol><li>Even in the ground state the electron cloud fluctuates (zero-point motion). At each instant the atom has a small dipole $\\mathbf p_1$, although its average is zero. </li><li>This dipole produces a field $\\propto p_1/r^3$ at the neighbour, which induces a dipole $p_2\\propto\\alpha p_1/r^3$ ($\\alpha$ is the polarisability). </li><li>The interaction energy of the two dipoles is $\\propto p_1p_2/r^3\\propto p_1^2/r^6$. It is always attractive, because the induced dipole lines up with the field that created it, and it does not average to zero. </li></ol><p><b>Result.</b> The van der Waals (dispersion) force, with energy $\\propto-1/r^6$. It is weak, which is why argon melts at 84&thinsp;K.</p>",
"secs": [
"sec:whyform",
"sec:bonds"
],
"secn": [
"1.3",
"1.4",
"1.5"
],
"figs": []
},
{
"id": "1.11",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:plan\">§1.6</a> The plan of approximations",
"k": "S",
"s": true,
"q": "<p>List, in order, the chain of approximations of the course, with the chapter where each is used.</p>",
"a": "<p><b>Start.</b> The exact Hamiltonian <a class=\"xr\" href=\"#b/eq:manybody\">(6.1)</a> contains the kinetic energy of all electrons and ions and all the Coulomb interactions between them. Its eigenfunctions depend on $10^{23}$ coordinates, so it cannot be solved. The course simplifies it in five steps.</p><ol><li><b>Born–Oppenheimer</b> (<a class=\"xr\" href=\"#b/sec:BO\">§6.2</a>). Ions are thousands of times heavier, so they move much more slowly. The electrons adjust instantly to the current ionic positions, and the two problems separate. </li><li><b>Ions.</b><ul><li>They sit on a periodic lattice: Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:lattice\">2</a> for real space, Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:reciprocal\">3</a> for reciprocal space, Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a> for how we see it. </li><li>They oscillate around their positions like masses on springs, the harmonic approximation (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>). </li><li>Quantising these oscillations gives phonons and the specific heat (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>). </li></ul></li><li><b>Electrons.</b><ul><li>Replace the interaction with all the other electrons by an average potential: Hartree, then Hartree–Fock, then DFT (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a>). </li><li>Each electron then moves independently in a periodic potential, and the Bloch theorem fixes the form of its states (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>). </li><li>The energies form bands (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>), and conduction follows from the bands (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:transport\">9</a>). </li></ul></li><li><b>Statistics</b> (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a>). To go from one-particle states to $10^{23}$ particles at temperature $T$: Fermi–Dirac for electrons, Bose–Einstein for phonons. </li><li><b>Superconductivity</b> (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>). Here the independent-electron picture breaks down: helped by the lattice vibrations, electrons pair up and form a collective quantum state. </li></ol><p><b>How to say it.</b> For each step, name the approximation, say why it is reasonable (mass ratio, $\\lambda_{\\mathrm{th}}\\ll a$, small oscillations, mean field), and say where it fails (strong correlations, anharmonicity, superconductivity).</p>",
"secs": [
"sec:plan"
],
"secn": [
"1.6"
],
"figs": []
},
{
"id": "1.12",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:plan\">§1.6</a> The plan of approximations",
"k": "S",
"s": false,
"q": "<p>What is a quasi-particle? Give four examples from the course and say what each is a collective excitation of.</p>",
"a": "<p><b>Definition.</b> A collective excitation of many particles that behaves like a single particle, with an energy and a momentum-like label ($\\hbar\\mathbf q$ or $\\hbar\\mathbf k$). It is not a fundamental particle: it exists only inside the solid.</p><p><b>Examples.</b></p><ul><li><b>Phonon</b>: a quantum of a vibration mode of all the ions together, with energy $\\hbar\\omega(\\mathbf q)$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>). </li><li><b>Bloch electron</b>: an electron “dressed” by the periodic lattice. It has crystal momentum $\\hbar\\mathbf k$ and an effective mass $m^*$, which can differ a lot from $m$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>, <a class=\"xr\" href=\"#b/ch:transport\">9</a>). </li><li><b>Hole</b>: the collective behaviour of an almost full band, described as one positive particle at the missing state (<a class=\"xr\" href=\"#b/sec:holes\">§9.8</a>). </li><li><b>Cooper pair</b>: two electrons bound through the lattice, acting as a boson of charge $-2e$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>). </li></ul><p><b>Why the idea is powerful.</b> A hard many-body problem becomes a gas of nearly independent quasi-particles, to which the statistics of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a> can be applied.</p>",
"secs": [
"sec:plan"
],
"secn": [
"1.6"
],
"figs": []
},
{
"id": "1.13",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:history\">§1.7</a> A short history",
"k": "S",
"s": false,
"q": "<p>Give the timeline of the main discoveries in the book, from the electron to the high-temperature superconductors. For each one, say in which chapter it comes back.</p>",
"a": "<p><b>The timeline</b> (<a class=\"xr\" href=\"#b/sec:history\">§1.7</a>), with the chapter where each idea is used:</p><table class=\"dt\"><tr><th>Year</th><th>Discovery</th><th>Where in the book</th></tr><tr><td>1897</td><td>Thomson: the electron</td><td>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a>–<a class=\"xr\" href=\"#b/ch:transport\">9</a></td></tr><tr><td>1911</td><td>Rutherford: the nucleus. Kamerlingh Onnes: superconductivity of Hg below 4.2&thinsp;K</td><td><a class=\"xr\" href=\"#b/sec:zerores\">§12.1</a></td></tr><tr><td>1912–13</td><td>von Laue, the Braggs: X-ray diffraction by crystals</td><td>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a></td></tr><tr><td>1925–26</td><td>Heisenberg, Schrödinger: quantum mechanics</td><td>everywhere from Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a></td></tr><tr><td>1928</td><td>Bloch theorem</td><td>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a></td></tr><tr><td>1933</td><td>Meissner–Ochsenfeld effect</td><td><a class=\"xr\" href=\"#b/sec:meissner\">§12.2</a></td></tr><tr><td>1947</td><td>Bardeen, Brattain, Shockley: the transistor</td><td>band theory, Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a></td></tr><tr><td>1950</td><td>Ginzburg–Landau theory</td><td><a class=\"xr\" href=\"#b/sec:gl\">§12.9</a></td></tr><tr><td>1957</td><td>BCS theory</td><td><a class=\"xr\" href=\"#b/sec:bcs\">§12.15</a></td></tr><tr><td>1964–65</td><td>Hohenberg, Kohn, Sham: DFT</td><td>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:manyelectrons\">6</a></td></tr><tr><td>1986</td><td>Bednorz, Müller: cuprate superconductors</td><td><a class=\"xr\" href=\"#b/sec:zerores\">§12.1</a></td></tr></table><p><b>How to remember it.</b> Two stories run in parallel. The first is the structure and the electrons: diffraction (1912), quantum mechanics (1925), Bloch (1928), DFT (1964). The second is superconductivity: discovery (1911), Meissner (1933), Ginzburg–Landau (1950), BCS (1957), cuprates (1986). It took 46 years, from 1911 to 1957, to explain superconductivity, because it needed quantum mechanics and the theory of electrons in solids first.</p>",
"secs": [
"sec:history"
],
"secn": [
"1.7"
],
"figs": []
},
{
"id": "1.14",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "<a class=\"xr\" href=\"#b/sec:history\">§1.7</a> A short history",
"k": "C",
"s": false,
"q": "<p>Put in time order: BCS theory, Bloch theorem, X-ray diffraction by crystals, Meissner effect, density functional theory, Ginzburg–Landau theory.</p>",
"a": "<p>X-ray diffraction (1912–13), Bloch theorem (1928), Meissner effect (1933), Ginzburg–Landau theory (1950), BCS theory (1957), density functional theory (1964–65).</p><p>A check that helps: Ginzburg–Landau (1950) comes <em>before</em> BCS (1957). That is why GL theory has a “superconducting carrier” of unknown charge $q_s$: only BCS, and the flux-quantisation measurements of 1961, showed that the carriers are pairs with charge $2e$.</p>",
"secs": [
"sec:history"
],
"secn": [
"1.7"
],
"figs": []
},
{
"id": "1.15",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Which arguments of this chapter will you reuse in the exam answers on lattice vibrations [Q23] and on the approximations for electrons [Q40]?</p>",
"a": "<p><b>[Q23], lattice vibrations, opens with:</b></p><ul><li>Ions are classical because $\\lambda_{\\mathrm{th}}=0.3$&thinsp;Å $\\ll a=3.7$&thinsp;Å. So vibrations are first solved with Newton's equations. </li><li>The harmonic approximation from <a class=\"xr\" href=\"#b/fig:potential\">Fig.&nbsp;1.1</a>: expanding $U$ to second order gives linear equations of motion, and the normal modes follow. </li></ul><p><b>[Q40], electron approximations, opens with:</b></p><ul><li>The full many-body Hamiltonian cannot be solved. </li><li>The solid is split into ions (nucleus plus core) and valence electrons. </li><li>Born–Oppenheimer, justified by the mass ratio $M/m\\sim10^4$–$10^5$. </li><li>Electrons are quantum, $\\lambda\\sim a$, so we need wave functions. </li><li>Then the mean-field chain: Hartree, Hartree–Fock, DFT. </li></ul>",
"secs": [],
"secn": [],
"figs": [
"fig:potential"
]
},
{
"id": "1.16",
"t": "intro",
"ch": "1",
"chap": "What a solid is, and how we will describe it",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The asymmetry of the curve in <a class=\"xr\" href=\"#b/fig:potential\">Fig.&nbsp;1.1</a> appears again in two places of the book. Where, and why is it the same physics?</p>",
"a": "<p><b>1. Thermal expansion</b> (<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a>). At higher $T$ the ions oscillate with larger amplitude. Because the well is softer for stretching than for compression, they spend more time at $r&gt;a$, so the mean distance grows with $T$. In a perfectly parabolic well the mean would stay at $a$ and there would be no expansion.</p><p><b>2. Finite thermal conductivity</b> (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>). The cubic and higher (anharmonic) terms couple the normal modes, so phonons collide. Umklapp collisions limit the phonon mean free path. In a purely harmonic crystal phonons never scatter and $\\kappa$ would be infinite.</p><p><b>Same physics.</b> Both come from the terms beyond second order in the expansion of $U(r)$. The harmonic approximation is exactly the one that neglects them.</p>",
"secs": [],
"secn": [],
"figs": [
"fig:potential"
]
},
{
"id": "2.1",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:latticebasis\">§2.1</a>–<a class=\"xr\" href=\"#b/sec:bravais\">§2.2</a> Lattice, basis, Bravais lattice",
"k": "S",
"s": true,
"q": "<p>Say aloud: crystal structure $=$ ? Explain the difference between a lattice point and an atom, with an example.</p>",
"a": "<p><b>Crystal structure $=$ lattice $+$ basis.</b></p><p><b>Lattice.</b> A <em>geometrical</em> object: an infinite set of points. It is the rule that says where the copies go.</p><p><b>Basis.</b> A <em>physical</em> object: the group of atoms (with species and relative positions) attached identically, with the same orientation, to every lattice point.</p><p><b>Lattice points are not atoms.</b> They are reference points. Atoms and points coincide only when the basis has one atom <em>and</em> we choose to place it on the lattice point. Shifting the whole basis by a constant vector gives the same crystal with the same lattice.</p><p><b>Example: a plane of NaCl</b> (<a class=\"xr\" href=\"#b/fig:nacl\">Fig.&nbsp;2.1</a>). Na$^+$ and Cl$^-$ alternate on a square grid. Neighbouring ions are not equivalent, because they are different species, so the lattice is the square lattice of red crosses and the basis is the pair Cl&thinsp;+&thinsp;Na.</p><p><b>Size of the basis.</b> One atom (most metals), two (NaCl, diamond, graphene), or thousands (protein crystals).</p><p><b>Infinite crystal.</b> For the bulk we imagine the crystal infinite, so that every cell is equivalent. Surfaces are treated separately (<a class=\"xr\" href=\"#b/sec:surfaces\">§2.10</a>).</p>",
"secs": [
"sec:latticebasis",
"sec:bravais"
],
"secn": [
"2.1",
"2.2"
],
"figs": [
"fig:nacl"
]
},
{
"id": "2.2",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:latticebasis\">§2.1</a>–<a class=\"xr\" href=\"#b/sec:bravais\">§2.2</a> Lattice, basis, Bravais lattice",
"k": "S",
"s": true,
"q": "<p>Give the three definitions of a Bravais lattice and say what each is good for.</p>",
"a": "<p><b>(1) Physical.</b> An infinite set of points in which every point has exactly the same surroundings: the same arrangement of neighbours <em>and</em> the same orientation. Standing on any point, you cannot tell which one you are on. Good for recognising whether a pattern is Bravais (see the honeycomb).</p><p><b>(2) Mathematical.</b> The set of all </p><div class=\"dm\">$$ \\vR=n_1\\va_1+n_2\\va_2+n_3\\va_3,\\qquad n_i\\in\\mathbb Z\\qquad(2.1), $$</div><p> with $\\va_1,\\va_2,\\va_3$ not coplanar (the primitive vectors). It builds the lattice outwards from the generators. The choice of primitive vectors is <em>not unique</em>: many triples generate the same set. Good for calculations: cell volumes, reciprocal lattice, Fourier series.</p><p><b>(3) Symmetry.</b> Start from the crystal and collect the set $\\mathcal T$ of rigid translations that move it onto itself. $\\mathcal T$ is</p><ul><li>closed under addition and subtraction (next item); </li><li>discrete: no arbitrarily small translations; </li><li>not contained in a plane. </li></ul><p>One then <em>proves</em> that such a set has the form <a class=\"xr\" href=\"#b/eq:bravais\">(2.1)</a>, so the formula of definition 2 becomes a theorem, not an assumption.</p><p><b>Why definition 3 matters.</b> It connects with physics. Physical quantities, such as electron density $n(\\vr)$ and potential $V(\\vr)$, are invariant exactly under the translations of $\\mathcal T$: </p><div class=\"dm\">$$ n(\\vr+\\vR)=n(\\vr). $$</div><p> This invariance is what diffraction (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a>) and the Bloch theorem (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>) use.</p>",
"secs": [
"sec:latticebasis",
"sec:bravais"
],
"secn": [
"2.1",
"2.2"
],
"figs": [
"fig:nacl"
]
},
{
"id": "2.3",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:latticebasis\">§2.1</a>–<a class=\"xr\" href=\"#b/sec:bravais\">§2.2</a> Lattice, basis, Bravais lattice",
"k": "C",
"s": false,
"q": "<p>Why is the set $\\mathcal T$ closed under addition and subtraction, and why can it not contain arbitrarily small translations?</p>",
"a": "<p><b>Addition.</b> If the translation by $\\vR$ leaves the crystal unchanged, and so does the one by $\\vR'$, then doing one after the other also leaves it unchanged. The composition is the translation by $\\vR+\\vR'$.</p><p><b>Subtraction.</b> Undoing a symmetry is also a symmetry, so $-\\vR\\in\\mathcal T$, and so is $\\vR-\\vR'$. The zero vector (do nothing) is in $\\mathcal T$ too.</p><p><b>No arbitrarily small translations.</b> Atoms sit at a finite distance from each other. A translation much shorter than the interatomic distance would move each atom to a place where there is no atom. So there is a minimum non-zero length in $\\mathcal T$, and the set is discrete.</p><p><b>In group language</b> (<a class=\"xr\" href=\"#b/sec:symops\">§2.4</a>), $\\mathcal T$ is a group: an infinite discrete abelian group of translations.</p>",
"secs": [
"sec:latticebasis",
"sec:bravais"
],
"secn": [
"2.1",
"2.2"
],
"figs": []
},
{
"id": "2.4",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:cells\">§2.3</a> Cells",
"k": "S",
"s": true,
"q": "<p>Define primitive, conventional and Wigner–Seitz cells. Which one has all the symmetry of the lattice? How many lattice points are in each?</p>",
"a": "<p><b>Primitive (unit) cell.</b></p><ul><li>A region that, translated by all $\\vR$, fills space with no overlaps and no gaps. </li><li>It contains exactly one lattice point; corner points are shared, so eight corners of $\\frac18$ each give one. </li><li>Infinitely many shapes are possible, but all have the same volume, the volume per lattice point: </p><div class=\"dm\">$$ V_{\\mathrm{cell}}=|\\va_1\\cdot(\\va_2\\times\\va_3)|,\\qquad A_{\\mathrm{cell}}=|\\va_1\\times\\va_2|\\text{ in 2D}\\qquad(2.2). $$</div><p> </li><li>The simplest choice is the parallelepiped spanned by the primitive vectors. </li></ul><p><b>Conventional cell.</b></p><ul><li>Larger, with more than one lattice point, but it shows the full symmetry at a glance. </li><li>Cube of bcc: 2 points ($8\\times\\frac18+1$). Cube of fcc: 4 points ($8\\times\\frac18+6\\times\\frac12$). Rectangle of the centred rectangular lattice: 2 points. </li></ul><p><b>Wigner–Seitz cell.</b></p><ul><li>The set of points of space closer to a given lattice point than to any other. </li><li>It is primitive, with one point, <em>and</em> it has all the point symmetries of the lattice. A generic primitive cell, such as a slanted parallelogram, does not. </li><li>It is built from distances only, so any symmetry of the lattice maps it onto itself. </li></ul><p><b>Why it matters later.</b> The WS cell of the reciprocal lattice is the first Brillouin zone (<a class=\"xr\" href=\"#b/sec:rlprops\">§3.4</a>), where all electron and phonon wave vectors are labelled.</p>",
"secs": [
"sec:cells"
],
"secn": [
"2.3"
],
"figs": [
"fig:ws"
]
},
{
"id": "2.5",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:cells\">§2.3</a> Cells",
"k": "D",
"s": false,
"q": "<p>Show that in a rectangular lattice the cells spanned by $(\\va,\\vb)$ and by $(\\va,\\va+\\vb)$ have the same area. Why must this be true in general?</p>",
"a": "<p><b>Calculation.</b> By bilinearity of the cross product: </p><div class=\"dm\">$$ \\va\\times(\\va+\\vb)=\\va\\times\\va+\\va\\times\\vb=\\va\\times\\vb, $$</div><p> because $\\va\\times\\va=0$. So the two areas $|\\va\\times\\vb|$ are equal.</p><p><b>Geometrically.</b> The second parallelogram has the same base $\\va$ and the same height, since $\\vb$ and $\\va+\\vb$ have the same component perpendicular to $\\va$. It is a shear of the first.</p><p><b>In general.</b> Every primitive cell contains exactly one lattice point. With $N$ cells in a large volume $V$, each cell has volume $V/N$ whatever its shape. Algebraically, two sets of primitive vectors are related by an integer matrix with determinant $\\pm1$, which preserves the volume.</p>",
"secs": [
"sec:cells"
],
"secn": [
"2.3"
],
"figs": [
"fig:ws"
]
},
{
"id": "2.6",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:cells\">§2.3</a> Cells",
"k": "S",
"s": false,
"q": "<p>Describe out loud the Wigner–Seitz construction, and the shape of the cell for the square, centred rectangular and hexagonal lattices.</p>",
"a": "<p><b>Construction</b> (<a class=\"xr\" href=\"#b/fig:ws\">Fig.&nbsp;2.2</a>):</p><ol><li>Pick a lattice point and join it with segments to its neighbours: nearest, next-nearest, and so on. </li><li>Draw the perpendicular bisector of each segment, a line in 2D or a plane in 3D, through its midpoint. </li><li>The smallest region around the point enclosed by these bisectors is the WS cell. Every point inside is closer to the chosen point than to any other. </li></ol><p>Usually only nearest and next-nearest neighbours matter; farther bisectors lie outside.</p><p><b>Shapes.</b></p><ul><li>Square lattice: a square, bounded by the four nearest neighbours. </li><li>Centred rectangular: an <em>irregular</em> hexagon. Its sides are not all equal, reflecting the lower $C_2$ symmetry. </li><li>Hexagonal: a <em>regular</em> hexagon, from the six equivalent nearest neighbours, with $C_6$ symmetry. </li></ul><p><b>In 3D.</b> bcc gives a truncated octahedron and fcc a rhombic dodecahedron. These are the Brillouin zones of fcc and bcc respectively, since the two lattices are reciprocal to each other.</p>",
"secs": [
"sec:cells"
],
"secn": [
"2.3"
],
"figs": [
"fig:ws"
]
},
{
"id": "2.7",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:cells\">§2.3</a> Cells",
"k": "C",
"s": false,
"q": "<p>Cell or basis: which one tiles space, and do the atoms of the basis have to lie inside the cell?</p>",
"a": "<p><b>The cell</b> is a region of space that tiles space when translated by the lattice vectors. <b>The basis</b> is a set of atoms attached to each lattice point.</p><p><b>No</b>, the atoms of the basis do not have to lie inside any particular cell. The basis is defined by positions relative to the lattice point. You can always translate an atom by a lattice vector to bring it into a chosen cell, but nothing forces you to.</p><p><b>Why the distinction matters.</b> When counting atoms per cell, or writing the structure factor (<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a>), you count basis atoms, not points inside a drawn region.</p>",
"secs": [
"sec:cells"
],
"secn": [
"2.3"
],
"figs": []
},
{
"id": "2.8",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:symops\">§2.4</a> Symmetry operations",
"k": "S",
"s": true,
"q": "<p>List the three kinds of symmetry operations of an infinite periodic structure, and the four group axioms.</p>",
"a": "<p><b>Symmetry operation:</b> a transformation after which the structure looks exactly as before.</p><p><b>Three kinds.</b></p><ol><li><b>Translations</b> by lattice vectors $\\vR$. </li><li><b>Point operations</b>, which leave at least one point fixed:<ul><li>rotations $C_n$ by $2\\pi/n$ about an axis; </li><li>reflections $\\sigma$ in a plane (a line in 2D); </li><li>the inversion $\\vr\\to-\\vr$ through a point. </li></ul></li><li><b>Combined operations</b>, which are symmetries only as a whole:<ul><li>glide: a reflection followed by a translation by a <em>fraction</em> of a lattice vector, parallel to the mirror; </li><li>screw: a rotation followed by a fractional translation along the axis. </li></ul><p>Neither part alone is a symmetry. </li></ol></p><p><b>Group axioms.</b></p><ul><li><b>Closure:</b> two operations in a row give an operation of the set. </li><li><b>Associativity:</b> $(AB)C=A(BC)$. The product is <em>not</em> necessarily commutative; a rotation and a reflection usually do not commute. </li><li><b>Identity</b> $E$: do nothing. </li><li><b>Inverse:</b> each $R$ has $R^{-1}$ with $RR^{-1}=E$. </li></ul><p><b>Names.</b> The set of <em>all</em> symmetry operations is the <b>space group</b>. The operations that keep one point fixed form the <b>point group</b>.</p>",
"secs": [
"sec:symops"
],
"secn": [
"2.4"
],
"figs": []
},
{
"id": "2.9",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:symops\">§2.4</a> Symmetry operations",
"k": "C",
"s": false,
"q": "<p>Is inversion the same as $C_2$? Answer in 2D and in 3D.</p>",
"a": "<p><b>In 2D, yes.</b> Inversion sends $(x,y)\\to(-x,-y)$. A rotation by $180^\\circ$ about the origin does exactly the same, since $\\cos\\pi=-1$ and $\\sin\\pi=0$.</p><p><b>In 3D, no.</b> Inversion is $(x,y,z)\\to(-x,-y,-z)$, with matrix $-\\mathbb 1$ of determinant $-1$. $C_2$ about $z$ is $(x,y,z)\\to(-x,-y,z)$, with determinant $+1$. A rotation is a proper operation and keeps handedness. Inversion turns a left hand into a right hand. In fact inversion $=C_2\\times\\sigma_h$ (rotation followed by the mirror perpendicular to the axis).</p><p><b>Why it matters.</b> Inversion symmetry decides piezo- and pyroelectricity (<a class=\"xr\" href=\"#b/sec:symconseq\">§2.11</a>).</p>",
"secs": [
"sec:symops"
],
"secn": [
"2.4"
],
"figs": []
},
{
"id": "2.10",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:2d\">§2.5</a> The five 2D lattices",
"k": "S",
"s": true,
"q": "<p>Draw the five 2D Bravais lattices from memory and give, for each, the conditions on $|\\va_1|,|\\va_2|,\\gamma$, the rotations and the number of mirror lines.</p>",
"a": "<p><b>Where they come from.</b> Tile the plane with one repeated figure: squares, or equilateral triangles (hexagons). Deforming a square gives rectangles and parallelograms. Deforming the triangle gives nothing new.</p><p><b>The five</b> (<a class=\"xr\" href=\"#b/fig:bravais2d\">Fig.&nbsp;2.3</a>):</p><table class=\"dt\"><tr><th>Lattice</th><th>vectors</th><th>rotations</th><th>mirrors</th></tr><tr><td>Square</td><td>$|\\va_1|=|\\va_2|$, $\\gamma=90^\\circ$</td><td>$C_4$ ($C_2$)</td><td>4</td></tr><tr><td>Rectangular</td><td>$|\\va_1|\\neq|\\va_2|$, $\\gamma=90^\\circ$</td><td>$C_2$</td><td>2</td></tr><tr><td>Centred rect.</td><td>$|\\va_1|=|\\va_2|$, $\\gamma\\neq60,90,120^\\circ$</td><td>$C_2$</td><td>2</td></tr><tr><td>Hexagonal</td><td>$|\\va_1|=|\\va_2|$, $\\gamma=120^\\circ$</td><td>$C_6$ ($C_3$, $C_2$)</td><td>6</td></tr><tr><td>Oblique</td><td>$|\\va_1|\\neq|\\va_2|$, any $\\gamma$</td><td>$C_2$</td><td>0</td></tr></table><p><b>Mirrors to draw.</b></p><ul><li>Square: the two axes and the two diagonals. </li><li>Rectangular: the two axes. </li><li>Centred rectangular: the two axes of the conventional rectangle, which are the diagonals of the rhombic primitive cell. </li><li>Hexagonal: three through the atoms and three between them. </li></ul><p><b>Centred rectangular primitive cell.</b> Choose $|\\va_1|=|\\va_2|$ along the rhombus. The excluded angles are the ones that would turn it into square ($90^\\circ$) or hexagonal ($60^\\circ$, $120^\\circ$).</p>",
"secs": [
"sec:2d"
],
"secn": [
"2.5"
],
"figs": [
"fig:bravais2d",
"fig:honeycomb"
]
},
{
"id": "2.11",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:2d\">§2.5</a> The five 2D lattices",
"k": "C",
"s": true,
"q": "<p>Why does centring a square give nothing new, while centring a rectangle does? Why are there 5 lattices but 4 crystal systems?</p>",
"a": "<p><b>Centred square.</b> Add a point at the centre of each square of side $a$. The new nearest-neighbour distance is $a/\\sqrt2$ along the diagonals, and all points have four neighbours at $90^\\circ$. It is again a square lattice, smaller by $\\sqrt2$ and rotated by $45^\\circ$. Nothing new.</p><p><b>Centred rectangle.</b> The result has no fourfold axis and is not a rectangular lattice either. Its primitive cell is a rhombus, with equal sides at an angle that is not special. It is a genuinely different set of points, so it counts as a new Bravais lattice.</p><p><b>5 lattices but 4 systems.</b> A crystal system groups lattices by their <em>point symmetry</em>. Rectangular and centred rectangular both have $C_2$ plus two mirrors, so they belong to the same system. The four systems are oblique, rectangular, square and hexagonal.</p>",
"secs": [
"sec:2d"
],
"secn": [
"2.5"
],
"figs": []
},
{
"id": "2.12",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:2d\">§2.5</a> The five 2D lattices",
"k": "C",
"s": false,
"q": "<p>Does every Bravais lattice have inversion symmetry? Why? Does every crystal?</p>",
"a": "<p><b>Every Bravais lattice: yes.</b> Take any lattice point as origin. If $\\vR=\\sum n_i\\va_i$ is a lattice vector, then $-\\vR=\\sum(-n_i)\\va_i$ is one too, because the $-n_i$ are integers. So $\\vr\\to-\\vr$ maps the lattice onto itself. That is why even the oblique lattice has $C_2$, which in 2D is the inversion.</p><p><b>Every crystal: no.</b> A basis without an inversion centre, such as zincblende or quartz, removes this symmetry from the crystal (<a class=\"xr\" href=\"#b/sec:groups\">§2.9</a>). This is how piezoelectric crystals exist.</p>",
"secs": [
"sec:2d"
],
"secn": [
"2.5"
],
"figs": []
},
{
"id": "2.13",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:2d\">§2.5</a> The five 2D lattices",
"k": "D",
"s": true,
"q": "<p>Prove that the honeycomb of graphene is not a Bravais lattice, and say what it is.</p>",
"a": "<p><b>Test the physical definition:</b> every point must have the same surroundings with the same orientation. Look at the nearest neighbours of the two kinds of site (<a class=\"xr\" href=\"#b/fig:honeycomb\">Fig.&nbsp;2.4</a>):</p><ul><li>From an A site the three bonds point at $0^\\circ$, $120^\\circ$, $240^\\circ$. </li><li>From a B site they point at $180^\\circ$, $300^\\circ$, $60^\\circ$. </li></ul><p><b>Conclusion.</b> Both sites have three neighbours at the same distance, so the same arrangement, but the two stars are mirror images of each other (rotated by $180^\\circ$). No translation takes A to B and leaves the pattern unchanged, so the definition fails.</p><p><b>What it is.</b> A <b>hexagonal Bravais lattice</b> (the A sites, with primitive vectors $\\va_1,\\va_2$ at $120^\\circ$) with a <b>two-atom basis</b>: A at $0$ and B at $\\mathbf d$, a nearest-neighbour vector.</p><p><b>Consequence.</b> Two atoms per cell, so graphene has optical phonon branches (<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a>). Its structure factor also matters in diffraction.</p>",
"secs": [
"sec:2d"
],
"secn": [
"2.5"
],
"figs": [
"fig:honeycomb",
"fig:bravais2d"
]
},
{
"id": "2.14",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:restriction\">§2.6</a> The crystallographic restriction",
"k": "D",
"s": true,
"q": "<p>Prove that a lattice can only have rotation axes of order $n=1,2,3,4,6$. Say every step aloud while drawing the figure.</p>",
"a": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:restriction\">Fig.&nbsp;2.5</a>). A and B are lattice points at the <em>minimum</em> distance $a$ along some row. Suppose the rotation by $\\theta$ is a symmetry.</p><p><b>(1)</b> Rotate by $\\theta$ about A. It is a symmetry, so B goes to a point B$'$ that is also a lattice point.</p><p><b>(2)</b> Every lattice point is equivalent, so the same rotation about B is also a symmetry. If $\\theta$ is a symmetry, so is its inverse $-\\theta$. Rotate by $-\\theta$ about B: A goes to a lattice point A$'$.</p><p><b>(3)</b> By the symmetry of the construction, A$'$ and B$'$ are at the same height above AB, so A$'$B$'$ is parallel to AB. Points on a lattice row parallel to AB are spaced by $a$, because the lattice looks the same everywhere and $a$ is the period along that direction. So the distance between A$'$ and B$'$ must be an integer multiple of $a$.</p><p><b>(4)</b> Compute it from the figure. The segment B$'$A$'$ equals $a$ minus the two horizontal projections $a\\cos\\theta$ of the rotated segments: </p><div class=\"dm\">$$ |\\mathrm{B'A'}|=a-2a\\cos\\theta=ma,\\ m\\in\\mathbb Z\\quad\\Longrightarrow\\quad\\cos\\theta=\\frac{1-m}{2}\\qquad(2.3). $$</div><p> If $\\theta&gt;90^\\circ$ the projections change sign and the formula still holds, with $m&gt;1$.</p><p><b>(5)</b> Since $-1\\le\\cos\\theta\\le1$, only $m=-1,0,1,2,3$ are allowed. They give $\\theta=0^\\circ,60^\\circ,90^\\circ,120^\\circ,180^\\circ$, so $n=1,6,4,3,2$. Five-fold, seven-fold and higher axes are impossible. $\\blacksquare$</p><p><b>Two traps to mention.</b></p><ul><li>Why the minimum distance: if A$'$ and B$'$ ended up closer than $a$ and distinct, there would be a lattice vector shorter than $a$ in that direction. So every candidate distance is $ma$. </li><li>The theorem is about translations <em>and</em> rotations together. A molecule can have $C_5$; a periodic crystal cannot. </li></ul>",
"o": {
"intro": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:restriction\">Fig.&nbsp;2.5</a>). A and B are lattice points at the <em>minimum</em> distance $a$ along some row. Suppose the rotation by $\\theta$ is a symmetry.</p>",
"steps": [
"<p>Rotate by $\\theta$ about A. It is a symmetry, so B goes to a point B$'$ that is also a lattice point.</p>",
"<p>Every lattice point is equivalent, so the same rotation about B is also a symmetry. If $\\theta$ is a symmetry, so is its inverse $-\\theta$. Rotate by $-\\theta$ about B: A goes to a lattice point A$'$.</p>",
"<p>By the symmetry of the construction, A$'$ and B$'$ are at the same height above AB, so A$'$B$'$ is parallel to AB. Points on a lattice row parallel to AB are spaced by $a$, because the lattice looks the same everywhere and $a$ is the period along that direction. So the distance between A$'$ and B$'$ must be an integer multiple of $a$.</p>",
"<p>Compute it from the figure. The segment B$'$A$'$ equals $a$ minus the two horizontal projections $a\\cos\\theta$ of the rotated segments: </p><div class=\"dm\">$$ |\\mathrm{B'A'}|=a-2a\\cos\\theta=ma,\\ m\\in\\mathbb Z\\quad\\Longrightarrow\\quad\\cos\\theta=\\frac{1-m}{2}\\qquad(2.3). $$</div><p> If $\\theta&gt;90^\\circ$ the projections change sign and the formula still holds, with $m&gt;1$.</p>",
"<p>Since $-1\\le\\cos\\theta\\le1$, only $m=-1,0,1,2,3$ are allowed. They give $\\theta=0^\\circ,60^\\circ,90^\\circ,120^\\circ,180^\\circ$, so $n=1,6,4,3,2$. Five-fold, seven-fold and higher axes are impossible. $\\blacksquare$</p>"
]
},
"secs": [
"sec:restriction"
],
"secn": [
"2.6"
],
"figs": [
"fig:restriction"
]
},
{
"id": "2.15",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:restriction\">§2.6</a> The crystallographic restriction",
"k": "C",
"s": false,
"q": "<p>Fill the table from memory: for $m=-1,0,1,2,3$ give $\\cos\\theta$, $\\theta$ and $n$. Why is $m=4$ excluded?</p>",
"a": "<table class=\"dt\"><tr><th>$m$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th></tr><tr><td>$\\cos\\theta=(1-m)/2$</td><td>$1$</td><td>$\\frac12$</td><td>$0$</td><td>$-\\frac12$</td><td>$-1$</td></tr><tr><td>$\\theta$</td><td>$0^\\circ$</td><td>$60^\\circ$</td><td>$90^\\circ$</td><td>$120^\\circ$</td><td>$180^\\circ$</td></tr><tr><td>$n$</td><td>1</td><td>6</td><td>4</td><td>3</td><td>2</td></tr></table><p>$m=4$ would need $\\cos\\theta=-\\frac32$, and $m=-2$ would need $\\cos\\theta=\\frac32$. Both are impossible, so the list is complete.</p><p><b>Check by tiling.</b> Squares ($C_4$), triangles ($C_3$, $C_6$) and rectangles ($C_2$) tile the plane. Regular pentagons leave gaps.</p>",
"secs": [
"sec:restriction"
],
"secn": [
"2.6"
],
"figs": []
},
{
"id": "2.16",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:restriction\">§2.6</a> The crystallographic restriction",
"k": "C",
"s": false,
"q": "<p>What did Shechtman observe in 1982, and how did it change the definition of a crystal?</p>",
"a": "<p><b>The observation.</b> Sharp diffraction spots with <em>ten-fold</em> symmetry in a rapidly cooled Al–Mn alloy. Sharp spots mean long-range order, but a ten-fold axis is forbidden for a periodic lattice by the theorem above.</p><p><b>The explanation.</b> A <b>quasicrystal</b>: ordered but not periodic, a 3D relative of the Penrose tiling. He was mocked for years, then received the Nobel prize in 2011.</p><p><b>New definition</b> (International Union of Crystallography): a crystal is “any solid with an essentially discrete diffraction pattern”. This includes quasicrystals. The definition moved from periodicity to the diffraction pattern.</p>",
"secs": [
"sec:restriction"
],
"secn": [
"2.6"
],
"figs": []
},
{
"id": "2.17",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:3d\">§2.7</a>–<a class=\"xr\" href=\"#b/sec:cubic\">§2.8</a> Three dimensions and the cubic lattices",
"k": "S",
"s": false,
"q": "<p>Name the 7 crystal systems with their edges, angles and Bravais lattices (14 in all). What do P, I, F, C, R mean?</p>",
"a": "<p><b>Rule.</b> Start from a cube and deform it, then add centring points where they give a new lattice.</p><table class=\"dt\"><tr><th>System</th><th>edges</th><th>angles</th><th>lattices</th></tr><tr><td>Cubic</td><td>$a=b=c$</td><td>all $90^\\circ$</td><td>P, I, F</td></tr><tr><td>Tetragonal</td><td>$a=b\\neq c$</td><td>all $90^\\circ$</td><td>P, I</td></tr><tr><td>Orthorhombic</td><td>$a\\neq b\\neq c$</td><td>all $90^\\circ$</td><td>P, C, I, F</td></tr><tr><td>Monoclinic</td><td>$a\\neq b\\neq c$</td><td>$\\alpha=\\gamma=90^\\circ\\neq\\beta$</td><td>P, C</td></tr><tr><td>Triclinic</td><td>all different</td><td>all different</td><td>P</td></tr><tr><td>Trigonal</td><td>$a=b=c$</td><td>$\\alpha=\\beta=\\gamma\\neq90^\\circ$</td><td>R</td></tr><tr><td>Hexagonal</td><td>$a=b\\neq c$</td><td>$90^\\circ,90^\\circ,120^\\circ$</td><td>P</td></tr></table><p>Total: $3+2+4+2+1+1+1=14$.</p><p><b>Letters.</b> P primitive; I body centred (German <em>innenzentriert</em>); F face centred; C centred on one pair of faces; R rhombohedral.</p><p><b>Angle convention.</b> $\\alpha$ is between $b$ and $c$, $\\beta$ between $c$ and $a$, $\\gamma$ between $a$ and $b$.</p>",
"secs": [
"sec:3d",
"sec:cubic"
],
"secn": [
"2.7",
"2.8"
],
"figs": [
"fig:cubic"
]
},
{
"id": "2.18",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:3d\">§2.7</a>–<a class=\"xr\" href=\"#b/sec:cubic\">§2.8</a> Three dimensions and the cubic lattices",
"k": "C",
"s": false,
"q": "<p>Why is there no face-centred tetragonal lattice, and no base-centred cubic one?</p>",
"a": "<p><b>Face-centred tetragonal.</b> Look at the square base with points at the corners and face centres. Choose a smaller base, rotated by $45^\\circ$ with side $a/\\sqrt2$. In that cell the face-centred points become body centres. So “F tetragonal” is the same set of points as “I tetragonal” with a smaller base: not new.</p><p><b>Base-centred cubic.</b> Centring only one pair of faces destroys the three-fold axes along the body diagonals. Those axes are what defines the cubic system, since $x$, $y$, $z$ are no longer equivalent. What remains is tetragonal, and it is in fact simple tetragonal with a smaller base.</p><p><b>General rule.</b> A lattice is classified by the <em>highest</em> symmetry its points actually have, and a centring is counted only if it gives a set of points not already in the list.</p>",
"secs": [
"sec:3d",
"sec:cubic"
],
"secn": [
"2.7",
"2.8"
],
"figs": []
},
{
"id": "2.19",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:3d\">§2.7</a>–<a class=\"xr\" href=\"#b/sec:cubic\">§2.8</a> Three dimensions and the cubic lattices",
"k": "S",
"s": true,
"q": "<p>Write the primitive vectors of bcc and fcc and their cell volumes. Then fill the table: points per cube, nearest neighbours, nearest-neighbour distance, packing fraction, for sc, bcc, fcc.</p>",
"a": "<p><b>sc:</b> $a\\hat{\\mathbf x}$, $a\\hat{\\mathbf y}$, $a\\hat{\\mathbf z}$, with $V=a^3$. Rare for elements: only polonium.</p><p><b>bcc:</b> cube plus body centre. Symmetric choice: </p><div class=\"dm\">$$ \\va_1=\\tfrac a2(1,1,-1),\\quad\\va_2=\\tfrac a2(-1,1,1),\\quad\\va_3=\\tfrac a2(1,-1,1),\\qquad V=\\tfrac{a^3}{2}\\qquad(2.4). $$</div><p> Each vector goes from a corner to a body centre. Examples: Na, K, $\\alpha$-Fe, Cr, W.</p><p><b>fcc:</b> cube plus face centres. </p><div class=\"dm\">$$ \\va_1=\\tfrac a2(1,1,0),\\quad\\va_2=\\tfrac a2(0,1,1),\\quad\\va_3=\\tfrac a2(1,0,1),\\qquad V=\\tfrac{a^3}{4}\\qquad(2.5). $$</div><p> Each vector goes from a corner to a face centre. Examples: Cu, Ag, Au, Al, Ni.</p><table class=\"dt\"><tr><th></th><th>sc</th><th>bcc</th><th>fcc</th></tr><tr><td>points per cube</td><td>1</td><td>2</td><td>4</td></tr><tr><td>$V_{\\mathrm{cell}}$</td><td>$a^3$</td><td>$a^3/2$</td><td>$a^3/4$</td></tr><tr><td>nearest neighbours</td><td>6</td><td>8</td><td>12</td></tr><tr><td>n.n. distance</td><td>$a$</td><td>$\\frac{\\sqrt3}{2}a$</td><td>$\\frac{a}{\\sqrt2}$</td></tr><tr><td>packing fraction</td><td>0.52</td><td>0.68</td><td>0.74</td></tr></table><p><b>Where the numbers come from.</b></p><ul><li>bcc: half the body diagonal, $\\frac{\\sqrt3}2a$. </li><li>fcc: half the face diagonal, $\\frac{a}{\\sqrt2}$. </li><li>Packing, sc: one sphere of radius $a/2$ per $a^3$, so $\\frac{4}{3}\\pi(a/2)^3/a^3=\\pi/6=0.52$. </li><li>fcc is the densest packing. </li></ul>",
"secs": [
"sec:3d",
"sec:cubic"
],
"secn": [
"2.7",
"2.8"
],
"figs": [
"fig:cubic"
]
},
{
"id": "2.20",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:3d\">§2.7</a>–<a class=\"xr\" href=\"#b/sec:cubic\">§2.8</a> Three dimensions and the cubic lattices",
"k": "D",
"s": false,
"q": "<p>Check that the fcc primitive vectors give $V_{\\mathrm{cell}}=a^3/4$, and that the bcc ones give $a^3/2$.</p>",
"a": "<p><b>fcc.</b> </p><div class=\"dm\">$$ \\begin{gathered}\\va_2\\times\\va_3=\\tfrac{a^2}{4}(0,1,1)\\times(1,0,1)\\\\=\\tfrac{a^2}{4}\\bigl(1\\cdot1-1\\cdot0,\\ 1\\cdot1-0\\cdot1,\\ 0\\cdot0-1\\cdot1\\bigr)=\\tfrac{a^2}{4}(1,1,-1).\\end{gathered} $$</div><p> Then $\\va_1\\cdot(\\va_2\\times\\va_3)=\\frac a2\\cdot\\frac{a^2}4(1+1+0)=\\frac{a^3}{4}$. This is consistent with 4 points per cube of volume $a^3$.</p><p><b>bcc.</b> </p><div class=\"dm\">$$ \\va_2\\times\\va_3=\\tfrac{a^2}{4}(-1,1,1)\\times(1,-1,1)=\\tfrac{a^2}{4}(2,2,0). $$</div><p> Then $\\va_1\\cdot(\\va_2\\times\\va_3)=\\frac a2\\cdot\\frac{a^2}{4}(2+2+0)=\\frac{a^3}2$. This is consistent with 2 points per cube.</p><p><b>General check.</b> $V_{\\mathrm{cell}}=V_{\\mathrm{cube}}/(\\text{points per cube})$.</p>",
"secs": [
"sec:3d",
"sec:cubic"
],
"secn": [
"2.7",
"2.8"
],
"figs": [
"fig:cubic"
]
},
{
"id": "2.21",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:3d\">§2.7</a>–<a class=\"xr\" href=\"#b/sec:cubic\">§2.8</a> Three dimensions and the cubic lattices",
"k": "C",
"s": true,
"q": "<p>Is CsCl bcc? And what are the lattice and the basis of NaCl and of diamond?</p>",
"a": "<p><b>CsCl: no.</b> Cs is at the corners and Cl at the body centre. The geometry is that of bcc, but the corner and centre sites hold <em>different</em> atoms, so they are not equivalent: the translation $\\frac a2(1,1,1)$ is not a symmetry. The lattice is simple cubic with a two-atom basis, Cs at $0$ and Cl at $\\frac a2(1,1,1)$. Diffraction shows the difference: the bcc extinctions do not happen, because the two form factors differ (<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a>).</p><p><b>NaCl.</b> fcc lattice with basis Na at $0$ and Cl at $\\frac a2(1,0,0)$. Each species alone forms an fcc lattice, and the two are interpenetrating.</p><p><b>Diamond, Si, Ge.</b> fcc lattice with a basis of two <em>identical</em> atoms at $0$ and $\\frac a4(1,1,1)$. Even though the atoms are the same, they are not equivalent: their tetrahedra of bonds point in opposite directions, like the A and B sites of graphene. So diamond is not a Bravais lattice either.</p>",
"secs": [
"sec:3d",
"sec:cubic"
],
"secn": [
"2.7",
"2.8"
],
"figs": []
},
{
"id": "2.22",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:groups\">§2.9</a>–<a class=\"xr\" href=\"#b/sec:symconseq\">§2.11</a> Groups, surfaces, consequences of symmetry",
"k": "S",
"s": false,
"q": "<p>Give the numbers of Bravais lattices, crystal systems, point groups and space groups in 1D, 2D, 3D. Why can the basis only lower the symmetry?</p>",
"a": "<table class=\"dt\"><tr><th></th><th>lattices</th><th>systems</th><th>point groups</th><th>space groups</th></tr><tr><td>1D</td><td>1</td><td>1</td><td>2</td><td>2</td></tr><tr><td>2D</td><td>5</td><td>4</td><td>10</td><td>17</td></tr><tr><td>3D</td><td>14</td><td>7</td><td>32</td><td>230</td></tr></table><p><b>Point groups</b> combine the rotations allowed by the restriction (1, 2, 3, 4, 6) with reflections and inversion. <b>Space groups</b> combine the Bravais lattices with the compatible point groups and, in 3D, with glides and screws. Every crystal belongs to exactly one space group. The 17 in 2D are the “wallpaper groups”.</p><p><b>Why the basis lowers the symmetry.</b> A lattice of points behaves like a crystal with a perfectly spherical basis. A real basis has its own shape, for example a molecule pointing one way. An operation is a symmetry of the crystal only if it is a symmetry of the lattice <em>and</em> maps the basis onto itself. Adding a condition can only remove operations, never add new ones.</p><p><b>Extra.</b> If one also allows an operation that exchanges a “colour”, such as spin up and spin down, one gets the magnetic (Shubnikov) groups: 1651 in 3D.</p>",
"secs": [
"sec:groups",
"sec:symconseq"
],
"secn": [
"2.9",
"2.10",
"2.11"
],
"figs": []
},
{
"id": "2.23",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:groups\">§2.9</a>–<a class=\"xr\" href=\"#b/sec:symconseq\">§2.11</a> Groups, surfaces, consequences of symmetry",
"k": "C",
"s": false,
"q": "<p>Relaxation or reconstruction: what is the difference? Why does Si(111) reconstruct?</p>",
"a": "<p><b>Why surfaces differ.</b> Atoms at the surface have neighbours on one side only, so the forces on them are unbalanced.</p><p><b>Relaxation.</b> The outermost layer moves perpendicular to the surface, closer to or further from the layer below. The <em>in-plane</em> periodicity stays that of the bulk.</p><p><b>Reconstruction.</b> The surface atoms rearrange with a <em>new</em> in-plane periodicity, a larger surface cell.</p><p><b>Si(111).</b> In the bulk each Si atom forms four covalent bonds. Cutting the crystal leaves dangling bonds, half-filled orbitals that cost energy. The atoms reorganise to saturate as many as possible. The result is the famous $7\\times7$ structure, whose surface cell is 7 times larger than the bulk one along each in-plane direction. Its first real-space image, with the scanning tunnelling microscope in 1983, was one of that instrument's triumphs.</p>",
"secs": [
"sec:groups",
"sec:symconseq"
],
"secn": [
"2.9",
"2.10",
"2.11"
],
"figs": []
},
{
"id": "2.24",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "<a class=\"xr\" href=\"#b/sec:groups\">§2.9</a>–<a class=\"xr\" href=\"#b/sec:symconseq\">§2.11</a> Groups, surfaces, consequences of symmetry",
"k": "C",
"s": false,
"q": "<p>Why can a crystal with an inversion centre not be piezoelectric or pyroelectric? What does optical activity require?</p>",
"a": "<p><b>Piezoelectricity</b> (a voltage under strain) and <b>pyroelectricity</b> (charges on heating) both need a polarisation vector $\\mathbf P$, induced or spontaneous.</p><p><b>The argument.</b> Under inversion every polar vector changes sign: $\\mathbf P\\to-\\mathbf P$. If the crystal is invariant under inversion, its properties must be too, so $\\mathbf P=-\\mathbf P$, which means $\\mathbf P=0$. A uniform strain is unchanged by inversion, so it cannot create a $\\mathbf P$ either. Hence both effects need a crystal <em>without</em> an inversion centre.</p><p><b>Optical activity</b> (rotation of the plane of polarisation) needs a <em>chiral</em> structure, one that is not superimposable on its mirror image. Quartz exists in left- and right-handed forms that rotate in opposite directions.</p><p><b>General lesson</b> (Neumann's principle): a property can only exist if it is compatible with every symmetry of the crystal.</p>",
"secs": [
"sec:groups",
"sec:symconseq"
],
"secn": [
"2.9",
"2.10",
"2.11"
],
"figs": []
},
{
"id": "2.25",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Where will the Wigner–Seitz cell and the symmetry definition of the lattice come back in the book?</p>",
"a": "<p><b>The WS cell.</b> The WS cell of the reciprocal lattice is the <b>first Brillouin zone</b> (<a class=\"xr\" href=\"#b/sec:rlprops\">§3.4</a>). All electron and phonon wave vectors are labelled inside it:</p><ul><li>Born–von Karman counting gives $N$ allowed $\\mathbf k$ in it (<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a>); </li><li>the reduced-zone band picture (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>); </li><li>phonon dispersions (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>). </li></ul><p>Its faces are Bragg planes, which is where gaps open.</p><p><b>The symmetry definition.</b> The invariance of $n(\\vr)$ and $V(\\vr)$ under $\\mathcal T$ gives three key results:</p><ul><li>a periodic function is a Fourier series on the reciprocal lattice, $e^{i\\vG\\cdot\\vR}=1$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:reciprocal\">3</a>); </li><li>the von Laue condition, since scattering only transfers $\\Delta\\vk=\\vG$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a>); </li><li>the Bloch theorem, since translations commute with $\\Ham$ and the eigenstates pick up a phase $e^{i\\vk\\cdot\\vR}$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>). </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "2.26",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Graphene is a hexagonal lattice with a two-atom basis; CsCl is simple cubic with a two-atom basis. In which later chapters does having two atoms per cell change the physics?</p>",
"a": "<p><b>Diffraction</b> (<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a>). The amplitude of each Bragg peak is multiplied by the structure factor $S_{\\vG}=\\sum_jf_je^{-i\\vG\\cdot\\mathbf d_j}$. Interference between the basis atoms can cancel peaks, as in bcc seen as sc with two identical atoms, or diamond. With different atoms, as in CsCl, the cancellation is incomplete.</p><p><b>Vibrations</b> (<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a>). Two atoms per cell give an <em>optical</em> branch, in which the atoms in a cell move against each other, besides the acoustic one. With $p$ atoms per cell there are 3 acoustic and $3p-3$ optical branches.</p><p><b>Bands.</b> With two atoms per cell the number of electrons per cell doubles, and this decides metal versus insulator (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>).</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "2.27",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>Q8 and Q9 (July 2024: “Define the Bravais lattice and discuss the 2D case”). Say the plan of the answer in six points, with what you draw.</p>",
"a": "<ol><li><b>Crystal = periodic repetition of a basis on a lattice.</b> Lattice point $\\neq$ atom; NaCl example. Periodicity helps because knowing one cell gives the whole crystal. </li><li><b>The three definitions:</b> physical, mathematical <a class=\"xr\" href=\"#b/eq:bravais\">(2.1)</a>, symmetry (closed under $\\pm$, discrete). Primitive vectors are not unique. Definition 3 links to physics. </li><li><b>Cells.</b> Primitive (one point, $A=|\\va_1\\times\\va_2|$, shape not unique), conventional, and the Wigner–Seitz construction. Sketch it for the hexagonal lattice: a regular hexagon. </li><li><b>The five 2D lattices.</b> Sketch all five. Give the conditions on $|\\va_i|$ and $\\gamma$, the rotations and the mirrors. Why centring a square gives nothing new. 5 lattices, 4 crystal systems. </li><li><b>Why not more: only $n=1,2,3,4,6$.</b> Sketch of the proof, $\\cos\\theta=(1-m)/2$, and quasicrystals. </li><li><b>The honeycomb is not Bravais.</b> Mirror-image surroundings of A and B; it is hexagonal with a 2-atom basis. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Crystal = periodic repetition of a basis on a lattice.</b> Lattice point $\\neq$ atom; NaCl example. Periodicity helps because knowing one cell gives the whole crystal.</p>",
"<p><b>The three definitions:</b> physical, mathematical <a class=\"xr\" href=\"#b/eq:bravais\">(2.1)</a>, symmetry (closed under $\\pm$, discrete). Primitive vectors are not unique. Definition 3 links to physics.</p>",
"<p><b>Cells.</b> Primitive (one point, $A=|\\va_1\\times\\va_2|$, shape not unique), conventional, and the Wigner–Seitz construction. Sketch it for the hexagonal lattice: a regular hexagon.</p>",
"<p><b>The five 2D lattices.</b> Sketch all five. Give the conditions on $|\\va_i|$ and $\\gamma$, the rotations and the mirrors. Why centring a square gives nothing new. 5 lattices, 4 crystal systems.</p>",
"<p><b>Why not more: only $n=1,2,3,4,6$.</b> Sketch of the proof, $\\cos\\theta=(1-m)/2$, and quasicrystals.</p>",
"<p><b>The honeycomb is not Bravais.</b> Mirror-image surroundings of A and B; it is hexagonal with a 2-atom basis.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "2.28",
"t": "lattice",
"ch": "2",
"chap": "Crystal lattices in real space",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q10, Q11, Q12: give the key points of each in one breath.</p>",
"a": "<p><b>Q10.</b> Basis vs cell (atoms vs a region that tiles space). Primitive cell: one point, volume $|\\va_1\\cdot\\va_2\\times\\va_3|$, shape not unique. Conventional cell: shows the symmetry (bcc 2 and fcc 4 points). Wigner–Seitz: the region closer to one point, primitive with full symmetry, and it becomes the first BZ.</p><p><b>Q11.</b> Translations, point operations (rotations, mirrors, inversion), glides and screws. Group axioms. Point group vs space group. Counts 10/17 in 2D and 32/230 in 3D. The basis can only lower the symmetry. Consequences: piezoelectricity needs no inversion centre.</p><p><b>Q12.</b> The proof with A, B, A$'$, B$'$ and $\\cos\\theta=(1-m)/2$. The table of $m$. No 5-fold axis. Quasicrystals (Shechtman 1982, Nobel 2011) and the new definition of a crystal.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "3.1",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:fourier\">§3.1</a> Fourier series",
"k": "S",
"s": false,
"q": "<p>Why are Fourier series the natural tool in a crystal? Which wavelengths can appear in the series of a function of period $a$?</p>",
"a": "<p><b>Why Fourier series.</b> In a crystal every observable takes the same value in every cell. This includes the electron density $n(\\vr)$, the potential $V(\\vr)$ felt by an electron, and the charge density seen by X-rays. In 1D this reads $f(x+a)=f(x)$.</p><p><b>Fourier's theorem.</b> Any periodic function can be written as a sum of sines and cosines, <em>but only those whose wavelengths fit the period</em>: $\\lambda_n=a/n$, $n=1,2,3,\\dots$ <a class=\"xr\" href=\"#b/eq:fourierreal\">(3.1)</a>: </p><div class=\"dm\">$$ f(x)=\\frac{a_0}2+\\sum_{n\\ge1}\\Bigl[a_n\\cos\\frac{2\\pi nx}{a}+b_n\\sin\\frac{2\\pi nx}{a}\\Bigr]. $$</div><p><b>Why this is a big simplification.</b> A general function needs a continuum of waves (a Fourier integral). A periodic one needs only a <em>discrete</em> set of wave numbers, $2\\pi n/a$. This discrete set is the reciprocal lattice. The whole chapter is the 3D version of this statement.</p>",
"secs": [
"sec:fourier"
],
"secn": [
"3.1"
],
"figs": [
"fig:fourier"
]
},
{
"id": "3.2",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:fourier\">§3.1</a> Fourier series",
"k": "D",
"s": false,
"q": "<p>Derive the formula for the coefficients $a_n$, then the complex form of the series and its coefficients $f_n$.</p>",
"a": "<p><b>Step 1, orthogonality.</b> Over one period, </p><div class=\"dm\">$$ \\int_0^a\\cos\\frac{2\\pi nx}{a}\\cos\\frac{2\\pi mx}{a}\\dd x=\\frac a2\\delta_{nm}\\quad(n,m\\ge1), $$</div><p> the same for $\\sin\\sin$, and $\\int\\sin\\cos=0$. Different harmonics integrate to zero, while $\\cos^2$ and $\\sin^2$ average to $\\frac12$.</p><p><b>Step 2, project.</b> Multiply <a class=\"xr\" href=\"#b/eq:fourierreal\">(3.1)</a> by $\\cos(2\\pi mx/a)$ and integrate over a period. Only $n=m$ survives: </p><div class=\"dm\">$$ a_n=\\frac2a\\int_0^af(x)\\cos\\frac{2\\pi nx}{a}\\dd x,\\qquad b_n=\\frac2a\\int_0^af(x)\\sin\\frac{2\\pi nx}{a}\\dd x\\qquad(3.2). $$</div><p><b>Step 3, complex form.</b> Use $\\cos\\theta=(\\ee^{\\ii\\theta}+\\ee^{-\\ii\\theta})/2$ and $\\sin\\theta=(\\ee^{\\ii\\theta}-\\ee^{-\\ii\\theta})/2\\ii$. Each pair $(a_n,b_n)$ becomes two exponentials, with $+n$ and $-n$, so the series is a single sum over all integers: </p><div class=\"dm\">$$ f(x)=\\sum_{n=-\\infty}^{\\infty}f_n\\ee^{\\ii G_nx},\\qquad G_n=n\\frac{2\\pi}a. $$</div><p><b>Step 4, coefficients.</b> Now the orthogonality is $\\int_0^a\\ee^{-\\ii G_mx}\\ee^{\\ii G_nx}\\dd x=a\\delta_{nm}$, because for $n\\ne m$ the integrand winds an integer number of times around the unit circle. Multiply by $\\ee^{-\\ii G_mx}$ and integrate: </p><div class=\"dm\">$$ f_n=\\frac1a\\int_0^af(x)\\ee^{-\\ii G_nx}\\dd x\\qquad(3.3). $$</div><p><b>Step 5, real functions.</b> If $f$ is real, then $f_{-n}=f_n^*$. Take the complex conjugate of the formula for $f_n$ to see it.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Orthogonality.</b> Over one period, </p><div class=\"dm\">$$ \\int_0^a\\cos\\frac{2\\pi nx}{a}\\cos\\frac{2\\pi mx}{a}\\dd x=\\frac a2\\delta_{nm}\\quad(n,m\\ge1), $$</div><p> the same for $\\sin\\sin$, and $\\int\\sin\\cos=0$. Different harmonics integrate to zero, while $\\cos^2$ and $\\sin^2$ average to $\\frac12$.</p>",
"<p><b>Project.</b> Multiply <a class=\"xr\" href=\"#b/eq:fourierreal\">(3.1)</a> by $\\cos(2\\pi mx/a)$ and integrate over a period. Only $n=m$ survives: </p><div class=\"dm\">$$ a_n=\\frac2a\\int_0^af(x)\\cos\\frac{2\\pi nx}{a}\\dd x,\\qquad b_n=\\frac2a\\int_0^af(x)\\sin\\frac{2\\pi nx}{a}\\dd x\\qquad(3.2). $$</div>",
"<p><b>Complex form.</b> Use $\\cos\\theta=(\\ee^{\\ii\\theta}+\\ee^{-\\ii\\theta})/2$ and $\\sin\\theta=(\\ee^{\\ii\\theta}-\\ee^{-\\ii\\theta})/2\\ii$. Each pair $(a_n,b_n)$ becomes two exponentials, with $+n$ and $-n$, so the series is a single sum over all integers: </p><div class=\"dm\">$$ f(x)=\\sum_{n=-\\infty}^{\\infty}f_n\\ee^{\\ii G_nx},\\qquad G_n=n\\frac{2\\pi}a. $$</div>",
"<p><b>Coefficients.</b> Now the orthogonality is $\\int_0^a\\ee^{-\\ii G_mx}\\ee^{\\ii G_nx}\\dd x=a\\delta_{nm}$, because for $n\\ne m$ the integrand winds an integer number of times around the unit circle. Multiply by $\\ee^{-\\ii G_mx}$ and integrate: </p><div class=\"dm\">$$ f_n=\\frac1a\\int_0^af(x)\\ee^{-\\ii G_nx}\\dd x\\qquad(3.3). $$</div>",
"<p><b>Real functions.</b> If $f$ is real, then $f_{-n}=f_n^*$. Take the complex conjugate of the formula for $f_n$ to see it.</p>"
]
},
"secs": [
"sec:fourier"
],
"secn": [
"3.1"
],
"figs": [
"fig:fourier"
]
},
{
"id": "3.3",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:fourier\">§3.1</a> Fourier series",
"k": "C",
"s": false,
"q": "<p>Explain with the right panel of <a class=\"xr\" href=\"#b/fig:fourier\">Fig.&nbsp;3.1</a>: why does $\\sin(\\pi x/a)$ not appear in the series of a function of period $a$?</p>",
"a": "<p><b>The wave does not fit.</b> $\\sin(\\pi x/a)$ has wavelength $2a$, so it changes sign from one cell to the next: $\\sin(\\pi(x+a)/a)=-\\sin(\\pi x/a)$.</p><p><b>The coefficient is zero.</b> Over an interval of length $2a$, the contribution of the second cell exactly cancels the first, because $f$ is the same there and the wave has the opposite sign. So the projection $\\int f(x)\\sin(\\pi x/a)\\dd x$ is zero, while $\\int f(x)\\sin(2\\pi x/a)\\dd x$, with a wave that fits, is not.</p><p><b>General statement.</b> Waves that do not have the periodicity of $f$ do not appear in its expansion. In 3D this becomes the condition $\\ee^{\\ii\\vG\\cdot\\vR}=1$.</p>",
"secs": [
"sec:fourier"
],
"secn": [
"3.1"
],
"figs": [
"fig:fourier"
]
},
{
"id": "3.4",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl1d\">§3.2</a> The reciprocal lattice in 1D",
"k": "D",
"s": true,
"q": "<p>Starting from the requirement that $\\ee^{\\ii Gx}$ has the periodicity of the lattice $x_m=ma$, derive the 1D reciprocal lattice and state its three properties.</p>",
"a": "<p><b>Derivation.</b> A wave can appear in the expansion of a lattice-periodic function only if it is itself lattice-periodic: </p><div class=\"dm\">$$ \\ee^{\\ii G(x+ma)}=\\ee^{\\ii Gx}\\ \\forall m\\iff\\ee^{\\ii Gma}=1\\ \\forall m\\iff Ga=2\\pi\\times\\text{integer}\\qquad(3.4). $$</div><p> So $G_n=2\\pi n/a$, which are exactly the wave numbers of the Fourier series. Check: $G_nx_m=(2\\pi n/a)(ma)=2\\pi nm$.</p><p><b>Properties.</b></p><ol><li>It is a Bravais lattice, with spacing $2\\pi/a$, inversely proportional to the direct spacing (hence “reciprocal”). A finer crystal has a coarser reciprocal lattice. </li><li>The reciprocal of the reciprocal lattice is the direct lattice. Apply the same condition with $G$ and $x$ swapped: $x\\cdot2\\pi/a=2\\pi\\times$integer gives $x=ma$. </li><li>Its Wigner–Seitz cell around $G=0$ is the segment $-\\pi/a&lt;k\\le\\pi/a$, of length $2\\pi/a$: the <b>first Brillouin zone</b> (<a class=\"xr\" href=\"#b/fig:rl1d\">Fig.&nbsp;3.2</a>). Its edges are at half of $\\pm2\\pi/a$. </li></ol>",
"secs": [
"sec:rl1d"
],
"secn": [
"3.2"
],
"figs": [
"fig:rl1d"
]
},
{
"id": "3.5",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl1d\">§3.2</a> The reciprocal lattice in 1D",
"k": "C",
"s": false,
"q": "<p>Which letters does the book use for wave vectors, and why are reciprocal-lattice vectors “the same kind of quantity” as $k$?</p>",
"a": "<p><b>Letters.</b> $\\vk$ for electrons, $\\vq$ for phonons, and $\\vG$ for the special wave vectors that belong to the reciprocal lattice.</p><p><b>Same kind of quantity.</b> All of them are wave vectors, $|\\vk|=2\\pi/\\lambda$, with units of inverse length (Å$^{-1}$). A $\\vG$ is the wave vector of one Fourier component of a periodic quantity. So it can be added to or compared with the $\\vk$ of an X-ray or an electron. That is exactly what happens in the von Laue condition $\\vk'=\\vk+\\vG$ and in the Bloch states, where $\\vk$ and $\\vk+\\vG$ are the same label.</p>",
"secs": [
"sec:rl1d"
],
"secn": [
"3.2"
],
"figs": []
},
{
"id": "3.6",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl3d\">§3.3</a> The reciprocal lattice in 3D",
"k": "S",
"s": true,
"q": "<p>State the definition of the reciprocal lattice in 3D, and write the Fourier series of a periodic function with its coefficients.</p>",
"a": "<p><b>Series.</b> A function with $f(\\vr+\\vR)=f(\\vr)$ for all $\\vR$ is a sum of plane waves: </p><div class=\"dm\">$$ f(\\vr)=\\sum_{\\vG}f_{\\vG}\\ee^{\\ii\\vG\\cdot\\vr},\\qquad f_{\\vG}=\\frac{1}{V_{\\mathrm{cell}}}\\int_{\\mathrm{cell}}f(\\vr)\\ee^{-\\ii\\vG\\cdot\\vr}\\dd^3r\\qquad(3.5). $$</div><p> The integral runs over one primitive cell; this is the 3D version of $\\frac1a\\int_0^a$.</p><p><b>Definition.</b> As in 1D, only waves that are themselves periodic, $\\ee^{\\ii\\vG\\cdot(\\vr+\\vR)}=\\ee^{\\ii\\vG\\cdot\\vr}$, can appear. So </p><div class=\"dm\">$$ \\text{reciprocal lattice}=\\{\\vG:\\ \\ee^{\\ii\\vG\\cdot\\vR}=1\\ \\text{for every }\\vR\\text{ of the direct lattice}\\}\\qquad(3.6). $$</div><p><b>Remark.</b> The definition depends only on the Bravais lattice, not on the basis. The basis enters only through the values of the coefficients $f_{\\vG}$, which in diffraction become the structure factor.</p>",
"secs": [
"sec:rl3d"
],
"secn": [
"3.3"
],
"figs": []
},
{
"id": "3.7",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl3d\">§3.3</a> The reciprocal lattice in 3D",
"k": "D",
"s": true,
"q": "<p>Show that $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$ is enough, then write $\\vb_1,\\vb_2,\\vb_3$ and check $\\va_1\\cdot\\vb_1=2\\pi$ and $\\va_2\\cdot\\vb_1=0$.</p>",
"a": "<p><b>Sufficiency.</b> Look for three vectors $\\vb_i$ such that every $\\vG=n_1\\vb_1+n_2\\vb_2+n_3\\vb_3$ (integers $n_i$, often called $h,k,l$) satisfies <a class=\"xr\" href=\"#b/eq:rldef\">(3.6)</a>. Impose $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$ <a class=\"xr\" href=\"#b/eq:ab\">(3.7)</a>. Then for $\\vR=\\sum m_j\\va_j$: </p><div class=\"dm\">$$ \\vG\\cdot\\vR=\\sum_{i,j}n_im_j\\,\\vb_i\\cdot\\va_j=2\\pi(n_1m_1+n_2m_2+n_3m_3)=2\\pi\\times\\text{integer}, $$</div><p> so $\\ee^{\\ii\\vG\\cdot\\vR}=1$.</p><p><b>Construction.</b> </p><div class=\"dm\">$$ \\begin{gathered}\\vb_1=2\\pi\\frac{\\va_2\\times\\va_3}{\\va_1\\cdot(\\va_2\\times\\va_3)},\\quad\\vb_2=2\\pi\\frac{\\va_3\\times\\va_1}{\\va_1\\cdot(\\va_2\\times\\va_3)},\\\\\\vb_3=2\\pi\\frac{\\va_1\\times\\va_2}{\\va_1\\cdot(\\va_2\\times\\va_3)}\\qquad(3.8).\\end{gathered} $$</div><p> The denominator is $V_{\\mathrm{cell}}$ in all three, because the mixed product is unchanged by cyclic permutations.</p><p><b>Checks.</b></p><ul><li>$\\va_1\\cdot\\vb_1=2\\pi\\,\\va_1\\cdot(\\va_2\\times\\va_3)/V_{\\mathrm{cell}}=2\\pi$. </li><li>$\\va_2\\cdot\\vb_1\\propto\\va_2\\cdot(\\va_2\\times\\va_3)=0$, because $\\va_2\\times\\va_3$ is perpendicular to $\\va_2$. The same holds for $\\va_3$. </li></ul><p><b>In words.</b> $\\vb_1$ is perpendicular to the plane of $\\va_2$ and $\\va_3$, and its length is fixed by $\\va_1\\cdot\\vb_1=2\\pi$.</p><p><b>Necessity.</b> Every $\\vG$ of the set is an integer combination of these $\\vb_i$. Write $\\vG=\\sum c_i\\vb_i$ (the $\\vb_i$ are a basis of space). Then $\\vG\\cdot\\va_j=2\\pi c_j$ must be $2\\pi\\times$integer, so the $c_j$ are integers.</p>",
"secs": [
"sec:rl3d"
],
"secn": [
"3.3"
],
"figs": []
},
{
"id": "3.8",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl3d\">§3.3</a> The reciprocal lattice in 3D",
"k": "C",
"s": false,
"q": "<p>True or false: the reciprocal lattice is defined by $\\vG\\cdot\\vR=2\\pi$.</p>",
"a": "<p><b>False.</b> The condition is $\\vG\\cdot\\vR=2\\pi\\times(\\text{any integer, including }0)$, for <em>every</em> $\\vR$.</p><p><b>Why “$=2\\pi$” cannot be right.</b> $\\vR=0$ is a lattice vector and gives $\\vG\\cdot0=0$. Also, if $\\vG\\cdot\\vR=2\\pi$, then $\\vG\\cdot(2\\vR)=4\\pi$. So the equation could never hold for all $\\vR$. The correct statement is $\\ee^{\\ii\\vG\\cdot\\vR}=1$.</p>",
"secs": [
"sec:rl3d"
],
"secn": [
"3.3"
],
"figs": []
},
{
"id": "3.9",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rl3d\">§3.3</a> The reciprocal lattice in 3D",
"k": "S",
"s": false,
"q": "<p>How do you build the reciprocal lattice of a 2D lattice? Do it for the square lattice.</p>",
"a": "<p><b>Trick.</b> Add a fictitious third vector $\\va_3=\\hat{\\mathbf z}$, a unit vector perpendicular to the plane, and use <a class=\"xr\" href=\"#b/eq:bvectors\">(3.8)</a>: </p><div class=\"dm\">$$ \\vb_1=2\\pi\\frac{\\va_2\\times\\hat{\\mathbf z}}{A},\\qquad\\vb_2=2\\pi\\frac{\\hat{\\mathbf z}\\times\\va_1}{A},\\qquad A=|\\va_1\\times\\va_2|. $$</div><p> $\\vb_1$ lies in the plane, perpendicular to $\\va_2$, with $\\va_1\\cdot\\vb_1=2\\pi$.</p><p><b>Square lattice.</b> $\\va_1=a\\hat{\\mathbf x}$, $\\va_2=a\\hat{\\mathbf y}$, $A=a^2$. </p><div class=\"dm\">$$ \\vb_1=2\\pi\\,a(\\hat{\\mathbf y}\\times\\hat{\\mathbf z})/a^2=\\tfrac{2\\pi}{a}\\hat{\\mathbf x},\\qquad\\vb_2=\\tfrac{2\\pi}{a}\\hat{\\mathbf y}. $$</div><p> This is a square lattice of side $2\\pi/a$. Its 1BZ is the square $|k_x|,|k_y|\\le\\pi/a$.</p>",
"secs": [
"sec:rl3d"
],
"secn": [
"3.3"
],
"figs": []
},
{
"id": "3.10",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlprops\">§3.4</a> Properties",
"k": "S",
"s": true,
"q": "<p>List the six properties of the reciprocal lattice, with a one-line justification each.</p>",
"a": "<ol><li><b>It is a Bravais lattice</b>, with the $\\vb_i$ as primitive vectors. Its vectors are integer combinations, so the form is <a class=\"xr\" href=\"#b/eq:bravais\">(2.1)</a>. </li><li><b>Its reciprocal is the direct lattice.</b> The condition $\\ee^{\\ii\\vG\\cdot\\vR}=1$ is symmetric in $\\vG$ and $\\vR$. Applying <a class=\"xr\" href=\"#b/eq:bvectors\">(3.8)</a> to the $\\vb_i$ gives back the $\\va_i$. </li><li><b>Volume</b> $V_{\\mathrm{rec}}=\\vb_1\\cdot(\\vb_2\\times\\vb_3)=(2\\pi)^3/V_{\\mathrm{cell}}$ <a class=\"xr\" href=\"#b/eq:vrec\">(3.9)</a>. A big direct cell gives a small zone. This fixes the density of $\\vk$ points in Born–von Karman counting. </li><li><b>Every $\\vG$ is perpendicular to a family of lattice planes.</b> Proof below. </li><li><b>The shortest $\\vG$ in a direction</b> has $|\\vG_{\\min}|=2\\pi/d$ <a class=\"xr\" href=\"#b/eq:Gd\">(3.10)</a>, where $d$ is the distance between neighbouring planes. Longer vectors in the same direction are multiples $n\\vG_{\\min}$. </li><li><b>Its WS cell is the first Brillouin zone.</b> </li></ol>",
"secs": [
"sec:rlprops"
],
"secn": [
"3.4"
],
"figs": []
},
{
"id": "3.11",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlprops\">§3.4</a> Properties",
"k": "D",
"s": true,
"q": "<p>Prove properties 4 and 5: every $\\vG$ is perpendicular to a family of lattice planes, and the shortest one has length $2\\pi/d$. Then prove the converse.</p>",
"a": "<p><b>Direct part.</b></p><ol><li>Take $\\vG$, the shortest reciprocal-lattice vector in its direction. </li><li>Consider the planes $\\{\\vr:\\vG\\cdot\\vr=2\\pi n\\}$, $n\\in\\mathbb Z$. They are perpendicular to $\\vG$ and spaced by $2\\pi/|\\vG|$: moving by $\\delta$ along $\\hat\\vG$ changes $\\vG\\cdot\\vr$ by $|\\vG|\\delta$. </li><li>By definition <a class=\"xr\" href=\"#b/eq:rldef\">(3.6)</a>, every lattice point satisfies $\\vG\\cdot\\vR=2\\pi\\times$integer, so it lies on one of these planes. </li><li>Each plane actually contains lattice points. If, say, one plane in every two were empty, all lattice points would satisfy $\\vG\\cdot\\vR=4\\pi\\times$integer. Then $\\vG/2$ would also satisfy <a class=\"xr\" href=\"#b/eq:rldef\">(3.6)</a>, which contradicts the assumption that $\\vG$ is the shortest. A plane with one lattice point contains a whole 2D lattice by translation symmetry. </li><li>So these planes form a family of lattice planes, perpendicular to $\\vG$, with spacing $d=2\\pi/|\\vG|$. </li></ol><p><b>Converse.</b> Take a family of lattice planes with unit normal $\\hat{\\mathbf n}$ and spacing $d$, one plane through the origin. Every lattice point lies on a plane $\\hat{\\mathbf n}\\cdot\\vr=md$. The wave $\\ee^{\\ii(2\\pi/d)\\hat{\\mathbf n}\\cdot\\vr}$ is $\\ee^{\\ii2\\pi m}=1$ on every plane, hence on every lattice point. So $\\vG=(2\\pi/d)\\hat{\\mathbf n}$ belongs to the reciprocal lattice. It is the shortest in its direction, because a shorter one would give planes farther apart than $d$, and they could not contain all the lattice points. $\\blacksquare$</p><p><b>Use.</b> This is the key to Bragg's law, $|\\vG|=2\\pi n/d$ combined with $|\\vG|=2k\\sin\\theta$ (<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a>).</p>",
"secs": [
"sec:rlprops"
],
"secn": [
"3.4"
],
"figs": []
},
{
"id": "3.12",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlprops\">§3.4</a> Properties",
"k": "S",
"s": false,
"q": "<p>What is a lattice plane, and why does it come in a family?</p>",
"a": "<p><b>Definition.</b> A plane that contains at least three lattice points not on a line.</p><p><b>Why it is a whole 2D lattice.</b> If it contains R$_1$, R$_2$, R$_3$, then by translation symmetry it contains all integer combinations of $\\vR_2-\\vR_1$ and $\\vR_3-\\vR_1$.</p><p><b>Why a family.</b> Translating the plane by any lattice vector not in it gives another plane with the same 2D lattice. All these copies are parallel and, by the symmetry, equally spaced, with spacing $d$. Together they contain <em>all</em> the points of the lattice.</p><p><b>Labels.</b> The family is labelled by its shortest perpendicular $\\vG$, which gives the Miller indices.</p>",
"secs": [
"sec:rlprops"
],
"secn": [
"3.4"
],
"figs": []
},
{
"id": "3.13",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlexamples\">§3.5</a> Examples",
"k": "D",
"s": false,
"q": "<p>Rectangular lattice $a\\hat{\\mathbf x}$, $b\\hat{\\mathbf y}$, and simple cubic: compute the reciprocal lattices.</p>",
"a": "<p><b>Rectangle.</b> Using the 2D rule, with $A=ab$: </p><div class=\"dm\">$$ \\vb_1=2\\pi\\frac{b(\\hat{\\mathbf y}\\times\\hat{\\mathbf z})}{ab}=\\frac{2\\pi}{a}\\hat{\\mathbf x},\\qquad\\vb_2=2\\pi\\frac{a(\\hat{\\mathbf z}\\times\\hat{\\mathbf x})}{ab}=\\frac{2\\pi}{b}\\hat{\\mathbf y}. $$</div><p> It is again rectangular, but if $a&gt;b$ then $|\\vb_1|&lt;|\\vb_2|$: <b>the long and short sides swap</b> (<a class=\"xr\" href=\"#b/fig:rlexamples\">Fig.&nbsp;3.3</a>). This is the “reciprocal” in action, a long period giving a short $\\vG$.</p><p><b>Simple cubic.</b> </p><div class=\"dm\">$$ \\vb_1=2\\pi\\frac{a^2(\\hat{\\mathbf y}\\times\\hat{\\mathbf z})}{a^3}=\\frac{2\\pi}{a}\\hat{\\mathbf x}, $$</div><p> and cyclically. The result is simple cubic of side $2\\pi/a$. Check: $V_{\\mathrm{rec}}=(2\\pi/a)^3=(2\\pi)^3/V_{\\mathrm{cell}}$.</p>",
"secs": [
"sec:rlexamples"
],
"secn": [
"3.5"
],
"figs": [
"fig:rlexamples"
]
},
{
"id": "3.14",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlexamples\">§3.5</a> Examples",
"k": "D",
"s": true,
"q": "<p>Show that the reciprocal of fcc (cube side $a$) is bcc with cube side $4\\pi/a$.</p>",
"a": "<p><b>Data.</b> fcc vectors <a class=\"xr\" href=\"#b/eq:fcc\">(2.5)</a>: $\\va_1=\\frac a2(\\hat{\\mathbf x}+\\hat{\\mathbf y})$, $\\va_2=\\frac a2(\\hat{\\mathbf y}+\\hat{\\mathbf z})$, $\\va_3=\\frac a2(\\hat{\\mathbf z}+\\hat{\\mathbf x})$, with $V_{\\mathrm{cell}}=a^3/4$.</p><p><b>Compute $\\vb_1$.</b> </p><div class=\"dm\">$$ \\vb_1=\\frac{2\\pi}{a^3/4}\\Bigl(\\frac a2\\Bigr)^2(\\hat{\\mathbf y}+\\hat{\\mathbf z})\\times(\\hat{\\mathbf z}+\\hat{\\mathbf x})=\\frac{2\\pi}{a}(\\hat{\\mathbf y}+\\hat{\\mathbf z})\\times(\\hat{\\mathbf z}+\\hat{\\mathbf x}). $$</div><p> The prefactor is $2\\pi\\cdot\\frac{4}{a^3}\\cdot\\frac{a^2}4=\\frac{2\\pi}a$. Expand the cross product: </p><div class=\"dm\">$$ \\hat{\\mathbf y}\\times\\hat{\\mathbf z}+\\hat{\\mathbf y}\\times\\hat{\\mathbf x}+\\hat{\\mathbf z}\\times\\hat{\\mathbf z}+\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf x}-\\hat{\\mathbf z}+0+\\hat{\\mathbf y}. $$</div><p> So </p><div class=\"dm\">$$ \\vb_1=\\frac{2\\pi}{a}(1,1,-1)=\\frac{4\\pi}{a}\\cdot\\frac{(1,1,-1)}{2}. $$</div><p><b>Cyclic permutations</b> give $\\vb_2=\\frac{4\\pi}{a}\\frac{(-1,1,1)}{2}$ and $\\vb_3=\\frac{4\\pi}{a}\\frac{(1,-1,1)}{2}$.</p><p><b>Compare</b> with <a class=\"xr\" href=\"#b/eq:bcc\">(2.4)</a>: these are the primitive vectors of a bcc lattice with cube side $A=4\\pi/a$.</p><p><b>Check the volume.</b> bcc of side $A$ has $V=A^3/2=32\\pi^3/a^3$, and $(2\\pi)^3/V_{\\mathrm{cell}}=8\\pi^3\\cdot4/a^3$ is the same.</p><p><b>Vice versa.</b> The reciprocal of bcc of side $a$ is fcc of side $4\\pi/a$, by property 2.</p><p><b>Use.</b> The 1BZ of fcc (Cu, Al, Si) is the WS cell of bcc, a truncated octahedron.</p>",
"secs": [
"sec:rlexamples"
],
"secn": [
"3.5"
],
"figs": [
"fig:rlexamples"
]
},
{
"id": "3.15",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlexamples\">§3.5</a> Examples",
"k": "C",
"s": false,
"q": "<p>What is the reciprocal of the 2D hexagonal lattice, and its first Brillouin zone? Where does it matter?</p>",
"a": "<p><b>Result.</b> The reciprocal lattice is again <b>hexagonal</b>, but rotated by $30^\\circ$, with $|\\vb_i|=4\\pi/(\\sqrt3a)$.</p><p><b>Where the numbers come from.</b> $\\vb_1\\perp\\va_2$ and $\\va_1\\cdot\\vb_1=2\\pi$. The angle between $\\va_1$ and $\\vb_1$ is $30^\\circ$, so $a|\\vb_1|\\cos30^\\circ=2\\pi$, which gives $|\\vb_1|=2\\pi/(a\\sqrt3/2)$.</p><p><b>1BZ.</b> The WS cell of a hexagonal lattice is a <b>regular hexagon</b>, so the 1BZ is a regular hexagon.</p><p><b>Where it matters.</b> It is the Brillouin zone of graphene. Its corners (the K points) are where graphene's conduction and valence bands touch.</p>",
"secs": [
"sec:rlexamples"
],
"secn": [
"3.5"
],
"figs": []
},
{
"id": "3.16",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:miller\">§3.6</a> Miller indices",
"k": "S",
"s": true,
"q": "<p>Define the Miller indices and give the practical rule. What do $(hkl)$, $\\{hkl\\}$, $[uvw]$ and $\\bar1$ mean?</p>",
"a": "<p><b>Definition.</b> A family of lattice planes is labelled by the shortest reciprocal-lattice vector perpendicular to it, $\\vG_{hkl}=h\\vb_1+k\\vb_2+l\\vb_3$. The three integers $(hkl)$, with no common factor, are the Miller indices.</p><p><b>Practical rule.</b></p><ol><li>Take one plane of the family and find where it cuts the axes, at $x_1,x_2,x_3$ in units of $a_1,a_2,a_3$. </li><li>Take the inverses: $h:k:l=\\frac{1}{x_1}:\\frac{1}{x_2}:\\frac{1}{x_3}$. </li><li>Reduce to the smallest integers. </li><li>A plane parallel to an axis cuts it at infinity, so that index is 0. </li></ol><p><em>Example:</em> intercepts $1,2,\\infty$ give $1:\\frac12:0$, so the plane is $(210)$.</p><p><b>Why inverses.</b> A plane $\\vG\\cdot\\vr=2\\pi$ cuts axis $i$ at $\\vr=x_i\\va_i$ with $\\vG\\cdot x_i\\va_i=2\\pi n_ix_i=2\\pi$, so $x_i=1/n_i$.</p><p><b>Notation.</b> $(hkl)$ is one family; $\\{hkl\\}$ is all families equivalent by symmetry (in cubic, $\\{100\\}$ is the six cube faces); $[uvw]$ is a direction; $\\bar1$ means $-1$.</p>",
"secs": [
"sec:miller"
],
"secn": [
"3.6"
],
"figs": [
"fig:miller"
]
},
{
"id": "3.17",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:miller\">§3.6</a> Miller indices",
"k": "D",
"s": false,
"q": "<p>Derive $d_{11}$ for the rectangular lattice two ways (from $|\\vG_{11}|$ and geometrically), and $d_{hkl}$ for simple cubic.</p>",
"a": "<p><b>Rule.</b> $d_{hkl}=2\\pi/|\\vG_{hkl}|$, from <a class=\"xr\" href=\"#b/eq:Gd\">(3.10)</a>.</p><p><b>Rectangle, from $\\vG$.</b> $\\vG_{11}=\\frac{2\\pi}a\\hat{\\mathbf x}+\\frac{2\\pi}b\\hat{\\mathbf y}$, so $|\\vG_{11}|=2\\pi\\sqrt{1/a^2+1/b^2}$ and </p><div class=\"dm\">$$ d_{11}=\\frac{1}{\\sqrt{1/a^2+1/b^2}}=\\frac{ab}{\\sqrt{a^2+b^2}}\\qquad(3.11). $$</div><p><b>Rectangle, geometrically.</b> The (11) lines are parallel to the diagonal of the cell, of length $\\sqrt{a^2+b^2}$. The cell is a parallelogram with that diagonal as base, between two neighbouring lines, and its area $ab$ equals base $\\times$ height. So $d_{11}=ab/\\sqrt{a^2+b^2}$.</p><p><b>Simple cubic.</b> $|\\vG_{hkl}|=\\frac{2\\pi}{a}\\sqrt{h^2+k^2+l^2}$, so </p><div class=\"dm\">$$ d_{hkl}=\\frac{a}{\\sqrt{h^2+k^2+l^2}}\\qquad(3.12). $$</div><p> This gives $d_{100}=a$, $d_{110}=a/\\sqrt2$, $d_{111}=a/\\sqrt3$. It also holds for bcc and fcc if $(hkl)$ refer to the cubic axes.</p><p><b>Trend.</b> Higher indices mean closer planes with fewer points per plane (<a class=\"xr\" href=\"#b/fig:miller\">Fig.&nbsp;3.4</a>).</p>",
"secs": [
"sec:miller"
],
"secn": [
"3.6"
],
"figs": [
"fig:miller"
]
},
{
"id": "3.18",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:miller\">§3.6</a> Miller indices",
"k": "C",
"s": false,
"q": "<p>Does $\\vG_{22}$ define a new family of planes? What is it in diffraction? Which planes are the cleavage planes?</p>",
"a": "<p><b>No new family.</b> $\\vG_{22}=2\\vG_{11}$ is parallel to $\\vG_{11}$ and twice as long. It is not the shortest in its direction, so by property 5 it does not label a family. Its “planes” $\\vG_{22}\\cdot\\vr=2\\pi n$ would be spaced $d_{11}/2$, and half of them would be empty.</p><p><b>In diffraction</b> it gives the <b>second-order</b> reflection from the (11) planes: Bragg's $2d\\sin\\theta=n\\lambda$ with $n=2$.</p><p><b>Cleavage.</b> Low-index planes are the most densely populated, because the density per area is $\\propto d$ (the volume per point is fixed). Dense planes are far apart and weakly bound to each other, so they are the usual cleavage and surface planes.</p>",
"secs": [
"sec:miller"
],
"secn": [
"3.6"
],
"figs": []
},
{
"id": "3.19",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:rlmeaning\">§3.7</a> Physical meaning",
"k": "S",
"s": true,
"q": "<p>Say in one sentence what the reciprocal lattice is physically, and give the three places in the book where it acts.</p>",
"a": "<p><b>One sentence.</b> The reciprocal lattice is the set of waves that “fit” the crystal. Every quantity with the lattice periodicity contains only Fourier components with wave vectors $\\vG$.</p><p><b>Why it acts.</b> A wave moving through the crystal (X-ray, neutron, electron) interacts with these Fourier components. The interaction is strong only when the wave vectors match up to a $\\vG$.</p><p><b>Three examples.</b></p><ol><li><b>Diffraction</b> (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a>): a beam is scattered strongly only if $\\vk'=\\vk+\\vG$. The peaks map the reciprocal lattice. </li><li><b>Band gaps</b> (<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>): an electron whose $\\vk$ satisfies the same condition is Bragg-reflected. The two counter-propagating waves form standing waves and a gap $2|V_{\\vG}|$ opens. </li><li><b>Crystal momentum</b> (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>): in collisions inside a crystal, wave vectors are conserved only up to a $\\vG$, which gives Umklapp processes. </li></ol><p><b>Slogan.</b> Direct space tells where the atoms are. Reciprocal space tells which waves the crystal can scatter, absorb or emit.</p>",
"secs": [
"sec:rlmeaning"
],
"secn": [
"3.7"
],
"figs": []
},
{
"id": "3.20",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>The first Brillouin zone has been defined twice: as the WS cell of the reciprocal lattice, and (in 1D) as $-\\pi/a&lt;k\\le\\pi/a$. Link both to the Bragg planes of Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a> and to the gaps of Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>.</p>",
"a": "<p><b>WS cell to Bragg planes.</b> The WS construction in reciprocal space draws the plane bisecting each segment from 0 to $\\vG$. A point $\\vk$ on that plane is equidistant from 0 and $\\vG$: $|\\vk|=|\\vk-\\vG|$, which means $\\vk\\cdot\\hat\\vG=|\\vG|/2$. This is the <b>Bragg plane</b> <a class=\"xr\" href=\"#b/eq:braggplane\">(4.5)</a>, the von Laue condition with $|\\vk'|=|\\vk|$. So the faces of the 1BZ are Bragg planes.</p><p><b>Physics on those planes.</b></p><ul><li>X-rays with that $\\vk$ are diffracted. </li><li>Electrons with that $\\vk$ are Bragg-reflected. In the nearly-free-electron model the states $\\vk$ and $\\vk-\\vG$ are degenerate, they mix, and a gap opens (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>). </li></ul><p><b>In 1D.</b> The bisector of $0$ and $\\pm2\\pi/a$ is at $\\pm\\pi/a$. These are the zone edges and the place where the first gap opens.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "3.21",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The Fourier coefficient $f_{\\vG}$ appears with three different meanings later in the book. Which?</p>",
"a": "<p><b>1. Density $n_{\\vG}$.</b> The amplitude of the beam diffracted with $\\Delta\\vk=\\vG$ is proportional to the Fourier component of the scattering density. Per cell this is the structure factor $S_{\\vG}=\\sum_jf_j\\ee^{-\\ii\\vG\\cdot\\mathbf d_j}$ <a class=\"xr\" href=\"#b/eq:structurefactor\">(4.7)</a>. So X-ray intensities measure $|n_{\\vG}|^2$.</p><p><b>2. Potential $V_{\\vG}$.</b> In the central equation <a class=\"xr\" href=\"#b/eq:central\">(7.13)</a> it couples the plane waves $\\vk$ and $\\vk-\\vG$. At a Bragg plane it gives the gap $E_g=2|V_{\\vG}|$ <a class=\"xr\" href=\"#b/eq:gap\">(8.4)</a>. The gaps are the Fourier components of the crystal potential.</p><p><b>3. Bloch function $u_{n\\vk}$.</b> The periodic part of a Bloch state is itself a Fourier series on the reciprocal lattice, $u_{n\\vk}=\\sum_{\\vG}c_{\\vk-\\vG}\\ee^{-\\ii\\vG\\cdot\\vr}$ <a class=\"xr\" href=\"#b/eq:blochfromcentral\">(7.14)</a>.</p><p><b>Same mathematics</b> in all three: the quantity is periodic, so only $\\vG$ appear.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "3.22",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “The reciprocal lattice: definition and physical meaning”. Give the plan in four points.</p>",
"a": "<ol><li><b>Start from physics.</b> Observables ($n$, $V$) are periodic, so use a Fourier series. In 1D only $G_n=2\\pi n/a$ appear, from $\\ee^{\\ii Gma}=1$, and they form a lattice. Give its three properties and the 1BZ. </li><li><b>General definition</b> $\\ee^{\\ii\\vG\\cdot\\vR}=1$. Primitive vectors <a class=\"xr\" href=\"#b/eq:bvectors\">(3.8)</a>, the condition $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$, and the proof that it is sufficient. </li><li><b>Properties.</b> It is Bravais; reciprocal of reciprocal is direct; volume $(2\\pi)^3/V_{\\mathrm{cell}}$; $\\perp$ to planes with $|\\vG|=2\\pi/d$ (sketch the proof). Examples: the rectangle (sides swap) and fcc $\\leftrightarrow$ bcc (show the cross product). Miller indices in one line. </li><li><b>Meaning.</b> The waves the crystal accepts. Diffraction $\\vk'=\\vk+\\vG$. The Brillouin zone, whose faces are Bragg planes, where electron gaps open. Crystal momentum conserved up to $\\vG$. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Start from physics.</b> Observables ($n$, $V$) are periodic, so use a Fourier series. In 1D only $G_n=2\\pi n/a$ appear, from $\\ee^{\\ii Gma}=1$, and they form a lattice. Give its three properties and the 1BZ.</p>",
"<p><b>General definition</b> $\\ee^{\\ii\\vG\\cdot\\vR}=1$. Primitive vectors <a class=\"xr\" href=\"#b/eq:bvectors\">(3.8)</a>, the condition $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$, and the proof that it is sufficient.</p>",
"<p><b>Properties.</b> It is Bravais; reciprocal of reciprocal is direct; volume $(2\\pi)^3/V_{\\mathrm{cell}}$; $\\perp$ to planes with $|\\vG|=2\\pi/d$ (sketch the proof). Examples: the rectangle (sides swap) and fcc $\\leftrightarrow$ bcc (show the cross product). Miller indices in one line.</p>",
"<p><b>Meaning.</b> The waves the crystal accepts. Diffraction $\\vk'=\\vk+\\vG$. The Brillouin zone, whose faces are Bragg planes, where electron gaps open. Crystal momentum conserved up to $\\vG$.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "3.23",
"t": "recip",
"ch": "3",
"chap": "The reciprocal lattice",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q14, Q15, Q16, Q17: the core of each.</p>",
"a": "<p><b>Q14 (1D).</b> Fourier series of a periodic function; $\\ee^{\\ii Gma}=1$ gives $G_n=2\\pi n/a$. Properties: Bravais with spacing $2\\pi/a$, reciprocal of reciprocal, 1BZ $(-\\pi/a,\\pi/a]$.</p><p><b>Q15 (primitive vectors).</b> <a class=\"xr\" href=\"#b/eq:bvectors\">(3.8)</a>; $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$; $\\vG\\cdot\\vR=2\\pi\\sum n_im_i$; the checks $\\va_1\\cdot\\vb_1=2\\pi$, $\\va_2\\cdot\\vb_1=0$; $V_{\\mathrm{rec}}=(2\\pi)^3/V_{\\mathrm{cell}}$; the 2D trick $\\va_3=\\hat{\\mathbf z}$.</p><p><b>Q16 (properties).</b> The six properties, with the full proof of $|\\vG|=2\\pi/d$ and its converse.</p><p><b>Q17 (Miller).</b> Shortest $\\vG$; intercept rule (inverses, smallest integers, 0 for parallel); notation; $d_{hkl}=2\\pi/|\\vG_{hkl}|$, $d_{11}$ of the rectangle, $d_{hkl}$ of cubic; $\\vG_{22}$ is the second order.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "4.1",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:probes\">§4.1</a> Probes",
"k": "S",
"s": true,
"q": "<p>Give the energy needed for $\\lambda=1$&thinsp;Å for photons, electrons and neutrons, with the formulas. What does each probe interact with and what does it measure?</p>",
"a": "<p><b>Why 1&thinsp;Å.</b> To resolve a structure the wavelength must be comparable to the distances involved. Visible light (620&thinsp;nm, 2&thinsp;eV) is thousands of times too long.</p><p><b>Photons.</b> $E=hc/\\lambda$, or $E[\\mathrm{eV}]=12\\,398/\\lambda[\\text{\\AA}]$. For 1&thinsp;Å this is <b>12.4&thinsp;keV</b>: X-rays. For comparison, $\\lambda=0.01$&thinsp;Å would be 1.24&thinsp;MeV, gamma rays.</p><ul><li>Source: X-ray tubes and synchrotrons. </li><li>They scatter off the <em>electron clouds</em>, more strongly for atoms with more electrons. </li><li>They penetrate $\\mu$m to mm, so they probe the bulk structure. They are the standard tool. </li></ul><p><b>Electrons.</b> $E=h^2/(2m_e\\lambda^2)$, or $E[\\mathrm{eV}]=150.4/\\lambda^2[\\text{\\AA}^2]$. For 1&thinsp;Å this is <b>150&thinsp;eV</b> (10–200&thinsp;eV in practice).</p><ul><li>Source: an electron gun. </li><li>They are charged, so they scatter strongly and penetrate only 1–2 atomic layers. </li><li>They probe <em>surfaces</em>: LEED (low-energy electron diffraction). </li></ul><p><b>Neutrons.</b> Same formula with $m_n=1839\\,m_e$, so the energy is 1839 times smaller: <b>0.082&thinsp;eV</b>, “thermal” neutrons (0.03–0.08&thinsp;eV).</p><ul><li>Source: a nuclear reactor or a spallation source. </li><li>They scatter off the <em>nuclei</em>, so light atoms like H are visible. </li><li>They are neutral and penetrate cm. </li><li>They have a spin, so they see magnetic order. </li><li>Their energy matches phonon energies, so they measure lattice vibrations (<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a>). </li></ul>",
"secs": [
"sec:probes"
],
"secn": [
"4.1"
],
"figs": [
"fig:probes"
]
},
{
"id": "4.2",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:probes\">§4.1</a> Probes",
"k": "C",
"s": false,
"q": "<p>A TEM uses 100&thinsp;keV electrons with $\\lambda\\approx0.04$&thinsp;Å. Why is its resolution only $\\sim0.5$&thinsp;Å? How do STM and AFM work?</p>",
"a": "<p><b>TEM.</b> The wavelength would allow far better resolution than 0.5&thinsp;Å. The limit comes from the <b>aberrations of the magnetic lenses</b>, which cannot be made as perfect as glass lenses. The wavelength is not the limit.</p><p><b>STM.</b> It measures the <em>tunnelling current</em> between a sharp tip and a conducting surface. The current depends exponentially on the gap, so it is very sensitive to height.</p><p><b>AFM.</b> It measures the <em>force</em> on a tip.</p><p>Both scan the surface and image it atom by atom. The Si(111) $7\\times7$ image (1983) was an STM triumph.</p>",
"secs": [
"sec:probes"
],
"secn": [
"4.1"
],
"figs": []
},
{
"id": "4.2b",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:probes\">§4.1</a> Microscopes and LEED",
"k": "S",
"s": false,
"q": "<p>Compare TEM, STM, AFM and LEED: what each one uses, whether it gives an image or a diffraction pattern, and what limits it. Why is the STM so sensitive to height?</p>",
"a": "<ul><li><b>TEM</b> (transmission electron microscope): $\\sim100$&thinsp;keV electrons cross a very <em>thin</em> sample and magnetic lenses form the image. It shows the bulk of the slice, projected along the beam. Limit: lens aberrations, not the wavelength. </li><li><b>STM</b> (scanning tunnelling microscope): a tunnelling current between a sharp tip and the surface. Real-space image of the surface. The sample must <em>conduct</em>. </li><li><b>AFM</b> (atomic force microscope): the force between tip and surface. Real-space image, and it works on <em>insulators</em> too. </li><li><b>LEED</b> (low-energy electron diffraction): 10–200&thinsp;eV electrons, $\\lambda\\sim1$&thinsp;Å, penetrate only a few atomic layers. It gives a <em>diffraction pattern</em>: the reciprocal lattice of the surface, averaged over many cells. </li></ul><p><b>Why the STM sees single atoms.</b> The tip–surface gap is a barrier of height about the work function $\\phi$. The electron wave decays in it as $e^{-\\kappa d}$, so the current goes as </p><div class=\"dm\">$$ I\\propto e^{-2\\kappa d},\\qquad \\kappa=\\frac{\\sqrt{2m\\phi}}{\\hbar}\\approx1.1\\ \\text{Å}^{-1}\\ \\text{for }\\phi=4.5\\ \\text{eV}. $$</div><p>Moving the tip by 1&thinsp;Å changes the current by a factor of about 9. Almost all the current passes through the last atom of the tip.</p><p><b>To remember:</b> microscopes work in <em>real</em> space, one place at a time; diffraction works in <em>reciprocal</em> space and averages over the crystal. A surface reconstruction such as Si(111) $7\\times7$ shows up in both: extra LEED spots, and a larger cell in the STM image.</p>",
"secs": [
"sec:probes"
],
"secn": [
"4.1"
],
"figs": []
},
{
"id": "4.3",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:laue\">§4.2</a> The von Laue condition",
"k": "S",
"s": true,
"q": "<p>State the assumptions of the kinematic theory. For which probes are they good?</p>",
"a": "<ol><li><b>Elastic scattering.</b> The wavelength does not change, $|\\vk'|=|\\vk|$. Each atom absorbs nothing and re-emits a spherical wave. </li><li><b>Same phase.</b> All atoms of the same kind scatter with the same phase and amplitude. </li><li><b>Single scattering.</b> The scattered waves do not scatter again. </li><li><b>No absorption or refraction</b> of the incident wave inside the crystal. </li></ol><p><b>Validity.</b> Very good for X-rays and neutrons, which interact weakly, so each scattering is a small perturbation. Electrons interact strongly, multiple scattering matters, and they need a more complicated (dynamical) theory.</p>",
"secs": [
"sec:laue"
],
"secn": [
"4.2"
],
"figs": [
"fig:path"
]
},
{
"id": "4.4",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:laue\">§4.2</a> The von Laue condition",
"k": "D",
"s": true,
"q": "<p>Derive the von Laue condition: two scatterers first, then a whole Bravais lattice.</p>",
"a": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:path\">Fig.&nbsp;4.2</a>). An incident plane wave $\\vk=\\frac{2\\pi}{\\lambda}\\hat{\\mathbf n}$ meets two identical atoms, at $0$ and at $\\mathbf d$. Look at the wave scattered along $\\hat{\\mathbf n}'$, with $\\vk'=\\frac{2\\pi}{\\lambda}\\hat{\\mathbf n}'$. The wavelength is the same, since the scattering is elastic.</p><p><b>(1) Way in.</b> The ray that hits the atom at $\\mathbf d$ travels $\\mathbf d\\cdot\\hat{\\mathbf n}$ <em>more</em> than the ray hitting the origin. This is the projection of $\\mathbf d$ on the direction of propagation.</p><p><b>(2) Way out.</b> Towards a distant detector in direction $\\hat{\\mathbf n}'$, it travels $\\mathbf d\\cdot\\hat{\\mathbf n}'$ <em>less</em>.</p><p><b>(3) Interference.</b> The total path difference is $\\mathbf d\\cdot\\hat{\\mathbf n}-\\mathbf d\\cdot\\hat{\\mathbf n}'$. Constructive interference needs it to be an integer number of wavelengths: </p><div class=\"dm\">$$ \\mathbf d\\cdot(\\hat{\\mathbf n}-\\hat{\\mathbf n}')=m\\lambda\\iff\\mathbf d\\cdot(\\vk-\\vk')=2\\pi m\\qquad(4.1), $$</div><p> multiplying by $2\\pi/\\lambda$.</p><p><b>(4) Whole lattice.</b> In a Bravais lattice there is an atom at <em>every</em> $\\vR$, so the condition must hold for $\\mathbf d=\\vR$ for all lattice vectors at once. Written as a phase: </p><div class=\"dm\">$$ \\ee^{\\ii(\\vk'-\\vk)\\cdot\\vR}=1\\quad\\forall\\vR\\qquad(4.2). $$</div><p><b>(5) Recognise it.</b> This is exactly the definition of the reciprocal lattice <a class=\"xr\" href=\"#b/eq:rldef\">(3.6)</a>. So </p><div class=\"dm\">$$ \\boxed{\\vk'-\\vk=\\vG}\\qquad(4.3). $$</div><p><b>In words.</b> The diffracted wave is the incident wave plus something given by the lattice, and that something can only be a wave with the periodicity of the lattice.</p>",
"o": {
"intro": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:path\">Fig.&nbsp;4.2</a>). An incident plane wave $\\vk=\\frac{2\\pi}{\\lambda}\\hat{\\mathbf n}$ meets two identical atoms, at $0$ and at $\\mathbf d$. Look at the wave scattered along $\\hat{\\mathbf n}'$, with $\\vk'=\\frac{2\\pi}{\\lambda}\\hat{\\mathbf n}'$. The wavelength is the same, since the scattering is elastic.</p>",
"steps": [
"<p><b>Way in.</b> The ray that hits the atom at $\\mathbf d$ travels $\\mathbf d\\cdot\\hat{\\mathbf n}$ <em>more</em> than the ray hitting the origin. This is the projection of $\\mathbf d$ on the direction of propagation.</p>",
"<p><b>Way out.</b> Towards a distant detector in direction $\\hat{\\mathbf n}'$, it travels $\\mathbf d\\cdot\\hat{\\mathbf n}'$ <em>less</em>.</p>",
"<p><b>Interference.</b> The total path difference is $\\mathbf d\\cdot\\hat{\\mathbf n}-\\mathbf d\\cdot\\hat{\\mathbf n}'$. Constructive interference needs it to be an integer number of wavelengths: </p><div class=\"dm\">$$ \\mathbf d\\cdot(\\hat{\\mathbf n}-\\hat{\\mathbf n}')=m\\lambda\\iff\\mathbf d\\cdot(\\vk-\\vk')=2\\pi m\\qquad(4.1), $$</div><p> multiplying by $2\\pi/\\lambda$.</p>",
"<p><b>Whole lattice.</b> In a Bravais lattice there is an atom at <em>every</em> $\\vR$, so the condition must hold for $\\mathbf d=\\vR$ for all lattice vectors at once. Written as a phase: </p><div class=\"dm\">$$ \\ee^{\\ii(\\vk'-\\vk)\\cdot\\vR}=1\\quad\\forall\\vR\\qquad(4.2). $$</div>",
"<p><b>Recognise it.</b> This is exactly the definition of the reciprocal lattice <a class=\"xr\" href=\"#b/eq:rldef\">(3.6)</a>. So </p><div class=\"dm\">$$ \\boxed{\\vk'-\\vk=\\vG}\\qquad(4.3). $$</div>"
]
},
"secs": [
"sec:laue"
],
"secn": [
"4.2"
],
"figs": [
"fig:path"
]
},
{
"id": "4.5",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:laue\">§4.2</a> The von Laue condition",
"k": "D",
"s": false,
"q": "<p>Give the amplitude picture of the same result. Why is the peak so sharp?</p>",
"a": "<p><b>Sum of all scattered waves.</b> Each atom at $\\vR$ contributes a wave with phase $(\\vk-\\vk')\\cdot\\vR$, as in the path argument. So the amplitude in direction $\\vk'$ is </p><div class=\"dm\">$$ A\\propto\\sum_{\\vR}\\ee^{\\ii(\\vk-\\vk')\\cdot\\vR}\\qquad(4.4). $$</div><p><b>Two cases.</b></p><ul><li>If $\\vk'-\\vk=\\vG$, every term equals 1. $A$ is as large as the number of atoms $N$, and $I\\propto|A|^2\\propto N^2$. </li><li>Otherwise the phases are spread around the unit circle and cancel. The sum stays of order $\\sqrt N$ at most, which is negligible. </li></ul><p><b>Sharpness.</b> For $N$ atoms in a row, moving $\\Delta\\vk$ away from $\\vG$ by $\\sim2\\pi/(Na)$ already makes the phases wind once around the circle. So the peak width is $\\propto1/N$, essentially zero for a macroscopic crystal. This is why diffraction gives sharp spots.</p>",
"secs": [
"sec:laue"
],
"secn": [
"4.2"
],
"figs": [
"fig:path"
]
},
{
"id": "4.6",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:braggplanes\">§4.3</a> Bragg planes",
"k": "D",
"s": true,
"q": "<p>Combine $\\vk'=\\vk+\\vG$ with elastic scattering and derive the Bragg-plane condition. What is its geometric meaning?</p>",
"a": "<p><b>Algebra.</b> Elastic means $|\\vk'|=|\\vk|$. Square $\\vk'=\\vk+\\vG$: </p><div class=\"dm\">$$ k'^2=k^2+2\\vk\\cdot\\vG+G^2=k^2\\quad\\Longrightarrow\\quad\\vk\\cdot\\vG=-\\tfrac12G^2. $$</div><p> Since $-\\vG$ is also in the reciprocal lattice, rename $\\vG\\to-\\vG$: </p><div class=\"dm\">$$ \\vk\\cdot\\hat\\vG=\\frac{|\\vG|}{2}\\qquad(4.5). $$</div><p><b>Geometric meaning.</b> The component of $\\vk$ along $\\vG$ must be half of $|\\vG|$. So the tip of $\\vk$, drawn from the origin of reciprocal space, must lie on the plane perpendicular to $\\vG$ through its midpoint. This is a <b>Bragg plane</b>. Equivalently $|\\vk|=|\\vk-\\vG|$: the tip is equidistant from $0$ and $\\vG$.</p><p><b>Link.</b> These are exactly the bisecting planes used to construct the Wigner–Seitz cell of the reciprocal lattice. So <b>the faces of the Brillouin zones are Bragg planes</b>.</p><p><b>For electrons.</b> An electron whose $\\vk$ ends on a Bragg plane is reflected by the lattice, and a gap opens in its energy (<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>).</p>",
"secs": [
"sec:braggplanes"
],
"secn": [
"4.3"
],
"figs": []
},
{
"id": "4.7",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a> Bragg's law and the equivalence",
"k": "S",
"s": false,
"q": "<p>Derive Bragg's law in Bragg's own way.</p>",
"a": "<p><b>Bragg's model.</b> W.&thinsp;L. Bragg treated the lattice planes, spaced by $d$, as partially reflecting mirrors. Each reflects a small fraction of the beam with angle of incidence equal to angle of reflection. $\\theta$ is measured between the ray and the planes, not from the normal.</p><p><b>Path difference.</b> The ray reflected by the next plane down travels an extra $d\\sin\\theta$ on the way down and $d\\sin\\theta$ on the way up, so $2d\\sin\\theta$ in all (<a class=\"xr\" href=\"#b/fig:laue\">Fig.&nbsp;4.3</a>, right).</p><p><b>Constructive interference.</b> </p><div class=\"dm\">$$ 2d\\sin\\theta=n\\lambda,\\qquad n=1,2,3,\\dots\\qquad(4.6). $$</div><p><b>Consequence.</b> Since $\\sin\\theta\\le1$, we need $\\lambda\\le2d$. Waves that are too long are never diffracted, which is why visible light gives no Bragg peaks.</p>",
"secs": [
"sec:bragg"
],
"secn": [
"4.4"
],
"figs": [
"fig:laue"
]
},
{
"id": "4.8",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a> Bragg's law and the equivalence",
"k": "D",
"s": true,
"q": "<p>Derive Bragg's law from von Laue, step by step with the figure.</p>",
"a": "<p><b>(1) The triangle</b> (<a class=\"xr\" href=\"#b/fig:laue\">Fig.&nbsp;4.3</a>, left). Draw $\\vk$ and $\\vk'$ from a common point. They have the same length $k=2\\pi/\\lambda$ (elastic) and their difference is $\\vG$. The triangle is isosceles, so $\\vk$ and $\\vk'$ make the same angle $\\theta$ with the plane perpendicular to $\\vG$. The vector joining their tips is $\\vG$, and its length is twice the projection of $\\vk$ on $\\hat\\vG$: </p><div class=\"dm\">$$ |\\vG|=2k\\sin\\theta. $$</div><p><b>(2) The reciprocal lattice.</b> $\\vG$ is perpendicular to a family of lattice planes, the ones that act as “mirrors”, and it is a multiple of the shortest vector in that direction: </p><div class=\"dm\">$$ |\\vG|=n\\frac{2\\pi}{d}\\qquad(3.10). $$</div><p><b>(3) Equate.</b> </p><div class=\"dm\">$$ 2\\frac{2\\pi}{\\lambda}\\sin\\theta=n\\frac{2\\pi}{d}\\quad\\Longrightarrow\\quad2d\\sin\\theta=n\\lambda. $$</div><p><b>(4) Interpretation.</b></p><ul><li>The order $n$ corresponds to the reciprocal-lattice vector $n\\vG_{\\min}$. For example $\\vG_{22}$ is the second order of the (11) reflection. </li><li>The “mirror” planes are the planes perpendicular to $\\vG$. </li><li>The scattering angle between $\\vk$ and $\\vk'$ is $2\\theta$. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>The triangle</b> (<a class=\"xr\" href=\"#b/fig:laue\">Fig.&nbsp;4.3</a>, left). Draw $\\vk$ and $\\vk'$ from a common point. They have the same length $k=2\\pi/\\lambda$ (elastic) and their difference is $\\vG$. The triangle is isosceles, so $\\vk$ and $\\vk'$ make the same angle $\\theta$ with the plane perpendicular to $\\vG$. The vector joining their tips is $\\vG$, and its length is twice the projection of $\\vk$ on $\\hat\\vG$: </p><div class=\"dm\">$$ |\\vG|=2k\\sin\\theta. $$</div>",
"<p><b>The reciprocal lattice.</b> $\\vG$ is perpendicular to a family of lattice planes, the ones that act as “mirrors”, and it is a multiple of the shortest vector in that direction: </p><div class=\"dm\">$$ |\\vG|=n\\frac{2\\pi}{d}\\qquad(3.10). $$</div>",
"<p><b>Equate.</b> </p><div class=\"dm\">$$ 2\\frac{2\\pi}{\\lambda}\\sin\\theta=n\\frac{2\\pi}{d}\\quad\\Longrightarrow\\quad2d\\sin\\theta=n\\lambda. $$</div>",
"<p><b>Interpretation.</b></p><ul><li>The order $n$ corresponds to the reciprocal-lattice vector $n\\vG_{\\min}$. For example $\\vG_{22}$ is the second order of the (11) reflection. </li><li>The “mirror” planes are the planes perpendicular to $\\vG$. </li><li>The scattering angle between $\\vk$ and $\\vk'$ is $2\\theta$. </li></ul>"
]
},
"secs": [
"sec:bragg"
],
"secn": [
"4.4"
],
"figs": [
"fig:laue"
]
},
{
"id": "4.9",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a> Bragg's law and the equivalence",
"k": "S",
"s": true,
"q": "<p>Why are Bragg's assumptions unreasonable, and why does his law still work?</p>",
"a": "<p><b>The unreasonable assumption.</b> Bragg assumes, without justification, that a plane of atoms reflects like a mirror, with equal angles of incidence and reflection. Physically, atoms are <em>point scatterers</em> that re-emit <em>spherical</em> waves in all directions. A plane of separate atoms is not a continuous mirror, and nothing obvious forces equal angles.</p><p><b>Why it still works.</b> In von Laue's derivation nothing of the kind is assumed. It uses only point scatterers, elastic scattering and the periodicity of the lattice. From those, $\\vk'-\\vk=\\vG$ follows, and the isosceles triangle then shows that $\\vk$ and $\\vk'$ make equal angles with the planes perpendicular to $\\vG$. So the mirror-like behaviour is a <em>consequence</em>.</p><p><b>Verdict.</b> The two conditions are equivalent. Von Laue's is the fundamental one and Bragg's a convenient consequence. Bragg's version hides the role of the reciprocal lattice and says nothing about intensities, which need the structure factor.</p>",
"secs": [
"sec:bragg"
],
"secn": [
"4.4"
],
"figs": [
"fig:laue"
]
},
{
"id": "4.10",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a> Bragg's law and the equivalence",
"k": "C",
"s": false,
"q": "<p>An electron with $k=\\pi/a$ in a 1D crystal: apply Bragg's law. What does it tell you?</p>",
"a": "<p><b>Numbers.</b> $k=\\pi/a$ means $\\lambda=2\\pi/k=2a$. The planes are the atoms themselves, so $d=a$, and $n=1$.</p><p><b>Bragg's law.</b> $2a\\sin\\theta=2a$, so $\\sin\\theta=1$ and $\\theta=90^\\circ$. The electron is reflected <b>straight back</b>: $k\\to k-2\\pi/a=-\\pi/a$.</p><p><b>What it tells you.</b> At the zone edge the right-moving and left-moving waves are coupled by the lattice and combine into standing waves $\\cos(\\pi x/a)$ and $\\sin(\\pi x/a)$. These have different energies, which is the origin of the band gap at the edge of the Brillouin zone (<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a>). In von Laue terms, $k$ lies on the Bragg “plane” $k=G/2$ with $G=2\\pi/a$.</p>",
"secs": [
"sec:bragg"
],
"secn": [
"4.4"
],
"figs": []
},
{
"id": "4.11",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a> Bragg's law and the equivalence",
"k": "C",
"s": false,
"q": "<p>For a fixed crystal and a fixed wavelength, is the von Laue condition satisfied? What do the three experimental methods change?</p>",
"a": "<p><b>Generally not.</b> $\\vk'=\\vk+\\vG$ together with $|\\vk'|=|\\vk|$ is a condition on $\\vk$: its tip must lie exactly on a Bragg plane. For a random direction and wavelength this almost never happens, so one has to vary something.</p><p><b>The three methods.</b></p><ul><li><b>Laue method.</b> A continuous spectrum of wavelengths, with the crystal fixed. Each family of planes picks the $\\lambda$ that satisfies Bragg's law. Used to orient single crystals. </li><li><b>Rotating crystal.</b> One wavelength; the crystal is turned, and reflections flash on as each family passes through the Bragg angle. </li><li><b>Powder (Debye–Scherrer).</b> One wavelength; the sample is a powder, which contains all orientations at once. Every family with $d&gt;\\lambda/2$ gives a <em>cone</em> of rays at the angle $2\\theta$ given by Bragg's law. </li></ul><p><b>Geometric picture.</b> The Ewald sphere shows all of this at a glance (<a class=\"xr\" href=\"#b/app:ewald\">§B.1</a>, not done in class).</p>",
"secs": [
"sec:bragg"
],
"secn": [
"4.4"
],
"figs": []
},
{
"id": "4.12",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a> The structure factor",
"k": "D",
"s": true,
"q": "<p>Derive the factorisation of the amplitude for a crystal with a basis. What does each factor fix?</p>",
"a": "<p><b>Setup.</b> With basis atoms at $\\mathbf d_j$, the crystal is several identical Bravais lattices shifted by the $\\mathbf d_j$. Each sublattice satisfies the same von Laue condition, but the waves from different sublattices have different phases.</p><p><b>Sum over all atoms.</b> With form factors $f_j$: </p><div class=\"dm\">$$ A=\\sum_{\\vR}\\sum_jf_j\\ee^{\\ii(\\vk-\\vk')\\cdot(\\vR+\\mathbf d_j)}=\\underbrace{\\sum_{\\vR}\\ee^{\\ii(\\vk-\\vk')\\cdot\\vR}}_{\\text{lattice sum}}\\ \\underbrace{\\sum_jf_j\\ee^{-\\ii\\vG\\cdot\\mathbf d_j}}_{S_{\\vG}}\\qquad(4.7). $$</div><p> The exponential splits because $\\ee^{x+y}=\\ee^x\\ee^y$. In the second factor we already used $\\vk'-\\vk=\\vG$, which the first factor imposes.</p><p><b>What each factor fixes.</b></p><ul><li>The <b>lattice sum</b> fixes the <em>directions</em>: it is non-zero only for $\\vk'-\\vk=\\vG$, the same as for a single atom per cell. </li><li>The <b>structure factor</b> $S_{\\vG}$ fixes the <em>intensity</em> of each allowed beam, $I\\propto|S_{\\vG}|^2$. It can vanish, so the basis can cancel peaks that the lattice allows. </li></ul><p><b>The form factor $f_j$</b> is the scattering power of atom $j$. For X-rays it is the Fourier transform of the atom's electron cloud; at small angles it is roughly the number of electrons, and it decreases at large $|\\vG|$.</p><p><b>Use.</b> Measuring all the intensities is how crystal structures are solved, up to proteins with $10^5$ atoms.</p>",
"secs": [
"sec:basis"
],
"secn": [
"4.5"
],
"figs": [
"fig:powder"
]
},
{
"id": "4.13",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a> The structure factor",
"k": "D",
"s": true,
"q": "<p>Compute $S$ for bcc seen as simple cubic + basis, and for fcc. Which peaks are allowed?</p>",
"a": "<p><b>Common setup.</b> Simple cubic lattice with $\\vG=\\frac{2\\pi}{a}(h,k,l)$ and identical atoms of form factor $f$. Note that $\\vG\\cdot\\frac a2(1,1,1)=\\pi(h+k+l)$, and $\\ee^{-\\ii\\pi n}=(-1)^n$.</p><p><b>bcc.</b> Basis $0$, $\\frac a2(1,1,1)$. </p><div class=\"dm\">$$ S=f\\bigl[1+\\ee^{-\\ii\\pi(h+k+l)}\\bigr]=f\\bigl[1+(-1)^{h+k+l}\\bigr]=\\begin{cases}2f&amp;h+k+l\\text{ even}\\\\0&amp;h+k+l\\text{ odd}\\end{cases}\\qquad(4.8). $$</div><ul><li>Missing: (100), (111), (210), … </li><li>Present: (110), (200), (211), (220), … </li><li><em>Physically:</em> halfway between two (100) planes there is an identical plane of body-centre atoms. Its path difference is $\\lambda/2$, so it scatters exactly in antiphase and cancels. </li></ul><p><b>fcc.</b> Basis $0$, $\\frac a2(1,1,0)$, $\\frac a2(1,0,1)$, $\\frac a2(0,1,1)$. </p><div class=\"dm\">$$ S=f\\bigl[1+(-1)^{h+k}+(-1)^{h+l}+(-1)^{k+l}\\bigr]\\qquad(4.9). $$</div><ul><li>All even or all odd: every exponent is even, so $S=4f$. </li><li>Mixed, say two even and one odd: exactly two of the three sums are odd, so $S=f(1+1-1-1)=0$. </li><li>Allowed: (111), (200), (220), (311), (222), … (<a class=\"xr\" href=\"#b/fig:powder\">Fig.&nbsp;4.4</a>). </li></ul>",
"secs": [
"sec:basis"
],
"secn": [
"4.5"
],
"figs": [
"fig:powder"
]
},
{
"id": "4.14",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a> The structure factor",
"k": "C",
"s": true,
"q": "<p>Are the extinction rules new physics?</p>",
"a": "<p><b>No.</b> The true reciprocal lattice of bcc is fcc (of side $4\\pi/a$). Its points are exactly the $\\frac{2\\pi}{a}(h,k,l)$ with $h+k+l$ even. Check: $\\frac{2\\pi}a(1,1,0)$ is $\\frac{4\\pi}a\\cdot\\frac12(1,1,0)$, an fcc vector.</p><p><b>What happened.</b> Using the conventional cube means using a cell that is too large: two lattice points instead of one. Its reciprocal lattice (sc of side $2\\pi/a$) is too <em>dense</em> and contains fictitious points. The structure factor removes them.</p><p><b>fcc likewise.</b> The “all even or all odd” points form a bcc lattice, which is the reciprocal of fcc.</p>",
"secs": [
"sec:basis"
],
"secn": [
"4.5"
],
"figs": []
},
{
"id": "4.15",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a> The structure factor",
"k": "D",
"s": false,
"q": "<p>CsCl and CsI are both simple cubic with Cs at $0$ and X at $\\frac a2(1,1,1)$. Why does CsI look bcc in X-rays and CsCl not?</p>",
"a": "<p><b>Structure factor.</b> </p><div class=\"dm\">$$ S=f_{\\mathrm{Cs}}+f_{\\mathrm X}\\ee^{-\\ii\\pi(h+k+l)}=f_{\\mathrm{Cs}}\\pm f_{\\mathrm X}\\qquad(4.10), $$</div><p> with $+$ for $h+k+l$ even and $-$ for odd.</p><p><b>CsI.</b> As ions, Cs$^+$ and I$^-$ both have 54 electrons, so $f_{\\mathrm I}\\approx f_{\\mathrm{Cs}}$. The odd peaks almost vanish, with $S\\approx0$, and the pattern <em>looks</em> like bcc, although the lattice is simple cubic.</p><p><b>CsCl.</b> Cl$^-$ has 18 electrons, so $f_{\\mathrm{Cl}}/f_{\\mathrm{Cs}}\\approx18/54=\\frac13$. Then $S\\approx f_{\\mathrm{Cs}}(1\\pm\\frac13)$ is never zero. All simple-cubic peaks are present, with alternating intensities: $|S|^2$ is $\\frac{16}9$ for even and $\\frac49$ for odd, in units of $f_{\\mathrm{Cs}}^2$.</p><p><b>Lessons.</b></p><ul><li>For X-rays what matters is the <em>number of electrons</em>, not the mass. </li><li>For neutrons the form factor is set by the nucleus and has no simple relation to $Z$, so the same crystals can look different. </li><li>The structure factor turns the same geometry into different patterns. </li></ul>",
"secs": [
"sec:basis"
],
"secn": [
"4.5"
],
"figs": [
"fig:powder"
]
},
{
"id": "4.16",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a> The structure factor",
"k": "C",
"s": false,
"q": "<p>What do thermal vibrations do to the diffraction peaks?</p>",
"a": "<p><b>Positions and sharpness unchanged.</b> The atoms are displaced randomly from their sites, but the <em>average</em> lattice is still perfect and periodic. So the peaks stay at the same $\\vG$ and stay sharp.</p><p><b>Intensity reduced.</b> The random displacements spoil the perfect phase coherence, more for large $|\\vG|$, where a small displacement means a large phase. The lost intensity goes into a diffuse background between the peaks.</p><p><b>Name.</b> The reduction factor is the <b>Debye–Waller factor</b>. It grows with $T$ and with $|\\vG|^2$.</p>",
"secs": [
"sec:basis"
],
"secn": [
"4.5"
],
"figs": []
},
{
"id": "4.17",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>The condition $\\vk'=\\vk+\\vG$ appears three times in the book with three different particles. Where, and what is conserved each time?</p>",
"a": "<p><b>1. X-rays and neutrons in elastic diffraction</b> (this chapter). Energy is conserved, $|\\vk'|=|\\vk|$. The crystal as a whole takes the momentum $\\hbar\\vG$; it is so heavy that it takes no energy.</p><p><b>2. Electrons at the zone boundary</b> (<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a>). A Bloch electron with $\\vk$ on a Bragg plane is Bragg-reflected to $\\vk-\\vG$. The two waves mix into standing waves and a gap opens. In the Bloch picture, $\\vk$ and $\\vk+\\vG$ label the same state.</p><p><b>3. Phonons and inelastic neutron scattering.</b> In collisions, crystal momentum is conserved only up to a $\\vG$ <a class=\"xr\" href=\"#b/eq:crystalmomentum\">(10.16)</a>. Inelastic neutrons exchange energy and crystal momentum with a phonon <a class=\"xr\" href=\"#b/eq:neutroncons\">(10.17)</a>. In phonon–phonon collisions, the Umklapp processes with $\\vG\\ne0$ limit the thermal conductivity (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>).</p><p><b>Common root.</b> In all three cases a periodic object can absorb momentum only in units of $\\hbar\\vG$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "4.18",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Neutrons appear in this chapter as a structure probe and again in Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>. Why is the same property useful twice?</p>",
"a": "<p><b>The property.</b> For $\\lambda\\sim1$&thinsp;Å a neutron has an energy of 0.03–0.08&thinsp;eV, the same order as phonon energies (10–100&thinsp;meV). An X-ray of the same wavelength has 12&thinsp;keV.</p><p><b>Twice useful.</b></p><ul><li><b>Structure.</b> The wavelength fits the lattice, so neutrons diffract. They are complementary to X-rays: they see H and magnetic order. </li><li><b>Dynamics.</b> When a neutron creates or absorbs a phonon, its energy changes by $\\hbar\\omega\\sim10$&thinsp;meV, a large <em>fraction</em> of its own energy, so it is measurable. Measuring the energy and momentum change gives $\\omega(\\vq)$ point by point (<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a>). For X-rays the same change would be a part in $10^6$. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "4.19",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>Q19–Q21: say the chain of the answer from the assumptions to Bragg's law.</p>",
"a": "<ol><li><b>Kinematic assumptions:</b> elastic, single scattering, same phase, no absorption. They hold for X-rays and neutrons. </li><li><b>Two scatterers.</b> Draw the figure and give the path difference $\\mathbf d\\cdot(\\hat{\\mathbf n}-\\hat{\\mathbf n}')=m\\lambda$, that is $\\mathbf d\\cdot(\\vk-\\vk')=2\\pi m$. </li><li><b>All $\\vR$:</b> $\\ee^{\\ii(\\vk'-\\vk)\\cdot\\vR}=1$, the definition of the reciprocal lattice, so $\\vk'-\\vk=\\vG$. </li><li><b>Amplitude picture.</b> $A\\propto\\sum\\ee^{\\ii\\Delta\\vk\\cdot\\vR}$ is $N$ or nearly 0, so the peaks are sharp. </li><li><b>Bragg planes.</b> With $|\\vk'|=|\\vk|$: $\\vk\\cdot\\hat\\vG=G/2$. These are the faces of the BZ. </li><li><b>Equivalence.</b> $|\\vG|=2k\\sin\\theta=2\\pi n/d$, so $2d\\sin\\theta=n\\lambda$. </li><li><b>Critique.</b> Bragg's mirror assumption is unjustified; in von Laue the equal angles follow. </li><li><b>If time:</b> the structure factor, with bcc, fcc and CsCl vs CsI. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Kinematic assumptions:</b> elastic, single scattering, same phase, no absorption. They hold for X-rays and neutrons.</p>",
"<p><b>Two scatterers.</b> Draw the figure and give the path difference $\\mathbf d\\cdot(\\hat{\\mathbf n}-\\hat{\\mathbf n}')=m\\lambda$, that is $\\mathbf d\\cdot(\\vk-\\vk')=2\\pi m$.</p>",
"<p><b>All $\\vR$:</b> $\\ee^{\\ii(\\vk'-\\vk)\\cdot\\vR}=1$, the definition of the reciprocal lattice, so $\\vk'-\\vk=\\vG$.</p>",
"<p><b>Amplitude picture.</b> $A\\propto\\sum\\ee^{\\ii\\Delta\\vk\\cdot\\vR}$ is $N$ or nearly 0, so the peaks are sharp.</p>",
"<p><b>Bragg planes.</b> With $|\\vk'|=|\\vk|$: $\\vk\\cdot\\hat\\vG=G/2$. These are the faces of the BZ.</p>",
"<p><b>Equivalence.</b> $|\\vG|=2k\\sin\\theta=2\\pi n/d$, so $2d\\sin\\theta=n\\lambda$.</p>",
"<p><b>Critique.</b> Bragg's mirror assumption is unjustified; in von Laue the equal angles follow.</p>",
"<p><b>If time:</b> the structure factor, with bcc, fcc and CsCl vs CsI.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "4.20",
"t": "diff",
"ch": "4",
"chap": "Diffraction: seeing the lattice",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q18 and Q22 in a few lines each.</p>",
"a": "<p><b>Q18 (probes).</b> Why $\\lambda\\sim1$&thinsp;Å. The three formulas: $12\\,398/\\lambda$ for photons, $150/\\lambda^2$ for electrons, and the neutron one with $m_n=1839m_e$. Their energies: 12&thinsp;keV, 150&thinsp;eV, 0.08&thinsp;eV. Sources, penetration, what each interacts with: X-rays for the bulk, electrons for surfaces (LEED), neutrons for H, magnetism and phonons. Microscopes in one line.</p><p><b>Q22 (Ewald and techniques).</b> See Appendix&nbsp;<a class=\"xr\" href=\"#b/app:ewald\">B.1</a>, not done in class, and the Appendix B drill here. Sphere of radius $k$ through the origin of reciprocal space; a peak wherever it hits a reciprocal-lattice point. Laue, rotating crystal, powder.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "5.1",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:whystat\">§5.1</a>–<a class=\"xr\" href=\"#b/sec:fluctuations\">§5.2</a> Phase space, averages, fluctuations",
"k": "S",
"s": false,
"q": "<p>Define phase space, microstate and distribution function. What is the operational meaning of $\\rho\\,\\dd q\\,\\dd p$?</p>",
"a": "<p><b>Phase space.</b> A classical system of $N$ particles in 3D is fixed by its coordinates $q_i$ and momenta $p_i$, $6N$ numbers in all. Phase space is the $6N$-dimensional space of all $(q,p)$.</p><p><b>Microstate.</b> One point of phase space. As time goes on the point moves along a trajectory fixed by Hamilton's equations.</p><p><b>Distribution function.</b> Following $10^{23}$ trajectories is impossible (three bodies already cannot be solved in general) and useless. Instead we ask for the probability of finding the system in a small region at a random instant: </p><div class=\"dm\">$$ \\dd w=\\rho(q,p)\\,\\dd q\\,\\dd p,\\qquad\\int\\rho\\,\\dd q\\,\\dd p=1\\qquad(5.1). $$</div><p><b>Operational meaning.</b> $\\rho\\,\\dd q\\,\\dd p$ is the fraction of a very long time that the system spends in $\\dd q\\,\\dd p$.</p><p><b>Two averages.</b> An experiment measures a <em>time</em> average. Theory computes the <em>ensemble</em> average $\\avg f=\\int f\\rho\\,\\dd q\\,\\dd p$ <a class=\"xr\" href=\"#b/eq:ensembleavg\">(5.2)</a>. They coincide for an infinitely long measurement, by the definition of $\\rho$.</p>",
"secs": [
"sec:whystat",
"sec:fluctuations"
],
"secn": [
"5.1",
"5.2"
],
"figs": []
},
{
"id": "5.2",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:whystat\">§5.1</a>–<a class=\"xr\" href=\"#b/sec:fluctuations\">§5.2</a> Phase space, averages, fluctuations",
"k": "C",
"s": false,
"q": "<p>A measurement explores a tiny part of phase space (example: $2^{1000}$ states). Why are macroscopic measurements reproducible anyway?</p>",
"a": "<p><b>The numbers.</b> 1000 two-state sites have $2^{1000}\\approx10^{300}$ microstates. Even changing microstate every $10^{-15}$&thinsp;s, visiting them all would take $10^{285}$&thinsp;s, against an age of the universe of $\\sim10^{17}$&thinsp;s. A real measurement samples a negligible fraction.</p><p><b>Why it still works.</b> Almost all accessible microstates correspond to the <em>same</em> macroscopic state, the equilibrium state. Non-equilibrium macrostates own a vanishing fraction of the microstates. Any small random sample is therefore overwhelmingly made of equilibrium microstates and gives the same average.</p><p><b>Quantitative version.</b> This is the $1/\\sqrt N$ law of the next item: the macroscopic quantities are the same in almost every microstate.</p>",
"secs": [
"sec:whystat",
"sec:fluctuations"
],
"secn": [
"5.1",
"5.2"
],
"figs": []
},
{
"id": "5.3",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:whystat\">§5.1</a>–<a class=\"xr\" href=\"#b/sec:fluctuations\">§5.2</a> Phase space, averages, fluctuations",
"k": "D",
"s": true,
"q": "<p>Show that the relative fluctuation of an additive quantity in a body of $N$ independent parts scales as $1/\\sqrt N$.</p>",
"a": "<p><b>Definitions.</b> Two parts are statistically independent if $\\rho_{12}=\\rho_1\\rho_2$, and then $\\avg{f_1f_2}=\\avg{f_1}\\avg{f_2}$. The fluctuation is $\\Delta f=f-\\avg f$. Its average is zero, so its size is measured by the variance $\\avg{\\Delta f^2}=\\avg{f^2}-\\avg f^2$.</p><p><b>Additive quantity.</b> Take $f=\\sum_{i=1}^Nf_i$, for example the energy, over $N$ independent parts of similar size.</p><ul><li><b>Mean:</b> $\\avg f=\\sum_i\\avg{f_i}\\propto N$. </li><li><b>Variance:</b> </p><div class=\"dm\">$$ \\avg{\\Delta f^2}=\\sum_{j,k}\\avg{\\Delta f_j\\Delta f_k}=\\sum_i\\avg{\\Delta f_i^2}+\\sum_{j\\ne k}\\avg{\\Delta f_j}\\avg{\\Delta f_k}=\\sum_i\\avg{\\Delta f_i^2}\\propto N. $$</div><p> The cross terms vanish because each $\\avg{\\Delta f_j}=0$. </li></ul><p><b>Ratio.</b> </p><div class=\"dm\">$$ \\frac{\\sqrt{\\avg{\\Delta f^2}}}{\\avg f}\\propto\\frac{\\sqrt N}{N}=\\frac1{\\sqrt N}\\qquad(5.3). $$</div><p><b>Conclusion.</b> For $N\\sim10^{20}$ this is $10^{-10}$, so macroscopic quantities are practically constant. This is why equilibrium states exist and why thermodynamics works. The same law makes the energy of a system in a heat bath sharply defined.</p>",
"secs": [
"sec:whystat",
"sec:fluctuations"
],
"secn": [
"5.1",
"5.2"
],
"figs": []
},
{
"id": "5.4",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:liouville\">§5.3</a> Liouville's theorem",
"k": "D",
"s": true,
"q": "<p>Derive Liouville's theorem from the continuity equation and Hamilton's equations. Say the meaning of the two time derivatives.</p>",
"a": "<p><b>(1) Gibbs ensemble.</b> Imagine a huge number of copies of the system, with the same Hamiltonian and different initial conditions, distributed in phase space with density $\\propto\\rho$. Each copy follows its own trajectory. The cloud flows like a fluid whose points do not collide or interact, and points are never created or destroyed.</p><p><b>(2) Continuity equation.</b> For any conserved fluid, $\\partial_t\\rho+\\nabla\\cdot(\\rho\\vv)=0$: the density at a point decreases by as much as flows out. Here the position is $(q,p)$ and the velocity is $(\\dot q,\\dot p)$: </p><div class=\"dm\">$$ \\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\frac{\\partial(\\rho\\dot q_i)}{\\partial q_i}+\\frac{\\partial(\\rho\\dot p_i)}{\\partial p_i}\\Bigr]=0\\qquad(5.4). $$</div><p><b>(3) Expand the products</b> <a class=\"xr\" href=\"#b/eq:continuity2\">(5.5)</a>: </p><div class=\"dm\">$$ \\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\dot q_i\\frac{\\partial\\rho}{\\partial q_i}+\\dot p_i\\frac{\\partial\\rho}{\\partial p_i}\\Bigr]+\\rho\\sum_i\\Bigl[\\frac{\\partial\\dot q_i}{\\partial q_i}+\\frac{\\partial\\dot p_i}{\\partial p_i}\\Bigr]=0. $$</div><p><b>(4) Hamilton kills the last bracket.</b> With $\\dot q_i=\\partial H/\\partial p_i$ and $\\dot p_i=-\\partial H/\\partial q_i$: </p><div class=\"dm\">$$ \\frac{\\partial\\dot q_i}{\\partial q_i}+\\frac{\\partial\\dot p_i}{\\partial p_i}=\\frac{\\partial^2H}{\\partial q_i\\partial p_i}-\\frac{\\partial^2H}{\\partial p_i\\partial q_i}=0, $$</div><p> since mixed derivatives commute. The phase-space flow has zero divergence: it is incompressible.</p><p><b>(5) Result.</b> </p><div class=\"dm\">$$ \\frac{\\dd\\rho}{\\dd t}=\\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\dot q_i\\frac{\\partial\\rho}{\\partial q_i}+\\dot p_i\\frac{\\partial\\rho}{\\partial p_i}\\Bigr]=0\\qquad(5.6). $$</div><p><b>The two derivatives.</b></p><ul><li>$\\partial\\rho/\\partial t$ is the change at a <em>fixed point</em> of phase space. </li><li>$\\dd\\rho/\\dd t$ follows a <em>moving element</em> of the fluid along its trajectory (the total or convective derivative). </li><li>Liouville says that $\\dd\\rho/\\dd t$ is always zero: the density travels with the points. At equilibrium $\\partial\\rho/\\partial t=0$ as well. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>Gibbs ensemble.</b> Imagine a huge number of copies of the system, with the same Hamiltonian and different initial conditions, distributed in phase space with density $\\propto\\rho$. Each copy follows its own trajectory. The cloud flows like a fluid whose points do not collide or interact, and points are never created or destroyed.</p>",
"<p><b>Continuity equation.</b> For any conserved fluid, $\\partial_t\\rho+\\nabla\\cdot(\\rho\\vv)=0$: the density at a point decreases by as much as flows out. Here the position is $(q,p)$ and the velocity is $(\\dot q,\\dot p)$: </p><div class=\"dm\">$$ \\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\frac{\\partial(\\rho\\dot q_i)}{\\partial q_i}+\\frac{\\partial(\\rho\\dot p_i)}{\\partial p_i}\\Bigr]=0\\qquad(5.4). $$</div>",
"<p><b>Expand the products</b> <a class=\"xr\" href=\"#b/eq:continuity2\">(5.5)</a>: </p><div class=\"dm\">$$ \\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\dot q_i\\frac{\\partial\\rho}{\\partial q_i}+\\dot p_i\\frac{\\partial\\rho}{\\partial p_i}\\Bigr]+\\rho\\sum_i\\Bigl[\\frac{\\partial\\dot q_i}{\\partial q_i}+\\frac{\\partial\\dot p_i}{\\partial p_i}\\Bigr]=0. $$</div>",
"<p><b>Hamilton kills the last bracket.</b> With $\\dot q_i=\\partial H/\\partial p_i$ and $\\dot p_i=-\\partial H/\\partial q_i$: </p><div class=\"dm\">$$ \\frac{\\partial\\dot q_i}{\\partial q_i}+\\frac{\\partial\\dot p_i}{\\partial p_i}=\\frac{\\partial^2H}{\\partial q_i\\partial p_i}-\\frac{\\partial^2H}{\\partial p_i\\partial q_i}=0, $$</div><p> since mixed derivatives commute. The phase-space flow has zero divergence: it is incompressible.</p>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\frac{\\dd\\rho}{\\dd t}=\\frac{\\partial\\rho}{\\partial t}+\\sum_i\\Bigl[\\dot q_i\\frac{\\partial\\rho}{\\partial q_i}+\\dot p_i\\frac{\\partial\\rho}{\\partial p_i}\\Bigr]=0\\qquad(5.6). $$</div>"
]
},
"secs": [
"sec:liouville"
],
"secn": [
"5.3"
],
"figs": [
"fig:liouville"
]
},
{
"id": "5.5",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:liouville\">§5.3</a> Liouville's theorem",
"k": "S",
"s": true,
"q": "<p>List the consequences of Liouville's theorem, with a reason for each.</p>",
"a": "<ol><li><b>Trajectories cannot cross.</b> The motion is deterministic: a crossing point would have two different futures. </li><li><b>No attractors.</b> A point where trajectories accumulate would have a growing density, $\\dd\\rho/\\dd t&gt;0$, which is forbidden. (Dissipative systems have attractors, but they are not Hamiltonian.) </li><li><b>Phase-space volume is conserved.</b> A group of points in a volume $\\dd q_1\\dd p_1$ at $t_1$ keeps the same density, and their number is conserved, so $\\dd q_1\\dd p_1=\\dd q_2\\dd p_2$ at $t_2$. The shape can change, the volume cannot (<a class=\"xr\" href=\"#b/fig:liouville\">Fig.&nbsp;5.1</a>). </li><li><b>Stretching and folding.</b> In complex systems neighbouring points separate quickly. A region keeps its volume but becomes ever more stretched and folded, and in practice it looks spread over the whole energy shell. </li><li><b>$\\rho$ is a constant of the motion</b>, since $\\dd\\rho/\\dd t=0$ along every trajectory. This is the key to the next section. </li><li><b>Quantum mechanics.</b> The theorem also holds there, with the density matrix in place of $\\rho$. </li></ol>",
"secs": [
"sec:liouville"
],
"secn": [
"5.3"
],
"figs": [
"fig:liouville"
]
},
{
"id": "5.6",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:liouville\">§5.3</a> Liouville's theorem",
"k": "C",
"s": false,
"q": "<p>Why does the cloud of pendulums in <a class=\"xr\" href=\"#b/fig:liouville\">Fig.&nbsp;5.1</a> get stretched, and what does not change?</p>",
"a": "<p><b>Why it stretches.</b> The pendulum $\\ddot q=-\\sin q$ is not a harmonic oscillator: its period grows with amplitude. Points of the cloud with larger amplitude (outer orbits) go around more slowly than those with smaller amplitude. After a few periods the initially compact cloud is drawn out into a long curved filament.</p><p><b>What does not change.</b> Its <b>area</b> in the $(q,p)$ plane, exactly as Liouville requires.</p><p><b>Contrast.</b> For a harmonic oscillator all periods are equal, so the cloud would rotate rigidly without deforming.</p>",
"secs": [
"sec:liouville"
],
"secn": [
"5.3"
],
"figs": [
"fig:liouville"
]
},
{
"id": "5.7",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:rhoE\">§5.4</a> The distribution depends only on the energy",
"k": "D",
"s": true,
"q": "<p>From “$\\rho$ is a constant of the motion” and statistical independence, show that $\\ln\\rho=\\alpha+\\beta'E$.</p>",
"a": "<p><b>(1) Constant of the motion.</b> By Liouville, $\\rho$ does not change while the system moves, so it is a function of the constants of the motion only.</p><p><b>(2) Additivity.</b> For two independent parts, $\\rho_{12}=\\rho_1\\rho_2$, so </p><div class=\"dm\">$$ \\ln\\rho_{12}=\\ln\\rho_1+\\ln\\rho_2\\qquad(5.7). $$</div><p> So $\\ln\\rho$ is an <em>additive</em> constant of the motion.</p><p><b>(3) What mechanics allows.</b> An isolated system has only seven independent additive constants of the motion: the energy $E$, the momentum $\\mathbf P$ (3 components) and the angular momentum $\\mathbf L$ (3 components). An additive constant of the motion must be a linear combination of them.</p><p><b>(4) Body at rest.</b> For a body that is not moving or rotating, $\\mathbf P=\\mathbf L=0$, so only $E$ is left: </p><div class=\"dm\">$$ \\ln\\rho=\\alpha+\\beta'E(q,p)\\quad\\Longrightarrow\\quad\\rho=\\ee^{\\alpha}\\ee^{\\beta'E(q,p)}\\qquad(5.8). $$</div><p> $\\alpha$ is fixed by normalisation. $\\beta'$ must be the same for all parts in equilibrium; later we find $\\beta'=-1/\\kB T$.</p><p><b>(5) Meaning.</b> The probability of a microstate depends <em>only on its energy</em>. All other microscopic details are irrelevant, and microstates with the same energy are equally probable.</p><p><b>Quantum version.</b> The states $n$ have probabilities $w_n=w(E_n)$, and $\\avg f=\\sum_nw_nf_n$.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Constant of the motion.</b> By Liouville, $\\rho$ does not change while the system moves, so it is a function of the constants of the motion only.</p>",
"<p><b>Additivity.</b> For two independent parts, $\\rho_{12}=\\rho_1\\rho_2$, so </p><div class=\"dm\">$$ \\ln\\rho_{12}=\\ln\\rho_1+\\ln\\rho_2\\qquad(5.7). $$</div><p> So $\\ln\\rho$ is an <em>additive</em> constant of the motion.</p>",
"<p><b>What mechanics allows.</b> An isolated system has only seven independent additive constants of the motion: the energy $E$, the momentum $\\mathbf P$ (3 components) and the angular momentum $\\mathbf L$ (3 components). An additive constant of the motion must be a linear combination of them.</p>",
"<p><b>Body at rest.</b> For a body that is not moving or rotating, $\\mathbf P=\\mathbf L=0$, so only $E$ is left: </p><div class=\"dm\">$$ \\ln\\rho=\\alpha+\\beta'E(q,p)\\quad\\Longrightarrow\\quad\\rho=\\ee^{\\alpha}\\ee^{\\beta'E(q,p)}\\qquad(5.8). $$</div><p> $\\alpha$ is fixed by normalisation. $\\beta'$ must be the same for all parts in equilibrium; later we find $\\beta'=-1/\\kB T$.</p>",
"<p><b>Meaning.</b> The probability of a microstate depends <em>only on its energy</em>. All other microscopic details are irrelevant, and microstates with the same energy are equally probable.</p>"
]
},
"secs": [
"sec:rhoE"
],
"secn": [
"5.4"
],
"figs": []
},
{
"id": "5.8",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:rhoE\">§5.4</a> The distribution depends only on the energy",
"k": "C",
"s": false,
"q": "<p>How do we count states in a continuous phase space?</p>",
"a": "<p><b>The problem.</b> Classically, phase space is continuous, so there is no natural way to count “how many” states lie in a region.</p><p><b>Quantum mechanics fixes a cell.</b> By Heisenberg, $\\Delta q\\,\\Delta p\\approx2\\pi\\hbar$ per degree of freedom. One quantum state of $N$ particles in 3D occupies $(2\\pi\\hbar)^{3N}$ of phase space. So </p><div class=\"dm\">$$ \\text{number of states}=\\frac{\\text{phase-space volume}}{(2\\pi\\hbar)^{3N}}. $$</div><p><b>Uses.</b> The one-particle partition function $Z_1=\\int\\dd^3x\\,\\dd^3p\\,\\ee^{-\\varepsilon/\\kB T}/(2\\pi\\hbar)^3$, and the density of $\\vk$ states $V/(2\\pi)^3$ in Born–von Karman counting (<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a>), which is the same statement with $p=\\hbar k$.</p>",
"secs": [
"sec:rhoE"
],
"secn": [
"5.4"
],
"figs": []
},
{
"id": "5.9",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:entropy\">§5.5</a>–<a class=\"xr\" href=\"#b/sec:temperature\">§5.6</a> Entropy and temperature",
"k": "S",
"s": true,
"q": "<p>Microcanonical distribution, statistical weight and entropy: define them and give the two properties of $S$.</p>",
"a": "<p><b>Microcanonical distribution.</b> For an isolated system the energy is fixed, $E_0&lt;E_n&lt;E_0+\\Delta E$. Since $\\rho$ depends only on $E$, all accessible microstates are equally probable: </p><div class=\"dm\">$$ w_n=\\frac{1}{\\Delta\\Gamma}\\ \\text{in the shell},\\qquad0\\ \\text{otherwise}\\qquad(5.9). $$</div><p><b>Statistical weight.</b> $\\Delta\\Gamma$ is the number of microstates corresponding to a given macroscopic state.</p><p><b>Entropy.</b> $S=\\kB\\ln\\Delta\\Gamma$ <a class=\"xr\" href=\"#b/eq:entropy\">(5.10)</a>.</p><p><b>Property 1, additive.</b> For independent parts $\\Delta\\Gamma=\\Delta\\Gamma_a\\Delta\\Gamma_b$, so the logarithm gives $S=S_a+S_b$.</p><p><b>Property 2, maximum at equilibrium.</b> The equilibrium state is the one that owns the overwhelming majority of microstates, the most probable one. <em>Example:</em> $N$ sites with values $\\pm1$. The macrostate with half $+1$ and half $-1$ has </p><div class=\"dm\">$$ \\Delta\\Gamma=\\frac{N!}{[(N/2)!]^2},\\qquad\\ln\\Delta\\Gamma\\approx N\\ln2 $$</div><p> by Stirling. This is practically the logarithm of the <em>total</em> number of states, $2^N$.</p><p><b>Identification.</b> These are exactly the two defining properties of the thermodynamic entropy. We assume the two are the same quantity, and the assumption is justified because all of thermodynamics follows from it.</p>",
"secs": [
"sec:entropy",
"sec:temperature"
],
"secn": [
"5.5",
"5.6"
],
"figs": []
},
{
"id": "5.10",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:entropy\">§5.5</a>–<a class=\"xr\" href=\"#b/sec:temperature\">§5.6</a> Entropy and temperature",
"k": "D",
"s": true,
"q": "<p>Derive the statistical definition of temperature by maximising the entropy of two parts. Then write the first law and the free energy.</p>",
"a": "<p><b>(1) Setup.</b> An isolated system of energy $E_0$ is split into two parts with $E_1$ and $E_2=E_0-E_1$. The parts are independent, so $S=S_1(E_1)+S_2(E_0-E_1)$.</p><p><b>(2) Equilibrium is the maximum of $S$</b> with respect to how the energy is shared: </p><div class=\"dm\">$$ \\frac{\\dd S}{\\dd E_1}=\\frac{\\dd S_1}{\\dd E_1}+\\frac{\\dd S_2}{\\dd E_2}\\frac{\\dd E_2}{\\dd E_1}=\\frac{\\dd S_1}{\\dd E_1}-\\frac{\\dd S_2}{\\dd E_2}=0, $$</div><p> using $\\dd E_2/\\dd E_1=-1$.</p><p><b>(3) Result.</b> </p><div class=\"dm\">$$ \\frac{\\dd S_1}{\\dd E_1}=\\frac{\\dd S_2}{\\dd E_2}\\equiv\\frac1T\\qquad(5.11). $$</div><p> The quantity that is equal in all parts in equilibrium is the (inverse) temperature. This is the zeroth law.</p><p><b>(4) Sign.</b> More energy means more microstates, so $S$ grows with $E$ and $T&gt;0$. We can invert $S(E)$ to get $E(S)$ with $\\dd E=T\\dd S$.</p><p><b>(5) First law.</b> Including volume and particle number: </p><div class=\"dm\">$$ \\dd E=T\\dd S-P\\dd V+\\mu\\dd N\\qquad(5.12). $$</div><p> $T\\dd S$ is the heat and $-P\\dd V$ the work in a reversible change.</p><p><b>(6) Free energy.</b> $F=E-TS$, so $\\dd F=-S\\dd T-P\\dd V+\\mu\\dd N$. Hence </p><div class=\"dm\">$$ S=-\\Bigl(\\frac{\\partial F}{\\partial T}\\Bigr)_V,\\qquad P=-\\Bigl(\\frac{\\partial F}{\\partial V}\\Bigr)_T\\qquad(5.13). $$</div>",
"o": {
"intro": "",
"steps": [
"<p><b>Setup.</b> An isolated system of energy $E_0$ is split into two parts with $E_1$ and $E_2=E_0-E_1$. The parts are independent, so $S=S_1(E_1)+S_2(E_0-E_1)$.</p>",
"<p><b>Equilibrium is the maximum of $S$</b> with respect to how the energy is shared: </p><div class=\"dm\">$$ \\frac{\\dd S}{\\dd E_1}=\\frac{\\dd S_1}{\\dd E_1}+\\frac{\\dd S_2}{\\dd E_2}\\frac{\\dd E_2}{\\dd E_1}=\\frac{\\dd S_1}{\\dd E_1}-\\frac{\\dd S_2}{\\dd E_2}=0, $$</div><p> using $\\dd E_2/\\dd E_1=-1$.</p>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\frac{\\dd S_1}{\\dd E_1}=\\frac{\\dd S_2}{\\dd E_2}\\equiv\\frac1T\\qquad(5.11). $$</div><p> The quantity that is equal in all parts in equilibrium is the (inverse) temperature. This is the zeroth law.</p>",
"<p><b>Sign.</b> More energy means more microstates, so $S$ grows with $E$ and $T&gt;0$. We can invert $S(E)$ to get $E(S)$ with $\\dd E=T\\dd S$.</p>",
"<p><b>First law.</b> Including volume and particle number: </p><div class=\"dm\">$$ \\dd E=T\\dd S-P\\dd V+\\mu\\dd N\\qquad(5.12). $$</div><p> $T\\dd S$ is the heat and $-P\\dd V$ the work in a reversible change.</p>",
"<p><b>Free energy.</b> $F=E-TS$, so $\\dd F=-S\\dd T-P\\dd V+\\mu\\dd N$. Hence </p><div class=\"dm\">$$ S=-\\Bigl(\\frac{\\partial F}{\\partial T}\\Bigr)_V,\\qquad P=-\\Bigl(\\frac{\\partial F}{\\partial V}\\Bigr)_T\\qquad(5.13). $$</div>"
]
},
"secs": [
"sec:entropy",
"sec:temperature"
],
"secn": [
"5.5",
"5.6"
],
"figs": []
},
{
"id": "5.11",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:entropy\">§5.5</a>–<a class=\"xr\" href=\"#b/sec:temperature\">§5.6</a> Entropy and temperature",
"k": "S",
"s": false,
"q": "<p>What is the chemical potential? Why is it the natural variable when particles can be exchanged?</p>",
"a": "<p><b>Definition.</b> $\\mu=(\\partial E/\\partial N)_{S,V}$: the energy needed to add one particle without changing entropy and volume. Equivalently, $\\mu=(\\partial F/\\partial N)_{T,V}$.</p><p><b>Why it is natural.</b> Repeat the two-part argument, now letting the parts exchange particles at fixed total $N_0$. Maximising $S$ with respect to $N_1$ gives $\\mu_1/T=\\mu_2/T$. So $\\mu$ is the quantity that becomes equal when particles can flow, just as $T$ equalises when energy can flow. Particles flow from high $\\mu$ to low $\\mu$.</p><p><b>In a metal</b>, $\\mu$ at $T=0$ is the Fermi energy, and the equality of $\\mu$ across a contact explains the contact potential.</p>",
"secs": [
"sec:entropy",
"sec:temperature"
],
"secn": [
"5.5",
"5.6"
],
"figs": []
},
{
"id": "5.12",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a> The Gibbs distribution",
"k": "D",
"s": true,
"q": "<p>Derive the Gibbs distribution in four steps, out loud.</p>",
"a": "<p><b>Aim.</b> Find the probability $w_n$ that a system in thermal contact with a large environment is in a particular quantum state $n$ of energy $E_n$.</p><p><b>(1) Trick.</b> System plus environment together form an isolated system of total energy $E_0$, to which the microcanonical distribution applies: all its microstates are equally probable. “Freeze” our system in state $n$. The environment then has energy $E_0-E_n$ and can be in any of its $\\Delta\\Gamma'(E_0-E_n)$ states.</p><p><b>(2) Count.</b> All microstates of the whole are equally probable, so the probability of state $n$ is proportional to the number of ways the environment can arrange itself: </p><div class=\"dm\">$$ w_n\\propto\\Delta\\Gamma'(E_0-E_n)=\\ee^{S'(E_0-E_n)/\\kB}\\qquad(5.14). $$</div><p><b>(3) Expand.</b> The system is small, $E_n\\ll E_0$. Expand the environment's entropy to first order and use $\\dd S'/\\dd E'=1/T$: </p><div class=\"dm\">$$ S'(E_0-E_n)\\approx S'(E_0)-E_n\\frac{\\dd S'}{\\dd E'}\\Big|_{E_0}=S'(E_0)-\\frac{E_n}{T}\\qquad(5.15). $$</div><p> Expanding $S'$ (a smooth, extensive function) is legitimate, while expanding $\\Delta\\Gamma'$ itself is not. The second-order term is $\\propto E_n^2/(\\text{size of environment})$, which vanishes for a large bath.</p><p><b>(4) Normalise.</b> Put it back. The factor $\\ee^{S'(E_0)/\\kB}$ is the same for all $n$ and goes into the normalisation: </p><div class=\"dm\">$$ w_n=\\frac1Z\\ee^{-E_n/\\kB T},\\qquad Z=\\sum_n\\ee^{-E_n/\\kB T}\\qquad(5.16). $$</div><p> $Z$ is the <b>partition function</b> (<em>Zustandssumme</em>). Comparing with <a class=\"xr\" href=\"#b/eq:rhoE\">(5.8)</a> gives $\\beta'=-1/\\kB T$.</p>",
"o": {
"intro": "<p><b>Aim.</b> Find the probability $w_n$ that a system in thermal contact with a large environment is in a particular quantum state $n$ of energy $E_n$.</p>",
"steps": [
"<p><b>Trick.</b> System plus environment together form an isolated system of total energy $E_0$, to which the microcanonical distribution applies: all its microstates are equally probable. “Freeze” our system in state $n$. The environment then has energy $E_0-E_n$ and can be in any of its $\\Delta\\Gamma'(E_0-E_n)$ states.</p>",
"<p><b>Count.</b> All microstates of the whole are equally probable, so the probability of state $n$ is proportional to the number of ways the environment can arrange itself: </p><div class=\"dm\">$$ w_n\\propto\\Delta\\Gamma'(E_0-E_n)=\\ee^{S'(E_0-E_n)/\\kB}\\qquad(5.14). $$</div>",
"<p><b>Expand.</b> The system is small, $E_n\\ll E_0$. Expand the environment's entropy to first order and use $\\dd S'/\\dd E'=1/T$: </p><div class=\"dm\">$$ S'(E_0-E_n)\\approx S'(E_0)-E_n\\frac{\\dd S'}{\\dd E'}\\Big|_{E_0}=S'(E_0)-\\frac{E_n}{T}\\qquad(5.15). $$</div><p> Expanding $S'$ (a smooth, extensive function) is legitimate, while expanding $\\Delta\\Gamma'$ itself is not. The second-order term is $\\propto E_n^2/(\\text{size of environment})$, which vanishes for a large bath.</p>",
"<p><b>Normalise.</b> Put it back. The factor $\\ee^{S'(E_0)/\\kB}$ is the same for all $n$ and goes into the normalisation: </p><div class=\"dm\">$$ w_n=\\frac1Z\\ee^{-E_n/\\kB T},\\qquad Z=\\sum_n\\ee^{-E_n/\\kB T}\\qquad(5.16). $$</div><p> $Z$ is the <b>partition function</b> (<em>Zustandssumme</em>). Comparing with <a class=\"xr\" href=\"#b/eq:rhoE\">(5.8)</a> gives $\\beta'=-1/\\kB T$.</p>"
]
},
"secs": [
"sec:gibbs"
],
"secn": [
"5.7"
],
"figs": [
"fig:energypeak"
]
},
{
"id": "5.13",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a> The Gibbs distribution",
"k": "C",
"s": true,
"q": "<p>What is $E_n$ in the Gibbs distribution: the energy of one particle or of what? Does the law need non-interacting particles?</p>",
"a": "<p><b>$E_n$</b> is the energy of the <em>whole</em> system in its state $n$, interactions included. It is not the energy of one particle.</p><p><b>No independence needed.</b> The derivation used only the microcanonical distribution of system plus bath and the smallness of the system relative to the bath. It never assumed non-interacting particles. The law holds for interacting systems, classical and quantum.</p><p><b>Contrast.</b> The Boltzmann distribution $\\ee^{(\\mu-\\varepsilon_k)/\\kB T}$ is a special case, for one particle of a dilute ideal gas. It applies only to non-interacting particles.</p><p><b>Notation.</b> $\\beta\\equiv1/\\kB T$.</p>",
"secs": [
"sec:gibbs"
],
"secn": [
"5.7"
],
"figs": []
},
{
"id": "5.14",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a> The Gibbs distribution",
"k": "C",
"s": false,
"q": "<p>Why is the energy of a system in a heat bath practically fixed, even though it can fluctuate?</p>",
"a": "<p><b>Probability of an energy.</b> The probability that the energy lies in $[E,E+\\dd E]$ is the Gibbs factor $\\ee^{-E/\\kB T}$ times the number of states in $\\dd E$.</p><p><b>Two competing factors.</b></p><ul><li>The number of states grows extremely fast with $E$, roughly like $E^{3N/2}$ for a gas. </li><li>The Gibbs factor decreases extremely fast. </li></ul><p>Their product is a sharp peak around the average energy $\\bar E$ (<a class=\"xr\" href=\"#b/fig:energypeak\">Fig.&nbsp;5.2</a>), of relative width $\\propto1/\\sqrt N$ <a class=\"xr\" href=\"#b/eq:fluct\">(5.3)</a>.</p><p><b>Consequence.</b> A macroscopic body in a heat bath has practically fixed energy. The canonical and microcanonical descriptions give the same thermodynamics. We choose whichever is easier, usually the canonical, because $Z$ is a free sum.</p>",
"secs": [
"sec:gibbs"
],
"secn": [
"5.7"
],
"figs": [
"fig:energypeak"
]
},
{
"id": "5.15",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:partition\">§5.8</a> Partition function and thermodynamics",
"k": "D",
"s": true,
"q": "<p>Show that $\\bar E=-\\partial\\ln Z/\\partial\\beta$, then derive $F=-\\kB T\\ln Z$ from the Gibbs entropy.</p>",
"a": "<p><b>Mean energy.</b> Differentiate $Z=\\sum_n\\ee^{-\\beta E_n}$: </p><div class=\"dm\">$$ \\begin{gathered}\\frac{\\partial Z}{\\partial\\beta}=-\\sum_nE_n\\ee^{-\\beta E_n}\\quad\\Longrightarrow\\\\-\\frac{\\partial\\ln Z}{\\partial\\beta}=-\\frac1Z\\frac{\\partial Z}{\\partial\\beta}=\\frac{1}{Z}\\sum_nE_n\\ee^{-\\beta E_n}=\\bar E\\qquad(5.17).\\end{gathered} $$</div><p><b>Free energy.</b></p><ol><li>Gibbs entropy: $S=-\\kB\\sum_nw_n\\ln w_n$ <a class=\"xr\" href=\"#b/eq:gibbsentropy\">(5.18)</a>. </li><li>From <a class=\"xr\" href=\"#b/eq:gibbs\">(5.16)</a>: $\\ln w_n=-E_n/\\kB T-\\ln Z$. </li><li>Insert it, using $\\sum w_n=1$ and $\\sum w_nE_n=\\bar E$: </p><div class=\"dm\">$$ S=-\\kB\\sum_nw_n\\Bigl(-\\frac{E_n}{\\kB T}-\\ln Z\\Bigr)=\\frac{\\bar E}{T}+\\kB\\ln Z. $$</div><p> </li><li>Multiply by $T$: $\\bar E-TS=-\\kB T\\ln Z$. The left side is the Helmholtz free energy. </li></ol><div class=\"dm\">$$ F=-\\kB T\\ln Z\\iff Z=\\ee^{-F/\\kB T},\\qquad w_n=\\ee^{(F-E_n)/\\kB T}\\qquad(5.19). $$</div><p><b>Why it matters.</b> This is the bridge between the microscopic world ($Z$, which needs all the energy levels) and the macroscopic one ($F$). From $F(T,V,N)$ everything follows: $S=-\\partial F/\\partial T$, $P=-\\partial F/\\partial V$, $\\mu=\\partial F/\\partial N$.</p>",
"secs": [
"sec:partition"
],
"secn": [
"5.8"
],
"figs": []
},
{"id":"5.15b","t":"stat","ch":"5","chap":"Statistical physics","sec":"<a class=\"xr\" href=\"#b/sec:partition\">§5.8</a> Energy fluctuations and independent parts [Q4]","k":"D","s":false,"q":"<p>From $Z$, derive the energy fluctuation of a system in a heat bath. Then show that $Z$ factorises for independent parts, and say what this means for $F$.</p>","a":"<p><b>(1) Second derivative of $\\ln Z$.</b> With $\\beta=1/\\kB T$, the first derivative gave $\\partial\\ln Z/\\partial\\beta=-\\bar E$. Differentiate again:</p><div class=\"dm\">$$ \\frac{\\partial^2\\ln Z}{\\partial\\beta^2}=\\frac1Z\\frac{\\partial^2Z}{\\partial\\beta^2}-\\Bigl(\\frac1Z\\frac{\\partial Z}{\\partial\\beta}\\Bigr)^2=\\avg{E^2}-\\bar E^2=\\avg{\\Delta E^2}. $$</div><p><b>(2) Link with the heat capacity.</b> The same derivative is $-\\partial\\bar E/\\partial\\beta$. Since $\\dd\\beta=-\\dd T/\\kB T^2$:</p><div class=\"dm\">$$ \\avg{\\Delta E^2}=-\\frac{\\partial\\bar E}{\\partial\\beta}=\\kB T^2\\,\\frac{\\partial\\bar E}{\\partial T}=\\kB T^2\\,C_V. $$</div><p><b>(3) How big it is.</b> $C_V$ and $\\bar E$ are both $\\propto N$, so $\\sqrt{\\avg{\\Delta E^2}}/\\bar E\\propto1/\\sqrt N$. For a classical gas, $\\bar E=\\frac32N\\kB T$ and $C_V=\\frac32N\\kB$ give exactly $\\sqrt{2/3N}$: about $10^{-10}$ for $N=10^{20}$. The energy is practically fixed, so the canonical and microcanonical descriptions agree.</p><p><b>(4) Independent parts.</b> If $E=E_a+E_b$, the exponential splits and so does the sum:</p><div class=\"dm\">$$ Z=\\sum_{a,b}\\ee^{-\\beta(E_a+E_b)}=Z_aZ_b\\quad\\Longrightarrow\\quad F=-\\kB T\\ln Z=F_a+F_b. $$</div><p>The free energy is additive. For $N$ <em>identical</em> particles of a dilute gas, exchanging two of them is not a new state, so $Z=Z_1^N/N!$.</p><p><b>To remember.</b> A system that absorbs heat easily (large $C_V$) is also one whose energy fluctuates a lot. And since $\\avg{\\Delta E^2}\\ge0$, $C_V$ can never be negative.</p>","o":{"intro":"","steps":["<p><b>Second derivative of $\\ln Z$.</b> With $\\beta=1/\\kB T$, the first derivative gave $\\partial\\ln Z/\\partial\\beta=-\\bar E$. Differentiate again:</p><div class=\"dm\">$$ \\frac{\\partial^2\\ln Z}{\\partial\\beta^2}=\\frac1Z\\frac{\\partial^2Z}{\\partial\\beta^2}-\\Bigl(\\frac1Z\\frac{\\partial Z}{\\partial\\beta}\\Bigr)^2=\\avg{E^2}-\\bar E^2=\\avg{\\Delta E^2}. $$</div>","<p><b>Link with the heat capacity.</b> The same derivative is $-\\partial\\bar E/\\partial\\beta$. Since $\\dd\\beta=-\\dd T/\\kB T^2$:</p><div class=\"dm\">$$ \\avg{\\Delta E^2}=-\\frac{\\partial\\bar E}{\\partial\\beta}=\\kB T^2\\,\\frac{\\partial\\bar E}{\\partial T}=\\kB T^2\\,C_V. $$</div>","<p><b>How big it is.</b> $C_V$ and $\\bar E$ are both $\\propto N$, so $\\sqrt{\\avg{\\Delta E^2}}/\\bar E\\propto1/\\sqrt N$. For a classical gas, $\\bar E=\\frac32N\\kB T$ and $C_V=\\frac32N\\kB$ give exactly $\\sqrt{2/3N}$: about $10^{-10}$ for $N=10^{20}$. The energy is practically fixed, so the canonical and microcanonical descriptions agree.</p>","<p><b>Independent parts.</b> If $E=E_a+E_b$, the exponential splits and so does the sum:</p><div class=\"dm\">$$ Z=\\sum_{a,b}\\ee^{-\\beta(E_a+E_b)}=Z_aZ_b\\quad\\Longrightarrow\\quad F=-\\kB T\\ln Z=F_a+F_b. $$</div><p>The free energy is additive. For $N$ <em>identical</em> particles of a dilute gas, exchanging two of them is not a new state, so $Z=Z_1^N/N!$.</p>"]},"secs":["sec:partition"],"secn":["5.8"],"figs":[]},
{
"id": "5.16",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:partition\">§5.8</a> Partition function and thermodynamics",
"k": "C",
"s": false,
"q": "<p>Check that the Gibbs formula gives back $S=\\kB\\ln\\Delta\\Gamma$ for the microcanonical case. Why is it justified in the canonical case?</p>",
"a": "<p><b>Microcanonical check.</b> $\\Delta\\Gamma$ states have $w_n=1/\\Delta\\Gamma$: </p><div class=\"dm\">$$ S=-\\kB\\sum_{n=1}^{\\Delta\\Gamma}\\frac{1}{\\Delta\\Gamma}\\ln\\frac{1}{\\Delta\\Gamma}=-\\kB\\ln\\frac{1}{\\Delta\\Gamma}=\\kB\\ln\\Delta\\Gamma. $$</div><p><b>Canonical justification.</b></p><ul><li>The energy is sharply peaked at $\\bar E$, so the system effectively visits $\\Delta\\Gamma$ states around $\\bar E$, each with probability $w(\\bar E)$. Normalisation gives $\\Delta\\Gamma=1/w(\\bar E)$. </li><li>So $S=\\kB\\ln\\Delta\\Gamma=-\\kB\\ln w(\\bar E)$. </li><li>$\\ln w$ is <em>linear</em> in $E$ (Gibbs), so the average of $\\ln w$ equals $\\ln w$ at the average energy: $\\ln w(\\bar E)=\\avg{\\ln w}$. </li><li>Hence $S=-\\kB\\avg{\\ln w}=-\\kB\\sum w_n\\ln w_n$. </li></ul><p><b>Meaning.</b> It is the same formula as Shannon's information entropy: entropy measures our ignorance of the microstate.</p>",
"secs": [
"sec:partition"
],
"secn": [
"5.8"
],
"figs": []
},
{
"id": "5.17",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:partition\">§5.8</a> Partition function and thermodynamics",
"k": "D",
"s": false,
"q": "<p>Nernst's theorem: state it and show that it forces heat capacities to vanish at $T\\to0$.</p>",
"a": "<p><b>Statement (third law).</b> At $T=0$ a system is in its ground state. If the ground state is not degenerate, $\\Delta\\Gamma=1$ and $S=0$.</p><p><b>Consequence for $C$.</b> At constant volume $\\dd S=C\\,\\dd T/T$, so </p><div class=\"dm\">$$ S(T)=\\int_0^T\\frac{C(T')}{T'}\\dd T'. $$</div><p> For $S(T)$ to be finite, the integral must converge at $T'\\to0$. If $C$ tended to a constant $C_0$, the integrand would be $C_0/T'$ and the integral would diverge logarithmically. So we need $C\\to0$ as $T\\to0$.</p><p><b>Why it matters.</b> Classical physics gives a constant $C=3N\\kB$ (Dulong–Petit), which violates Nernst's theorem. This is one of the motivations for the quantum theory of the specific heat (<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a>): Einstein gives $C\\propto\\ee^{-\\Theta_E/T}$, Debye $C\\propto T^3$, electrons $C\\propto T$, and all of them vanish.</p>",
"secs": [
"sec:partition"
],
"secn": [
"5.8"
],
"figs": []
},
{
"id": "5.18",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:grandcanonical\">§5.9</a> Grand canonical distribution",
"k": "D",
"s": true,
"q": "<p>Extend the Gibbs derivation to particle exchange and write $w_{n,N}$, $\\mathcal Z$, $\\Omega$.</p>",
"a": "<p><b>(1) Same trick.</b> Freeze the system in a state $n$ with $N$ particles and energy $E_{n,N}$. The environment has $E_0-E_{n,N}$ and $N_0-N$, and $w_{n,N}\\propto\\ee^{S'(E_0-E_{n,N},N_0-N)/\\kB}$.</p><p><b>(2) Expand in both variables.</b> From <a class=\"xr\" href=\"#b/eq:firstlaw\">(5.12)</a>, </p><div class=\"dm\">$$ \\dd S=\\frac{\\dd E}{T}+\\frac{P}{T}\\dd V-\\frac{\\mu}{T}\\dd N,\\qquad\\text{so}\\qquad\\frac{\\partial S'}{\\partial E'}=\\frac1T,\\quad\\frac{\\partial S'}{\\partial N'}=-\\frac{\\mu}{T}. $$</div><p> Then </p><div class=\"dm\">$$ S'\\approx S'(E_0,N_0)-\\frac{E_{n,N}}{T}+\\frac{\\mu N}{T}. $$</div><p><b>(3) Result.</b> </p><div class=\"dm\">$$ \\begin{gathered}w_{n,N}=\\frac{1}{\\mathcal Z}\\ee^{(\\mu N-E_{n,N})/\\kB T},\\qquad\\mathcal Z=\\sum_N\\sum_n\\ee^{(\\mu N-E_{n,N})/\\kB T},\\\\\\Omega=-\\kB T\\ln\\mathcal Z\\qquad(5.20).\\end{gathered} $$</div><p><b>(4) Thermodynamics.</b> With the Gibbs entropy, as for $F$, one finds </p><div class=\"dm\">$$ \\Omega=E-TS-\\mu N, $$</div><p> the <b>grand potential</b>. Thermodynamics gives $\\Omega=-PV$. The mean number of particles is $\\bar N=-\\partial\\Omega/\\partial\\mu$.</p><table class=\"dt\"><tr><th></th><th>canonical</th><th>grand canonical</th></tr><tr><td>probability</td><td>$\\ee^{-E_n/\\kB T}/Z$</td><td>$\\ee^{(\\mu N-E_{n,N})/\\kB T}/\\mathcal Z$</td></tr><tr><td>potential</td><td>$F=-\\kB T\\ln Z$</td><td>$\\Omega=-\\kB T\\ln\\mathcal Z$</td></tr></table>",
"o": {
"intro": "",
"steps": [
"<p><b>Same trick.</b> Freeze the system in a state $n$ with $N$ particles and energy $E_{n,N}$. The environment has $E_0-E_{n,N}$ and $N_0-N$, and $w_{n,N}\\propto\\ee^{S'(E_0-E_{n,N},N_0-N)/\\kB}$.</p>",
"<p><b>Expand in both variables.</b> From <a class=\"xr\" href=\"#b/eq:firstlaw\">(5.12)</a>, </p><div class=\"dm\">$$ \\dd S=\\frac{\\dd E}{T}+\\frac{P}{T}\\dd V-\\frac{\\mu}{T}\\dd N,\\qquad\\text{so}\\qquad\\frac{\\partial S'}{\\partial E'}=\\frac1T,\\quad\\frac{\\partial S'}{\\partial N'}=-\\frac{\\mu}{T}. $$</div><p> Then </p><div class=\"dm\">$$ S'\\approx S'(E_0,N_0)-\\frac{E_{n,N}}{T}+\\frac{\\mu N}{T}. $$</div>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\begin{gathered}w_{n,N}=\\frac{1}{\\mathcal Z}\\ee^{(\\mu N-E_{n,N})/\\kB T},\\qquad\\mathcal Z=\\sum_N\\sum_n\\ee^{(\\mu N-E_{n,N})/\\kB T},\\\\\\Omega=-\\kB T\\ln\\mathcal Z\\qquad(5.20).\\end{gathered} $$</div>",
"<p><b>Thermodynamics.</b> With the Gibbs entropy, as for $F$, one finds </p><div class=\"dm\">$$ \\Omega=E-TS-\\mu N, $$</div><p> the <b>grand potential</b>. Thermodynamics gives $\\Omega=-PV$. The mean number of particles is $\\bar N=-\\partial\\Omega/\\partial\\mu$.</p>"
]
},
"secs": [
"sec:grandcanonical"
],
"secn": [
"5.9"
],
"figs": []
},
{
"id": "5.19",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:boltzmann\">§5.10</a> Boltzmann distribution",
"k": "S",
"s": true,
"q": "<p>State the Boltzmann distribution, its condition of validity, and how it differs from Gibbs.</p>",
"a": "<p><b>Perfect gas.</b> A gas of non-interacting particles. Quantum effects appear only when two particles try to occupy the same single-particle state. So the gas is classical when the mean occupation of every single-particle state is small, $\\bar n_k\\ll1$: a dilute gas.</p><p><b>Result.</b> Each particle is then practically an independent subsystem in equilibrium with the others, and the Gibbs distribution applies to it with its single-particle energy $\\varepsilon_k$: </p><div class=\"dm\">$$ \\bar n_k=\\ee^{(\\mu-\\varepsilon_k)/\\kB T}\\qquad(5.21). $$</div><p><b>Difference from Gibbs.</b></p><ul><li>Here $\\varepsilon_k$ is the energy of <em>one particle</em> in a non-interacting gas, and $\\bar n_k$ is an occupation number. </li><li>In Gibbs, $E_n$ is the energy of a whole, possibly interacting, system, and $w_n$ is a probability. </li></ul><p><b>Meaning.</b> Lower-energy states are exponentially more populated, and $\\kB T$ sets the scale of thermally accessible energies.</p><p><b>Normalisation.</b> $\\ee^{\\mu/\\kB T}$ is fixed by $\\sum_k\\bar n_k=N$. For a classical gas $\\mu&lt;0$, since $\\bar n\\ll1$ requires $\\ee^{\\mu/\\kB T}\\ll1$.</p>",
"secs": [
"sec:boltzmann"
],
"secn": [
"5.10"
],
"figs": []
},
{
"id": "5.20",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:boltzmann\">§5.10</a> Boltzmann distribution",
"k": "D",
"s": false,
"q": "<p>Derive $PV=N\\kB T$ from the partition function of one particle.</p>",
"a": "<p><b>(1) One particle in a box of volume $V$.</b> Sum $\\ee^{-p^2/2m\\kB T}$ over states, which means integrating over phase space and dividing by $(2\\pi\\hbar)^3$: </p><div class=\"dm\">$$ Z_1=\\int\\frac{\\dd^3x\\,\\dd^3p}{(2\\pi\\hbar)^3}\\ee^{-p^2/2m\\kB T}=\\frac{V}{(2\\pi\\hbar)^3}(2\\pi m\\kB T)^{3/2}=V\\Bigl(\\frac{m\\kB T}{2\\pi\\hbar^2}\\Bigr)^{3/2}. $$</div><p> The $\\dd^3x$ integral gives $V$. The momentum integral is three Gaussians, each $\\int\\ee^{-p^2/2m\\kB T}\\dd p=\\sqrt{2\\pi m\\kB T}$ (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>).</p><p><b>(2) $N$ identical particles.</b> $Z=Z_1^N/N!$. Exchanging two identical particles does not give a new state, so the $N!$ removes the overcounting.</p><p><b>(3) Free energy.</b> $F=-\\kB T\\ln Z=-N\\kB T\\ln V+(\\text{terms independent of }V)$. The $T$ dependence and the $N!$ do not involve $V$.</p><p><b>(4) Pressure.</b> </p><div class=\"dm\">$$ P=-\\frac{\\partial F}{\\partial V}=\\frac{N\\kB T}{V}\\quad\\Longrightarrow\\quad PV=N\\kB T. $$</div><p> Also $\\bar E=-\\partial\\ln Z/\\partial\\beta=\\frac32N\\kB T$, which is equipartition.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>One particle in a box of volume $V$.</b> Sum $\\ee^{-p^2/2m\\kB T}$ over states, which means integrating over phase space and dividing by $(2\\pi\\hbar)^3$: </p><div class=\"dm\">$$ Z_1=\\int\\frac{\\dd^3x\\,\\dd^3p}{(2\\pi\\hbar)^3}\\ee^{-p^2/2m\\kB T}=\\frac{V}{(2\\pi\\hbar)^3}(2\\pi m\\kB T)^{3/2}=V\\Bigl(\\frac{m\\kB T}{2\\pi\\hbar^2}\\Bigr)^{3/2}. $$</div><p> The $\\dd^3x$ integral gives $V$. The momentum integral is three Gaussians, each $\\int\\ee^{-p^2/2m\\kB T}\\dd p=\\sqrt{2\\pi m\\kB T}$ (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>).</p>",
"<p><b>$N$ identical particles.</b> $Z=Z_1^N/N!$. Exchanging two identical particles does not give a new state, so the $N!$ removes the overcounting.</p>",
"<p><b>Free energy.</b> $F=-\\kB T\\ln Z=-N\\kB T\\ln V+(\\text{terms independent of }V)$. The $T$ dependence and the $N!$ do not involve $V$.</p>",
"<p><b>Pressure.</b> </p><div class=\"dm\">$$ P=-\\frac{\\partial F}{\\partial V}=\\frac{N\\kB T}{V}\\quad\\Longrightarrow\\quad PV=N\\kB T. $$</div><p> Also $\\bar E=-\\partial\\ln Z/\\partial\\beta=\\frac32N\\kB T$, which is equipartition.</p>"
]
},
"secs": [
"sec:boltzmann"
],
"secn": [
"5.10"
],
"figs": []
},
{"id":"5.20b","t":"stat","ch":"5","chap":"Statistical physics","sec":"<a class=\"xr\" href=\"#b/sec:boltzmann\">§5.10</a> The Maxwell velocity distribution [Q5]","k":"D","s":false,"q":"<p>Derive the Maxwell distribution of velocities from the Boltzmann distribution. Give the typical speed and say why it does not hold for the electrons of a metal.</p>","a":"<p><b>(1) Start from Boltzmann.</b> Every one-particle state has probability $\\propto\\ee^{-\\varepsilon/\\kB T}$, with $\\varepsilon=\\frac12mv^2$. The states are uniformly spaced in momentum, so the number of them in $\\dd^3v$ is $\\propto\\dd^3v$:</p><div class=\"dm\">$$ \\dd w=A\\,\\ee^{-mv^2/2\\kB T}\\,\\dd^3v. $$</div><p><b>(2) Normalise.</b> The integral is a product of three Gaussians, each $\\int\\ee^{-mv_x^2/2\\kB T}\\dd v_x=\\sqrt{2\\pi\\kB T/m}$. So</p><div class=\"dm\">$$ \\dd w=\\Bigl(\\frac{m}{2\\pi\\kB T}\\Bigr)^{3/2}\\ee^{-mv^2/2\\kB T}\\,\\dd^3v. $$</div><p><b>(3) Distribution of the speed.</b> All directions are equivalent, so $\\dd^3v\\to4\\pi v^2\\dd v$:</p><div class=\"dm\">$$ f(v)=4\\pi\\Bigl(\\frac{m}{2\\pi\\kB T}\\Bigr)^{3/2}v^2\\,\\ee^{-mv^2/2\\kB T}. $$</div><p>It starts as $v^2$ (few states at small $v$), has a maximum at $v=\\sqrt{2\\kB T/m}$, and then falls exponentially.</p><p><b>(4) Typical speed.</b> Each Gaussian gives $\\avg{v_x^2}=\\kB T/m$, so $\\frac12m\\avg{v^2}=\\frac32\\kB T$: equipartition. For N$_2$ at 300&thinsp;K, $\\sqrt{\\avg{v^2}}=\\sqrt{3\\kB T/m}\\approx520$&thinsp;m/s.</p><p><b>Not for electrons in a metal.</b> Boltzmann needs $\\bar n_k\\ll1$. In a metal the states are full up to $\\EF$, so the speeds are set by the Pauli principle, not by $T$: $v_F\\sim10^6$&thinsp;m/s even at $T=0$ (<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a>).</p>","o":{"intro":"","steps":["<p><b>Start from Boltzmann.</b> Every one-particle state has probability $\\propto\\ee^{-\\varepsilon/\\kB T}$, with $\\varepsilon=\\frac12mv^2$. The states are uniformly spaced in momentum, so the number of them in $\\dd^3v$ is $\\propto\\dd^3v$:</p><div class=\"dm\">$$ \\dd w=A\\,\\ee^{-mv^2/2\\kB T}\\,\\dd^3v. $$</div>","<p><b>Normalise.</b> The integral is a product of three Gaussians, each $\\int\\ee^{-mv_x^2/2\\kB T}\\dd v_x=\\sqrt{2\\pi\\kB T/m}$. So</p><div class=\"dm\">$$ \\dd w=\\Bigl(\\frac{m}{2\\pi\\kB T}\\Bigr)^{3/2}\\ee^{-mv^2/2\\kB T}\\,\\dd^3v. $$</div>","<p><b>Distribution of the speed.</b> All directions are equivalent, so $\\dd^3v\\to4\\pi v^2\\dd v$:</p><div class=\"dm\">$$ f(v)=4\\pi\\Bigl(\\frac{m}{2\\pi\\kB T}\\Bigr)^{3/2}v^2\\,\\ee^{-mv^2/2\\kB T}. $$</div><p>It starts as $v^2$ (few states at small $v$), has a maximum at $v=\\sqrt{2\\kB T/m}$, and then falls exponentially.</p>","<p><b>Typical speed.</b> Each Gaussian gives $\\avg{v_x^2}=\\kB T/m$, so $\\frac12m\\avg{v^2}=\\frac32\\kB T$: equipartition. For N$_2$ at 300&thinsp;K, $\\sqrt{\\avg{v^2}}=\\sqrt{3\\kB T/m}\\approx520$&thinsp;m/s.</p>"]},"secs":["sec:boltzmann"],"secn":["5.10"],"figs":[]},
{
"id": "5.21",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:FDBE\">§5.11</a> Fermi–Dirac and Bose–Einstein",
"k": "D",
"s": true,
"q": "<p>Derive FD and BE. What is the trick, and where does $\\mu&lt;0$ for bosons come from?</p>",
"a": "<p><b>The trick.</b> Choose as “system” not a particle but <em>one single-particle level</em> $k$, of energy $\\varepsilon_k$. It contains $n_k$ particles, a number that can change, with total energy $n_k\\varepsilon_k$. The other levels act as the reservoir. Apply the grand canonical distribution with $N=n_k$ and $E=n_k\\varepsilon_k$: </p><div class=\"dm\">$$ \\Omega_k=-\\kB T\\ln\\sum_{n_k}\\ee^{(\\mu-\\varepsilon_k)n_k/\\kB T},\\qquad\\bar n_k=-\\frac{\\partial\\Omega_k}{\\partial\\mu}\\qquad(5.22). $$</div><p> This works because the levels of non-interacting particles are independent.</p><p><b>Fermions</b> (electrons, spin $\\frac12$). By the Pauli principle $n_k=0$ or $1$, so the sum has two terms. With $x=\\ee^{(\\mu-\\varepsilon_k)/\\kB T}$: </p><div class=\"dm\">$$ \\begin{gathered}\\Omega_k=-\\kB T\\ln(1+x),\\\\\\bar n_k=\\kB T\\frac{x/\\kB T}{1+x}=\\frac{x}{1+x}=\\frac{1}{\\ee^{(\\varepsilon_k-\\mu)/\\kB T}+1}\\qquad(5.23).\\end{gathered} $$</div><p> Here $\\partial x/\\partial\\mu=x/\\kB T$. Always $0\\le\\bar n_k\\le1$.</p><p><b>Bosons</b> (photons, phonons, $^4$He). Any $n_k=0,1,2,\\dots$ is allowed, so the sum is the geometric series </p><div class=\"dm\">$$ \\sum_nx^n=\\frac{1}{1-x}. $$</div><p> It converges only if $x&lt;1$ for <em>every</em> level, including the lowest $\\varepsilon=0$. Hence $\\ee^{\\mu/\\kB T}&lt;1$, which means $\\mu&lt;0$ (or $\\mu\\le0$). Then </p><div class=\"dm\">$$ \\Omega_k=+\\kB T\\ln(1-x),\\qquad\\bar n_k=\\frac{x}{1-x}=\\frac{1}{\\ee^{(\\varepsilon_k-\\mu)/\\kB T}-1}\\qquad(5.24). $$</div>",
"secs": [
"sec:FDBE"
],
"secn": [
"5.11"
],
"figs": [
"fig:distributions"
]
},
{
"id": "5.22",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:FDBE\">§5.11</a> Fermi–Dirac and Bose–Einstein",
"k": "C",
"s": false,
"q": "<p>When do both reduce to Boltzmann? Sketch the three curves and FD at several temperatures.</p>",
"a": "<p><b>Classical limit.</b> If $\\ee^{(\\varepsilon_k-\\mu)/\\kB T}\\gg1$, the $\\pm1$ is negligible and both give $\\ee^{(\\mu-\\varepsilon_k)/\\kB T}$. This is the same as $\\bar n_k\\ll1$, the dilute condition.</p><p><b>The three curves</b> against $x=(\\varepsilon-\\mu)/\\kB T$ (<a class=\"xr\" href=\"#b/fig:distributions\">Fig.&nbsp;5.3</a>, left):</p><ul><li>They coincide for $x\\gg1$. </li><li>BE is above Boltzmann and diverges as $\\varepsilon\\to\\mu$. </li><li>FD is below Boltzmann and saturates at 1 for $x\\to-\\infty$. </li></ul><p><b>FD versus $T$</b> (right panel). At $T=0$ it is a step: 1 below $\\EF$, 0 above. At $T&gt;0$ the step is smoothed over a few $\\kB T$ around $\\mu$, symmetrically ($\\bar n=\\frac12$ at $\\varepsilon=\\mu$).</p><p><b>Metals.</b> At room $T$, $\\kB T/\\EF\\approx0.005$, so the smoothing is a thin skin at the Fermi surface.</p>",
"secs": [
"sec:FDBE"
],
"secn": [
"5.11"
],
"figs": [
"fig:distributions"
]
},
{
"id": "5.23",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a> The perfect quantum gas",
"k": "D",
"s": true,
"q": "<p>Derive the first quantum correction to the equation of state. Give the meaning of its sign.</p>",
"a": "<p><b>(1) Sum over levels.</b> $\\Omega=\\sum_k\\Omega_k=\\mp\\kB T\\sum_k\\ln(1\\pm z\\ee^{-\\varepsilon_k/\\kB T})$, with upper signs for fermions, lower for bosons, and $z=\\ee^{\\mu/\\kB T}$.</p><p><b>(2) Nearly classical gas, $z\\ll1$.</b> Use $\\ln(1\\pm x)\\approx\\pm x-x^2/2$: </p><div class=\"dm\">$$ \\Omega\\approx-\\kB T\\sum_k\\Bigl[z\\ee^{-\\varepsilon_k/\\kB T}\\mp\\frac{z^2}{2}\\ee^{-2\\varepsilon_k/\\kB T}\\Bigr]. $$</div><p><b>(3) Gaussian sums.</b> The number of states in $\\dd^3x\\,\\dd^3p$ is $g\\,\\dd^3x\\,\\dd^3p/(2\\pi\\hbar)^3$, with $g$ spin states ($g=2$ for electrons). Define the thermal wavelength $\\Lambda=h/\\sqrt{2\\pi m\\kB T}$. Then </p><div class=\"dm\">$$ \\sum_k\\ee^{-\\varepsilon_k/\\kB T}=\\frac{gV}{\\Lambda^3},\\qquad\\sum_k\\ee^{-2\\varepsilon_k/\\kB T}=\\frac{gV}{2^{3/2}\\Lambda^3}. $$</div><p> Doubling the exponent is like doubling $1/T$, which divides the Gaussian integral by $2^{3/2}$.</p><p><b>(4) $\\Omega$ and $N$.</b> </p><div class=\"dm\">$$ \\Omega\\approx-\\kB T\\frac{gV}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{5/2}}\\Bigr],\\qquad N=-\\frac{\\partial\\Omega}{\\partial\\mu}=\\frac{gV}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{3/2}}\\Bigr]. $$</div><p> Here $\\partial z/\\partial\\mu=z/\\kB T$, and $\\partial z^2/\\partial\\mu=2z^2/\\kB T$.</p><p><b>(5) Eliminate $z$.</b></p><ul><li>To lowest order $z\\approx n\\Lambda^3/g$, with $n=N/V$; to next order $z\\approx\\frac{n\\Lambda^3}{g}\\bigl(1\\pm\\frac{z}{2^{3/2}}\\bigr)$. </li><li>Insert into $P=-\\Omega/V$: </p><div class=\"dm\">$$ P=\\kB T\\frac{g}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{5/2}}\\Bigr]=n\\kB T\\Bigl[1\\pm\\frac{z}{2^{3/2}}\\mp\\frac{z}{2^{5/2}}\\Bigr]. $$</div><p> </li><li>The two corrections combine as $\\frac{1}{2^{3/2}}-\\frac{1}{2^{5/2}}=\\frac{1}{2^{5/2}}$. </li></ul><div class=\"dm\">$$ P=n\\kB T\\Bigl[1\\pm\\frac{n\\Lambda^3}{2^{5/2}g}\\Bigr]\\qquad(5.25). $$</div><p><b>Meaning of the sign.</b></p><ul><li><b>Fermions: $+$.</b> The pressure is <em>higher</em> than classical, as if the particles repelled. This effective repulsion is the Pauli principle: two fermions cannot share a state. </li><li><b>Bosons: $-$.</b> The pressure is <em>lower</em>, an effective attraction. Bosons like to share states, and at low $T$ this leads to Bose–Einstein condensation, with a macroscopic number of particles in the lowest state. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>Sum over levels.</b> $\\Omega=\\sum_k\\Omega_k=\\mp\\kB T\\sum_k\\ln(1\\pm z\\ee^{-\\varepsilon_k/\\kB T})$, with upper signs for fermions, lower for bosons, and $z=\\ee^{\\mu/\\kB T}$.</p>",
"<p><b>Nearly classical gas, $z\\ll1$.</b> Use $\\ln(1\\pm x)\\approx\\pm x-x^2/2$: </p><div class=\"dm\">$$ \\Omega\\approx-\\kB T\\sum_k\\Bigl[z\\ee^{-\\varepsilon_k/\\kB T}\\mp\\frac{z^2}{2}\\ee^{-2\\varepsilon_k/\\kB T}\\Bigr]. $$</div>",
"<p><b>Gaussian sums.</b> The number of states in $\\dd^3x\\,\\dd^3p$ is $g\\,\\dd^3x\\,\\dd^3p/(2\\pi\\hbar)^3$, with $g$ spin states ($g=2$ for electrons). Define the thermal wavelength $\\Lambda=h/\\sqrt{2\\pi m\\kB T}$. Then </p><div class=\"dm\">$$ \\sum_k\\ee^{-\\varepsilon_k/\\kB T}=\\frac{gV}{\\Lambda^3},\\qquad\\sum_k\\ee^{-2\\varepsilon_k/\\kB T}=\\frac{gV}{2^{3/2}\\Lambda^3}. $$</div><p> Doubling the exponent is like doubling $1/T$, which divides the Gaussian integral by $2^{3/2}$.</p>",
"<p><b>$\\Omega$ and $N$.</b> </p><div class=\"dm\">$$ \\Omega\\approx-\\kB T\\frac{gV}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{5/2}}\\Bigr],\\qquad N=-\\frac{\\partial\\Omega}{\\partial\\mu}=\\frac{gV}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{3/2}}\\Bigr]. $$</div><p> Here $\\partial z/\\partial\\mu=z/\\kB T$, and $\\partial z^2/\\partial\\mu=2z^2/\\kB T$.</p>",
"<p><b>Eliminate $z$.</b></p><ul><li>To lowest order $z\\approx n\\Lambda^3/g$, with $n=N/V$; to next order $z\\approx\\frac{n\\Lambda^3}{g}\\bigl(1\\pm\\frac{z}{2^{3/2}}\\bigr)$. </li><li>Insert into $P=-\\Omega/V$: </p><div class=\"dm\">$$ P=\\kB T\\frac{g}{\\Lambda^3}\\Bigl[z\\mp\\frac{z^2}{2^{5/2}}\\Bigr]=n\\kB T\\Bigl[1\\pm\\frac{z}{2^{3/2}}\\mp\\frac{z}{2^{5/2}}\\Bigr]. $$</div><p> </li><li>The two corrections combine as $\\frac{1}{2^{3/2}}-\\frac{1}{2^{5/2}}=\\frac{1}{2^{5/2}}$. </li></ul><div class=\"dm\">$$ P=n\\kB T\\Bigl[1\\pm\\frac{n\\Lambda^3}{2^{5/2}g}\\Bigr]\\qquad(5.25). $$</div>"
]
},
"secs": [
"sec:quantumgas"
],
"secn": [
"5.12"
],
"figs": []
},
{"id":"5.23b","t":"stat","ch":"5","chap":"Statistical physics","sec":"<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a> $PV=\\frac23E$ and the pressure at $T=0$ [Q7]","k":"D","s":true,"q":"<p>Show that $PV=\\frac23E$ for every perfect gas of free particles, classical, Fermi or Bose. What is the pressure of a Fermi gas at $T=0$?</p>","a":"<p><b>(1) Start.</b> From the grand potential, with upper signs for fermions and lower for bosons, and $g(\\varepsilon)=A\\sqrt\\varepsilon$ the density of states of free particles in 3D:</p><div class=\"dm\">$$ -PV=\\Omega=\\mp\\kB T\\int_0^\\infty g(\\varepsilon)\\,\\ln\\bigl(1\\pm\\ee^{(\\mu-\\varepsilon)/\\kB T}\\bigr)\\dd\\varepsilon. $$</div><p><b>(2) Integrate by parts.</b> The primitive of $g$ is $G(\\varepsilon)=\\frac23A\\varepsilon^{3/2}=\\frac23\\varepsilon\\,g(\\varepsilon)$. The boundary terms vanish, at $0$ because $G=0$ and at $\\infty$ because the logarithm does. The derivative of the logarithm gives back the occupation:</p><div class=\"dm\">$$ \\frac{\\dd}{\\dd\\varepsilon}\\ln\\bigl(1\\pm\\ee^{(\\mu-\\varepsilon)/\\kB T}\\bigr)=\\mp\\frac{\\bar n(\\varepsilon)}{\\kB T}. $$</div><p><b>(3) Result.</b> All the signs cancel, and the same formula holds for both statistics:</p><div class=\"dm\">$$ \\Omega=-\\int_0^\\infty G\\,\\bar n\\,\\dd\\varepsilon=-\\frac23\\int_0^\\infty\\varepsilon\\,g(\\varepsilon)\\,\\bar n(\\varepsilon)\\,\\dd\\varepsilon=-\\frac23E\\quad\\Longrightarrow\\quad PV=\\frac23E. $$</div><p><b>(4) Check: classical gas.</b> $E=\\frac32N\\kB T$ gives $PV=N\\kB T$.</p><p><b>(5) Fermi gas at $T=0$.</b> All levels up to $\\EF$ are full, so the mean energy is</p><div class=\"dm\">$$ \\frac EN=\\frac{\\int_0^{\\EF}\\varepsilon^{3/2}\\dd\\varepsilon}{\\int_0^{\\EF}\\varepsilon^{1/2}\\dd\\varepsilon}=\\frac35\\EF\\quad\\Longrightarrow\\quad P=\\frac25\\,n\\,\\EF. $$</div><p>The pressure is not zero even at $T=0$: the <em>degeneracy pressure</em>. For sodium ($n=2.65\\cdot10^{28}$&thinsp;m$^{-3}$, $\\EF=3.2$&thinsp;eV) it is about $5\\cdot10^9$&thinsp;Pa, tens of thousands of atmospheres.</p><p><b>Meaning.</b> Pauli forces most electrons into states of high momentum, and momentum means pressure. In a metal $T_F\\sim5\\cdot10^4$&thinsp;K, so the electron gas is always in this regime. A Bose gas at $T=0$ is the opposite: all particles are at $\\varepsilon=0$, so $E=0$ and $P=0$.</p><p><b>Where the $\\frac23$ comes from.</b> Only from $\\varepsilon\\propto p^2$ in 3D. For photons, $\\varepsilon=pc$ gives $PV=\\frac13E$.</p>","o":{"intro":"","steps":["<p><b>Start.</b> From the grand potential, with upper signs for fermions and lower for bosons, and $g(\\varepsilon)=A\\sqrt\\varepsilon$ the density of states of free particles in 3D:</p><div class=\"dm\">$$ -PV=\\Omega=\\mp\\kB T\\int_0^\\infty g(\\varepsilon)\\,\\ln\\bigl(1\\pm\\ee^{(\\mu-\\varepsilon)/\\kB T}\\bigr)\\dd\\varepsilon. $$</div>","<p><b>Integrate by parts.</b> The primitive of $g$ is $G(\\varepsilon)=\\frac23A\\varepsilon^{3/2}=\\frac23\\varepsilon\\,g(\\varepsilon)$. The boundary terms vanish, at $0$ because $G=0$ and at $\\infty$ because the logarithm does. The derivative of the logarithm gives back the occupation:</p><div class=\"dm\">$$ \\frac{\\dd}{\\dd\\varepsilon}\\ln\\bigl(1\\pm\\ee^{(\\mu-\\varepsilon)/\\kB T}\\bigr)=\\mp\\frac{\\bar n(\\varepsilon)}{\\kB T}. $$</div>","<p><b>Result.</b> All the signs cancel, and the same formula holds for both statistics:</p><div class=\"dm\">$$ \\Omega=-\\int_0^\\infty G\\,\\bar n\\,\\dd\\varepsilon=-\\frac23\\int_0^\\infty\\varepsilon\\,g(\\varepsilon)\\,\\bar n(\\varepsilon)\\,\\dd\\varepsilon=-\\frac23E\\quad\\Longrightarrow\\quad PV=\\frac23E. $$</div>","<p><b>Check: classical gas.</b> $E=\\frac32N\\kB T$ gives $PV=N\\kB T$.</p>","<p><b>Fermi gas at $T=0$.</b> All levels up to $\\EF$ are full, so the mean energy is</p><div class=\"dm\">$$ \\frac EN=\\frac{\\int_0^{\\EF}\\varepsilon^{3/2}\\dd\\varepsilon}{\\int_0^{\\EF}\\varepsilon^{1/2}\\dd\\varepsilon}=\\frac35\\EF\\quad\\Longrightarrow\\quad P=\\frac25\\,n\\,\\EF. $$</div><p>The pressure is not zero even at $T=0$: the <em>degeneracy pressure</em>. For sodium ($n=2.65\\cdot10^{28}$&thinsp;m$^{-3}$, $\\EF=3.2$&thinsp;eV) it is about $5\\cdot10^9$&thinsp;Pa, tens of thousands of atmospheres.</p>"]},"secs":["sec:quantumgas"],"secn":["5.12"],"figs":[]},
{
"id": "5.24",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a> The perfect quantum gas",
"k": "C",
"s": true,
"q": "<p>What is $n\\Lambda^3$ physically, and how does it connect to Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:intro\">1</a>?</p>",
"a": "<p><b>Meaning.</b> $n\\Lambda^3$ is the number of particles in a cube whose side is the thermal wavelength. It measures how much the wave packets of neighbouring particles overlap.</p><ul><li>$n\\Lambda^3\\ll1$: the packets are separate, the gas is classical, and the correction is tiny. </li><li>$n\\Lambda^3\\gtrsim1$: the gas is quantum (“degenerate”). </li></ul><p>This happens at low $T$, where $\\Lambda\\propto T^{-1/2}$ grows, and at high density.</p><p><b>Link to Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:intro\">1</a>.</b> It is the same criterion as $\\lambda_{\\mathrm{th}}$ against the interparticle distance in <a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a>. For ions $\\lambda_{\\mathrm{th}}\\ll a$: classical. For electrons in a metal $n\\Lambda^3\\gg1$: a strongly degenerate Fermi gas.</p>",
"secs": [
"sec:quantumgas"
],
"secn": [
"5.12"
],
"figs": []
},
{
"id": "5.25",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a> The perfect quantum gas",
"k": "S",
"s": true,
"q": "<p>Give $\\mu$ for: a classical gas; a Fermi gas at $T=0$; a Bose gas at $T=0$; photons and phonons. Justify each.</p>",
"a": "<p><b>Classical gas.</b> From $N\\approx gVz/\\Lambda^3$: $\\mu=\\kB T\\ln(n\\Lambda^3/g)$. Since $n\\Lambda^3/g\\ll1$, the logarithm is negative and $\\mu&lt;0$.</p><p><b>Fermi gas at $T=0$.</b> The FD distribution is a step and all levels up to the <b>Fermi energy</b> $\\EF$ are full. An added particle must go into the first empty level, at $\\EF$. This does not change $S$, which stays 0 since the ground state is unique. So $\\mu(T=0)=\\EF$. As $T$ grows the gas becomes classical and $\\mu$ becomes negative, crossing zero around the Fermi temperature $T_F=\\EF/\\kB$.</p><p><b>Bose gas at $T=0$.</b> All particles are in the ground state $\\varepsilon=0$. An added particle goes there too, costing zero energy, so $\\mu=0$. On heating, $\\mu$ stays practically at $0$ as long as part of the gas is condensed in the ground state (Bose–Einstein condensation); above that temperature $\\mu&lt;0$, as required by the convergence of the geometric series.</p><p><b>Photons and phonons.</b> Their number is not conserved: they are created and absorbed freely. At equilibrium $F$ is minimum with respect to $N$, so $\\partial F/\\partial N=\\mu=0$. Their occupation is the <b>Planck</b> distribution: </p><div class=\"dm\">$$ \\bar n=\\frac{1}{\\ee^{\\hbar\\omega/\\kB T}-1}. $$</div>",
"secs": [
"sec:quantumgas"
],
"secn": [
"5.12"
],
"figs": []
},
{
"id": "5.26",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Where does each result of this chapter come back in the book?</p>",
"a": "<ul><li><b>Planck with $\\mu=0$:</b> the phonon specific heat (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>), Einstein and Debye. </li><li><b>Fermi–Dirac with $T\\ll T_F\\approx5\\cdot10^4$&thinsp;K:</b> only electrons within $\\sim\\kB T$ of $\\EF$ can be excited. This gives the tiny electronic specific heat $C\\propto T/T_F$ (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>), and only Fermi-surface electrons carry current (<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a>). </li><li><b>Liouville-like constancy of $f$</b> along trajectories: the starting point of the Boltzmann transport equation (<a class=\"xr\" href=\"#b/sec:boltzmanneq\">§9.9</a>). </li><li><b>Nernst:</b> $C\\to0$, which explains why Dulong–Petit must fail at low $T$ (<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a>). </li><li><b>Gibbs weights on the oscillator levels $n\\hbar\\omega$:</b> the mean energy of a mode (<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a>). </li><li><b>Free energy and its minimisation:</b> the Landau theory of the order parameter in superconductivity (<a class=\"xr\" href=\"#b/sec:landau\">§12.8</a>). </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "5.27",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Liouville for the Gibbs ensemble and the Boltzmann equation for electrons: what is the same and what is new?</p>",
"a": "<p><b>Same.</b> Both describe a distribution in phase space that is carried along the trajectories:</p><ul><li>Liouville: $\\dd\\rho/\\dd t=0$, with Hamilton's equations for $(\\dot q,\\dot p)$. </li><li>Transport: without collisions $f(\\vr,\\vk,t)$ is constant along the semiclassical trajectories, $\\dot\\vr=\\vv(\\vk)$ and $\\hbar\\dot\\vk=\\mathbf F$ <a class=\"xr\" href=\"#b/eq:fconst\">(9.11)</a>. </li></ul><p>Both are continuity equations in phase space.</p><p><b>New in transport.</b></p><ul><li>$f$ is a <em>one-particle</em> distribution in a 6-dimensional space, not the $6N$-dimensional $\\rho$. </li><li>Collisions with impurities and phonons change $f$ abruptly, so a collision term appears on the right <a class=\"xr\" href=\"#b/eq:boltzmanneq\">(9.12)</a>. </li><li>The collision term is approximated by $-(f-f_0)/\\tau$ (the relaxation-time approximation). This is what makes the conductivity finite. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "5.28",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>July 2024: “The Gibbs distribution”. Say the plan in five points.</p>",
"a": "<ol><li><b>Setting.</b> A big isolated system (microcanonical: all states equally probable, from Liouville and $\\rho(E)$) plus a small system in thermal contact. We want $w_n$. </li><li><b>Derivation.</b> $w_n\\propto\\Delta\\Gamma'(E_0-E_n)=\\ee^{S'/\\kB}$; expand $S'$ to first order; use $\\dd S'/\\dd E'=1/T$. Result $\\ee^{-E_n/\\kB T}/Z$. </li><li><b>Comments.</b> $E_n$ is the energy of the whole system, interactions included. Valid quantum and classical. Boltzmann is the special case of one particle in a dilute gas. </li><li><b>$Z$ and thermodynamics.</b> Averages, $\\bar E=-\\partial\\ln Z/\\partial\\beta$, the Gibbs entropy, $F=-\\kB T\\ln Z$ (derive it). The energy distribution is sharply peaked, so canonical $=$ microcanonical. </li><li><b>Extensions.</b> Grand canonical $\\ee^{(\\mu N-E)/\\kB T}$, then FD and BE from one level. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Setting.</b> A big isolated system (microcanonical: all states equally probable, from Liouville and $\\rho(E)$) plus a small system in thermal contact. We want $w_n$.</p>",
"<p><b>Derivation.</b> $w_n\\propto\\Delta\\Gamma'(E_0-E_n)=\\ee^{S'/\\kB}$; expand $S'$ to first order; use $\\dd S'/\\dd E'=1/T$. Result $\\ee^{-E_n/\\kB T}/Z$.</p>",
"<p><b>Comments.</b> $E_n$ is the energy of the whole system, interactions included. Valid quantum and classical. Boltzmann is the special case of one particle in a dilute gas.</p>",
"<p><b>$Z$ and thermodynamics.</b> Averages, $\\bar E=-\\partial\\ln Z/\\partial\\beta$, the Gibbs entropy, $F=-\\kB T\\ln Z$ (derive it). The energy distribution is sharply peaked, so canonical $=$ microcanonical.</p>",
"<p><b>Extensions.</b> Grand canonical $\\ee^{(\\mu N-E)/\\kB T}$, then FD and BE from one level.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "5.29",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “Liouville theorem”. Say the plan.</p>",
"a": "<ol><li>Phase space, microstate, distribution function $\\rho$. Time vs ensemble average. </li><li>Gibbs ensemble as a fluid of non-interacting points, neither created nor destroyed. </li><li>Continuity equation in phase space; expand the products. </li><li>Hamilton's equations kill the divergence term (mixed derivatives), so $\\dd\\rho/\\dd t=0$. Explain $\\partial_t$ vs $\\dd/\\dd t$. </li><li>Consequences: no crossing, no attractors, volume conserved (sketch the pendulum cloud), stretching and folding, quantum version. </li><li>$\\rho$ is a constant of motion, and $\\ln\\rho$ is additive, so it depends only on $E$: $\\ln\\rho=\\alpha+\\beta'E$. </li><li>Applications: the microcanonical ensemble ($S=\\kB\\ln\\Delta\\Gamma$), then the canonical one with $\\beta'=-1/\\kB T$. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p>Phase space, microstate, distribution function $\\rho$. Time vs ensemble average.</p>",
"<p>Gibbs ensemble as a fluid of non-interacting points, neither created nor destroyed.</p>",
"<p>Continuity equation in phase space; expand the products.</p>",
"<p>Hamilton's equations kill the divergence term (mixed derivatives), so $\\dd\\rho/\\dd t=0$. Explain $\\partial_t$ vs $\\dd/\\dd t$.</p>",
"<p>Consequences: no crossing, no attractors, volume conserved (sketch the pendulum cloud), stretching and folding, quantum version.</p>",
"<p>$\\rho$ is a constant of motion, and $\\ln\\rho$ is additive, so it depends only on $E$: $\\ln\\rho=\\alpha+\\beta'E$.</p>",
"<p>Applications: the microcanonical ensemble ($S=\\kB\\ln\\Delta\\Gamma$), then the canonical one with $\\beta'=-1/\\kB T$.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "5.30",
"t": "stat",
"ch": "5",
"chap": "Statistical physics",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q2, Q4, Q5, Q6, Q7: the core of each.</p>",
"a": "<p><b>Q2.</b> Microcanonical; $S=\\kB\\ln\\Delta\\Gamma$, additive and maximum at equilibrium (the $\\pm1$ example); the Gibbs formula $-\\kB\\sum w\\ln w$; $1/T=\\dd S/\\dd E$ from maximising over the energy split; Nernst.</p><p><b>Q4.</b> $Z=\\sum\\ee^{-\\beta E_n}$; $\\bar E=-\\partial_\\beta\\ln Z$; derive $F=-\\kB T\\ln Z$; $S$, $P$ as derivatives of $F$; grand canonical $\\mathcal Z$ and $\\Omega=-PV$.</p><p><b>Q5.</b> The condition $\\bar n_k\\ll1$; each particle is a subsystem; $\\ee^{(\\mu-\\varepsilon)/\\kB T}$; it differs from Gibbs ($\\varepsilon$ of one particle vs $E_n$ of the whole); $\\mu&lt;0$; the $PV=N\\kB T$ derivation.</p><p><b>Q6.</b> One level as the system in the grand canonical ensemble; $n=0,1$ gives FD; the geometric series gives BE with $\\mu\\le0$; the classical limit; sketch.</p><p><b>Q7.</b> $z\\ll1$ expansion and <a class=\"xr\" href=\"#b/eq:quantumgas\">(5.25)</a>; sign: Pauli repulsion vs boson attraction; $n\\Lambda^3$ meaning; $\\mu$ in the four cases.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "6.1",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:manybody\">§6.1</a>–<a class=\"xr\" href=\"#b/sec:goal\">§6.3</a> The many-body problem, Born–Oppenheimer, the goal",
"k": "S",
"s": true,
"q": "<p>Write the full Hamiltonian from memory and name the five terms. Which one makes it unsolvable? Why the factors $\\frac12$?</p>",
"a": "<p><b>The wave function.</b> One function $\\Psi(\\vr_1,\\vr_2,\\dots;\\vR_1,\\vR_2,\\dots)$ describes all electrons (positions $\\vr_i$) and all ions (positions $\\vR_I$, charges $Z_Ie$, masses $M_I$). It satisfies $\\Ham\\Psi=E\\Psi$ with </p><div class=\"dm\">$$ \\begin{gathered}\\Ham=-\\sum_i\\frac{\\hbar^2\\nabla_i^2}{2m}-\\sum_{i,I}\\frac{Z_Ie^2}{4\\pi\\varepsilon_0|\\vr_i-\\vR_I|}+\\frac12\\sum_{i\\ne j}\\frac{e^2}{4\\pi\\varepsilon_0|\\vr_i-\\vr_j|}\\\\-\\sum_I\\frac{\\hbar^2\\nabla_I^2}{2M_I}+\\frac12\\sum_{I\\ne J}\\frac{Z_IZ_Je^2}{4\\pi\\varepsilon_0|\\vR_I-\\vR_J|}\\qquad(6.1).\\end{gathered} $$</div><p><b>The five terms, in order.</b></p><ol><li>electron kinetic energy; </li><li>electron–ion attraction; </li><li>electron–electron repulsion; </li><li>ion kinetic energy; </li><li>ion–ion repulsion. </li></ol><p><b>Remarks.</b></p><ul><li>The factors $\\frac12$ avoid counting each pair twice, since $i\\ne j$ and $j\\ne i$ are the same pair. </li><li>If only valence electrons are treated, $Z_I$ is the charge of the <em>ion</em> (the nucleus screened by the core), not the atomic number. </li><li>The equation contains everything, from the hydrogen atom to a crystal. </li></ul><p><b>What makes it unsolvable.</b> The electron–electron repulsion. It couples the motion of every electron to every other, so the equation does not separate into one-particle equations.</p>",
"secs": [
"sec:manybody",
"sec:goal"
],
"secn": [
"6.1",
"6.2",
"6.3"
],
"figs": []
},
{
"id": "6.2",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:manybody\">§6.1</a>–<a class=\"xr\" href=\"#b/sec:goal\">§6.3</a> The many-body problem, Born–Oppenheimer, the goal",
"k": "S",
"s": true,
"q": "<p>State the Born–Oppenheimer approximation, the theorem that justifies it, and what it leaves out.</p>",
"a": "<p><b>Physical idea.</b> Ions are $10^4$–$10^5$ times heavier than electrons. With comparable forces they move much more slowly, so the electrons see them practically at rest and adapt instantly to every new ionic position.</p><p><b>The adiabatic theorem.</b> If a quantum system is in a discrete level separated from the others, and a parameter of its Hamiltonian changes slowly, the system does not jump to other levels. It stays in “the same” level, which deforms continuously. Here the slow parameters are the ion positions.</p><p><b>Factorisation.</b> </p><div class=\"dm\">$$ \\Psi(\\vr,\\vR)\\approx\\chi(\\vR)\\,\\psi_{\\vR}(\\vr)\\qquad(6.2). $$</div><p> $\\psi_{\\vR}(\\vr)$ is the electronic wave function computed for ions frozen at $\\vR$, so $\\vR$ enters only as a parameter. $\\chi(\\vR)$ describes the motion of the ions.</p><p><b>Simplest version.</b> Fix the ions at their equilibrium positions. The ion kinetic energy is dropped, and the ion–ion repulsion is a constant that shifts all energies. What remains is electrons in the potential of fixed ions. The ionic motion (vibrations) is treated separately in Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>.</p><p><b>What it leaves out.</b> The factorisation is not exact: moving ions can cause transitions between electronic states. This <b>electron–phonon interaction</b> is small but important. It gives most of the resistance of metals (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>) and conventional superconductivity (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>).</p>",
"secs": [
"sec:manybody",
"sec:goal"
],
"secn": [
"6.1",
"6.2",
"6.3"
],
"figs": []
},
{
"id": "6.3",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:manybody\">§6.1</a>–<a class=\"xr\" href=\"#b/sec:goal\">§6.3</a> The many-body problem, Born–Oppenheimer, the goal",
"k": "S",
"s": true,
"q": "<p>What is the goal equation of the chapter, and what exactly is neglected to reach it?</p>",
"a": "<p><b>The goal.</b> Replace the interacting electrons by independent ones, each moving in an effective potential $V(\\vr)$ that contains the ions <em>and</em> the average effect of all the other electrons: </p><div class=\"dm\">$$ \\Bigl[-\\frac{\\hbar^2}{2m}\\nabla^2+V(\\vr)\\Bigr]\\psi=E\\psi,\\qquad V(\\vr+\\vR)=V(\\vr)\\qquad(6.3). $$</div><p> $V$ is periodic because the ions sit on a lattice and every cell is equivalent.</p><p><b>What is not dropped.</b> The electron–electron repulsion itself is never simply dropped: in a metal it is as large as the kinetic energy.</p><p><b>What is neglected.</b> Only the part of the repulsion that cannot be described by an average potential: the way each electron's motion depends on where the others are at that instant. This part is called <b>correlation</b>.</p><p><b>When it works.</b> The mean-field picture works very well in simple metals and semiconductors. It fails in “strongly correlated” materials such as Mott insulators and high-temperature superconductors.</p>",
"secs": [
"sec:manybody",
"sec:goal"
],
"secn": [
"6.1",
"6.2",
"6.3"
],
"figs": []
},
{
"id": "6.4",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hartree\">§6.4</a> The Hartree approximation",
"k": "D",
"s": true,
"q": "<p>Write the Hartree trial function and build the Hartree potential from the charge cloud of the other electrons. Write the Hartree equation.</p>",
"a": "<p><b>(1) Split the Hamiltonian</b> (ions frozen): </p><div class=\"dm\">$$ \\begin{gathered}\\Ham=\\sum_i\\hat h(i)+\\frac12\\sum_{i\\ne j}v(i,j),\\\\\\hat h=-\\frac{\\hbar^2\\nabla^2}{2m}+U_{\\mathrm{ion}}(\\vr),\\qquad v=\\frac{e^2}{4\\pi\\varepsilon_0|\\vr_i-\\vr_j|}\\qquad(6.4).\\end{gathered} $$</div><p> Here $U_{\\mathrm{ion}}=-\\sum_{\\vR}Ze^2/(4\\pi\\varepsilon_0|\\vr-\\vR|)$. $\\hat h$ is a one-body operator and $v$ a two-body operator.</p><p><b>(2) Hartree's guess (1928).</b> Each electron occupies its own orbital, independently of the others: </p><div class=\"dm\">$$ \\Psi_H=\\varphi_1(\\vr_1)\\varphi_2(\\vr_2)\\cdots\\varphi_N(\\vr_N)\\qquad(6.5). $$</div><p><b>(3) The potential of the others.</b></p><ul><li>Electron $j$ in orbital $\\varphi_j$ is a charge cloud of density $-e|\\varphi_j(\\vr')|^2$. </li><li>The total electron density is $\\rho(\\vr')=-e\\sum_j|\\varphi_j(\\vr')|^2$. </li><li>Each piece $\\rho\\,\\dd^3r'$ creates at $\\vr$ the electrostatic potential $\\rho\\,\\dd^3r'/(4\\pi\\varepsilon_0|\\vr-\\vr'|)$. </li><li>An electron of charge $-e$ at $\\vr$ therefore has potential energy </li></ul><div class=\"dm\">$$ U_H(\\vr)=-e\\int\\frac{\\rho(\\vr')\\dd^3r'}{4\\pi\\varepsilon_0|\\vr-\\vr'|}=\\frac{e^2}{4\\pi\\varepsilon_0}\\sum_j\\int\\frac{|\\varphi_j(\\vr')|^2}{|\\vr-\\vr'|}\\dd^3r'\\qquad(6.6). $$</div><p> This is the classical electrostatic energy of an electron in the cloud of all the others.</p><p><b>(4) The Hartree equation.</b> Each electron obeys its own Schrödinger equation: </p><div class=\"dm\">$$ \\Bigl[-\\frac{\\hbar^2\\nabla^2}{2m}+U_{\\mathrm{ion}}(\\vr)+U_H(\\vr)\\Bigr]\\varphi_i=\\varepsilon_i\\varphi_i\\qquad(6.7). $$</div><p><b>(5) Fine print.</b> Strictly the sum in $U_H$ should exclude $j=i$, because an electron does not repel itself. For many electrons the error is negligible, and including it makes the potential the same for all electrons.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Split the Hamiltonian</b> (ions frozen): </p><div class=\"dm\">$$ \\begin{gathered}\\Ham=\\sum_i\\hat h(i)+\\frac12\\sum_{i\\ne j}v(i,j),\\\\\\hat h=-\\frac{\\hbar^2\\nabla^2}{2m}+U_{\\mathrm{ion}}(\\vr),\\qquad v=\\frac{e^2}{4\\pi\\varepsilon_0|\\vr_i-\\vr_j|}\\qquad(6.4).\\end{gathered} $$</div><p> Here $U_{\\mathrm{ion}}=-\\sum_{\\vR}Ze^2/(4\\pi\\varepsilon_0|\\vr-\\vR|)$. $\\hat h$ is a one-body operator and $v$ a two-body operator.</p>",
"<p><b>Hartree's guess (1928).</b> Each electron occupies its own orbital, independently of the others: </p><div class=\"dm\">$$ \\Psi_H=\\varphi_1(\\vr_1)\\varphi_2(\\vr_2)\\cdots\\varphi_N(\\vr_N)\\qquad(6.5). $$</div>",
"<p><b>The potential of the others.</b></p><ul><li>Electron $j$ in orbital $\\varphi_j$ is a charge cloud of density $-e|\\varphi_j(\\vr')|^2$. </li><li>The total electron density is $\\rho(\\vr')=-e\\sum_j|\\varphi_j(\\vr')|^2$. </li><li>Each piece $\\rho\\,\\dd^3r'$ creates at $\\vr$ the electrostatic potential $\\rho\\,\\dd^3r'/(4\\pi\\varepsilon_0|\\vr-\\vr'|)$. </li><li>An electron of charge $-e$ at $\\vr$ therefore has potential energy </li></ul><div class=\"dm\">$$ U_H(\\vr)=-e\\int\\frac{\\rho(\\vr')\\dd^3r'}{4\\pi\\varepsilon_0|\\vr-\\vr'|}=\\frac{e^2}{4\\pi\\varepsilon_0}\\sum_j\\int\\frac{|\\varphi_j(\\vr')|^2}{|\\vr-\\vr'|}\\dd^3r'\\qquad(6.6). $$</div><p> This is the classical electrostatic energy of an electron in the cloud of all the others.</p>",
"<p><b>The Hartree equation.</b> Each electron obeys its own Schrödinger equation: </p><div class=\"dm\">$$ \\Bigl[-\\frac{\\hbar^2\\nabla^2}{2m}+U_{\\mathrm{ion}}(\\vr)+U_H(\\vr)\\Bigr]\\varphi_i=\\varepsilon_i\\varphi_i\\qquad(6.7). $$</div>",
"<p><b>Fine print.</b> Strictly the sum in $U_H$ should exclude $j=i$, because an electron does not repel itself. For many electrons the error is negligible, and including it makes the potential the same for all electrons.</p>"
]
},
"secs": [
"sec:hartree"
],
"secn": [
"6.4"
],
"figs": []
},
{
"id": "6.5",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hartree\">§6.4</a> The Hartree approximation",
"k": "S",
"s": false,
"q": "<p>Describe the self-consistent field loop. Why is it needed?</p>",
"a": "<p><b>Why.</b> $U_H$ depends on the orbitals, which are the unknowns. The equation is non-linear: the potential depends on the solutions.</p><p><b>The loop.</b></p><ol><li>Guess the charge density, for example uniform, and compute $U_H$. </li><li>Solve <a class=\"xr\" href=\"#b/eq:hartree\">(6.7)</a> for all the orbitals in that fixed potential. </li><li>Recompute $\\rho$ and $U_H$ from the new orbitals, filling the lowest ones. </li><li>Repeat steps 2–3 until the input and output potentials agree. </li></ol><p>The converged potential is “self-consistent”: it is produced by the very orbitals it determines.</p><p><b>Scope.</b> This <em>self-consistent field</em> method is used by Hartree, Hartree–Fock and Kohn–Sham DFT alike.</p>",
"secs": [
"sec:hartree"
],
"secn": [
"6.4"
],
"figs": []
},
{
"id": "6.6",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:variational\">§6.5</a>–<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a> The variational principle and the derivation of Hartree",
"k": "D",
"s": true,
"q": "<p>State and prove the variational principle. Why is a first-order error in $\\Psi$ only a second-order error in $E$?</p>",
"a": "<p><b>Statement.</b> If $E_0$ is the exact ground-state energy of $\\Ham$, then for <em>any</em> normalised trial function </p><div class=\"dm\">$$ E[\\Psi]=\\bra\\Psi\\Ham\\ket\\Psi\\ge E_0\\qquad(6.8). $$</div><p><b>Proof.</b> The eigenstates $\\Psi_n$ of $\\Ham$, with $E_0\\le E_1\\le\\dots$, form a complete orthonormal basis. Expand $\\Psi=\\sum_nc_n\\Psi_n$ with $\\sum|c_n|^2=1$. Then </p><div class=\"dm\">$$ E[\\Psi]=\\sum_n|c_n|^2E_n\\ge\\sum_n|c_n|^2E_0=E_0.\\qquad\\blacksquare $$</div><p><b>Second-order error.</b> Write $\\Psi=\\Psi_0+\\epsilon\\Psi'$. The coefficients $c_{n\\ge1}$ are $O(\\epsilon)$, and normalisation gives $|c_0|^2=1-\\sum_{n\\ge1}|c_n|^2$. Then </p><div class=\"dm\">$$ E-E_0=\\sum_{n\\ge1}|c_n|^2(E_n-E_0)=O(\\epsilon^2). $$</div><p> A rough wave function gives a good energy.</p><p><b>The method.</b> Choose a family of trial functions, compute $E$ for each and take the lowest. Every value lies above $E_0$, so the lowest is the best estimate within the family. Hartree's product is such a family.</p>",
"secs": [
"sec:variational",
"sec:hartreederivation"
],
"secn": [
"6.5",
"6.6"
],
"figs": []
},
{
"id": "6.7",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:variational\">§6.5</a>–<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a> The variational principle and the derivation of Hartree",
"k": "D",
"s": true,
"q": "<p>Two electrons: compute $E_H$ for the product state, then derive the Hartree equations with Lagrange multipliers.</p>",
"a": "<p><b>(1) Energy of the product $\\varphi_1(\\vr_1)\\varphi_2(\\vr_2)$</b>, with normalised orbitals.</p><ul><li>$\\hat h(1)$ acts only on electron 1, and the integral over electron 2 gives $\\int|\\varphi_2|^2=1$. So $\\avg{\\hat h(1)}=\\int\\varphi_1^*\\hat h\\varphi_1\\equiv h_{11}$. </li><li>$v(1,2)$ acts on both: </p><div class=\"dm\">$$ \\avg{v(1,2)}=\\frac{e^2}{4\\pi\\varepsilon_0}\\iint\\frac{|\\varphi_1(\\vr_1)|^2|\\varphi_2(\\vr_2)|^2}{|\\vr_1-\\vr_2|}\\equiv J_{12}, $$</div><p> the classical electrostatic energy between the two clouds. </li></ul><p>So $E_H=h_{11}+h_{22}+J_{12}$, and in general $E_H=\\sum_ih_{ii}+\\frac12\\sum_{i\\ne j}J_{ij}$ <a class=\"xr\" href=\"#b/eq:EH\">(6.9)</a>.</p><p><b>(2) Constrained minimum.</b> We want the orbitals that minimise $E_H$ while staying normalised. Use one Lagrange multiplier per constraint: </p><div class=\"dm\">$$ L=E_H-\\sum_i\\varepsilon_i\\Bigl(\\int|\\varphi_i|^2-1\\Bigr)\\qquad(6.10). $$</div><p><b>(3) Vary $\\varphi_1^*\\to\\varphi_1^*+\\delta\\varphi_1^*$</b>, to first order:</p><ul><li>$\\delta h_{11}=\\int\\delta\\varphi_1^*\\,\\hat h\\varphi_1$, and $\\delta h_{22}=0$. </li><li>$\\delta J_{12}=\\int\\delta\\varphi_1^*(\\vr)U_2(\\vr)\\varphi_1(\\vr)$, where $U_2(\\vr)=\\frac{e^2}{4\\pi\\varepsilon_0}\\int\\frac{|\\varphi_2(\\vr')|^2}{|\\vr-\\vr'|}\\dd^3r'$ is the potential of cloud 2. </li><li>The constraint term changes by $-\\varepsilon_1\\int\\delta\\varphi_1^*\\varphi_1$. </li></ul><p>So </p><div class=\"dm\">$$ \\delta L=\\int\\delta\\varphi_1^*\\bigl[\\hat h\\varphi_1+U_2\\varphi_1-\\varepsilon_1\\varphi_1\\bigr]\\dd^3r. $$</div><p><b>(4) Set $\\delta L=0$ for every $\\delta\\varphi_1^*$.</b> The bracket must vanish: </p><div class=\"dm\">$$ [\\hat h+U_2]\\varphi_1=\\varepsilon_1\\varphi_1,\\qquad[\\hat h+U_1]\\varphi_2=\\varepsilon_2\\varphi_2\\qquad(6.11). $$</div><p><b>(5) Meaning.</b> These are the Hartree equations, now <em>derived</em> as the best possible equations for a product function. The Lagrange multipliers have become the orbital energies. Without the constraint we would have found $[\\hat h+U_2]\\varphi_1=0$, with no energy at all.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Energy of the product $\\varphi_1(\\vr_1)\\varphi_2(\\vr_2)$</b>, with normalised orbitals.</p><ul><li>$\\hat h(1)$ acts only on electron 1, and the integral over electron 2 gives $\\int|\\varphi_2|^2=1$. So $\\avg{\\hat h(1)}=\\int\\varphi_1^*\\hat h\\varphi_1\\equiv h_{11}$. </li><li>$v(1,2)$ acts on both: </p><div class=\"dm\">$$ \\avg{v(1,2)}=\\frac{e^2}{4\\pi\\varepsilon_0}\\iint\\frac{|\\varphi_1(\\vr_1)|^2|\\varphi_2(\\vr_2)|^2}{|\\vr_1-\\vr_2|}\\equiv J_{12}, $$</div><p> the classical electrostatic energy between the two clouds. </li></ul><p>So $E_H=h_{11}+h_{22}+J_{12}$, and in general $E_H=\\sum_ih_{ii}+\\frac12\\sum_{i\\ne j}J_{ij}$ <a class=\"xr\" href=\"#b/eq:EH\">(6.9)</a>.</p>",
"<p><b>Constrained minimum.</b> We want the orbitals that minimise $E_H$ while staying normalised. Use one Lagrange multiplier per constraint: </p><div class=\"dm\">$$ L=E_H-\\sum_i\\varepsilon_i\\Bigl(\\int|\\varphi_i|^2-1\\Bigr)\\qquad(6.10). $$</div>",
"<p><b>Vary $\\varphi_1^*\\to\\varphi_1^*+\\delta\\varphi_1^*$</b>, to first order:</p><ul><li>$\\delta h_{11}=\\int\\delta\\varphi_1^*\\,\\hat h\\varphi_1$, and $\\delta h_{22}=0$. </li><li>$\\delta J_{12}=\\int\\delta\\varphi_1^*(\\vr)U_2(\\vr)\\varphi_1(\\vr)$, where $U_2(\\vr)=\\frac{e^2}{4\\pi\\varepsilon_0}\\int\\frac{|\\varphi_2(\\vr')|^2}{|\\vr-\\vr'|}\\dd^3r'$ is the potential of cloud 2. </li><li>The constraint term changes by $-\\varepsilon_1\\int\\delta\\varphi_1^*\\varphi_1$. </li></ul><p>So </p><div class=\"dm\">$$ \\delta L=\\int\\delta\\varphi_1^*\\bigl[\\hat h\\varphi_1+U_2\\varphi_1-\\varepsilon_1\\varphi_1\\bigr]\\dd^3r. $$</div>",
"<p><b>Set $\\delta L=0$ for every $\\delta\\varphi_1^*$.</b> The bracket must vanish: </p><div class=\"dm\">$$ [\\hat h+U_2]\\varphi_1=\\varepsilon_1\\varphi_1,\\qquad[\\hat h+U_1]\\varphi_2=\\varepsilon_2\\varphi_2\\qquad(6.11). $$</div>",
"<p><b>Meaning.</b> These are the Hartree equations, now <em>derived</em> as the best possible equations for a product function. The Lagrange multipliers have become the orbital energies. Without the constraint we would have found $[\\hat h+U_2]\\varphi_1=0$, with no energy at all.</p>"
]
},
"secs": [
"sec:variational",
"sec:hartreederivation"
],
"secn": [
"6.5",
"6.6"
],
"figs": []
},
{
"id": "6.8",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:variational\">§6.5</a>–<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a> The variational principle and the derivation of Hartree",
"k": "D",
"s": true,
"q": "<p>Show that the orbital energies do not add up to the total energy.</p>",
"a": "<p><b>Orbital energies.</b> Multiply <a class=\"xr\" href=\"#b/eq:hartree2\">(6.11)</a> by $\\varphi_1^*$ and integrate: </p><div class=\"dm\">$$ \\varepsilon_1=h_{11}+\\int\\varphi_1^*U_2\\varphi_1=h_{11}+J_{12},\\qquad\\varepsilon_2=h_{22}+J_{12}. $$</div><p><b>Sum.</b> </p><div class=\"dm\">$$ \\varepsilon_1+\\varepsilon_2=h_{11}+h_{22}+2J_{12}\\ \\ne\\ E_H=h_{11}+h_{22}+J_{12}\\qquad(6.12). $$</div><p><b>Why.</b> Each $\\varepsilon_i$ contains the <em>full</em> interaction with the other electron. Electron 1 feels electron 2 and electron 2 feels electron 1, so the sum counts the same interaction twice.</p><p><b>General formula.</b> </p><div class=\"dm\">$$ E_H=\\sum_i\\varepsilon_i-\\frac12\\sum_{i\\ne j}J_{ij}. $$</div><p> To get the total energy from the band energies you must subtract the double-counted interaction. The same correction appears in DFT.</p>",
"secs": [
"sec:variational",
"sec:hartreederivation"
],
"secn": [
"6.5",
"6.6"
],
"figs": []
},
{
"id": "6.9",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:variational\">§6.5</a>–<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a> The variational principle and the derivation of Hartree",
"k": "C",
"s": false,
"q": "<p>Why may we vary only $\\varphi^*$, treating $\\varphi$ and $\\varphi^*$ as independent?</p>",
"a": "<p><b>The issue.</b> A complex function $\\varphi$ is two real functions, its real and imaginary parts. A true variation changes both.</p><p><b>The shortcut.</b> Writing the variation in terms of $\\delta\\varphi$ and $\\delta\\varphi^*$ is the same as using $\\mathrm{Re}\\,\\delta\\varphi$ and $\\mathrm{Im}\\,\\delta\\varphi$, just a change of variables. Requiring $\\delta L=0$ for arbitrary $\\delta\\varphi$ and $\\delta\\varphi^*$ separately gives two equations, and they are complex conjugates of each other, because $L$ is real. So one of them is enough.</p><p><b>Result.</b> Varying $\\varphi^*$ alone gives the same equation with half the algebra. Ginzburg–Landau uses the same trick with $\\psi^*$.</p>",
"secs": [
"sec:variational",
"sec:hartreederivation"
],
"secn": [
"6.5",
"6.6"
],
"figs": []
},
{
"id": "6.10",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a> Hartree–Fock",
"k": "S",
"s": true,
"q": "<p>What is wrong with Hartree's product? Write the Slater determinant and its two key properties.</p>",
"a": "<p><b>Two problems with the product.</b></p><ul><li>Electrons are identical fermions, so the wave function must change sign when two of them are exchanged (Pauli principle). The product $\\varphi_1(\\vr_1)\\varphi_2(\\vr_2)$ does not. </li><li>In a product state the electrons do not avoid each other at all: the probability of finding them at $\\vr_1$ and $\\vr_2$ is just $|\\varphi_1(\\vr_1)|^2|\\varphi_2(\\vr_2)|^2$. </li></ul><p><b>Spin-orbitals.</b> Include the spin. Each electron has coordinates $x=(\\vr,s)$, and each orbital is $\\phi_i(x)=\\varphi_i(\\vr)\\chi_i(s)$, with $\\chi$ spin up or down.</p><p><b>Slater determinant.</b> </p><div class=\"dm\">$$ \\Psi(x_1,\\dots,x_N)=\\frac{1}{\\sqrt{N!}}\\det\\bigl[\\phi_i(x_j)\\bigr]\\qquad(6.13). $$</div><p><b>Two key properties.</b></p><ul><li>Exchanging two electrons exchanges two columns, so the determinant changes sign: it is antisymmetric. </li><li>Putting two electrons in the same spin-orbital makes two rows equal, so the determinant vanishes. This is the Pauli exclusion principle. </li></ul><p><b>$N=2$.</b> </p><div class=\"dm\">$$ \\Psi=\\frac{1}{\\sqrt2}\\bigl[\\phi_a(x_1)\\phi_b(x_2)-\\phi_b(x_1)\\phi_a(x_2)\\bigr]. $$</div>",
"secs": [
"sec:hf"
],
"secn": [
"6.7"
],
"figs": []
},
{
"id": "6.11",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a> Hartree–Fock",
"k": "D",
"s": true,
"q": "<p>For two electrons in a Slater determinant, compute the energy. Explain why the one-body cross terms vanish while the two-body cross terms survive.</p>",
"a": "<p><b>Setup.</b> Let $A=\\phi_a(x_1)\\phi_b(x_2)$ and $B=\\phi_b(x_1)\\phi_a(x_2)$, so $\\Psi=(A-B)/\\sqrt2$. For any operator: </p><div class=\"dm\">$$ \\bra\\Psi\\hat O\\ket\\Psi=\\tfrac12\\bigl[\\bra A\\hat O\\ket A-\\bra A\\hat O\\ket B-\\bra B\\hat O\\ket A+\\bra B\\hat O\\ket B\\bigr]\\qquad(6.14). $$</div><p><b>One-body operator $\\hat h(1)$.</b></p><ul><li>Diagonal: $\\bra A\\hat h(1)\\ket A=h_{aa}\\braket{\\phi_b}{\\phi_b}=h_{aa}$, and $\\bra B\\hat h(1)\\ket B=h_{bb}$. </li><li>Cross: $\\bra A\\hat h(1)\\ket B=h_{ab}\\braket{\\phi_b}{\\phi_a}=0$. Electron 2 is a <em>spectator</em>: $\\hat h(1)$ does not act on it, so its integral is an overlap of orthogonal orbitals. </li><li>So $\\avg{\\hat h(1)}=\\frac12(h_{aa}+h_{bb})$. Adding $\\hat h(2)$ gives $h_{aa}+h_{bb}$, as in Hartree. </li></ul><p><b>Two-body operator $v(1,2)$.</b> It acts on <em>both</em> electrons, so there is no spectator and the cross terms survive.</p><ul><li>The diagonal terms give the <b>direct (Coulomb) integral</b> </p><div class=\"dm\">$$ J_{ab}=\\frac{e^2}{4\\pi\\varepsilon_0}\\iint\\frac{|\\varphi_a(\\vr_1)|^2|\\varphi_b(\\vr_2)|^2}{|\\vr_1-\\vr_2|}, $$</div><p> the electrostatic energy of the two clouds. </li><li>The cross terms give the <b>exchange integral</b> </p><div class=\"dm\">$$ K_{ab}=\\frac{e^2}{4\\pi\\varepsilon_0}\\iint\\frac{\\varphi_a^*(\\vr_1)\\varphi_b(\\vr_1)\\varphi_b^*(\\vr_2)\\varphi_a(\\vr_2)}{|\\vr_1-\\vr_2|}, $$</div><p> multiplied by the spin overlap $[\\sum_s\\chi_a^*\\chi_b]^2$. This is 1 for parallel spins and 0 for opposite spins. </li></ul><p><b>Result.</b> </p><div class=\"dm\">$$ E=h_{aa}+h_{bb}+J_{ab}-\\delta_{s_as_b}K_{ab}\\qquad(6.15). $$</div><p> Compared with Hartree, antisymmetry adds $-K_{ab}$, only for parallel spins.</p>",
"secs": [
"sec:hf"
],
"secn": [
"6.7"
],
"figs": []
},
{
"id": "6.12",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a> Hartree–Fock",
"k": "S",
"s": true,
"q": "<p>Why is $K_{ab}&gt;0$, and what is the exchange hole?</p>",
"a": "<p><b>Sign.</b> $K_{ab}$ has the form of the electrostatic self-energy of the “charge distribution” $\\varphi_a^*\\varphi_b$: $\\iint\\rho^*(1)\\rho(2)/r_{12}$ with $\\rho=\\varphi_a^*\\varphi_b$. The self-energy of any charge distribution is positive. So $K_{ab}&gt;0$, and <b>exchange lowers the energy</b>.</p><p><b>Exchange hole.</b> An antisymmetric wave function vanishes when two electrons with the same spin are at the same point, because $\\Psi(x,x)=-\\Psi(x,x)=0$. So electrons with parallel spins avoid each other. Around each electron there is a region, the exchange hole, where other same-spin electrons are rare. It contains exactly one missing electron charge.</p><p><b>Why the energy goes down.</b> With less negative charge nearby, the repulsion is smaller, and that is the negative exchange energy.</p><p><b>Key point.</b> This is a purely quantum effect of the Pauli principle, not an extra force. It is also the origin of Hund's rule and of ferromagnetism: parallel spins are favoured because they keep electrons apart.</p>",
"secs": [
"sec:hf"
],
"secn": [
"6.7"
],
"figs": []
},
{
"id": "6.13",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a> Hartree–Fock",
"k": "C",
"s": true,
"q": "<p>In the $N$-electron HF energy the sum can include $i=j$. Why? Why is the HF equation harder than Hartree's?</p>",
"a": "<p><b>The $N$-electron energy.</b> </p><div class=\"dm\">$$ E=\\sum_ih_{ii}+\\frac12\\sum_{i,j}\\bigl[J_{ij}-\\delta_{s_is_j}K_{ij}\\bigr]\\qquad(6.16). $$</div><p><b>Why $i=j$ is allowed.</b> Put $b=a$ in the definitions: $J_{ii}=K_{ii}$. The term $J_{ii}-K_{ii}$ is zero, so including it changes nothing. This means the spurious self-interaction cancels <em>exactly</em> in HF, which is an advantage over Hartree, where it had to be removed by hand.</p><p><b>The HF equation</b> (from minimising with Lagrange multipliers): </p><div class=\"dm\">$$ \\begin{gathered}\\Bigl[-\\frac{\\hbar^2\\nabla^2}{2m}+U_{\\mathrm{ion}}+U_H\\Bigr]\\varphi_i(\\vr)\\\\-\\sum_j\\delta_{s_is_j}\\frac{e^2}{4\\pi\\varepsilon_0}\\int\\frac{\\varphi_j^*(\\vr')\\varphi_i(\\vr')}{|\\vr-\\vr'|}\\dd^3r'\\ \\varphi_j(\\vr)=\\varepsilon_i\\varphi_i(\\vr)\\qquad(6.17).\\end{gathered} $$</div><p><b>Why it is harder.</b> The exchange term is <b>non-local</b>. It is not a potential $U(\\vr)$ multiplying $\\varphi_i(\\vr)$: it involves $\\varphi_i$ at all points $\\vr'$ under the integral. The equation is integro-differential, not a Schrödinger equation with a local potential.</p>",
"secs": [
"sec:hf"
],
"secn": [
"6.7"
],
"figs": []
},
{
"id": "6.14",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a> Hartree–Fock",
"k": "S",
"s": false,
"q": "<p>State Koopmans' theorem and its use.</p>",
"a": "<p><b>Statement.</b> In Hartree–Fock, $-\\varepsilon_i$ is approximately the energy needed to remove an electron from orbital $i$, keeping the other orbitals frozen (no relaxation).</p><p><b>Why.</b> Removing the electron from the determinant removes exactly the terms $h_{ii}+\\sum_j(J_{ij}-\\delta K_{ij})$, which is $\\varepsilon_i$.</p><p><b>Use.</b> It gives the orbital energies a physical meaning as ionisation energies. This is why computed band energies are compared with photoemission spectra, which measure the energy to remove an electron (<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a>).</p>",
"secs": [
"sec:hf"
],
"secn": [
"6.7"
],
"figs": []
},
{
"id": "6.15",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a> Hartree–Fock for jellium",
"k": "D",
"s": true,
"q": "<p>Show that plane waves are exact solutions of the HF equations for jellium. Why does the Hartree term disappear?</p>",
"a": "<p><b>Jellium.</b> Electrons in a box of volume $V$, with the ionic charge smeared into a uniform positive background of the same density $n=N/V$.</p><p><b>Trial orbitals.</b> $\\varphi_i=V^{-1/2}\\ee^{\\ii\\vk_i\\cdot\\vr}$, with all $|\\vk_i|&lt;\\kF$ occupied, each $\\vk$ twice (up and down).</p><p><b>Hartree term.</b> $|\\varphi_i|^2=1/V$, so the electron density is uniform and equal to $n$. Its Hartree potential exactly cancels the potential of the uniform positive background, because the charge densities are equal and opposite. Only the kinetic and exchange terms are left.</p><p><b>Kinetic term.</b> $-\\frac{\\hbar^2\\nabla^2}{2m}\\varphi_i=\\frac{\\hbar^2k_i^2}{2m}\\varphi_i$.</p><p><b>Exchange term.</b> The integrand of <a class=\"xr\" href=\"#b/eq:hfeq\">(6.17)</a> contains </p><div class=\"dm\">$$ \\varphi_j^*(\\vr')\\varphi_i(\\vr')\\varphi_j(\\vr)=\\frac{1}{V^{3/2}}\\ee^{\\ii(\\vk_i-\\vk_j)\\cdot\\vr'}\\ee^{\\ii\\vk_j\\cdot\\vr}. $$</div><p> Change variable to $\\vr'=\\vr+\\mathbf s$. Then $\\ee^{\\ii(\\vk_i-\\vk_j)\\cdot\\vr}\\ee^{\\ii\\vk_j\\cdot\\vr}=\\ee^{\\ii\\vk_i\\cdot\\vr}$, and the integrand becomes $\\varphi_i(\\vr)\\cdot\\frac1V\\ee^{\\ii(\\vk_i-\\vk_j)\\cdot\\mathbf s}$. The exchange term is </p><div class=\"dm\">$$ -\\varphi_i(\\vr)\\,\\frac{1}{V}\\sum_j\\delta_{s_is_j}\\int\\frac{e^2}{4\\pi\\varepsilon_0s}\\ee^{\\ii(\\vk_i-\\vk_j)\\cdot\\mathbf s}\\dd^3s. $$</div><p><b>Conclusion.</b> It is a <em>number</em> times $\\varphi_i(\\vr)$, so the plane wave is an eigenfunction. Plane waves are exact solutions of the HF equations for jellium. The remaining integral is the Fourier transform of the Coulomb potential.</p>",
"secs": [
"sec:jellium"
],
"secn": [
"6.8"
],
"figs": [
"fig:jellium"
]
},
{
"id": "6.16",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a> Hartree–Fock for jellium",
"k": "D",
"s": true,
"q": "<p>Derive the Fourier transform of the Coulomb potential from Poisson's equation.</p>",
"a": "<p><b>(1) Poisson.</b> $u(r)=e^2/(4\\pi\\varepsilon_0r)$ is $e$ times the potential of a point charge $e$. So </p><div class=\"dm\">$$ \\nabla^2u=-\\frac{e^2}{\\varepsilon_0}\\delta(\\vr). $$</div><p><b>(2) Fourier integrals.</b> Write </p><div class=\"dm\">$$ u(\\vr)=\\int\\frac{\\dd^3q}{(2\\pi)^3}\\tilde u(q)\\ee^{\\ii\\vq\\cdot\\vr},\\qquad\\delta(\\vr)=\\int\\frac{\\dd^3q}{(2\\pi)^3}\\ee^{\\ii\\vq\\cdot\\vr}. $$</div><p><b>(3) Apply $\\nabla^2$.</b> Since $\\nabla^2\\ee^{\\ii\\vq\\cdot\\vr}=-q^2\\ee^{\\ii\\vq\\cdot\\vr}$, comparing coefficients gives $-q^2\\tilde u=-e^2/\\varepsilon_0$: </p><div class=\"dm\">$$ \\tilde u(q)=\\int\\frac{e^2}{4\\pi\\varepsilon_0s}\\ee^{-\\ii\\vq\\cdot\\mathbf s}\\dd^3s=\\frac{e^2}{\\varepsilon_0q^2}\\qquad(6.18). $$</div><p><b>(4) Remark.</b> The $1/q^2$ diverges at small $q$, reflecting the long range of $1/r$. This divergence is the cause of the jellium pathology below.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Poisson.</b> $u(r)=e^2/(4\\pi\\varepsilon_0r)$ is $e$ times the potential of a point charge $e$. So </p><div class=\"dm\">$$ \\nabla^2u=-\\frac{e^2}{\\varepsilon_0}\\delta(\\vr). $$</div>",
"<p><b>Fourier integrals.</b> Write </p><div class=\"dm\">$$ u(\\vr)=\\int\\frac{\\dd^3q}{(2\\pi)^3}\\tilde u(q)\\ee^{\\ii\\vq\\cdot\\vr},\\qquad\\delta(\\vr)=\\int\\frac{\\dd^3q}{(2\\pi)^3}\\ee^{\\ii\\vq\\cdot\\vr}. $$</div>",
"<p><b>Apply $\\nabla^2$.</b> Since $\\nabla^2\\ee^{\\ii\\vq\\cdot\\vr}=-q^2\\ee^{\\ii\\vq\\cdot\\vr}$, comparing coefficients gives $-q^2\\tilde u=-e^2/\\varepsilon_0$: </p><div class=\"dm\">$$ \\tilde u(q)=\\int\\frac{e^2}{4\\pi\\varepsilon_0s}\\ee^{-\\ii\\vq\\cdot\\mathbf s}\\dd^3s=\\frac{e^2}{\\varepsilon_0q^2}\\qquad(6.18). $$</div>",
"<p><b>Remark.</b> The $1/q^2$ diverges at small $q$, reflecting the long range of $1/r$. This divergence is the cause of the jellium pathology below.</p>"
]
},
"secs": [
"sec:jellium"
],
"secn": [
"6.8"
],
"figs": [
"fig:jellium"
]
},
{
"id": "6.17",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a> Hartree–Fock for jellium",
"k": "D",
"s": false,
"q": "<p>From $\\varepsilon(\\vk)=\\frac{\\hbar^2k^2}{2m}-\\frac1V\\sum_{|\\vk'|&lt;\\kF}\\frac{e^2}{\\varepsilon_0|\\vk-\\vk'|^2}$, outline the steps to the final formula with $F(y)$.</p>",
"a": "<p><b>(0) Start.</b> Inserting <a class=\"xr\" href=\"#b/eq:coulombFT\">(6.18)</a> in the exchange term gives <a class=\"xr\" href=\"#b/eq:jellium1\">(6.19)</a>. The sum runs over the occupied $\\vk'$ with the same spin, one per $\\vk'$.</p><p><b>(1) Sum to integral.</b> In a box the allowed $\\vk$ form a fine grid, one point per volume $(2\\pi)^3/V$ (<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a>), so </p><div class=\"dm\">$$ \\frac1V\\sum_{\\vk'}\\to\\int\\frac{\\dd^3k'}{(2\\pi)^3}. $$</div><p><b>(2) Spherical coordinates.</b> Put the polar axis along $\\vk$. Then $|\\vk-\\vk'|^2=k^2+k'^2-2kk'u$ with $u=\\cos\\theta$. The azimuthal integral gives $2\\pi$.</p><p><b>(3) Angular integral.</b> </p><div class=\"dm\">$$ \\int_{-1}^{1}\\frac{\\dd u}{k^2+k'^2-2kk'u}=\\frac{1}{kk'}\\ln\\Bigl|\\frac{k+k'}{k-k'}\\Bigr|. $$</div><p> The antiderivative is $-\\frac{1}{2kk'}\\ln(k^2+k'^2-2kk'u)$; evaluating it at $u=\\pm1$ gives $(k\\mp k')^2$.</p><p><b>(4) Radial integral.</b> $\\int_0^{\\kF}k'\\ln|\\frac{k+k'}{k-k'}|\\dd k'$, done by parts (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>).</p><p><b>(5) Result.</b> </p><div class=\"dm\">$$ \\varepsilon(k)=\\frac{\\hbar^2k^2}{2m}-\\frac{e^2}{4\\pi\\varepsilon_0}\\frac{\\kF}{\\pi}F\\Bigl(\\frac{k}{\\kF}\\Bigr),\\qquad F(y)=1+\\frac{1-y^2}{2y}\\ln\\Bigl|\\frac{1+y}{1-y}\\Bigr|\\qquad(6.20). $$</div><p><b>Check the limits of $F$.</b> At $y\\to0$, $\\ln\\frac{1+y}{1-y}\\approx2y$, so $F\\to1+1=2$. At $y=1$ the prefactor $1-y^2=0$, so $F=1$ (<a class=\"xr\" href=\"#b/fig:jellium\">Fig.&nbsp;6.1</a>).</p>",
"secs": [
"sec:jellium"
],
"secn": [
"6.8"
],
"figs": [
"fig:jellium"
]
},
{
"id": "6.18",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a> Hartree–Fock for jellium",
"k": "C",
"s": true,
"q": "<p>What do we learn from the jellium result? What is the pathology, its cause and its cure?</p>",
"a": "<p><b>What we learn.</b></p><ul><li>Exchange lowers all energies, more at the bottom of the band ($F(0)=2$) than at the Fermi level ($F(1)=1$). So the occupied band becomes <em>wider</em>. </li><li>The average exchange energy per electron is $-\\frac34\\frac{e^2}{4\\pi\\varepsilon_0}\\frac{\\kF}{\\pi}$, a sizeable fraction of the kinetic energy in real metals. It cannot be neglected. </li></ul><p><b>The pathology.</b> $F(y)$ has an <em>infinite slope</em> at $y=1$, so $\\dd\\varepsilon/\\dd k=\\infty$ at $\\kF$. That would mean an infinite Fermi velocity and, since $g(\\EF)\\propto1/v_F$, zero density of states at $\\EF$. The electronic specific heat, $C\\propto g(\\EF)T$, would then vanish, and experiments contradict this.</p><p><b>The cause.</b> The long range of the bare Coulomb interaction: its Fourier transform $1/q^2$ diverges at small $q$, and the logarithm comes from $\\vk'\\to\\vk$.</p><p><b>The cure.</b> In reality the other electrons <em>screen</em> the interaction, moving to compensate any charge. This makes it short-ranged, $\\propto1/(q^2+k_s^2)$, and the divergence disappears. Screening is a <em>correlation</em> effect: electrons of either spin avoid each other dynamically. It is beyond Hartree–Fock.</p>",
"secs": [
"sec:jellium"
],
"secn": [
"6.8"
],
"figs": []
},
{
"id": "6.18b",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a>, <a class=\"xr\" href=\"#b/sec:dos\">§8.8</a> Thomas–Fermi screening",
"k": "D",
"s": false,
"q": "<p>Thomas–Fermi screening: put a charge $Q$ in an electron gas. Derive the screened potential and the screening length, and say why this cures the Hartree–Fock pathology.</p>",
"a": "<p><b>(1) The electrons respond.</b> In equilibrium the chemical potential is the same everywhere. Where the electrostatic potential is $\\phi(\\vr)$, an electron has the extra energy $-e\\phi$, so locally the levels are filled up to a kinetic energy $\\EF+e\\phi(\\vr)$. </p><p><b>(2) Extra density.</b> For small $e\\phi$, the extra electrons are the states in the energy interval $e\\phi$ at the Fermi level. With $g(\\EF)$ per unit volume: </p><div class=\"dm\">$$ \\delta n(\\vr)=g(\\EF)\\,e\\,\\phi(\\vr). $$</div><p><b>(3) Poisson's equation.</b> The total charge is the external one plus $-e\\,\\delta n$: </p><div class=\"dm\">$$ -\\nabla^2\\phi=\\frac{1}{\\varepsilon_0}\\bigl[\\rho_{\\mathrm{ext}}-e^2g(\\EF)\\,\\phi\\bigr]\\quad\\Longrightarrow\\quad\\nabla^2\\phi-k_s^2\\phi=-\\frac{\\rho_{\\mathrm{ext}}}{\\varepsilon_0},\\qquad k_s^2=\\frac{e^2g(\\EF)}{\\varepsilon_0}. $$</div><p><b>(4) Solution for a point charge.</b> </p><div class=\"dm\">$$ \\phi(r)=\\frac{Q}{4\\pi\\varepsilon_0r}\\,e^{-k_sr},\\qquad \\phi(\\vq)=\\frac{Q}{\\varepsilon_0(q^2+k_s^2)}. $$</div><p>The bare Coulomb potential is multiplied by an exponential: it becomes <em>short-ranged</em>.</p><p><b>(5) Numbers.</b> For free electrons $g(\\EF)=3n/2\\EF$. Copper ($n=8.5\\times10^{28}$&thinsp;m$^{-3}$, $\\EF=7$&thinsp;eV) gives $1/k_s\\approx0.55$&thinsp;Å, less than the distance between atoms: a charge in a metal is hidden almost immediately.</p><p><b>(6) The cure of Hartree–Fock.</b> The infinite slope of $\\varepsilon(k)$ at $\\kF$ came from the divergence of $1/q^2$ at $q\\to0$. With $1/(q^2+k_s^2)$ the divergence is gone, and the Fermi velocity is finite again.</p><p><b>The idea in one sentence.</b> The electrons pile up around a positive charge and hide it: beyond $1/k_s$ nobody sees it. The larger $g(\\EF)$, the better the screening. An insulator has $g(\\EF)=0$ and cannot screen in this way. The derivation assumes a static potential that varies slowly on the scale of $1/\\kF$; in real metals this is only roughly true.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>The electrons respond.</b> In equilibrium the chemical potential is the same everywhere. Where the electrostatic potential is $\\phi(\\vr)$, an electron has the extra energy $-e\\phi$, so locally the levels are filled up to a kinetic energy $\\EF+e\\phi(\\vr)$. </p>",
"<p><b>Extra density.</b> For small $e\\phi$, the extra electrons are the states in the energy interval $e\\phi$ at the Fermi level. With $g(\\EF)$ per unit volume: </p><div class=\"dm\">$$ \\delta n(\\vr)=g(\\EF)\\,e\\,\\phi(\\vr). $$</div><p></p>",
"<p><b>Poisson's equation.</b> The total charge is the external one plus $-e\\,\\delta n$: </p><div class=\"dm\">$$ -\\nabla^2\\phi=\\frac{1}{\\varepsilon_0}\\bigl[\\rho_{\\mathrm{ext}}-e^2g(\\EF)\\,\\phi\\bigr]\\quad\\Longrightarrow\\quad\\nabla^2\\phi-k_s^2\\phi=-\\frac{\\rho_{\\mathrm{ext}}}{\\varepsilon_0},\\qquad k_s^2=\\frac{e^2g(\\EF)}{\\varepsilon_0}. $$</div><p></p>",
"<p><b>Solution for a point charge.</b> </p><div class=\"dm\">$$ \\phi(r)=\\frac{Q}{4\\pi\\varepsilon_0r}\\,e^{-k_sr},\\qquad \\phi(\\vq)=\\frac{Q}{\\varepsilon_0(q^2+k_s^2)}. $$</div><p>The bare Coulomb potential is multiplied by an exponential: it becomes <em>short-ranged</em>.</p>",
"<p><b>Numbers.</b> For free electrons $g(\\EF)=3n/2\\EF$. Copper ($n=8.5\\times10^{28}$&thinsp;m$^{-3}$, $\\EF=7$&thinsp;eV) gives $1/k_s\\approx0.55$&thinsp;Å, less than the distance between atoms: a charge in a metal is hidden almost immediately.</p>",
"<p><b>The cure of Hartree–Fock.</b> The infinite slope of $\\varepsilon(k)$ at $\\kF$ came from the divergence of $1/q^2$ at $q\\to0$. With $1/(q^2+k_s^2)$ the divergence is gone, and the Fermi velocity is finite again.</p>"
]
},
"secs": [
"sec:jellium",
"sec:dos"
],
"secn": [
"6.8",
"8.8"
],
"figs": []
},
{
"id": "6.19",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:dft\">§6.9</a> Density functional theory",
"k": "S",
"s": true,
"q": "<p>Why is the wave function hopeless for many electrons, and why is the density better? State the two Hohenberg–Kohn theorems.</p>",
"a": "<p><b>Why the wave function is hopeless.</b> It depends on $3N$ variables. Hartree's example: an iron atom has $N=26$, so 78 variables. Storing $\\Psi$ with only 10 values per variable needs $10^{78}$ numbers, comparable with the number of atoms in the universe.</p><p><b>Why the density is better.</b> The density </p><div class=\"dm\">$$ n(\\vr)=N\\int|\\Psi(\\vr,\\vr_2,\\dots)|^2\\dd\\vr_2\\cdots\\dd\\vr_N $$</div><p> is the probability of finding any electron at $\\vr$. It depends on only 3 variables whatever $N$, and it is measurable: X-ray diffraction measures it.</p><p><b>Hohenberg–Kohn 1.</b> The ground-state density determines uniquely the external potential (the nuclei, up to a constant) and $N$. Hence it determines the Hamiltonian, hence everything. All the information in the ground-state wave function is contained, implicitly, in $n(\\vr)$.</p><p><b>Hohenberg–Kohn 2.</b> The energy is a functional of the density: </p><div class=\"dm\">$$ E[n]=F[n]+\\int V_{\\mathrm{ext}}(\\vr)n(\\vr)\\dd\\vr, $$</div><p> where $F[n]$ (kinetic plus electron–electron energy) is <em>universal</em>, the same for all systems of electrons. The true ground-state density minimises $E[n]$: a variational principle for densities.</p><p><b>The catch.</b> Nobody knows $F[n]$ exactly. The theorems prove that it exists, not what it is.</p>",
"secs": [
"sec:dft"
],
"secn": [
"6.9"
],
"figs": []
},
{
"id": "6.20",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:dft\">§6.9</a> Density functional theory",
"k": "S",
"s": true,
"q": "<p>Write the Kohn–Sham equations and say what is in $V_{xc}$. What is LDA?</p>",
"a": "<p><b>Kohn–Sham idea (1965).</b> Replace the real interacting electrons by fictitious <em>non-interacting</em> electrons in an effective potential, chosen so that their density equals the real one. Their orbitals obey one-electron equations: </p><div class=\"dm\">$$ \\Bigl[-\\frac{\\hbar^2\\nabla^2}{2m}+V_{\\mathrm{ext}}+U_H+V_{xc}\\Bigr]\\psi_i=\\varepsilon_i\\psi_i,\\qquad n(\\vr)=\\sum_{i\\,\\mathrm{occ}}|\\psi_i|^2\\qquad(6.21). $$</div><p><b>What is in $V_{xc}=\\delta E_{xc}/\\delta n$.</b> Everything we do not know, collected in one term:</p><ul><li>exchange; </li><li>correlation; </li><li>the difference between the true kinetic energy and that of the non-interacting electrons. </li></ul><p><b>Structure.</b> The equations look like Hartree's and are solved with the same self-consistent loop. They are formally as simple as a mean-field theory, but they would be <em>exact</em> if $E_{xc}$ were known.</p><p><b>LDA (local density approximation).</b> At each point, take for $E_{xc}$ the value of a uniform electron gas (jellium) with the local density $n(\\vr)$. For jellium, exchange is known exactly (<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a>) and correlation has been computed numerically.</p><p><b>Better functionals.</b> GGA adds the gradient of the density. Hybrids mix in a fraction of exact (HF) exchange.</p>",
"secs": [
"sec:dft"
],
"secn": [
"6.9"
],
"figs": []
},
{
"id": "6.21",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:dft\">§6.9</a> Density functional theory",
"k": "C",
"s": false,
"q": "<p>Give three successes and three failures of DFT.</p>",
"a": "<p><b>Successes.</b></p><ul><li>Lattice constants, with LDA within $\\sim$1%. </li><li>Which crystal structure is stable, and at what pressure it changes. </li><li>Charge densities. </li><li>Band structures, compared with photoemission (<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a>). </li><li>Phonon frequencies and magnetic moments. </li></ul><p>Public databases contain DFT results for $10^5$ materials. Kohn won the Nobel prize in chemistry in 1998.</p><p><b>Failures.</b></p><ul><li><b>Band gaps</b> are underestimated, often by 30–50%. The Kohn–Sham energies $\\varepsilon_i$ are not, strictly, excitation energies: DFT is a ground-state theory. </li><li><b>Strongly correlated systems</b> (localised $d$ and $f$ electrons, Mott insulators). LDA can predict a metal where there is an insulator. A common fix, DFT$+U$, adds the on-site repulsion $U$ of the Hubbard model. </li><li><b>Van der Waals forces</b> are missing in LDA/GGA, because they come from long-range correlations (<a class=\"xr\" href=\"#b/sec:bonds\">§1.5</a>). Corrections are added on top. </li></ul>",
"secs": [
"sec:dft"
],
"secn": [
"6.9"
],
"figs": []
},
{
"id": "6.22",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "<a class=\"xr\" href=\"#b/sec:dft\">§6.9</a> Density functional theory",
"k": "C",
"s": false,
"q": "<p>HF vs DFT: compare them in four lines.</p>",
"a": "<table class=\"dt\"><tr><th>Hartree–Fock</th><th>DFT</th></tr><tr><td>$N$ orbitals of 3 variables each</td><td>one function $n(\\vr)$ of 3 variables</td></tr><tr><td>exchange exact</td><td>exchange and correlation from a functional</td></tr><tr><td>no correlation at all</td><td>correlation included, approximately</td></tr><tr><td>cost grows rapidly with size</td><td>computationally efficient</td></tr></table><p><b>Both</b> end in one-electron equations solved self-consistently, which leads to the one-electron periodic problem of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>.</p>",
"secs": [
"sec:dft"
],
"secn": [
"6.9"
],
"figs": []
},
{
"id": "6.23",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Born–Oppenheimer separates two problems. Follow each of them through the book.</p>",
"a": "<p><b>The electron problem (ions frozen).</b></p><ul><li>Mean field gives one electron in $V(\\vr+\\vR)=V(\\vr)$. </li><li>Bloch theorem: $\\psi=\\ee^{\\ii\\vk\\cdot\\vr}u$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bloch\">7</a>). </li><li>Bands, gaps, metals and insulators (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>). </li><li>Semiclassical dynamics and transport (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:transport\">9</a>). </li></ul><p><b>The ion problem (in the potential made by the electrons).</b></p><ul><li>The energy $E(\\vR)$ from the electrons is expanded to second order, the harmonic approximation, which gives normal modes (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>). </li><li>Quantising them gives phonons and the specific heat (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>). </li></ul><p><b>What couples them back.</b> The electron–phonon interaction, the part neglected by Born–Oppenheimer:</p><ul><li>scattering of electrons by phonons, giving resistivity $\\propto T$ at high $T$ (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>); </li><li>the attraction that binds Cooper pairs and gives superconductivity (<a class=\"xr\" href=\"#b/sec:bcs\">§12.15</a>). </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "6.24",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Lagrange multipliers, the variational principle and minimising a functional appear again later. Where?</p>",
"a": "<p><b>Ginzburg–Landau theory</b> (<a class=\"xr\" href=\"#b/sec:gl\">§12.9</a>). The equilibrium state minimises a free-energy <em>functional</em> of the order parameter $\\psi(\\vr)$ and of the vector potential $\\vA$. Varying $\\psi^*$ gives the first GL equation <a class=\"xr\" href=\"#b/eq:gl1\">(12.12)</a>, exactly as here varying $\\varphi^*$ gives Hartree. Varying $\\vA$ gives the supercurrent.</p><p><b>Same three ingredients:</b> an energy written as a functional, a variation of the conjugate field, and the requirement $\\delta F=0$. The Lagrange-multiplier tool is in Appendix&nbsp;<a class=\"xr\" href=\"#b/app:toolkit\">A</a>.</p><p><b>Also.</b> The free energy minimised over a parameter, as in the Landau theory with $|\\psi|^2$ (<a class=\"xr\" href=\"#b/sec:landau\">§12.8</a>), and $\\mu=0$ for phonons from minimising $F$ over $N$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "6.25",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The jellium pathology and the failure of mean field point to physics later in the book. Which?</p>",
"a": "<p><b>Correlation beyond mean field.</b> The jellium pathology is cured by screening, a correlation effect. Other places where independent electrons are not enough:</p><ul><li><b>Mott insulators</b>: band theory predicts a metal (a half-filled band), but the on-site repulsion localises the electrons. </li><li><b>Superconductivity</b> (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>): the clearest case where the independent-electron picture breaks down. Through the lattice, electrons near $\\EF$ attract and pair. The ground state is a collective state of Cooper pairs, with a gap $2\\Delta$ that no one-electron band picture can produce. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "6.26",
"t": "approx",
"ch": "6",
"chap": "Many electrons: the approximations",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>Q40: “Approximations in modelling the electron states”. Say the plan in four points.</p>",
"a": "<ol><li><b>The full problem.</b> Ions plus valence electrons. Write the five terms of <a class=\"xr\" href=\"#b/eq:manybody\">(6.1)</a>. Why it is impossible: electron–electron coupling and $3N$ variables. </li><li><b>Born–Oppenheimer.</b> Mass ratio $10^4$–$10^5$; the adiabatic theorem; the factorisation $\\chi(\\vR)\\psi_{\\vR}(\\vr)$; freeze the ions. What is lost: electron–phonon coupling, which gives resistance and superconductivity. </li><li><b>Independent electrons</b> in an average periodic potential <a class=\"xr\" href=\"#b/eq:oneelectron\">(6.3)</a>. What is neglected is correlation, not the repulsion. Mean field works in simple metals and fails in correlated materials. </li><li><b>The three methods.</b><ul><li>Hartree: product function, $U_H$ from the charge cloud, self-consistency, derivation from the variational principle, $\\sum\\varepsilon\\ne E$. </li><li>Hartree–Fock: Slater determinant, $J-K$, the exchange hole, self-interaction cancels, non-local equation. </li><li>DFT: HK theorems, Kohn–Sham, LDA, successes and failures. </li></ul></li></ol><p>For DFT only the principles are required. Know the results <a class=\"xr\" href=\"#b/eq:Ehf2\">(6.15)</a>, <a class=\"xr\" href=\"#b/eq:hfeq\">(6.17)</a> and <a class=\"xr\" href=\"#b/eq:jellium\">(6.20)</a>, the jellium lessons and the pathology.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>The full problem.</b> Ions plus valence electrons. Write the five terms of <a class=\"xr\" href=\"#b/eq:manybody\">(6.1)</a>. Why it is impossible: electron–electron coupling and $3N$ variables.</p>",
"<p><b>Born–Oppenheimer.</b> Mass ratio $10^4$–$10^5$; the adiabatic theorem; the factorisation $\\chi(\\vR)\\psi_{\\vR}(\\vr)$; freeze the ions. What is lost: electron–phonon coupling, which gives resistance and superconductivity.</p>",
"<p><b>Independent electrons</b> in an average periodic potential <a class=\"xr\" href=\"#b/eq:oneelectron\">(6.3)</a>. What is neglected is correlation, not the repulsion. Mean field works in simple metals and fails in correlated materials.</p>",
"<p><b>The three methods.</b></p><ul><li>Hartree: product function, $U_H$ from the charge cloud, self-consistency, derivation from the variational principle, $\\sum\\varepsilon\\ne E$. </li><li>Hartree–Fock: Slater determinant, $J-K$, the exchange hole, self-interaction cancels, non-local equation. </li><li>DFT: HK theorems, Kohn–Sham, LDA, successes and failures. </li></ul>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "7.1",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochidea\">§7.1</a>–<a class=\"xr\" href=\"#b/sec:blochtheorem\">§7.2</a> The idea and the theorem",
"k": "S",
"s": true,
"q": "<p>Give the heuristic argument for the Bloch theorem in 1D, out loud.</p>",
"a": "<p><b>(1) Free electrons.</b> With $V$ constant the solutions are plane waves $\\ee^{\\ii kx}$, with a uniform probability density $|\\ee^{\\ii kx}|^2=1$.</p><p><b>(2) Periodic potential.</b> Switch on $V(x+a)=V(x)$. Every cell is equivalent, so the probability of finding the electron must be the same in every cell: </p><div class=\"dm\">$$ |\\psi(x+ma)|^2=|\\psi(x)|^2\\quad\\forall m\\qquad(7.1). $$</div><p><b>(3) Only a phase.</b> This does <em>not</em> require $\\psi$ to be periodic. Going from one cell to the next, $\\psi$ may pick up a phase factor, which does not change $|\\psi|^2$. By symmetry the phase between any two neighbouring cells must be the same. A phase that adds up the same way at each step is linear in $m$: </p><div class=\"dm\">$$ \\psi(x+ma)=\\ee^{\\ii kma}\\psi(x)\\qquad(7.2). $$</div><p><b>(4) Extract the periodic part.</b> Define $u(x)\\equiv\\ee^{-\\ii kx}\\psi(x)$. Then </p><div class=\"dm\">$$ u(x+ma)=\\ee^{-\\ii k(x+ma)}\\psi(x+ma)=\\ee^{-\\ii kx}\\ee^{-\\ii kma}\\ee^{\\ii kma}\\psi(x)=u(x). $$</div><p> So $u$ is periodic and $\\psi(x)=\\ee^{\\ii kx}u(x)$: a plane wave times a periodic function.</p>",
"secs": [
"sec:blochidea",
"sec:blochtheorem"
],
"secn": [
"7.1",
"7.2"
],
"figs": [
"fig:blochwave"
]
},
{
"id": "7.2",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochidea\">§7.1</a>–<a class=\"xr\" href=\"#b/sec:blochtheorem\">§7.2</a> The idea and the theorem",
"k": "D",
"s": true,
"q": "<p>State the Bloch theorem in its two forms and prove that they are equivalent.</p>",
"a": "<p><b>Statement.</b> The eigenstates of an electron in a periodic potential, $V(\\vr+\\vR)=V(\\vr)$, can be chosen in either of two equivalent forms: </p><div class=\"dm\">$$ \\text{(1)}\\ \\psi_{\\vk}(\\vr)=\\ee^{\\ii\\vk\\cdot\\vr}u_{\\vk}(\\vr),\\ \\ u_{\\vk}(\\vr+\\vR)=u_{\\vk}(\\vr)\\qquad(7.3); $$</div><div class=\"dm\">$$ \\text{(2)}\\ \\psi_{\\vk}(\\vr+\\vR)=\\ee^{\\ii\\vk\\cdot\\vR}\\psi_{\\vk}(\\vr)\\ \\text{for every }\\vR\\qquad(7.4). $$</div><p> A <b>Bloch wave</b> is a plane wave modulated by a lattice-periodic function (<a class=\"xr\" href=\"#b/fig:blochwave\">Fig.&nbsp;7.1</a>).</p><p><b>(1)$\\Rightarrow$(2).</b> </p><div class=\"dm\">$$ \\psi(\\vr+\\vR)=\\ee^{\\ii\\vk\\cdot(\\vr+\\vR)}u(\\vr+\\vR)=\\ee^{\\ii\\vk\\cdot\\vR}\\ee^{\\ii\\vk\\cdot\\vr}u(\\vr)=\\ee^{\\ii\\vk\\cdot\\vR}\\psi(\\vr), $$</div><p> using the periodicity of $u$.</p><p><b>(2)$\\Rightarrow$(1).</b> Define $u(\\vr)=\\ee^{-\\ii\\vk\\cdot\\vr}\\psi(\\vr)$. Then </p><div class=\"dm\">$$ u(\\vr+\\vR)=\\ee^{-\\ii\\vk\\cdot(\\vr+\\vR)}\\psi(\\vr+\\vR)=\\ee^{-\\ii\\vk\\cdot\\vr}\\ee^{-\\ii\\vk\\cdot\\vR}\\ee^{\\ii\\vk\\cdot\\vR}\\psi(\\vr)=u(\\vr). $$</div><p><b>Which to use.</b> Form (2) is what the real-space proof produces. Form (1) is what you insert in the Schrödinger equation to get the equation for $u$.</p>",
"secs": [
"sec:blochidea",
"sec:blochtheorem"
],
"secn": [
"7.1",
"7.2"
],
"figs": [
"fig:blochwave"
]
},
{
"id": "7.3",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochidea\">§7.1</a>–<a class=\"xr\" href=\"#b/sec:blochtheorem\">§7.2</a> The idea and the theorem",
"k": "S",
"s": true,
"q": "<p>Describe the two limiting pictures of a Bloch wave, and the analogy with lattice waves.</p>",
"a": "<p><b>Weak potential.</b> $u_{\\vk}$ is almost constant, so the states are almost plane waves, slightly modulated. This leads to the <b>nearly-free-electron</b> model (<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>), with gaps at the zone boundaries.</p><p><b>Strong potential</b> (deep wells at the ions). Each electron is nearly localised in an atomic orbital $\\phi(\\vr-\\vR)$ around one ion.</p><ul><li>For isolated atoms, the relative phases of the orbitals on different atoms are arbitrary, since all combinations are degenerate. </li><li>As soon as neighbouring orbitals overlap and the electron can tunnel between them, the phases <em>lock</em> as required by form (2): </p><div class=\"dm\">$$ \\psi_{\\vk}=\\sum_{\\vR}\\ee^{\\ii\\vk\\cdot\\vR}\\phi(\\vr-\\vR). $$</div><p> </li></ul><p>This leads to the <b>tight-binding</b> model (<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a>), with narrow bands from atomic levels.</p><p><b>Analogy with lattice waves.</b> In a lattice vibration (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>), equivalent atoms in neighbouring cells move in the same way with a phase shift: $u_n\\propto\\ee^{\\ii(qna-\\omega t)}$. The Bloch theorem says the same for electrons. It holds for <em>every</em> wave-like excitation of a periodic system (phonons, electrons, spin waves), because it follows from translational symmetry alone.</p>",
"secs": [
"sec:blochidea",
"sec:blochtheorem"
],
"secn": [
"7.1",
"7.2"
],
"figs": [
"fig:blochwave"
]
},
{
"id": "7.4",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochproof\">§7.3</a> Proof in real space",
"k": "D",
"s": true,
"q": "<p>Prove the Bloch theorem in real space: the six steps.</p>",
"a": "<p><b>Tool.</b> The translation operators $\\hat T_{\\vR}f(\\vr)=f(\\vr+\\vR)$, one for each lattice vector.</p><p><b>(1) They commute with $\\Ham$.</b> The Laplacian does not change under a translation, and $V$ is periodic, so $\\Ham(\\vr+\\vR)=\\Ham(\\vr)$. For any $\\psi$: </p><div class=\"dm\">$$ \\hat T_{\\vR}\\Ham(\\vr)\\psi(\\vr)=\\Ham(\\vr+\\vR)\\psi(\\vr+\\vR)=\\Ham(\\vr)\\psi(\\vr+\\vR)=\\Ham\\hat T_{\\vR}\\psi(\\vr)\\ \\Rightarrow\\ [\\hat T_{\\vR},\\Ham]=0. $$</div><p><b>(2) They commute with each other.</b> </p><div class=\"dm\">$$ \\hat T_{\\vR}\\hat T_{\\vR'}\\psi(\\vr)=\\psi(\\vr+\\vR+\\vR')=\\hat T_{\\vR'}\\hat T_{\\vR}\\psi(\\vr),\\qquad\\hat T_{\\vR}\\hat T_{\\vR'}=\\hat T_{\\vR+\\vR'}. $$</div><p><b>(3) Common eigenfunctions.</b> Commuting operators have a common set of eigenfunctions (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>). So the eigenstates of $\\Ham$ can be chosen to be eigenstates of all the $\\hat T_{\\vR}$ at once: </p><div class=\"dm\">$$ \\Ham\\psi=E\\psi,\\qquad\\hat T_{\\vR}\\psi=c(\\vR)\\psi. $$</div><p><b>(4) The eigenvalues multiply.</b> On one hand $\\hat T_{\\vR'}\\hat T_{\\vR}\\psi=c(\\vR)c(\\vR')\\psi$. On the other, $\\hat T_{\\vR+\\vR'}\\psi=c(\\vR+\\vR')\\psi$. Hence </p><div class=\"dm\">$$ c(\\vR+\\vR')=c(\\vR)c(\\vR')\\qquad(7.5). $$</div><p><b>(5) Modulus one.</b> A translated state must still be normalised: </p><div class=\"dm\">$$ \\int|\\psi(\\vr+\\vR)|^2=|c(\\vR)|^2\\int|\\psi|^2=\\int|\\psi|^2\\ \\Rightarrow\\ |c(\\vR)|=1. $$</div><p> Write $c(\\va_i)=\\ee^{2\\pi\\ii x_i}$ with real $x_i$, for the three primitive vectors.</p><p><b>(6) Their form.</b> For $\\vR=n_1\\va_1+n_2\\va_2+n_3\\va_3$, apply <a class=\"xr\" href=\"#b/eq:cmult\">(7.5)</a> repeatedly: </p><div class=\"dm\">$$ c(\\vR)=c(\\va_1)^{n_1}c(\\va_2)^{n_2}c(\\va_3)^{n_3}=\\ee^{2\\pi\\ii(x_1n_1+x_2n_2+x_3n_3)}. $$</div><p> Define $\\vk=x_1\\vb_1+x_2\\vb_2+x_3\\vb_3$. Since $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$, we have $\\vk\\cdot\\vR=2\\pi\\sum x_in_i$, so $c(\\vR)=\\ee^{\\ii\\vk\\cdot\\vR}$.</p><p><b>Conclusion.</b> $\\psi(\\vr+\\vR)=\\hat T_{\\vR}\\psi=\\ee^{\\ii\\vk\\cdot\\vR}\\psi(\\vr)$, which is form (2). $\\blacksquare$</p>",
"o": {
"intro": "<p><b>Tool.</b> The translation operators $\\hat T_{\\vR}f(\\vr)=f(\\vr+\\vR)$, one for each lattice vector.</p>",
"steps": [
"<p><b>They commute with $\\Ham$.</b> The Laplacian does not change under a translation, and $V$ is periodic, so $\\Ham(\\vr+\\vR)=\\Ham(\\vr)$. For any $\\psi$: </p><div class=\"dm\">$$ \\hat T_{\\vR}\\Ham(\\vr)\\psi(\\vr)=\\Ham(\\vr+\\vR)\\psi(\\vr+\\vR)=\\Ham(\\vr)\\psi(\\vr+\\vR)=\\Ham\\hat T_{\\vR}\\psi(\\vr)\\ \\Rightarrow\\ [\\hat T_{\\vR},\\Ham]=0. $$</div>",
"<p><b>They commute with each other.</b> </p><div class=\"dm\">$$ \\hat T_{\\vR}\\hat T_{\\vR'}\\psi(\\vr)=\\psi(\\vr+\\vR+\\vR')=\\hat T_{\\vR'}\\hat T_{\\vR}\\psi(\\vr),\\qquad\\hat T_{\\vR}\\hat T_{\\vR'}=\\hat T_{\\vR+\\vR'}. $$</div>",
"<p><b>Common eigenfunctions.</b> Commuting operators have a common set of eigenfunctions (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>). So the eigenstates of $\\Ham$ can be chosen to be eigenstates of all the $\\hat T_{\\vR}$ at once: </p><div class=\"dm\">$$ \\Ham\\psi=E\\psi,\\qquad\\hat T_{\\vR}\\psi=c(\\vR)\\psi. $$</div>",
"<p><b>The eigenvalues multiply.</b> On one hand $\\hat T_{\\vR'}\\hat T_{\\vR}\\psi=c(\\vR)c(\\vR')\\psi$. On the other, $\\hat T_{\\vR+\\vR'}\\psi=c(\\vR+\\vR')\\psi$. Hence </p><div class=\"dm\">$$ c(\\vR+\\vR')=c(\\vR)c(\\vR')\\qquad(7.5). $$</div>",
"<p><b>Modulus one.</b> A translated state must still be normalised: </p><div class=\"dm\">$$ \\int|\\psi(\\vr+\\vR)|^2=|c(\\vR)|^2\\int|\\psi|^2=\\int|\\psi|^2\\ \\Rightarrow\\ |c(\\vR)|=1. $$</div><p> Write $c(\\va_i)=\\ee^{2\\pi\\ii x_i}$ with real $x_i$, for the three primitive vectors.</p>",
"<p><b>Their form.</b> For $\\vR=n_1\\va_1+n_2\\va_2+n_3\\va_3$, apply <a class=\"xr\" href=\"#b/eq:cmult\">(7.5)</a> repeatedly: </p><div class=\"dm\">$$ c(\\vR)=c(\\va_1)^{n_1}c(\\va_2)^{n_2}c(\\va_3)^{n_3}=\\ee^{2\\pi\\ii(x_1n_1+x_2n_2+x_3n_3)}. $$</div><p> Define $\\vk=x_1\\vb_1+x_2\\vb_2+x_3\\vb_3$. Since $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$, we have $\\vk\\cdot\\vR=2\\pi\\sum x_in_i$, so $c(\\vR)=\\ee^{\\ii\\vk\\cdot\\vR}$.</p>"
]
},
"secs": [
"sec:blochproof"
],
"secn": [
"7.3"
],
"figs": []
},
{
"id": "7.5",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochproof\">§7.3</a> Proof in real space",
"k": "C",
"s": false,
"q": "<p>Why can the eigenvalues of $\\hat T_{\\vR}$ be complex? Why is their modulus 1?</p>",
"a": "<p><b>Complex.</b> $\\hat T_{\\vR}$ is <em>not</em> a Hermitian operator: there is no observable “translation”. Only Hermitian operators are guaranteed real eigenvalues. $\\hat T_{\\vR}$ is unitary instead: $\\hat T_{\\vR}^\\dagger=\\hat T_{-\\vR}=\\hat T_{\\vR}^{-1}$.</p><p><b>Modulus 1.</b> Unitary operators have eigenvalues on the unit circle. Physically, translating a state does not change its norm, so $|c|^2=1$. This is what allows writing $c=\\ee^{\\ii\\vk\\cdot\\vR}$ with <em>real</em> $\\vk$. A real $\\vk$ means the wave function neither grows nor decays from cell to cell, which is what a bulk state must do.</p>",
"secs": [
"sec:blochproof"
],
"secn": [
"7.3"
],
"figs": []
},
{
"id": "7.6",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a> Born–von Karman",
"k": "D",
"s": true,
"q": "<p>Apply the Born–von Karman condition and count the allowed $k$ in the first zone, in 1D and 3D. How many electrons fit in a band?</p>",
"a": "<p><b>(1) The condition.</b> Close the crystal on itself. In 1D, a chain of $N$ cells (length $L=Na$) is joined end to end like a ring: </p><div class=\"dm\">$$ \\psi(x+Na)=\\psi(x)\\qquad(7.6). $$</div><p><b>(2) Combine with Bloch form (2).</b> $\\psi(x+Na)=\\ee^{\\ii kNa}\\psi(x)$, so we need $\\ee^{\\ii kNa}=1$: </p><div class=\"dm\">$$ k=\\frac{2\\pi}{Na}m=\\frac{2\\pi}{L}m,\\quad m\\in\\mathbb Z,\\qquad\\Delta k=\\frac{2\\pi}{L}\\qquad(7.7). $$</div><p><b>(3) Count in 1D.</b> The first zone has width $2\\pi/a$, so it contains </p><div class=\"dm\">$$ \\frac{2\\pi/a}{2\\pi/Na}=N $$</div><p> allowed values: <b>as many $k$ values as cells</b>.</p><p><b>(4) Count in 3D.</b> Each allowed $\\vk$ occupies a volume $(2\\pi)^3/V$ of $k$-space, so the density of points is $V/(2\\pi)^3$. The zone has volume $(2\\pi)^3/V_{\\mathrm{cell}}$ <a class=\"xr\" href=\"#b/eq:vrec\">(3.9)</a>, so it contains $V/V_{\\mathrm{cell}}=N$ points.</p><p><b>(5) Electrons per band.</b> With two spin directions, each band holds <b>$2N$ electrons</b>, two per primitive cell. This is the counting behind metals and insulators (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>).</p>",
"o": {
"intro": "",
"steps": [
"<p><b>The condition.</b> Close the crystal on itself. In 1D, a chain of $N$ cells (length $L=Na$) is joined end to end like a ring: </p><div class=\"dm\">$$ \\psi(x+Na)=\\psi(x)\\qquad(7.6). $$</div>",
"<p><b>Combine with Bloch form (2).</b> $\\psi(x+Na)=\\ee^{\\ii kNa}\\psi(x)$, so we need $\\ee^{\\ii kNa}=1$: </p><div class=\"dm\">$$ k=\\frac{2\\pi}{Na}m=\\frac{2\\pi}{L}m,\\quad m\\in\\mathbb Z,\\qquad\\Delta k=\\frac{2\\pi}{L}\\qquad(7.7). $$</div>",
"<p><b>Count in 1D.</b> The first zone has width $2\\pi/a$, so it contains </p><div class=\"dm\">$$ \\frac{2\\pi/a}{2\\pi/Na}=N $$</div><p> allowed values: <b>as many $k$ values as cells</b>.</p>",
"<p><b>Count in 3D.</b> Each allowed $\\vk$ occupies a volume $(2\\pi)^3/V$ of $k$-space, so the density of points is $V/(2\\pi)^3$. The zone has volume $(2\\pi)^3/V_{\\mathrm{cell}}$ <a class=\"xr\" href=\"#b/eq:vrec\">(3.9)</a>, so it contains $V/V_{\\mathrm{cell}}=N$ points.</p>",
"<p><b>Electrons per band.</b> With two spin directions, each band holds <b>$2N$ electrons</b>, two per primitive cell. This is the counting behind metals and insulators (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>).</p>"
]
},
"secs": [
"sec:bvk"
],
"secn": [
"7.4"
],
"figs": []
},
{
"id": "7.7",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a> Born–von Karman",
"k": "C",
"s": false,
"q": "<p>Why periodic and not fixed ($\\psi=0$) boundary conditions? How dense is the $k$ grid for a 1&thinsp;cm crystal with $a=3$&thinsp;Å?</p>",
"a": "<p><b>Why periodic.</b></p><ul><li>Fixed ends ($\\psi=0$) give only <em>standing</em> waves, which carry no current. That is inconvenient for transport. </li><li>Periodic conditions keep every cell equivalent (no surface), so travelling Bloch waves are allowed. </li><li>For a macroscopic crystal both give the same bulk properties, such as the density of states, because surface effects are a fraction $\\sim1/N^{1/3}$. </li></ul><p><b>Density of the grid.</b></p><ul><li>Zone edge: $\\pi/a=\\pi/(3\\cdot10^{-10})\\approx10^{10}$&thinsp;m$^{-1}$. </li><li>Spacing: $2\\pi/L=2\\pi/0.01\\approx600$&thinsp;m$^{-1}$. </li><li>So the $k$ values are about $10^7$ times denser than the size of the zone. </li></ul><p>For all practical purposes it is a continuum, which is why sums become integrals. But it is discrete, so states can be counted.</p>",
"secs": [
"sec:bvk"
],
"secn": [
"7.4"
],
"figs": []
},
{
"id": "7.8",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a> Consequences",
"k": "D",
"s": true,
"q": "<p>Show that $\\vk$ is defined only up to a $\\vG$, and conclude $E_n(\\vk+\\vG)=E_n(\\vk)$.</p>",
"a": "<p><b>(1) Form (2).</b> Replace $\\vk$ by $\\vk+\\vG$: </p><div class=\"dm\">$$ \\ee^{\\ii(\\vk+\\vG)\\cdot\\vR}=\\ee^{\\ii\\vk\\cdot\\vR}\\ee^{\\ii\\vG\\cdot\\vR}=\\ee^{\\ii\\vk\\cdot\\vR}, $$</div><p> because $\\ee^{\\ii\\vG\\cdot\\vR}=1$. So $\\vk$ and $\\vk+\\vG$ describe exactly the same behaviour under translations: they are the same eigenvalue of every $\\hat T_{\\vR}$.</p><p><b>(2) Form (1).</b> </p><div class=\"dm\">$$ \\psi_{\\vk+\\vG}=\\ee^{\\ii(\\vk+\\vG)\\cdot\\vr}u_{\\vk+\\vG}=\\ee^{\\ii\\vk\\cdot\\vr}\\bigl[\\ee^{\\ii\\vG\\cdot\\vr}u_{\\vk+\\vG}(\\vr)\\bigr]. $$</div><p> The bracket is periodic, as a product of two periodic functions. So this is a Bloch function with label $\\vk$.</p><p><b>(3) Conclusion.</b> The states labelled $\\vk+\\vG$ are the same set as those labelled $\\vk$. Numbering them consistently, </p><div class=\"dm\">$$ \\psi_{n,\\vk+\\vG}=\\psi_{n,\\vk},\\qquad E_n(\\vk+\\vG)=E_n(\\vk)\\qquad(7.8). $$</div><p><b>(4) Consequence.</b> The energies are periodic in reciprocal space, and it is enough to consider $\\vk$ in the first Brillouin zone, the reduced-zone scheme. Free-electron parabolas folded back into the zone are the simplest example (<a class=\"xr\" href=\"#b/sec:emptylattice\">§8.1</a>).</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Form (2).</b> Replace $\\vk$ by $\\vk+\\vG$: </p><div class=\"dm\">$$ \\ee^{\\ii(\\vk+\\vG)\\cdot\\vR}=\\ee^{\\ii\\vk\\cdot\\vR}\\ee^{\\ii\\vG\\cdot\\vR}=\\ee^{\\ii\\vk\\cdot\\vR}, $$</div><p> because $\\ee^{\\ii\\vG\\cdot\\vR}=1$. So $\\vk$ and $\\vk+\\vG$ describe exactly the same behaviour under translations: they are the same eigenvalue of every $\\hat T_{\\vR}$.</p>",
"<p><b>Form (1).</b> </p><div class=\"dm\">$$ \\psi_{\\vk+\\vG}=\\ee^{\\ii(\\vk+\\vG)\\cdot\\vr}u_{\\vk+\\vG}=\\ee^{\\ii\\vk\\cdot\\vr}\\bigl[\\ee^{\\ii\\vG\\cdot\\vr}u_{\\vk+\\vG}(\\vr)\\bigr]. $$</div><p> The bracket is periodic, as a product of two periodic functions. So this is a Bloch function with label $\\vk$.</p>",
"<p><b>Conclusion.</b> The states labelled $\\vk+\\vG$ are the same set as those labelled $\\vk$. Numbering them consistently, </p><div class=\"dm\">$$ \\psi_{n,\\vk+\\vG}=\\psi_{n,\\vk},\\qquad E_n(\\vk+\\vG)=E_n(\\vk)\\qquad(7.8). $$</div>",
"<p><b>Consequence.</b> The energies are periodic in reciprocal space, and it is enough to consider $\\vk$ in the first Brillouin zone, the reduced-zone scheme. Free-electron parabolas folded back into the zone are the simplest example (<a class=\"xr\" href=\"#b/sec:emptylattice\">§8.1</a>).</p>"
]
},
"secs": [
"sec:blochconseq"
],
"secn": [
"7.5"
],
"figs": []
},
{
"id": "7.9",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a> Consequences",
"k": "D",
"s": true,
"q": "<p>Derive the equation for $u_{\\vk}$ and explain where the band index comes from.</p>",
"a": "<p><b>(1) Derivative of a Bloch function.</b> </p><div class=\"dm\">$$ \\nabla(\\ee^{\\ii\\vk\\cdot\\vr}u)=\\ee^{\\ii\\vk\\cdot\\vr}(\\nabla+\\ii\\vk)u, $$</div><p> so $-\\ii\\nabla$ acting on $\\psi$ becomes $(-\\ii\\nabla+\\vk)$ acting on $u$.</p><p><b>(2) Insert into $\\Ham\\psi=E\\psi$</b> and cancel the common factor $\\ee^{\\ii\\vk\\cdot\\vr}$: </p><div class=\"dm\">$$ \\Bigl[\\frac{\\hbar^2}{2m}(-\\ii\\nabla+\\vk)^2+V(\\vr)\\Bigr]u_{\\vk}=Eu_{\\vk},\\qquad u_{\\vk}(\\vr+\\vR)=u_{\\vk}(\\vr)\\qquad(7.9). $$</div><p><b>(3) Band index.</b> For each fixed $\\vk$ this is an eigenvalue problem in a <em>single cell</em>, with periodic boundary conditions. Like a vibrating string of fixed length, it has infinitely many discrete solutions. We label them with an integer $n$, the <b>band index</b>: $u_{n\\vk}$ and $E_n(\\vk)$.</p><p><b>(4) Bands.</b> $\\vk$ enters the equation as a continuous parameter, so as $\\vk$ varies each $E_n(\\vk)$ varies continuously. These are the <b>energy bands</b>.</p><p><b>(5) Why it is a huge simplification.</b> Symmetry reduces a problem in $10^{23}$ cells to one cell for each $\\vk$.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Derivative of a Bloch function.</b> </p><div class=\"dm\">$$ \\nabla(\\ee^{\\ii\\vk\\cdot\\vr}u)=\\ee^{\\ii\\vk\\cdot\\vr}(\\nabla+\\ii\\vk)u, $$</div><p> so $-\\ii\\nabla$ acting on $\\psi$ becomes $(-\\ii\\nabla+\\vk)$ acting on $u$.</p>",
"<p><b>Insert into $\\Ham\\psi=E\\psi$</b> and cancel the common factor $\\ee^{\\ii\\vk\\cdot\\vr}$: </p><div class=\"dm\">$$ \\Bigl[\\frac{\\hbar^2}{2m}(-\\ii\\nabla+\\vk)^2+V(\\vr)\\Bigr]u_{\\vk}=Eu_{\\vk},\\qquad u_{\\vk}(\\vr+\\vR)=u_{\\vk}(\\vr)\\qquad(7.9). $$</div>",
"<p><b>Band index.</b> For each fixed $\\vk$ this is an eigenvalue problem in a <em>single cell</em>, with periodic boundary conditions. Like a vibrating string of fixed length, it has infinitely many discrete solutions. We label them with an integer $n$, the <b>band index</b>: $u_{n\\vk}$ and $E_n(\\vk)$.</p>",
"<p><b>Bands.</b> $\\vk$ enters the equation as a continuous parameter, so as $\\vk$ varies each $E_n(\\vk)$ varies continuously. These are the <b>energy bands</b>.</p>",
"<p><b>Why it is a huge simplification.</b> Symmetry reduces a problem in $10^{23}$ cells to one cell for each $\\vk$.</p>"
]
},
"secs": [
"sec:blochconseq"
],
"secn": [
"7.5"
],
"figs": []
},
{
"id": "7.10",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a> Consequences",
"k": "D",
"s": false,
"q": "<p>Prove that the average velocity in a Bloch state is $\\frac1\\hbar\\nabla_{\\vk}E_n$.</p>",
"a": "<p><b>(1) Hellmann–Feynman</b> (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>). If $\\hat H(\\lambda)u=E(\\lambda)u$ with $u$ normalised, then $\\partial E/\\partial\\lambda=\\bra u\\,\\partial\\hat H/\\partial\\lambda\\,\\ket u$. The derivative of the eigenvalue is the average of the derivative of the operator.</p><p><b>(2) Apply it to <a class=\"xr\" href=\"#b/eq:ueq\">(7.9)</a></b> with $\\lambda=\\vk$. The operator is $\\frac{\\hbar^2}{2m}(-\\ii\\nabla+\\vk)^2+V$, whose $\\vk$-gradient is $\\frac{\\hbar^2}{m}(-\\ii\\nabla+\\vk)$, since $V$ does not depend on $\\vk$: </p><div class=\"dm\">$$ \\nabla_{\\vk}E=\\Bigl\\langle u\\Bigl|\\frac{\\hbar^2}{m}(-\\ii\\nabla+\\vk)\\Bigr|u\\Bigr\\rangle. $$</div><p><b>(3) Back to $\\psi$.</b> $(-\\ii\\nabla+\\vk)u=\\ee^{-\\ii\\vk\\cdot\\vr}(-\\ii\\nabla)\\psi$, and $u^*=\\psi^*\\ee^{\\ii\\vk\\cdot\\vr}$. So </p><div class=\"dm\">$$ \\nabla_{\\vk}E=\\frac{\\hbar^2}{m}\\int\\psi^*(-\\ii\\nabla)\\psi=\\frac{\\hbar}{m}\\bra\\psi\\hat\\vp\\ket\\psi=\\hbar\\avg{\\vv}. $$</div><p><b>(4) Result.</b> </p><div class=\"dm\">$$ \\vv_n(\\vk)=\\frac1\\hbar\\nabla_{\\vk}E_n(\\vk)\\qquad(7.10). $$</div><p> With $E=\\hbar\\omega$ this is the group velocity $\\partial\\omega/\\partial\\vk$ of a wave packet, as for any wave.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Hellmann–Feynman</b> (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>). If $\\hat H(\\lambda)u=E(\\lambda)u$ with $u$ normalised, then $\\partial E/\\partial\\lambda=\\bra u\\,\\partial\\hat H/\\partial\\lambda\\,\\ket u$. The derivative of the eigenvalue is the average of the derivative of the operator.</p>",
"<p><b>Apply it to <a class=\"xr\" href=\"#b/eq:ueq\">(7.9)</a></b> with $\\lambda=\\vk$. The operator is $\\frac{\\hbar^2}{2m}(-\\ii\\nabla+\\vk)^2+V$, whose $\\vk$-gradient is $\\frac{\\hbar^2}{m}(-\\ii\\nabla+\\vk)$, since $V$ does not depend on $\\vk$: </p><div class=\"dm\">$$ \\nabla_{\\vk}E=\\Bigl\\langle u\\Bigl|\\frac{\\hbar^2}{m}(-\\ii\\nabla+\\vk)\\Bigr|u\\Bigr\\rangle. $$</div>",
"<p><b>Back to $\\psi$.</b> $(-\\ii\\nabla+\\vk)u=\\ee^{-\\ii\\vk\\cdot\\vr}(-\\ii\\nabla)\\psi$, and $u^*=\\psi^*\\ee^{\\ii\\vk\\cdot\\vr}$. So </p><div class=\"dm\">$$ \\nabla_{\\vk}E=\\frac{\\hbar^2}{m}\\int\\psi^*(-\\ii\\nabla)\\psi=\\frac{\\hbar}{m}\\bra\\psi\\hat\\vp\\ket\\psi=\\hbar\\avg{\\vv}. $$</div>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\vv_n(\\vk)=\\frac1\\hbar\\nabla_{\\vk}E_n(\\vk)\\qquad(7.10). $$</div><p> With $E=\\hbar\\omega$ this is the group velocity $\\partial\\omega/\\partial\\vk$ of a wave packet, as for any wave.</p>"
]
},
"secs": [
"sec:blochconseq"
],
"secn": [
"7.5"
],
"figs": []
},
{
"id": "7.11",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a> Consequences",
"k": "C",
"s": true,
"q": "<p>Two remarkable facts about the velocity of a Bloch electron: which?</p>",
"a": "<p><b>(1) No resistance in a perfect crystal.</b> A stationary state in a perfect periodic potential has a non-zero velocity <em>forever</em>. The electron is not scattered by the ions, because the periodic potential is already included in the Bloch state. This is the opposite of Drude's picture of electrons bumping into ions. Resistance comes only from <em>deviations</em> from periodicity: impurities, defects and phonons (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>).</p><p><b>(2) All the dynamics is in $E_n(\\vk)$.</b> Knowing the band structure gives the velocity, the effective mass and the response to fields (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:transport\">9</a>). The details of $u_{n\\vk}$ are not needed.</p><p><b>A consequence to mention.</b> At the zone boundary and band edges $\\nabla E=0$, so the velocity vanishes. These are standing waves, the same as Bragg reflection.</p>",
"secs": [
"sec:blochconseq"
],
"secn": [
"7.5"
],
"figs": []
},
{
"id": "7.12",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a> Consequences",
"k": "S",
"s": true,
"q": "<p>Why is $\\hbar\\vk$ not the momentum? What is it, and where does it act?</p>",
"a": "<p><b>Why not the momentum.</b> For free electrons, $\\hbar\\vk=\\vp$ is the eigenvalue of $\\hat\\vp=-\\ii\\hbar\\nabla$. In a crystal the symmetry is only under <em>discrete</em> translations, not under all translations, so $\\hat\\vp$ (the generator of continuous translations) does not commute with $\\Ham$. Hence $\\psi_{\\vk}$ is not an eigenstate of $\\hat\\vp$: it contains the plane waves $\\vk-\\vG$ for many $\\vG$, with momenta $\\hbar(\\vk-\\vG)$.</p><p><b>What it is.</b> $\\hbar\\vk$ is the <b>crystal momentum</b>, the label of the eigenvalue of the lattice translations. It is defined only modulo $\\hbar\\vG$.</p><p><b>Where it acts.</b></p><ul><li><b>In the dynamics.</b> An external force changes it as $\\hbar\\dot\\vk=\\mathbf F$ (<a class=\"xr\" href=\"#b/sec:hkdot\">§9.5</a>), like momentum. The force from the lattice is already inside $E_n(\\vk)$. </li><li><b>In collisions.</b> Electron–phonon, phonon–phonon and neutron–crystal collisions conserve crystal momentum up to $\\hbar\\vG$ (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>). The crystal as a whole absorbs $\\hbar\\vG$. </li></ul>",
"secs": [
"sec:blochconseq"
],
"secn": [
"7.5"
],
"figs": []
},
{
"id": "7.13",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochreciprocal\">§7.6</a> Proof in reciprocal space",
"k": "D",
"s": true,
"q": "<p>Derive the central equation: expansions, substitution, relabelling, collection.</p>",
"a": "<p><b>(1) Expansions.</b> The potential is periodic, so it contains only reciprocal-lattice vectors. The wave function is not periodic, so it is expanded on <em>all</em> the plane waves allowed by Born–von Karman: </p><div class=\"dm\">$$ V(\\vr)=\\sum_{\\vG}V_{\\vG}\\ee^{\\ii\\vG\\cdot\\vr},\\qquad\\psi(\\vr)=\\sum_{\\vk}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\qquad(7.11). $$</div><p><b>(2) Substitute</b> into $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi=E\\psi$, using $\\nabla^2\\ee^{\\ii\\vk\\cdot\\vr}=-k^2\\ee^{\\ii\\vk\\cdot\\vr}$: </p><div class=\"dm\">$$ \\sum_{\\vk}\\frac{\\hbar^2k^2}{2m}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}+\\sum_{\\vG}\\sum_{\\vk'}V_{\\vG}C_{\\vk'}\\ee^{\\ii(\\vk'+\\vG)\\cdot\\vr}=E\\sum_{\\vk}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\qquad(7.12). $$</div><p><b>(3) Relabel.</b> The double sum contains plane waves with wave vector $\\vk'+\\vG$. Call it $\\vk$, so $\\vk'=\\vk-\\vG$. This is only a renaming of the summation variable: for fixed $\\vG$, $\\vk'$ and $\\vk=\\vk'+\\vG$ run over the same set of allowed vectors. </p><div class=\"dm\">$$ \\sum_{\\vG}\\sum_{\\vk'}V_{\\vG}C_{\\vk'}\\ee^{\\ii(\\vk'+\\vG)\\cdot\\vr}=\\sum_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\sum_{\\vG}V_{\\vG}C_{\\vk-\\vG}. $$</div><p><b>(4) Collect.</b> Every term is now $\\sum_{\\vk}(\\dots)\\ee^{\\ii\\vk\\cdot\\vr}$. Plane waves with different $\\vk$ are linearly independent, so each coefficient must vanish: </p><div class=\"dm\">$$ \\Bigl(\\frac{\\hbar^2k^2}{2m}-E\\Bigr)C_{\\vk}+\\sum_{\\vG}V_{\\vG}C_{\\vk-\\vG}=0\\qquad\\text{for every }\\vk\\qquad(7.13). $$</div><p> This is the Schrödinger equation in reciprocal space: an infinite set of linear algebraic equations.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Expansions.</b> The potential is periodic, so it contains only reciprocal-lattice vectors. The wave function is not periodic, so it is expanded on <em>all</em> the plane waves allowed by Born–von Karman: </p><div class=\"dm\">$$ V(\\vr)=\\sum_{\\vG}V_{\\vG}\\ee^{\\ii\\vG\\cdot\\vr},\\qquad\\psi(\\vr)=\\sum_{\\vk}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\qquad(7.11). $$</div>",
"<p><b>Substitute</b> into $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi=E\\psi$, using $\\nabla^2\\ee^{\\ii\\vk\\cdot\\vr}=-k^2\\ee^{\\ii\\vk\\cdot\\vr}$: </p><div class=\"dm\">$$ \\sum_{\\vk}\\frac{\\hbar^2k^2}{2m}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}+\\sum_{\\vG}\\sum_{\\vk'}V_{\\vG}C_{\\vk'}\\ee^{\\ii(\\vk'+\\vG)\\cdot\\vr}=E\\sum_{\\vk}C_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\qquad(7.12). $$</div>",
"<p><b>Relabel.</b> The double sum contains plane waves with wave vector $\\vk'+\\vG$. Call it $\\vk$, so $\\vk'=\\vk-\\vG$. This is only a renaming of the summation variable: for fixed $\\vG$, $\\vk'$ and $\\vk=\\vk'+\\vG$ run over the same set of allowed vectors. </p><div class=\"dm\">$$ \\sum_{\\vG}\\sum_{\\vk'}V_{\\vG}C_{\\vk'}\\ee^{\\ii(\\vk'+\\vG)\\cdot\\vr}=\\sum_{\\vk}\\ee^{\\ii\\vk\\cdot\\vr}\\sum_{\\vG}V_{\\vG}C_{\\vk-\\vG}. $$</div>",
"<p><b>Collect.</b> Every term is now $\\sum_{\\vk}(\\dots)\\ee^{\\ii\\vk\\cdot\\vr}$. Plane waves with different $\\vk$ are linearly independent, so each coefficient must vanish: </p><div class=\"dm\">$$ \\Bigl(\\frac{\\hbar^2k^2}{2m}-E\\Bigr)C_{\\vk}+\\sum_{\\vG}V_{\\vG}C_{\\vk-\\vG}=0\\qquad\\text{for every }\\vk\\qquad(7.13). $$</div><p> This is the Schrödinger equation in reciprocal space: an infinite set of linear algebraic equations.</p>"
]
},
"secs": [
"sec:blochreciprocal"
],
"secn": [
"7.6"
],
"figs": []
},
{
"id": "7.14",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochreciprocal\">§7.6</a> Proof in reciprocal space",
"k": "D",
"s": true,
"q": "<p>From the central equation, get the Bloch theorem and the existence of bands.</p>",
"a": "<p><b>Free electrons</b> ($V_{\\vG}=0$). Each equation stands alone: $(\\hbar^2k^2/2m-E)C_{\\vk}=0$. The solutions are plane waves with $E=\\hbar^2k^2/2m$.</p><p><b>With a potential.</b></p><ul><li><a class=\"xr\" href=\"#b/eq:central\">(7.13)</a> couples $C_{\\vk}$ only to the $C_{\\vk-\\vG}$, that is to wave vectors differing from $\\vk$ by a reciprocal-lattice vector. </li><li>So the infinite system splits into <em>independent sets</em>, one for each $\\vk$ in the first zone, containing the waves $\\vk,\\vk-\\vG_1,\\vk-\\vG_2,\\dots$ </li><li>Each set is a homogeneous linear system. Non-trivial solutions require its determinant to vanish, which gives a discrete set of energies $E_n(\\vk)$: the <b>bands</b>. </li></ul><p><b>Bloch form.</b> The solution for a given $\\vk$ contains only those waves: </p><div class=\"dm\">$$ \\psi_{n\\vk}=\\sum_{\\vG}C_{n,\\vk-\\vG}\\ee^{\\ii(\\vk-\\vG)\\cdot\\vr}=\\ee^{\\ii\\vk\\cdot\\vr}\\underbrace{\\sum_{\\vG}C_{n,\\vk-\\vG}\\ee^{-\\ii\\vG\\cdot\\vr}}_{u_{n\\vk}(\\vr)}\\qquad(7.14). $$</div><p> The sum in brackets is periodic, because $\\ee^{-\\ii\\vG\\cdot(\\vr+\\vR)}=\\ee^{-\\ii\\vG\\cdot\\vr}$. This is again the Bloch theorem. $\\blacksquare$</p><p><b>Bonus.</b> This shows which plane waves a Bloch state contains, $\\vk-\\vG$, and with what weights. Keeping only two of them gives the nearly-free-electron gap.</p>",
"secs": [
"sec:blochreciprocal"
],
"secn": [
"7.6"
],
"figs": []
},
{
"id": "7.15",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "<a class=\"xr\" href=\"#b/sec:blochreciprocal\">§7.6</a> Proof in reciprocal space",
"k": "C",
"s": false,
"q": "<p>Why do phonons have $3p$ branches while electrons have infinitely many bands?</p>",
"a": "<p><b>Phonons.</b> The displacements exist only at the atoms. With $p$ atoms per cell and three directions there are $3p$ unknowns per cell. The equations of motion for a given $\\vq$ form a $3p\\times3p$ eigenvalue problem, hence $3p$ branches (<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a>).</p><p><b>Electrons.</b> The wave function is defined at <em>every point</em> of space, a continuum. Its expansion contains infinitely many $\\vG$, so the central-equation system for a given $\\vk$ is infinite, and there are infinitely many bands. Equivalently, the equation for $u$ in one cell, like a string, has infinitely many modes.</p>",
"secs": [
"sec:blochreciprocal"
],
"secn": [
"7.6"
],
"figs": []
},
{
"id": "7.16",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Compare the two proofs: what does each use, and what does each give beyond the theorem?</p>",
"a": "<p><b>Real space.</b></p><ul><li>Uses <em>only symmetry</em>: translations commute with $\\Ham$ and with each other, the eigenvalues multiply and have modulus 1, and $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$. </li><li>It never uses the form of $V$. </li><li>Beyond the theorem, it gives the labels $\\ee^{\\ii\\vk\\cdot\\vR}$ and, with Born–von Karman, the counting of states. </li></ul><p><b>Reciprocal space.</b></p><ul><li>Uses the Fourier series of the periodic $V$ on the reciprocal lattice (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:reciprocal\">3</a>). </li><li>Beyond the theorem, it shows which plane waves a state contains ($\\vk-\\vG$). </li><li>It turns the problem into linear algebra. </li><li>It is the starting point of the nearly-free-electron model: two coupled waves give the gap $2|V_{\\vG}|$ (<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>). </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "7.17",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The BvK counting “one $\\vk$ per $(2\\pi)^3/V$” is used in at least four later calculations. Which?</p>",
"a": "<ol><li><b>The Fermi sphere.</b> $2\\cdot\\frac{V}{(2\\pi)^3}\\cdot\\frac43\\pi\\kF^3=N$ gives $\\kF=(3\\pi^2n)^{1/3}$ <a class=\"xr\" href=\"#b/eq:kF\">(8.16)</a>. </li><li><b>The electron density of states.</b> Counting points in a shell gives $g(E)\\propto\\sqrt E$ in 3D <a class=\"xr\" href=\"#b/eq:dos3d\">(8.20)</a>, and similarly in 1D and 2D. </li><li><b>Jellium.</b> The Hartree–Fock sum becomes an integral, $\\frac1V\\sum_{\\vk}\\to\\int\\dd^3k/(2\\pi)^3$ (<a class=\"xr\" href=\"#b/sec:jellium\">§6.8</a>). </li><li><b>Phonons.</b> There are $N$ allowed $\\vq$ per branch <a class=\"xr\" href=\"#b/eq:allowedq\">(10.19)</a>, the phonon DOS follows, and the Debye sphere containing $N$ points fixes $q_D$ <a class=\"xr\" href=\"#b/eq:qD\">(11.10)</a>. </li></ol><p><b>Same rule every time,</b> for electrons and phonons alike, because both are Bloch waves on the same lattice.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "7.18",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “The Bloch theorem and its consequences”. Plan in five points.</p>",
"a": "<ol><li><b>Starting point.</b> After Born–Oppenheimer and mean field, one electron in a periodic potential, $V(\\vr+\\vR)=V(\\vr)$. </li><li><b>Heuristic argument.</b> $|\\psi|^2$ periodic, so only a phase $\\ee^{\\ii kma}$ between cells. The two forms and their equivalence. Sketch a Bloch wave. </li><li><b>Real-space proof.</b> The six steps with $\\hat T_{\\vR}$. </li><li><b>Consequences.</b><ul><li>$\\vk$ modulo $\\vG$, so $E(\\vk+\\vG)=E(\\vk)$ and the 1BZ is enough. </li><li>Born–von Karman: $N$ values of $\\vk$, $2N$ electrons per band. </li><li>The band index from <a class=\"xr\" href=\"#b/eq:ueq\">(7.9)</a>. </li><li>The velocity $\\frac1\\hbar\\nabla_{\\vk}E$, and no resistance in a perfect crystal. </li><li>Crystal momentum is not momentum. </li></ul></li><li><b>The two limits.</b> Weak potential leads to nearly free electrons and gaps at the zone boundary. Strong potential leads to tight binding and bands from atomic levels (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>). </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Starting point.</b> After Born–Oppenheimer and mean field, one electron in a periodic potential, $V(\\vr+\\vR)=V(\\vr)$.</p>",
"<p><b>Heuristic argument.</b> $|\\psi|^2$ periodic, so only a phase $\\ee^{\\ii kma}$ between cells. The two forms and their equivalence. Sketch a Bloch wave.</p>",
"<p><b>Real-space proof.</b> The six steps with $\\hat T_{\\vR}$.</p>",
"<p><b>Consequences.</b></p><ul><li>$\\vk$ modulo $\\vG$, so $E(\\vk+\\vG)=E(\\vk)$ and the 1BZ is enough. </li><li>Born–von Karman: $N$ values of $\\vk$, $2N$ electrons per band. </li><li>The band index from <a class=\"xr\" href=\"#b/eq:ueq\">(7.9)</a>. </li><li>The velocity $\\frac1\\hbar\\nabla_{\\vk}E$, and no resistance in a perfect crystal. </li><li>Crystal momentum is not momentum. </li></ul>",
"<p><b>The two limits.</b> Weak potential leads to nearly free electrons and gaps at the zone boundary. Strong potential leads to tight binding and bands from atomic levels (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>).</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "7.19",
"t": "bloch",
"ch": "7",
"chap": "One electron in a periodic potential: the Bloch theorem",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q41, Q43, Q44: the core of each.</p>",
"a": "<p><b>Q41 (interpretation).</b> $|\\psi|^2$ periodic implies a phase factor; the two forms; weak potential (modulated plane waves) and strong potential (phased atomic orbitals); the analogy with lattice waves, since Bloch follows from symmetry alone.</p><p><b>Q43 (reciprocal-space proof).</b> The expansions of $V$ (only $\\vG$) and $\\psi$ (all $\\vk$); substitute; relabel $\\vk'=\\vk-\\vG$; independence of plane waves gives the central equation; independent sets per $\\vk$; the Bloch form <a class=\"xr\" href=\"#b/eq:blochfromcentral\">(7.14)</a>.</p><p><b>Q44 (periodicity in $k$-space).</b> $\\psi_{\\vk+\\vG}=\\psi_{\\vk}$ and $E(\\vk+\\vG)=E(\\vk)$ (both forms); the 1BZ; Born–von Karman and $N$ states per band; the band index; the velocity; crystal momentum.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "8.1",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:emptylattice\">§8.1</a> The empty lattice",
"k": "S",
"s": false,
"q": "<p>Name the three zone schemes and write the free-electron branches in the reduced scheme in 1D. Why is this not trivial?</p>",
"a": "<p><b>Setup.</b> Let $V\\to0$ but remember there is a lattice. The energies are free-electron ones, $E=\\hbar^2k^2/2m$. By Bloch, $\\vk$ is defined only up to a $\\vG$, so the same parabola must appear around every reciprocal-lattice point.</p><p><b>Three equivalent drawings</b> (<a class=\"xr\" href=\"#b/fig:emptylattice\">Fig.&nbsp;8.1</a>).</p><ul><li><b>Extended zone:</b> one parabola, each piece drawn in its own zone. </li><li><b>Periodic zone:</b> the parabola repeated around every $G$. </li><li><b>Reduced zone:</b> all branches folded into the first Brillouin zone, </p><div class=\"dm\">$$ E=\\frac{\\hbar^2}{2m}\\Bigl(k-n\\frac{2\\pi}{a}\\Bigr)^2,\\qquad n=0,\\pm1,\\pm2,\\dots $$</div><p> </li></ul><p>For each $k$ in the zone there are now many energies, so there are many bands.</p><p><b>Why it is not trivial.</b> The folded branches cross at $k=0$ and $k=\\pm\\pi/a$. These crossings are exactly where a weak potential will open gaps. The empty lattice shows <em>where</em> the gaps will be before any calculation.</p>",
"secs": [
"sec:emptylattice"
],
"secn": [
"8.1"
],
"figs": [
"fig:emptylattice"
]
},
{
"id": "8.2",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "S",
"s": true,
"q": "<p>Give the physical picture of the gap at $k=\\pi/a$, without equations except the two standing waves.</p>",
"a": "<p><b>(1) Most $k$.</b> Switch on a weak periodic potential. For most $k$ nothing much happens: the electron wave travels almost undisturbed.</p><p><b>(2) The zone edge.</b> At $k=\\pm\\pi/a$ the wavelength is $\\lambda=2\\pi/k=2a$. Bragg's condition is satisfied with $d=a$ and $\\theta=90^\\circ$, so the wave is reflected straight back.</p><p><b>(3) Standing waves.</b> The reflected wave $\\ee^{-\\ii\\pi x/a}$ has the same energy as the incident $\\ee^{\\ii\\pi x/a}$. The stationary states are their combinations: </p><div class=\"dm\">$$ \\begin{gathered}\\psi_-\\propto\\ee^{\\ii\\pi x/a}+\\ee^{-\\ii\\pi x/a}=2\\cos\\frac{\\pi x}{a},\\\\\\psi_+\\propto\\ee^{\\ii\\pi x/a}-\\ee^{-\\ii\\pi x/a}=2\\ii\\sin\\frac{\\pi x}{a}\\qquad(8.1).\\end{gathered} $$</div><p><b>(4) Different charge distributions</b> (<a class=\"xr\" href=\"#b/fig:standing\">Fig.&nbsp;8.2</a>).</p><ul><li>$|\\psi_-|^2\\propto\\cos^2(\\pi x/a)$ has its maximum <em>on the ions</em>. </li><li>$|\\psi_+|^2\\propto\\sin^2(\\pi x/a)$ has its maximum <em>between</em> them. </li></ul><p><b>(5) Different energies.</b> The ions are positive, so the electron's potential energy is lowest on the ions. $\\psi_-$ piles charge where the potential energy is lowest, so its energy is <em>below</em> the free value. $\\psi_+$ puts the charge between the ions, so its energy is <em>above</em>.</p><p><b>(6) Conclusion.</b> The same $k$ has two different energies, with nothing in between: a <b>gap</b> opens at the zone boundary. A travelling wave plotted for comparison would have uniform density and the free energy.</p>",
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:standing",
"fig:nfe"
]
},
{
"id": "8.3",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "D",
"s": true,
"q": "<p>From the central equation, set up the two-wave system near $k=\\pi/a$ and derive $E_\\pm(k)$ and the gap. Justify each approximation.</p>",
"a": "<p><b>(1) Notation.</b> 1D, with $G$ multiples of $G_1=2\\pi/a$, and $\\lambda_k\\equiv\\hbar^2k^2/2m$ the free energy.</p><p><b>(2) Which coefficients matter.</b> Solve <a class=\"xr\" href=\"#b/eq:central\">(7.13)</a> for $C_k$: </p><div class=\"dm\">$$ C_k=\\frac{-\\sum_GV_GC_{k-G}}{\\lambda_k-E}. $$</div><p> For a weak potential the numerator is small, so $C_k$ is large only where the denominator is small, that is where $E\\approx\\lambda_k$.</p><p><b>(3) Two-wave approximation.</b> Near $k=\\pi/a$ two plane waves have almost the same free energy: $k$ and $k-G_1$. At the edge $k-G_1=-\\pi/a$, and $\\lambda_{\\pi/a}=\\lambda_{-\\pi/a}$. Keep only $C_k$ and $C_{k-G_1}$. All other waves are far in energy and give small corrections, second order in $V$. Set $V_0=0$, since a constant only shifts all energies.</p><p><b>(4) The two equations.</b> Write the central equation for $k$ and for $k-G_1$: </p><div class=\"dm\">$$ \\begin{cases} (\\lambda_k-E)C_k+V_{G_1}C_{k-G_1}=0,\\\\ V_{-G_1}C_k+(\\lambda_{k-G_1}-E)C_{k-G_1}=0 \\end{cases}\\qquad(8.2). $$</div><p> In the first line the coupling is the term with $G=G_1$. In the second it is $G=-G_1$, since $(k-G_1)-(-G_1)=k$. For a real potential $V_{-G}=V_G^*$.</p><p><b>(5) Determinant.</b> A non-zero solution requires </p><div class=\"dm\">$$ (\\lambda_k-E)(\\lambda_{k-G_1}-E)-|V_{G_1}|^2=0, $$</div><p> a quadratic in $E$ with solutions </p><div class=\"dm\">$$ E_\\pm(k)=\\frac{\\lambda_k+\\lambda_{k-G_1}}{2}\\pm\\sqrt{\\Bigl(\\frac{\\lambda_k-\\lambda_{k-G_1}}{2}\\Bigr)^2+|V_{G_1}|^2}\\qquad(8.3). $$</div><p><b>(6) Gap.</b> At the zone boundary $\\lambda_k=\\lambda_{k-G_1}$, so the square root is just $|V_{G_1}|$: </p><div class=\"dm\">$$ E_+-E_-=2|V_{G_1}|\\qquad(8.4). $$</div><p> The gap is twice the Fourier component of the potential with the $\\vG$ that connects the two degenerate waves.</p><p><b>(7) Far from the edge.</b> When $|\\lambda_k-\\lambda_{k-G_1}|\\gg|V|$, the square root tends to $|\\lambda_k-\\lambda_{k-G_1}|/2$ and $E_\\pm$ go back to the free parabolas. The potential matters only near the Bragg planes.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Notation.</b> 1D, with $G$ multiples of $G_1=2\\pi/a$, and $\\lambda_k\\equiv\\hbar^2k^2/2m$ the free energy.</p>",
"<p><b>Which coefficients matter.</b> Solve <a class=\"xr\" href=\"#b/eq:central\">(7.13)</a> for $C_k$: </p><div class=\"dm\">$$ C_k=\\frac{-\\sum_GV_GC_{k-G}}{\\lambda_k-E}. $$</div><p> For a weak potential the numerator is small, so $C_k$ is large only where the denominator is small, that is where $E\\approx\\lambda_k$.</p>",
"<p><b>Two-wave approximation.</b> Near $k=\\pi/a$ two plane waves have almost the same free energy: $k$ and $k-G_1$. At the edge $k-G_1=-\\pi/a$, and $\\lambda_{\\pi/a}=\\lambda_{-\\pi/a}$. Keep only $C_k$ and $C_{k-G_1}$. All other waves are far in energy and give small corrections, second order in $V$. Set $V_0=0$, since a constant only shifts all energies.</p>",
"<p><b>The two equations.</b> Write the central equation for $k$ and for $k-G_1$: </p><div class=\"dm\">$$ \\begin{cases} (\\lambda_k-E)C_k+V_{G_1}C_{k-G_1}=0,\\\\ V_{-G_1}C_k+(\\lambda_{k-G_1}-E)C_{k-G_1}=0 \\end{cases}\\qquad(8.2). $$</div><p> In the first line the coupling is the term with $G=G_1$. In the second it is $G=-G_1$, since $(k-G_1)-(-G_1)=k$. For a real potential $V_{-G}=V_G^*$.</p>",
"<p><b>Determinant.</b> A non-zero solution requires </p><div class=\"dm\">$$ (\\lambda_k-E)(\\lambda_{k-G_1}-E)-|V_{G_1}|^2=0, $$</div><p> a quadratic in $E$ with solutions </p><div class=\"dm\">$$ E_\\pm(k)=\\frac{\\lambda_k+\\lambda_{k-G_1}}{2}\\pm\\sqrt{\\Bigl(\\frac{\\lambda_k-\\lambda_{k-G_1}}{2}\\Bigr)^2+|V_{G_1}|^2}\\qquad(8.3). $$</div>",
"<p><b>Gap.</b> At the zone boundary $\\lambda_k=\\lambda_{k-G_1}$, so the square root is just $|V_{G_1}|$: </p><div class=\"dm\">$$ E_+-E_-=2|V_{G_1}|\\qquad(8.4). $$</div><p> The gap is twice the Fourier component of the potential with the $\\vG$ that connects the two degenerate waves.</p>",
"<p><b>Far from the edge.</b> When $|\\lambda_k-\\lambda_{k-G_1}|\\gg|V|$, the square root tends to $|\\lambda_k-\\lambda_{k-G_1}|/2$ and $E_\\pm$ go back to the free parabolas. The potential matters only near the Bragg planes.</p>"
]
},
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:standing",
"fig:nfe"
]
},
{
"id": "8.4",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "D",
"s": true,
"q": "<p>Find the wave functions at the gap edges from the two-wave system. Why is $V_{G_1}&lt;0$, and which state is lower?</p>",
"a": "<p><b>(1) Ratio of coefficients.</b> At $k=\\pi/a$, write $\\lambda=\\lambda_k=\\lambda_{k-G_1}$ and $E=\\lambda\\mp|V_{G_1}|$. The first line of <a class=\"xr\" href=\"#b/eq:twowave\">(8.2)</a> gives </p><div class=\"dm\">$$ \\pm|V_{G_1}|C_k+V_{G_1}C_{k-G_1}=0\\quad\\Longrightarrow\\quad\\frac{C_{k-G_1}}{C_k}=\\mp\\frac{|V_{G_1}|}{V_{G_1}}. $$</div><p><b>(2) Sign of $V_{G_1}$.</b> Put an ion at $x=0$. Then </p><div class=\"dm\">$$ V_{G_1}=\\frac1a\\int V(x)\\ee^{-\\ii G_1x}\\dd x=\\frac1a\\int V(x)\\cos(G_1x)\\dd x $$</div><p> for a symmetric potential. The integral is dominated by the region near the ion, where $V$ is most negative and $\\cos\\approx1$. So $V_{G_1}&lt;0$, and $|V_{G_1}|/V_{G_1}=-1$.</p><p><b>(3) The two states.</b></p><ul><li>Lower energy $E_-=\\lambda-|V_{G_1}|$: $C_{k-G_1}=C_k$, so $\\psi_-\\propto\\ee^{\\ii\\pi x/a}+\\ee^{-\\ii\\pi x/a}\\propto\\cos(\\pi x/a)$, with charge on the ions. </li><li>Higher energy $E_+=\\lambda+|V_{G_1}|$: $C_{k-G_1}=-C_k$, so $\\psi_+\\propto\\sin(\\pi x/a)$, with charge between the ions. </li></ul><p>This is exactly the physical picture.</p><p><b>(4) Standing waves.</b> They do not travel: equal amplitudes of $+k$ and $-k$ mean zero velocity, consistent with $\\dd E/\\dd k=0$ at the edge.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Ratio of coefficients.</b> At $k=\\pi/a$, write $\\lambda=\\lambda_k=\\lambda_{k-G_1}$ and $E=\\lambda\\mp|V_{G_1}|$. The first line of <a class=\"xr\" href=\"#b/eq:twowave\">(8.2)</a> gives </p><div class=\"dm\">$$ \\pm|V_{G_1}|C_k+V_{G_1}C_{k-G_1}=0\\quad\\Longrightarrow\\quad\\frac{C_{k-G_1}}{C_k}=\\mp\\frac{|V_{G_1}|}{V_{G_1}}. $$</div>",
"<p><b>Sign of $V_{G_1}$.</b> Put an ion at $x=0$. Then </p><div class=\"dm\">$$ V_{G_1}=\\frac1a\\int V(x)\\ee^{-\\ii G_1x}\\dd x=\\frac1a\\int V(x)\\cos(G_1x)\\dd x $$</div><p> for a symmetric potential. The integral is dominated by the region near the ion, where $V$ is most negative and $\\cos\\approx1$. So $V_{G_1}&lt;0$, and $|V_{G_1}|/V_{G_1}=-1$.</p>",
"<p><b>The two states.</b></p><ul><li>Lower energy $E_-=\\lambda-|V_{G_1}|$: $C_{k-G_1}=C_k$, so $\\psi_-\\propto\\ee^{\\ii\\pi x/a}+\\ee^{-\\ii\\pi x/a}\\propto\\cos(\\pi x/a)$, with charge on the ions. </li><li>Higher energy $E_+=\\lambda+|V_{G_1}|$: $C_{k-G_1}=-C_k$, so $\\psi_+\\propto\\sin(\\pi x/a)$, with charge between the ions. </li></ul><p>This is exactly the physical picture.</p>",
"<p><b>Standing waves.</b> They do not travel: equal amplitudes of $+k$ and $-k$ mean zero velocity, consistent with $\\dd E/\\dd k=0$ at the edge.</p>"
]
},
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:standing",
"fig:nfe"
]
},
{
"id": "8.5",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "D",
"s": false,
"q": "<p>Expand $E_\\pm$ near the zone edge, $k=\\pi/a+\\delta$. What do you learn about slope and effective mass?</p>",
"a": "<p><b>(1) Free energies near the edge.</b> With $\\lambda\\equiv\\lambda_{\\pi/a}=\\hbar^2\\pi^2/(2ma^2)$: </p><div class=\"dm\">$$ \\lambda_k=\\lambda+\\frac{\\hbar^2}{2m}\\Bigl(\\frac{2\\pi\\delta}{a}+\\delta^2\\Bigr),\\qquad\\lambda_{k-G_1}=\\lambda+\\frac{\\hbar^2}{2m}\\Bigl(-\\frac{2\\pi\\delta}{a}+\\delta^2\\Bigr). $$</div><p> Their average is $\\lambda+\\hbar^2\\delta^2/2m$. Their half-difference is $\\hbar^2\\pi\\delta/(ma)$, and its square equals $\\frac{\\hbar^2\\delta^2}{2m}\\cdot4\\lambda$.</p><p><b>(2) Expand the root</b> for small $\\delta$: $\\sqrt{x^2+|V|^2}\\approx|V|+x^2/(2|V|)$. So </p><div class=\"dm\">$$ E_\\pm\\approx\\lambda\\pm|V_{G_1}|+\\frac{\\hbar^2\\delta^2}{2m}\\Bigl(1\\pm\\frac{2\\lambda}{|V_{G_1}|}\\Bigr)\\qquad(8.5). $$</div><p><b>(3) What we learn.</b></p><ul><li>No term linear in $\\delta$: the bands have <b>zero slope</b> at the zone boundary. </li><li>They are parabolas with an <b>effective mass</b> $m^*=m/(1\\pm2\\lambda/|V_{G_1}|)$. </li><li>Usually $2\\lambda\\gg|V_{G_1}|$, so $|m^*|\\ll m$: small gaps make light electrons, which is important in semiconductors (<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a>). </li><li>For the lower band $m^*&lt;0$: near the top of a band an electron accelerates <em>backwards</em> under a force. This leads to holes. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>Free energies near the edge.</b> With $\\lambda\\equiv\\lambda_{\\pi/a}=\\hbar^2\\pi^2/(2ma^2)$: </p><div class=\"dm\">$$ \\lambda_k=\\lambda+\\frac{\\hbar^2}{2m}\\Bigl(\\frac{2\\pi\\delta}{a}+\\delta^2\\Bigr),\\qquad\\lambda_{k-G_1}=\\lambda+\\frac{\\hbar^2}{2m}\\Bigl(-\\frac{2\\pi\\delta}{a}+\\delta^2\\Bigr). $$</div><p> Their average is $\\lambda+\\hbar^2\\delta^2/2m$. Their half-difference is $\\hbar^2\\pi\\delta/(ma)$, and its square equals $\\frac{\\hbar^2\\delta^2}{2m}\\cdot4\\lambda$.</p>",
"<p><b>Expand the root</b> for small $\\delta$: $\\sqrt{x^2+|V|^2}\\approx|V|+x^2/(2|V|)$. So </p><div class=\"dm\">$$ E_\\pm\\approx\\lambda\\pm|V_{G_1}|+\\frac{\\hbar^2\\delta^2}{2m}\\Bigl(1\\pm\\frac{2\\lambda}{|V_{G_1}|}\\Bigr)\\qquad(8.5). $$</div>",
"<p><b>What we learn.</b></p><ul><li>No term linear in $\\delta$: the bands have <b>zero slope</b> at the zone boundary. </li><li>They are parabolas with an <b>effective mass</b> $m^*=m/(1\\pm2\\lambda/|V_{G_1}|)$. </li><li>Usually $2\\lambda\\gg|V_{G_1}|$, so $|m^*|\\ll m$: small gaps make light electrons, which is important in semiconductors (<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a>). </li><li>For the lower band $m^*&lt;0$: near the top of a band an electron accelerates <em>backwards</em> under a force. This leads to holes. </li></ul>"
]
},
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:standing",
"fig:nfe"
]
},
{
"id": "8.6",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "C",
"s": false,
"q": "<p>Where else do gaps open in 1D, and in 3D? Why can a 3D solid be a metal when a 1D argument predicts an insulator?</p>",
"a": "<p><b>1D.</b> Gaps open at every $k=n\\pi/a$. At $k=0$, between bands 2 and 3, the degenerate waves are $\\ee^{\\pm\\ii G_1x}$, coupled by $G_2=2G_1$, so the gap is $2|V_{G_2}|$. In the reduced scheme the gaps alternate between the zone edge and $k=0$ (<a class=\"xr\" href=\"#b/fig:nfe\">Fig.&nbsp;8.3</a>).</p><p><b>3D.</b> Two waves $\\vk$ and $\\vk-\\vG$ are degenerate when $|\\vk|=|\\vk-\\vG|$. This is the Bragg-plane condition <a class=\"xr\" href=\"#b/eq:braggplane\">(4.5)</a>, so gaps open on all the Bragg planes, the faces of the Brillouin zones.</p><p><b>Metal or insulator.</b> Along different directions the zone faces are at different distances, so the gaps lie at different energies. The bottom of band 2 in one direction can be <em>lower</em> than the top of band 1 in another. Then there is no energy that lies in a gap for all directions: the bands overlap and the solid is a metal. This is how divalent elements are metals (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>).</p>",
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:nfe"
]
},
{
"id": "8.7",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>–<a class=\"xr\" href=\"#b/sec:gapdiffraction\">§8.3</a> Nearly free electrons",
"k": "S",
"s": true,
"q": "<p>Explain why “the gap is a diffraction effect” using the von Laue condition for an electron with $k=\\pi/a$.</p>",
"a": "<p><b>Von Laue for electrons.</b> The condition applies to electron waves inside the crystal: the lattice can scatter $k$ into $k'=k+G$.</p><p><b>The options.</b></p><ul><li>$G=0$: the same wave. </li><li>$G=+2\\pi/a$: $k'=3\\pi/a$, far away in energy, so negligible. </li><li>$G=-2\\pi/a$: $k'=-\\pi/a$, with the <em>same</em> energy. The electron is diffracted backwards. </li></ul><p><b>Result.</b> At the zone boundary the electron is Bragg-reflected, and the stationary states are $\\ee^{\\ii\\pi x/a}\\pm\\ee^{-\\ii\\pi x/a}$.</p><p><b>The deep point.</b> Band gaps are the electron analogue of X-ray diffraction peaks: both appear when $\\vk$ lies on a Bragg plane. This is the deepest reason why the reciprocal lattice controls the electron states. The size of the gap, $2|V_G|$, plays the role of the structure factor: it is the Fourier component of the potential the electron scatters from.</p>",
"secs": [
"sec:nfe",
"sec:gapdiffraction"
],
"secn": [
"8.2",
"8.3"
],
"figs": [
"fig:standing",
"fig:nfe"
]
},
{
"id": "8.8",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "S",
"s": true,
"q": "<p>Set up the tight-binding model: what is $\\Delta U$, what is the trial function, and why is it a Bloch function?</p>",
"a": "<p><b>Start from atoms.</b> The orbitals and energies of an isolated atom are known: $\\Ham_{\\mathrm{at}}\\ket\\phi=E_s\\ket\\phi$ <a class=\"xr\" href=\"#b/eq:atomic\">(8.6)</a>. Bring the atoms together on a Bravais lattice, one atom per cell and one $s$ orbital per atom.</p><p><b>Crystal Hamiltonian.</b> </p><div class=\"dm\">$$ \\Ham_{\\mathrm{cr}}=\\Ham_{\\mathrm{at}}+\\Delta U(\\vr)\\qquad(8.7). $$</div><p> $\\Delta U$ contains the potentials of all the <em>other</em> ions. It is negative (attractive) near the neighbouring sites and small near the atom at the origin, whose own well is already in $\\Ham_{\\mathrm{at}}$.</p><p><b>Trial function</b> (LCAO in chemistry). A combination of the orbital on every site, with the Bloch phases: </p><div class=\"dm\">$$ \\psi_{\\vk}(\\vr)=\\sum_{\\vR}\\ee^{\\ii\\vk\\cdot\\vR}\\phi(\\vr-\\vR)\\qquad(8.8). $$</div><p><b>Bloch check.</b> </p><div class=\"dm\">$$ \\begin{gathered}\\psi_{\\vk}(\\vr+\\vR)=\\sum_{\\vR'}\\ee^{\\ii\\vk\\cdot\\vR'}\\phi(\\vr-(\\vR'-\\vR))\\\\=\\ee^{\\ii\\vk\\cdot\\vR}\\sum_{\\vR'}\\ee^{\\ii\\vk\\cdot(\\vR'-\\vR)}\\phi(\\vr-(\\vR'-\\vR))=\\ee^{\\ii\\vk\\cdot\\vR}\\psi_{\\vk}(\\vr),\\end{gathered} $$</div><p> because $\\vR''=\\vR'-\\vR$ runs over the whole lattice as $\\vR'$ does.</p><p><b>Status.</b> It is a trial function, not an exact eigenstate. It is good when neighbouring orbitals overlap little.</p>",
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": [
"fig:tb",
"fig:tbfcc"
]
},
{
"id": "8.9",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "D",
"s": true,
"q": "<p>Derive the tight-binding energy: projection, nearest neighbours, the three integrals, the final result.</p>",
"a": "<p><b>(1) Project.</b> Multiply $\\Ham_{\\mathrm{cr}}\\psi=E(\\vk)\\psi$ by $\\phi^*$, the orbital at the origin, and integrate. Since $\\Ham_{\\mathrm{at}}$ is Hermitian and $\\Ham_{\\mathrm{at}}\\phi=E_s\\phi$, we have $\\bra\\phi\\Ham_{\\mathrm{at}}\\ket\\psi=E_s\\braket{\\phi}{\\psi}$. So </p><div class=\"dm\">$$ \\bra\\phi\\Delta U\\ket\\psi=\\bigl(E(\\vk)-E_s\\bigr)\\braket{\\phi}{\\psi}\\qquad(8.9). $$</div><p><b>(2) Insert $\\psi_{\\vk}$; keep the origin and the nearest neighbours.</b> Orbitals of more distant atoms barely overlap. All nearest neighbours are equivalent, so each integral has the same value for all of them: </p><div class=\"dm\">$$ \\braket{\\phi}{\\psi}=1+\\alpha\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.10), $$</div><div class=\"dm\">$$ \\bra\\phi\\Delta U\\ket\\psi=\\beta+\\gamma\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.11). $$</div><p><b>(3) The three integrals.</b></p><ul><li>$\\alpha=\\int\\phi^*(\\vr)\\phi(\\vr-\\vR)$: the <b>overlap</b> between neighbouring orbitals, smaller for atoms farther apart. </li><li>$\\beta=\\int\\Delta U|\\phi|^2$: the <b>shift</b> of the atomic level caused by the potential of the other ions. </li><li>$\\gamma=\\int\\phi^*(\\vr)\\Delta U(\\vr)\\phi(\\vr-\\vR)$: the <b>hopping</b> (transfer) integral, which lets the electron tunnel to the next atom. </li></ul><p><b>(4) Divide.</b> </p><div class=\"dm\">$$ E(\\vk)=E_s+\\frac{\\beta+\\gamma\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}}{1+\\alpha\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}}\\qquad(8.12). $$</div><p><b>(5) Simplify.</b> Tight binding works if $\\alpha\\ll1$, so the denominator is about 1. $\\Delta U&lt;0$, and $s$ orbitals are positive where they overlap, so $\\beta&lt;0$ and $\\gamma&lt;0$: </p><div class=\"dm\">$$ E(\\vk)=E_s-|\\beta|-|\\gamma|\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.13). $$</div><p><b>(6) The sum is real,</b> because nearest neighbours come in pairs $\\pm\\vR$: $\\ee^{\\ii\\vk\\cdot\\vR}+\\ee^{-\\ii\\vk\\cdot\\vR}=2\\cos(\\vk\\cdot\\vR)$. (Ashcroft–Mermin define $\\beta$ and $\\gamma$ with a minus sign so that they are positive; the physics is the same.)</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Project.</b> Multiply $\\Ham_{\\mathrm{cr}}\\psi=E(\\vk)\\psi$ by $\\phi^*$, the orbital at the origin, and integrate. Since $\\Ham_{\\mathrm{at}}$ is Hermitian and $\\Ham_{\\mathrm{at}}\\phi=E_s\\phi$, we have $\\bra\\phi\\Ham_{\\mathrm{at}}\\ket\\psi=E_s\\braket{\\phi}{\\psi}$. So </p><div class=\"dm\">$$ \\bra\\phi\\Delta U\\ket\\psi=\\bigl(E(\\vk)-E_s\\bigr)\\braket{\\phi}{\\psi}\\qquad(8.9). $$</div>",
"<p><b>Insert $\\psi_{\\vk}$; keep the origin and the nearest neighbours.</b> Orbitals of more distant atoms barely overlap. All nearest neighbours are equivalent, so each integral has the same value for all of them: </p><div class=\"dm\">$$ \\braket{\\phi}{\\psi}=1+\\alpha\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.10), $$</div><div class=\"dm\">$$ \\bra\\phi\\Delta U\\ket\\psi=\\beta+\\gamma\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.11). $$</div>",
"<p><b>The three integrals.</b></p><ul><li>$\\alpha=\\int\\phi^*(\\vr)\\phi(\\vr-\\vR)$: the <b>overlap</b> between neighbouring orbitals, smaller for atoms farther apart. </li><li>$\\beta=\\int\\Delta U|\\phi|^2$: the <b>shift</b> of the atomic level caused by the potential of the other ions. </li><li>$\\gamma=\\int\\phi^*(\\vr)\\Delta U(\\vr)\\phi(\\vr-\\vR)$: the <b>hopping</b> (transfer) integral, which lets the electron tunnel to the next atom. </li></ul>",
"<p><b>Divide.</b> </p><div class=\"dm\">$$ E(\\vk)=E_s+\\frac{\\beta+\\gamma\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}}{1+\\alpha\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}}\\qquad(8.12). $$</div>",
"<p><b>Simplify.</b> Tight binding works if $\\alpha\\ll1$, so the denominator is about 1. $\\Delta U&lt;0$, and $s$ orbitals are positive where they overlap, so $\\beta&lt;0$ and $\\gamma&lt;0$: </p><div class=\"dm\">$$ E(\\vk)=E_s-|\\beta|-|\\gamma|\\sum_{\\mathrm{nn}}\\ee^{\\ii\\vk\\cdot\\vR}\\qquad(8.13). $$</div>",
"<p><b>The sum is real,</b> because nearest neighbours come in pairs $\\pm\\vR$: $\\ee^{\\ii\\vk\\cdot\\vR}+\\ee^{-\\ii\\vk\\cdot\\vR}=2\\cos(\\vk\\cdot\\vR)$. (Ashcroft–Mermin define $\\beta$ and $\\gamma$ with a minus sign so that they are positive; the physics is the same.)</p>"
]
},
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": [
"fig:tb",
"fig:tbfcc"
]
},
{
"id": "8.10",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "C",
"s": false,
"q": "<p>Why is $\\Delta U$ small near the atom at the origin but $\\gamma\\neq0$?</p>",
"a": "<p><b>$\\Delta U$ near the origin.</b> The origin atom's own well is already in $\\Ham_{\\mathrm{at}}$. $\\Delta U$ is the sum of the <em>other</em> wells, which are far from the origin. So it is small there and strongly negative only near the neighbouring sites.</p><p><b>$\\gamma\\ne0$.</b> The integrand of $\\gamma$ is $\\phi^*(\\vr)\\Delta U(\\vr)\\phi(\\vr-\\vR)$. Near the neighbour at $\\vR$, $\\phi(\\vr-\\vR)$ is large, $\\Delta U$ is deep, and the tail of $\\phi(\\vr)$ is small but non-zero. Their product is what lets the electron hop.</p><p><b>Consequence.</b> $\\gamma$ is controlled by the overlap of the exponential tails of the orbitals, so it grows very rapidly as the atoms approach.</p>",
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": []
},
{
"id": "8.11",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "D",
"s": true,
"q": "<p>Compute the band for the 1D chain and for simple cubic, with their widths.</p>",
"a": "<p><b>1D chain.</b> Two neighbours at $\\pm a$: </p><div class=\"dm\">$$ \\begin{gathered}\\sum_{\\mathrm{nn}}\\ee^{\\ii kR}=\\ee^{\\ii ka}+\\ee^{-\\ii ka}=2\\cos ka\\quad\\Longrightarrow\\\\E(k)=E_s-|\\beta|-2|\\gamma|\\cos ka\\qquad(8.14).\\end{gathered} $$</div><p> The minimum is at $k=0$ ($\\cos=1$) and the maximum at $k=\\pm\\pi/a$ ($\\cos=-1$). The width is $4|\\gamma|$ (<a class=\"xr\" href=\"#b/fig:tb\">Fig.&nbsp;8.4</a>, left).</p><p><b>Simple cubic.</b> Six neighbours at $\\pm a\\hat{\\mathbf x}$, $\\pm a\\hat{\\mathbf y}$, $\\pm a\\hat{\\mathbf z}$: </p><div class=\"dm\">$$ E=E_s-|\\beta|-2|\\gamma|(\\cos k_xa+\\cos k_ya+\\cos k_za). $$</div><p> It runs from $-6|\\gamma|$ at $\\Gamma$ to $+6|\\gamma|$ at the corner $(\\pi/a,\\pi/a,\\pi/a)$, so the width is $12|\\gamma|$.</p><p><b>Rule.</b> The width is $2z|\\gamma|$ for $z$ nearest neighbours, in these simple lattices: more neighbours give a wider band.</p>",
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": [
"fig:tb",
"fig:tbfcc"
]
},
{
"id": "8.12",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "D",
"s": true,
"q": "<p>fcc (aluminium): derive the band from the 12 neighbours, then evaluate it along $[100]$ and $[110]$.</p>",
"a": "<p><b>(1) Neighbours.</b> 12 at $(\\pm\\frac a2,\\pm\\frac a2,0)$, $(\\pm\\frac a2,0,\\pm\\frac a2)$ and $(0,\\pm\\frac a2,\\pm\\frac a2)$.</p><p><b>(2) The four in the $xy$ plane.</b> </p><div class=\"dm\">$$ \\begin{gathered}\\ee^{\\ii(k_x+k_y)a/2}+\\ee^{-\\ii(k_x+k_y)a/2}+\\ee^{\\ii(k_x-k_y)a/2}+\\ee^{-\\ii(k_x-k_y)a/2}\\\\=2\\cos\\tfrac{(k_x+k_y)a}{2}+2\\cos\\tfrac{(k_x-k_y)a}{2}=4\\cos\\tfrac{k_xa}{2}\\cos\\tfrac{k_ya}{2},\\end{gathered} $$</div><p> using $\\cos(A+B)+\\cos(A-B)=2\\cos A\\cos B$.</p><p><b>(3) All three planes.</b> </p><div class=\"dm\">$$ \\begin{gathered}E(\\vk)=E_s-|\\beta|-4|\\gamma|\\Bigl[\\cos\\tfrac{k_xa}{2}\\cos\\tfrac{k_ya}{2}\\\\+\\cos\\tfrac{k_ya}{2}\\cos\\tfrac{k_za}{2}+\\cos\\tfrac{k_za}{2}\\cos\\tfrac{k_xa}{2}\\Bigr]\\qquad(8.15).\\end{gathered} $$</div><p><b>(4) Along $[100]$</b>, $\\Gamma\\to$ X, with $k_y=k_z=0$ and $k_x$ from 0 to $2\\pi/a$: </p><div class=\"dm\">$$ E-E_s+|\\beta|=-4|\\gamma|\\Bigl[2\\cos\\tfrac{k_xa}{2}+1\\Bigr]. $$</div><p> It goes from $-12|\\gamma|$ at $\\Gamma$ to $+4|\\gamma|$ at X, where $\\cos\\pi=-1$. Both ends have zero slope, because $\\sin$ vanishes at 0 and $\\pi$. The bandwidth is $16|\\gamma|$.</p><p><b>(5) Along $[110]$</b>, with $k_x=k_y=k$ and $k_z=0$: </p><div class=\"dm\">$$ E-E_s+|\\beta|=-4|\\gamma|\\Bigl[\\cos^2\\tfrac{ka}{2}+2\\cos\\tfrac{ka}{2}\\Bigr]. $$</div><p> It also goes from $-12|\\gamma|$ to $+4|\\gamma|$ at $(2\\pi/a,2\\pi/a,0)$, which is equivalent to X (they differ by a $\\vG$). The end values are the same, but the shape is different. On the way it crosses the zone boundary at K with <em>non-zero</em> slope (<a class=\"xr\" href=\"#b/fig:tbfcc\">Fig.&nbsp;8.5</a>).</p><p><b>Why it matters.</b> The K point lies on a hexagonal face that is not a mirror plane, so nothing forces zero slope there.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Neighbours.</b> 12 at $(\\pm\\frac a2,\\pm\\frac a2,0)$, $(\\pm\\frac a2,0,\\pm\\frac a2)$ and $(0,\\pm\\frac a2,\\pm\\frac a2)$.</p>",
"<p><b>The four in the $xy$ plane.</b> </p><div class=\"dm\">$$ \\begin{gathered}\\ee^{\\ii(k_x+k_y)a/2}+\\ee^{-\\ii(k_x+k_y)a/2}+\\ee^{\\ii(k_x-k_y)a/2}+\\ee^{-\\ii(k_x-k_y)a/2}\\\\=2\\cos\\tfrac{(k_x+k_y)a}{2}+2\\cos\\tfrac{(k_x-k_y)a}{2}=4\\cos\\tfrac{k_xa}{2}\\cos\\tfrac{k_ya}{2},\\end{gathered} $$</div><p> using $\\cos(A+B)+\\cos(A-B)=2\\cos A\\cos B$.</p>",
"<p><b>All three planes.</b> </p><div class=\"dm\">$$ \\begin{gathered}E(\\vk)=E_s-|\\beta|-4|\\gamma|\\Bigl[\\cos\\tfrac{k_xa}{2}\\cos\\tfrac{k_ya}{2}\\\\+\\cos\\tfrac{k_ya}{2}\\cos\\tfrac{k_za}{2}+\\cos\\tfrac{k_za}{2}\\cos\\tfrac{k_xa}{2}\\Bigr]\\qquad(8.15).\\end{gathered} $$</div>",
"<p><b>Along $[100]$</b>, $\\Gamma\\to$ X, with $k_y=k_z=0$ and $k_x$ from 0 to $2\\pi/a$: </p><div class=\"dm\">$$ E-E_s+|\\beta|=-4|\\gamma|\\Bigl[2\\cos\\tfrac{k_xa}{2}+1\\Bigr]. $$</div><p> It goes from $-12|\\gamma|$ at $\\Gamma$ to $+4|\\gamma|$ at X, where $\\cos\\pi=-1$. Both ends have zero slope, because $\\sin$ vanishes at 0 and $\\pi$. The bandwidth is $16|\\gamma|$.</p>",
"<p><b>Along $[110]$</b>, with $k_x=k_y=k$ and $k_z=0$: </p><div class=\"dm\">$$ E-E_s+|\\beta|=-4|\\gamma|\\Bigl[\\cos^2\\tfrac{ka}{2}+2\\cos\\tfrac{ka}{2}\\Bigr]. $$</div><p> It also goes from $-12|\\gamma|$ to $+4|\\gamma|$ at $(2\\pi/a,2\\pi/a,0)$, which is equivalent to X (they differ by a $\\vG$). The end values are the same, but the shape is different. On the way it crosses the zone boundary at K with <em>non-zero</em> slope (<a class=\"xr\" href=\"#b/fig:tbfcc\">Fig.&nbsp;8.5</a>).</p>"
]
},
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": [
"fig:tbfcc",
"fig:tb"
]
},
{
"id": "8.13",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "C",
"s": true,
"q": "<p>Describe band formation as atoms approach, and derive the effective mass at the bottom of the chain band.</p>",
"a": "<p><b>Band formation</b> (<a class=\"xr\" href=\"#b/fig:tb\">Fig.&nbsp;8.4</a>, right).</p><ul><li>With $N$ atoms, each atomic level splits into $N$ levels, one per allowed $\\vk$, forming a band. </li><li>Its width is $\\propto|\\gamma|$, which grows rapidly as the atoms approach, as the exponential tails overlap. </li><li>Deep core levels, with tiny orbitals, stay sharp. </li><li>The $d$ electrons of transition metals and the $f$ electrons of rare earths, with small orbitals, give <em>narrow</em> bands. </li><li>$s$ and $p$ valence electrons, with extended orbitals, give <em>wide</em> bands, close to free electrons. </li></ul><p><b>Effective mass at the bottom.</b> Expand <a class=\"xr\" href=\"#b/eq:tb1d\">(8.14)</a> near $k=0$ with $\\cos ka\\approx1-k^2a^2/2$: </p><div class=\"dm\">$$ E\\approx E_0+|\\gamma|a^2k^2,\\qquad E_0=E_s-|\\beta|-2|\\gamma|. $$</div><p> Compare with $\\hbar^2k^2/2m^*$: </p><div class=\"dm\">$$ m^*=\\frac{\\hbar^2}{2|\\gamma|a^2}. $$</div><p><b>Lesson.</b> Narrow bands (small $|\\gamma|$) mean heavy electrons. Near the top of the band, $\\cos ka\\approx-1+\\dots$, so $m^*$ is negative.</p>",
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": [
"fig:tb"
]
},
{
"id": "8.14",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a> Tight binding",
"k": "C",
"s": false,
"q": "<p>In what do the NFE and tight-binding models agree?</p>",
"a": "<p><b>Agreement.</b> Both give:</p><ul><li>bands periodic in $\\vk$, $E(\\vk+\\vG)=E(\\vk)$; </li><li>gaps between bands; </li><li>$N$ states per band, $2N$ with spin; </li><li>the full symmetry of the crystal, for example $E(\\vk)=E(-\\vk)$; </li><li>zero slope at the edge in 1D. </li></ul><p><b>Difference.</b> Only their starting point: plane waves slightly perturbed, or atomic orbitals slightly overlapping.</p><p><b>Reality.</b> They are the two ends of the same reality. Real bands are computed with methods in between, today mostly DFT (<a class=\"xr\" href=\"#b/sec:dft\">§6.9</a>). Simple metals are close to NFE; $d$ bands and insulators are close to tight binding.</p>",
"secs": [
"sec:tightbinding"
],
"secn": [
"8.4"
],
"figs": []
},
{
"id": "8.15",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:bandvelocity\">§8.5</a>–<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a> Velocity, filling, metals and insulators",
"k": "C",
"s": true,
"q": "<p>Electrons at $\\EF$ move at $\\sim10^6$&thinsp;m/s. Why is there no current without a field? Why does a full band carry none even with a field? What is the drift velocity for 1&thinsp;A/mm$^2$ in copper?</p>",
"a": "<p><b>Velocity in a band</b> (<a class=\"xr\" href=\"#b/fig:bandvelocity\">Fig.&nbsp;8.6</a>). $v=\\frac1\\hbar\\dd E/\\dd k$ is free-electron-like ($\\hbar k/m$) in the middle of the zone. It then decreases and vanishes at the zone boundary, where the band is flat. $\\EF\\sim5$&thinsp;eV gives $v_F\\sim1.3\\cdot10^6$&thinsp;m/s.</p><p><b>No current at rest.</b> $E(\\vk)=E(-\\vk)$, so for every occupied state $\\vk$ the state $-\\vk$ is also occupied, with opposite velocity. The contributions cancel.</p><p><b>Full band.</b> A field moves every $\\vk$ at the same rate, $\\hbar\\dot\\vk=\\mathbf F$. In a full band every state is occupied before and after, so the distribution does not change and the current stays zero. The general reason is $\\sum_{\\mathrm{band}}\\vv(\\vk)=0$ (<a class=\"xr\" href=\"#b/sec:holes\">§9.8</a>). A current needs a <em>partially</em> filled band, in which a field can shift the occupation.</p><p><b>Drift velocity.</b> $j=1$&thinsp;A/mm$^2=10^6$&thinsp;A/m$^2$ and $n\\approx8.5\\cdot10^{28}$&thinsp;m$^{-3}$: </p><div class=\"dm\">$$ v_D=\\frac{j}{ne}\\approx\\frac{10^6}{8.5\\cdot10^{28}\\cdot1.6\\cdot10^{-19}}\\approx7\\cdot10^{-5}\\text{ m/s}. $$</div><p> That is $10^{10}$ times slower than $v_F$.</p><p><b>Why electrons move at all.</b> Bloch states are spread over the whole crystal with a non-zero velocity. Resistance comes only from deviations from periodicity.</p>",
"secs": [
"sec:bandvelocity",
"sec:filling"
],
"secn": [
"8.5",
"8.6"
],
"figs": [
"fig:bandvelocity"
]
},
{
"id": "8.16",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:bandvelocity\">§8.5</a>–<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a> Velocity, filling, metals and insulators",
"k": "S",
"s": true,
"q": "<p>Explain metals, insulators and semiconductors from band filling, including the 3D overlap case and the trends across the periodic table.</p>",
"a": "<p><b>Counting.</b> Each band has $N$ values of $\\vk$, so $2N$ states. At $T=0$ electrons fill the lowest states up to $\\EF$.</p><p><b>Cases.</b></p><ul><li><b>One electron per atom</b> (one atom per cell, e.g. Na): $N$ electrons fill <em>half</em> the lowest band. Empty states lie just above $\\EF$, so a field can accelerate electrons: a <b>metal</b>. </li><li><b>Two electrons per atom, in 1D:</b> the band is completely full and the next empty state is above the gap: an <b>insulator</b>. If the gap is small it is a <b>semiconductor</b>, thermally excited across the gap (Si 1.1&thinsp;eV, diamond 5.5&thinsp;eV). </li><li><b>Two electrons per atom, in 3D:</b> the bottom of band 2 along some directions can lie below the top of band 1 along others (<a class=\"xr\" href=\"#b/fig:filling\">Fig.&nbsp;8.7</a>, right). Then $\\EF$ cuts both bands, both are partly filled, and the solid is a metal: Be, Mg, Ca, Sr, Ba. </li></ul><p><b>Trends.</b></p><ul><li>Monovalent elements (alkali and noble metals): metals. </li><li>Divalent: metals, by band overlap. </li><li>Trivalent (Al, Ga, In): metals. </li><li>Tetravalent: they vary. Diamond is an insulator, Si and Ge are semiconductors, Sn and Pb are metals. </li><li>Pentavalent As, Sb, Bi: two atoms per cell, and they are semimetals, with a tiny overlap. </li></ul>",
"secs": [
"sec:bandvelocity",
"sec:filling"
],
"secn": [
"8.5",
"8.6"
],
"figs": [
"fig:filling",
"fig:bandvelocity"
]
},
{
"id": "8.17",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:bandvelocity\">§8.5</a>–<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a> Velocity, filling, metals and insulators",
"k": "C",
"s": false,
"q": "<p>Describe the Peierls instability.</p>",
"a": "<p><b>Setup.</b> A half-filled 1D metal, with one electron per atom and $\\kF=\\pi/(2a)$.</p><p><b>Distortion.</b> If the atoms pair up (dimerise), the period doubles to $2a$. The zone halves to $|k|\\le\\pi/(2a)$, and a gap opens exactly at the new zone edge, $\\kF$.</p><p><b>Energy balance.</b></p><ul><li><em>Gain:</em> the occupied states just below the gap are pushed down. </li><li><em>Cost:</em> elastic energy to distort the lattice, $\\propto u^2$. </li></ul><p>The electronic gain is larger, so the distortion wins at low $T$. The chain becomes an insulator (Peierls, 1955). It happens in real quasi-1D materials.</p><p><b>Link.</b> The same doubling-of-the-cell idea as in the diatomic chain (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>).</p>",
"secs": [
"sec:bandvelocity",
"sec:filling"
],
"secn": [
"8.5",
"8.6"
],
"figs": []
},
{
"id": "8.18",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a> The Fermi surface",
"k": "D",
"s": true,
"q": "<p>Derive $\\kF$ and $\\EF$ for free electrons and evaluate them for sodium.</p>",
"a": "<p><b>Definition.</b> The occupied states fill a sphere of radius $\\kF$ in $k$-space. Its surface, the <b>Fermi surface</b>, separates occupied from empty states at $T=0$.</p><p><b>Counting.</b> There are $V/(2\\pi)^3$ allowed points per unit volume of $k$-space, times 2 for spin: </p><div class=\"dm\">$$ \\begin{gathered}N=2\\cdot\\frac{V}{(2\\pi)^3}\\cdot\\frac43\\pi\\kF^3=\\frac{V\\kF^3}{3\\pi^2}\\quad\\Longrightarrow\\\\\\kF=(3\\pi^2n)^{1/3},\\qquad\\EF=\\frac{\\hbar^2\\kF^2}{2m}\\qquad(8.16).\\end{gathered} $$</div><p><b>Sodium.</b> $n=2.65\\cdot10^{28}$&thinsp;m$^{-3}$.</p><ul><li>$3\\pi^2n=7.85\\cdot10^{29}$&thinsp;m$^{-3}$, so $\\kF=0.92\\cdot10^{10}$&thinsp;m$^{-1}=0.92$&thinsp;Å$^{-1}$. </li><li>$\\EF=(1.05\\cdot10^{-34}\\cdot0.92\\cdot10^{10})^2/(2\\cdot9.1\\cdot10^{-31})\\approx5.2\\cdot10^{-19}$&thinsp;J $=3.2$&thinsp;eV. </li></ul><p>Copper: $\\EF=7.0$&thinsp;eV. Hence $T_F=\\EF/\\kB\\sim4$–$8\\cdot10^4$&thinsp;K.</p><p><b>Dimensions.</b> In 1D the “surface” is two points $\\pm\\kF$; in 2D a circle; in 3D a sphere.</p>",
"secs": [
"sec:fermisurface"
],
"secn": [
"8.7"
],
"figs": [
"fig:fermi"
]
},
{
"id": "8.19",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a> The Fermi surface",
"k": "C",
"s": true,
"q": "<p>Why does the Fermi surface meet the zone faces at right angles in the NFE model? When is this guaranteed for a real band? What happens in 2D with 1 and 2 electrons per atom?</p>",
"a": "<p><b>NFE argument.</b> Near a Bragg plane the NFE energy has zero slope perpendicular to the plane (the $\\delta^2$ expansion). So $\\nabla_{\\vk}E$, which is normal to the constant-energy surfaces, lies <em>in</em> the plane. The constant-energy surfaces, including the Fermi surface, therefore meet the Bragg planes at right angles.</p><p><b>Real bands.</b></p><ul><li>At the <em>centre</em> of a zone face it always holds. By $E(\\vk)=E(-\\vk)$ and periodicity, the face centre $\\vG/2$ is equivalent to $-\\vG/2$, so the normal derivative must vanish there. </li><li>At <em>every point</em> of a face it is guaranteed only when the face is a mirror plane of the crystal. </li><li>fcc example: zero slope at X (a square face, a mirror plane), but not at K (a hexagonal face, not a mirror plane). </li></ul><p><b>2D square lattice</b> (<a class=\"xr\" href=\"#b/fig:fermi\">Fig.&nbsp;8.8</a>).</p><ul><li>One electron per atom: the free Fermi circle has half the area of the zone and lies well inside it. It is only slightly deformed: a metal. </li><li>Two electrons per atom: the circle has the same area as the zone, so it must cross the boundary. Pockets appear in zone 2, and holes remain in the corners of zone 1. The result is a metal unless the gaps are big enough. </li></ul>",
"secs": [
"sec:fermisurface"
],
"secn": [
"8.7"
],
"figs": [
"fig:fermi"
]
},
{
"id": "8.20",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a> The Fermi surface",
"k": "S",
"s": false,
"q": "<p>Define successive Brillouin zones and the Fermi surface of band $n$.</p>",
"a": "<p><b>Zones.</b></p><ul><li>The <b>first</b> zone is the set of points reachable from the origin without crossing any Bragg plane. </li><li>The <b>$n$-th</b> zone is the set reached by crossing exactly $n-1$ planes. </li><li>All zones have the <em>same volume</em>, equal to that of the 1BZ. Each can be folded back into the 1BZ by translations by $\\vG$. </li></ul><p><b>Fermi surface of band $n$.</b> When the free Fermi sphere extends beyond the first zone, its pieces in the $n$-th zone, folded back into the 1BZ, form the Fermi surface of band $n$. Gaps on the Bragg planes deform and disconnect these pieces.</p><p><b>Insulators and semiconductors</b> have no Fermi surface: $\\EF$ falls in a gap.</p>",
"secs": [
"sec:fermisurface"
],
"secn": [
"8.7"
],
"figs": [
"fig:fermi"
]
},
{"id":"8.20b","t":"bands","ch":"8","chap":"Energy bands","sec":"<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a> How the Fermi surface is measured [Q48]","k":"S","s":true,"q":"<p>Why does the Fermi surface matter, how is it measured, and what does the one of copper look like?</p>","a":"<p><b>Why it matters.</b> Only electrons near $\\EF$ have empty states nearby, so the Fermi surface decides the conductivity (<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a>) and the electronic specific heat.</p><p><b>ARPES.</b> Collect the electrons emitted from $\\EF$ at every angle: each angle gives a $\\vk_\\parallel$, and the points where a band crosses $\\EF$ draw the Fermi surface (<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a>).</p><p><b>De Haas–van Alphen effect.</b> Put a very pure crystal at low $T$ in a strong field $B$. The electrons go round closed orbits on the Fermi surface, in planes perpendicular to $\\vB$. These orbits are quantised, and the magnetisation oscillates periodically in $1/B$:</p><div class=\"dm\">$$ \\Delta\\Bigl(\\frac1B\\Bigr)=\\frac{2\\pi e}{\\hbar\\,A}, $$</div><p>where $A$ is the extremal (largest or smallest) cross-section of the Fermi surface perpendicular to $\\vB$. Turning the crystal gives $A$ in every direction, and from these areas the shape. Pure and cold, because an electron must complete orbits before it is scattered.</p><p><b>Copper.</b> One electron per atom, fcc. The free-electron sphere fits inside the first zone, but along $\\langle111\\rangle$ it reaches 0.90 of the distance to the hexagonal faces. The periodic potential lowers the energy near those faces, so the surface bulges out and touches all eight of them, forming <em>necks</em>. With $\\vB$ along $[111]$ one sees two periods at once, from the big “belly” orbit and the small neck orbit: in copper the areas are in the ratio 27.</p><p><b>Compare.</b> In sodium the sphere stays well away from the zone faces, and the measured Fermi surface is almost a perfect sphere.</p>","secs":["sec:fermisurface"],"secn":["8.7"],"figs":["fig:fermi"]},
{
"id": "8.21",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:dos\">§8.8</a> The density of states",
"k": "D",
"s": true,
"q": "<p>Define $g(E)$ and derive it for free electrons in 1D, 2D and 3D. Give the general formula.</p>",
"a": "<p><b>Definition.</b> $g(E)\\dd E$ is the number of electron states with energy between $E$ and $E+\\dd E$. It is easiest to count in $k$-space, where the allowed points are uniformly spaced. If $\\rho(k)\\dd k$ states lie in $\\dd k$, </p><div class=\"dm\">$$ g(E)\\dd E=\\rho(k)\\dd k\\quad\\Longrightarrow\\quad g(E)=\\frac{\\rho(k)}{\\dd E/\\dd k}\\qquad(8.17). $$</div><p> Where the band is flat, many states crowd into a small energy interval and $g$ is large.</p><p><b>1D.</b> The allowed $k$ have density $L/2\\pi$. The interval $\\dd E$ corresponds to two intervals $\\dd k$ (at $\\pm k$), and each $k$ holds two spins, so $\\rho=4L/2\\pi=2L/\\pi$ per unit $|k|$. With $\\dd E/\\dd k=\\hbar^2k/m$ and $k=\\sqrt{2mE}/\\hbar$: </p><div class=\"dm\">$$ g_{1D}=\\frac{2L}{\\pi}\\frac{m}{\\hbar^2k}=\\frac{L}{\\pi\\hbar}\\sqrt{\\frac{2m}{E}}\\propto\\frac{1}{\\sqrt E}\\qquad(8.18). $$</div><p><b>2D.</b> The states in a ring of radius $k$ and width $\\dd k$ number $2\\cdot\\frac{A}{(2\\pi)^2}2\\pi k\\dd k$. With $\\dd E=\\hbar^2k\\dd k/m$: </p><div class=\"dm\">$$ g_{2D}=\\frac{Am}{\\pi\\hbar^2}=\\text{const}\\qquad(8.19). $$</div><p><b>3D.</b> A spherical shell holds $2\\cdot\\frac{V}{(2\\pi)^3}4\\pi k^2\\dd k$ states: </p><div class=\"dm\">$$ g_{3D}=\\frac{V}{2\\pi^2}\\Bigl(\\frac{2m}{\\hbar^2}\\Bigr)^{3/2}\\sqrt E\\propto\\sqrt E\\qquad(8.20). $$</div><p> Check: $\\int_0^{\\EF}g\\,\\dd E=N$ gives back $\\kF=(3\\pi^2n)^{1/3}$.</p><p><b>General formula</b> for any band in 3D, an integral over the constant-energy surface: </p><div class=\"dm\">$$ g(E)=\\frac{2V}{(2\\pi)^3}\\int_{S(E)}\\frac{\\dd S}{|\\nabla_{\\vk}E|}. $$</div>",
"secs": [
"sec:dos"
],
"secn": [
"8.8"
],
"figs": [
"fig:dos"
]
},
{
"id": "8.22",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:dos\">§8.8</a> The density of states",
"k": "C",
"s": false,
"q": "<p>What are van Hove singularities and are they a problem?</p>",
"a": "<p><b>Definition.</b> Wherever $\\nabla_{\\vk}E=0$ (band edges, saddle points), the $1/|\\nabla E|$ in the general formula blows up, and the density of states is singular.</p><ul><li>In 1D it diverges as $1/\\sqrt{|E-E_c|}$, at both edges of a tight-binding band (<a class=\"xr\" href=\"#b/fig:dos\">Fig.&nbsp;8.9</a>). </li><li>In 3D the singularities are milder: kinks, with an infinite slope of $g$. </li></ul><p><b>Not a problem.</b> The divergence is integrable. In 1D the number of states below $E$, $\\int g\\,\\dd E\\propto\\sqrt{E-E_c}$, stays finite.</p><p><b>Physical relevance.</b> They are visible in optical and photoemission spectra. The same singularities appear in phonon DOS, wherever $\\omega(\\vq)$ is flat.</p>",
"secs": [
"sec:dos"
],
"secn": [
"8.8"
],
"figs": [
"fig:dos"
]
},
{
"id": "8.23",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a> Photoemission",
"k": "S",
"s": true,
"q": "<p>Write the photoemission energy balance and explain the work function. How do you get $\\phi$ from a spectrum?</p>",
"a": "<p><b>Principle.</b> A photon of energy $h\\nu$ extracts an electron. Measuring its kinetic energy outside gives the energy it had inside: </p><div class=\"dm\">$$ E_{\\mathrm{kin}}=h\\nu-\\phi-E_B\\qquad(8.21), $$</div><p> where $E_B$ is the binding energy below $\\EF$.</p><p><b>Work function $\\phi$</b> (4–5&thinsp;eV). The energy from $\\EF$ to the vacuum level. It is the work needed to cross the <em>dipole layer</em> at the surface, where the electron cloud spills out slightly and leaves the positive ions behind.</p><p><b>Getting $\\phi$.</b> The fastest electrons come from $\\EF$ ($E_B=0$), with $E^{\\max}_{\\mathrm{kin}}=h\\nu-\\phi$. For example, $h\\nu=50$&thinsp;eV and $E^{\\max}_{\\mathrm{kin}}=46$&thinsp;eV give $\\phi=4$&thinsp;eV.</p><p><b>Spectrum.</b> The number of emitted electrons as a function of $E_B$ reproduces the <em>occupied</em> density of states, up to matrix elements.</p>",
"secs": [
"sec:photoemission"
],
"secn": [
"8.9"
],
"figs": [
"fig:cuag",
"fig:arpes"
]
},
{
"id": "8.24",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a> Photoemission",
"k": "C",
"s": true,
"q": "<p>Why is the $d$ band of copper narrow and intense? Why is copper red and silver white?</p>",
"a": "<p><b>The spectra</b> (<a class=\"xr\" href=\"#b/fig:cuag\">Fig.&nbsp;8.10</a>). Copper shows a broad $sp$ band (free-electron-like, $\\propto\\sqrt E$ near its bottom) plus a narrow, intense $3d$ band 2–5&thinsp;eV below $\\EF$. In silver the $4d$ band lies 4–7&thinsp;eV below $\\EF$.</p><p><b>Why the $d$ band is narrow.</b> $d$ orbitals are small and overlap little, so $|\\gamma|$ is small and the band is narrow. Ten electrons' worth of states in a small energy range gives a large DOS, hence the intense peak. Equivalently:</p><ul><li>an electron that stays a long time on one atom (slow hopping) has a well-defined energy, since $\\Delta E\\Delta t\\sim\\hbar$; </li><li>a localised electron has a badly defined $\\vk$, so its $E(\\vk)$ is almost flat. </li></ul><p><b>Colours.</b> A metal reflects the light it cannot absorb. Free $sp$ electrons absorb weakly in the visible; strong absorption starts when photons can lift $d$ electrons into the empty states above $\\EF$.</p><ul><li><b>Cu:</b> the top of the $3d$ band is about 2&thinsp;eV below $\\EF$. Photons above $\\sim$2.1&thinsp;eV (green, blue, violet) are partly absorbed, while red and orange are reflected: reddish. </li><li><b>Ag:</b> the $4d$ band is about 4&thinsp;eV deep, so absorption starts in the UV. All visible light is reflected equally: white. </li><li><b>Au:</b> in between, $\\sim$2.4&thinsp;eV: yellow. </li></ul>",
"secs": [
"sec:photoemission"
],
"secn": [
"8.9"
],
"figs": [
"fig:cuag"
]
},
{
"id": "8.25",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a> Photoemission",
"k": "S",
"s": true,
"q": "<p>ARPES: why are transitions vertical, what does the golden rule say, what is the three-step model, and how is $k_\\parallel$ obtained?</p>",
"a": "<p><b>Vertical transitions.</b> Photon energies are 10–100&thinsp;eV, so the photon wavelength is 100–1000&thinsp;Å, much larger than the lattice. The photon's momentum $2\\pi/\\lambda$ is negligible compared with the zone size, so transitions inside the solid are vertical in $k$-space.</p><p><b>Golden rule.</b> </p><div class=\"dm\">$$ W_{fi}\\propto|\\bra f\\Ham_{\\mathrm{int}}\\ket i|^2\\delta(E_f-E_i-h\\nu),\\qquad\\Ham_{\\mathrm{int}}\\propto\\vA\\cdot\\hat\\vp. $$</div><p> The wavelength is much larger than an atom, so $\\vA$ is practically constant (the dipole approximation), and $W_{fi}\\propto|\\bra f\\boldsymbol\\varepsilon\\cdot\\hat\\vp\\ket i|^2$, with $\\boldsymbol\\varepsilon$ the polarisation. The matrix element depends on the polarisation and on the symmetry of the initial orbital, so changing the polarisation switches emission from given orbitals on or off.</p><p><b>Three-step model.</b></p><ol><li>The electron is excited inside the solid. </li><li>It travels to the surface. Most electrons scatter and lose energy. Only those excited within a few layers come out unscattered: the mean free path follows a “universal curve” with a minimum of a few Å between 10 and 100&thinsp;eV (<a class=\"xr\" href=\"#b/fig:arpes\">Fig.&nbsp;8.11</a>). So ARPES is surface-sensitive and needs ultra-high vacuum, $10^{-10}$&thinsp;mbar. </li><li>It escapes into vacuum. </li></ol><p><b>Momentum.</b> Crossing the surface, the component of $\\vk$ parallel to the surface is conserved (translation symmetry along the surface). The perpendicular one is not, because the surface barrier changes it. From the emission angle $\\theta$: </p><div class=\"dm\">$$ k_\\parallel=\\frac{\\sqrt{2mE_{\\mathrm{kin}}}}{\\hbar}\\sin\\theta\\qquad(8.22). $$</div><p> Each detected electron gives one point of $E(k_\\parallel)$.</p><p><b>Instrument.</b> A hemispherical analyser has a 2D detector: one axis gives energy and the other the angle. One image is a cut $E(k_\\parallel)$, with $\\EF$ as its upper edge. Rotating the sample maps, for example, the Fermi surface.</p><p><b>Limit.</b> Only occupied states are seen. Time-resolved ARPES (pump then delayed probe) reaches empty ones.</p>",
"secs": [
"sec:photoemission"
],
"secn": [
"8.9"
],
"figs": [
"fig:arpes",
"fig:cuag"
]
},
{
"id": "8.26",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Follow the effective mass across the book: where does it appear, and with which formula each time?</p>",
"a": "<p><b>In this chapter.</b></p><ul><li>Near the NFE gap: $m^*=m/(1\\pm2\\lambda/|V_G|)$ <a class=\"xr\" href=\"#b/eq:Enearedge\">(8.5)</a>. It is small in magnitude, and negative just below the gap. </li><li>At the bottom of a tight-binding band: $m^*=\\hbar^2/(2|\\gamma|a^2)$. It is large for narrow bands. </li></ul><p><b>In Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:transport\">9</a>.</b></p><ul><li>The general definition $1/m^*=\\hbar^{-2}\\dd^2E/\\dd k^2$ <a class=\"xr\" href=\"#b/eq:effmass\">(9.6)</a>: a tensor in 3D, negative near the top of a band. </li><li>Holes, with $m_h=-m^*_e&gt;0$. </li><li>The Drude conductivity $\\sigma=ne^2\\tau/m^*$ <a class=\"xr\" href=\"#b/eq:drude\">(9.16)</a>: heavy electrons conduct worse. </li></ul><p><b>Unifying idea.</b> $m^*$ is the curvature of $E(\\vk)$, and it packs the whole effect of the lattice into one number in $\\hbar\\dot\\vk=\\mathbf F$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "8.27",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The DOS at the Fermi level matters in two later chapters. Which, and why?</p>",
"a": "<p><b>1. Electronic specific heat</b> (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>). Only electrons within $\\sim\\kB T$ of $\\EF$ can be excited, and there are $\\sim g(\\EF)\\kB T$ of them, each gaining $\\sim\\kB T$. So </p><div class=\"dm\">$$ C_{\\mathrm{el}}=\\frac{\\pi^2}{3}g(\\EF)\\kB^2T\\qquad(11.14). $$</div><p> Measuring $\\gamma=C/T$ measures $g(\\EF)$.</p><p><b>2. BCS superconductivity</b> (<a class=\"xr\" href=\"#b/app:bcs\">§B.4</a>). The pairing interaction $V$ acts on electrons near $\\EF$, so its strength enters as $N(\\EF)V$ in the exponent: $\\Tc$ and $\\Delta\\propto\\exp[-1/N(\\EF)V]$. A larger DOS at $\\EF$ means a higher $\\Tc$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "8.28",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Electron DOS here and phonon DOS in Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>: compare the free/long-wave results in 1, 2, 3D.</p>",
"a": "<p><b>Electrons</b> ($E\\propto k^2$): $g\\propto E^{-1/2}$, constant, $E^{1/2}$ in 1, 2, 3D.</p><p><b>Phonons</b> in the long-wave limit ($\\omega=v_sq$): $g\\propto$ constant, $\\omega$, $\\omega^2$ in 1, 2, 3D <a class=\"xr\" href=\"#b/eq:dosd\">(10.22)</a>.</p><p><b>Same method.</b> Count uniformly spaced points in a shell of $k$- or $q$-space ($\\propto k^{d-1}\\dd k$), then divide by the slope of the dispersion. The different dispersions, quadratic or linear, change the power.</p><p><b>Same singularities.</b> Both have van Hove singularities where the dispersion is flat: band edges for electrons, the zone edge of the acoustic branch for phonons.</p><p><b>Consequences.</b> $g(\\EF)$ gives $C_{\\mathrm{el}}\\propto T$, and the phonon $g\\propto\\omega^2$ gives the Debye $T^3$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "8.29",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>July 2024: “Periodicity and the electron states”. Plan.</p>",
"a": "<ol><li><b>Periodic $V$ gives periodic $|\\psi|^2$</b>, hence the Bloch theorem (both forms, one proof). </li><li><b>Periodicity in $k$-space:</b> $E(\\vk+\\vG)=E(\\vk)$, the reduced zone, the empty-lattice folding (sketch). </li><li><b>Central equation:</b> it couples only $\\vk$ and $\\vk-\\vG$. </li><li><b>Gaps at the zone boundary.</b> The physical picture of Bragg reflection and standing waves with charge on or between the ions (sketch). The two-wave calculation, giving $E_+-E_-=2|V_G|$. Sketch the NFE bands. </li><li><b>Counting:</b> Born–von Karman gives $2N$ states per band, hence metals and insulators, and band overlap in 3D. </li><li><b>Velocity</b> $\\frac1\\hbar\\dd E/\\dd k$ vanishes at the zone edge, where the waves are standing. </li><li><b>If time:</b> the tight-binding limit as the other end. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Periodic $V$ gives periodic $|\\psi|^2$</b>, hence the Bloch theorem (both forms, one proof).</p>",
"<p><b>Periodicity in $k$-space:</b> $E(\\vk+\\vG)=E(\\vk)$, the reduced zone, the empty-lattice folding (sketch).</p>",
"<p><b>Central equation:</b> it couples only $\\vk$ and $\\vk-\\vG$.</p>",
"<p><b>Gaps at the zone boundary.</b> The physical picture of Bragg reflection and standing waves with charge on or between the ions (sketch). The two-wave calculation, giving $E_+-E_-=2|V_G|$. Sketch the NFE bands.</p>",
"<p><b>Counting:</b> Born–von Karman gives $2N$ states per band, hence metals and insulators, and band overlap in 3D.</p>",
"<p><b>Velocity</b> $\\frac1\\hbar\\dd E/\\dd k$ vanishes at the zone edge, where the waves are standing.</p>",
"<p><b>If time:</b> the tight-binding limit as the other end.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "8.30",
"t": "bands",
"ch": "8",
"chap": "Energy bands",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q45–Q48: the core of each.</p>",
"a": "<p><b>Q45 (bands).</b> Both limits: NFE gaps $2|V_G|$ and tight-binding broadening of atomic levels. Filling, $2N$ per band; metals, insulators, semiconductors; overlap in 3D; trends.</p><p><b>Q46 (NFE).</b> The physical picture (Bragg, standing waves, charge on or between ions) plus the two-wave calculation <a class=\"xr\" href=\"#b/eq:twowave\">(8.2)</a>–<a class=\"xr\" href=\"#b/eq:gap\">(8.4)</a>. The wave functions, the sign of $V_G$, and $m^*$ near the edge.</p><p><b>Q47 (tight binding).</b> <a class=\"xr\" href=\"#b/eq:tbpsi\">(8.8)</a> and its Bloch check; the projection; $\\alpha$, $\\beta$, $\\gamma$; <a class=\"xr\" href=\"#b/eq:tb\">(8.13)</a>; the 1D chain, sc and fcc examples; width $\\propto|\\gamma|$; band formation; $m^*$.</p><p><b>Q48 (Fermi surface).</b> The free sphere, $\\kF=(3\\pi^2n)^{1/3}$ (derive it), Na numbers; deformation at Bragg planes (right angles, and when that is guaranteed); successive zones; none in insulators.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "9.1",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:transportproblem\">§9.1</a>–<a class=\"xr\" href=\"#b/sec:velocities\">§9.2</a> The problem; phase and group velocity",
"k": "S",
"s": false,
"q": "<p>Why is there no current in equilibrium, and what must a field do? What are the two steps of the chapter?</p>",
"a": "<p><b>No current at rest.</b> Each state $(n,\\vk)$ holds two electrons. Since $E(\\vk)=E(-\\vk)$, for every occupied $\\vk$ with velocity $\\vv(\\vk)$ the state $-\\vk$ is also occupied, with $-\\vv(\\vk)$. The currents cancel (<a class=\"xr\" href=\"#b/sec:bandvelocity\">§8.5</a>).</p><p><b>What the field must do.</b> Unbalance the occupation in $k$-space, so that the average velocity is not zero.</p><p><b>Two steps.</b></p><ol><li>How <em>one</em> electron moves under a force: packets, $\\hbar\\dot\\vk=\\mathbf F$, effective mass, Bloch oscillations. </li><li>How the <em>whole distribution</em> responds, including collisions: the Boltzmann equation, the shifted Fermi sphere and Ohm's law. </li></ol>",
"secs": [
"sec:transportproblem",
"sec:velocities"
],
"secn": [
"9.1",
"9.2"
],
"figs": []
},
{
"id": "9.2",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:transportproblem\">§9.1</a>–<a class=\"xr\" href=\"#b/sec:velocities\">§9.2</a> The problem; phase and group velocity",
"k": "D",
"s": false,
"q": "<p>Compute phase and group velocity of a free electron. Which one is the classical velocity, and why do they differ?</p>",
"a": "<p><b>Definitions.</b> A single wave $\\ee^{\\ii(kx-\\omega t)}$ moves at the phase velocity $v_{\\mathrm{ph}}=\\omega/k$. A packet built from waves near $k_0$ moves at the group velocity $v_g=\\dd\\omega/\\dd k|_{k_0}$ <a class=\"xr\" href=\"#b/eq:vgroup\">(9.1)</a>, which is the velocity of its average position.</p><p><b>Free electron.</b> With $E=\\hbar\\omega$, $p=\\hbar k$ and $E=\\hbar^2k^2/2m$: </p><div class=\"dm\">$$ v_{\\mathrm{ph}}=\\frac{\\omega}{k}=\\frac{\\hbar k}{2m}=\\frac{p}{2m},\\qquad v_g=\\frac1\\hbar\\frac{\\dd E}{\\dd k}=\\frac{\\hbar k}{m}=\\frac pm. $$</div><p> The <b>group velocity is the classical velocity</b>: $p=mv_g$. The phase velocity is half of it and has no direct physical meaning.</p><p><b>Why they differ.</b> $E(k)$ is not linear: the waves are <em>dispersive</em>, and a packet spreads with time. For light in vacuum, $E=pc$, the two coincide at $c$ and a pulse keeps its shape.</p><p><b>Link.</b> $v_g=\\frac1\\hbar\\dd E/\\dd k$ is exactly the Bloch velocity <a class=\"xr\" href=\"#b/eq:velocity\">(7.10)</a>.</p>",
"secs": [
"sec:transportproblem",
"sec:velocities"
],
"secn": [
"9.1",
"9.2"
],
"figs": []
},
{
"id": "9.3",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ehrenfest\">§9.3</a>–<a class=\"xr\" href=\"#b/sec:packets\">§9.4</a> Ehrenfest; how big is a packet",
"k": "S",
"s": true,
"q": "<p>State Ehrenfest's theorem. When does it give Newton's law for the centre of a packet, and why can't it be used with the force of the ions?</p>",
"a": "<p><b>Statement.</b> For a packet, with $\\avg x=\\int\\Psi^*x\\Psi$ and $\\avg p=-\\ii\\hbar\\int\\Psi^*\\partial_x\\Psi$, the Schrödinger equation gives </p><div class=\"dm\">$$ m\\frac{\\dd\\avg x}{\\dd t}=\\avg p,\\qquad m\\frac{\\dd^2\\avg x}{\\dd t^2}=\\Bigl\\langle-\\frac{\\dd V}{\\dd x}\\Bigr\\rangle=-\\int|\\Psi|^2\\frac{\\dd V}{\\dd x}\\dd x\\qquad(9.2). $$</div><p> It is exact for any $\\Psi$ and $V$. But it gives the force <em>averaged over the packet</em>, not the force at the average position.</p><p><b>When Newton holds.</b> If $V$ is practically linear over the size $\\Delta x$ of the packet, $\\dd V/\\dd x$ is constant where $|\\Psi|^2\\ne0$ and comes out of the integral. Then $m\\,\\dd^2\\avg x/\\dd t^2=F(\\avg x)$: Newton's law for the centre.</p><p><b>Why not with the ions.</b> The periodic potential of the ions changes completely within one lattice spacing $a$. A useful packet, as the next item shows, must be much larger than $a$. So the ionic force is far from constant over the packet and Newton's law cannot be applied to it.</p><p><b>What we do instead.</b> Treat slowly varying <em>external</em> forces with Newton-like equations, and put the ions into the band structure $E(\\vk)$.</p>",
"secs": [
"sec:ehrenfest",
"sec:packets"
],
"secn": [
"9.3",
"9.4"
],
"figs": [
"fig:packet"
]
},
{
"id": "9.4",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ehrenfest\">§9.3</a>–<a class=\"xr\" href=\"#b/sec:packets\">§9.4</a> Ehrenfest; how big is a packet",
"k": "D",
"s": true,
"q": "<p>Estimate the minimum size of a useful Bloch packet in a 1D metal with one electron per atom. Compare with an electron in a capacitor.</p>",
"a": "<p><b>Heisenberg.</b> $\\Delta x\\,\\Delta p\\gtrsim\\hbar/2$, so $\\Delta x\\,\\Delta k\\gtrsim\\frac12$.</p><p><b>Capacitor (classical case).</b></p><ul><li>Plates 1&thinsp;cm apart; a packet with $\\Delta x=1\\,\\mu$m, negligible compared with the plates. </li><li>Then $\\Delta k=1/(2\\Delta x)=5\\cdot10^5$&thinsp;m$^{-1}$ and $\\Delta v=\\hbar\\Delta k/m\\approx58$&thinsp;m/s. </li><li>An electron of 1&thinsp;eV has $v\\approx5.9\\cdot10^5$&thinsp;m/s, so $\\Delta v/v\\sim10^{-4}$. </li></ul><p>Both position and velocity are well defined: classical physics is fine.</p><p><b>Inside a metal.</b></p><ul><li>One electron per atom gives a half-filled band, so the occupied states go from $-\\kF$ to $\\kF$ with $2\\kF=\\frac12\\cdot\\frac{2\\pi}{a}$, that is $\\kF=\\pi/2a$. </li><li>A packet makes sense only if its spread in $k$ is small compared with $\\kF$: $\\Delta k\\ll\\pi/2a$. </li><li>Then </p><div class=\"dm\">$$ \\Delta x\\gtrsim\\frac{1}{2\\Delta k}\\gg\\frac{a}{\\pi}\\qquad(9.3). $$</div><p> </li></ul><p>The packet extends over <b>many lattice cells</b> (<a class=\"xr\" href=\"#b/fig:packet\">Fig.&nbsp;9.1</a>).</p><p><b>Limit.</b> In nanostructures, whose size is comparable to such packets, the semiclassical description fails and transport must be treated fully quantum mechanically.</p>",
"secs": [
"sec:ehrenfest",
"sec:packets"
],
"secn": [
"9.3",
"9.4"
],
"figs": [
"fig:packet"
]
},
{
"id": "9.5",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ehrenfest\">§9.3</a>–<a class=\"xr\" href=\"#b/sec:packets\">§9.4</a> Ehrenfest; how big is a packet",
"k": "C",
"s": false,
"q": "<p>The packets are built from one band. What can make an electron change band?</p>",
"a": "<p><b>Assumption.</b> The semiclassical model builds packets from Bloch waves of <em>one</em> band and assumes the electron never jumps to another.</p><p><b>What breaks it.</b></p><ul><li><b>Very strong fields.</b> The electron can tunnel across the gap: the Zener effect, or electrical breakdown. </li><li><b>Energy from other particles.</b> Photons (optical absorption across the gap) or collisions. </li></ul><p>Ordinary fields and weak forces never supply an energy comparable to the gap over the size of a packet.</p>",
"secs": [
"sec:ehrenfest",
"sec:packets"
],
"secn": [
"9.3",
"9.4"
],
"figs": []
},
{
"id": "9.6",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:hkdot\">§9.5</a> $\\hbar\\dot\\vk=\\mathbf F$",
"k": "D",
"s": true,
"q": "<p>Why does the periodic force not accelerate a packet? Derive $\\hbar\\dot k=F$ for an external force from energy conservation, then write the 3D semiclassical equations.</p>",
"a": "<p><b>(1) The periodic force averages to zero.</b> Over a packet covering many cells, $-\\dd V_{\\mathrm{per}}/\\dd x$ is positive on one side of each ion and negative on the other, so summed over the packet it gives zero. Without external forces the packet moves at constant velocity forever, without losing energy, like a Bloch state. The periodic potential has not disappeared: it is hidden in $E(\\vk)$, and therefore in $\\vv=\\frac1\\hbar\\nabla_{\\vk}E$.</p><p><b>(2) External force does work.</b> An external force $F$, for example $-eE$ from a field $E$, varies slowly over the packet. In $\\dd t$ the packet moves by $\\dd x=v\\,\\dd t$, so its energy changes by </p><div class=\"dm\">$$ \\dd E=F\\dd x=Fv\\,\\dd t=F\\frac1\\hbar\\frac{\\dd E}{\\dd k}\\dd t. $$</div><p><b>(3) The same change from the band.</b> The energy of the packet is $E(k)$, so also $\\dd E=\\frac{\\dd E}{\\dd k}\\dd k$.</p><p><b>(4) Compare.</b> Cancel $\\dd E/\\dd k$: $\\dd k=F\\dd t/\\hbar$, that is $\\hbar\\dot k=F$.</p><p><b>(5) 3D, with electric and magnetic fields</b> (the semiclassical model): </p><div class=\"dm\">$$ \\hbar\\frac{\\dd\\vk}{\\dd t}=\\mathbf F_{\\mathrm{ext}}=-e(\\vE+\\vv\\times\\vB),\\qquad\\vv(\\vk)=\\frac1\\hbar\\nabla_{\\vk}E_n(\\vk)\\qquad(9.4). $$</div><p> The magnetic force does no work ($\\vv\\cdot(\\vv\\times\\vB)=0$), so energy conservation alone cannot give it; it is added by analogy and justified more generally.</p><p><b>(6) Comments.</b></p><ul><li>It looks like $\\mathbf F=\\dd\\vp/\\dd t$, but with the <em>crystal momentum</em> $\\hbar\\vk$ and only the <em>external</em> force on the right. </li><li>A constant force gives uniform motion in $k$-space, $\\vk(t)=\\vk_0+\\mathbf Ft/\\hbar$. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>The periodic force averages to zero.</b> Over a packet covering many cells, $-\\dd V_{\\mathrm{per}}/\\dd x$ is positive on one side of each ion and negative on the other, so summed over the packet it gives zero. Without external forces the packet moves at constant velocity forever, without losing energy, like a Bloch state. The periodic potential has not disappeared: it is hidden in $E(\\vk)$, and therefore in $\\vv=\\frac1\\hbar\\nabla_{\\vk}E$.</p>",
"<p><b>External force does work.</b> An external force $F$, for example $-eE$ from a field $E$, varies slowly over the packet. In $\\dd t$ the packet moves by $\\dd x=v\\,\\dd t$, so its energy changes by </p><div class=\"dm\">$$ \\dd E=F\\dd x=Fv\\,\\dd t=F\\frac1\\hbar\\frac{\\dd E}{\\dd k}\\dd t. $$</div>",
"<p><b>The same change from the band.</b> The energy of the packet is $E(k)$, so also $\\dd E=\\frac{\\dd E}{\\dd k}\\dd k$.</p>",
"<p><b>Compare.</b> Cancel $\\dd E/\\dd k$: $\\dd k=F\\dd t/\\hbar$, that is $\\hbar\\dot k=F$.</p>",
"<p><b>3D, with electric and magnetic fields</b> (the semiclassical model): </p><div class=\"dm\">$$ \\hbar\\frac{\\dd\\vk}{\\dd t}=\\mathbf F_{\\mathrm{ext}}=-e(\\vE+\\vv\\times\\vB),\\qquad\\vv(\\vk)=\\frac1\\hbar\\nabla_{\\vk}E_n(\\vk)\\qquad(9.4). $$</div><p> The magnetic force does no work ($\\vv\\cdot(\\vv\\times\\vB)=0$), so energy conservation alone cannot give it; it is added by analogy and justified more generally.</p>",
"<p><b>Comments.</b></p><ul><li>It looks like $\\mathbf F=\\dd\\vp/\\dd t$, but with the <em>crystal momentum</em> $\\hbar\\vk$ and only the <em>external</em> force on the right. </li><li>A constant force gives uniform motion in $k$-space, $\\vk(t)=\\vk_0+\\mathbf Ft/\\hbar$. </li></ul>"
]
},
"secs": [
"sec:hkdot"
],
"secn": [
"9.5"
],
"figs": []
},
{
"id": "9.7",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a> The effective mass",
"k": "D",
"s": true,
"q": "<p>Derive the effective mass in 1D and write it in 3D. What is it, if not a mass?</p>",
"a": "<p><b>Derivation (the second form of Newton, $F=ma$).</b> In 1D, $v=\\frac1\\hbar\\dd E/\\dd k$, and $k(t)$ changes because of the force. Differentiate with the chain rule: </p><div class=\"dm\">$$ a=\\frac{\\dd v}{\\dd t}=\\frac1\\hbar\\frac{\\dd}{\\dd t}\\frac{\\dd E}{\\dd k}=\\frac1\\hbar\\frac{\\dd^2E}{\\dd k^2}\\frac{\\dd k}{\\dd t}=\\frac{1}{\\hbar^2}\\frac{\\dd^2E}{\\dd k^2}F\\equiv\\frac{F}{m^*}\\qquad(9.5). $$</div><p> The last step uses $\\dd k/\\dd t=F/\\hbar$.</p><p><b>Definition.</b> </p><div class=\"dm\">$$ \\frac{1}{m^*}=\\frac{1}{\\hbar^2}\\frac{\\dd^2E}{\\dd k^2};\\qquad\\text{3D: }\\Bigl(\\frac{1}{m^*}\\Bigr)_{ij}=\\frac{1}{\\hbar^2}\\frac{\\partial^2E}{\\partial k_i\\partial k_j},\\quad a_i=\\sum_j\\Bigl(\\frac{1}{m^*}\\Bigr)_{ij}F_j\\qquad(9.6). $$</div><p><b>What it is.</b> Not a mass: it is the coefficient between the <em>external</em> force and the acceleration. It contains the whole effect of the lattice, through the curvature of the band. In 3D it is a tensor, so force and acceleration need not be parallel.</p><p><b>Check.</b> For free electrons, $E=\\hbar^2k^2/2m$ gives $\\dd^2E/\\dd k^2=\\hbar^2/m$, so $m^*=m$.</p>",
"secs": [
"sec:effmass"
],
"secn": [
"9.6"
],
"figs": [
"fig:cosband"
]
},
{
"id": "9.8",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a> The effective mass",
"k": "S",
"s": true,
"q": "<p>Describe $E$, $v$ and $1/m^*$ along a cosine band, and give the rules “small gaps” and “narrow bands”.</p>",
"a": "<p><b>Along a cosine band</b> (<a class=\"xr\" href=\"#b/fig:cosband\">Fig.&nbsp;9.2</a>, left).</p><ul><li><b>Bottom</b> ($k\\approx0$): $E\\approx E_0+\\hbar^2k^2/2m^*$, a parabola with its own positive $m^*$. The velocity grows linearly. </li><li><b>Moving up:</b> the curvature decreases, so $m^*$ <em>grows</em>. </li><li><b>Inflection point:</b> $\\dd^2E/\\dd k^2=0$, so $m^*=\\infty$. The force produces no acceleration, and the velocity is at its maximum. </li><li><b>Upper part, near the zone edge:</b> the curvature is negative, so $m^*&lt;0$. A force pushes the electron <em>backwards</em>, because the lattice Bragg-reflects it. At the edge itself $v=0$. </li></ul><p><b>Small gaps give light electrons.</b> Near a nearly-free-electron gap $|m^*|\\ll m$ <a class=\"xr\" href=\"#b/eq:Enearedge\">(8.5)</a>. In semiconductors $m^*\\sim0.01$–$0.1\\,m$.</p><p><b>Narrow bands give heavy electrons.</b> In tight binding $m^*=\\hbar^2/(2|\\gamma|a^2)$ (<a class=\"xr\" href=\"#b/sec:tightbinding\">§8.4</a>). $d$ and $f$ electrons are heavy.</p>",
"secs": [
"sec:effmass"
],
"secn": [
"9.6"
],
"figs": [
"fig:cosband"
]
},
{
"id": "9.9",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a> The effective mass",
"k": "C",
"s": false,
"q": "<p>How is $m^*$ measured?</p>",
"a": "<p><b>Indirectly.</b> ARPES measures $E(\\vk)$ (<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a>), and $m^*$ follows from its curvature.</p><p><b>Directly: cyclotron resonance.</b> In a magnetic field $B$ the semiclassical equation $\\hbar\\dot\\vk=-e\\vv\\times\\vB$ makes the electrons orbit at </p><div class=\"dm\">$$ \\omega_c=\\frac{eB}{m^*}. $$</div><p> They absorb microwaves at that frequency. Measuring the resonant $B$ at a fixed microwave frequency gives $m^*$. For $B=1$&thinsp;T and $m^*=m$, $\\omega_c/2\\pi\\approx28$&thinsp;GHz.</p>",
"secs": [
"sec:effmass"
],
"secn": [
"9.6"
],
"figs": []
},
{
"id": "9.10",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:blochosc\">§9.7</a> Bloch oscillations",
"k": "S",
"s": true,
"q": "<p>Tell the cycle of a Bloch oscillation in words, starting from $k=0$.</p>",
"a": "<p><b>Setup.</b> One electron at $k=0$ at the bottom of a band, with a constant force.</p><p><b>The cycle</b> (<a class=\"xr\" href=\"#b/fig:cosband\">Fig.&nbsp;9.2</a>, right).</p><ol><li>$k$ grows linearly in time. </li><li>The velocity first grows, as for a free electron ($m^*&gt;0$). </li><li>Past the inflection point $m^*&lt;0$, so the velocity <em>decreases</em>. </li><li>At the zone edge the velocity vanishes: the electron is Bragg-reflected. </li><li>$k$ keeps growing. Leaving the zone at $\\pi/a$ is the same as re-entering at $-\\pi/a$, so the velocity is now negative and the electron goes back. </li><li>It returns to $k=0$, and the cycle repeats. </li></ol><p><b>Result.</b> The electron oscillates in <em>space</em> and never leaves the band. A constant force produces an oscillation, not a uniform acceleration. These are <b>Bloch oscillations</b>.</p>",
"secs": [
"sec:blochosc"
],
"secn": [
"9.7"
],
"figs": [
"fig:cosband"
]
},
{
"id": "9.11",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:blochosc\">§9.7</a> Bloch oscillations",
"k": "D",
"s": true,
"q": "<p>For $E(k)=-2t\\cos ka$ in a field $E$, derive $k(t)$, $v(t)$, $x(t)$, the Bloch frequency, the period and the amplitude.</p>",
"a": "<p><b>Band.</b> The tight-binding band $E(k)=-2t\\cos ka$, with $t=|\\gamma|$ and bandwidth $W=4t$. The force is $-eE$.</p><p><b>(1) $k(t)$.</b> From <a class=\"xr\" href=\"#b/eq:semiclassical\">(9.4)</a>: </p><div class=\"dm\">$$ \\hbar\\frac{\\dd k}{\\dd t}=-eE\\quad\\Longrightarrow\\quad k(t)=k_0-\\frac{eE}{\\hbar}t\\qquad(9.7). $$</div><p><b>(2) $v(t)$.</b> $\\dd E/\\dd k=2ta\\sin ka$, so </p><div class=\"dm\">$$ v(t)=\\frac1\\hbar\\frac{\\dd E}{\\dd k}=\\frac{2ta}{\\hbar}\\sin(k_0a-\\omega_Bt),\\qquad\\omega_B=\\frac{eEa}{\\hbar}\\qquad(9.8). $$</div><p> $\\omega_B$ is the <b>Bloch frequency</b>.</p><p><b>(3) $x(t)$.</b> Integrate $\\dd x=v\\,\\dd t$ from 0, with $x(0)=0$: </p><div class=\"dm\">$$ \\begin{gathered}x(t)=\\frac{2ta}{\\hbar}\\cdot\\frac{1}{\\omega_B}\\bigl[\\cos(k_0a-\\omega_Bt)-\\cos k_0a\\bigr]\\\\=\\frac{2t}{eE}\\bigl[\\cos(k_0a-\\omega_Bt)-\\cos k_0a\\bigr]\\qquad(9.9).\\end{gathered} $$</div><p><b>(4) Start at $k_0=0$.</b> </p><div class=\"dm\">$$ x(t)=-\\frac{2t}{eE}(1-\\cos\\omega_Bt). $$</div><p> The electron oscillates between $x=0$ and $x=-4t/eE=-W/eE$. The period is $T_B=2\\pi\\hbar/(eEa)$. There is <em>no net drift</em>.</p><p><b>(5) Meaning of the amplitude.</b> It is energy conservation. Moving by $\\Delta x$ against the field changes the potential energy by $eE\\Delta x$, and the electron can compensate this only within its bandwidth $W$. So $\\Delta x\\le W/eE$. For $W=1$&thinsp;eV and $E=10^5$&thinsp;V/m, the amplitude is $10\\,\\mu$m.</p>",
"o": {
"intro": "<p><b>Band.</b> The tight-binding band $E(k)=-2t\\cos ka$, with $t=|\\gamma|$ and bandwidth $W=4t$. The force is $-eE$.</p>",
"steps": [
"<p><b>$k(t)$.</b> From <a class=\"xr\" href=\"#b/eq:semiclassical\">(9.4)</a>: </p><div class=\"dm\">$$ \\hbar\\frac{\\dd k}{\\dd t}=-eE\\quad\\Longrightarrow\\quad k(t)=k_0-\\frac{eE}{\\hbar}t\\qquad(9.7). $$</div>",
"<p><b>$v(t)$.</b> $\\dd E/\\dd k=2ta\\sin ka$, so </p><div class=\"dm\">$$ v(t)=\\frac1\\hbar\\frac{\\dd E}{\\dd k}=\\frac{2ta}{\\hbar}\\sin(k_0a-\\omega_Bt),\\qquad\\omega_B=\\frac{eEa}{\\hbar}\\qquad(9.8). $$</div><p> $\\omega_B$ is the <b>Bloch frequency</b>.</p>",
"<p><b>$x(t)$.</b> Integrate $\\dd x=v\\,\\dd t$ from 0, with $x(0)=0$: </p><div class=\"dm\">$$ \\begin{gathered}x(t)=\\frac{2ta}{\\hbar}\\cdot\\frac{1}{\\omega_B}\\bigl[\\cos(k_0a-\\omega_Bt)-\\cos k_0a\\bigr]\\\\=\\frac{2t}{eE}\\bigl[\\cos(k_0a-\\omega_Bt)-\\cos k_0a\\bigr]\\qquad(9.9).\\end{gathered} $$</div>",
"<p><b>Start at $k_0=0$.</b> </p><div class=\"dm\">$$ x(t)=-\\frac{2t}{eE}(1-\\cos\\omega_Bt). $$</div><p> The electron oscillates between $x=0$ and $x=-4t/eE=-W/eE$. The period is $T_B=2\\pi\\hbar/(eEa)$. There is <em>no net drift</em>.</p>",
"<p><b>Meaning of the amplitude.</b> It is energy conservation. Moving by $\\Delta x$ against the field changes the potential energy by $eE\\Delta x$, and the electron can compensate this only within its bandwidth $W$. So $\\Delta x\\le W/eE$. For $W=1$&thinsp;eV and $E=10^5$&thinsp;V/m, the amplitude is $10\\,\\mu$m.</p>"
]
},
"secs": [
"sec:blochosc"
],
"secn": [
"9.7"
],
"figs": []
},
{
"id": "9.12",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:blochosc\">§9.7</a> Bloch oscillations",
"k": "C",
"s": true,
"q": "<p>Why are Bloch oscillations not seen in ordinary crystals? Give the numbers. Where are they seen?</p>",
"a": "<p><b>Time to reach the zone edge.</b></p><ul><li>With $E=10^5$&thinsp;V/m, $\\dd k/\\dd t=eE/\\hbar\\approx1.6\\cdot10^{-14}/1.05\\cdot10^{-34}\\approx1.5\\cdot10^{20}$&thinsp;m$^{-1}$s$^{-1}$. </li><li>For $a=3$&thinsp;Å the zone edge is at $\\pi/a\\approx10^{10}$&thinsp;m$^{-1}$. </li><li>So it is reached after about $10^{-10}$&thinsp;s. </li></ul><p><b>Time between collisions.</b> Electrons are scattered by phonons, impurities and defects about every $10^{-14}$&thinsp;s in a metal at room temperature (<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a>). That is $10^4$ times sooner.</p><p><b>Consequence.</b> After each collision the electron restarts near the bottom of the band and never gets far from $k=0$. On average it drifts slowly: ordinary conduction.</p><p><b>Where they are seen.</b></p><ul><li><b>Semiconductor superlattices</b>: alternating GaAs and AlGaAs layers a few nm thick create an artificial period $d\\gg a$. The zone $\\pi/d$ is much smaller and the period $T_B=2\\pi\\hbar/eEd$ much shorter, so the oscillation is faster than the scattering. Observed in 1992. </li><li><b>Cold atoms in an optical lattice</b> (a standing light wave), where there is no scattering at all. </li></ul>",
"secs": [
"sec:blochosc"
],
"secn": [
"9.7"
],
"figs": []
},
{
"id": "9.13",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:holes\">§9.8</a> Full bands and holes",
"k": "D",
"s": true,
"q": "<p>Prove that a full band carries no current, then show that a partly filled band is equivalent to positive holes in the empty states.</p>",
"a": "<p><b>(1) Current of a volume of $k$-space.</b> The electrons in $\\dd^3k$ have density $2\\dd^3k/(2\\pi)^3$ per unit volume of crystal (spin included), so </p><div class=\"dm\">$$ \\dd\\vj=-e\\vv(\\vk)\\frac{2\\dd^3k}{(2\\pi)^3}. $$</div><p><b>(2) Full band.</b> With $\\vv=\\frac1\\hbar\\nabla_{\\vk}E$: </p><div class=\"dm\">$$ \\vj=-\\frac{e}{4\\pi^3\\hbar}\\int_{\\mathrm{1BZ}}\\nabla_{\\vk}E\\,\\dd^3k=0. $$</div><p> $E(\\vk)$ is periodic in $k$-space, and the integral of the gradient of a periodic function over one full period is zero, whatever its shape. In 1D, $\\int_{-\\pi/a}^{\\pi/a}E'\\dd k=E(\\pi/a)-E(-\\pi/a)=0$. So a full band carries no current, even in a field. Solids with only full and empty bands are insulators.</p><p><b>(3) Partly filled band.</b> The integral over the whole zone vanishes, so occupied plus empty gives zero: </p><div class=\"dm\">$$ \\vj=-\\frac{e}{4\\pi^3}\\int_{\\mathrm{occupied}}\\vv\\,\\dd^3k=+\\frac{e}{4\\pi^3}\\int_{\\mathrm{empty}}\\vv\\,\\dd^3k. $$</div><p><b>(4) Holes.</b> The current is the same as that of fictitious particles of charge $+e$ occupying the <em>empty</em> states.</p><p><b>(5) Their mass.</b> In an almost full band the empty states are at the top, near the zone edge, where $m^*&lt;0$. A hole there behaves as a positive charge with a positive mass $|m^*|$: it accelerates along the field.</p><p><b>(6) Importance.</b> Holes are essential in semiconductors (p-type), and they explain the positive Hall coefficient of some metals.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Current of a volume of $k$-space.</b> The electrons in $\\dd^3k$ have density $2\\dd^3k/(2\\pi)^3$ per unit volume of crystal (spin included), so </p><div class=\"dm\">$$ \\dd\\vj=-e\\vv(\\vk)\\frac{2\\dd^3k}{(2\\pi)^3}. $$</div>",
"<p><b>Full band.</b> With $\\vv=\\frac1\\hbar\\nabla_{\\vk}E$: </p><div class=\"dm\">$$ \\vj=-\\frac{e}{4\\pi^3\\hbar}\\int_{\\mathrm{1BZ}}\\nabla_{\\vk}E\\,\\dd^3k=0. $$</div><p> $E(\\vk)$ is periodic in $k$-space, and the integral of the gradient of a periodic function over one full period is zero, whatever its shape. In 1D, $\\int_{-\\pi/a}^{\\pi/a}E'\\dd k=E(\\pi/a)-E(-\\pi/a)=0$. So a full band carries no current, even in a field. Solids with only full and empty bands are insulators.</p>",
"<p><b>Partly filled band.</b> The integral over the whole zone vanishes, so occupied plus empty gives zero: </p><div class=\"dm\">$$ \\vj=-\\frac{e}{4\\pi^3}\\int_{\\mathrm{occupied}}\\vv\\,\\dd^3k=+\\frac{e}{4\\pi^3}\\int_{\\mathrm{empty}}\\vv\\,\\dd^3k. $$</div>",
"<p><b>Holes.</b> The current is the same as that of fictitious particles of charge $+e$ occupying the <em>empty</em> states.</p>",
"<p><b>Their mass.</b> In an almost full band the empty states are at the top, near the zone edge, where $m^*&lt;0$. A hole there behaves as a positive charge with a positive mass $|m^*|$: it accelerates along the field.</p>",
"<p><b>Importance.</b> Holes are essential in semiconductors (p-type), and they explain the positive Hall coefficient of some metals.</p>"
]
},
"secs": [
"sec:holes"
],
"secn": [
"9.8"
],
"figs": []
},
{
"id": "9.14",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:boltzmanneq\">§9.9</a> The Boltzmann equation",
"k": "D",
"s": true,
"q": "<p>Define the distribution function and derive the Boltzmann equation, naming each term.</p>",
"a": "<p><b>(1) Distribution function.</b> With many electrons, describe them statistically by $f(\\vr,\\vk,t)$. The number of electrons in the phase-space element $\\dd^3r\\,\\dd^3k$ is </p><div class=\"dm\">$$ \\dd N=f(\\vr,\\vk,t)\\frac{2\\dd^3r\\,\\dd^3k}{(2\\pi)^3}\\qquad(9.10). $$</div><p> In equilibrium $f=f_0$, the Fermi–Dirac distribution.</p><p><b>(2) Without collisions.</b> In $\\dd t$ each electron moves according to the semiclassical equations: $\\vr\\to\\vr+\\vv\\dd t$ and $\\vk\\to\\vk+\\mathbf F\\dd t/\\hbar$. The electrons in $\\dd^3r\\dd^3k$ at $t$ are in $\\dd^3r'\\dd^3k'$ at $t+\\dd t$. None is lost, and by Liouville the phase-space volume is conserved, so the density is constant along the motion: </p><div class=\"dm\">$$ f\\Bigl(\\vr+\\vv\\dd t,\\ \\vk+\\frac{\\mathbf F}{\\hbar}\\dd t,\\ t+\\dd t\\Bigr)=f(\\vr,\\vk,t)\\qquad(9.11). $$</div><p><b>(3) Collisions.</b> In reality collisions move electrons abruptly from one $\\vk$ to another. Add a term for the change they produce: </p><div class=\"dm\">$$ f(\\vr+\\vv\\dd t,\\vk+\\mathbf F\\dd t/\\hbar,t+\\dd t)-f(\\vr,\\vk,t)=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\dd t. $$</div><p><b>(4) Taylor expand</b> the left side to first order in $\\dd t$, in all seven variables: </p><div class=\"dm\">$$ \\frac{\\partial f}{\\partial t}+\\vv\\cdot\\nabla_{\\vr}f+\\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\qquad(9.12). $$</div><p><b>(5) The terms.</b></p><ul><li>$\\partial f/\\partial t$: the change at a fixed point. </li><li>$\\vv\\cdot\\nabla_{\\vr}f$: diffusion, from gradients of concentration or temperature. </li><li>$\\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f$: drift due to the force. </li><li>The right side: collisions. </li></ul><p><b>(6) Simplify.</b> For a homogeneous system $\\nabla_{\\vr}f=0$ (no diffusion), and in a stationary state $\\partial f/\\partial t=0$. What remains balances the drift from the field against the relaxation from collisions: </p><div class=\"dm\">$$ \\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\qquad(9.13). $$</div>",
"o": {
"intro": "",
"steps": [
"<p><b>Distribution function.</b> With many electrons, describe them statistically by $f(\\vr,\\vk,t)$. The number of electrons in the phase-space element $\\dd^3r\\,\\dd^3k$ is </p><div class=\"dm\">$$ \\dd N=f(\\vr,\\vk,t)\\frac{2\\dd^3r\\,\\dd^3k}{(2\\pi)^3}\\qquad(9.10). $$</div><p> In equilibrium $f=f_0$, the Fermi–Dirac distribution.</p>",
"<p><b>Without collisions.</b> In $\\dd t$ each electron moves according to the semiclassical equations: $\\vr\\to\\vr+\\vv\\dd t$ and $\\vk\\to\\vk+\\mathbf F\\dd t/\\hbar$. The electrons in $\\dd^3r\\dd^3k$ at $t$ are in $\\dd^3r'\\dd^3k'$ at $t+\\dd t$. None is lost, and by Liouville the phase-space volume is conserved, so the density is constant along the motion: </p><div class=\"dm\">$$ f\\Bigl(\\vr+\\vv\\dd t,\\ \\vk+\\frac{\\mathbf F}{\\hbar}\\dd t,\\ t+\\dd t\\Bigr)=f(\\vr,\\vk,t)\\qquad(9.11). $$</div>",
"<p><b>Collisions.</b> In reality collisions move electrons abruptly from one $\\vk$ to another. Add a term for the change they produce: </p><div class=\"dm\">$$ f(\\vr+\\vv\\dd t,\\vk+\\mathbf F\\dd t/\\hbar,t+\\dd t)-f(\\vr,\\vk,t)=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\dd t. $$</div>",
"<p><b>Taylor expand</b> the left side to first order in $\\dd t$, in all seven variables: </p><div class=\"dm\">$$ \\frac{\\partial f}{\\partial t}+\\vv\\cdot\\nabla_{\\vr}f+\\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\qquad(9.12). $$</div>",
"<p><b>The terms.</b></p><ul><li>$\\partial f/\\partial t$: the change at a fixed point. </li><li>$\\vv\\cdot\\nabla_{\\vr}f$: diffusion, from gradients of concentration or temperature. </li><li>$\\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f$: drift due to the force. </li><li>The right side: collisions. </li></ul>",
"<p><b>Simplify.</b> For a homogeneous system $\\nabla_{\\vr}f=0$ (no diffusion), and in a stationary state $\\partial f/\\partial t=0$. What remains balances the drift from the field against the relaxation from collisions: </p><div class=\"dm\">$$ \\frac{\\mathbf F}{\\hbar}\\cdot\\nabla_{\\vk}f=\\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}\\qquad(9.13). $$</div>"
]
},
"secs": [
"sec:boltzmanneq"
],
"secn": [
"9.9"
],
"figs": []
},
{
"id": "9.15",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a> Relaxation time and Ohm's law",
"k": "D",
"s": true,
"q": "<p>With the relaxation-time approximation, solve for $f$ in a weak field and show the Fermi sphere is shifted. By how much, in which direction?</p>",
"a": "<p><b>(1) Relaxation-time approximation.</b> The collision term is in general an integral over all $\\vk'$. The simplest model says collisions bring $f$ back towards equilibrium at a rate proportional to the deviation: </p><div class=\"dm\">$$ \\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}=-\\frac{f(\\vk)-f_0(\\vk)}{\\tau}\\qquad(9.14). $$</div><p> If the field is switched off, $f-f_0$ decays as $\\ee^{-t/\\tau}$. So $\\tau$, the <b>relaxation time</b>, is roughly the time between collisions.</p><p><b>(2) Insert $\\mathbf F=-e\\vE$</b> in <a class=\"xr\" href=\"#b/eq:boltzsimple\">(9.13)</a>: </p><div class=\"dm\">$$ -\\frac{e\\vE}{\\hbar}\\cdot\\nabla_{\\vk}f=-\\frac{f-f_0}{\\tau}\\quad\\Longrightarrow\\quad f(\\vk)=f_0(\\vk)+\\frac{e\\tau}{\\hbar}\\vE\\cdot\\nabla_{\\vk}f. $$</div><p><b>(3) Weak field</b> (the regime of Ohm's law). $f$ differs little from $f_0$, so on the right we may use $\\nabla_{\\vk}f\\approx\\nabla_{\\vk}f_0$. The right side is then the first two terms of a Taylor series: </p><div class=\"dm\">$$ f(\\vk)\\approx f_0(\\vk)+\\frac{e\\tau}{\\hbar}\\vE\\cdot\\nabla_{\\vk}f_0\\approx f_0\\Bigl(\\vk+\\frac{e\\tau}{\\hbar}\\vE\\Bigr)\\qquad(9.15). $$</div><p><b>(4) Meaning.</b> The equilibrium distribution is <b>rigidly shifted</b> in $k$-space by </p><div class=\"dm\">$$ \\delta\\vk=-\\frac{e\\tau\\vE}{\\hbar}. $$</div><p> This is opposite to the field, in the direction of the force on electrons. It is the distance $\\hbar\\dot\\vk=-e\\vE$ would move them in a time $\\tau$, which makes sense.</p><p><b>(5) Who changes.</b> Only states near the Fermi surface change their occupation: one side gains, the other loses (<a class=\"xr\" href=\"#b/fig:shifted\">Fig.&nbsp;9.3</a>). In 1D at $T=0$ there are now more electrons with $k&lt;0$ than with $k&gt;0$.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Relaxation-time approximation.</b> The collision term is in general an integral over all $\\vk'$. The simplest model says collisions bring $f$ back towards equilibrium at a rate proportional to the deviation: </p><div class=\"dm\">$$ \\Bigl(\\frac{\\partial f}{\\partial t}\\Bigr)_{\\mathrm{coll}}=-\\frac{f(\\vk)-f_0(\\vk)}{\\tau}\\qquad(9.14). $$</div><p> If the field is switched off, $f-f_0$ decays as $\\ee^{-t/\\tau}$. So $\\tau$, the <b>relaxation time</b>, is roughly the time between collisions.</p>",
"<p><b>Insert $\\mathbf F=-e\\vE$</b> in <a class=\"xr\" href=\"#b/eq:boltzsimple\">(9.13)</a>: </p><div class=\"dm\">$$ -\\frac{e\\vE}{\\hbar}\\cdot\\nabla_{\\vk}f=-\\frac{f-f_0}{\\tau}\\quad\\Longrightarrow\\quad f(\\vk)=f_0(\\vk)+\\frac{e\\tau}{\\hbar}\\vE\\cdot\\nabla_{\\vk}f. $$</div>",
"<p><b>Weak field</b> (the regime of Ohm's law). $f$ differs little from $f_0$, so on the right we may use $\\nabla_{\\vk}f\\approx\\nabla_{\\vk}f_0$. The right side is then the first two terms of a Taylor series: </p><div class=\"dm\">$$ f(\\vk)\\approx f_0(\\vk)+\\frac{e\\tau}{\\hbar}\\vE\\cdot\\nabla_{\\vk}f_0\\approx f_0\\Bigl(\\vk+\\frac{e\\tau}{\\hbar}\\vE\\Bigr)\\qquad(9.15). $$</div>",
"<p><b>Meaning.</b> The equilibrium distribution is <b>rigidly shifted</b> in $k$-space by </p><div class=\"dm\">$$ \\delta\\vk=-\\frac{e\\tau\\vE}{\\hbar}. $$</div><p> This is opposite to the field, in the direction of the force on electrons. It is the distance $\\hbar\\dot\\vk=-e\\vE$ would move them in a time $\\tau$, which makes sense.</p>",
"<p><b>Who changes.</b> Only states near the Fermi surface change their occupation: one side gains, the other loses (<a class=\"xr\" href=\"#b/fig:shifted\">Fig.&nbsp;9.3</a>). In 1D at $T=0$ there are now more electrons with $k&lt;0$ than with $k&gt;0$.</p>"
]
},
"secs": [
"sec:ohm"
],
"secn": [
"9.10"
],
"figs": [
"fig:shifted"
]
},
{
"id": "9.16",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a> Relaxation time and Ohm's law",
"k": "D",
"s": true,
"q": "<p>Compute the current from the shifted distribution and get $\\sigma$. In what does it differ from Drude?</p>",
"a": "<p><b>(1) Current.</b> </p><div class=\"dm\">$$ \\vj=-e\\int\\frac{2\\dd^3k}{(2\\pi)^3}\\vv(\\vk)f(\\vk). $$</div><p> The $f_0$ part gives zero, as in equilibrium.</p><p><b>(2) The deviation.</b> Use $\\nabla_{\\vk}f_0=\\frac{\\partial f_0}{\\partial E}\\nabla_{\\vk}E=\\frac{\\partial f_0}{\\partial E}\\hbar\\vv$. Then </p><div class=\"dm\">$$ f-f_0=\\frac{e\\tau}{\\hbar}\\vE\\cdot\\hbar\\vv\\frac{\\partial f_0}{\\partial E} $$</div><p> and </p><div class=\"dm\">$$ \\vj=e^2\\tau\\int\\frac{2\\dd^3k}{(2\\pi)^3}\\vv(\\vv\\cdot\\vE)\\Bigl(-\\frac{\\partial f_0}{\\partial E}\\Bigr). $$</div><p><b>(3) Only the Fermi surface.</b> At low $T$, $-\\partial f_0/\\partial E$ is a sharp peak at $\\EF$, of width a few $\\kB T$, so only electrons at the Fermi surface contribute.</p><p><b>(4) Free-electron-like bands.</b> The integral gives </p><div class=\"dm\">$$ \\vj=\\sigma\\vE,\\qquad\\sigma=\\frac{ne^2\\tau}{m^*},\\qquad\\rho=\\frac{1}{\\sigma}=\\frac{m^*}{ne^2\\tau}\\qquad(9.16). $$</div><p> This is Ohm's law: $j\\propto E$, because the excess of electrons moving one way is proportional to the shift, which is proportional to $E$.</p><p><b>(5) Differences from Drude.</b> It has the form of the old Drude formula, but:</p><ul><li>the mass is $m^*$, not $m$; </li><li>$\\tau$ is the relaxation time of the electrons <em>at the Fermi level</em>; </li><li>Drude assumed all electrons take part. In reality only those near $\\EF$ do, and the formula contains the total $n$ only because, for free electrons, the Fermi-surface quantities ($g(\\EF)$ and $v_F^2$) combine into $n/m^*$. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>Current.</b> </p><div class=\"dm\">$$ \\vj=-e\\int\\frac{2\\dd^3k}{(2\\pi)^3}\\vv(\\vk)f(\\vk). $$</div><p> The $f_0$ part gives zero, as in equilibrium.</p>",
"<p><b>The deviation.</b> Use $\\nabla_{\\vk}f_0=\\frac{\\partial f_0}{\\partial E}\\nabla_{\\vk}E=\\frac{\\partial f_0}{\\partial E}\\hbar\\vv$. Then </p><div class=\"dm\">$$ f-f_0=\\frac{e\\tau}{\\hbar}\\vE\\cdot\\hbar\\vv\\frac{\\partial f_0}{\\partial E} $$</div><p> and </p><div class=\"dm\">$$ \\vj=e^2\\tau\\int\\frac{2\\dd^3k}{(2\\pi)^3}\\vv(\\vv\\cdot\\vE)\\Bigl(-\\frac{\\partial f_0}{\\partial E}\\Bigr). $$</div>",
"<p><b>Only the Fermi surface.</b> At low $T$, $-\\partial f_0/\\partial E$ is a sharp peak at $\\EF$, of width a few $\\kB T$, so only electrons at the Fermi surface contribute.</p>",
"<p><b>Free-electron-like bands.</b> The integral gives </p><div class=\"dm\">$$ \\vj=\\sigma\\vE,\\qquad\\sigma=\\frac{ne^2\\tau}{m^*},\\qquad\\rho=\\frac{1}{\\sigma}=\\frac{m^*}{ne^2\\tau}\\qquad(9.16). $$</div><p> This is Ohm's law: $j\\propto E$, because the excess of electrons moving one way is proportional to the shift, which is proportional to $E$.</p>",
"<p><b>Differences from Drude.</b> It has the form of the old Drude formula, but:</p><ul><li>the mass is $m^*$, not $m$; </li><li>$\\tau$ is the relaxation time of the electrons <em>at the Fermi level</em>; </li><li>Drude assumed all electrons take part. In reality only those near $\\EF$ do, and the formula contains the total $n$ only because, for free electrons, the Fermi-surface quantities ($g(\\EF)$ and $v_F^2$) combine into $n/m^*$. </li></ul>"
]
},
"secs": [
"sec:ohm"
],
"secn": [
"9.10"
],
"figs": [
"fig:shifted"
]
},
{
"id": "9.17",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a> Relaxation time and Ohm's law",
"k": "C",
"s": true,
"q": "<p>Numbers for copper: $\\tau$ and the mean free path. What do they say about Drude's picture?</p>",
"a": "<p><b>Relaxation time.</b> $\\sigma=5.96\\cdot10^7$&thinsp;S/m and $n=8.47\\cdot10^{28}$&thinsp;m$^{-3}$: </p><div class=\"dm\">$$ \\tau=\\frac{m\\sigma}{ne^2}=\\frac{9.1\\cdot10^{-31}\\cdot5.96\\cdot10^7}{8.47\\cdot10^{28}\\cdot(1.6\\cdot10^{-19})^2}\\approx2.5\\cdot10^{-14}\\text{ s}. $$</div><p><b>Mean free path.</b> With $v_F\\approx1.6\\cdot10^6$&thinsp;m/s (from $\\EF=7$&thinsp;eV), $\\ell=v_F\\tau\\approx400$&thinsp;Å. That is about 150 lattice spacings.</p><p><b>Verdict on Drude.</b> Drude's picture had electrons colliding with every ion, which would give $\\ell\\sim a$. In reality $\\ell\\gg a$, which is consistent with Bloch: a perfect lattice does not scatter. Only defects and vibrations do.</p>",
"secs": [
"sec:ohm"
],
"secn": [
"9.10"
],
"figs": []
},
{
"id": "9.18",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a> What scatters electrons",
"k": "S",
"s": true,
"q": "<p>List the scattering mechanisms with their temperature dependence, and state Matthiessen's rule.</p>",
"a": "<p><b>Principle.</b> A perfect static lattice does not scatter Bloch electrons. Collisions come from whatever breaks the perfect periodicity.</p><p><b>Mechanisms.</b></p><ol><li><b>Defects and impurities.</b> Elastic scattering: the energy is unchanged and $\\vk$ changes. The rate is independent of temperature. </li><li><b>Phonons</b>, lattice vibrations acting as moving defects. Energy and crystal momentum are conserved: </p><div class=\"dm\">$$ E(\\vk')-E(\\vk)=\\pm\\hbar\\omega(\\vq),\\qquad\\vk'-\\vk=\\pm\\vq+\\vG $$</div><p> (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>). The rate grows with the number of phonons: $\\rho_{\\mathrm{ph}}\\propto T$ at high $T$, where the phonon number is $\\propto T$, and $\\propto T^5$ at low $T$. </li><li><b>Other electrons.</b> Strongly reduced near $\\EF$ by the Pauli principle: an electron can only scatter into empty states. </li></ol><p><b>Matthiessen's rule.</b> Independent rates add, $1/\\tau=1/\\tau_{\\mathrm{def}}+1/\\tau_{\\mathrm{ph}}$, so </p><div class=\"dm\">$$ \\rho(T)=\\rho_{\\mathrm{def}}+\\rho_{\\mathrm{ph}}(T). $$</div><p> This is a residual resistivity at $T\\to0$, set by purity, plus a part that grows with $T$. A superconductor instead drops to exactly zero at $\\Tc$ (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:sc\">12</a>).</p>",
"secs": [
"sec:scattering"
],
"secn": [
"9.11"
],
"figs": []
},
{
"id": "9.19",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>The Boltzmann equation uses Liouville's theorem. Say exactly where and why it is needed.</p>",
"a": "<p><b>Where.</b> In the step from “the electrons in $\\dd^3r\\,\\dd^3k$ at $t$ are in $\\dd^3r'\\,\\dd^3k'$ at $t+\\dd t$” to “$f$ is constant along the motion” <a class=\"xr\" href=\"#b/eq:fconst\">(9.11)</a>.</p><p><b>Why.</b> $f$ is a density, a number divided by a phase-space volume. If the number of electrons is unchanged (no collisions) but the volume changed, the density would change. Liouville (<a class=\"xr\" href=\"#b/sec:liouville\">§5.3</a>) guarantees that the volume does not change. Here it applies to the semiclassical motion $(\\dot\\vr,\\dot\\vk)=(\\vv,\\mathbf F/\\hbar)$, which is Hamiltonian-like.</p><p><b>Difference.</b> In statistical physics, $\\rho$ lives in the $6N$-dimensional space of the whole system. Here $f$ lives in the 6-dimensional space of one electron, and collisions are added as an extra term.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "9.20",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Why do only electrons near $\\EF$ count, here and in two other places of the book? What is the common reason?</p>",
"a": "<p><b>Here.</b> The conductivity contains $-\\partial f_0/\\partial E$, which is peaked at $\\EF$, so only Fermi-surface electrons carry the extra current.</p><p><b>Electronic specific heat</b> (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>). Only electrons within $\\sim\\kB T$ of $\\EF$ can be excited, which gives $C\\propto T$ and a tiny $C_{\\mathrm{el}}$.</p><p><b>Electron–electron scattering and BCS.</b> Electron–electron scattering is suppressed by Pauli. In BCS only electrons within $\\hbar\\omega_D$ of $\\EF$ pair (<a class=\"xr\" href=\"#b/app:bcs\">§B.4</a>).</p><p><b>Common reason.</b> The Pauli principle in a degenerate Fermi gas, $T\\ll T_F$ (<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a>). Deep electrons have all neighbouring states occupied, so they cannot change state with a small energy. Only at the Fermi surface are there empty states nearby.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "9.21",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>Phonons scatter electrons with $\\vk'-\\vk=\\pm\\vq+\\vG$. Where else does this conservation law appear?</p>",
"a": "<p><b>The law.</b> Crystal momentum is conserved in collisions up to a reciprocal-lattice vector (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>). It is a consequence of discrete translation symmetry.</p><p><b>Other places.</b></p><ul><li><b>Inelastic neutron scattering:</b> $\\vk-\\vk'=\\pm\\vq+\\vG$ together with energy conservation <a class=\"xr\" href=\"#b/eq:neutroncons\">(10.17)</a>. This is how phonon dispersions are measured. </li><li><b>Phonon–phonon collisions:</b> normal ($\\vG=0$) and Umklapp ($\\vG\\ne0$) processes. Only Umklapp limits the thermal conductivity (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>). </li><li><b>Diffraction</b> is its elastic limit with no phonon: $\\vk'=\\vk+\\vG$ <a class=\"xr\" href=\"#b/eq:laue\">(4.3)</a>. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "9.22",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “Effective mass and Bloch oscillations”. Plan in four points.</p>",
"a": "<ol><li><b>Why semiclassical.</b><ul><li>Packets must be $\\gg a$ (the estimate). </li><li>Ehrenfest: the periodic force averages out. </li><li>$v=\\frac1\\hbar\\dd E/\\dd k$ is the group velocity. </li><li>$\\hbar\\dot k=F$ from $\\dd E=Fv\\,\\dd t$; crystal momentum. </li></ul></li><li><b>Effective mass.</b> $a=\\hbar^{-2}(\\dd^2E/\\dd k^2)F$; the 3D tensor; $m^*=m$ for free electrons. Sketch $E$, $v$ and $1/m^*$ for a cosine band (infinite at the inflection point, negative at the top). Small gaps give light, narrow bands heavy. Cyclotron resonance. </li><li><b>Constant field.</b> $k$ moves uniformly; $v$ and $x$ oscillate. The formulas $\\omega_B=eEa/\\hbar$ and amplitude $W/eE$ (energy conservation); no drift. </li><li><b>Why not seen.</b> $10^{-10}$&thinsp;s to reach the edge $\\gg\\tau\\sim10^{-14}$&thinsp;s. Where seen: superlattices (1992) and cold atoms. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Why semiclassical.</b></p><ul><li>Packets must be $\\gg a$ (the estimate). </li><li>Ehrenfest: the periodic force averages out. </li><li>$v=\\frac1\\hbar\\dd E/\\dd k$ is the group velocity. </li><li>$\\hbar\\dot k=F$ from $\\dd E=Fv\\,\\dd t$; crystal momentum. </li></ul>",
"<p><b>Effective mass.</b> $a=\\hbar^{-2}(\\dd^2E/\\dd k^2)F$; the 3D tensor; $m^*=m$ for free electrons. Sketch $E$, $v$ and $1/m^*$ for a cosine band (infinite at the inflection point, negative at the top). Small gaps give light, narrow bands heavy. Cyclotron resonance.</p>",
"<p><b>Constant field.</b> $k$ moves uniformly; $v$ and $x$ oscillate. The formulas $\\omega_B=eEa/\\hbar$ and amplitude $W/eE$ (energy conservation); no drift.</p>",
"<p><b>Why not seen.</b> $10^{-10}$&thinsp;s to reach the edge $\\gg\\tau\\sim10^{-14}$&thinsp;s. Where seen: superlattices (1992) and cold atoms.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "9.23",
"t": "transport",
"ch": "9",
"chap": "How electrons move: transport",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>July 2024: “Semiclassical model of transport”. Plan in four points.</p>",
"a": "<ol><li><b>No current in equilibrium,</b> because $E(\\vk)=E(-\\vk)$. </li><li><b>One electron.</b> Packets $\\gg a$; group velocity; Ehrenfest and the periodic force averaging out; $\\hbar\\dot\\vk=-e(\\vE+\\vv\\times\\vB)$ derived; the effective mass. </li><li><b>Many electrons.</b> $f(\\vr,\\vk,t)$; Liouville gives $f$ constant along the motion; add collisions; Taylor expansion gives the Boltzmann equation (name the terms); the homogeneous stationary case; the relaxation time. </li><li><b>Result.</b> The shifted Fermi sphere, $\\delta\\vk=-e\\tau\\vE/\\hbar$. Only electrons at $\\EF$ count. $\\sigma=ne^2\\tau/m^*$ versus Drude; copper numbers. Full bands carry no current, which gives holes. Scattering mechanisms and $\\rho(T)$ (Matthiessen). </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>No current in equilibrium,</b> because $E(\\vk)=E(-\\vk)$.</p>",
"<p><b>One electron.</b> Packets $\\gg a$; group velocity; Ehrenfest and the periodic force averaging out; $\\hbar\\dot\\vk=-e(\\vE+\\vv\\times\\vB)$ derived; the effective mass.</p>",
"<p><b>Many electrons.</b> $f(\\vr,\\vk,t)$; Liouville gives $f$ constant along the motion; add collisions; Taylor expansion gives the Boltzmann equation (name the terms); the homogeneous stationary case; the relaxation time.</p>",
"<p><b>Result.</b> The shifted Fermi sphere, $\\delta\\vk=-e\\tau\\vE/\\hbar$. Only electrons at $\\EF$ count. $\\sigma=ne^2\\tau/m^*$ versus Drude; copper numbers. Full bands carry no current, which gives holes. Scattering mechanisms and $\\rho(T)$ (Matthiessen).</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "10.1",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:vibapprox\">§10.1</a>–<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a> Approximations and the general equations",
"k": "S",
"s": true,
"q": "<p>State the three approximations of lattice dynamics, with their justification and where they fail. Why not independent oscillators?</p>",
"a": "<p><b>(1) Classical ions.</b> Their de Broglie wavelength is much smaller than the lattice parameter: $\\lambda_{\\mathrm{th}}\\approx0.3$&thinsp;Å $\\ll a$ (<a class=\"xr\" href=\"#b/sec:ionsclassical\">§1.4</a>). So their motion follows Newton's laws. Only the <em>energy</em> will need to be quantised later (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>).</p><p><b>(2) Born–Oppenheimer.</b> At every instant the electrons are in their ground state for the current positions of the ions (<a class=\"xr\" href=\"#b/sec:BO\">§6.2</a>). So the force on an ion depends only on the positions of all the ions, through a potential energy $V(\\{\\vR\\})$.</p><p><b>(3) Harmonic.</b> The displacements are small, so the forces are proportional to them and $V$ contains only quadratic terms: each bond is a spring (<a class=\"xr\" href=\"#b/fig:potential\">Fig.&nbsp;1.1</a>). This <em>fails</em> for thermal expansion and thermal conductivity, which need the anharmonic terms (<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a>, <a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>).</p><p><b>Why not independent oscillators?</b> The simplest idea is that each atom oscillates on its own around its site (Einstein, <a class=\"xr\" href=\"#b/app:einstein\">§B.2</a>). It does not describe real solids: an atom moves because its neighbours pull it, so neighbouring motions are strongly correlated. The right objects are <em>collective</em> oscillations of the whole lattice, waves.</p>",
"secs": [
"sec:vibapprox",
"sec:latticeeqs"
],
"secn": [
"10.1",
"10.2"
],
"figs": [
"fig:potential"
]
},
{
"id": "10.2",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:vibapprox\">§10.1</a>–<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a> Approximations and the general equations",
"k": "D",
"s": true,
"q": "<p>Expand the potential energy, write the equations of motion and define the force-constant tensor. How many equations?</p>",
"a": "<p><b>Notation.</b> $\\mathbf u_{s,\\vR}(t)$ is the displacement of atom $s$ ($s=1,\\dots,n$, the atoms of the basis) in the cell at $\\vR$, and $M_s$ its mass. Indices $j,j'$ are Cartesian components.</p><p><b>Kinetic energy.</b> $E_k=\\frac12\\sum_{s,\\vR}M_s\\dot{\\mathbf u}_{s,\\vR}^2$.</p><p><b>Potential energy</b>, expanded around equilibrium: </p><div class=\"dm\">$$ V=V_0+\\underbrace{\\sum\\Bigl(\\frac{\\partial V}{\\partial u^j_{s\\vR}}\\Bigr)_0u^j_{s\\vR}}_{=0}+\\frac12\\sum\\Bigl(\\frac{\\partial^2V}{\\partial u^j_{s\\vR}\\partial u^{j'}_{s'\\vR'}}\\Bigr)_0u^j_{s\\vR}u^{j'}_{s'\\vR'}+\\dots\\qquad(10.1). $$</div><p> The linear term vanishes because at equilibrium all forces are zero. $V_0$ is a constant. The harmonic approximation keeps only the quadratic term.</p><p><b>Equations of motion.</b> Newton for each atom, with force $=-\\partial V/\\partial u$: </p><div class=\"dm\">$$ M_s\\ddot u^j_{s\\vR}=-\\sum_{s'\\vR'j'}\\Phi^{jj'}_{s\\vR,s'\\vR'}u^{j'}_{s'\\vR'},\\qquad\\Phi^{jj'}_{s\\vR,s'\\vR'}=\\Bigl(\\frac{\\partial^2V}{\\partial u^j_{s\\vR}\\partial u^{j'}_{s'\\vR'}}\\Bigr)_0\\qquad(10.2). $$</div><p> Mass times acceleration on the left. On the right, the sum of the forces caused by the displacements of <em>all</em> the atoms.</p><p><b>Force-constant tensor.</b> $\\Phi$ generalises the spring constant $K$ of $m\\ddot x=-Kx$: it gives the force in direction $j$ on atom $(s,\\vR)$ per unit displacement in direction $j'$ of atom $(s',\\vR')$.</p><p><b>Count.</b> $3nN$ coupled equations for $N$ cells, of order $10^{23}$.</p>",
"secs": [
"sec:vibapprox",
"sec:latticeeqs"
],
"secn": [
"10.1",
"10.2"
],
"figs": []
},
{
"id": "10.3",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:vibapprox\">§10.1</a>–<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a> Approximations and the general equations",
"k": "D",
"s": true,
"q": "<p>Use translational symmetry to reduce $3nN$ equations to $3n$: the three steps, and the dynamical matrix.</p>",
"a": "<p><b>Step 1: symmetry of $\\Phi$.</b> In a crystal, $\\Phi$ cannot depend on $\\vR$ and $\\vR'$ separately, only on their difference $\\mathbf h=\\vR'-\\vR$, itself a lattice vector: </p><div class=\"dm\">$$ M_s\\ddot{\\mathbf u}_{s,\\vR}=-\\sum_{s',\\mathbf h}\\Phi_{ss'}(\\mathbf h)\\mathbf u_{s',\\vR+\\mathbf h}\\qquad(10.3). $$</div><p> The equation is the same for atom $s$ in every cell.</p><p><b>Step 2: the form of the solutions.</b> Look for oscillations at one frequency $\\omega$ with the symmetry of the lattice. Equivalent atoms in different cells move with the same amplitude and direction $\\boldsymbol\\varepsilon_s$, and their motions differ only by a phase that is the same between any two neighbouring cells, of the form $\\ee^{\\ii\\vq\\cdot\\vR}$: </p><div class=\"dm\">$$ \\mathbf u_{s,\\vR}(t)=\\boldsymbol\\varepsilon_s\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}\\qquad(10.4). $$</div><p> These are plane waves with wave vector $\\vq$ and polarisation $\\boldsymbol\\varepsilon_s$. It is the same reasoning as the Bloch theorem. Taking the real part is allowed, because the equations are linear with real coefficients.</p><p><b>Step 3: insert.</b> We have $\\ddot{\\mathbf u}=-\\omega^2\\mathbf u$ and $\\mathbf u_{s',\\vR+\\mathbf h}=\\boldsymbol\\varepsilon_{s'}\\ee^{\\ii\\vq\\cdot\\mathbf h}\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$. Divide by the common factor $\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$: </p><div class=\"dm\">$$ M_s\\omega^2\\boldsymbol\\varepsilon_s=\\sum_{s'}D_{ss'}(\\vq)\\boldsymbol\\varepsilon_{s'},\\qquad D_{ss'}(\\vq)=\\sum_{\\mathbf h}\\Phi_{ss'}(\\mathbf h)\\ee^{\\ii\\vq\\cdot\\mathbf h}\\qquad(10.5). $$</div><p><b>Result.</b> The unknowns are now just <em>numbers</em> ($\\boldsymbol\\varepsilon_s$), not functions of time, and only the $n$ atoms of one cell appear: $3n$ equations. $D(\\vq)$, the <b>dynamical matrix</b>, is the Fourier transform of the force constants.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Symmetry of $\\Phi$.</b> In a crystal, $\\Phi$ cannot depend on $\\vR$ and $\\vR'$ separately, only on their difference $\\mathbf h=\\vR'-\\vR$, itself a lattice vector: </p><div class=\"dm\">$$ M_s\\ddot{\\mathbf u}_{s,\\vR}=-\\sum_{s',\\mathbf h}\\Phi_{ss'}(\\mathbf h)\\mathbf u_{s',\\vR+\\mathbf h}\\qquad(10.3). $$</div><p> The equation is the same for atom $s$ in every cell.</p>",
"<p><b>The form of the solutions.</b> Look for oscillations at one frequency $\\omega$ with the symmetry of the lattice. Equivalent atoms in different cells move with the same amplitude and direction $\\boldsymbol\\varepsilon_s$, and their motions differ only by a phase that is the same between any two neighbouring cells, of the form $\\ee^{\\ii\\vq\\cdot\\vR}$: </p><div class=\"dm\">$$ \\mathbf u_{s,\\vR}(t)=\\boldsymbol\\varepsilon_s\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}\\qquad(10.4). $$</div><p> These are plane waves with wave vector $\\vq$ and polarisation $\\boldsymbol\\varepsilon_s$. It is the same reasoning as the Bloch theorem. Taking the real part is allowed, because the equations are linear with real coefficients.</p>",
"<p><b>Insert.</b> We have $\\ddot{\\mathbf u}=-\\omega^2\\mathbf u$ and $\\mathbf u_{s',\\vR+\\mathbf h}=\\boldsymbol\\varepsilon_{s'}\\ee^{\\ii\\vq\\cdot\\mathbf h}\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$. Divide by the common factor $\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$: </p><div class=\"dm\">$$ M_s\\omega^2\\boldsymbol\\varepsilon_s=\\sum_{s'}D_{ss'}(\\vq)\\boldsymbol\\varepsilon_{s'},\\qquad D_{ss'}(\\vq)=\\sum_{\\mathbf h}\\Phi_{ss'}(\\mathbf h)\\ee^{\\ii\\vq\\cdot\\mathbf h}\\qquad(10.5). $$</div>"
]
},
"secs": [
"sec:vibapprox",
"sec:latticeeqs"
],
"secn": [
"10.1",
"10.2"
],
"figs": []
},
{
"id": "10.4",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:vibapprox\">§10.1</a>–<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a> Approximations and the general equations",
"k": "S",
"s": true,
"q": "<p>What are the dispersion relations and the normal modes? Why is $\\omega_s(\\vq+\\vG)=\\omega_s(\\vq)$?</p>",
"a": "<p><b>Dispersion relations.</b> <a class=\"xr\" href=\"#b/eq:dynmatrix\">(10.5)</a> is an eigenvalue problem for $\\omega^2$. Non-trivial solutions require </p><div class=\"dm\">$$ \\det[D(\\vq)-\\omega^2M]=0, $$</div><p> an equation of degree $3n$ in $\\omega^2$. For each $\\vq$ there are $3n$ solutions $\\omega_s(\\vq)$: the <b>branches</b>.</p><p><b>Periodic.</b> </p><div class=\"dm\">$$ \\omega_s(\\vq+\\vG)=\\omega_s(\\vq)\\qquad(10.6), $$</div><p> because in $D(\\vq)$ the extra factor is $\\ee^{\\ii\\vG\\cdot\\mathbf h}=1$ for every lattice vector $\\mathbf h$. So $D(\\vq+\\vG)=D(\\vq)$, and all distinct modes are found in the first Brillouin zone, as for electrons.</p><p><b>Even.</b> $\\omega_s(-\\vq)=\\omega_s(\\vq)$, since $\\Phi$ is real and $D(-\\vq)=D(\\vq)^*$ has the same eigenvalues.</p><p><b>Normal modes.</b> The combinations of displacements that solve <a class=\"xr\" href=\"#b/eq:dynmatrix\">(10.5)</a>. Each one is an <em>independent</em> harmonic oscillator with frequency $\\omega_s(\\vq)$, and any motion of the lattice is a superposition of them. So a crystal is a set of $3nN$ independent oscillators, and this is what makes the quantisation of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a> so simple.</p>",
"secs": [
"sec:vibapprox",
"sec:latticeeqs"
],
"secn": [
"10.1",
"10.2"
],
"figs": []
},
{
"id": "10.5",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:monochain\">§10.3</a> The chain of equal atoms",
"k": "D",
"s": true,
"q": "<p>Derive the dispersion relation of the monoatomic chain.</p>",
"a": "<p><b>Model.</b> $N$ atoms of mass $M$, spacing $a$, connected by identical springs $K$. Each atom feels only its two neighbours, and in 1D only displacements $u_n$ along the chain.</p><p><b>(1) Equation of motion.</b> The force on atom $n$ is $K$ times the stretching of each of its two springs: </p><div class=\"dm\">$$ M\\ddot u_n=K(u_{n+1}-u_n)+K(u_{n-1}-u_n)=-K(2u_n-u_{n+1}-u_{n-1})\\qquad(10.7). $$</div><p><b>(2) Trial solution.</b> $u_n(t)=U\\ee^{\\ii(qna-\\omega t)}$. Then $u_{n\\pm1}=u_n\\ee^{\\pm\\ii qa}$ and $\\ddot u_n=-\\omega^2u_n$.</p><p><b>(3) Insert and divide by $u_n$.</b> </p><div class=\"dm\">$$ -M\\omega^2=-K(2-\\ee^{\\ii qa}-\\ee^{-\\ii qa})=-2K(1-\\cos qa)=-4K\\sin^2\\frac{qa}{2}\\qquad(10.8), $$</div><p> using $\\ee^{\\ii x}+\\ee^{-\\ii x}=2\\cos x$ and $1-\\cos x=2\\sin^2(x/2)$.</p><p><b>(4) Result.</b> </p><div class=\"dm\">$$ \\omega(q)=2\\sqrt{\\frac KM}\\Bigl|\\sin\\frac{qa}{2}\\Bigr|\\qquad(10.9). $$</div><p> The equation fixes $\\omega^2$, and only $\\omega&gt;0$ has a meaning. The $N$ equations have become one, for any $n$, which is the symmetry at work.</p>",
"o": {
"intro": "<p><b>Model.</b> $N$ atoms of mass $M$, spacing $a$, connected by identical springs $K$. Each atom feels only its two neighbours, and in 1D only displacements $u_n$ along the chain.</p>",
"steps": [
"<p><b>Equation of motion.</b> The force on atom $n$ is $K$ times the stretching of each of its two springs: </p><div class=\"dm\">$$ M\\ddot u_n=K(u_{n+1}-u_n)+K(u_{n-1}-u_n)=-K(2u_n-u_{n+1}-u_{n-1})\\qquad(10.7). $$</div>",
"<p><b>Trial solution.</b> $u_n(t)=U\\ee^{\\ii(qna-\\omega t)}$. Then $u_{n\\pm1}=u_n\\ee^{\\pm\\ii qa}$ and $\\ddot u_n=-\\omega^2u_n$.</p>",
"<p><b>Insert and divide by $u_n$.</b> </p><div class=\"dm\">$$ -M\\omega^2=-K(2-\\ee^{\\ii qa}-\\ee^{-\\ii qa})=-2K(1-\\cos qa)=-4K\\sin^2\\frac{qa}{2}\\qquad(10.8), $$</div><p> using $\\ee^{\\ii x}+\\ee^{-\\ii x}=2\\cos x$ and $1-\\cos x=2\\sin^2(x/2)$.</p>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\omega(q)=2\\sqrt{\\frac KM}\\Bigl|\\sin\\frac{qa}{2}\\Bigr|\\qquad(10.9). $$</div><p> The equation fixes $\\omega^2$, and only $\\omega&gt;0$ has a meaning. The $N$ equations have become one, for any $n$, which is the symmetry at work.</p>"
]
},
"secs": [
"sec:monochain"
],
"secn": [
"10.3"
],
"figs": [
"fig:chain",
"fig:aliasing"
]
},
{
"id": "10.6",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:monochain\">§10.3</a> The chain of equal atoms",
"k": "S",
"s": true,
"q": "<p>List the properties of the monoatomic dispersion: periodicity, long waves, zone edge, in between. Give the typical numbers.</p>",
"a": "<p><b>Periodic</b> in $q$ with period $2\\pi/a$, the reciprocal-lattice spacing. The 1BZ is $-\\pi/a&lt;q\\le\\pi/a$ (<a class=\"xr\" href=\"#b/fig:chain\">Fig.&nbsp;10.1</a>).</p><p><b>Long wavelengths</b> ($q\\ll\\pi/a$, $\\lambda\\gg a$). $\\sin(qa/2)\\approx qa/2$, so </p><div class=\"dm\">$$ \\omega\\approx a\\sqrt{\\frac KM}\\,q=v_sq,\\qquad v_s=a\\sqrt{\\frac KM}\\qquad(10.10). $$</div><ul><li>All long waves travel at the same speed: <b>sound waves</b>, hence “acoustic”. </li><li>Phase and group velocity coincide, so a packet keeps its shape. </li><li>Neighbouring atoms move almost together, with phase difference $qa\\ll\\pi$. </li></ul><p><b>Numbers.</b> $a=3\\cdot10^{-10}$&thinsp;m, $M=10^{-25}$&thinsp;kg and $K=10$&thinsp;N/m give $\\sqrt{K/M}=10^{13}$&thinsp;s$^{-1}$ and $v_s=3\\cdot10^3$&thinsp;m/s, a typical sound speed ($10^3$–$10^4$&thinsp;m/s). A 440&thinsp;Hz note has $\\lambda=v_s/f\\approx7$&thinsp;m: audible sound is the extreme $q\\to0$ limit.</p><p><b>Zone edge</b> ($q=\\pi/a$, $\\lambda=2a$).</p><ul><li>Neighbouring atoms move in <em>antiphase</em>. </li><li>$\\dd\\omega/\\dd q=0$: the group velocity vanishes, a standing wave, exactly like the electron standing waves at the zone edge. </li><li>The frequency is maximum: $\\omega_{\\max}=2\\sqrt{K/M}=2\\cdot10^{13}$&thinsp;s$^{-1}$, $f\\approx3$&thinsp;THz (infrared), $\\hbar\\omega\\sim10$&thinsp;meV. </li></ul><p><b>In between.</b> The relation is not linear, so waves with different $q$ travel at different speeds and a packet spreads (dispersion).</p><p><b>What travels.</b> Each ion only oscillates around its own site. What travels along the chain is the <em>pattern</em> of displacements, at speed $v_s$. The maximum ion velocity $\\omega U$ is tiny for small $U$.</p>",
"secs": [
"sec:monochain"
],
"secn": [
"10.3"
],
"figs": [
"fig:chain",
"fig:aliasing"
]
},
{
"id": "10.7",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:monochain\">§10.3</a> The chain of equal atoms",
"k": "D",
"s": false,
"q": "<p>Show that $q$ and $q+2\\pi/a$ are the same wave. What does this imply?</p>",
"a": "<p><b>Calculation.</b> </p><div class=\"dm\">$$ u_n=U\\ee^{\\ii[(q+2\\pi/a)na-\\omega t]}=U\\ee^{\\ii(qna-\\omega t)}\\ee^{2\\pi\\ii n}=U\\ee^{\\ii(qna-\\omega t)}, $$</div><p> since $\\ee^{2\\pi\\ii n}=1$ for integer $n$. Every atom has exactly the same displacement.</p><p><b>Picture</b> (<a class=\"xr\" href=\"#b/fig:aliasing\">Fig.&nbsp;10.2</a>). The wave $q+2\\pi/a$ has a shorter wavelength and wiggles between the atoms. But what happens between the atoms has no meaning, because there is nothing there. Both waves take the same values on every atom.</p><p><b>Implication.</b> $q$ is defined only modulo $2\\pi/a$, so all distinct modes are in the 1BZ. This also explains why $\\hbar q$ cannot be a true momentum: no physical momentum is ambiguous by $2\\pi\\hbar/a$.</p>",
"secs": [
"sec:monochain"
],
"secn": [
"10.3"
],
"figs": [
"fig:aliasing",
"fig:chain"
]
},
{
"id": "10.8",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a> Two atoms per cell",
"k": "D",
"s": true,
"q": "<p>Diatomic chain: write the equations, the $2\\times2$ matrix, and derive $\\omega_\\pm^2$.</p>",
"a": "<p><b>Model.</b> Alternating masses $M$ (displacements $U_n$) and $m&lt;M$ (displacements $V_n$), with equal springs $K$. The cell has length $a$, the distance between two equal atoms; neighbouring different atoms are $a/2$ apart. The phase between cells is $\\ee^{\\ii qa}$ and the 1BZ is $|q|\\le\\pi/a$.</p><p><b>(1) Equations.</b> $V_{n-1}$ is to the left of $U_n$ and $V_n$ to its right; $U_{n+1}$ is to the right of $V_n$: </p><div class=\"dm\">$$ \\begin{gathered}M\\ddot U_n=-K(U_n-V_n)-K(U_n-V_{n-1}),\\\\m\\ddot V_n=-K(V_n-U_{n+1})-K(V_n-U_n)\\qquad(10.11).\\end{gathered} $$</div><p><b>(2) Plane waves.</b> $U_n=U\\ee^{\\ii(qna-\\omega t)}$ and $V_n=V\\ee^{\\ii(qna-\\omega t)}$, so $V_{n-1}=V_n\\ee^{-\\ii qa}$ and $U_{n+1}=U_n\\ee^{\\ii qa}$. Divide by the exponential: </p><div class=\"dm\">$$ \\begin{pmatrix}2K-M\\omega^2&amp;-K(1+\\ee^{-\\ii qa})\\\\-K(1+\\ee^{\\ii qa})&amp;2K-m\\omega^2\\end{pmatrix}\\begin{pmatrix}U\\\\V\\end{pmatrix}=0\\qquad(10.12). $$</div><p> The off-diagonal elements are complex conjugates: the matrix is Hermitian, as it must be for real $\\omega^2$.</p><p><b>(3) Determinant.</b> With $|1+\\ee^{\\ii qa}|^2=2+2\\cos qa=4\\cos^2\\frac{qa}{2}$: </p><div class=\"dm\">$$ (2K-M\\omega^2)(2K-m\\omega^2)-4K^2\\cos^2\\frac{qa}{2}=0. $$</div><p> Expand, using $4K^2-4K^2\\cos^2=4K^2\\sin^2$: </p><div class=\"dm\">$$ mM\\omega^4-2K(m+M)\\omega^2+4K^2\\sin^2\\frac{qa}{2}=0. $$</div><p><b>(4) Solve the quadratic in $\\omega^2$</b>: </p><div class=\"dm\">$$ \\omega_\\pm^2=K\\Bigl(\\frac1m+\\frac1M\\Bigr)\\pm K\\sqrt{\\Bigl(\\frac1m+\\frac1M\\Bigr)^2-\\frac{4}{mM}\\sin^2\\frac{qa}{2}}\\qquad(10.13). $$</div><p> Two branches, because there are two atoms per cell.</p>",
"o": {
"intro": "<p><b>Model.</b> Alternating masses $M$ (displacements $U_n$) and $m&lt;M$ (displacements $V_n$), with equal springs $K$. The cell has length $a$, the distance between two equal atoms; neighbouring different atoms are $a/2$ apart. The phase between cells is $\\ee^{\\ii qa}$ and the 1BZ is $|q|\\le\\pi/a$.</p>",
"steps": [
"<p><b>Equations.</b> $V_{n-1}$ is to the left of $U_n$ and $V_n$ to its right; $U_{n+1}$ is to the right of $V_n$: </p><div class=\"dm\">$$ \\begin{gathered}M\\ddot U_n=-K(U_n-V_n)-K(U_n-V_{n-1}),\\\\m\\ddot V_n=-K(V_n-U_{n+1})-K(V_n-U_n)\\qquad(10.11).\\end{gathered} $$</div>",
"<p><b>Plane waves.</b> $U_n=U\\ee^{\\ii(qna-\\omega t)}$ and $V_n=V\\ee^{\\ii(qna-\\omega t)}$, so $V_{n-1}=V_n\\ee^{-\\ii qa}$ and $U_{n+1}=U_n\\ee^{\\ii qa}$. Divide by the exponential: </p><div class=\"dm\">$$ \\begin{pmatrix}2K-M\\omega^2&amp;-K(1+\\ee^{-\\ii qa})\\\\-K(1+\\ee^{\\ii qa})&amp;2K-m\\omega^2\\end{pmatrix}\\begin{pmatrix}U\\\\V\\end{pmatrix}=0\\qquad(10.12). $$</div><p> The off-diagonal elements are complex conjugates: the matrix is Hermitian, as it must be for real $\\omega^2$.</p>",
"<p><b>Determinant.</b> With $|1+\\ee^{\\ii qa}|^2=2+2\\cos qa=4\\cos^2\\frac{qa}{2}$: </p><div class=\"dm\">$$ (2K-M\\omega^2)(2K-m\\omega^2)-4K^2\\cos^2\\frac{qa}{2}=0. $$</div><p> Expand, using $4K^2-4K^2\\cos^2=4K^2\\sin^2$: </p><div class=\"dm\">$$ mM\\omega^4-2K(m+M)\\omega^2+4K^2\\sin^2\\frac{qa}{2}=0. $$</div>",
"<p><b>Solve the quadratic in $\\omega^2$</b>: </p><div class=\"dm\">$$ \\omega_\\pm^2=K\\Bigl(\\frac1m+\\frac1M\\Bigr)\\pm K\\sqrt{\\Bigl(\\frac1m+\\frac1M\\Bigr)^2-\\frac{4}{mM}\\sin^2\\frac{qa}{2}}\\qquad(10.13). $$</div><p> Two branches, because there are two atoms per cell.</p>"
]
},
"secs": [
"sec:diatomic"
],
"secn": [
"10.4"
],
"figs": [
"fig:diatomic"
]
},
{
"id": "10.9",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a> Two atoms per cell",
"k": "D",
"s": true,
"q": "<p>Analyse the limits: acoustic at small $q$, optical at $q=0$, both at $q=\\pi/a$. What happens for $m=M$?</p>",
"a": "<p><b>Acoustic, minus sign, $q\\to0$.</b> Write $S=\\frac1m+\\frac1M$ and expand the root, $\\sqrt{S^2-x}\\approx S-x/(2S)$, with $x=\\frac{4}{mM}\\sin^2\\frac{qa}{2}\\approx\\frac{q^2a^2}{mM}$: </p><div class=\"dm\">$$ \\omega_-^2\\approx\\frac{K}{2(m+M)}q^2a^2,\\qquad\\omega_-\\approx v_sq,\\qquad v_s=a\\sqrt{\\frac{K}{2(m+M)}}. $$</div><p> It is linear, like sound. From the first row at $\\omega=0$, $q=0$: $2KU-2KV=0$, so $U=V$. The two atoms of the cell <em>move together</em>, a sound wave.</p><p><b>Optical, plus sign, $q=0$.</b> $\\omega_+^2=2K(\\frac1m+\\frac1M)$. The first row gives $(2K-M\\omega_+^2)U=2KV$, that is $-\\frac{2KM}{m}U=2KV$: </p><div class=\"dm\">$$ MU+mV=0\\qquad(10.14). $$</div><p> The two atoms move in <em>antiphase</em> and the centre of mass of the cell stays at rest. This mode has no equivalent in the monoatomic chain.</p><p><b>Zone edge, $q=\\pi/a$.</b> $\\sin^2=1$ and the root becomes $K(\\frac1m-\\frac1M)$: </p><div class=\"dm\">$$ \\omega_+^2=\\frac{2K}{m},\\qquad\\omega_-^2=\\frac{2K}{M}\\qquad(10.15). $$</div><p> The off-diagonal terms vanish, since $1+\\ee^{\\ii\\pi}=0$, and the equations decouple: $(2K-M\\omega^2)U=0$ and $(2K-m\\omega^2)V=0$.</p><ul><li>On the optical branch only the light atoms move ($U=0$). </li><li>On the acoustic branch only the heavy atoms move ($V=0$). </li></ul><p>Between $\\sqrt{2K/M}$ and $\\sqrt{2K/m}$ there are no modes: a <b>frequency gap</b>, opened by the mass difference (<a class=\"xr\" href=\"#b/fig:diatomic\">Fig.&nbsp;10.3</a>).</p><p><b>Equal masses.</b> The gap closes. Drawing the two branches from $-2\\pi/a$ to $2\\pi/a$ gives exactly the monoatomic curve of a chain with spacing $a/2$. The second branch exists only because we chose a cell twice as long as necessary: the zone is half as large and the curve is folded back. A small mass difference opens a small gap at the edge, the phonon analogue of the electron gap.</p>",
"secs": [
"sec:diatomic"
],
"secn": [
"10.4"
],
"figs": [
"fig:diatomic"
]
},
{
"id": "10.10",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a> Two atoms per cell",
"k": "C",
"s": true,
"q": "<p>Why “optical”? Why does light see only $q\\approx0$? How many branches with $n$ atoms per cell?</p>",
"a": "<p><b>Why “optical”.</b> In an ionic crystal the two atoms have opposite charges. In the optical mode they move in antiphase, so each cell is an oscillating electric dipole. It can absorb or emit electromagnetic radiation, in the infrared ($\\sim10^{13}$&thinsp;Hz). In the acoustic mode the atoms move together and produce no dipole.</p><p><b>Why only $q\\approx0$.</b> An infrared photon with $\\lambda=10\\,\\mu$m has </p><div class=\"dm\">$$ q=\\frac{2\\pi}{\\lambda}\\approx6\\cdot10^5\\text{ m}^{-1}, $$</div><p> while the zone extends to $\\pi/a\\approx10^{10}$&thinsp;m$^{-1}$. Crystal momentum is conserved (up to $\\vG$), so the photon can only create a phonon with $q\\approx0$. Infrared absorption measures only the optical frequencies at the zone centre.</p><p><b>Counting.</b></p><ul><li>1D with $n$ atoms per cell: one acoustic branch and $n-1$ optical. </li><li>3D: $3n$ branches, of which 3 are acoustic ($\\omega\\to0$ as $q\\to0$) and $3(n-1)$ optical. </li></ul><p>The 3 acoustic branches correspond to the 3 ways to translate the whole crystal, which cost no energy at $q=0$.</p>",
"secs": [
"sec:diatomic"
],
"secn": [
"10.4"
],
"figs": []
},
{
"id": "10.11",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:LT\">§10.5</a> Three dimensions",
"k": "C",
"s": false,
"q": "<p>L and T modes: how many acoustic branches with one atom per cell? Why are the TA modes degenerate along $[100]$ of a cubic crystal but not along $[110]$? Typical energies?</p>",
"a": "<p><b>L and T.</b> A <b>longitudinal</b> wave has its displacement parallel to $\\vq$. A <b>transverse</b> wave has it perpendicular, with two independent directions. With one atom per cell: three acoustic branches, one LA and two TA. Longitudinal waves are usually faster.</p><p><b>Degeneracy depends on symmetry</b> (<a class=\"xr\" href=\"#b/fig:LT\">Fig.&nbsp;10.4</a>).</p><ul><li>Along $[100]$ of a cubic crystal there is a four-fold axis. A $90^\\circ$ rotation about $\\vq$ turns one transverse polarisation into the other without changing anything, so the two TA modes are degenerate. One sees two curves: LA and a double TA. </li><li>Along $[110]$ the axis is only two-fold. The transverse directions $[001]$ and $[1\\bar10]$ are not equivalent, so there are three different curves. </li></ul><p><b>Typical energies.</b></p><ul><li>Acoustic branches reach 10–40&thinsp;meV at the zone edge in metals. </li><li>The optical branches of NaCl are at 20–30&thinsp;meV. </li><li>Diamond, light and very stiff, has its optical phonon at 165&thinsp;meV, more than six times $\\kB T$ at room temperature. That is why its specific heat is far below Dulong–Petit. </li></ul>",
"secs": [
"sec:LT"
],
"secn": [
"10.5"
],
"figs": [
"fig:LT"
]
},
{
"id": "10.12",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:LT\">§10.5</a> Three dimensions",
"k": "C",
"s": false,
"q": "<p>The “massive and massless” analogy: what is it and where does it return?</p>",
"a": "<p><b>Optical branch</b> near $q=0$: flat and starting at a finite frequency, $\\hbar\\omega\\approx\\hbar\\omega_0+bq^2$. This is like the energy of a relativistic particle <em>with mass</em>, $E=\\sqrt{m^2c^4+p^2c^2}\\approx mc^2+p^2/2m$.</p><p><b>Acoustic branch</b> $\\omega=v_sq$: like a <em>massless</em> particle, the photon with $E=pc$.</p><p><b>Where it returns.</b> In superconductivity (<a class=\"xr\" href=\"#b/sec:goldstone\">§12.14</a>). A broken continuous symmetry would give a massless (Goldstone) mode. Coupled to the electromagnetic field, it disappears and the photon inside the superconductor acquires a “mass”. That is the Meissner effect, with the London penetration depth as the inverse of that mass.</p>",
"secs": [
"sec:LT"
],
"secn": [
"10.5"
],
"figs": []
},
{
"id": "10.13",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a> Crystal momentum",
"k": "S",
"s": true,
"q": "<p>Give three reasons why $\\hbar\\vq$ is not a momentum, and state the conservation law that replaces momentum conservation.</p>",
"a": "<p><b>Phonon.</b> A lattice wave with wave vector $\\vq$, once quantised, carries energy in packets $\\hbar\\omega$: the phonon. For a free particle $\\hbar\\vq$ would be the momentum. For a phonon it is not:</p><ol><li>An oscillating lattice has <em>zero total momentum</em>: all atoms oscillate around fixed positions. </li><li>Momentum is conserved because space is homogeneous, invariant under <em>every</em> translation (Noether's theorem). A crystal is invariant only under the discrete translations $\\vR$. </li><li>$\\vq$ is defined only modulo $\\vG$ (<a class=\"xr\" href=\"#b/fig:aliasing\">Fig.&nbsp;10.2</a>), which no true momentum would allow. </li></ol><p><b>Crystal momentum.</b> $\\hbar\\vq$ obeys a conservation law similar to momentum conservation, with one difference. In any process inside a crystal (scattering of neutrons, X-rays or electrons; phonon collisions), the total crystal momentum is conserved <em>up to a reciprocal-lattice vector</em>: </p><div class=\"dm\">$$ \\sum\\hbar\\vk_{\\mathrm{before}}=\\sum\\hbar\\vk_{\\mathrm{after}}+\\hbar\\vG\\qquad(10.16). $$</div><p><b>Where $\\hbar\\vG$ goes.</b> The crystal as a whole takes it and recoils rigidly with negligible energy, because its mass is huge.</p><p><b>Special cases.</b></p><ul><li>Elastic diffraction, $\\vk'-\\vk=\\vG$, is the case with no phonon. </li><li>$\\vG=0$ is a <em>normal</em> process, $\\vG\\ne0$ an <em>Umklapp</em> process. The distinction is essential for thermal conductivity. </li></ul>",
"secs": [
"sec:crystalmomentum"
],
"secn": [
"10.6"
],
"figs": [
"fig:aliasing"
]
},
{
"id": "10.14",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a> Inelastic neutron scattering",
"k": "S",
"s": true,
"q": "<p>Why neutrons and not X-rays or electrons?</p>",
"a": "<p><b>What we need.</b> Wave vectors up to $\\sim10^{10}$&thinsp;m$^{-1}$, so wavelengths $\\sim1$&thinsp;Å, <em>and</em> the ability to measure energy changes of meV.</p><p><b>Neutrons do both at once.</b> At $\\lambda=1$&thinsp;Å their energy is 82&thinsp;meV (<a class=\"xr\" href=\"#b/sec:probes\">§4.1</a>), the same order as phonon energies. The energy lost or gained in creating or absorbing a phonon is a large fraction of the neutron's energy, so it is easy to measure.</p><p><b>X-rays.</b> At $\\lambda=1$&thinsp;Å they have 12&thinsp;keV, so a phonon changes their energy by one part in $10^6$. It is possible only with special synchrotron spectrometers.</p><p><b>Electrons</b> do not penetrate the bulk.</p>",
"secs": [
"sec:neutrons"
],
"secn": [
"10.7"
],
"figs": [
"fig:neutrons"
]
},
{"id":"10.14b","t":"phonons","ch":"10","chap":"Lattice vibrations","sec":"<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a> Light as a probe of phonons [Q28]","k":"C","s":false,"q":"<p>Phonons can also be measured with light and with X-rays. What does each method see, and what does it miss compared with neutrons?</p>","a":"<p><b>The limit of light.</b> The wave vector of light is tiny. In the best case (backscattering, $\\lambda=500$&thinsp;nm) the transfer is $q=4\\pi/\\lambda\\approx2.5\\cdot10^7$&thinsp;m$^{-1}$, against $\\pi/a\\approx10^{10}$&thinsp;m$^{-1}$. So light sees only the centre of the zone, $q\\approx0$.</p><ul><li><b>Infrared absorption:</b> a photon disappears and creates one optical phonon, if the mode carries a dipole. </li><li><b>Raman scattering:</b> visible light is scattered and loses or gains the energy of an <em>optical</em> phonon (tens of meV). </li><li><b>Brillouin scattering:</b> the same with an <em>acoustic</em> phonon. The shift is $\\omega=v_sq$, about 10&thinsp;GHz, so it measures the speed of sound. </li></ul><p><b>X-rays.</b> $\\lambda\\sim1$&thinsp;Å covers the whole zone, but the photon has $\\sim10$&thinsp;keV and the phonon a few meV: a resolution of $10^{-6}$–$10^{-7}$ is needed. It is possible today at synchrotrons.</p><p><b>Neutrons.</b> Right wavelength and right energy together, so they give the whole $\\omega(\\vq)$. The price is a reactor or spallation source and large crystals.</p>","secs":["sec:neutrons"],"secn":["10.7"],"figs":["fig:neutrons"]},
{
"id": "10.15",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a> Inelastic neutron scattering",
"k": "D",
"s": true,
"q": "<p>Write the conservation laws for neutron scattering and derive the one-phonon condition.</p>",
"a": "<p><b>(1) General laws.</b> A neutron with $E=p^2/2m_n$ and $\\vp=\\hbar\\vk$ is scattered into $E'$, $\\vp'$, while the number of phonons in each mode $\\vq$ changes from $n_{\\vq}$ to $n'_{\\vq}$: </p><div class=\"dm\">$$ \\begin{gathered}E'-E=-\\sum_{\\vq}\\hbar\\omega(\\vq)(n'_{\\vq}-n_{\\vq}),\\\\\\vp'-\\vp=-\\sum_{\\vq}\\hbar\\vq(n'_{\\vq}-n_{\\vq})+\\hbar\\vG\\qquad(10.17).\\end{gathered} $$</div><p><b>(2) No phonon.</b> $E'=E$ and $\\vk'-\\vk=\\vG$: elastic Bragg diffraction.</p><p><b>(3) One phonon</b> created (the neutron loses $\\hbar\\omega$) or absorbed (it gains $\\hbar\\omega$): </p><div class=\"dm\">$$ E'-E=\\mp\\hbar\\omega(\\vq),\\qquad\\frac{\\vp'-\\vp}{\\hbar}=\\mp\\vq+\\vG. $$</div><p> Solve the second for $\\vq$ and insert it into the first. Periodicity, $\\omega(\\vq+\\vG)=\\omega(\\vq)$, removes $\\vG$, and parity, $\\omega(-\\vq)=\\omega(\\vq)$, removes the sign: </p><div class=\"dm\">$$ |E'-E|=\\hbar\\,\\omega\\Bigl(\\frac{\\vp'-\\vp}{\\hbar}\\Bigr)\\qquad(10.18). $$</div><p> Measuring the energy and momentum transferred to the neutron gives <em>one point</em> $(\\vq,\\omega)$ of a dispersion relation.</p><p><b>(4) Two phonons.</b> $E'-E=-\\hbar\\omega(\\vq_1)-\\hbar\\omega(\\vq_2)$, with only $\\vq_1+\\vq_2$ fixed. For any $E'$ and $\\vp'$ some pair works, so multiphonon processes give a smooth background, while one-phonon processes give sharp peaks.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>General laws.</b> A neutron with $E=p^2/2m_n$ and $\\vp=\\hbar\\vk$ is scattered into $E'$, $\\vp'$, while the number of phonons in each mode $\\vq$ changes from $n_{\\vq}$ to $n'_{\\vq}$: </p><div class=\"dm\">$$ \\begin{gathered}E'-E=-\\sum_{\\vq}\\hbar\\omega(\\vq)(n'_{\\vq}-n_{\\vq}),\\\\\\vp'-\\vp=-\\sum_{\\vq}\\hbar\\vq(n'_{\\vq}-n_{\\vq})+\\hbar\\vG\\qquad(10.17).\\end{gathered} $$</div>",
"<p><b>No phonon.</b> $E'=E$ and $\\vk'-\\vk=\\vG$: elastic Bragg diffraction.</p>",
"<p><b>One phonon</b> created (the neutron loses $\\hbar\\omega$) or absorbed (it gains $\\hbar\\omega$): </p><div class=\"dm\">$$ E'-E=\\mp\\hbar\\omega(\\vq),\\qquad\\frac{\\vp'-\\vp}{\\hbar}=\\mp\\vq+\\vG. $$</div><p> Solve the second for $\\vq$ and insert it into the first. Periodicity, $\\omega(\\vq+\\vG)=\\omega(\\vq)$, removes $\\vG$, and parity, $\\omega(-\\vq)=\\omega(\\vq)$, removes the sign: </p><div class=\"dm\">$$ |E'-E|=\\hbar\\,\\omega\\Bigl(\\frac{\\vp'-\\vp}{\\hbar}\\Bigr)\\qquad(10.18). $$</div><p> Measuring the energy and momentum transferred to the neutron gives <em>one point</em> $(\\vq,\\omega)$ of a dispersion relation.</p>",
"<p><b>Two phonons.</b> $E'-E=-\\hbar\\omega(\\vq_1)-\\hbar\\omega(\\vq_2)$, with only $\\vq_1+\\vq_2$ fixed. For any $E'$ and $\\vp'$ some pair works, so multiphonon processes give a smooth background, while one-phonon processes give sharp peaks.</p>"
]
},
"secs": [
"sec:neutrons"
],
"secn": [
"10.7"
],
"figs": [
"fig:neutrons"
]
},
{
"id": "10.16",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a> Inelastic neutron scattering",
"k": "S",
"s": false,
"q": "<p>Describe the triple-axis spectrometer and how a scan finds phonons.</p>",
"a": "<p><b>Instrument</b> (<a class=\"xr\" href=\"#b/fig:neutrons\">Fig.&nbsp;10.5</a>, left).</p><ol><li>Neutrons come from a reactor, at 10–100&thinsp;meV. </li><li>The <b>monochromator</b>, a first single crystal, Bragg-reflects only one wavelength in a given direction, so it selects $E$ and $\\vp$. </li><li>The neutrons hit the <b>sample</b>. </li><li>The <b>analyser</b>, a second crystal, selects the neutrons scattered in a given direction with a given $E'$. </li><li>They reach the detector. </li></ol><p>Turning the three “axes” (monochromator, sample, analyser) chooses $\\vp$, $\\vp'$ and $E'$, hence the energy and momentum transfer.</p><p><b>A scan.</b> For a fixed incident neutron and a fixed scattering direction, the energy and momentum transfer are not independent, because the outgoing neutron must satisfy $E'=p'^2/2m_n$. As the analyser scans, the point moves along a parabola-like curve in the $(\\vq,\\omega)$ plane. A peak appears every time this curve crosses a phonon branch, which by periodicity can happen around any $\\vG$. Repeating with different geometries maps the branches point by point.</p>",
"secs": [
"sec:neutrons"
],
"secn": [
"10.7"
],
"figs": [
"fig:neutrons"
]
},
{
"id": "10.16b",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a> Phonons with X-rays: fast sound in water",
"k": "S",
"s": false,
"q": "<p>What is “fast sound” in water, how was it measured, and what does it teach about the difference between a liquid and a solid?</p>",
"a": "<p><b>The fact.</b> Ordinary sound in water travels at about 1500&thinsp;m/s. At very short wavelengths the speed rises to about <b>3200&thinsp;m/s</b>, more than twice as much. The change happens around $\\lambda\\approx3$&thinsp;nm ($\\hbar\\omega\\approx3$–4&thinsp;meV).</p><p><b>How it was measured.</b> Inelastic X-ray scattering at the ESRF in Grenoble (1995–96): photons of about 17&thinsp;keV that lose a few meV, so a resolution of $10^{-7}$ is needed. The photon momentum hardly changes in size, so energy and momentum transfer can be chosen independently; for neutrons they are tied together.</p><p><b>The explanation: two times in competition.</b> The period of the wave, and the time $\\tau_r$ that the hydrogen-bond network needs to rearrange.</p><ul><li>$\\omega\\tau_r\\ll1$: the molecules have time to rearrange. Water responds as a <em>liquid</em>: ordinary sound. </li><li>$\\omega\\tau_r\\gg1$: the network looks frozen. Water responds elastically, like a <em>solid</em>. It is stiffer, and $v_s\\propto\\sqrt{\\text{stiffness}/\\text{density}}$, so sound is faster. </li></ul><p>The crossover $\\omega\\tau_r\\sim1$ gives $\\tau_r\\sim\\hbar/3.5\\,\\text{meV}\\approx2\\times10^{-13}$&thinsp;s.</p><p><b>The lesson.</b> A liquid has phonon-like modes too, although it has no lattice. Liquid or solid behaviour depends on the time scale at which you look.</p>",
"secs": [
"sec:neutrons"
],
"secn": [
"10.7"
],
"figs": []
},
{
"id": "10.17",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a> The density of states",
"k": "D",
"s": true,
"q": "<p>Count the allowed $q$ with Born–von Karman, define $g(\\omega)$ in 1D and derive it exactly for the monoatomic chain.</p>",
"a": "<p><b>(1) Allowed $q$.</b> Close the chain of $N$ atoms on itself: $u_{n+N}=u_n$, so $\\ee^{\\ii qNa}=1$: </p><div class=\"dm\">$$ q=\\frac{2\\pi}{Na}m=\\frac{2\\pi}{L}m,\\qquad\\Delta q=\\frac{2\\pi}{L}\\qquad(10.19). $$</div><p> There are exactly $N$ distinct values in the 1BZ, as many as the cells. In 3D there are $N$ vectors $\\vq$ in the zone and $3nN$ modes in total, which is the number of degrees of freedom of the crystal, as it must be.</p><p><b>(2) Definition.</b> $g(\\omega)\\dd\\omega$ is the number of modes with frequency in $[\\omega,\\omega+\\dd\\omega]$. Count in $q$-space, where the modes are uniformly spaced. In 1D the interval $\\dd\\omega$ corresponds to two intervals $\\dd q$, at $\\pm q$: </p><div class=\"dm\">$$ g(\\omega)\\dd\\omega=2\\cdot\\frac{L}{2\\pi}\\dd q\\quad\\Longrightarrow\\quad g(\\omega)=\\frac{L}{\\pi}\\frac{1}{\\dd\\omega/\\dd q}\\qquad(10.20). $$</div><p> There is no factor 2 for spin, because phonons have none. Flat parts of the dispersion pile many modes into a small $\\dd\\omega$.</p><p><b>(3) Monoatomic chain.</b> $\\omega=\\omega_{\\max}\\sin(qa/2)$ with $\\omega_{\\max}=2\\sqrt{K/M}$: </p><div class=\"dm\">$$ \\frac{\\dd\\omega}{\\dd q}=\\frac a2\\omega_{\\max}\\cos\\frac{qa}{2}=\\frac a2\\sqrt{\\omega_{\\max}^2-\\omega^2}. $$</div><p> With $L=Na$: </p><div class=\"dm\">$$ g(\\omega)=\\frac{2N}{\\pi}\\frac{1}{\\sqrt{\\omega_{\\max}^2-\\omega^2}}\\qquad(10.21). $$</div><p><b>(4) Properties</b> (<a class=\"xr\" href=\"#b/fig:phonondos\">Fig.&nbsp;10.6</a>, left).</p><ul><li>As $\\omega\\to0$, $g$ tends to a constant, from the linear region. </li><li>At $\\omega_{\\max}$ (the zone edge, where $\\dd\\omega/\\dd q=0$) it diverges: a <b>van Hove singularity</b>. </li><li>The divergence is integrable: $\\int_0^{\\omega_{\\max}}g\\,\\dd\\omega=\\frac{2N}{\\pi}\\cdot\\frac{\\pi}{2}=N$, using $\\int\\dd\\omega/\\sqrt{\\omega_{\\max}^2-\\omega^2}=\\arcsin(\\omega/\\omega_{\\max})$. </li></ul>",
"o": {
"intro": "",
"steps": [
"<p><b>Allowed $q$.</b> Close the chain of $N$ atoms on itself: $u_{n+N}=u_n$, so $\\ee^{\\ii qNa}=1$: </p><div class=\"dm\">$$ q=\\frac{2\\pi}{Na}m=\\frac{2\\pi}{L}m,\\qquad\\Delta q=\\frac{2\\pi}{L}\\qquad(10.19). $$</div><p> There are exactly $N$ distinct values in the 1BZ, as many as the cells. In 3D there are $N$ vectors $\\vq$ in the zone and $3nN$ modes in total, which is the number of degrees of freedom of the crystal, as it must be.</p>",
"<p><b>Definition.</b> $g(\\omega)\\dd\\omega$ is the number of modes with frequency in $[\\omega,\\omega+\\dd\\omega]$. Count in $q$-space, where the modes are uniformly spaced. In 1D the interval $\\dd\\omega$ corresponds to two intervals $\\dd q$, at $\\pm q$: </p><div class=\"dm\">$$ g(\\omega)\\dd\\omega=2\\cdot\\frac{L}{2\\pi}\\dd q\\quad\\Longrightarrow\\quad g(\\omega)=\\frac{L}{\\pi}\\frac{1}{\\dd\\omega/\\dd q}\\qquad(10.20). $$</div><p> There is no factor 2 for spin, because phonons have none. Flat parts of the dispersion pile many modes into a small $\\dd\\omega$.</p>",
"<p><b>Monoatomic chain.</b> $\\omega=\\omega_{\\max}\\sin(qa/2)$ with $\\omega_{\\max}=2\\sqrt{K/M}$: </p><div class=\"dm\">$$ \\frac{\\dd\\omega}{\\dd q}=\\frac a2\\omega_{\\max}\\cos\\frac{qa}{2}=\\frac a2\\sqrt{\\omega_{\\max}^2-\\omega^2}. $$</div><p> With $L=Na$: </p><div class=\"dm\">$$ g(\\omega)=\\frac{2N}{\\pi}\\frac{1}{\\sqrt{\\omega_{\\max}^2-\\omega^2}}\\qquad(10.21). $$</div>",
"<p><b>Properties</b> (<a class=\"xr\" href=\"#b/fig:phonondos\">Fig.&nbsp;10.6</a>, left).</p><ul><li>As $\\omega\\to0$, $g$ tends to a constant, from the linear region. </li><li>At $\\omega_{\\max}$ (the zone edge, where $\\dd\\omega/\\dd q=0$) it diverges: a <b>van Hove singularity</b>. </li><li>The divergence is integrable: $\\int_0^{\\omega_{\\max}}g\\,\\dd\\omega=\\frac{2N}{\\pi}\\cdot\\frac{\\pi}{2}=N$, using $\\int\\dd\\omega/\\sqrt{\\omega_{\\max}^2-\\omega^2}=\\arcsin(\\omega/\\omega_{\\max})$. </li></ul>"
]
},
"secs": [
"sec:phonondos"
],
"secn": [
"10.8"
],
"figs": [
"fig:phonondos"
]
},
{
"id": "10.18",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "<a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a> The density of states",
"k": "D",
"s": true,
"q": "<p>For a linear branch $\\omega=v_sq$, derive $g(\\omega)$ in 1, 2, 3D. Write the general formula.</p>",
"a": "<p><b>Method.</b> Count the modes inside a “sphere” of radius $q$ in $d$ dimensions, $N_d(q)$, then differentiate, using $\\dd q/\\dd\\omega=1/v_s$. Each mode occupies $(2\\pi/L)^d$.</p><p><b>1D.</b> Two points, $\\pm q$: $N_1=\\frac{2q}{2\\pi/L}=\\frac{Lq}{\\pi}$, so $g_1=\\frac{L}{\\pi v_s}$, a constant.</p><p><b>2D.</b> A disc: $N_2=\\frac{\\pi q^2}{(2\\pi/L)^2}=\\frac{Aq^2}{4\\pi}$, so $g_2=\\frac{A\\omega}{2\\pi v_s^2}\\propto\\omega$.</p><p><b>3D.</b> A sphere: $N_3=\\frac{\\frac43\\pi q^3}{(2\\pi/L)^3}=\\frac{Vq^3}{6\\pi^2}$, so $g_3=\\frac{V\\omega^2}{2\\pi^2v_s^3}\\propto\\omega^2$ <a class=\"xr\" href=\"#b/eq:dosd\">(10.22)</a>.</p><p><b>Per branch:</b> $g\\propto\\omega^{d-1}$. The total is the sum over branches; in 3D, with three acoustic branches of equal speed, it would be $3g_3$.</p><p><b>General formula.</b> The modes between the surfaces $\\omega(\\vq)=\\omega$ and $\\omega+\\dd\\omega$: </p><div class=\"dm\">$$ g(\\omega)=\\frac{V}{(2\\pi)^3}\\sum_s\\int_{\\omega_s(\\vq)=\\omega}\\frac{\\dd S}{|\\nabla_{\\vq}\\omega_s|}\\qquad(10.23). $$</div><p> Where $\\nabla_{\\vq}\\omega=0$ (zone edges, saddle points) the 3D density has kinks, van Hove singularities, visible in measured spectra. The same formula holds for electrons with $\\omega\\to E$ and a factor 2 for spin.</p><p><b>Where it matters.</b> $g_3\\propto\\omega^2$ is the Debye density of states, and it gives the $T^3$ law.</p>",
"secs": [
"sec:phonondos"
],
"secn": [
"10.8"
],
"figs": [
"fig:phonondos"
]
},
{
"id": "10.19",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>List four parallels between phonons and electron states in this book.</p>",
"a": "<ol><li><b>Plane waves with a cell-to-cell phase.</b> $\\mathbf u_{s\\vR}\\propto\\ee^{\\ii\\vq\\cdot\\vR}$ is the Bloch theorem for vibrations. Both follow from translation symmetry alone. </li><li><b>Periodic dispersion and counting.</b> $\\omega(\\vq+\\vG)=\\omega(\\vq)$ and $E(\\vk+\\vG)=E(\\vk)$; the 1BZ; $N$ values per branch or band (Born–von Karman). </li><li><b>Zone-edge physics.</b><ul><li>Standing waves with zero group velocity at the edge. </li><li>A gap opened by a periodic difference: the masses here, $V_G$ for electrons. </li><li>Folding when the cell is doubled: equal masses here, the empty lattice for electrons. </li></ul></li><li><b>Crystal momentum</b> conserved up to $\\hbar\\vG$, for both. </li></ol><p><b>Differences.</b></p><ul><li>$3n$ branches against infinitely many bands: atoms are discrete, the wave function is continuous. </li><li>Phonons are bosons with $\\mu=0$; electrons are fermions with spin. </li><li>Phonon dispersion starts linear (acoustic); electron dispersion starts quadratic. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "10.20",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>How does each part of this chapter feed Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>?</p>",
"a": "<ul><li><b>Normal modes as independent oscillators</b> are quantised as phonons, with energy $(n+\\frac12)\\hbar\\omega_s(\\vq)$ <a class=\"xr\" href=\"#b/eq:phononenergy\">(11.3)</a>. </li><li><b>The density of states</b> goes into the general specific heat $C_V=\\int g(\\omega)c(\\omega,T)\\dd\\omega$ <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a>. </li><li><b>Linear acoustic branches</b> give $g\\propto\\omega^2$, which leads to Debye and the $T^3$ law. </li><li><b>Flat optical branches</b> are well described by Einstein terms. </li><li><b>The cut-off.</b> The fact that there are exactly $3nN$ modes fixes the Debye cut-off $q_D$. </li><li><b>The anharmonic terms</b> left out here give thermal expansion <a class=\"xr\" href=\"#b/eq:xavg\">(11.17)</a> and the phonon collisions that limit thermal conductivity. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "10.21",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “Phonon dispersion relations”. Plan in five points.</p>",
"a": "<ol><li><b>Approximations.</b> Classical ions ($\\lambda_{\\mathrm{th}}\\ll a$), adiabatic (Born–Oppenheimer) and harmonic. Expand $V$; Newton's equations with force constants; $3nN$ equations. Why not independent oscillators. </li><li><b>Symmetry.</b> $\\Phi(\\mathbf h)$; plane-wave solutions $\\boldsymbol\\varepsilon_s\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$; $3nN\\to3n$ equations; the dynamical matrix. $3n$ branches, periodic and even in $\\vq$; normal modes. </li><li><b>Worked example: the monoatomic chain.</b> Derivation; sketch; the sound limit with numbers; the standing wave at $\\pi/a$; $q+2\\pi/a$ is the same wave. </li><li><b>Two atoms per cell.</b> The matrix and $\\omega_\\pm$; acoustic (in phase) and optical (antiphase, $MU+mV=0$) branches with the gap (sketch). Equal masses mean folding. In 3D: L and T, 3 acoustic plus $3(n-1)$ optical. </li><li><b>How we know.</b> Inelastic neutron scattering: why neutrons, the one-phonon condition. Photons see only $q\\approx0$ (infrared). </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Approximations.</b> Classical ions ($\\lambda_{\\mathrm{th}}\\ll a$), adiabatic (Born–Oppenheimer) and harmonic. Expand $V$; Newton's equations with force constants; $3nN$ equations. Why not independent oscillators.</p>",
"<p><b>Symmetry.</b> $\\Phi(\\mathbf h)$; plane-wave solutions $\\boldsymbol\\varepsilon_s\\ee^{\\ii(\\vq\\cdot\\vR-\\omega t)}$; $3nN\\to3n$ equations; the dynamical matrix. $3n$ branches, periodic and even in $\\vq$; normal modes.</p>",
"<p><b>Worked example: the monoatomic chain.</b> Derivation; sketch; the sound limit with numbers; the standing wave at $\\pi/a$; $q+2\\pi/a$ is the same wave.</p>",
"<p><b>Two atoms per cell.</b> The matrix and $\\omega_\\pm$; acoustic (in phase) and optical (antiphase, $MU+mV=0$) branches with the gap (sketch). Equal masses mean folding. In 3D: L and T, 3 acoustic plus $3(n-1)$ optical.</p>",
"<p><b>How we know.</b> Inelastic neutron scattering: why neutrons, the one-phonon condition. Photons see only $q\\approx0$ (infrared).</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "10.22",
"t": "phonons",
"ch": "10",
"chap": "Lattice vibrations",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q27–Q30: the core of each.</p>",
"a": "<p><b>Q27 (acoustic vs optical).</b> In phase against antiphase; $U=V$ against $MU+mV=0$; the zone-edge decoupling; dipole and infrared absorption only at $q\\approx0$; 3 plus $3(n-1)$ branches in 3D; L and T.</p><p><b>Q28 (neutrons).</b> Why neutrons (82&thinsp;meV at 1&thinsp;Å); the conservation laws <a class=\"xr\" href=\"#b/eq:neutroncons\">(10.17)</a>; the one-phonon condition and why sharp; the multiphonon background; the triple-axis spectrometer and the scan.</p><p><b>Q29 (crystal momentum).</b> Three reasons it is not momentum; conserved up to $\\hbar\\vG$; the crystal recoils; normal and Umklapp; diffraction as the no-phonon case.</p><p><b>Q30 (DOS).</b> Born–von Karman counting; <a class=\"xr\" href=\"#b/eq:phonondos1d\">(10.20)</a>; the chain <a class=\"xr\" href=\"#b/eq:chaindos\">(10.21)</a> with its van Hove divergence and integral $N$; the $\\omega^{d-1}$ law; the general formula.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "11.1",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a> Dulong–Petit",
"k": "D",
"s": true,
"q": "<p>Derive the law of Dulong and Petit from equipartition. What about compounds?</p>",
"a": "<p><b>Definition.</b> $C_V=(\\partial U/\\partial T)_V$. For solids $C_P\\approx C_V$, because the volume hardly changes.</p><p><b>Equipartition.</b> In classical statistical physics every quadratic term in the energy contributes $\\frac12\\kB T$ to the average energy. This follows from the Boltzmann weight and a Gaussian integral: $\\avg{ax^2}=\\frac12\\kB T$ whatever $a$.</p><p><b>Gas, for contrast.</b> $E=(p_x^2+p_y^2+p_z^2)/2M$ has three quadratic terms, so $\\avg E=\\frac32\\kB T$ per atom and $C_V=\\frac32R$ per mole.</p><p><b>Solid.</b> Each atom is also bound by springs: </p><div class=\"dm\">$$ E=\\frac{p_x^2+p_y^2+p_z^2}{2M}+\\frac12K(x^2+y^2+z^2). $$</div><p> Six quadratic terms give $\\avg E=3\\kB T$ per atom: $\\frac32\\kB T$ kinetic plus $\\frac32\\kB T$ potential. For one mole $U=3RT$, so </p><div class=\"dm\">$$ C_V=3R\\approx25\\text{ J\\,mol}^{-1}\\text{K}^{-1}\\quad(3n\\kB\\text{ per unit volume})\\qquad(11.1). $$</div><p> It is independent of the material: the empirical <b>law of Dulong and Petit</b> (1819).</p><p><b>Compounds.</b> $3R$ per mole of <em>atoms</em>. NaCl has two atoms per formula unit, so about $6R$ per mole of NaCl.</p>",
"secs": [
"sec:dulong"
],
"secn": [
"11.1"
],
"figs": []
},
{
"id": "11.2",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:dulong\">§11.1</a> Dulong–Petit",
"k": "D",
"s": true,
"q": "<p>Why must $C_V\\to0$ at $T\\to0$? Show it from the third law.</p>",
"a": "<p><b>Experiments.</b> $C_V\\to3R$ only at high temperature. At low temperature $C_V\\to0$ (<a class=\"xr\" href=\"#b/fig:debye\">Fig.&nbsp;11.2</a>), as $T^3$ in insulators and with an extra $\\gamma T$ in metals.</p><p><b>Thermodynamics requires it.</b> By the Nernst theorem (<a class=\"xr\" href=\"#b/sec:partition\">§5.8</a>), $S\\to0$ as $T\\to0$. At constant volume $\\dd S=C_V\\dd T/T$, so </p><div class=\"dm\">$$ S(T)=\\int_0^T\\frac{C_V(T')}{T'}\\dd T'\\qquad(11.2). $$</div><p> If $C_V(0)=C_0\\ne0$, the integrand behaves as $C_0/T'$ and the integral diverges logarithmically at the lower limit. So $C_V$ must vanish.</p><p><b>Classical physics cannot explain it.</b> Equipartition gives $3\\kB T$ per atom at <em>every</em> temperature, so $C_V$ is constant. Something must “freeze” the vibrations at low $T$, and that is quantisation.</p>",
"secs": [
"sec:dulong"
],
"secn": [
"11.1"
],
"figs": [
"fig:debye"
]
},
{
"id": "11.3",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:phonons\">§11.2</a> Phonons",
"k": "S",
"s": true,
"q": "<p>Quantise the normal modes and list the properties of phonons. When does quantisation matter?</p>",
"a": "<p><b>Quantisation.</b> From Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>, the vibrations decompose into $3nN$ independent normal modes, each a harmonic oscillator with frequency $\\omega_s(\\vq)$. Quantise each like any oscillator: </p><div class=\"dm\">$$ E_{\\vq,s}=\\hbar\\omega_s(\\vq)\\Bigl(n_{\\vq,s}+\\frac12\\Bigr),\\qquad n_{\\vq,s}=0,1,2,\\dots\\qquad(11.3). $$</div><p> A mode exchanges energy only in packets $\\hbar\\omega_s(\\vq)$. These packets are the <b>phonons</b>, and $n_{\\vq,s}$ is the number of phonons in the mode. In the harmonic approximation a vibrating crystal is a gas of <em>non-interacting</em> phonons.</p><p><b>When it matters.</b> Compare the level spacing with $\\kB T$.</p><ul><li>A child on a swing at $f=1$&thinsp;Hz: $\\hbar\\omega=hf\\approx7\\cdot10^{-34}$&thinsp;J $\\sim10^{-14}$&thinsp;eV. Invisible, so classical physics is fine. </li><li>A lattice wave near the zone edge, $f\\approx10^{13}$&thinsp;Hz: $hf\\approx6.6\\cdot10^{-21}$&thinsp;J $\\approx40$&thinsp;meV, comparable with $\\kB T=25$&thinsp;meV at 300&thinsp;K. Quantum effects are unavoidable. </li></ul><p><b>Properties of phonons.</b></p><ul><li>Any number can occupy a mode: they are <b>bosons</b>. </li><li>Their number is not conserved (it depends on $T$), so $\\mu=0$ (<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a>). </li><li>Each carries energy $\\hbar\\omega$ and crystal momentum $\\hbar\\vq$. </li><li>Even with no phonons there is a zero-point energy $\\sum\\frac12\\hbar\\omega$. </li></ul><p><b>Quasi-particles.</b> Phonons are collective excitations that behave like particles. Others in solids are plasmons (electron-gas oscillations, a few eV) and magnons (spin waves).</p>",
"secs": [
"sec:phonons"
],
"secn": [
"11.2"
],
"figs": []
},
{
"id": "11.4",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a> Mean energy of a mode and the general formula",
"k": "D",
"s": true,
"q": "<p>Derive the mean energy of one oscillator from the Gibbs distribution. Why can we drop the zero-point energy?</p>",
"a": "<p><b>Zero-point energy.</b> It is $\\frac12\\hbar\\omega$ whatever $T$, so it adds a constant to $U$ and contributes nothing to $C_V=\\partial U/\\partial T$. Use the levels $\\varepsilon_n=n\\hbar\\omega$.</p><p><b>(1) Partition function.</b> Gibbs (<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a>) with $x=\\hbar\\omega/\\kB T$ gives a geometric series: </p><div class=\"dm\">$$ Z=\\sum_{n=0}^{\\infty}\\ee^{-nx}=\\frac{1}{1-\\ee^{-x}}. $$</div><p><b>(2) Mean energy.</b> $\\ln Z=-\\ln(1-\\ee^{-\\beta\\hbar\\omega})$, so </p><div class=\"dm\">$$ \\avg\\varepsilon=-\\frac{\\partial\\ln Z}{\\partial\\beta}=\\frac{\\hbar\\omega\\ee^{-\\beta\\hbar\\omega}}{1-\\ee^{-\\beta\\hbar\\omega}}=\\frac{\\hbar\\omega}{\\ee^{\\hbar\\omega/\\kB T}-1}=\\hbar\\omega\\,\\bar n(\\omega)\\qquad(11.4). $$</div><p> Multiply numerator and denominator by $\\ee^{\\beta\\hbar\\omega}$ for the third form.</p><p><b>(3) Meaning.</b> $\\bar n=1/(\\ee^{\\hbar\\omega/\\kB T}-1)$ is the mean number of phonons in the mode. It is the Bose–Einstein distribution with $\\mu=0$, the Planck distribution, the same as for photons in a cavity.</p><p><b>(4) Limits.</b></p><ul><li>$\\kB T\\gg\\hbar\\omega$: $\\avg\\varepsilon\\to\\kB T$, classical equipartition (kinetic plus potential). </li><li>$\\kB T\\ll\\hbar\\omega$: $\\avg\\varepsilon\\to\\hbar\\omega\\,\\ee^{-\\hbar\\omega/\\kB T}$, exponentially small: the mode is frozen. </li></ul>",
"o": {
"intro": "<p><b>Zero-point energy.</b> It is $\\frac12\\hbar\\omega$ whatever $T$, so it adds a constant to $U$ and contributes nothing to $C_V=\\partial U/\\partial T$. Use the levels $\\varepsilon_n=n\\hbar\\omega$.</p>",
"steps": [
"<p><b>Partition function.</b> Gibbs (<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a>) with $x=\\hbar\\omega/\\kB T$ gives a geometric series: </p><div class=\"dm\">$$ Z=\\sum_{n=0}^{\\infty}\\ee^{-nx}=\\frac{1}{1-\\ee^{-x}}. $$</div>",
"<p><b>Mean energy.</b> $\\ln Z=-\\ln(1-\\ee^{-\\beta\\hbar\\omega})$, so </p><div class=\"dm\">$$ \\avg\\varepsilon=-\\frac{\\partial\\ln Z}{\\partial\\beta}=\\frac{\\hbar\\omega\\ee^{-\\beta\\hbar\\omega}}{1-\\ee^{-\\beta\\hbar\\omega}}=\\frac{\\hbar\\omega}{\\ee^{\\hbar\\omega/\\kB T}-1}=\\hbar\\omega\\,\\bar n(\\omega)\\qquad(11.4). $$</div><p> Multiply numerator and denominator by $\\ee^{\\beta\\hbar\\omega}$ for the third form.</p>",
"<p><b>Meaning.</b> $\\bar n=1/(\\ee^{\\hbar\\omega/\\kB T}-1)$ is the mean number of phonons in the mode. It is the Bose–Einstein distribution with $\\mu=0$, the Planck distribution, the same as for photons in a cavity.</p>",
"<p><b>Limits.</b></p><ul><li>$\\kB T\\gg\\hbar\\omega$: $\\avg\\varepsilon\\to\\kB T$, classical equipartition (kinetic plus potential). </li><li>$\\kB T\\ll\\hbar\\omega$: $\\avg\\varepsilon\\to\\hbar\\omega\\,\\ee^{-\\hbar\\omega/\\kB T}$, exponentially small: the mode is frozen. </li></ul>"
]
},
"secs": [
"sec:generalC"
],
"secn": [
"11.3"
],
"figs": [
"fig:onemode"
]
},
{
"id": "11.5",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a> Mean energy of a mode and the general formula",
"k": "D",
"s": true,
"q": "<p>Write the total energy of the lattice and derive the general formula for $C_V$ with the density of states.</p>",
"a": "<p><b>(1) Total energy.</b> Sum over branches and wave vectors: </p><div class=\"dm\">$$ U=\\sum_s\\sum_{\\vq}\\hbar\\omega_s(\\vq)\\Bigl[\\frac{1}{\\ee^{\\hbar\\omega_s(\\vq)/\\kB T}-1}+\\frac12\\Bigr]\\qquad(11.5). $$</div><p><b>(2) Use the density of states.</b> The contribution of a mode depends only on its frequency, so </p><div class=\"dm\">$$ \\sum_s\\sum_{\\vq}F(\\omega_s(\\vq))\\to\\int g(\\omega)F(\\omega)\\dd\\omega $$</div><p> (<a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a>).</p><p><b>(3) Differentiate with respect to $T$.</b> </p><div class=\"dm\">$$ \\frac{\\partial}{\\partial T}\\frac{1}{\\ee^x-1}=\\frac{\\ee^x}{(\\ee^x-1)^2}\\frac{\\hbar\\omega}{\\kB T^2}, $$</div><p> so $\\frac{\\partial}{\\partial T}\\frac{\\hbar\\omega}{\\ee^x-1}=\\kB\\frac{x^2\\ee^x}{(\\ee^x-1)^2}$. Per unit volume: </p><div class=\"dm\">$$ C_V=\\frac{1}{V}\\frac{\\partial U}{\\partial T}=\\frac{\\kB}{V}\\int_0^\\infty g(\\omega)\\frac{x^2\\ee^x}{(\\ee^x-1)^2}\\dd\\omega,\\qquad x=\\frac{\\hbar\\omega}{\\kB T}\\qquad(11.6). $$</div><p><b>(4) The factor</b> $x^2\\ee^x/(\\ee^x-1)^2$ is the contribution of one mode, in units of $\\kB$ (<a class=\"xr\" href=\"#b/fig:onemode\">Fig.&nbsp;11.1</a>).</p><ul><li>It is 1 when $\\hbar\\omega\\ll\\kB T$. </li><li>It goes to zero exponentially when $\\hbar\\omega\\gg\\kB T$. </li></ul><p><b>Modes with $\\hbar\\omega\\gg\\kB T$ are frozen</b>: they contribute nothing. This one fact explains both limits.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Total energy.</b> Sum over branches and wave vectors: </p><div class=\"dm\">$$ U=\\sum_s\\sum_{\\vq}\\hbar\\omega_s(\\vq)\\Bigl[\\frac{1}{\\ee^{\\hbar\\omega_s(\\vq)/\\kB T}-1}+\\frac12\\Bigr]\\qquad(11.5). $$</div>",
"<p><b>Use the density of states.</b> The contribution of a mode depends only on its frequency, so </p><div class=\"dm\">$$ \\sum_s\\sum_{\\vq}F(\\omega_s(\\vq))\\to\\int g(\\omega)F(\\omega)\\dd\\omega $$</div><p> (<a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a>).</p>",
"<p><b>Differentiate with respect to $T$.</b> </p><div class=\"dm\">$$ \\frac{\\partial}{\\partial T}\\frac{1}{\\ee^x-1}=\\frac{\\ee^x}{(\\ee^x-1)^2}\\frac{\\hbar\\omega}{\\kB T^2}, $$</div><p> so $\\frac{\\partial}{\\partial T}\\frac{\\hbar\\omega}{\\ee^x-1}=\\kB\\frac{x^2\\ee^x}{(\\ee^x-1)^2}$. Per unit volume: </p><div class=\"dm\">$$ C_V=\\frac{1}{V}\\frac{\\partial U}{\\partial T}=\\frac{\\kB}{V}\\int_0^\\infty g(\\omega)\\frac{x^2\\ee^x}{(\\ee^x-1)^2}\\dd\\omega,\\qquad x=\\frac{\\hbar\\omega}{\\kB T}\\qquad(11.6). $$</div>",
"<p><b>The factor</b> $x^2\\ee^x/(\\ee^x-1)^2$ is the contribution of one mode, in units of $\\kB$ (<a class=\"xr\" href=\"#b/fig:onemode\">Fig.&nbsp;11.1</a>).</p><ul><li>It is 1 when $\\hbar\\omega\\ll\\kB T$. </li><li>It goes to zero exponentially when $\\hbar\\omega\\gg\\kB T$. </li></ul><p><b>Modes with $\\hbar\\omega\\gg\\kB T$ are frozen</b>: they contribute nothing. This one fact explains both limits.</p>"
]
},
"secs": [
"sec:generalC"
],
"secn": [
"11.3"
],
"figs": [
"fig:onemode"
]
},
{
"id": "11.6",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:highT\">§11.4</a>–<a class=\"xr\" href=\"#b/sec:lowT\">§11.5</a> High and low temperature",
"k": "D",
"s": false,
"q": "<p>Show that the quantum formula gives Dulong–Petit at high $T$. What does “high” mean?</p>",
"a": "<p><b>Limit.</b> If $\\kB T\\gg\\hbar\\omega$ for all modes, $\\ee^x\\approx1+x$ and every mode has </p><div class=\"dm\">$$ \\avg\\varepsilon=\\frac{\\hbar\\omega}{x}=\\kB T, $$</div><p> classical equipartition. Equivalently, the one-mode factor $\\to1$.</p><p><b>Count.</b> With $3nN$ modes: </p><div class=\"dm\">$$ U=3nN\\kB T,\\qquad C_V=\\frac{3nN\\kB}{V}=3\\kB\\times(\\text{atoms per unit volume})\\qquad(11.7). $$</div><p> The quantum theory contains Dulong–Petit as its high-temperature limit. The number of modes, $3\\times$(atoms), is all that matters.</p><p><b>“High”</b> means above the largest phonon energy, which for most solids is a few hundred kelvin (Table&nbsp;<a class=\"xr\" href=\"#b/tab:thetaD\">11.1</a>). For diamond it is about 2000&thinsp;K.</p>",
"secs": [
"sec:highT",
"sec:lowT"
],
"secn": [
"11.4",
"11.5"
],
"figs": []
},
{
"id": "11.7",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:highT\">§11.4</a>–<a class=\"xr\" href=\"#b/sec:lowT\">§11.5</a> High and low temperature",
"k": "S",
"s": true,
"q": "<p>At low $T$, which modes are alive? Give the counting argument for $C_V\\propto T^3$.</p>",
"a": "<p><b>Which modes.</b> For $\\kB T\\ll\\hbar\\omega_{\\max}$ only modes with $\\hbar\\omega\\lesssim\\kB T$ are excited.</p><ul><li>Optical modes start at a finite frequency, so they are frozen. </li><li>The only modes with arbitrarily small frequency are the <em>acoustic modes near $q=0$</em>, with $\\omega=v_sq$. </li></ul><p>So at low $T$ we can use the linear-branch density of states $g_d\\propto\\omega^{d-1}$ <a class=\"xr\" href=\"#b/eq:dosd\">(10.22)</a> and extend the integral to infinity, since the factor kills high $\\omega$ anyway.</p><p><b>Counting argument (3D).</b></p><ul><li>The number of active modes, those with $\\hbar\\omega&lt;\\kB T$, is $\\int_0^{\\kB T/\\hbar}g\\,\\dd\\omega\\propto\\int_0^T\\omega^2\\dd\\omega\\propto T^3$. </li><li>Equivalently, the active $\\vq$ fill a sphere of radius $q\\sim\\kB T/\\hbar v_s$, whose volume is $\\propto T^3$. </li><li>Each active mode carries about $\\kB T$. </li></ul><p>So $U\\propto T^4$ and $C_V\\propto T^3$.</p>",
"secs": [
"sec:highT",
"sec:lowT"
],
"secn": [
"11.4",
"11.5"
],
"figs": []
},
{
"id": "11.8",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:highT\">§11.4</a>–<a class=\"xr\" href=\"#b/sec:lowT\">§11.5</a> High and low temperature",
"k": "D",
"s": true,
"q": "<p>Compute $U$ at low $T$ in 1D, 2D and 3D and get $C_V$ in 3D explicitly.</p>",
"a": "<p><b>Method.</b> Insert <a class=\"xr\" href=\"#b/eq:dosd\">(10.22)</a> (3 acoustic branches with the same $v_s$, for simplicity) into <a class=\"xr\" href=\"#b/eq:Utotal\">(11.5)</a>. Drop the zero-point term and substitute $x=\\hbar\\omega/\\kB T$, $\\dd\\omega=\\frac{\\kB T}{\\hbar}\\dd x$. Each power of $\\omega$ gives a power of $\\kB T/\\hbar$.</p><p><b>1D.</b> $g=3L/(\\pi v_s)$: </p><div class=\"dm\">$$ \\frac UL=3\\int\\frac{\\hbar\\omega}{\\ee^{\\hbar\\omega/\\kB T}-1}\\frac{\\dd\\omega}{\\pi v_s}=\\frac{3(\\kB T)^2}{\\pi\\hbar v_s}\\int_0^\\infty\\frac{x}{\\ee^x-1}\\dd x. $$</div><p> The integral is the number $\\pi^2/6$, so $U\\propto T^2$ and $C_V\\propto T$.</p><p><b>2D.</b> </p><div class=\"dm\">$$ \\frac UA=\\frac{3(\\kB T)^3}{2\\pi\\hbar^2v_s^2}\\int_0^\\infty\\frac{x^2}{\\ee^x-1}\\dd x, $$</div><p> so $C_V\\propto T^2$.</p><p><b>3D.</b> </p><div class=\"dm\">$$ \\frac UV=\\frac{3(\\kB T)^4}{2\\pi^2\\hbar^3v_s^3}\\int_0^\\infty\\frac{x^3}{\\ee^x-1}\\dd x=\\frac{3(\\kB T)^4}{2\\pi^2\\hbar^3v_s^3}\\cdot\\frac{\\pi^4}{15}=\\frac{\\pi^2(\\kB T)^4}{10\\hbar^3v_s^3}. $$</div><p> Differentiate, using $\\frac{\\dd}{\\dd T}T^4=4T^3$: </p><div class=\"dm\">$$ C_V=\\frac{2\\pi^2}{5}\\kB\\Bigl(\\frac{\\kB T}{\\hbar v_s}\\Bigr)^3\\propto T^3\\qquad(11.8). $$</div><p><b>General law.</b> </p><div class=\"dm\">$$ C_V\\propto T^d\\ \\text{for }T\\to0\\qquad(11.9), $$</div><p> because the number of active modes grows as the volume of a $d$-dimensional sphere of radius $q\\sim\\kB T/\\hbar v_s$.</p>",
"secs": [
"sec:highT",
"sec:lowT"
],
"secn": [
"11.4",
"11.5"
],
"figs": []
},
{
"id": "11.9",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:highT\">§11.4</a>–<a class=\"xr\" href=\"#b/sec:lowT\">§11.5</a> High and low temperature",
"k": "C",
"s": false,
"q": "<p>Diamond, graphene, graphite: which low-$T$ power?</p>",
"a": "<p><b>Diamond</b>, a 3D solid: $T^3$.</p><p><b>Graphene</b>, a 2D crystal: its in-plane acoustic branches give $T^2$.</p><p><b>Graphite</b>, sheets of graphene weakly bound to each other. Over a wide range of low temperatures the weak interlayer coupling is not felt: the modes that would make it 3D have very low frequencies along $c$ and saturate early. So it behaves almost like a 2D solid, with an exponent between 2 and 3, and recovers $T^3$ only at the lowest temperatures.</p><p><b>Lesson.</b> The exponent measures the effective dimensionality of the low-energy modes.</p>",
"secs": [
"sec:highT",
"sec:lowT"
],
"secn": [
"11.4",
"11.5"
],
"figs": []
},
{
"id": "11.10",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a> The Debye model",
"k": "S",
"s": true,
"q": "<p>State Debye's two assumptions, and define $q_D$, $\\omega_D$, $\\Theta_D$.</p>",
"a": "<p><b>Assumption 1.</b> Only acoustic modes, each with a <em>linear</em> dispersion $\\omega=v_sq$ over the whole zone. What matters most is the number of active modes, not the exact shape of $\\omega(\\vq)$.</p><p><b>Assumption 2.</b> The Brillouin zone is replaced by a sphere of the same volume, the <b>Debye sphere</b>, so that it contains exactly $N$ wave vectors, one per cell: </p><div class=\"dm\">$$ \\frac{\\frac43\\pi q_D^3}{(2\\pi)^3/V}=N\\quad\\Longrightarrow\\quad q_D=(6\\pi^2n)^{1/3},\\qquad n=\\frac NV\\qquad(11.10). $$</div><p><b>Debye frequency and temperature.</b> </p><div class=\"dm\">$$ \\omega_D=v_sq_D,\\qquad\\kB\\Theta_D=\\hbar\\omega_D=\\hbar v_s(6\\pi^2n)^{1/3}\\qquad(11.11). $$</div><p><b>Density of states.</b> Per branch, $g=\\frac{V\\omega^2}{2\\pi^2v_s^3}$ for $\\omega&lt;\\omega_D$ and zero above (<a class=\"xr\" href=\"#b/fig:phonondos\">Fig.&nbsp;10.6</a>, right). With three branches, </p><div class=\"dm\">$$ \\int_0^{\\omega_D}3g\\,\\dd\\omega=\\frac{V\\omega_D^3}{2\\pi^2v_s^3}=\\frac{Vq_D^3}{2\\pi^2}=3N, $$</div><p> so all modes are counted. The cut-off is fixed by requiring the right <em>number</em> of modes.</p>",
"secs": [
"sec:debye"
],
"secn": [
"11.6"
],
"figs": [
"fig:phonondos",
"fig:debye"
]
},
{
"id": "11.11",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a> The Debye model",
"k": "D",
"s": true,
"q": "<p>Derive the Debye formula from the general formula.</p>",
"a": "<p><b>(1) Insert $3g(\\omega)$</b> into <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a>: </p><div class=\"dm\">$$ C_V=\\frac{\\kB}{V}\\int_0^{\\omega_D}\\frac{3V\\omega^2}{2\\pi^2v_s^3}\\frac{x^2\\ee^x}{(\\ee^x-1)^2}\\dd\\omega. $$</div><p><b>(2) Substitute</b> $\\omega=\\kB Tx/\\hbar$. Then $\\omega^2\\dd\\omega=(\\kB T/\\hbar)^3x^2\\dd x$, and the upper limit is $x_D=\\hbar\\omega_D/\\kB T=\\Theta_D/T$: </p><div class=\"dm\">$$ C_V=\\frac{3\\kB}{2\\pi^2}\\Bigl(\\frac{\\kB T}{\\hbar v_s}\\Bigr)^3\\int_0^{\\Theta_D/T}\\frac{x^4\\ee^x}{(\\ee^x-1)^2}\\dd x. $$</div><p><b>(3) Eliminate $\\hbar v_s$</b> using <a class=\"xr\" href=\"#b/eq:thetaD\">(11.11)</a>: $(\\hbar v_s)^3=(\\kB\\Theta_D)^3/(6\\pi^2n)$. The prefactor becomes </p><div class=\"dm\">$$ \\frac{3\\kB}{2\\pi^2}\\cdot6\\pi^2n\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3=9n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3. $$</div><p><b>(4) Debye formula.</b> </p><div class=\"dm\">$$ C_V=9n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3\\int_0^{\\Theta_D/T}\\frac{x^4\\ee^x}{(\\ee^x-1)^2}\\dd x\\qquad(11.12). $$</div><p> One curve for all solids, once $T$ is measured in units of $\\Theta_D$. The material enters only through $\\Theta_D$.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Insert $3g(\\omega)$</b> into <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a>: </p><div class=\"dm\">$$ C_V=\\frac{\\kB}{V}\\int_0^{\\omega_D}\\frac{3V\\omega^2}{2\\pi^2v_s^3}\\frac{x^2\\ee^x}{(\\ee^x-1)^2}\\dd\\omega. $$</div>",
"<p><b>Substitute</b> $\\omega=\\kB Tx/\\hbar$. Then $\\omega^2\\dd\\omega=(\\kB T/\\hbar)^3x^2\\dd x$, and the upper limit is $x_D=\\hbar\\omega_D/\\kB T=\\Theta_D/T$: </p><div class=\"dm\">$$ C_V=\\frac{3\\kB}{2\\pi^2}\\Bigl(\\frac{\\kB T}{\\hbar v_s}\\Bigr)^3\\int_0^{\\Theta_D/T}\\frac{x^4\\ee^x}{(\\ee^x-1)^2}\\dd x. $$</div>",
"<p><b>Eliminate $\\hbar v_s$</b> using <a class=\"xr\" href=\"#b/eq:thetaD\">(11.11)</a>: $(\\hbar v_s)^3=(\\kB\\Theta_D)^3/(6\\pi^2n)$. The prefactor becomes </p><div class=\"dm\">$$ \\frac{3\\kB}{2\\pi^2}\\cdot6\\pi^2n\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3=9n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3. $$</div>",
"<p><b>Debye formula.</b> </p><div class=\"dm\">$$ C_V=9n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3\\int_0^{\\Theta_D/T}\\frac{x^4\\ee^x}{(\\ee^x-1)^2}\\dd x\\qquad(11.12). $$</div><p> One curve for all solids, once $T$ is measured in units of $\\Theta_D$. The material enters only through $\\Theta_D$.</p>"
]
},
"secs": [
"sec:debye"
],
"secn": [
"11.6"
],
"figs": [
"fig:debye"
]
},
{
"id": "11.12",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a> The Debye model",
"k": "D",
"s": true,
"q": "<p>Take the two limits of the Debye formula. What is $C_V$ at $T=\\Theta_D$?</p>",
"a": "<p><b>High $T$, $T\\gg\\Theta_D$.</b> The upper limit $\\delta=\\Theta_D/T\\to0$, so $x$ is always small. With $\\ee^x\\approx1+x$ the integrand is $\\approx x^4/x^2=x^2$, and the integral is $\\delta^3/3$: </p><div class=\"dm\">$$ C_V=9n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3\\cdot\\frac13\\Bigl(\\frac{\\Theta_D}{T}\\Bigr)^3=3n\\kB. $$</div><p> Dulong–Petit.</p><p><b>Low $T$, $T\\ll\\Theta_D$.</b> The upper limit $\\to\\infty$ and the integral becomes a number, $4\\pi^4/15\\approx26$ (<a class=\"xr\" href=\"#b/app:toolkit\">§A</a>): </p><div class=\"dm\">$$ C_V=\\frac{12\\pi^4}{5}n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3\\approx234\\,n\\kB\\Bigl(\\frac{T}{\\Theta_D}\\Bigr)^3\\qquad(11.13). $$</div><p> This is the $T^3$ law, identical to <a class=\"xr\" href=\"#b/eq:CT3\">(11.8)</a> once $\\Theta_D$ is expressed through $v_s$.</p><p><b>At $T=\\Theta_D$.</b> $C_V=0.952\\times3n\\kB$, already 95% of Dulong–Petit. So $\\Theta_D$ marks the classical/quantum crossover.</p><p><b>Rule of thumb.</b> $T^3$ holds well only below about $\\Theta_D/50$.</p>",
"secs": [
"sec:debye"
],
"secn": [
"11.6"
],
"figs": [
"fig:debye"
]
},
{
"id": "11.13",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a> The Debye model",
"k": "C",
"s": true,
"q": "<p>Give the Debye temperatures of Pb, Cu, Al, Si, diamond. Why is diamond “cold” at room temperature?</p>",
"a": "<p><b>Values</b> (Table&nbsp;<a class=\"xr\" href=\"#b/tab:thetaD\">11.1</a>). Pb 105&thinsp;K, Cu 343&thinsp;K, Al 428&thinsp;K, Si 645&thinsp;K, diamond 2230&thinsp;K. Metals are mostly 100–500&thinsp;K. Soft and heavy materials have a low $\\Theta_D$; light and stiff ones a high one.</p><p><b>Why.</b> $\\Theta_D\\propto v_s\\propto\\sqrt{K/M}$.</p><p><b>Diamond.</b></p><ul><li>It is light (carbon) and very stiff (strong covalent bonds), so $v_s$ is high, the frequencies are high (optical phonon 165&thinsp;meV), and $\\Theta_D\\approx2000$&thinsp;K. </li><li>Room temperature is therefore the <em>low-temperature</em> regime for diamond: $T/\\Theta_D\\approx0.15$. </li><li>The measured $C_V\\approx6$&thinsp;J&thinsp;mol$^{-1}$K$^{-1}$, a quarter of Dulong–Petit. </li><li>Diamond was the first material where the failure of $3R$ was noticed. </li></ul>",
"secs": [
"sec:debye"
],
"secn": [
"11.6"
],
"figs": []
},
{
"id": "11.14",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a> The Debye model",
"k": "C",
"s": false,
"q": "<p>Physical picture of the Debye curve; how real solids differ.</p>",
"a": "<p><b>Picture.</b> Above $\\Theta_D$ all modes are excited and $C_V$ is almost constant. Below, the modes freeze progressively, from the highest frequencies down. The energy is shared among fewer and fewer oscillators, as if one were heating a smaller and smaller piece of material.</p><p><b>Real solids.</b></p><ul><li>Debye describes the <em>acoustic</em> branches. </li><li>The optical branches, almost flat, are better described by a single frequency, an Einstein term (<a class=\"xr\" href=\"#b/app:einstein\">§B.2</a>). </li><li>The real $g(\\omega)$ is not $\\propto\\omega^2$ up to a sharp cut-off: it has van Hove kinks. So the value of $\\Theta_D$ fitted to experiments changes by a few percent with $T$. </li></ul>",
"secs": [
"sec:debye"
],
"secn": [
"11.6"
],
"figs": []
},
{
"id": "11.15",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a> Electrons",
"k": "D",
"s": true,
"q": "<p>Estimate the electronic specific heat with the Pauli argument, then give the exact result. How big is it at room temperature?</p>",
"a": "<p><b>Classical expectation.</b> Free classical electrons would each add $\\frac32\\kB$, comparable to the lattice. Experiments show nothing of the kind.</p><p><b>Pauli argument</b> (<a class=\"xr\" href=\"#b/sec:quantumgas\">§5.12</a>).</p><ul><li>An electron deep in the Fermi sea cannot absorb an energy $\\kB T$, because the states $\\kB T$ above it are already full. </li><li><b>Only electrons within about $\\kB T$ of $\\EF$ can be excited.</b> </li><li>Their number is about $g(\\EF)\\kB T$, and each gains about $\\kB T$: </li></ul><div class=\"dm\">$$ U_{\\mathrm{el}}-U_{\\mathrm{el}}(0)\\sim g(\\EF)(\\kB T)^2,\\qquad C_{\\mathrm{el}}\\sim2g(\\EF)\\kB^2T. $$</div><p><b>Exact result</b> (the Sommerfeld expansion of the Fermi–Dirac integrals): </p><div class=\"dm\">$$ C_{\\mathrm{el}}=\\frac{\\pi^2}{3}g(\\EF)\\kB^2T=\\frac{\\pi^2}{2}N\\kB\\frac{T}{T_F}\\equiv\\gamma T\\qquad(11.14). $$</div><p> For free electrons $g(\\EF)=3N/(2\\EF)$, and inserting it gives the second form.</p><p><b>Size.</b> Compared with Dulong–Petit, the electronic part is reduced by a factor of order $T/T_F$. With $T_F\\sim5\\cdot10^4$&thinsp;K it is about 1% at room temperature. In copper $\\gamma T\\approx0.2$&thinsp;J&thinsp;mol$^{-1}$K$^{-1}$, against 25. It never matters at high $T$.</p>",
"secs": [
"sec:electronicC"
],
"secn": [
"11.7"
],
"figs": [
"fig:CoverT"
]
},
{
"id": "11.16",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a> Electrons",
"k": "D",
"s": false,
"q": "<p>How do you separate electrons and phonons at low $T$ in an experiment? Where is the crossover?</p>",
"a": "<p><b>Two terms.</b> Electrons give $\\propto T$, phonons $\\propto T^3$. At low $T$: </p><div class=\"dm\">$$ C=\\gamma T+AT^3\\quad\\Longrightarrow\\quad\\frac CT=\\gamma+AT^2\\qquad(11.15). $$</div><p><b>The plot.</b> $C/T$ against $T^2$ is a straight line (<a class=\"xr\" href=\"#b/fig:CoverT\">Fig.&nbsp;11.3</a>, potassium).</p><ul><li>The <em>intercept</em> is the electronic $\\gamma$, hence $g(\\EF)$. </li><li>The <em>slope</em> is $A=\\frac{12\\pi^4}{5}n\\kB/\\Theta_D^3$, hence $\\Theta_D$. </li></ul><p><b>Crossover.</b> $\\gamma T^*=AT^{*3}$, so $T^*=\\sqrt{\\gamma/A}$, a few kelvin (Cu: $T^*\\approx4$&thinsp;K). Below it the linear electronic term wins.</p><p><b>Beyond free electrons.</b> The measured $\\gamma$ differs from the free-electron value. The ratio defines a “thermal effective mass”. In heavy-fermion compounds (CeAl$_3$, UBe$_{13}$) $\\gamma$ is a thousand times larger than in copper: the electrons behave as if a thousand times heavier.</p>",
"secs": [
"sec:electronicC"
],
"secn": [
"11.7"
],
"figs": [
"fig:CoverT"
]
},
{
"id": "11.17",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a> Thermal expansion",
"k": "D",
"s": true,
"q": "<p>Why does a harmonic crystal not expand? Derive $\\avg x_T$ for $U=bx^2-cx^3$.</p>",
"a": "<p><b>Harmonic crystal.</b> The potential is symmetric about the minimum, so the average position is $\\avg x=0$ at all $T$ and the crystal would not expand.</p><p><b>Real potentials</b> are asymmetric (<a class=\"xr\" href=\"#b/fig:expansion\">Fig.&nbsp;11.4</a>, left): steep at short distance (core repulsion) and soft at large distance. As the vibration energy grows, the midpoint of the oscillation moves to larger distances.</p><p><b>Model.</b> Experimentally $a(T)=a_0(1+\\alpha T)$, so we want $\\avg x\\propto T$. Take </p><div class=\"dm\">$$ U(x)=bx^2-cx^3,\\qquad b,c&gt;0\\qquad(11.16). $$</div><p> The $-cx^3$ term makes the potential softer for $x&gt;0$, the stretched bonds.</p><p><b>(1) Thermal average</b> with the Boltzmann weight: </p><div class=\"dm\">$$ \\avg x_T=\\frac{\\int x\\,\\ee^{-\\beta(bx^2-cx^3)}\\dd x}{\\int\\ee^{-\\beta(bx^2-cx^3)}\\dd x}\\qquad(11.17). $$</div><p><b>(2) Small anharmonicity.</b> Where $bx^2\\sim\\kB T$ we have $cx^3\\ll\\kB T$, so expand $\\ee^{\\beta cx^3}\\approx1+\\beta cx^3$.</p><p><b>(3) Denominator.</b> $\\int\\ee^{-\\beta bx^2}(1+\\beta cx^3)\\dd x$. The second term is odd and integrates to zero, leaving $\\sqrt{\\pi/\\beta b}$.</p><p><b>(4) Numerator.</b> $\\int x\\,\\ee^{-\\beta bx^2}(1+\\beta cx^3)\\dd x$. Now the <em>first</em> term is odd and vanishes, leaving </p><div class=\"dm\">$$ \\beta c\\int x^4\\ee^{-\\beta bx^2}\\dd x=\\beta c\\cdot\\frac34\\sqrt\\pi(\\beta b)^{-5/2} $$</div><p> (Gaussian integrals, <a class=\"xr\" href=\"#b/app:toolkit\">§A</a>).</p><p><b>(5) Divide.</b> </p><div class=\"dm\">$$ \\avg x_T=\\frac{\\beta c\\frac34\\sqrt\\pi(\\beta b)^{-5/2}}{\\sqrt\\pi(\\beta b)^{-1/2}}=\\frac{3c}{4b^2\\beta}=\\frac{3c}{4b^2}\\kB T\\qquad(11.18). $$</div><p><b>(6) Result.</b> Linear in $T$, as in experiments, and proportional to the asymmetry $c$. If $c=0$ there is no expansion.</p>",
"o": {
"intro": "<p><b>Harmonic crystal.</b> The potential is symmetric about the minimum, so the average position is $\\avg x=0$ at all $T$ and the crystal would not expand.</p><p><b>Real potentials</b> are asymmetric (<a class=\"xr\" href=\"#b/fig:expansion\">Fig.&nbsp;11.4</a>, left): steep at short distance (core repulsion) and soft at large distance. As the vibration energy grows, the midpoint of the oscillation moves to larger distances.</p><p><b>Model.</b> Experimentally $a(T)=a_0(1+\\alpha T)$, so we want $\\avg x\\propto T$. Take </p><div class=\"dm\">$$ U(x)=bx^2-cx^3,\\qquad b,c&gt;0\\qquad(11.16). $$</div><p> The $-cx^3$ term makes the potential softer for $x&gt;0$, the stretched bonds.</p>",
"steps": [
"<p><b>Thermal average</b> with the Boltzmann weight: </p><div class=\"dm\">$$ \\avg x_T=\\frac{\\int x\\,\\ee^{-\\beta(bx^2-cx^3)}\\dd x}{\\int\\ee^{-\\beta(bx^2-cx^3)}\\dd x}\\qquad(11.17). $$</div>",
"<p><b>Small anharmonicity.</b> Where $bx^2\\sim\\kB T$ we have $cx^3\\ll\\kB T$, so expand $\\ee^{\\beta cx^3}\\approx1+\\beta cx^3$.</p>",
"<p><b>Denominator.</b> $\\int\\ee^{-\\beta bx^2}(1+\\beta cx^3)\\dd x$. The second term is odd and integrates to zero, leaving $\\sqrt{\\pi/\\beta b}$.</p>",
"<p><b>Numerator.</b> $\\int x\\,\\ee^{-\\beta bx^2}(1+\\beta cx^3)\\dd x$. Now the <em>first</em> term is odd and vanishes, leaving </p><div class=\"dm\">$$ \\beta c\\int x^4\\ee^{-\\beta bx^2}\\dd x=\\beta c\\cdot\\frac34\\sqrt\\pi(\\beta b)^{-5/2} $$</div><p> (Gaussian integrals, <a class=\"xr\" href=\"#b/app:toolkit\">§A</a>).</p>",
"<p><b>Divide.</b> </p><div class=\"dm\">$$ \\avg x_T=\\frac{\\beta c\\frac34\\sqrt\\pi(\\beta b)^{-5/2}}{\\sqrt\\pi(\\beta b)^{-1/2}}=\\frac{3c}{4b^2\\beta}=\\frac{3c}{4b^2}\\kB T\\qquad(11.18). $$</div>",
"<p><b>Result.</b> Linear in $T$, as in experiments, and proportional to the asymmetry $c$. If $c=0$ there is no expansion.</p>"
]
},
"secs": [
"sec:expansion"
],
"secn": [
"11.8"
],
"figs": [
"fig:expansion"
]
},
{
"id": "11.18",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a> Thermal expansion",
"k": "C",
"s": false,
"q": "<p>The cubic potential goes to $-\\infty$: is the integral meaningful? Name two other anharmonic effects and the material that shrinks when heated.</p>",
"a": "<p><b>The integral.</b> Literally integrating $\\ee^{+\\beta cx^3}$ to $+\\infty$ would diverge. But the cubic formula describes only the region near the minimum, where the atom actually is. After the expansion the integrands are Gaussians times polynomials, which are negligible far away, so they can be extended to $\\pm\\infty$ without changing anything.</p><p><b>Other anharmonic effects.</b></p><ul><li>Phonons interact with each other <em>only</em> through the anharmonic terms. Without them a perfect crystal would have infinite thermal conductivity (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>). </li><li>$C_V$ deviates slightly from $3R$ at high $T$. </li></ul><p><b>A material that shrinks when heated: ZrW$_2$O$_8$</b>, from near 0&thinsp;K up to about 1000&thinsp;K. Zr and W are linked by O atoms. When an O atom vibrates <em>perpendicular</em> to the Zr–O–W line, the bond bends and pulls Zr and W closer, although the Zr–O and O–W lengths barely change. At higher $T$ these transverse vibrations are more excited, and the crystal shrinks.</p>",
"secs": [
"sec:expansion"
],
"secn": [
"11.8"
],
"figs": []
},
{
"id": "11.19",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Trace the specific heat back through three earlier chapters: which result from each is used?</p>",
"a": "<p><b>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a>, statistical physics.</b></p><ul><li>The Gibbs distribution on the oscillator levels gives the Planck mean energy. </li><li>$\\mu=0$ for phonons, because their number is not conserved. </li><li>Nernst requires $C\\to0$. </li><li>Fermi–Dirac with $T\\ll T_F$ gives $\\gamma T$. </li><li>Equipartition gives the classical limit. </li></ul><p><b>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:vibrations\">10</a>, lattice vibrations.</b></p><ul><li>$3nN$ independent normal modes. </li><li>The density of states, with $g\\propto\\omega^2$ for linear branches (Debye). </li><li>Optical branches are flat (Einstein) and start at finite $\\omega$, so they freeze first. </li></ul><p><b>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:bands\">8</a>, bands.</b> $g(\\EF)$ for the electronic term. For free electrons it comes from the Fermi sphere.</p><p><b>Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:intro\">1</a></b> gives the asymmetric pair potential behind thermal expansion.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "11.20",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The $T^3$ law and black-body radiation: what is the analogy?</p>",
"a": "<p><b>Same physics.</b> Both are gases of bosons with $\\mu=0$ and linear dispersion: $\\omega=v_sq$ for acoustic phonons and $\\omega=ck$ for photons. The same integral $\\int x^3/(\\ee^x-1)=\\pi^4/15$ appears, giving </p><div class=\"dm\">$$ U\\propto T^4\\ \\text{(Stefan--Boltzmann)},\\qquad C\\propto T^3. $$</div><p><b>Differences.</b></p><ul><li>Phonons have a cut-off $\\omega_D$, because a crystal has a finite number of modes, $3N$. Photons do not, so for them the $T^4$ law holds at all $T$. </li><li>Phonons have 3 polarisations (1 L, 2 T) with different speeds; photons have 2 transverse ones. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "11.21",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>July 2024: “Specific heat of solids”. Plan in five points.</p>",
"a": "<ol><li><b>Experiments and the classical failure.</b> $3R$ at high $T$; $\\to0$ at low $T$, as $T^3$ plus $\\gamma T$ in metals. Equipartition explains only the first. The third law requires $C_V\\to0$. </li><li><b>Quantisation.</b> $3nN$ independent oscillators; phonons; the Planck mean energy (derive it); frozen modes. </li><li><b>General formula</b> <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a> and its high-$T$ limit, Dulong–Petit. </li><li><b>Low $T$.</b> Only acoustic modes near $q=0$, so $T^d$ (the counting argument). The Debye model: assumptions, $q_D$, $\\Theta_D$, the formula, the two limits, the $T^3$ law. Values of $\\Theta_D$; diamond is “cold” at room temperature. Einstein in one line: exponential, too fast. </li><li><b>Electrons and anharmonicity.</b> $\\gamma T$, only electrons near $\\EF$, the $C/T$ versus $T^2$ plot. Thermal expansion from the cubic term, $\\avg x=3c\\kB T/4b^2$. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Experiments and the classical failure.</b> $3R$ at high $T$; $\\to0$ at low $T$, as $T^3$ plus $\\gamma T$ in metals. Equipartition explains only the first. The third law requires $C_V\\to0$.</p>",
"<p><b>Quantisation.</b> $3nN$ independent oscillators; phonons; the Planck mean energy (derive it); frozen modes.</p>",
"<p><b>General formula</b> <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a> and its high-$T$ limit, Dulong–Petit.</p>",
"<p><b>Low $T$.</b> Only acoustic modes near $q=0$, so $T^d$ (the counting argument). The Debye model: assumptions, $q_D$, $\\Theta_D$, the formula, the two limits, the $T^3$ law. Values of $\\Theta_D$; diamond is “cold” at room temperature. Einstein in one line: exponential, too fast.</p>",
"<p><b>Electrons and anharmonicity.</b> $\\gamma T$, only electrons near $\\EF$, the $C/T$ versus $T^2$ plot. Thermal expansion from the cubic term, $\\avg x=3c\\kB T/4b^2$.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "11.22",
"t": "heat",
"ch": "11",
"chap": "Phonons and the thermal properties of solids",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q31, Q32, Q34: the core of each.</p>",
"a": "<p><b>Q31 (quantisation).</b> Normal modes are independent oscillators; $E=\\hbar\\omega(n+\\frac12)$; phonons are bosons with $\\mu=0$ and crystal momentum $\\hbar\\vq$; zero-point energy; when it matters ($\\hbar\\omega$ vs $\\kB T$: the swing against the zone-edge mode); the Planck mean energy.</p><p><b>Q32 (why quantum).</b> Dulong–Petit from equipartition (six quadratic terms); experiments and Nernst require $C_V\\to0$ (show the divergence of $\\int C/T$); classical physics cannot freeze modes; quantisation does.</p><p><b>Q34 (Debye).</b> Assumptions; $q_D=(6\\pi^2n)^{1/3}$ and $\\Theta_D$; $g\\propto\\omega^2$ with $3N$ modes; derive <a class=\"xr\" href=\"#b/eq:debyeC\">(11.12)</a>; both limits; $234\\,n\\kB(T/\\Theta_D)^3$; values; electronic $\\gamma T$ and the $C/T$ plot.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "12.1",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:zerores\">§12.1</a> Zero resistance",
"k": "S",
"s": false,
"q": "<p>Normal metal vs superconductor: how does $\\rho(T)$ behave? Give the $\\Tc$ of Al, Hg, Pb, Nb, NbTi, Nb$_3$Sn, MgB$_2$, YBCO. Give the key dates.</p>",
"a": "<p><b>Normal metal</b> (<a class=\"xr\" href=\"#b/fig:rhoT\">Fig.&nbsp;12.1</a>, left). The resistivity decreases on cooling, because there are fewer phonons (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>). It stays finite, tending at $T\\to0$ to a <em>residual</em> value set by impurities and defects. With magnetic impurities it can even rise again at low $T$ (the Kondo effect).</p><p><b>Superconductor</b> (right). The resistivity drops abruptly to <em>zero</em> at $\\Tc$. Discovered by Kamerlingh Onnes in 1911 in mercury at 4.2&thinsp;K, three years after he first liquefied helium. “Zero” means really zero: persistent currents in a ring flow for years without measurable decay.</p><p><b>$\\Tc$ values.</b></p><table class=\"dt\"><tr><th>Material</th><th>$\\Tc$ (K)</th><th>type</th></tr><tr><td>Al</td><td>1.2</td><td>I</td></tr><tr><td>Hg</td><td>4.2</td><td>I, the first (1911)</td></tr><tr><td>Pb</td><td>7.2</td><td>I</td></tr><tr><td>Nb</td><td>9.3</td><td>II</td></tr><tr><td>NbTi</td><td>$\\approx10$</td><td>II, most used for magnets</td></tr><tr><td>Nb$_3$Sn</td><td>18</td><td>II, high-field magnets</td></tr><tr><td>MgB$_2$</td><td>39</td><td>II (2001)</td></tr><tr><td>YBCO</td><td>92</td><td>cuprate, above liquid N$_2$ (77&thinsp;K)</td></tr><tr><td>Hg cuprate</td><td>135</td><td>highest at ambient pressure</td></tr></table><p><b>History.</b></p><ul><li>1911: discovery (Onnes). </li><li>1933: Meissner–Ochsenfeld effect. </li><li>1935: the London equations. </li><li>1950: Ginzburg–Landau theory. </li><li>1957: Abrikosov's type II theory, and BCS. </li><li>1959: Gor'kov shows GL follows from BCS. </li><li>1986: the cuprates (Bednorz and Müller). </li></ul>",
"secs": [
"sec:zerores"
],
"secn": [
"12.1"
],
"figs": [
"fig:rhoT"
]
},
{
"id": "12.2",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:meissner\">§12.2</a> The Meissner effect",
"k": "D",
"s": true,
"q": "<p>Show with Faraday's law that zero resistance does not explain the Meissner effect. What do you conclude about the superconducting state?</p>",
"a": "<p><b>The experiment.</b> Put a sample in a field above $\\Tc$: the field passes through it. Cool it below $\\Tc$ with the field still on. The field is <em>expelled</em>, so $\\vB=0$ inside (<a class=\"xr\" href=\"#b/fig:meissner\">Fig.&nbsp;12.2</a>). A magnetometer just outside sees the field lines pushed out exactly at $\\Tc$. A superconductor is a <b>perfect diamagnet</b>.</p><p><b>(1) A hypothetical perfect conductor.</b> Take a material with $\\rho=0$ and nothing else special. Inside, $\\vE=\\rho\\vj=0$. Faraday's law, applied to any loop inside the material, then gives </p><div class=\"dm\">$$ \\oint\\vE\\cdot\\dd\\mathbf l=-\\frac{\\dd}{\\dd t}\\int\\vB\\cdot\\dd\\mathbf S=0. $$</div><p> The magnetic flux through any internal loop <em>cannot change</em>. Physically, any attempt to change the flux induces eddy currents that, with no resistance, flow forever and exactly oppose the change.</p><p><b>(2) Cooled in zero field, then field applied.</b> The perfect conductor keeps $\\vB=0$ inside, because the induced currents screen the field. A superconductor does the same, so this case cannot tell them apart.</p><p><b>(3) Cooled <em>in</em> a field.</b> The perfect conductor would keep the field it had: the flux is frozen in. The superconductor instead <em>expels</em> it.</p><p><b>(4) Conclusion.</b></p><ul><li>The final state of a perfect conductor depends on its <em>history</em>. The superconductor always ends up with $\\vB=0$ inside, whatever the history. </li><li>So the superconducting state is a genuine <b>thermodynamic equilibrium state</b>, fixed by $T$ and $B$ alone. </li><li>A superconductor is a perfect conductor <em>and</em> a perfect diamagnet. </li><li>The Meissner effect is the more fundamental of the two properties. </li></ul>",
"o": {
"intro": "<p><b>The experiment.</b> Put a sample in a field above $\\Tc$: the field passes through it. Cool it below $\\Tc$ with the field still on. The field is <em>expelled</em>, so $\\vB=0$ inside (<a class=\"xr\" href=\"#b/fig:meissner\">Fig.&nbsp;12.2</a>). A magnetometer just outside sees the field lines pushed out exactly at $\\Tc$. A superconductor is a <b>perfect diamagnet</b>.</p>",
"steps": [
"<p><b>A hypothetical perfect conductor.</b> Take a material with $\\rho=0$ and nothing else special. Inside, $\\vE=\\rho\\vj=0$. Faraday's law, applied to any loop inside the material, then gives </p><div class=\"dm\">$$ \\oint\\vE\\cdot\\dd\\mathbf l=-\\frac{\\dd}{\\dd t}\\int\\vB\\cdot\\dd\\mathbf S=0. $$</div><p> The magnetic flux through any internal loop <em>cannot change</em>. Physically, any attempt to change the flux induces eddy currents that, with no resistance, flow forever and exactly oppose the change.</p>",
"<p><b>Cooled in zero field, then field applied.</b> The perfect conductor keeps $\\vB=0$ inside, because the induced currents screen the field. A superconductor does the same, so this case cannot tell them apart.</p>",
"<p><b>Cooled <em>in</em> a field.</b> The perfect conductor would keep the field it had: the flux is frozen in. The superconductor instead <em>expels</em> it.</p>",
"<p><b>Conclusion.</b></p><ul><li>The final state of a perfect conductor depends on its <em>history</em>. The superconductor always ends up with $\\vB=0$ inside, whatever the history. </li><li>So the superconducting state is a genuine <b>thermodynamic equilibrium state</b>, fixed by $T$ and $B$ alone. </li><li>A superconductor is a perfect conductor <em>and</em> a perfect diamagnet. </li><li>The Meissner effect is the more fundamental of the two properties. </li></ul>"
]
},
"secs": [
"sec:meissner"
],
"secn": [
"12.2"
],
"figs": [
"fig:meissner"
]
},
{
"id": "12.3",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:critfields\">§12.3</a>–<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a> Critical fields and the gap",
"k": "S",
"s": true,
"q": "<p>Define the thermodynamic critical field from an energy balance, and describe type I and type II with typical critical fields.</p>",
"a": "<p><b>Energy balance.</b> Expelling a field costs energy: the field must be pushed out of the sample against the magnetic pressure $B^2/2\\mu_0$. The superconducting state survives only while this cost is smaller than the energy gained by becoming superconducting, the <em>condensation energy</em> $F_n-F_s$ per unit volume. The field at which they are equal is the thermodynamic critical field: </p><div class=\"dm\">$$ \\frac{B_c^2}{2\\mu_0}=F_n-F_s\\qquad(12.1). $$</div><p> It is largest at $T=0$ and vanishes at $\\Tc$. Empirically $B_c(T)\\approx B_c(0)[1-(T/\\Tc)^2]$.</p><p><b>Type I</b> (<a class=\"xr\" href=\"#b/fig:phasediagram\">Fig.&nbsp;12.3</a>, left).</p><ul><li>Below $B_c(T)$ the field is completely expelled; above it the material is normal. </li><li>The critical fields are small: $B_c(0)\\approx0.01$&thinsp;T for Al and 0.08&thinsp;T for Pb. </li><li>Pure elemental metals are mostly type I. </li></ul><p><b>Type II</b> (right). There are two critical fields.</p><ul><li>Below $B_{c1}$ the field is completely expelled. </li><li>Between $B_{c1}$ and $B_{c2}$ the field partly penetrates as thin tubes of flux (vortices), while the rest stays superconducting and $\\rho=0$: the <b>mixed</b> or <b>Shubnikov</b> state. </li><li>Above $B_{c2}$ the material is normal. </li><li>$B_{c2}$ can be very large: about 15&thinsp;T for NbTi and 30&thinsp;T for Nb$_3$Sn. </li><li>Alloys, compounds and cuprates are type II. </li></ul>",
"secs": [
"sec:critfields",
"sec:scgap"
],
"secn": [
"12.3",
"12.4"
],
"figs": [
"fig:phasediagram",
"fig:gap"
]
},
{
"id": "12.4",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:critfields\">§12.3</a>–<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a> Critical fields and the gap",
"k": "S",
"s": true,
"q": "<p>Give the two pieces of evidence for the energy gap, its size and its temperature dependence.</p>",
"a": "<p><b>(1) Specific heat</b> (<a class=\"xr\" href=\"#b/fig:gap\">Fig.&nbsp;12.4</a>, left). In the normal state $C=\\gamma T+AT^3$. In the superconducting state the electronic part changes completely:</p><ul><li>at $\\Tc$ it <em>jumps</em> up; </li><li>below $\\Tc$ it decreases <em>exponentially</em>, $C_{\\mathrm{el}}\\propto\\ee^{-\\Delta/\\kB T}$. </li></ul><p>An exponential law means a finite energy $\\Delta$ is needed to excite the electrons: there is a <b>gap</b> in the excitation spectrum. It is the same exponential freezing as for an oscillator with $\\hbar\\omega\\gg\\kB T$ (<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a>).</p><p><b>(2) Absorption of radiation</b> (centre). Microwave or far-infrared photons with $\\hbar\\omega$ below a threshold are not absorbed; above it absorption starts. The threshold is $2\\Delta$, because absorbing a photon breaks a Cooper pair and creates <em>two</em> excitations.</p><p><b>Size</b> (meV):</p><ul><li>$2\\Delta\\approx3$&thinsp;meV for Nb, 2.7&thinsp;meV for Pb, 0.34&thinsp;meV for Al. </li><li>BCS predicts $2\\Delta(0)\\approx3.5\\,\\kB\\Tc$, in good agreement. For Nb, $3.5\\kB\\cdot9.3$&thinsp;K $\\approx2.8$&thinsp;meV against the measured 3&thinsp;meV. </li></ul><p><b>Temperature dependence</b> (right). The gap is largest at $T=0$ and decreases continuously to zero at $\\Tc$. It behaves like the order parameter of a second-order transition.</p>",
"secs": [
"sec:critfields",
"sec:scgap"
],
"secn": [
"12.3",
"12.4"
],
"figs": [
"fig:gap",
"fig:phasediagram"
]
},
{
"id": "12.5",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:critfields\">§12.3</a>–<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a> Critical fields and the gap",
"k": "C",
"s": false,
"q": "<p>Why must magnets be made of type II superconductors? Give the applications with numbers.</p>",
"a": "<p><b>Why type II.</b> A superconducting coil carries large currents with no dissipation, and once charged the current circulates persistently. But the field it makes must stay below the critical field. Type I fields are far too small, at most $\\sim0.1$&thinsp;T. Type II materials stay superconducting up to $B_{c2}$, tens of tesla.</p><p><b>Materials.</b> NbTi ($\\Tc\\approx10$&thinsp;K, up to about 9&thinsp;T in practice) and Nb$_3$Sn ($\\Tc\\approx18$&thinsp;K, above 10&thinsp;T). Copper magnets at such fields would melt.</p><p><b>Applications.</b></p><ul><li><b>MRI.</b> The nuclear Zeeman splitting of protons; radio waves at the splitting frequency are absorbed depending on the local environment (NMR, Bloch and Purcell 1946). Hospital scanners use 1.5–3&thinsp;T superconducting magnets. </li><li><b>LHC.</b> About 1200 NbTi dipoles at 8.3&thinsp;T, cooled to 1.9&thinsp;K. The High-Luminosity upgrade introduces Nb$_3$Sn magnets. </li><li><b>Power lines.</b> Superconducting cables exist, but cooling them over hundreds of km is impractical. Cuprates in liquid nitrogen are being tested for short urban links. </li></ul>",
"secs": [
"sec:critfields",
"sec:scgap"
],
"secn": [
"12.3",
"12.4"
],
"figs": []
},
{"id":"12.5b","t":"sc","ch":"12","chap":"Superconductivity","sec":"<a class=\"xr\" href=\"#b/sec:critfields\">§12.3</a>–<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a> Critical current and SQUID [Q52]","k":"C","s":false,"q":"<p>What is the critical current of a superconducting wire? What is a SQUID?</p>","a":"<p><b>Critical current, type I.</b> A current makes its own magnetic field. At the surface of a wire of radius $R$ it is $B=\\mu_0I/2\\pi R$. When this reaches $B_c$, superconductivity is destroyed:</p><div class=\"dm\">$$ I_c=\\frac{2\\pi R\\,B_c}{\\mu_0}. $$</div><p>For lead ($B_c\\approx0.08$&thinsp;T) and $R=0.5$&thinsp;mm, $I_c\\approx200$&thinsp;A at low $T$. So $T$, $B$ and $I$ all have a critical value.</p><p><b>Critical current, type II.</b> The current pushes the vortices sideways. If they move, energy is dissipated and $\\rho\\neq0$. Defects in the material hold them in place (<em>pinning</em>), and $I_c$ is the current that tears them loose. This is why a good magnet wire is full of defects on purpose.</p><p><b>SQUID.</b> A superconducting ring interrupted by two very thin barriers that pairs can tunnel through. The phases of the two paths interfere, as in the double slit, and the difference depends on the flux through the ring (<a class=\"xr\" href=\"#b/sec:ab\">§12.12</a>, <a class=\"xr\" href=\"#b/sec:fluxquant\">§12.13</a>). So the largest current the ring carries without a voltage oscillates with the flux, with period $\\Phi_0=h/2e$. Measuring a small fraction of one oscillation makes it the most sensitive common magnetometer, able to detect the magnetic field of the brain.</p>","secs":["sec:critfields","sec:scgap"],"secn":["12.3","12.4"],"figs":[]},
{
"id": "12.6",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:scapplications\">§12.5</a> Applications",
"k": "S",
"s": false,
"q": "<p>Describe the main applications of superconductivity: magnets, MRI, particle accelerators, power lines. Which materials are used, and why are they all type II?</p>",
"a": "<p><b>Superconducting magnets.</b> A coil of superconducting wire carries a large current with no dissipation. Once it is charged, the current keeps circulating by itself (a persistent current). Fields of several tesla are possible; a copper coil would melt. The materials are type II alloys:</p><ul><li>NbTi: $\\Tc\\approx10$&thinsp;K, up to about 9&thinsp;T in practice; </li><li>Nb$_3$Sn: $\\Tc\\approx18$&thinsp;K, above 10&thinsp;T. </li></ul><p><b>MRI.</b> In a magnetic field the energy levels of the protons (hydrogen nuclei) split according to the orientation of their spin: the nuclear Zeeman effect. Radio waves at the frequency of the splitting are absorbed or not, depending on the local field and environment. This is nuclear magnetic resonance (NMR, Bloch and Purcell, 1946), the principle of MRI. Hospital scanners use superconducting magnets of 1.5–3&thinsp;T.</p><p><b>Particle accelerators.</b> The LHC at CERN bends its proton beams with about 1200 NbTi dipole magnets at 8.3&thinsp;T, cooled to 1.9&thinsp;K. The High-Luminosity upgrade adds Nb$_3$Sn magnets, which reach higher fields.</p><p><b>Power lines.</b> Copper cables lose a lot of energy as heat. Superconducting cables exist, but cooling them along hundreds of kilometres is still impractical. The cuprates, which work in liquid nitrogen (77&thinsp;K), are tested for short urban links.</p><p><b>Why type II.</b> Two reasons, both from this chapter.</p><ol><li><em>Critical field.</em> In a type I superconductor the field $B_c$ that destroys superconductivity is tiny: $B_c(0)\\approx0.01$&thinsp;T for Al, 0.08&thinsp;T for Pb (<a class=\"xr\" href=\"#b/sec:critfields\">§12.3</a>). A type II material stays superconducting up to $B_{c2}$, tens of tesla when $\\xi$ is short (<a class=\"xr\" href=\"#b/eq:Bc2\">(12.18)</a>). </li><li><em>Current.</em> In a type I material the current can flow only within $\\lambda_L$ of the surface (<a class=\"xr\" href=\"#b/sec:london\">§12.6</a>), so a wire carries little current. In type II the field enters as vortices and much larger currents are possible. </li></ol>",
"secs": [
"sec:scapplications"
],
"secn": [
"12.5"
],
"figs": []
},
{
"id": "12.7",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:scapplications\">§12.5</a> Applications",
"k": "C",
"s": false,
"q": "<p>Why can't the coil of a 3&thinsp;T MRI magnet be made of lead, even though lead superconducts at 7.2&thinsp;K?</p>",
"a": "<p>Lead is type I, with $B_c(0)\\approx0.08$&thinsp;T. Its own field of 3&thinsp;T, almost 40 times larger, would destroy superconductivity, and the coil would become normal and dissipate. A type II alloy like NbTi stays superconducting up to $B_{c2}\\approx15$&thinsp;T (magnets use it up to about 9&thinsp;T), so it can carry the current that makes 3&thinsp;T.</p>",
"secs": [
"sec:scapplications"
],
"secn": [
"12.5"
],
"figs": []
},
{
"id": "12.8",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:london\">§12.6</a> The London equations",
"k": "D",
"s": true,
"q": "<p>Derive the first London equation, then show what taking its curl gives, and what the Londons postulated.</p>",
"a": "<p><b>Model</b> (F. and H. London, 1935). It does not explain <em>why</em> superconductivity happens; it describes how fields behave inside. Assume a density $n_s$ of “superconducting electrons”, with charge $-e$ and mass $m$, moving without any friction.</p><p><b>(1) First London equation: free acceleration.</b> With no collisions, $m\\dot\\vv_s=-e\\vE$. With $\\vj_s=-en_s\\vv_s$: </p><div class=\"dm\">$$ \\frac{\\partial\\vj_s}{\\partial t}=-en_s\\dot\\vv_s=\\frac{n_se^2}{m}\\vE\\qquad(12.2). $$</div><p> This alone describes a perfect conductor: in a steady state ($\\partial_t\\vj_s=0$) there is no field, even with a current.</p><p><b>(2) Take the curl</b> and use Faraday, $\\nabla\\times\\vE=-\\partial_t\\vB$: </p><div class=\"dm\">$$ \\frac{\\partial}{\\partial t}\\Bigl(\\nabla\\times\\vj_s+\\frac{n_se^2}{m}\\vB\\Bigr)=0. $$</div><p> This says only that the bracket is <em>constant</em> in time. That is the perfect-conductor result: whatever field was there remains frozen.</p><p><b>(3) The Londons' postulate.</b> The bracket is not just constant but <em>zero</em>: </p><div class=\"dm\">$$ \\nabla\\times\\vj_s=-\\frac{n_se^2}{m}\\vB\\qquad\\Bigl(\\text{equivalently }\\vj_s=-\\frac{n_se^2}{m}\\vA\\Bigr)\\qquad(12.3). $$</div><p><b>(4) Status.</b> It is not derived from classical physics; it is justified a posteriori by its result, the Meissner effect. It resembles Amp\\`ere's law $\\nabla\\times\\vB=\\mu_0\\vj$ with the roles reversed: wherever there is a field inside, currents circulate around the field lines. Ginzburg–Landau will later <em>derive</em> it.</p>",
"o": {
"intro": "<p><b>Model</b> (F. and H. London, 1935). It does not explain <em>why</em> superconductivity happens; it describes how fields behave inside. Assume a density $n_s$ of “superconducting electrons”, with charge $-e$ and mass $m$, moving without any friction.</p>",
"steps": [
"<p><b>First London equation: free acceleration.</b> With no collisions, $m\\dot\\vv_s=-e\\vE$. With $\\vj_s=-en_s\\vv_s$: </p><div class=\"dm\">$$ \\frac{\\partial\\vj_s}{\\partial t}=-en_s\\dot\\vv_s=\\frac{n_se^2}{m}\\vE\\qquad(12.2). $$</div><p> This alone describes a perfect conductor: in a steady state ($\\partial_t\\vj_s=0$) there is no field, even with a current.</p>",
"<p><b>Take the curl</b> and use Faraday, $\\nabla\\times\\vE=-\\partial_t\\vB$: </p><div class=\"dm\">$$ \\frac{\\partial}{\\partial t}\\Bigl(\\nabla\\times\\vj_s+\\frac{n_se^2}{m}\\vB\\Bigr)=0. $$</div><p> This says only that the bracket is <em>constant</em> in time. That is the perfect-conductor result: whatever field was there remains frozen.</p>",
"<p><b>The Londons' postulate.</b> The bracket is not just constant but <em>zero</em>: </p><div class=\"dm\">$$ \\nabla\\times\\vj_s=-\\frac{n_se^2}{m}\\vB\\qquad\\Bigl(\\text{equivalently }\\vj_s=-\\frac{n_se^2}{m}\\vA\\Bigr)\\qquad(12.3). $$</div>",
"<p><b>Status.</b> It is not derived from classical physics; it is justified a posteriori by its result, the Meissner effect. It resembles Amp\\`ere's law $\\nabla\\times\\vB=\\mu_0\\vj$ with the roles reversed: wherever there is a field inside, currents circulate around the field lines. Ginzburg–Landau will later <em>derive</em> it.</p>"
]
},
"secs": [
"sec:london"
],
"secn": [
"12.6"
],
"figs": [
"fig:london"
]
},
{
"id": "12.9",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:london\">§12.6</a> The London equations",
"k": "D",
"s": true,
"q": "<p>From the second London equation and Amp\\`ere, derive the penetration depth and the field profile.</p>",
"a": "<p><b>(1) Combine with Amp\\`ere</b> for static fields, $\\nabla\\times\\vB=\\mu_0\\vj_s$: </p><div class=\"dm\">$$ \\nabla\\times(\\nabla\\times\\vB)=\\mu_0\\nabla\\times\\vj_s=-\\frac{\\mu_0n_se^2}{m}\\vB. $$</div><p><b>(2) Vector identity.</b> $\\nabla\\times(\\nabla\\times\\vB)=\\nabla(\\nabla\\cdot\\vB)-\\nabla^2\\vB=-\\nabla^2\\vB$, because $\\nabla\\cdot\\vB=0$. So </p><div class=\"dm\">$$ \\nabla^2\\vB=\\frac{\\vB}{\\lambda_L^2},\\qquad\\lambda_L=\\sqrt{\\frac{m}{\\mu_0n_se^2}}\\qquad(12.4). $$</div><p><b>(3) Half-space.</b> Take a superconductor filling $x&gt;0$, with a field $B_0$ parallel to the surface. In 1D, $B''=B/\\lambda_L^2$, whose solutions are $\\ee^{\\pm x/\\lambda_L}$. Keep the one that does not grow inside: </p><div class=\"dm\">$$ B(x)=B_0\\ee^{-x/\\lambda_L}\\qquad(12.5). $$</div><p><b>(4) Meaning.</b></p><ul><li>The field penetrates only a layer of thickness $\\lambda_L$, the <b>London penetration depth</b>. Deeper inside $\\vB=0$ (<a class=\"xr\" href=\"#b/fig:london\">Fig.&nbsp;12.5</a>). </li><li>A <em>uniform</em> non-zero $\\vB$ is not a solution, since $\\nabla^2\\vB=0\\ne\\vB/\\lambda_L^2$. That is the Meissner effect. </li><li>The screening currents flow in the same layer. </li></ul><p><b>(5) Values.</b> 10–100&thinsp;nm: Al 16&thinsp;nm, Pb 37&thinsp;nm, Nb 39&thinsp;nm. $\\lambda_L$ grows with $T$ and diverges at $\\Tc$, where $n_s\\to0$, so above $\\Tc$ the field penetrates freely.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Combine with Amp\\`ere</b> for static fields, $\\nabla\\times\\vB=\\mu_0\\vj_s$: </p><div class=\"dm\">$$ \\nabla\\times(\\nabla\\times\\vB)=\\mu_0\\nabla\\times\\vj_s=-\\frac{\\mu_0n_se^2}{m}\\vB. $$</div>",
"<p><b>Vector identity.</b> $\\nabla\\times(\\nabla\\times\\vB)=\\nabla(\\nabla\\cdot\\vB)-\\nabla^2\\vB=-\\nabla^2\\vB$, because $\\nabla\\cdot\\vB=0$. So </p><div class=\"dm\">$$ \\nabla^2\\vB=\\frac{\\vB}{\\lambda_L^2},\\qquad\\lambda_L=\\sqrt{\\frac{m}{\\mu_0n_se^2}}\\qquad(12.4). $$</div>",
"<p><b>Half-space.</b> Take a superconductor filling $x&gt;0$, with a field $B_0$ parallel to the surface. In 1D, $B''=B/\\lambda_L^2$, whose solutions are $\\ee^{\\pm x/\\lambda_L}$. Keep the one that does not grow inside: </p><div class=\"dm\">$$ B(x)=B_0\\ee^{-x/\\lambda_L}\\qquad(12.5). $$</div>",
"<p><b>Meaning.</b></p><ul><li>The field penetrates only a layer of thickness $\\lambda_L$, the <b>London penetration depth</b>. Deeper inside $\\vB=0$ (<a class=\"xr\" href=\"#b/fig:london\">Fig.&nbsp;12.5</a>). </li><li>A <em>uniform</em> non-zero $\\vB$ is not a solution, since $\\nabla^2\\vB=0\\ne\\vB/\\lambda_L^2$. That is the Meissner effect. </li><li>The screening currents flow in the same layer. </li></ul>",
"<p><b>Values.</b> 10–100&thinsp;nm: Al 16&thinsp;nm, Pb 37&thinsp;nm, Nb 39&thinsp;nm. $\\lambda_L$ grows with $T$ and diverges at $\\Tc$, where $n_s\\to0$, so above $\\Tc$ the field penetrates freely.</p>"
]
},
"secs": [
"sec:london"
],
"secn": [
"12.6"
],
"figs": [
"fig:london"
]
},
{
"id": "12.10",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:london\">§12.6</a> The London equations",
"k": "C",
"s": false,
"q": "<p>Why can current flow only near the surface, and what does it imply for wires?</p>",
"a": "<p><b>Why.</b> A current in the interior would create a magnetic field there, by Amp\\`ere. But fields must decay within $\\lambda_L$ of the surface. So $\\vj_s$, which by London is tied to $\\vB$, can flow only within $\\lambda_L$ of the surface.</p><p><b>Wires.</b></p><ul><li>In a <b>type I</b> wire, only a thin skin carries current, so the total current is severely limited. Also, the field it creates must stay below the small $B_c$. </li><li>In a <b>type II</b> superconductor, flux penetrates as vortices, so current and field can exist throughout the bulk, and much larger currents are possible. </li></ul>",
"secs": [
"sec:london"
],
"secn": [
"12.6"
],
"figs": []
},
{
"id": "12.11",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:transitions\">§12.7</a> Phase transitions",
"k": "S",
"s": true,
"q": "<p>Define order parameter and the Ehrenfest classification. Why is the superconducting transition second order (in zero field)?</p>",
"a": "<p><b>Order parameter.</b> A quantity that is zero in the disordered (high-$T$) phase and non-zero in the ordered phase. For a ferromagnet it is the magnetisation $M$: above the Curie temperature the spins point randomly and $M=0$; below they align and $M\\ne0$.</p><p><b>Thermodynamics.</b> From $F=E-TS$, $\\dd F=-S\\dd T-P\\dd V$: </p><div class=\"dm\">$$ S=-\\Bigl(\\frac{\\partial F}{\\partial T}\\Bigr)_V,\\qquad C_V=T\\Bigl(\\frac{\\partial S}{\\partial T}\\Bigr)_V=-T\\Bigl(\\frac{\\partial^2F}{\\partial T^2}\\Bigr)_V. $$</div><p> At a transition $F$ itself is continuous, since both phases have the same $F$ at $\\Tc$, but its derivatives need not be.</p><p><b>Ehrenfest classification</b> (<a class=\"xr\" href=\"#b/fig:transitions\">Fig.&nbsp;12.6</a>).</p><ul><li><b>First order:</b> the <em>first</em> derivative $S$ jumps. Example: melting ice. Heat (latent heat $\\Lambda$) is absorbed at constant $T$, the entropy jumps by $\\Delta S=\\Lambda/T_m$, and the order parameter (the fraction of ice) jumps from 1 to 0. </li><li><b>Second order:</b> $S$ is continuous but has a kink, so the <em>second</em> derivative, $C$, jumps. Example: the ferromagnet–paramagnet transition. There is no latent heat, and the order parameter goes continuously to zero at $\\Tc$. </li></ul><p><b>Superconductor, zero field.</b></p><ul><li>No latent heat. </li><li>$n_s$ and $\\Delta$ go continuously to zero at $\\Tc$. </li><li>The specific heat jumps (<a class=\"xr\" href=\"#b/fig:gap\">Fig.&nbsp;12.4</a>). </li></ul><p>So it is second order, and we need a theory of second-order transitions: Landau.</p>",
"secs": [
"sec:transitions"
],
"secn": [
"12.7"
],
"figs": [
"fig:transitions",
"fig:gap"
]
},
{
"id": "12.12",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:landau\">§12.8</a> Landau theory",
"k": "S",
"s": true,
"q": "<p>What is spontaneous symmetry breaking? Expand $F(\\eta)$, use symmetry, and discuss the signs of the coefficients.</p>",
"a": "<p><b>Landau's idea (1937).</b> A second-order transition is a change of <em>symmetry</em>. Above the Curie temperature the spins point in all directions, so the state has full rotational symmetry. Below, they all point one way: the state is less symmetric, although the Hamiltonian is still perfectly symmetric. When the state has less symmetry than the Hamiltonian, the symmetry is <b>spontaneously broken</b>. The order parameter $\\eta$ measures how much.</p><p><b>Expansion.</b> Near $\\Tc$, $\\eta$ is small, so expand the free-energy density: </p><div class=\"dm\">$$ F(\\eta)=F_0+F_1\\eta+F_2\\eta^2+F_3\\eta^3+F_4\\eta^4+\\dots\\qquad(12.6). $$</div><p><b>Symmetry.</b> For a magnet the states $+\\eta$ and $-\\eta$ (all spins up or all down) have the same energy, $F(\\eta)=F(-\\eta)$. So all odd terms vanish: </p><div class=\"dm\">$$ F(\\eta)=F_0+F_2(T)\\eta^2+F_4(T)\\eta^4+\\dots $$</div><p><b>Signs</b> (equilibrium is the minimum of $F$; <a class=\"xr\" href=\"#b/fig:landau\">Fig.&nbsp;12.7</a>).</p><ul><li>$F_2&gt;0$, $F_4&gt;0$: one minimum at $\\eta=0$. The disordered phase, $T&gt;\\Tc$. </li><li>$F_2&lt;0$, $F_4&gt;0$: $\\eta=0$ is a maximum (unstable), and there are two symmetric minima at $\\pm\\eta_{\\mathrm{eq}}$. The ordered phase, $T&lt;\\Tc$. </li><li>$F_4&lt;0$: $F\\to-\\infty$ for large $\\eta$, so there is no stable state. Unphysical, so $F_4&gt;0$. </li></ul><p><b>Transition.</b> It happens where $F_2$ changes sign. Below $\\Tc$ the system must <em>choose</em> one minimum, spins up or spins down. The free energy is symmetric; the equilibrium state is not.</p>",
"secs": [
"sec:landau"
],
"secn": [
"12.8"
],
"figs": [
"fig:landau"
]
},
{
"id": "12.13",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:landau\">§12.8</a> Landau theory",
"k": "D",
"s": true,
"q": "<p>With $F-F_0=\\frac{a\\tau}2\\eta^2+\\frac b4\\eta^4$, derive $\\eta_{\\mathrm{eq}}$, $F_{\\mathrm{eq}}$, the entropy and the specific heat jump.</p>",
"a": "<p><b>Model.</b> Near $\\Tc$, write $F_2=\\frac a2\\tau$ with $\\tau=(T-\\Tc)/\\Tc$, and $F_4=\\frac b4$, with $a,b&gt;0$: </p><div class=\"dm\">$$ F(\\eta)-F_0=\\frac{a\\tau}{2}\\eta^2+\\frac b4\\eta^4\\qquad(12.7). $$</div><p><b>(1) Equilibrium.</b> $\\partial F/\\partial\\eta=a\\tau\\eta+b\\eta^3=\\eta(a\\tau+b\\eta^2)=0$.</p><ul><li>$T&gt;\\Tc$ ($\\tau&gt;0$): only $\\eta=0$. </li><li>$T&lt;\\Tc$ ($\\tau&lt;0$): </p><div class=\"dm\">$$ \\eta_{\\mathrm{eq}}=\\pm\\sqrt{-\\frac{a\\tau}{b}}\\propto\\sqrt{\\Tc-T}\\qquad(12.8). $$</div><p> </li></ul><p>The order parameter rises from zero as the square root of $\\Tc-T$.</p><p><b>(2) Free energy at equilibrium.</b> Substitute $\\eta^2=-a\\tau/b$: </p><div class=\"dm\">$$ F_{\\mathrm{eq}}-F_0=\\frac{a\\tau}{2}\\Bigl(-\\frac{a\\tau}{b}\\Bigr)+\\frac b4\\frac{a^2\\tau^2}{b^2}=-\\frac{a^2\\tau^2}{2b}+\\frac{a^2\\tau^2}{4b}=-\\frac{a^2\\tau^2}{4b}\\propto-(T-\\Tc)^2. $$</div><p><b>(3) Entropy.</b> Use $\\partial\\tau/\\partial T=1/\\Tc$: </p><div class=\"dm\">$$ S-S_0=-\\frac{\\partial F}{\\partial T}=\\frac{a^2\\tau}{2b\\Tc}\\quad(T&lt;\\Tc),\\qquad0\\quad(T&gt;\\Tc). $$</div><p> It is negative below $\\Tc$ (the ordered phase has lower entropy) and zero at $\\Tc$. So $S$ is continuous with a <em>kink</em>: no latent heat.</p><p><b>(4) Specific heat.</b> $C=T\\partial S/\\partial T$. Below $\\Tc$ the ordered phase adds $T\\frac{a^2}{2b\\Tc^2}$; above, nothing. At $T=\\Tc$: </p><div class=\"dm\">$$ \\Delta C=\\frac{a^2}{2b\\Tc}\\qquad(12.9). $$</div><p><b>Conclusion.</b> This is the signature of a second-order transition, and it is general for free energies of this form.</p>",
"o": {
"intro": "<p><b>Model.</b> Near $\\Tc$, write $F_2=\\frac a2\\tau$ with $\\tau=(T-\\Tc)/\\Tc$, and $F_4=\\frac b4$, with $a,b&gt;0$: </p><div class=\"dm\">$$ F(\\eta)-F_0=\\frac{a\\tau}{2}\\eta^2+\\frac b4\\eta^4\\qquad(12.7). $$</div>",
"steps": [
"<p><b>Equilibrium.</b> $\\partial F/\\partial\\eta=a\\tau\\eta+b\\eta^3=\\eta(a\\tau+b\\eta^2)=0$.</p><ul><li>$T&gt;\\Tc$ ($\\tau&gt;0$): only $\\eta=0$. </li><li>$T&lt;\\Tc$ ($\\tau&lt;0$): </p><div class=\"dm\">$$ \\eta_{\\mathrm{eq}}=\\pm\\sqrt{-\\frac{a\\tau}{b}}\\propto\\sqrt{\\Tc-T}\\qquad(12.8). $$</div><p> </li></ul><p>The order parameter rises from zero as the square root of $\\Tc-T$.</p>",
"<p><b>Free energy at equilibrium.</b> Substitute $\\eta^2=-a\\tau/b$: </p><div class=\"dm\">$$ F_{\\mathrm{eq}}-F_0=\\frac{a\\tau}{2}\\Bigl(-\\frac{a\\tau}{b}\\Bigr)+\\frac b4\\frac{a^2\\tau^2}{b^2}=-\\frac{a^2\\tau^2}{2b}+\\frac{a^2\\tau^2}{4b}=-\\frac{a^2\\tau^2}{4b}\\propto-(T-\\Tc)^2. $$</div>",
"<p><b>Entropy.</b> Use $\\partial\\tau/\\partial T=1/\\Tc$: </p><div class=\"dm\">$$ S-S_0=-\\frac{\\partial F}{\\partial T}=\\frac{a^2\\tau}{2b\\Tc}\\quad(T&lt;\\Tc),\\qquad0\\quad(T&gt;\\Tc). $$</div><p> It is negative below $\\Tc$ (the ordered phase has lower entropy) and zero at $\\Tc$. So $S$ is continuous with a <em>kink</em>: no latent heat.</p>",
"<p><b>Specific heat.</b> $C=T\\partial S/\\partial T$. Below $\\Tc$ the ordered phase adds $T\\frac{a^2}{2b\\Tc^2}$; above, nothing. At $T=\\Tc$: </p><div class=\"dm\">$$ \\Delta C=\\frac{a^2}{2b\\Tc}\\qquad(12.9). $$</div>"
]
},
"secs": [
"sec:landau"
],
"secn": [
"12.8"
],
"figs": [
"fig:landau"
]
},
{
"id": "12.13b",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:landau\">§12.8</a>, <a class=\"xr\" href=\"#b/sec:fluctuations\">§5.2</a> Fluctuations near the critical point",
"k": "D",
"s": false,
"q": "<p>Fluctuations near the critical point: use Landau's free energy to find $\\langle\\eta^2\\rangle$ just above $\\Tc$. Why does the $1/\\sqrt N$ rule fail, and what does a power law mean at $\\Tc$?</p>",
"a": "<p><b>(1) Why $1/\\sqrt N$ fails.</b> That rule needs $N$ <em>independent</em> parts. Near $\\Tc$ neighbouring regions fluctuate together, so the parts are no longer independent.</p><p><b>(2) Probability of a fluctuation.</b> For a region of volume $V$ just above $\\Tc$, where $\\eta_{\\mathrm{eq}}=0$: </p><div class=\"dm\">$$ w(\\eta)\\propto e^{-V(F-F_0)/\\kB T},\\qquad F-F_0\\approx\\frac{a\\tau}{2}\\eta^2,\\quad\\tau=\\frac{T-\\Tc}{\\Tc}. $$</div><p><b>(3) Its variance.</b> This is a Gaussian, so </p><div class=\"dm\">$$ \\langle\\eta^2\\rangle=\\frac{\\kB T}{V\\,a\\tau}\\propto\\frac1{T-\\Tc}. $$</div><p>As $T\\to\\Tc$ the minimum of $F$ becomes flat: large deviations cost almost no energy, and in this approximation the fluctuations grow without limit.</p><p><b>(4) Correlation length.</b> The size $\\xi$ of a correlated region also diverges, $\\xi\\propto|T-\\Tc|^{-1/2}$ in Landau theory. In 3D, above $\\Tc$: </p><div class=\"dm\">$$ \\langle\\eta(0)\\eta(r)\\rangle\\propto\\frac{e^{-r/\\xi}}{r}. $$</div><p><b>(5) At $\\Tc$: a power law.</b> With $\\xi\\to\\infty$ only $1/r$ is left. A power law has <em>no characteristic length</em>: there are fluctuations of all sizes. In a fluid they reach the wavelength of light and scatter it, and the fluid turns milky (<em>critical opalescence</em>).</p><p><b>Limits of Landau theory.</b> It ignores these fluctuations when it finds $\\eta_{\\mathrm{eq}}$, so very close to $\\Tc$ its exponents are not exact: $\\eta_{\\mathrm{eq}}\\propto(\\Tc-T)^\\beta$ with $\\beta=\\frac12$ in Landau theory, but $\\beta\\approx0.38$ in nickel. In conventional superconductors fluctuations matter only extremely close to $\\Tc$, so Landau theory works very well.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Why $1/\\sqrt N$ fails.</b> That rule needs $N$ <em>independent</em> parts. Near $\\Tc$ neighbouring regions fluctuate together, so the parts are no longer independent.</p>",
"<p><b>Probability of a fluctuation.</b> For a region of volume $V$ just above $\\Tc$, where $\\eta_{\\mathrm{eq}}=0$: </p><div class=\"dm\">$$ w(\\eta)\\propto e^{-V(F-F_0)/\\kB T},\\qquad F-F_0\\approx\\frac{a\\tau}{2}\\eta^2,\\quad\\tau=\\frac{T-\\Tc}{\\Tc}. $$</div><p></p>",
"<p><b>Its variance.</b> This is a Gaussian, so </p><div class=\"dm\">$$ \\langle\\eta^2\\rangle=\\frac{\\kB T}{V\\,a\\tau}\\propto\\frac1{T-\\Tc}. $$</div><p>As $T\\to\\Tc$ the minimum of $F$ becomes flat: large deviations cost almost no energy, and in this approximation the fluctuations grow without limit.</p>",
"<p><b>Correlation length.</b> The size $\\xi$ of a correlated region also diverges, $\\xi\\propto|T-\\Tc|^{-1/2}$ in Landau theory. In 3D, above $\\Tc$: </p><div class=\"dm\">$$ \\langle\\eta(0)\\eta(r)\\rangle\\propto\\frac{e^{-r/\\xi}}{r}. $$</div><p></p>",
"<p><b>At $\\Tc$: a power law.</b> With $\\xi\\to\\infty$ only $1/r$ is left. A power law has <em>no characteristic length</em>: there are fluctuations of all sizes. In a fluid they reach the wavelength of light and scatter it, and the fluid turns milky (<em>critical opalescence</em>).</p>"
]
},
"secs": [
"sec:landau",
"sec:fluctuations"
],
"secn": [
"12.8",
"5.2"
],
"figs": [
"fig:landau"
]
},
{
"id": "12.14",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:gl\">§12.9</a> The Ginzburg–Landau theory",
"k": "S",
"s": true,
"q": "<p>What is the GL order parameter and where does the idea come from? What do we know today about $q_s$, $m_s$, $|\\psi|^2$?</p>",
"a": "<p><b>The problem.</b> In the 1930s one spoke of a density $n_s$ of “superconducting electrons”, but what were they? They cannot come from the Bloch theorem, which describes independent electrons.</p><p><b>The clue.</b> Superfluid helium flows with zero viscosity, a macroscopic quantum phenomenon described by a <em>complex</em> order parameter: a kind of wave function shared by all the atoms.</p><p><b>Ginzburg and Landau (1950)</b> made the same assumption for superconductors. The order parameter is a complex field </p><div class=\"dm\">$$ \\psi(\\vr)=|\\psi(\\vr)|\\ee^{\\ii\\varphi(\\vr)}\\qquad(12.10), $$</div><p> with an amplitude and a phase, depending on position. Its squared modulus is the density of superconducting carriers.</p><p><b>Today (BCS).</b></p><ul><li>The carriers are Cooper pairs, with charge $q_s=-2e$ and mass $m_s=2m$. </li><li>$|\\psi|^2$ is the density of pairs, $n_s/2$. </li><li>GL did not know this. The charge $2e$ was established experimentally in 1961 by flux quantisation. </li></ul>",
"secs": [
"sec:gl"
],
"secn": [
"12.9"
],
"figs": []
},
{
"id": "12.15",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:gl\">§12.9</a> The Ginzburg–Landau theory",
"k": "S",
"s": true,
"q": "<p>Write the GL free energy and explain each term.</p>",
"a": "<p><b>Free energy per unit volume.</b> </p><div class=\"dm\">$$ F_s=F_n+\\alpha|\\psi|^2+\\frac\\beta2|\\psi|^4+\\frac{1}{2m_s}\\bigl|(-\\ii\\hbar\\nabla-q_s\\vA)\\psi\\bigr|^2+\\frac{|\\nabla\\times\\vA|^2}{2\\mu_0}\\qquad(12.11). $$</div><p><b>Term by term.</b></p><ul><li>$F_n$: the normal-state free energy. Near $\\Tc$ it changes little and plays no role. </li><li>$\\alpha|\\psi|^2+\\frac\\beta2|\\psi|^4$: Landau's expansion, now in $|\\psi|^2$. The free energy cannot depend on the phase, because the phase of a wave function is arbitrary. $\\alpha\\propto(T-\\Tc)$ changes sign at $\\Tc$, and $\\beta&gt;0$. </li><li>$\\frac{1}{2m_s}|(-\\ii\\hbar\\nabla-q_s\\vA)\\psi|^2$: the kinetic energy of the supercurrent.<ul><li>It has the form $\\avg{p^2}/2m$ of quantum mechanics, with $|\\psi|^2$ as the density. </li><li>In a field the momentum of a charged particle becomes $\\vp-q\\vA$ (minimal coupling, <a class=\"xr\" href=\"#b/sec:ab\">§12.12</a>), so $-\\ii\\hbar\\nabla\\to-\\ii\\hbar\\nabla-q_s\\vA$. </li><li>It is minimum when $\\psi$ is uniform, so any spatial variation costs energy. </li><li>This lets the theory describe non-uniform situations (surfaces, interfaces, vortices), its great advantage over Landau's original theory. </li></ul></li><li>$|\\nabla\\times\\vA|^2/2\\mu_0=B^2/2\\mu_0$: the energy of the magnetic field. </li></ul>",
"secs": [
"sec:gl"
],
"secn": [
"12.9"
],
"figs": []
},
{
"id": "12.16",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:gl\">§12.9</a> The Ginzburg–Landau theory",
"k": "D",
"s": true,
"q": "<p>Write the two GL equations, say how they are obtained, and derive the current in terms of the phase.</p>",
"a": "<p><b>How.</b> The equilibrium state minimises the total free energy $\\int F_s\\dd^3r$ with respect to the two fields $\\psi(\\vr)$ and $\\vA(\\vr)$.</p><p><b>(1) Vary $\\psi^*$</b>, as for Hartree (<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a>), integrating the kinetic term by parts: </p><div class=\"dm\">$$ \\alpha\\psi+\\beta|\\psi|^2\\psi+\\frac{1}{2m_s}(-\\ii\\hbar\\nabla-q_s\\vA)^2\\psi=0\\qquad(12.12). $$</div><p> It looks like a Schrödinger equation for $\\psi$, with a non-linear term $\\beta|\\psi|^2\\psi$ and with $-\\alpha$ in the role of the energy.</p><p><b>(2) Vary $\\vA$.</b> </p><div class=\"dm\">$$ \\vj_s=\\frac{q_s}{m_s}\\mathrm{Re}\\bigl\\{\\psi^*(-\\ii\\hbar\\nabla-q_s\\vA)\\psi\\bigr\\}\\qquad(12.13). $$</div><p> This is the quantum-mechanical current of particles of charge $q_s$ and mass $m_s$ described by the wave function $\\psi$. The variation of the $B^2/2\\mu_0$ term gives $\\nabla\\times\\vB/\\mu_0$, so this equation is Amp\\`ere's law with $\\vj_s$ as the source.</p><p><b>(3) In terms of the phase.</b> Write $\\psi=|\\psi|\\ee^{\\ii\\varphi}$ with uniform $|\\psi|$. Then $-\\ii\\hbar\\nabla\\psi=\\hbar(\\nabla\\varphi)\\psi$, and $\\psi^*\\psi=|\\psi|^2$ is real: </p><div class=\"dm\">$$ \\vj_s=\\frac{q_s|\\psi|^2}{m_s}(\\hbar\\nabla\\varphi-q_s\\vA)\\qquad(12.14). $$</div><p><b>Meaning.</b> The supercurrent is driven by the <em>gradient of the phase</em>. This form will give both London (constant phase) and flux quantisation (single-valued phase).</p>",
"o": {
"intro": "<p><b>How.</b> The equilibrium state minimises the total free energy $\\int F_s\\dd^3r$ with respect to the two fields $\\psi(\\vr)$ and $\\vA(\\vr)$.</p>",
"steps": [
"<p><b>Vary $\\psi^*$</b>, as for Hartree (<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a>), integrating the kinetic term by parts: </p><div class=\"dm\">$$ \\alpha\\psi+\\beta|\\psi|^2\\psi+\\frac{1}{2m_s}(-\\ii\\hbar\\nabla-q_s\\vA)^2\\psi=0\\qquad(12.12). $$</div><p> It looks like a Schrödinger equation for $\\psi$, with a non-linear term $\\beta|\\psi|^2\\psi$ and with $-\\alpha$ in the role of the energy.</p>",
"<p><b>Vary $\\vA$.</b> </p><div class=\"dm\">$$ \\vj_s=\\frac{q_s}{m_s}\\mathrm{Re}\\bigl\\{\\psi^*(-\\ii\\hbar\\nabla-q_s\\vA)\\psi\\bigr\\}\\qquad(12.13). $$</div><p> This is the quantum-mechanical current of particles of charge $q_s$ and mass $m_s$ described by the wave function $\\psi$. The variation of the $B^2/2\\mu_0$ term gives $\\nabla\\times\\vB/\\mu_0$, so this equation is Amp\\`ere's law with $\\vj_s$ as the source.</p>",
"<p><b>In terms of the phase.</b> Write $\\psi=|\\psi|\\ee^{\\ii\\varphi}$ with uniform $|\\psi|$. Then $-\\ii\\hbar\\nabla\\psi=\\hbar(\\nabla\\varphi)\\psi$, and $\\psi^*\\psi=|\\psi|^2$ is real: </p><div class=\"dm\">$$ \\vj_s=\\frac{q_s|\\psi|^2}{m_s}(\\hbar\\nabla\\varphi-q_s\\vA)\\qquad(12.14). $$</div>"
]
},
"secs": [
"sec:gl"
],
"secn": [
"12.9"
],
"figs": []
},
{
"id": "12.17",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:lengths\">§12.10</a> The two lengths",
"k": "D",
"s": true,
"q": "<p>Uniform superconductor: find $|\\psi_0|^2$ and the condensation energy. Then derive the coherence length from the normal–superconducting interface.</p>",
"a": "<p><b>(1) Uniform, $\\vA=0$.</b> The kinetic term vanishes and <a class=\"xr\" href=\"#b/eq:gl1\">(12.12)</a> gives $\\alpha+\\beta|\\psi|^2=0$: </p><div class=\"dm\">$$ |\\psi_0|^2=-\\frac{\\alpha}{\\beta}. $$</div><p> It is non-zero only for $\\alpha&lt;0$, that is $T&lt;\\Tc$, as in Landau.</p><p><b>(2) Condensation energy.</b> Put it back in <a class=\"xr\" href=\"#b/eq:glF\">(12.11)</a>: </p><div class=\"dm\">$$ F_s-F_n=\\alpha\\Bigl(-\\frac\\alpha\\beta\\Bigr)+\\frac\\beta2\\frac{\\alpha^2}{\\beta^2}=-\\frac{\\alpha^2}{2\\beta}. $$</div><p> By <a class=\"xr\" href=\"#b/eq:Bc\">(12.1)</a> this equals $-B_c^2/2\\mu_0$, which links the GL parameters to the measured critical field.</p><p><b>(3) Interface.</b> A normal region ($x&lt;0$, $\\psi=0$) meets a superconducting one ($x&gt;0$), with $\\vA=0$. Take $\\psi$ real. In 1D, <a class=\"xr\" href=\"#b/eq:gl1\">(12.12)</a> becomes </p><div class=\"dm\">$$ -\\frac{\\hbar^2}{2m_s}\\frac{\\dd^2\\psi}{\\dd x^2}+\\alpha\\psi+\\beta\\psi^3=0. $$</div><p><b>(4) Solution.</b> With $\\psi(0)=0$ and $\\psi\\to\\psi_0$ deep inside, </p><div class=\"dm\">$$ \\psi(x)=\\psi_0\\tanh\\frac{x}{\\sqrt2\\,\\xi}, $$</div><p> which you can check by substitution, with </p><div class=\"dm\">$$ \\xi=\\sqrt{\\frac{\\hbar^2}{2m_s|\\alpha|}}=\\sqrt{\\frac{\\hbar^2}{4m|\\alpha|}}\\qquad(12.15). $$</div><p><b>(5) Meaning.</b> The order parameter recovers its bulk value over a distance $\\xi$, the <b>coherence length</b>: the shortest distance over which the superconducting state can vary. It comes from the balance between the kinetic term, which penalises variations ($\\hbar^2/2m_s\\xi^2$), and the condensation energy ($|\\alpha|$).</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Uniform, $\\vA=0$.</b> The kinetic term vanishes and <a class=\"xr\" href=\"#b/eq:gl1\">(12.12)</a> gives $\\alpha+\\beta|\\psi|^2=0$: </p><div class=\"dm\">$$ |\\psi_0|^2=-\\frac{\\alpha}{\\beta}. $$</div><p> It is non-zero only for $\\alpha&lt;0$, that is $T&lt;\\Tc$, as in Landau.</p>",
"<p><b>Condensation energy.</b> Put it back in <a class=\"xr\" href=\"#b/eq:glF\">(12.11)</a>: </p><div class=\"dm\">$$ F_s-F_n=\\alpha\\Bigl(-\\frac\\alpha\\beta\\Bigr)+\\frac\\beta2\\frac{\\alpha^2}{\\beta^2}=-\\frac{\\alpha^2}{2\\beta}. $$</div><p> By <a class=\"xr\" href=\"#b/eq:Bc\">(12.1)</a> this equals $-B_c^2/2\\mu_0$, which links the GL parameters to the measured critical field.</p>",
"<p><b>Interface.</b> A normal region ($x&lt;0$, $\\psi=0$) meets a superconducting one ($x&gt;0$), with $\\vA=0$. Take $\\psi$ real. In 1D, <a class=\"xr\" href=\"#b/eq:gl1\">(12.12)</a> becomes </p><div class=\"dm\">$$ -\\frac{\\hbar^2}{2m_s}\\frac{\\dd^2\\psi}{\\dd x^2}+\\alpha\\psi+\\beta\\psi^3=0. $$</div>",
"<p><b>Solution.</b> With $\\psi(0)=0$ and $\\psi\\to\\psi_0$ deep inside, </p><div class=\"dm\">$$ \\psi(x)=\\psi_0\\tanh\\frac{x}{\\sqrt2\\,\\xi}, $$</div><p> which you can check by substitution, with </p><div class=\"dm\">$$ \\xi=\\sqrt{\\frac{\\hbar^2}{2m_s|\\alpha|}}=\\sqrt{\\frac{\\hbar^2}{4m|\\alpha|}}\\qquad(12.15). $$</div>",
"<p><b>Meaning.</b> The order parameter recovers its bulk value over a distance $\\xi$, the <b>coherence length</b>: the shortest distance over which the superconducting state can vary. It comes from the balance between the kinetic term, which penalises variations ($\\hbar^2/2m_s\\xi^2$), and the condensation energy ($|\\alpha|$).</p>"
]
},
"secs": [
"sec:lengths"
],
"secn": [
"12.10"
],
"figs": []
},
{
"id": "12.18",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:lengths\">§12.10</a> The two lengths",
"k": "D",
"s": true,
"q": "<p>Derive the second London equation from GL, and the penetration depth. Check that it equals London's.</p>",
"a": "<p><b>(1) Assumptions.</b> A uniform superconductor, $\\nabla|\\psi|=0$, in a weak field. The phase $\\varphi$ is constant, which is possible in a simply connected sample.</p><p><b>(2) Current.</b> With $\\nabla\\varphi=0$, <a class=\"xr\" href=\"#b/eq:jphase\">(12.14)</a> gives </p><div class=\"dm\">$$ \\vj_s=-\\frac{q_s^2|\\psi|^2}{m_s}\\vA,\\qquad\\nabla\\times\\vj_s=-\\frac{q_s^2|\\psi|^2}{m_s}\\vB. $$</div><p> This is exactly the second London equation <a class=\"xr\" href=\"#b/eq:london2\">(12.3)</a>, now <em>derived</em>, not postulated.</p><p><b>(3) Same coefficient.</b> With $q_s=-2e$, $m_s=2m$ and $|\\psi|^2=n_s/2$: </p><div class=\"dm\">$$ \\frac{q_s^2|\\psi|^2}{m_s}=\\frac{4e^2\\cdot n_s/2}{2m}=\\frac{n_se^2}{m}, $$</div><p> the same as London's. The factors of 2 cancel, which is why London could get the right answer with single electrons.</p><p><b>(4) Penetration depth.</b> </p><div class=\"dm\">$$ \\lambda=\\sqrt{\\frac{m_s}{\\mu_0q_s^2|\\psi|^2}}=\\sqrt{\\frac{m}{\\mu_0n_se^2}}\\qquad(12.16). $$</div><p><b>(5) Lesson.</b> GL theory contains the Meissner effect. Nobody has to “start” the screening current: it is a property of the superconducting state, determined by $\\psi$.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Assumptions.</b> A uniform superconductor, $\\nabla|\\psi|=0$, in a weak field. The phase $\\varphi$ is constant, which is possible in a simply connected sample.</p>",
"<p><b>Current.</b> With $\\nabla\\varphi=0$, <a class=\"xr\" href=\"#b/eq:jphase\">(12.14)</a> gives </p><div class=\"dm\">$$ \\vj_s=-\\frac{q_s^2|\\psi|^2}{m_s}\\vA,\\qquad\\nabla\\times\\vj_s=-\\frac{q_s^2|\\psi|^2}{m_s}\\vB. $$</div><p> This is exactly the second London equation <a class=\"xr\" href=\"#b/eq:london2\">(12.3)</a>, now <em>derived</em>, not postulated.</p>",
"<p><b>Same coefficient.</b> With $q_s=-2e$, $m_s=2m$ and $|\\psi|^2=n_s/2$: </p><div class=\"dm\">$$ \\frac{q_s^2|\\psi|^2}{m_s}=\\frac{4e^2\\cdot n_s/2}{2m}=\\frac{n_se^2}{m}, $$</div><p> the same as London's. The factors of 2 cancel, which is why London could get the right answer with single electrons.</p>",
"<p><b>Penetration depth.</b> </p><div class=\"dm\">$$ \\lambda=\\sqrt{\\frac{m_s}{\\mu_0q_s^2|\\psi|^2}}=\\sqrt{\\frac{m}{\\mu_0n_se^2}}\\qquad(12.16). $$</div>",
"<p><b>Lesson.</b> GL theory contains the Meissner effect. Nobody has to “start” the screening current: it is a property of the superconducting state, determined by $\\psi$.</p>"
]
},
"secs": [
"sec:lengths"
],
"secn": [
"12.10"
],
"figs": []
},
{
"id": "12.19",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:lengths\">§12.10</a> The two lengths",
"k": "C",
"s": false,
"q": "<p>How do $\\xi$ and $\\lambda$ behave near $\\Tc$? What is $\\kappa$ and where is GL valid?</p>",
"a": "<p><b>Sizes.</b> Both are typically 10–1000&thinsp;nm.</p><p><b>Near $\\Tc$.</b> Both diverge as $|T-\\Tc|^{-1/2}$:</p><ul><li>$\\xi\\propto|\\alpha|^{-1/2}$ and $\\alpha\\propto(T-\\Tc)$; </li><li>$\\lambda\\propto|\\psi|^{-1}$ and $|\\psi|^2=-\\alpha/\\beta\\propto(\\Tc-T)$. </li></ul><p><b>GL parameter.</b> </p><div class=\"dm\">$$ \\kappa=\\frac{\\lambda}{\\xi}\\qquad(12.17). $$</div><p> Since both diverge in the same way, $\\kappa$ is almost independent of $T$. It decides the type of superconductor.</p><p><b>Validity.</b> GL works only near $\\Tc$, where $\\psi$ is small and the expansion in $|\\psi|^2$ is valid. There it was later derived from the microscopic BCS theory (Gor'kov, 1959), which gives $\\alpha$ and $\\beta$ in terms of microscopic quantities.</p>",
"secs": [
"sec:lengths"
],
"secn": [
"12.10"
],
"figs": []
},
{
"id": "12.20",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:types\">§12.11</a> Why there are two types",
"k": "S",
"s": true,
"q": "<p>Explain type I and type II with the interface energy. Give the GL criterion and an example.</p>",
"a": "<p><b>The interface</b> (<a class=\"xr\" href=\"#b/fig:interface\">Fig.&nbsp;12.8</a>). At a boundary between a normal region, where a field $B_c$ penetrates, and a superconducting one, two things happen over different distances:</p><ul><li>the field decays over $\\lambda$; </li><li>the order parameter, and with it the condensation-energy gain, recovers over $\\xi$. </li></ul><p><b>$\\xi&gt;\\lambda$</b> (top).</p><ul><li>In the layer between $\\lambda$ and $\\xi$ the field has already been expelled, so we pay the expulsion energy, but the order parameter has not yet recovered, so we do not yet gain the condensation energy. </li><li>The interface <em>costs</em> energy, so the material avoids interfaces. It stays either fully superconducting or fully normal. </li><li>This is <b>type I</b>. </li></ul><p><b>$\\xi&lt;\\lambda$</b> (bottom).</p><ul><li>In the layer between $\\xi$ and $\\lambda$ we already gain the condensation energy while the field still penetrates, so we save part of the expulsion energy. </li><li>The interface <em>lowers</em> the energy. </li><li>Above some field the material lowers its energy by creating as many interfaces as possible. It divides into normal tubes, through which the field passes, surrounded by superconducting regions. </li><li>This is <b>type II</b>. </li></ul><p><b>Precise criterion</b> (from the GL equations, Abrikosov 1957): </p><div class=\"dm\">$$ \\kappa&lt;\\frac{1}{\\sqrt2}\\ \\text{type I},\\qquad\\kappa&gt;\\frac{1}{\\sqrt2}\\ \\text{type II}. $$</div><p><b>Examples.</b> Al has $\\xi\\approx1600$&thinsp;nm $\\gg\\lambda\\approx16$&thinsp;nm, so type I. In alloys and compounds $\\xi$ is short, so they are type II.</p>",
"secs": [
"sec:types"
],
"secn": [
"12.11"
],
"figs": [
"fig:interface",
"fig:vortices"
]
},
{
"id": "12.21",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:types\">§12.11</a> Why there are two types",
"k": "D",
"s": false,
"q": "<p>Describe a vortex and the mixed state, and estimate $B_{c2}$ for $\\xi=3$&thinsp;nm.</p>",
"a": "<p><b>A vortex</b> (<a class=\"xr\" href=\"#b/fig:vortices\">Fig.&nbsp;12.9</a>). In a type II superconductor just above $B_{c1}$ the field enters as <b>flux tubes</b>.</p><ul><li>Each has a normal <em>core</em> of radius $\\sim\\xi$, through which the field passes. </li><li>It is surrounded by supercurrents circulating over a radius $\\sim\\lambda$, which screen the field from the superconducting regions around. </li><li>Each vortex carries exactly <b>one flux quantum</b> $\\Phi_0=h/2e$ (<a class=\"xr\" href=\"#b/sec:fluxquant\">§12.13</a>). </li></ul><p><b>The lattice.</b> The vortices repel each other and arrange in a triangular lattice, the Abrikosov lattice, seen in experiments.</p><p><b>Upper critical field.</b> As the field grows the vortices get closer. When their cores overlap the whole material is normal. One quantum per area $\\sim2\\pi\\xi^2$ gives </p><div class=\"dm\">$$ B_{c2}\\approx\\frac{\\Phi_0}{2\\pi\\xi^2}\\qquad(12.18). $$</div><p> For $\\xi=3$&thinsp;nm: </p><div class=\"dm\">$$ B_{c2}\\approx\\frac{2.07\\cdot10^{-15}}{2\\pi\\cdot9\\cdot10^{-18}}\\approx37\\text{ T}. $$</div><p> A short $\\xi$ means a large $B_{c2}$, which is why high-field magnets use materials with short $\\xi$.</p>",
"secs": [
"sec:types"
],
"secn": [
"12.11"
],
"figs": [
"fig:vortices",
"fig:interface"
]
},
{
"id": "12.22",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:ab\">§12.12</a>–<a class=\"xr\" href=\"#b/sec:fluxquant\">§12.13</a> Aharonov–Bohm and flux quantisation",
"k": "D",
"s": false,
"q": "<p>Explain the Aharonov–Bohm effect: phase of a charged particle, $\\vA$ outside a solenoid, phase difference.</p>",
"a": "<p><b>(1) Phase of a charged particle.</b> A free electron $\\ee^{\\ii\\vp\\cdot\\vr/\\hbar}$ changes its phase by $\\vp\\cdot\\Delta\\vr/\\hbar$ when it moves by $\\Delta\\vr$. In a field with vector potential $\\vA$ ($\\vB=\\nabla\\times\\vA$), the phase follows the <em>canonical</em> momentum $\\vp=m\\vv+q\\vA$, not the kinetic one: </p><div class=\"dm\">$$ \\Delta\\varphi=\\frac1\\hbar(m\\vv+q\\vA)\\cdot\\Delta\\vr\\qquad(12.19). $$</div><p> This is why $-\\ii\\hbar\\nabla\\to-\\ii\\hbar\\nabla-q\\vA$ in the kinetic energy.</p><p><b>(2) Long solenoid of radius $R$.</b> Inside the field is $B$; outside it is zero. But $\\vA$ outside is <em>not</em> zero. By Stokes, around a circle of radius $r&gt;R$: </p><div class=\"dm\">$$ \\oint\\vA\\cdot\\dd\\mathbf l=\\int\\vB\\cdot\\dd\\mathbf S=\\Phi_B=B\\pi R^2\\quad\\Longrightarrow\\quad A\\cdot2\\pi r=B\\pi R^2,\\qquad A=\\frac{BR^2}{2r}. $$</div><p><b>(3) The experiment</b> (<a class=\"xr\" href=\"#b/fig:ab\">Fig.&nbsp;12.10</a>). Electrons pass through a double slit with a thin solenoid between the two paths. They never enter the solenoid, so they move only where $\\vB=0$ and feel no Lorentz force: classically nothing happens. But the two paths acquire different phases, and their difference is </p><div class=\"dm\">$$ \\Delta\\varphi_1-\\Delta\\varphi_2=\\frac{q}{\\hbar}\\oint\\vA\\cdot\\dd\\mathbf l=\\frac{q\\Phi_B}{\\hbar}. $$</div><p> Changing the solenoid current shifts the interference pattern.</p><p><b>(4) Lesson.</b> Proposed in 1959 (anticipated by Ehrenberg and Siday in 1949) and observed conclusively by Tonomura and collaborators in 1986. In quantum mechanics $\\vA$ is physical: it acts on the phase even where there is no field. The same physics, inside a superconductor, gives flux quantisation.</p>",
"o": {
"intro": "",
"steps": [
"<p><b>Phase of a charged particle.</b> A free electron $\\ee^{\\ii\\vp\\cdot\\vr/\\hbar}$ changes its phase by $\\vp\\cdot\\Delta\\vr/\\hbar$ when it moves by $\\Delta\\vr$. In a field with vector potential $\\vA$ ($\\vB=\\nabla\\times\\vA$), the phase follows the <em>canonical</em> momentum $\\vp=m\\vv+q\\vA$, not the kinetic one: </p><div class=\"dm\">$$ \\Delta\\varphi=\\frac1\\hbar(m\\vv+q\\vA)\\cdot\\Delta\\vr\\qquad(12.19). $$</div><p> This is why $-\\ii\\hbar\\nabla\\to-\\ii\\hbar\\nabla-q\\vA$ in the kinetic energy.</p>",
"<p><b>Long solenoid of radius $R$.</b> Inside the field is $B$; outside it is zero. But $\\vA$ outside is <em>not</em> zero. By Stokes, around a circle of radius $r&gt;R$: </p><div class=\"dm\">$$ \\oint\\vA\\cdot\\dd\\mathbf l=\\int\\vB\\cdot\\dd\\mathbf S=\\Phi_B=B\\pi R^2\\quad\\Longrightarrow\\quad A\\cdot2\\pi r=B\\pi R^2,\\qquad A=\\frac{BR^2}{2r}. $$</div>",
"<p><b>The experiment</b> (<a class=\"xr\" href=\"#b/fig:ab\">Fig.&nbsp;12.10</a>). Electrons pass through a double slit with a thin solenoid between the two paths. They never enter the solenoid, so they move only where $\\vB=0$ and feel no Lorentz force: classically nothing happens. But the two paths acquire different phases, and their difference is </p><div class=\"dm\">$$ \\Delta\\varphi_1-\\Delta\\varphi_2=\\frac{q}{\\hbar}\\oint\\vA\\cdot\\dd\\mathbf l=\\frac{q\\Phi_B}{\\hbar}. $$</div><p> Changing the solenoid current shifts the interference pattern.</p>",
"<p><b>Lesson.</b> Proposed in 1959 (anticipated by Ehrenberg and Siday in 1949) and observed conclusively by Tonomura and collaborators in 1986. In quantum mechanics $\\vA$ is physical: it acts on the phase even where there is no field. The same physics, inside a superconductor, gives flux quantisation.</p>"
]
},
"secs": [
"sec:ab",
"sec:fluxquant"
],
"secn": [
"12.12",
"12.13"
],
"figs": [
"fig:ab",
"fig:ring"
]
},
{
"id": "12.23",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:ab\">§12.12</a>–<a class=\"xr\" href=\"#b/sec:fluxquant\">§12.13</a> Aharonov–Bohm and flux quantisation",
"k": "D",
"s": true,
"q": "<p>Derive flux quantisation in a thick superconducting ring, step by step. What did the 1961 experiments prove?</p>",
"a": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:ring\">Fig.&nbsp;12.11</a>). A ring, thick compared with $\\lambda$, with a flux $\\Phi_B$ through its hole. Follow a closed path $\\Gamma$ inside the material, far from the surfaces.</p><p><b>(1) On $\\Gamma$.</b> Deep inside, $\\vB=0$ and $\\vj_s=0$, because currents flow only within $\\lambda$ of the surface. But $\\vA\\ne0$, because there is flux through the hole, as for the solenoid.</p><p><b>(2) Phase gradient.</b> With $\\vj_s=0$, <a class=\"xr\" href=\"#b/eq:jphase\">(12.14)</a> gives $\\hbar\\nabla\\varphi=q_s\\vA$ along $\\Gamma$.</p><p><b>(3) Single-valuedness.</b> The order parameter must be single-valued. Going once around the ring, its phase must return to the same value up to a multiple of $2\\pi$: </p><div class=\"dm\">$$ \\oint_\\Gamma\\nabla\\varphi\\cdot\\dd\\mathbf l=2\\pi n. $$</div><p><b>(4) Stokes.</b> $\\oint_\\Gamma\\vA\\cdot\\dd\\mathbf l=\\Phi_B$. Integrate step 2 around $\\Gamma$: $2\\pi n\\hbar=|q_s|\\Phi_B$, in absolute value.</p><p><b>(5) Result.</b> </p><div class=\"dm\">$$ \\Phi_B=n\\frac{2\\pi\\hbar}{|q_s|}=n\\Phi_0,\\qquad\\Phi_0=\\frac{h}{2e}=2.07\\cdot10^{-15}\\text{ Wb}\\qquad(12.20). $$</div><p><b>(6) The 1961 experiments</b> (Deaver and Fairbank; Doll and Näbauer) found $h/2e$. If the carriers were single electrons the quantum would be $h/e$. This was direct proof that the carriers are <em>pairs</em>.</p><p><b>(7) Meaning.</b></p><ul><li>Flux quantisation is a macroscopic manifestation of quantum mechanics: one wave function, coherent over the whole ring. </li><li>It explains persistent currents. To decay, the current would have to change the flux by a whole quantum at once, which is extremely improbable. </li></ul>",
"o": {
"intro": "<p><b>Setup</b> (<a class=\"xr\" href=\"#b/fig:ring\">Fig.&nbsp;12.11</a>). A ring, thick compared with $\\lambda$, with a flux $\\Phi_B$ through its hole. Follow a closed path $\\Gamma$ inside the material, far from the surfaces.</p>",
"steps": [
"<p><b>On $\\Gamma$.</b> Deep inside, $\\vB=0$ and $\\vj_s=0$, because currents flow only within $\\lambda$ of the surface. But $\\vA\\ne0$, because there is flux through the hole, as for the solenoid.</p>",
"<p><b>Phase gradient.</b> With $\\vj_s=0$, <a class=\"xr\" href=\"#b/eq:jphase\">(12.14)</a> gives $\\hbar\\nabla\\varphi=q_s\\vA$ along $\\Gamma$.</p>",
"<p><b>Single-valuedness.</b> The order parameter must be single-valued. Going once around the ring, its phase must return to the same value up to a multiple of $2\\pi$: </p><div class=\"dm\">$$ \\oint_\\Gamma\\nabla\\varphi\\cdot\\dd\\mathbf l=2\\pi n. $$</div>",
"<p><b>Stokes.</b> $\\oint_\\Gamma\\vA\\cdot\\dd\\mathbf l=\\Phi_B$. Integrate step 2 around $\\Gamma$: $2\\pi n\\hbar=|q_s|\\Phi_B$, in absolute value.</p>",
"<p><b>Result.</b> </p><div class=\"dm\">$$ \\Phi_B=n\\frac{2\\pi\\hbar}{|q_s|}=n\\Phi_0,\\qquad\\Phi_0=\\frac{h}{2e}=2.07\\cdot10^{-15}\\text{ Wb}\\qquad(12.20). $$</div>",
"<p><b>The 1961 experiments</b> (Deaver and Fairbank; Doll and Näbauer) found $h/2e$. If the carriers were single electrons the quantum would be $h/e$. This was direct proof that the carriers are <em>pairs</em>.</p>",
"<p><b>Meaning.</b></p><ul><li>Flux quantisation is a macroscopic manifestation of quantum mechanics: one wave function, coherent over the whole ring. </li><li>It explains persistent currents. To decay, the current would have to change the flux by a whole quantum at once, which is extremely improbable. </li></ul>"
]
},
"secs": [
"sec:ab",
"sec:fluxquant"
],
"secn": [
"12.12",
"12.13"
],
"figs": [
"fig:ring",
"fig:ab"
]
},
{
"id": "12.24",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:goldstone\">§12.14</a> Broken symmetry, Goldstone, photon mass",
"k": "S",
"s": true,
"q": "<p>Mexican hat: which symmetry is broken, and what are the two kinds of excitation? State Goldstone's theorem with two examples from the book.</p>",
"a": "<p><b>Mexican hat</b> (<a class=\"xr\" href=\"#b/fig:sombrero\">Fig.&nbsp;12.12</a>). For a real order parameter (a magnet), Landau's $F$ below $\\Tc$ has two minima, $\\pm\\eta_{\\mathrm{eq}}$. For a complex $\\psi=\\mathrm{Re}\\,\\psi+\\ii\\,\\mathrm{Im}\\,\\psi$, the free energy $\\alpha|\\psi|^2+\\frac\\beta2|\\psi|^4$ depends only on $|\\psi|$. Plotted over the complex plane it is a surface of revolution, the “Mexican hat”. Below $\\Tc$ the minima form a whole circle, $|\\psi|=|\\psi_0|$ with any phase $\\varphi$. The system must pick one point, one phase: the symmetry under changes of phase is spontaneously broken.</p><p><b>Two kinds of excitation.</b></p><ul><li><b>Amplitude.</b> Changing $|\\psi|$ climbs the wall of the hat, which costs energy even for a uniform change. These excitations have a finite minimum energy, like a particle with mass, or an optical phonon with finite $\\omega$ at $q=0$ (<a class=\"xr\" href=\"#b/sec:LT\">§10.5</a>). </li><li><b>Phase.</b> Changing $\\varphi$ moves along the bottom of the hat. A uniform change costs <em>no</em> energy, and a slow, long-wavelength twist costs very little. These excitations have energy $\\to0$ as the wavelength grows, like a massless particle. </li></ul><p><b>Goldstone's theorem.</b> Whenever a <em>continuous</em> symmetry is spontaneously broken, there is an excitation whose energy goes to zero at long wavelength: a Goldstone mode.</p><p><b>Examples.</b></p><ul><li><b>Acoustic phonons</b>, $\\omega=v_sq\\to0$. A crystal breaks the continuous translational symmetry of space: all positions are equivalent in the Hamiltonian, but the atoms choose particular ones. </li><li><b>Magnons</b> in a ferromagnet, from broken rotational symmetry. </li></ul>",
"secs": [
"sec:goldstone"
],
"secn": [
"12.14"
],
"figs": [
"fig:sombrero"
]
},
{
"id": "12.25",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:goldstone\">§12.14</a> Broken symmetry, Goldstone, photon mass",
"k": "S",
"s": true,
"q": "<p>Why does the superconductor have no Goldstone mode, and what happens instead? What is the Higgs connection?</p>",
"a": "<p><b>The order parameter is charged.</b> The free energy <a class=\"xr\" href=\"#b/eq:glF\">(12.11)</a> is unchanged under the <em>gauge transformation</em> </p><div class=\"dm\">$$ \\vA\\to\\vA+\\nabla\\chi,\\qquad\\psi\\to\\psi\\ee^{\\ii q_s\\chi/\\hbar}, $$</div><p> for any function $\\chi(\\vr)$. Check: $(-\\ii\\hbar\\nabla-q_s\\vA)$ acting on the transformed $\\psi$ gives the old result times $\\ee^{\\ii q_s\\chi/\\hbar}$, and the modulus squared removes the phase.</p><p><b>Consequence.</b> Because of this gauge invariance, a change of phase can always be absorbed into $\\vA$, so the phase mode is not an independent excitation. It combines with the electromagnetic field, and <b>the electromagnetic field acquires a mass inside the superconductor</b>.</p><p><b>What a photon “mass” means.</b> In relativity $E^2=p^2c^2+m^2c^4$. A massless field, the photon in vacuum, can extend to any distance. A field whose quanta have mass $m$ decays over a distance $\\hbar/mc$. Inside a superconductor magnetic fields decay over $\\lambda$. So the Meissner effect <em>is</em> the photon having a mass </p><div class=\"dm\">$$ m_\\gamma=\\frac{\\hbar}{\\lambda c}. $$</div><p><b>Higgs connection.</b> Anderson understood this mechanism in superconductors (1963). Higgs and others applied it to particle physics, where the Higgs field, which breaks a gauge symmetry of the Standard Model, gives mass to the W and Z bosons. The superconductor is the Higgs mechanism in a laboratory.</p>",
"secs": [
"sec:goldstone"
],
"secn": [
"12.14"
],
"figs": [
"fig:sombrero"
]
},
{
"id": "12.26",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "<a class=\"xr\" href=\"#b/sec:bcs\">§12.15</a> The microscopic theory in brief",
"k": "S",
"s": false,
"q": "<p>Say the five points of the main idea of BCS as given in the book.</p>",
"a": "<ol><li><b>Pairs.</b> Normally electrons are independent fermions. Below $\\Tc$, pairs of electrons with opposite spins and opposite wave vectors, $\\vk\\uparrow$ and $-\\vk\\downarrow$, form bound states: <b>Cooper pairs</b>. </li><li><b>Attraction via the lattice.</b> A passing electron attracts the positive ions and leaves behind a slightly positive region, which attracts a second electron. The energies are those of phonons, meV. This is the electron–phonon coupling left out by Born–Oppenheimer. </li><li><b>Condensate.</b> A pair has spin 0, so it behaves like a boson, and all pairs occupy the same quantum state, described by one macroscopic wave function: the GL $\\psi$. This is reminiscent of Bose–Einstein condensation, although the pairs are large and strongly overlapping. </li><li><b>Gap and no decay.</b> Breaking a pair costs $2\\Delta$, the energy gap. A single electron cannot be scattered without breaking its pair or changing the state of all the others at once, which is why a supercurrent does not decay. </li><li><b>Scope.</b> Phonon-mediated pairing explains conventional superconductors and the <b>isotope effect</b>, $\\Tc\\propto M^{-1/2}$, the first clue that phonons are involved. It cannot account for $\\Tc$ of 100&thinsp;K in the cuprates, whose mechanism is still not understood. </li></ol><p>The assumptions in detail [Q54] are in <a class=\"xr\" href=\"#b/app:bcs\">§B.4</a>.</p>",
"secs": [
"sec:bcs"
],
"secn": [
"12.15"
],
"figs": []
},
{
"id": "12.27",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "Connections",
"k": "L",
"s": true,
"q": "<p>Find in earlier chapters the “ancestors” of five ideas of this chapter.</p>",
"a": "<ol><li><b>Exponential $C_{\\mathrm{el}}$ below $\\Tc$</b> is the frozen oscillator with $\\hbar\\omega\\gg\\kB T$ (<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a>). A gap means exponential freezing, here for electron excitations. </li><li><b>Minimising the GL functional by varying $\\psi^*$</b> is the Hartree derivation, varying $\\varphi^*$ with the variational principle (<a class=\"xr\" href=\"#b/sec:hartreederivation\">§6.6</a>). </li><li><b>The Goldstone mode</b> is the acoustic phonon, $\\omega=v_sq$. The massive amplitude mode is the optical phonon (<a class=\"xr\" href=\"#b/sec:LT\">§10.5</a>). </li><li><b>The electron–phonon interaction</b> neglected in Born–Oppenheimer (<a class=\"xr\" href=\"#b/sec:BO\">§6.2</a>) becomes the pairing attraction. It also gives the normal-state resistivity. </li><li><b>Landau free energy</b>, $S=-\\partial F/\\partial T$ and $C=-T\\partial^2F/\\partial T^2$, come from Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a>: $F=-\\kB T\\ln Z$ and the thermodynamic identities. </li></ol><p><b>Also.</b> Gauge invariance and $\\vp-q\\vA$ appear in the semiclassical Lorentz force $\\hbar\\dot\\vk=-e(\\vE+\\vv\\times\\vB)$. Bose statistics (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:statphys\">5</a>) gives the condensate picture.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "12.28",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "Connections",
"k": "L",
"s": false,
"q": "<p>The phase of a wave function as the key variable: compare Bloch states and the superconducting $\\psi$.</p>",
"a": "<p><b>Bloch states.</b> The phase between cells, $\\ee^{\\ii\\vk\\cdot\\vR}$, labels the state. Its rate of change with energy gives the velocity, $\\frac1\\hbar\\nabla_{\\vk}E$. Each electron has its own $\\vk$, and the phases of different electrons are unrelated.</p><p><b>Superconductor.</b> A <em>single macroscopic</em> phase $\\varphi(\\vr)$, shared by all the pairs.</p><ul><li>Its gradient drives the supercurrent <a class=\"xr\" href=\"#b/eq:jphase\">(12.14)</a>. </li><li>Its single-valuedness around a ring quantises the flux. </li><li>Its spontaneous choice is the broken symmetry. </li></ul><p><b>Common point.</b> A phase changed by a symmetry leaves the physics unchanged:</p><ul><li>$\\vk\\to\\vk+\\vG$ (the same Bloch state); </li><li>$\\psi\\to\\psi\\ee^{\\ii q\\chi/\\hbar}$ together with $\\vA\\to\\vA+\\nabla\\chi$ (gauge invariance). </li></ul><p>In both cases, what is physical is the phase <em>difference</em>: between cells, around a loop, or between two interfering paths (Aharonov–Bohm).</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "12.29",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>June 2023: “Ginzburg–Landau theory”. Plan in five points.</p>",
"a": "<ol><li><b>The transition is second order.</b> No latent heat; $C$ jumps; $n_s$ and $\\Delta$ vanish continuously. Give the Ehrenfest classification in two lines. </li><li><b>Landau.</b> Order parameter and symmetry breaking; the expansion with odd terms removed; $F=\\frac{a\\tau}2\\eta^2+\\frac b4\\eta^4$ (sketch above and below $\\Tc$). Results: $\\eta\\propto\\sqrt{\\Tc-T}$, the kink in $S$, $\\Delta C=a^2/2b\\Tc$. </li><li><b>GL.</b> A complex $\\psi$ (the superfluid analogy), with $|\\psi|^2$ the density of pairs. The free energy with the kinetic term and $-\\ii\\hbar\\nabla-q_s\\vA$; explain each term. </li><li><b>Minimising.</b> The two equations; the current via the phase gradient. </li><li><b>Consequences.</b><ul><li>$\\xi$ from the interface (the tanh). </li><li>$\\lambda$ and the London equation derived (the Meissner effect). </li><li>$\\kappa$ and type I/II. </li><li>Flux quantisation $h/2e$. </li><li>GL follows from BCS near $\\Tc$ (Gor'kov). </li></ul></li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>The transition is second order.</b> No latent heat; $C$ jumps; $n_s$ and $\\Delta$ vanish continuously. Give the Ehrenfest classification in two lines.</p>",
"<p><b>Landau.</b> Order parameter and symmetry breaking; the expansion with odd terms removed; $F=\\frac{a\\tau}2\\eta^2+\\frac b4\\eta^4$ (sketch above and below $\\Tc$). Results: $\\eta\\propto\\sqrt{\\Tc-T}$, the kink in $S$, $\\Delta C=a^2/2b\\Tc$.</p>",
"<p><b>GL.</b> A complex $\\psi$ (the superfluid analogy), with $|\\psi|^2$ the density of pairs. The free energy with the kinetic term and $-\\ii\\hbar\\nabla-q_s\\vA$; explain each term.</p>",
"<p><b>Minimising.</b> The two equations; the current via the phase gradient.</p>",
"<p><b>Consequences.</b></p><ul><li>$\\xi$ from the interface (the tanh). </li><li>$\\lambda$ and the London equation derived (the Meissner effect). </li><li>$\\kappa$ and type I/II. </li><li>Flux quantisation $h/2e$. </li><li>GL follows from BCS near $\\Tc$ (Gor'kov). </li></ul>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "12.30",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "Exam questions of this chapter",
"k": "E",
"s": true,
"q": "<p>July 2024: “Magnetic properties, type I vs type II”. Plan in five points.</p>",
"a": "<ol><li><b>Meissner versus a perfect conductor.</b> The Faraday argument; the two cooling histories (sketch); a thermodynamic state. </li><li><b>London.</b> The first equation, the curl, the postulate; then with Amp\\`ere, $\\nabla^2B=B/\\lambda_L^2$ and $B=B_0\\ee^{-x/\\lambda_L}$ (sketch); values. </li><li><b>Critical field.</b> The energy balance $B_c^2/2\\mu_0=F_n-F_s$; phase diagrams of type I and II (sketch); values. </li><li><b>Why two types.</b> The two lengths and the interface energy (sketch both cases); $\\kappa=1/\\sqrt2$. The mixed state: vortices carrying $\\Phi_0=h/2e$, the Abrikosov lattice, $B_{c2}\\approx\\Phi_0/2\\pi\\xi^2$ (37&thinsp;T for 3&thinsp;nm). Flux quantisation in two lines. </li><li><b>Applications.</b> Magnets need type II (NbTi, Nb$_3$Sn); MRI and LHC numbers. </li></ol>",
"o": {
"intro": "",
"steps": [
"<p><b>Meissner versus a perfect conductor.</b> The Faraday argument; the two cooling histories (sketch); a thermodynamic state.</p>",
"<p><b>London.</b> The first equation, the curl, the postulate; then with Amp\\`ere, $\\nabla^2B=B/\\lambda_L^2$ and $B=B_0\\ee^{-x/\\lambda_L}$ (sketch); values.</p>",
"<p><b>Critical field.</b> The energy balance $B_c^2/2\\mu_0=F_n-F_s$; phase diagrams of type I and II (sketch); values.</p>",
"<p><b>Why two types.</b> The two lengths and the interface energy (sketch both cases); $\\kappa=1/\\sqrt2$. The mixed state: vortices carrying $\\Phi_0=h/2e$, the Abrikosov lattice, $B_{c2}\\approx\\Phi_0/2\\pi\\xi^2$ (37&thinsp;T for 3&thinsp;nm). Flux quantisation in two lines.</p>",
"<p><b>Applications.</b> Magnets need type II (NbTi, Nb$_3$Sn); MRI and LHC numbers.</p>"
]
},
"secs": [],
"secn": [],
"figs": []
},
{
"id": "12.31",
"t": "sc",
"ch": "12",
"chap": "Superconductivity",
"sec": "Exam questions of this chapter",
"k": "E",
"s": false,
"q": "<p>Q52: list its ingredients, with one key fact each.</p>",
"a": "<ul><li><b>Zero resistance:</b> persistent currents; the $\\Tc$ table. </li><li><b>Meissner:</b> not a consequence of $\\rho=0$ (Faraday); a thermodynamic state. </li><li><b>Critical fields:</b> $B_c^2/2\\mu_0=F_n-F_s$; type I (one small $B_c$) and type II ($B_{c1}$, $B_{c2}$, vortices). </li><li><b>Gap:</b> exponential $C$ and the jump at $\\Tc$; the absorption threshold $2\\Delta\\approx3.5\\kB\\Tc$; $\\Delta(T)$. </li><li><b>London:</b> $\\nabla\\times\\vj_s=-(n_se^2/m)\\vB$ and $\\lambda_L$. </li><li><b>Flux quantisation:</b> $h/2e$ proves pairs. </li><li><b>Applications:</b> magnets, MRI, LHC. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "B.1",
"t": "diff",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:ewald\">§B.1</a> The Ewald sphere [Q22]",
"k": "S",
"s": true,
"q": "<p>Describe the Ewald construction and say why it is equivalent to the von Laue condition.</p>",
"a": "<p><b>Construction</b> (<a class=\"xr\" href=\"#b/fig:ewald\">Fig.&nbsp;B.1</a>).</p><ol><li>Draw the reciprocal lattice. </li><li>Place the incident wave vector $\\vk$ so that its <em>tip</em> ends on a reciprocal-lattice point O. </li><li>Draw a sphere of radius $|\\vk|$ centred on its <em>tail</em>. By construction O is on the sphere. </li></ol><p><b>Reading it.</b> If another reciprocal-lattice point P lies on the sphere, the vector $\\vk'$ from the centre to P has:</p><ul><li>$|\\vk'|=|\\vk|$, because both are radii: the scattering is elastic; </li><li>$\\vk'-\\vk=\\vec{\\mathrm{OP}}$, a reciprocal-lattice vector $\\vG$. </li></ul><p>So the von Laue condition is satisfied, and a diffracted beam appears along $\\vk'$.</p><p><b>Equivalence.</b> The sphere encodes energy conservation; the lattice points encode $\\Delta\\vk=\\vG$. A point on the sphere satisfies both. Equivalently, the perpendicular bisector of OP passes through the centre: the Bragg-plane condition.</p>",
"secs": [
"app:ewald"
],
"secn": [
"B.1"
],
"figs": [
"fig:ewald"
]
},
{
"id": "B.2",
"t": "diff",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:ewald\">§B.1</a> The Ewald sphere [Q22]",
"k": "S",
"s": true,
"q": "<p>Why does a generic $\\vk$ give no diffraction, and what do the Laue, rotating-crystal and powder methods vary?</p>",
"a": "<p><b>Generic $\\vk$.</b> A sphere and a lattice of isolated points generally meet only at O. So for a fixed crystal and a fixed wavelength there is usually no diffraction, and one must vary something.</p><p><b>Laue method.</b> Polychromatic X-rays, with $|\\vk|$ between $k_{\\min}$ and $k_{\\max}$. This gives a family of spheres, and all reciprocal-lattice points between the smallest and the largest diffract. Used to orient single crystals.</p><p><b>Rotating-crystal method.</b> Fixed wavelength, so one sphere. The crystal, and with it its reciprocal lattice, is rotated until points cross the sphere. Each crossing flashes a reflection.</p><p><b>Powder (Debye–Scherrer) method.</b> Fixed wavelength; a polycrystalline powder contains all orientations at once. Equivalently, each $\\vG$ is smeared over a sphere of radius $|\\vG|$ around O, which cuts the Ewald sphere on a circle.</p><ul><li>Each reciprocal-lattice vector with $|\\vG|&lt;2k$ gives a cone of diffracted rays at $\\sin\\theta=|\\vG|/2k$. </li><li>Practical advantage: powders are easy to prepare, large single crystals are not. </li><li>The patterns of <a class=\"xr\" href=\"#b/fig:powder\">Fig.&nbsp;4.4</a> are powder patterns. </li></ul>",
"secs": [
"app:ewald"
],
"secn": [
"B.1"
],
"figs": [
"fig:powder",
"fig:ewald"
]
},
{
"id": "B.3",
"t": "diff",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:ewald\">§B.1</a> The Ewald sphere [Q22]",
"k": "L",
"s": false,
"q": "<p>How does the powder condition $\\sin\\theta=|\\vG|/2k$ relate to Bragg's law and to the structure factor?</p>",
"a": "<p><b>Bragg.</b> The condition reads $|\\vG|=2k\\sin\\theta$. With $|\\vG|=2\\pi n/d$ and $k=2\\pi/\\lambda$ it becomes $2d\\sin\\theta=n\\lambda$ (<a class=\"xr\" href=\"#b/sec:bragg\">§4.4</a>). The powder rings are Bragg reflections from every family of planes at once.</p><p><b>Structure factor.</b> The geometry gives a ring for every $\\vG$ of the conventional (simple cubic) reciprocal lattice. But the rings actually present are those with $S_{\\vG}\\ne0$ (<a class=\"xr\" href=\"#b/sec:basis\">§4.5</a>):</p><ul><li>bcc: only $h+k+l$ even; </li><li>fcc: $h,k,l$ all even or all odd. </li></ul><p>The sequence of missing rings identifies the lattice, which is the use of <a class=\"xr\" href=\"#b/fig:powder\">Fig.&nbsp;4.4</a>.</p>",
"secs": [
"app:ewald"
],
"secn": [
"B.1"
],
"figs": [
"fig:powder"
]
},
{
"id": "B.4",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:einstein\">§B.2</a> The Einstein model [Q33]",
"k": "D",
"s": true,
"q": "<p>Derive the Einstein specific heat from the general formula, and take both limits.</p>",
"a": "<p><b>Assumption</b> (Einstein, 1907, extending Planck's quantum to the atoms of a solid). All $3N$ oscillators have the <em>same</em> frequency $\\omega_E$: </p><div class=\"dm\">$$ g(\\omega)=3N\\delta(\\omega-\\omega_E). $$</div><p><b>Insert into <a class=\"xr\" href=\"#b/eq:Cgeneral\">(11.6)</a>.</b> The delta function picks out $\\omega=\\omega_E$: </p><div class=\"dm\">$$ C_V=3N\\kB\\frac{x_E^2\\ee^{x_E}}{(\\ee^{x_E}-1)^2},\\qquad x_E=\\frac{\\hbar\\omega_E}{\\kB T}=\\frac{\\Theta_E}{T}\\qquad(B.1). $$</div><p> This is $3N$ times the specific heat of one mode.</p><p><b>High $T$</b> ($x_E\\ll1$). $\\ee^{x_E}\\approx1+x_E$, so the fraction $\\to x_E^2/x_E^2=1$ and $C_V\\to3N\\kB$: Dulong–Petit.</p><p><b>Low $T$</b> ($x_E\\gg1$). $\\ee^{x_E}-1\\approx\\ee^{x_E}$, so </p><div class=\"dm\">$$ C_V\\approx3N\\kB\\Bigl(\\frac{\\Theta_E}{T}\\Bigr)^2\\ee^{-\\Theta_E/T}. $$</div><p> It goes to zero, as it must, but <em>exponentially</em> (<a class=\"xr\" href=\"#b/fig:debye\">Fig.&nbsp;11.2</a>, centre).</p>",
"secs": [
"app:einstein"
],
"secn": [
"B.2"
],
"figs": [
"fig:debye"
]
},
{
"id": "B.5",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:einstein\">§B.2</a> The Einstein model [Q33]",
"k": "C",
"s": true,
"q": "<p>What did the Einstein model get right, what wrong, and why? Where is it still useful?</p>",
"a": "<p><b>Right.</b></p><ul><li>It was the first explanation of why $C_V\\to0$: quantised oscillators freeze when $\\kB T\\ll\\hbar\\omega_E$. This was a great success of the early quantum theory. </li><li>It gives Dulong–Petit at high $T$. </li></ul><p><b>Wrong.</b> It goes to zero <em>exponentially</em>, much too fast. Experiments show $C_V\\propto T^3$.</p><p><b>Why.</b> Atoms do not oscillate independently. The model misses the low-frequency collective modes (long-wavelength sound, with $\\omega=v_sq\\to0$). These are exactly the modes that survive at low $T$, because there are always some with $\\hbar\\omega&lt;\\kB T$. Debye's model includes them, and their density $g\\propto\\omega^2$ gives $T^3$.</p><p><b>Still useful.</b> It is a good description of <em>optical</em> branches, which are almost flat, so all their modes do have nearly one frequency. A real crystal is often well described by Debye for the acoustic branches plus Einstein terms for the optical ones.</p>",
"secs": [
"app:einstein"
],
"secn": [
"B.2"
],
"figs": []
},
{
"id": "B.6",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Thermal conductivity [Q35–Q39]",
"k": "S",
"s": true,
"q": "<p>State Fourier's law and the kinetic formula for $\\kappa$. Who carries heat in insulators and metals? What does the kinetic picture require?</p>",
"a": "<p><b>Fourier's law.</b> A temperature gradient makes heat flow: </p><div class=\"dm\">$$ \\mathbf j_Q=-\\kappa\\nabla T. $$</div><p><b>Carriers.</b> In insulators heat is carried by phonons; in metals mostly by electrons.</p><p><b>Kinetic theory.</b> Treat the phonons as a gas of particles with speed $v$ (the sound speed) and mean free path $\\ell$: </p><div class=\"dm\">$$ \\kappa=\\frac13Cv\\ell\\qquad(B.2), $$</div><p> with $C$ the specific heat per unit volume. It is the same formula as for a classical gas. The $\\frac13$ comes from averaging over directions.</p><p><b>Requirement.</b> To speak of a particle with a mean free path, phonons must be localised in space: wave packets, built from modes near some $\\vq$, as for electrons (<a class=\"xr\" href=\"#b/sec:packets\">§9.4</a>). The packet moves at the group velocity $\\dd\\omega/\\dd q$.</p>",
"secs": [
"app:thermalcond"
],
"secn": [
"B.3"
],
"figs": [
"fig:umklapp",
"fig:kappa"
]
},
{"id":"B.6b","t":"heat","ch":"B","chap":"Exam topics not done in class","sec":"<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Derivation of $\\kappa=\\frac13Cv\\ell$ [Q37]","k":"D","s":true,"q":"<p>Derive the kinetic formula $\\kappa=\\frac13Cv\\ell$ for a gas of phonons.</p>","a":"<p><b>(1) Picture.</b> Phonons move with speed $v$ and collide every $\\tau$ on average, with $\\ell=v\\tau$. At each collision a phonon takes the temperature of the place where it collides. The temperature decreases along $x$, and $u(T)$ is the thermal energy per unit volume.</p><p><b>(2) In 1D: who arrives at $x$?</b> Half of the phonons come from the left. Their last collision was at $x-v\\tau$, where it is hotter. The other half come from the right, from $x+v\\tau$, where it is colder. The energy current is the difference:</p><div class=\"dm\">$$ j=\\frac12v\\,u[T(x-v\\tau)]-\\frac12v\\,u[T(x+v\\tau)]. $$</div><p><b>(3) Expand.</b> $T$ changes little over one mean free path, so keep the first order:</p><div class=\"dm\">$$ j=-v^2\\tau\\,\\frac{\\dd u}{\\dd T}\\frac{\\dd T}{\\dd x}=-v^2\\tau\\,C\\,\\frac{\\dd T}{\\dd x},\\qquad C=\\frac{\\dd u}{\\dd T}. $$</div><p><b>(4) In 3D.</b> Only the $x$ component of the velocity carries heat along $x$. Replace $v^2$ with $\\avg{v_x^2}=\\frac13v^2$, since the three directions are equivalent.</p><p><b>(5) Result.</b> Compare with Fourier's law, $j=-\\kappa\\,\\dd T/\\dd x$:</p><div class=\"dm\">$$ \\kappa=\\frac13Cv^2\\tau=\\frac13Cv\\ell. $$</div><p><b>Number.</b> NaCl at 0&thinsp;°C has $C=1.88$&thinsp;J&thinsp;cm$^{-3}$K$^{-1}$ and $\\kappa=7$&thinsp;W&thinsp;m$^{-1}$K$^{-1}$. With $v\\approx5\\cdot10^3$&thinsp;m/s this gives $\\ell\\approx23$&thinsp;Å, only a few cells: at room temperature phonon–phonon collisions are very frequent (Kittel, Table 2 of Ch. 5).</p><p><b>What the formula hides.</b> $\\ell$ counts only the collisions that degrade the heat current: Umklapp processes, defects and boundaries. Normal processes do not (item B.8). All the temperature dependence of $\\kappa$ comes from $C(T)$ and $\\ell(T)$ (item B.9).</p>","o":{"intro":"","steps":["<p><b>Picture.</b> Phonons move with speed $v$ and collide every $\\tau$ on average, with $\\ell=v\\tau$. At each collision a phonon takes the temperature of the place where it collides. The temperature decreases along $x$, and $u(T)$ is the thermal energy per unit volume.</p>","<p><b>In 1D: who arrives at $x$?</b> Half of the phonons come from the left. Their last collision was at $x-v\\tau$, where it is hotter. The other half come from the right, from $x+v\\tau$, where it is colder. The energy current is the difference:</p><div class=\"dm\">$$ j=\\frac12v\\,u[T(x-v\\tau)]-\\frac12v\\,u[T(x+v\\tau)]. $$</div>","<p><b>Expand.</b> $T$ changes little over one mean free path, so keep the first order:</p><div class=\"dm\">$$ j=-v^2\\tau\\,\\frac{\\dd u}{\\dd T}\\frac{\\dd T}{\\dd x}=-v^2\\tau\\,C\\,\\frac{\\dd T}{\\dd x},\\qquad C=\\frac{\\dd u}{\\dd T}. $$</div>","<p><b>In 3D.</b> Only the $x$ component of the velocity carries heat along $x$. Replace $v^2$ with $\\avg{v_x^2}=\\frac13v^2$, since the three directions are equivalent.</p>","<p><b>Result.</b> Compare with Fourier's law, $j=-\\kappa\\,\\dd T/\\dd x$:</p><div class=\"dm\">$$ \\kappa=\\frac13Cv^2\\tau=\\frac13Cv\\ell. $$</div>"]},"secs":["app:thermalcond"],"secn":["B.3"],"figs":["fig:umklapp","fig:kappa"]},
{
"id": "B.7",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Thermal conductivity [Q35–Q39]",
"k": "S",
"s": true,
"q": "<p>[Q35] Why does a perfect harmonic crystal conduct heat infinitely well? What makes $\\kappa$ finite?</p>",
"a": "<p><b>Harmonic crystal.</b> In the harmonic approximation the normal modes are <em>exactly independent</em>, so phonons never collide with each other. A heat pulse travels at the speed of sound without ever being scattered. Then $\\ell=\\infty$, and $\\kappa=\\infty$.</p><p><b>What makes it finite.</b> Something must scatter phonons:</p><ul><li>crystal boundaries; </li><li>defects and impurities; </li><li>above all, <em>other phonons</em>, through the anharmonic terms of the potential [Q38]. </li></ul><p><b>Anharmonic coupling.</b> The cubic term of the potential, the same one that gives thermal expansion, couples the normal modes. It allows <b>three-phonon processes</b>: two phonons merge into one, or one splits into two.</p>",
"secs": [
"app:thermalcond"
],
"secn": [
"B.3"
],
"figs": [
"fig:umklapp",
"fig:kappa"
]
},
{
"id": "B.8",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Thermal conductivity [Q35–Q39]",
"k": "D",
"s": true,
"q": "<p>[Q39] Write the three-phonon conservation laws, and explain why normal processes give no resistance while Umklapp processes do.</p>",
"a": "<p><b>Conservation laws.</b> Energy is conserved, and crystal momentum is conserved up to a reciprocal-lattice vector (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>): </p><div class=\"dm\">$$ \\omega_1+\\omega_2=\\omega_3,\\qquad\\vq_1+\\vq_2=\\vq_3+\\vG. $$</div><p><b>Normal process, $\\vG=0$.</b></p><ul><li>The total phonon crystal momentum is unchanged. </li><li>The heat current is carried by the net phonon momentum (more phonons moving down the gradient than up), so it is not degraded. </li><li>Normal processes alone redistribute energy among phonons but produce <em>no</em> thermal resistance. </li></ul><p><b>Umklapp process, $\\vG\\ne0$</b> (<a class=\"xr\" href=\"#b/fig:umklapp\">Fig.&nbsp;B.2</a>).</p><ul><li>If $\\vq_1+\\vq_2$ falls outside the first Brillouin zone, it must be brought back by a $\\vG\\neq0$. “Umklapp” is German for “flipping over”. </li><li>The resulting phonon $\\vq_3$ points roughly <em>backwards</em>. </li><li>The net phonon momentum changes, so the heat current is degraded. </li></ul><p><b>Conclusion.</b> Only Umklapp processes (plus defects and boundaries) give a finite conductivity and bring the phonon gas back to equilibrium.</p><p><b>Analogy.</b> Electrons colliding among themselves with total momentum conserved would not give resistance either. Resistance needs something that can absorb momentum: here the lattice, through $\\hbar\\vG$.</p>",
"secs": [
"app:thermalcond"
],
"secn": [
"B.3"
],
"figs": [
"fig:umklapp",
"fig:kappa"
]
},
{
"id": "B.9",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Thermal conductivity [Q35–Q39]",
"k": "S",
"s": true,
"q": "<p>[Q36, Q37] Describe $\\kappa(T)$ of an insulating crystal in three regimes, and where the maximum is.</p>",
"a": "<p><b>Use</b> $\\kappa=\\frac13Cv\\ell$ and follow $C$ and $\\ell$ (<a class=\"xr\" href=\"#b/fig:kappa\">Fig.&nbsp;B.3</a>).</p><p><b>High $T$</b> ($T\\gtrsim\\Theta_D$).</p><ul><li>$C$ is constant (Dulong–Petit). </li><li>The number of phonons grows $\\propto T$, since $\\bar n\\approx\\kB T/\\hbar\\omega$. </li><li>So the Umklapp scattering rate grows $\\propto T$ and $\\ell\\propto1/T$. </li><li>Hence $\\kappa\\propto1/T$. </li></ul><p><b>Intermediate $T$.</b></p><ul><li>Umklapp needs $\\vq_1+\\vq_2$ outside the zone, so phonons with $q$ of the order of half the zone, with energy $\\sim\\kB\\Theta_D/2$. </li><li>Their number falls as $\\ee^{-\\Theta_D/2T}$. </li><li>So $\\ell$, and with it $\\kappa$, grow <em>exponentially</em> as $T$ decreases. </li></ul><p><b>Low $T$.</b></p><ul><li>Umklapp has died out, so $\\ell$ becomes as large as the sample and is limited by the boundaries (or defects): it is constant. </li><li>Then $\\kappa\\propto C\\propto T^3$. </li></ul><p><b>Maximum.</b> Between the $T^3$ rise and the exponential fall, $\\kappa(T)$ has a maximum at a few percent of $\\Theta_D$. Its height depends on sample size and purity: bigger, purer crystals have a higher maximum.</p><p><b>Example.</b> Diamond, with $\\Theta_D\\approx2000$&thinsp;K, is at only $T/\\Theta_D\\approx0.15$ at room temperature, so Umklapp is still weak and its phonons are fast. It conducts heat about five times better than copper.</p>",
"secs": [
"app:thermalcond"
],
"secn": [
"B.3"
],
"figs": [
"fig:kappa",
"fig:umklapp"
]
},
{
"id": "B.10",
"t": "heat",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a> Thermal conductivity [Q35–Q39]",
"k": "L",
"s": true,
"q": "<p>Thermal conductivity needs four results from earlier chapters. Which?</p>",
"a": "<ol><li><b>The specific heat $C(T)$</b>, with $T^3$ at low $T$ and $3n\\kB$ at high $T$ (<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a>). It enters $\\kappa=\\frac13Cv\\ell$ directly. </li><li><b>Phonon group velocities</b>, from the dispersion relations (<a class=\"xr\" href=\"#b/sec:monochain\">§10.3</a>). They are $\\approx v_s$ for the acoustic phonons that dominate. </li><li><b>Crystal momentum conserved up to $\\vG$</b> <a class=\"xr\" href=\"#b/eq:crystalmomentum\">(10.16)</a>, which gives the normal/Umklapp distinction. </li><li><b>The anharmonic terms</b> of the potential (<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a>), the only source of phonon–phonon collisions. </li></ol><p><b>Plus</b> the wave-packet picture (<a class=\"xr\" href=\"#b/sec:packets\">§9.4</a>), which justifies treating phonons as particles with a mean free path, and the Planck distribution for the number of phonons.</p>",
"secs": [
"app:thermalcond"
],
"secn": [
"B.3"
],
"figs": []
},
{
"id": "B.11",
"t": "sc",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:bcs\">§B.4</a> The assumptions of BCS [Q54]",
"k": "S",
"s": true,
"q": "<p>[Q54] State the four assumptions of the BCS theory.</p>",
"a": "<p><b>(1) An attractive interaction between electrons, mediated by phonons.</b></p><ul><li>An electron distorts the lattice, attracting the ions, and the distortion attracts a second electron. </li><li>Because the ions are slow, the attraction acts with a <em>delay</em>: the first electron is far away when the second arrives. So it can overcome the (screened) Coulomb repulsion. </li><li>It acts only between electrons within about $\\hbar\\omega_D$, a phonon energy, of the Fermi energy. </li></ul><p><b>(2) Cooper pairs</b> (Cooper, 1956).</p><ul><li>In the presence of a filled Fermi sea, two electrons above $\\EF$ with an <em>arbitrarily weak</em> attraction form a bound state. The Fermi sea blocks the states below, which makes binding always possible. </li><li>The pairing is between $\\vk\\uparrow$ and $-\\vk\\downarrow$: zero total momentum and zero total spin. </li><li>The size of a pair, the BCS coherence length $\\xi_0=\\hbar v_F/\\pi\\Delta\\sim100$–1000&thinsp;nm, is much larger than the distance between electrons. Pairs overlap strongly. </li></ul><p><b>(3) A coherent ground state.</b></p><ul><li>All pairs occupy the same state, described by a single wave function: the GL $\\psi$ near $\\Tc$. </li><li>In this state the occupation of the single-electron states near $\\EF$ is smeared over an energy $\\sim\\Delta$, even at $T=0$. </li></ul><p><b>(4) The energy gap.</b> Breaking a pair costs at least $2\\Delta$.</p>",
"secs": [
"app:bcs"
],
"secn": [
"B.4"
],
"figs": []
},
{
"id": "B.12",
"t": "sc",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:bcs\">§B.4</a> The assumptions of BCS [Q54]",
"k": "S",
"s": false,
"q": "<p>Give the BCS predictions for the gap and $\\Tc$, and list the successes and the limit.</p>",
"a": "<p><b>Predictions.</b> </p><div class=\"dm\">$$ 2\\Delta(0)=3.52\\,\\kB\\Tc,\\qquad\\Tc=1.14\\,\\Theta_D\\exp\\Bigl[-\\frac{1}{N(\\EF)V}\\Bigr], $$</div><p> where $N(\\EF)$ is the density of states at the Fermi level (per spin) and $V$ the strength of the attraction. Metals with strong electron–phonon coupling, which are bad conductors at room temperature, are the better superconductors.</p><p><b>Reading the $\\Tc$ formula.</b></p><ul><li>The prefactor $\\Theta_D$ sets the energy scale of the pairing, the phonon energy. </li><li>The exponential makes $\\Tc$ much smaller than $\\Theta_D$, since $N(\\EF)V$ is small. </li><li>This is why conventional $\\Tc$ are of a few kelvin. </li></ul><p><b>Successes.</b></p><ul><li>The gap and the exponential specific heat; the jump of $C$ at $\\Tc$. </li><li>The isotope effect: $\\Tc\\propto M^{-1/2}$, since $\\Theta_D\\propto M^{-1/2}$. </li><li>The London equation and the Meissner effect. </li><li>The coherence length. </li><li>Flux quantisation in units of $h/2e$. </li><li>(Gor'kov) the Ginzburg–Landau theory near $\\Tc$. </li></ul><p><b>Limit.</b> The phonon mechanism cannot explain the cuprates, with $\\Tc\\sim100$&thinsp;K.</p>",
"secs": [
"app:bcs"
],
"secn": [
"B.4"
],
"figs": []
},
{
"id": "B.13",
"t": "sc",
"ch": "B",
"chap": "Exam topics not done in class",
"sec": "<a class=\"xr\" href=\"#b/app:bcs\">§B.4</a> The assumptions of BCS [Q54]",
"k": "C",
"s": false,
"q": "<p>Why are metals with strong electron–phonon coupling bad conductors but good superconductors?</p>",
"a": "<p><b>The same interaction does two things.</b></p><ul><li><b>Normal state.</b> The electron–phonon interaction scatters electrons. This is the main source of resistivity at room temperature (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>). Strong coupling means a short $\\tau$, so a large $\\rho$. </li><li><b>Below $\\Tc$.</b> The same interaction provides the attraction $V$ that binds Cooper pairs. A larger $V$ in $\\exp[-1/N(\\EF)V]$ gives a higher $\\Tc$. </li></ul><p><b>Examples.</b> Pb and Nb are poor conductors but good superconductors. Cu, Ag and Au are excellent conductors but are not superconducting at all at accessible temperatures.</p><p><b>Link.</b> This is the coupling that Born–Oppenheimer neglects (<a class=\"xr\" href=\"#b/sec:BO\">§6.2</a>). It is small in the energy budget but decisive for both transport and superconductivity.</p>",
"secs": [
"app:bcs"
],
"secn": [
"B.4"
],
"figs": []
},
{
"id": "13.1",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Symmetry and periodicity",
"k": "L",
"s": true,
"q": "<p>Follow the consequences of translational symmetry from Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:lattice\">2</a> to Chapter&nbsp;<a class=\"xr\" href=\"#b/ch:thermal\">11</a>.</p>",
"a": "<p><b>The chain</b>, one link per step:</p><ol><li><b>The lattice as a symmetry.</b> The set of translations $\\mathcal T$ that leave the crystal unchanged (<a class=\"xr\" href=\"#b/sec:bravais\">§2.2</a>). </li><li><b>Periodic observables.</b> $n(\\vr)$ and $V(\\vr)$ are invariant under $\\mathcal T$, so they are Fourier series on the reciprocal lattice, $\\ee^{\\ii\\vG\\cdot\\vR}=1$ (<a class=\"xr\" href=\"#b/sec:rl3d\">§3.3</a>). </li><li><b>Diffraction.</b> The scattered amplitude is a sum of phases over $\\vR$, non-zero only for $\\vk'-\\vk=\\vG$ (<a class=\"xr\" href=\"#b/sec:laue\">§4.2</a>). </li><li><b>Bloch.</b> The translation operators commute with $\\Ham$, so the eigenstates pick up a phase $\\ee^{\\ii\\vk\\cdot\\vR}$ (<a class=\"xr\" href=\"#b/sec:blochproof\">§7.3</a>). </li><li><b>Bands.</b> $\\vk$ is defined modulo $\\vG$, so the 1BZ is enough, and one cell per $\\vk$ gives the band index (<a class=\"xr\" href=\"#b/sec:blochconseq\">§7.5</a>). </li><li><b>Lattice waves.</b> The same argument for vibrations gives $\\omega(\\vq+\\vG)=\\omega(\\vq)$ and $3n$ branches (<a class=\"xr\" href=\"#b/sec:latticeeqs\">§10.2</a>). </li><li><b>Counting.</b> Born–von Karman gives $N$ states per band or branch (<a class=\"xr\" href=\"#b/sec:bvk\">§7.4</a>, <a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a>). </li><li><b>Conservation.</b> The symmetry is discrete, so crystal momentum is conserved only up to $\\hbar\\vG$ (<a class=\"xr\" href=\"#b/sec:crystalmomentum\">§10.6</a>). </li><li><b>Transport of heat.</b> Umklapp processes, with $\\vG\\ne0$, are what make $\\kappa$ finite (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>). </li></ol><p><b>One sentence.</b> Everything in a crystal is labelled by a wave vector inside one Brillouin zone, and every conservation law holds only up to a $\\vG$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.2",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Symmetry and periodicity",
"k": "L",
"s": true,
"q": "<p>The Bragg plane $\\vk\\cdot\\hat\\vG=|\\vG|/2$ appears for three kinds of waves. Say what happens to each there.</p>",
"a": "<p><b>The plane.</b> The perpendicular bisector of $0$ and $\\vG$ in reciprocal space, where $|\\vk|=|\\vk-\\vG|$. The faces of the Brillouin zones are Bragg planes.</p><p><b>X-rays and neutrons</b> (<a class=\"xr\" href=\"#b/sec:braggplanes\">§4.3</a>). A wave whose $\\vk$ ends on a Bragg plane is diffracted elastically into $\\vk-\\vG$: a Bragg peak.</p><p><b>Electrons</b> (<a class=\"xr\" href=\"#b/sec:nfe\">§8.2</a>).</p><ul><li>The states $\\vk$ and $\\vk-\\vG$ are degenerate, and the potential $V_{\\vG}$ mixes them. </li><li>The result is two standing waves, $\\cos$ (charge on the ions) and $\\sin$ (charge between them). </li><li>A gap $2|V_{\\vG}|$ opens, and the band has zero slope perpendicular to the plane. </li></ul><p><b>Phonons</b> (<a class=\"xr\" href=\"#b/sec:monochain\">§10.3</a>, <a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a>).</p><ul><li>At the zone edge: standing waves (neighbours in antiphase) with zero group velocity. </li><li>In the monoatomic chain this is the maximum of $\\omega$. </li><li>In the diatomic chain it is where the gap between acoustic and optical branches opens, with only one kind of atom moving on each branch. </li></ul><p><b>Common root.</b> A wave of wavelength $2d$ is reflected straight back by a periodic structure of period $d$.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.3",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Symmetry and periodicity",
"k": "L",
"s": false,
"q": "<p>“Doubling the cell” folds the dispersion in two places of the book. Where, and what opens a gap?</p>",
"a": "<p><b>1. The diatomic chain with $m=M$</b> (<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a>). Choosing a cell of two identical atoms gives two branches, which are just the monoatomic curve (spacing $a/2$) folded into a zone half as wide. The branches touch at the new zone edge. A <em>mass difference</em> $m\\ne M$ makes the two atoms of the cell truly different and opens a gap there.</p><p><b>2. The Peierls instability</b> (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>). In a half-filled chain, pairing the atoms doubles the period. The zone halves, and a gap opens exactly at $\\kF=\\pi/2a$, the new zone edge. The occupied states go down, so the distortion pays.</p><p><b>3. The empty lattice</b> (<a class=\"xr\" href=\"#b/sec:emptylattice\">§8.1</a>). Here the folding is purely formal: no gap at the crossings until a real potential, $V_G\\ne0$, mixes the degenerate waves.</p><p><b>Lesson.</b> Folding alone changes nothing physical. A gap opens only when something actually distinguishes the two halves of the new cell (masses, positions, potential).</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.4",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "The approximations and where they break",
"k": "L",
"s": true,
"q": "<p>For each approximation of the course, say what it explains and which phenomenon needs it to be abandoned.</p>",
"a": "<table class=\"dt\"><tr><th>Approximation</th><th>Explains</th><th>Fails for</th></tr><tr><td>Born–Oppenheimer</td><td>bands and phonons, separately</td><td>electron–phonon coupling: resistivity $\\propto T$, superconductivity</td></tr><tr><td>Harmonic</td><td>phonons, $C_V$, dispersion</td><td>thermal expansion, thermal conductivity, phonon lifetimes</td></tr><tr><td>Independent electrons (mean field)</td><td>bands, metals vs insulators, Fermi surface</td><td>correlation: Mott insulators, superconductivity, the jellium pathology</td></tr><tr><td>Semiclassical, one band</td><td>$m^*$, holes, Bloch oscillations, Ohm</td><td>strong fields (Zener tunnelling), nanostructures</td></tr><tr><td>Kinematic diffraction</td><td>X-rays, neutrons</td><td>electrons (multiple scattering)</td></tr><tr><td>Relaxation time</td><td>Ohm's law, $\\sigma=ne^2\\tau/m^*$</td><td>detailed collision physics (a crude term)</td></tr><tr><td>Classical ions</td><td>lattice dynamics with Newton</td><td>light atoms at low $T$; energy must be quantised anyway</td></tr></table><p><b>How to use it at the exam.</b> Every answer should name the approximation it relies on and, in one sentence, where it fails. It is the “chain of approximations” of Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:intro\">1</a>, now with its limits.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.5",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Statistics in the solid",
"k": "L",
"s": true,
"q": "<p>Electrons are fermions, phonons are bosons. List four consequences of each statistics in the book.</p>",
"a": "<p><b>Fermions</b> (Fermi–Dirac, with $T\\ll T_F$).</p><ol><li>Bands are filled up to $\\EF$, two electrons per $\\vk$. This decides metals and insulators (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>). </li><li>Only electrons within $\\kB T$ of $\\EF$ can be excited, which gives $C_{\\mathrm{el}}=\\gamma T$, about 1% of Dulong–Petit (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>). </li><li>Only Fermi-surface electrons carry the extra current (<a class=\"xr\" href=\"#b/sec:ohm\">§9.10</a>). Electron–electron scattering is suppressed by Pauli. </li><li>Degeneracy pressure, an effective repulsion <a class=\"xr\" href=\"#b/eq:quantumgas\">(5.25)</a>. In Hartree–Fock, the exchange hole (<a class=\"xr\" href=\"#b/sec:hf\">§6.7</a>). </li></ol><p><b>Bosons</b> (phonons, with $\\mu=0$).</p><ol><li>The Planck mean energy $\\hbar\\omega/(\\ee^{\\hbar\\omega/\\kB T}-1)$ (<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a>). </li><li>Frozen modes, so $C\\to0$; the $T^3$ law, like Stefan–Boltzmann. </li><li>The number of phonons is $\\propto T$ at high $T$, hence $\\rho_{\\mathrm{ph}}\\propto T$ and $\\kappa\\propto1/T$. </li><li>Cooper pairs (spin 0) behave like bosons in one state: the macroscopic $\\psi$ (<a class=\"xr\" href=\"#b/sec:bcs\">§12.15</a>). </li></ol>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.6",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Statistics in the solid",
"k": "L",
"s": false,
"q": "<p>Exponentials $\\ee^{-E/\\kB T}$ appear in at least four places: say where and what $E$ is each time.</p>",
"a": "<ol><li><b>The Gibbs factor itself</b> (<a class=\"xr\" href=\"#b/sec:gibbs\">§5.7</a>): $E=E_n$, the energy of a state of the whole system. </li><li><b>Any frozen mode</b> (<a class=\"xr\" href=\"#b/sec:generalC\">§11.3</a>): $E=\\hbar\\omega\\gg\\kB T$. In particular the Einstein $C_V$ at low $T$, with $E=\\hbar\\omega_E$ (<a class=\"xr\" href=\"#b/app:einstein\">§B.2</a>). </li><li><b>The Umklapp rate</b> (<a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>): $E\\approx\\kB\\Theta_D/2$, the energy of a phonon with $q$ of half the zone. It gives the exponential rise of $\\kappa$ on cooling. </li><li><b>Superconducting $C_{\\mathrm{el}}$</b> (<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a>): $E=\\Delta$, the gap. </li></ol><p><b>Common meaning.</b> Whenever the lowest excitation costs a finite energy $E\\gg\\kB T$, its population, and every quantity it controls, is $\\propto\\ee^{-E/\\kB T}$. An exponential in an experiment reveals a gap.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.7",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Statistics in the solid",
"k": "L",
"s": true,
"q": "<p>Collect the power laws in $T$ of the book, with their reason.</p>",
"a": "<ul><li>$C_{\\mathrm{ph}}\\propto T^3$ (and $\\propto T^d$ in $d$ dimensions): the active modes fill a sphere of radius $\\kB T/\\hbar v_s$. </li><li>$C_{\\mathrm{el}}=\\gamma T$: the electrons within $\\kB T$ of $\\EF$, each gaining $\\kB T$. </li><li>$\\rho_{\\mathrm{ph}}\\propto T$ at high $T$ (number of phonons $\\propto T$) and $\\propto T^5$ at low $T$. </li><li>$\\kappa\\propto T^3$ at low $T$ (boundary-limited, so it follows $C$) and $\\propto1/T$ at high $T$ ($\\ell\\propto1/T$). </li><li>Thermal expansion $\\avg x=3c\\kB T/4b^2\\propto T$: the asymmetry of the potential. </li><li>Order parameter $\\eta\\propto(\\Tc-T)^{1/2}$ (Landau). </li><li>$B_c\\approx B_c(0)[1-(T/\\Tc)^2]$ (empirical). </li><li>$\\xi,\\lambda\\propto|T-\\Tc|^{-1/2}$ (GL), and $\\kappa=\\lambda/\\xi$ nearly constant. </li><li>$\\lambda_{\\mathrm{th}}\\propto T^{-1/2}$, so quantum effects grow on cooling. </li><li>The Landau specific heat jumps at $\\Tc$ (a step, not a power). </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.8",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Mass, velocity and waves",
"k": "L",
"s": false,
"q": "<p>“Mass” means at least four different things in the book. Which?</p>",
"a": "<ol><li><b>Band effective mass</b> $1/m^*=\\hbar^{-2}\\dd^2E/\\dd k^2$ (<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a>). It is the response to an external force. Negative near the top of a band, small near small gaps, large in narrow bands. Measured by cyclotron resonance. </li><li><b>Thermal effective mass</b>, from the measured $\\gamma$ compared with the free-electron value (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>). Huge in heavy fermions, about $1000\\,m$. </li><li><b>“Massive” and “massless” excitations</b>, defined by the dispersion near $q=0$. Optical phonons start at finite $\\omega$ (massive); acoustic ones have $\\omega=v_sq$ (massless) (<a class=\"xr\" href=\"#b/sec:LT\">§10.5</a>). The same for the amplitude and phase modes of $\\psi$. </li><li><b>The photon mass</b> $\\hbar/\\lambda c$ inside a superconductor, which is the Meissner effect (<a class=\"xr\" href=\"#b/sec:goldstone\">§12.14</a>). </li><li><b>The pair mass</b> $m_s=2m$ in Ginzburg–Landau. </li></ol><p><b>Plus</b> the ionic mass $M$, which sets $\\lambda_{\\mathrm{th}}$, the Born–Oppenheimer ratio, $\\omega\\propto M^{-1/2}$ and the isotope effect.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.9",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Mass, velocity and waves",
"k": "L",
"s": true,
"q": "<p>Group velocity: give its formula for electrons and phonons, and say where it vanishes and what follows.</p>",
"a": "<p><b>Formulas.</b> Electrons $\\vv=\\frac1\\hbar\\nabla_{\\vk}E$ <a class=\"xr\" href=\"#b/eq:velocity\">(7.10)</a>. Phonons $\\vv=\\nabla_{\\vq}\\omega$. Both are the velocity of a wave packet.</p><p><b>Where it vanishes.</b> At zone edges, where there are standing waves from Bragg reflection, and at band extrema.</p><p><b>What follows.</b></p><ul><li><b>Van Hove singularities</b> in the DOS, since $g\\propto1/|\\nabla E|$ or $1/|\\nabla\\omega|$ (<a class=\"xr\" href=\"#b/sec:dos\">§8.8</a>, <a class=\"xr\" href=\"#b/sec:phonondos\">§10.8</a>). </li><li><b>The Fermi surface</b> meets a zone face at right angles, at least where the face is a mirror plane (<a class=\"xr\" href=\"#b/sec:fermisurface\">§8.7</a>). </li><li><b>Bloch oscillations:</b> the electron turns back at the zone edge, where $v=0$ (<a class=\"xr\" href=\"#b/sec:blochosc\">§9.7</a>). </li><li><b>Effective mass</b> $\\to\\infty$ at the inflection point of $E(k)$, where the velocity is maximum. </li></ul>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.10",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Scales: say the numbers",
"k": "C",
"s": true,
"q": "<p>Energies: give the order of magnitude of each, with an example.</p>",
"a": "<table class=\"dt\"><tr><td>Bonds</td><td>a few eV per atom</td></tr><tr><td>Band widths, $\\EF$</td><td>eV (Na 3.2, Cu 7.0&thinsp;eV)</td></tr><tr><td>Band gaps</td><td>Si 1.1, diamond 5.5&thinsp;eV</td></tr><tr><td>Work function</td><td>4–5&thinsp;eV</td></tr><tr><td>$\\kB T$ at 300&thinsp;K</td><td>25&thinsp;meV</td></tr><tr><td>Phonons</td><td>10–100&thinsp;meV (diamond optical 165&thinsp;meV)</td></tr><tr><td>Thermal neutrons</td><td>0.03–0.08&thinsp;eV</td></tr><tr><td>Probes at 1&thinsp;Å</td><td>X-rays 12.4&thinsp;keV, electrons 150&thinsp;eV, neutrons 82&thinsp;meV</td></tr><tr><td>Superconducting gap</td><td>meV ($2\\Delta$: Nb 3, Pb 2.7, Al 0.34&thinsp;meV)</td></tr></table><p><b>Ordering to remember.</b> gap $\\ll\\kB T_{\\mathrm{room}}\\sim$ phonons $\\ll$ bands and bonds. This is why phonons are partly frozen at room $T$, electrons are fully degenerate, and superconductivity needs cryogenics.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.11",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Scales: say the numbers",
"k": "C",
"s": true,
"q": "<p>Lengths: give each with its value.</p>",
"a": "<table class=\"dt\"><tr><td>Lattice parameter</td><td>2–5&thinsp;Å</td></tr><tr><td>Ion thermal wavelength</td><td>0.3&thinsp;Å (Na, 300&thinsp;K)</td></tr><tr><td>Electron wavelength</td><td>$\\sim a$ (10&thinsp;eV: 3.9&thinsp;Å)</td></tr><tr><td>Fermi wave vector</td><td>Na: $\\kF=0.92$&thinsp;Å$^{-1}$</td></tr><tr><td>Mean free path in Cu</td><td>$\\approx400$&thinsp;Å, $\\sim150$ spacings</td></tr><tr><td>London depth</td><td>10–100&thinsp;nm (Al 16, Pb 37, Nb 39&thinsp;nm)</td></tr><tr><td>Coherence length</td><td>Al 1600&thinsp;nm; alloys a few nm (3&thinsp;nm $\\to$ $B_{c2}\\approx37$&thinsp;T)</td></tr><tr><td>Bloch-oscillation amplitude</td><td>$W/eE\\approx10\\,\\mu$m</td></tr><tr><td>ARPES escape depth</td><td>a few Å</td></tr></table>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.12",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Scales: say the numbers",
"k": "C",
"s": true,
"q": "<p>Times and temperatures: give each with its value.</p>",
"a": "<table class=\"dt\"><tr><td>Collision time, Cu at 300&thinsp;K</td><td>$2.5\\cdot10^{-14}$&thinsp;s</td></tr><tr><td>Time to reach the zone edge, $10^5$&thinsp;V/m</td><td>$\\sim10^{-10}$&thinsp;s</td></tr><tr><td>Phonon frequencies</td><td>$\\sim10^{13}$&thinsp;Hz (THz)</td></tr><tr><td>$T_F$</td><td>$\\sim5\\cdot10^4$&thinsp;K</td></tr><tr><td>$\\Theta_D$</td><td>Pb 105, Cu 343, Si 645, diamond 2230&thinsp;K</td></tr><tr><td>$\\Tc$</td><td>Al 1.2, Pb 7.2, Nb 9.3, Nb$_3$Sn 18, YBCO 92&thinsp;K</td></tr><tr><td>Crossover $\\gamma T=AT^3$</td><td>a few K (Cu $\\approx4$&thinsp;K)</td></tr></table><p><b>The key comparison of transport.</b> $\\tau\\sim10^{-14}$&thinsp;s $\\ll10^{-10}$&thinsp;s, which is why there are no Bloch oscillations but there is Ohm's law.</p>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.13",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Experiments: what measures what",
"k": "L",
"s": true,
"q": "<p>For each experiment, say what quantity of the theory it measures and which chapter explains it.</p>",
"a": "<table class=\"dt\"><tr><th>Experiment</th><th>Measures</th></tr><tr><td>X-ray diffraction</td><td>the reciprocal lattice (positions) and $|S_{\\vG}|^2$, so the electron density (Ch.&nbsp;<a class=\"xr\" href=\"#b/ch:diffraction\">4</a>)</td></tr><tr><td>Inelastic neutron scattering</td><td>$\\omega_s(\\vq)$, point by point (<a class=\"xr\" href=\"#b/sec:neutrons\">§10.7</a>)</td></tr><tr><td>Infrared absorption</td><td>optical phonons at $q\\approx0$ (<a class=\"xr\" href=\"#b/sec:diatomic\">§10.4</a>)</td></tr><tr><td>Photoemission / ARPES</td><td>occupied DOS and $E(\\vk)$, the work function (<a class=\"xr\" href=\"#b/sec:photoemission\">§8.9</a>)</td></tr><tr><td>Cyclotron resonance</td><td>$m^*$ (<a class=\"xr\" href=\"#b/sec:effmass\">§9.6</a>)</td></tr><tr><td>Low-$T$ specific heat</td><td>$\\gamma$, hence $g(\\EF)$, and $\\Theta_D$ (<a class=\"xr\" href=\"#b/sec:electronicC\">§11.7</a>)</td></tr><tr><td>Resistivity $\\rho(T)$</td><td>$\\tau$; residual vs phonon parts, Matthiessen (<a class=\"xr\" href=\"#b/sec:scattering\">§9.11</a>)</td></tr><tr><td>Microwave absorption, $C_{\\mathrm{el}}$ below $\\Tc$</td><td>the gap $2\\Delta$ (<a class=\"xr\" href=\"#b/sec:scgap\">§12.4</a>)</td></tr><tr><td>Flux in a superconducting ring</td><td>the charge $2e$ of the carriers (<a class=\"xr\" href=\"#b/sec:fluxquant\">§12.13</a>)</td></tr><tr><td>Magnetometer at $\\Tc$</td><td>the Meissner effect (<a class=\"xr\" href=\"#b/sec:meissner\">§12.2</a>)</td></tr><tr><td>Electron double slit with solenoid</td><td>the physical role of $\\vA$ (<a class=\"xr\" href=\"#b/sec:ab\">§12.12</a>)</td></tr></table>",
"secs": [],
"secn": [],
"figs": []
},
{
"id": "13.14",
"t": "threads",
"ch": "13",
"chap": "Threads through the whole book",
"sec": "Experiments: what measures what",
"k": "L",
"s": false,
"q": "<p>One property, three chapters: explain why diamond is special in each.</p>",
"a": "<p><b>The root.</b> Light atoms (carbon) with strong covalent bonds: small $M$, large $K$.</p><p><b>Bands</b> (<a class=\"xr\" href=\"#b/sec:filling\">§8.6</a>). It is an insulator with a 5.5&thinsp;eV gap: full bands with four valence electrons per atom and two atoms per cell.</p><p><b>Vibrations and specific heat</b> (<a class=\"xr\" href=\"#b/sec:debye\">§11.6</a>). $\\omega\\propto\\sqrt{K/M}$ is high: the optical phonon is at 165&thinsp;meV and $\\Theta_D\\approx2000$&thinsp;K. Room temperature is the low-$T$ regime, $C_V\\approx6$&thinsp;J&thinsp;mol$^{-1}$K$^{-1}$, a quarter of $3R$. Diamond was the first material where Dulong–Petit was seen to fail.</p><p><b>Heat transport</b> (<a class=\"xr\" href=\"#b/sec:expansion\">§11.8</a>, aside; <a class=\"xr\" href=\"#b/app:thermalcond\">§B.3</a>). It is the best conductor of heat at room temperature, about five times copper. Its phonons are fast, and Umklapp processes are still rare at $T/\\Theta_D\\approx0.15$. A diamond feels cold to the touch, which jewellers use to tell it from glass.</p><p><b>Structure.</b> fcc with a two-atom basis at $0$ and $\\frac a4(1,1,1)$, so it is not a Bravais lattice.</p>",
"secs": [],
"secn": [],
"figs": []
}
],
"figs": {
"fig:potential": {
"n": "1.1",
"file": "ch1_potential.svg",
"cap": "Energy of a pair of atoms versus their distance. Near the equilibrium distance $a$ the curve is close to a parabola (harmonic approximation, dashed).",
"sec": "1.3"
},
"fig:nacl": {
"n": "2.1",
"file": "ch2_nacl.svg",
"cap": "A plane of NaCl. The lattice points (+) are a square lattice; the basis attached to each point is a pair Cl, Na.",
"sec": "2.1"
},
"fig:ws": {
"n": "2.2",
"file": "ch2_wigner_seitz.svg",
"cap": "Wigner–Seitz construction. The dashed lines are perpendicular bisectors of the segments joining a point to its neighbours; the enclosed region (green) is the WS cell. Square lattice $\\to$ square; centred rectangular $\\to$ irregular hexagon; hexagonal $\\to$ regular hexagon.",
"sec": "2.3"
},
"fig:bravais2d": {
"n": "2.3",
"file": "ch2_bravais2d.svg",
"cap": "The five 2D Bravais lattices, with a choice of primitive vectors (orange) and primitive cell (blue). For the centred rectangular lattice the dashed rectangle is the conventional cell, with two points.",
"sec": "2.5"
},
"fig:honeycomb": {
"n": "2.4",
"file": "ch2_honeycomb.svg",
"cap": "Graphene: a hexagonal lattice (A sites, primitive vectors $\\va_1,\\va_2$) with a two-atom basis (A and B).",
"sec": "2.5"
},
"fig:restriction": {
"n": "2.5",
"file": "ch2_restriction.svg",
"cap": "Proof of the crystallographic restriction: rotating B about A and A about B must produce lattice points A$'$, B$'$ whose distance is a multiple of $a$.",
"sec": "2.6"
},
"fig:cubic": {
"n": "2.6",
"file": "ch2_cubic.svg",
"cap": "Conventional cubic cells with a choice of primitive vectors (orange). In bcc the extra point is at the body centre; in fcc at the six face centres (blue).",
"sec": "2.8"
},
"fig:fourier": {
"n": "3.1",
"file": "ch3_fourier.svg",
"cap": "Left: a square wave of period $a$ rebuilt from harmonics of wavelength $a, a/3, a/5,\\dots$ Right: only waves that fit the period give a non-zero coefficient.",
"sec": "3.1"
},
"fig:rl1d": {
"n": "3.2",
"file": "ch3_rl1d.svg",
"cap": "The 1D reciprocal lattice and its first Brillouin zone.",
"sec": "3.2"
},
"fig:rlexamples": {
"n": "3.3",
"file": "ch3_rl_examples.svg",
"cap": "Direct and reciprocal lattices (reciprocal ones on a different scale). The long side of the rectangle becomes the short one. The reciprocal of a hexagonal lattice is hexagonal, rotated by $30^\\circ$, and its 1BZ is a hexagon.",
"sec": "3.5"
},
"fig:miller": {
"n": "3.4",
"file": "ch3_miller.svg",
"cap": "Families of lattice lines in a square lattice and the corresponding shortest reciprocal-lattice vectors. Higher indices: closer planes, fewer points per plane.",
"sec": "3.6"
},
"fig:probes": {
"n": "4.1",
"file": "ch4_probes.svg",
"cap": "Energy needed for a given wavelength. At $\\lambda = 1$&thinsp;Å: photons 12.4&thinsp;keV (X-rays), electrons 150&thinsp;eV, neutrons 0.08&thinsp;eV.",
"sec": "4.1"
},
"fig:path": {
"n": "4.2",
"file": "ch4_path.svg",
"cap": "Two scatterers. The ray via $\\mathbf d$ travels $-\\mathbf d\\cdot\\hat{\\mathbf n}$ less on the way in and $\\mathbf d\\cdot\\hat{\\mathbf n}'$ more on the way out.",
"sec": "4.2"
},
"fig:laue": {
"n": "4.3",
"file": "ch4_laue_bragg.svg",
"cap": "Left: the von Laue condition; $\\vk$ and $\\vk'$ have equal length and make the same angle $\\theta$ with the plane perpendicular to $\\vG$, so $|\\vG| = 2k\\sin\\theta$. Right: Bragg's picture of reflecting planes.",
"sec": "4.4"
},
"fig:powder": {
"n": "4.4",
"file": "ch4_powder.svg",
"cap": "Simulated powder patterns (intensity $\\propto|S|^2$). Grey labels: reflections forbidden by the structure factor.",
"sec": "4.5"
},
"fig:liouville": {
"n": "5.1",
"file": "ch5_liouville.png",
"cap": "A cloud of pendulums with slightly different initial conditions, followed in phase space (numerical solution of $\\ddot q = -\\sin q$). The cloud is stretched because the period depends on the amplitude, but its area does not change.",
"sec": "5.3"
},
"fig:energypeak": {
"n": "5.2",
"file": "ch5_energy_peak.svg",
"cap": "Energy distribution of a system in a heat bath: a rapidly growing number of states times a rapidly decaying Gibbs factor gives a sharp peak.",
"sec": "5.7"
},
"fig:distributions": {
"n": "5.3",
"file": "ch5_distributions.svg",
"cap": "Left: the three distributions; they coincide for $x\\gg1$; Bose–Einstein diverges as $\\varepsilon\\to\\mu$. Right: Fermi–Dirac at several temperatures: a step at $\\EF$ at $T=0$, smoothed over a few $\\kB T$ at $T&gt;0$. For electrons in a metal at room temperature $\\kB T/\\EF\\approx0.005$.",
"sec": "5.11"
},
"fig:jellium": {
"n": "6.1",
"file": "ch6_jellium.svg",
"cap": "Left: the function $F(y)$, from 2 at $y=0$ to 1 at $y=1$ (with infinite slope there). Right: free-electron energy, exchange term and their sum (the strength of exchange is chosen for illustration).",
"sec": "6.8"
},
"fig:blochwave": {
"n": "7.1",
"file": "ch7_blochwave.svg",
"cap": "A Bloch wave (real part): the periodic function $u_k(x)$ (top) times the plane wave $\\ee^{\\ii kx}$ (middle) gives $\\psi_k$ (bottom).",
"sec": "7.2"
},
"fig:emptylattice": {
"n": "8.1",
"file": "ch8_emptylattice.svg",
"cap": "Free electrons with an empty lattice: one parabola, its replicas shifted by $2\\pi/a$, and the reduced zone scheme (all branches folded into the 1BZ).",
"sec": "8.1"
},
"fig:standing": {
"n": "8.2",
"file": "ch8_standing.svg",
"cap": "The two standing waves at $k = \\pi/a$. $|\\psi_-|^2$ is concentrated on the ions (low potential energy), $|\\psi_+|^2$ between them (high potential energy).",
"sec": "8.2"
},
"fig:nfe": {
"n": "8.3",
"file": "ch8_nfe.svg",
"cap": "Bands from the central equation solved numerically (1D potential with $V_{G_1}$ and $V_{G_2}$, 15 plane waves). Dashed: free electrons. Gaps open at $k = n\\pi/a$; in the reduced scheme they appear at the zone edge and at $k=0$.",
"sec": "8.2"
},
"fig:tb": {
"n": "8.4",
"file": "ch8_tb.svg",
"cap": "Left: the 1D tight-binding band. Right: as atoms approach, overlaps grow and each atomic level broadens into a band; outer (more extended) orbitals broaden first.",
"sec": "8.4"
},
"fig:tbfcc": {
"n": "8.5",
"file": "ch8_tbfcc.svg",
"cap": "Left: the fcc $s$ band <a class=\"xr\" href=\"#b/eq:tbfcc\">(8.15)</a> along a path through the high-symmetry points of the Brillouin zone. Right: the two directions computed above; along $[110]$ the zone boundary is crossed (at K) with non-zero slope.",
"sec": "8.4"
},
"fig:bandvelocity": {
"n": "8.6",
"file": "ch8_velocity.svg",
"cap": "Velocity in the lowest nearly-free-electron band: free-electron-like in the middle of the zone, zero at the edge.",
"sec": "8.5"
},
"fig:filling": {
"n": "8.7",
"file": "ch8_filling.svg",
"cap": "Band filling. In 3D the bands along different directions can overlap in energy, so two electrons per atom can still give a metal.",
"sec": "8.6"
},
"fig:fermi": {
"n": "8.8",
"file": "ch8_fermi.svg",
"cap": "Left: free-electron Fermi circles in the square 1BZ for 1 and 2 electrons per atom. Centre: successive Brillouin zones of the square lattice (all have the same area). Right: constant-energy lines of a 2D band meeting the zone edges at right angles.",
"sec": "8.7"
},
"fig:dos": {
"n": "8.9",
"file": "ch8_dos.svg",
"cap": "Free-electron density of states in 1, 2, 3 dimensions (shaded: occupied at $T=0$), and that of a 1D tight-binding band, with van Hove singularities at both edges.",
"sec": "8.8"
},
"fig:cuag": {
"n": "8.10",
"file": "ch8_cuag.svg",
"cap": "Schematic occupied density of states of Cu and Ag: a free-electron-like $sp$ band plus a narrow $d$ band.",
"sec": "8.9"
},
"fig:arpes": {
"n": "8.11",
"file": "ch8_arpes.svg",
"cap": "ARPES. Left: conservation of $k_\\parallel$ at the surface. Centre: inelastic mean free path of electrons in solids versus kinetic energy (empirical curve). Right: energy balance.",
"sec": "8.9"
},
"fig:packet": {
"n": "9.1",
"file": "ch9_packet.svg",
"cap": "A Bloch wave packet spans many cells. The rapidly varying periodic force averages to zero over the packet; only the slowly varying external force survives.",
"sec": "9.4"
},
"fig:cosband": {
"n": "9.2",
"file": "ch9_cosband.svg",
"cap": "Left: for a cosine band, the energy, the velocity and the inverse effective mass. Right: under a constant field $k$ moves uniformly and re-enters the zone, while $v$ and $x$ oscillate: Bloch oscillations.",
"sec": "9.6"
},
"fig:shifted": {
"n": "9.3",
"file": "ch9_shifted.svg",
"cap": "The shifted Fermi distribution. Left: in 1D at $T=0$ there are now more electrons with $k&lt;0$ than with $k&gt;0$. Right: in 2D or 3D the Fermi circle (sphere) is shifted; only states near the Fermi surface change occupation.",
"sec": "9.10"
},
"fig:chain": {
"n": "10.1",
"file": "ch10_chain.svg",
"cap": "Left: dispersion relation of the chain of equal atoms; dashed, the linear (sound) approximation. Centre and right: snapshots of the displacements for a long wavelength and at the zone edge.",
"sec": "10.3"
},
"fig:aliasing": {
"n": "10.2",
"file": "ch10_aliasing.svg",
"cap": "The waves $q$ and $q+2\\pi/a$ take the same values on every atom: they describe the same oscillation.",
"sec": "10.3"
},
"fig:diatomic": {
"n": "10.3",
"file": "ch10_diatomic.svg",
"cap": "Left: acoustic and optical branches for $M = 2m$, with the gap at the zone edge. Centre: for $m = M$ the gap closes and the two branches are the curve of the monoatomic chain (spacing $a/2$, thin line) folded into the smaller zone. Right: displacement patterns of the two kinds of mode at long wavelength.",
"sec": "10.4"
},
"fig:LT": {
"n": "10.4",
"file": "ch10_LT.svg",
"cap": "Schematic 3D dispersion relations. Left and centre: a cubic crystal with one atom per cell (like Al) along two directions. Right: two atoms per cell (like NaCl), 3 acoustic + 3 optical branches.",
"sec": "10.5"
},
"fig:neutrons": {
"n": "10.5",
"file": "ch10_neutrons.svg",
"cap": "Left: triple-axis spectrometer. Centre: in a scan the energy and momentum transfer move along a curve fixed by the neutron kinematics ($E' = p'^2/2m_n$); wherever it crosses a phonon branch, a one-phonon process is possible. Right: the measured spectrum, one-phonon peaks on a multiphonon background.",
"sec": "10.7"
},
"fig:phonondos": {
"n": "10.6",
"file": "ch10_dos.svg",
"cap": "Left: exact density of states of the monoatomic chain, constant at low frequency and divergent at the zone edge. Right: a 3D lattice model (computed numerically) compared with the Debye approximation $g\\propto\\omega^2$ used in §<a class=\"xr\" href=\"#b/sec:debye\">11.6</a>.",
"sec": "10.8"
},
"fig:onemode": {
"n": "11.1",
"file": "ch11_onemode.svg",
"cap": "Specific heat of one mode, in units of $\\kB$, versus $\\kB T/\\hbar\\omega$: classical value 1 at high temperature, frozen at low temperature.",
"sec": "11.3"
},
"fig:debye": {
"n": "11.2",
"file": "ch11_debye.svg",
"cap": "Left: Debye specific heat (the Einstein model, Appendix&nbsp;<a class=\"xr\" href=\"#b/app:einstein\">B.2</a>, for comparison). Centre (log scale): at low $T$ Debye gives $T^3$, Einstein an exponential. Right: the low-temperature power equals the dimensionality.",
"sec": "11.6"
},
"fig:CoverT": {
"n": "11.3",
"file": "ch11_CoverT.svg",
"cap": "Low-temperature specific heat of potassium plotted as $C/T$ versus $T^2$ (values from Kittel): intercept $\\gamma$ from the electrons, slope from the phonons.",
"sec": "11.7"
},
"fig:expansion": {
"n": "11.4",
"file": "ch11_expansion.svg",
"cap": "Left: real and harmonic interatomic potentials; as the energy grows, the midpoint of the oscillation (green) moves to larger distances. Right: $\\avg x$ for $U = bx^2-cx^3$, computed numerically and from <a class=\"xr\" href=\"#b/eq:expansion\">(11.18)</a>.",
"sec": "11.8"
},
"fig:rhoT": {
"n": "12.1",
"file": "ch12_rhoT.svg",
"cap": "Resistivity versus temperature. Left: a normal metal, with a residual resistivity at $T\\to0$ due to impurities (and possibly a Kondo minimum). Right: a superconductor, $\\rho = 0$ below $\\Tc$.",
"sec": "12.1"
},
"fig:meissner": {
"n": "12.2",
"file": "ch12_meissner.svg",
"cap": "Cooling in a magnetic field. A hypothetical perfect conductor ($\\rho = 0$) keeps the flux it had; a superconductor expels it. Below $\\Tc$ screening currents flow in a thin surface layer.",
"sec": "12.2"
},
"fig:phasediagram": {
"n": "12.3",
"file": "ch12_phasediagram.svg",
"cap": "Phase diagrams in the $(T,B)$ plane. Type I: one critical field. Type II: the field is expelled below $B_{c1}$, penetrates as vortices between $B_{c1}$ and $B_{c2}$ (mixed state, still $\\rho=0$).",
"sec": "12.3"
},
"fig:gap": {
"n": "12.4",
"file": "ch12_gap.svg",
"cap": "Evidence for the gap. Left: electronic specific heat, exponential below $\\Tc$, jump at $\\Tc$, linear in the normal state. Centre: absorption of radiation starts at $\\hbar\\omega = 2\\Delta$. Right: $\\Delta(T)$ vanishes continuously at $\\Tc$.",
"sec": "12.4"
},
"fig:london": {
"n": "12.5",
"file": "ch12_london.svg",
"cap": "A magnetic field parallel to the surface decays inside the superconductor over the London penetration depth $\\lambda_L$; the screening currents flow in the same layer.",
"sec": "12.6"
},
"fig:transitions": {
"n": "12.6",
"file": "ch12_transitions.svg",
"cap": "Left: first-order transition (solid–liquid): entropy jumps, latent heat. Right: second-order transition (ferro–paramagnet): entropy has a kink, specific heat jumps, order parameter vanishes continuously.",
"sec": "12.7"
},
"fig:landau": {
"n": "12.7",
"file": "ch12_landau.svg",
"cap": "Landau theory. Left: $F(\\eta)$ above and below $\\Tc$; below, two minima at $\\pm\\eta_{\\mathrm{eq}}$. Then: $\\eta_{\\mathrm{eq}}\\propto\\sqrt{\\Tc-T}$; entropy with a kink at $\\Tc$; specific heat with a jump.",
"sec": "12.8"
},
"fig:interface": {
"n": "12.8",
"file": "ch12_interface.svg",
"cap": "Normal–superconducting interface. The field $B$ decays over $\\lambda$, the density of superconducting carriers $n_s$ rises over $\\xi$. Top: $\\xi&gt;\\lambda$, positive interface energy, type I. Bottom: $\\xi&lt;\\lambda$, negative interface energy, type II.",
"sec": "12.11"
},
"fig:vortices": {
"n": "12.9",
"file": "ch12_vortices.svg",
"cap": "The mixed state of a type II superconductor. Left: cross-section with normal cores (field through them) and circulating supercurrents. Right: the triangular vortex lattice seen from above.",
"sec": "12.11"
},
"fig:ab": {
"n": "12.10",
"file": "ch12_ab.svg",
"cap": "The Aharonov–Bohm experiment. The electron paths pass on both sides of a solenoid; outside it $\\vB = 0$ but $\\vA\\neq0$, and the interference pattern shifts with the enclosed flux.",
"sec": "12.12"
},
"fig:ring": {
"n": "12.11",
"file": "ch12_ring.svg",
"cap": "A superconducting ring with flux through its hole. Along the path $\\Gamma$ deep inside the material $\\vB = 0$ and $\\vj_s = 0$ but $\\vA\\neq0$; single-valuedness of $\\psi$ quantises the flux.",
"sec": "12.13"
},
"fig:sombrero": {
"n": "12.12",
"file": "ch12_sombrero.png",
"cap": "Left: the free energy of a complex order parameter below $\\Tc$ (“Mexican hat”); the minima form a circle. Right, seen from above: changing $|\\psi|$ climbs the walls of the hat (costs energy), changing the phase $\\varphi$ moves along the bottom (costs no energy).",
"sec": "12.14"
},
"fig:ewald": {
"n": "B.1",
"file": "appB_ewald.svg",
"cap": "Ewald construction: diffraction occurs when the sphere of radius $|\\vk|$ passes through a second reciprocal-lattice point.",
"sec": "B.1"
},
"fig:umklapp": {
"n": "B.2",
"file": "appB_umklapp.svg",
"cap": "Normal and Umklapp three-phonon processes in the Brillouin zone. In the Umklapp process the sum falls outside the zone and is brought back by $-\\vG$: the resulting phonon points backwards.",
"sec": "B.3"
},
"fig:kappa": {
"n": "B.3",
"file": "appB_kappa.svg",
"cap": "Typical thermal conductivity of an insulating crystal: $T^3$ at low $T$ (boundary scattering), a maximum, then a steep fall when Umklapp processes switch on.",
"sec": "B.3"
}
},
"secmap": {
"1": "ch:intro",
"1.1": "sec:condensed",
"1.2": "sec:scales",
"1.3": "sec:whyform",
"1.4": "sec:ionsclassical",
"1.5": "sec:bonds",
"1.6": "sec:plan",
"1.7": "sec:history",
"2": "ch:lattice",
"2.1": "sec:latticebasis",
"2.2": "sec:bravais",
"2.3": "sec:cells",
"2.4": "sec:symops",
"2.5": "sec:2d",
"2.6": "sec:restriction",
"2.7": "sec:3d",
"2.8": "sec:cubic",
"2.9": "sec:groups",
"2.10": "sec:surfaces",
"2.11": "sec:symconseq",
"3": "ch:reciprocal",
"3.1": "sec:fourier",
"3.2": "sec:rl1d",
"3.3": "sec:rl3d",
"3.4": "sec:rlprops",
"3.5": "sec:rlexamples",
"3.6": "sec:miller",
"3.7": "sec:rlmeaning",
"4": "ch:diffraction",
"4.1": "sec:probes",
"4.2": "sec:laue",
"4.3": "sec:braggplanes",
"4.4": "sec:bragg",
"4.5": "sec:basis",
"5": "ch:statphys",
"5.1": "sec:whystat",
"5.2": "sec:fluctuations",
"5.3": "sec:liouville",
"5.4": "sec:rhoE",
"5.5": "sec:entropy",
"5.6": "sec:temperature",
"5.7": "sec:gibbs",
"5.8": "sec:partition",
"5.9": "sec:grandcanonical",
"5.10": "sec:boltzmann",
"5.11": "sec:FDBE",
"5.12": "sec:quantumgas",
"6": "ch:manyelectrons",
"6.1": "sec:manybody",
"6.2": "sec:BO",
"6.3": "sec:goal",
"6.4": "sec:hartree",
"6.5": "sec:variational",
"6.6": "sec:hartreederivation",
"6.7": "sec:hf",
"6.8": "sec:jellium",
"6.9": "sec:dft",
"7": "ch:bloch",
"7.1": "sec:blochidea",
"7.2": "sec:blochtheorem",
"7.3": "sec:blochproof",
"7.4": "sec:bvk",
"7.5": "sec:blochconseq",
"7.6": "sec:blochreciprocal",
"8": "ch:bands",
"8.1": "sec:emptylattice",
"8.2": "sec:nfe",
"8.3": "sec:gapdiffraction",
"8.4": "sec:tightbinding",
"8.5": "sec:bandvelocity",
"8.6": "sec:filling",
"8.7": "sec:fermisurface",
"8.8": "sec:dos",
"8.9": "sec:photoemission",
"9": "ch:transport",
"9.1": "sec:transportproblem",
"9.2": "sec:velocities",
"9.3": "sec:ehrenfest",
"9.4": "sec:packets",
"9.5": "sec:hkdot",
"9.6": "sec:effmass",
"9.7": "sec:blochosc",
"9.8": "sec:holes",
"9.9": "sec:boltzmanneq",
"9.10": "sec:ohm",
"9.11": "sec:scattering",
"10": "ch:vibrations",
"10.1": "sec:vibapprox",
"10.2": "sec:latticeeqs",
"10.3": "sec:monochain",
"10.4": "sec:diatomic",
"10.5": "sec:LT",
"10.6": "sec:crystalmomentum",
"10.7": "sec:neutrons",
"10.8": "sec:phonondos",
"11": "ch:thermal",
"11.1": "sec:dulong",
"11.2": "sec:phonons",
"11.3": "sec:generalC",
"11.4": "sec:highT",
"11.5": "sec:lowT",
"11.6": "sec:debye",
"11.7": "sec:electronicC",
"11.8": "sec:expansion",
"12": "ch:sc",
"12.1": "sec:zerores",
"12.2": "sec:meissner",
"12.3": "sec:critfields",
"12.4": "sec:scgap",
"12.5": "sec:scapplications",
"12.6": "sec:london",
"12.7": "sec:transitions",
"12.8": "sec:landau",
"12.9": "sec:gl",
"12.10": "sec:lengths",
"12.11": "sec:types",
"12.12": "sec:ab",
"12.13": "sec:fluxquant",
"12.14": "sec:goldstone",
"12.15": "sec:bcs",
"A": "app:toolkit",
"B": "app:notinclass",
"B.1": "app:ewald",
"B.2": "app:einstein",
"B.3": "app:thermalcond",
"B.4": "app:bcs",
"C": "app:corrections",
"D": "app:bank"
}
};
