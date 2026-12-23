---
title: "Quantum Field Theory"
pubDate: 2026-10-02
categories: [Physics]
description: "From the double slit to Feynman diagrams: deriving propagators with path integrals."
---

![Two narrow slits a distance d apart and a screen a distance L away. The dashed lines connect the slits to the first dark fringe B.](/quantum-slits.svg)

In the double-slit experiment, electrons pass through two narrow slits a distance $d$ apart and hit a screen a distance $L$ away. An electron moving towards the screen at speed $v$ arrives after a time $T=L/v$. We only need to follow its transverse position $x(t)$, since the motion towards the screen is the same for both slits.

The probability amplitude of an electron travelling from a slit at $a$ to a point $b$ on the screen can be calculated using a path integral. Each path $x(t)$ connecting these points contributes a phase $e^{iS[x]/\hbar}$, where the action $S$ of a free electron of mass $m$ is the integral of its kinetic energy over time

$$
  S[x(t)]=\int_0^T\frac m2\dot x(t)^2\,dt.
$$

For the [path integral](https://en.wikipedia.org/wiki/Path_integral_formulation) the propagation time is divided into infinitesimal intervals. At each intermediate time we integrate over every possible position of the electron. As the steps become smaller we obtain the probability amplitude:

$$
  K(b,T|a,0)=\int_{x(0)=a}^{x(T)=b}\mathcal Dx(t)\,e^{iS[x(t)]/\hbar}.
$$

With sufficiently narrow slits at $a=\pm d/2$ we can group all paths by the slit they pass through. The amplitude at the detector is then proportional to:

$$
  K(b,T|d/2,0)+K(b,T|-d/2,0)
$$

Take any path from a slit to the detector and subtract the straight line joining its endpoints. What remains is a deviation $\delta(t)$ that vanishes at both ends

$$
  x(t)=a+\frac{b-a}{T}t+\delta(t) \qquad \delta(0)=\delta(T)=0.
$$

Inserting this into the action, the mixed term vanishes because $\int_0^T\dot\delta\,dt=\delta(T)-\delta(0)=0$. Thus

$$
  S[x(t)]=\frac{m(b-a)^2}{2T}+\int_0^T\frac m2\dot\delta^2\,dt.
$$

The first term is the action of the straight path. The second depends only on the deviation. Since we integrate over exactly the same deviations for either slit, they give a common factor $C$

$$
  K(b,T|a,0)=C\exp\left(\frac{im(b-a)^2}{2\hbar T}\right)
$$

The relative phase is therefore determined entirely by the two straight paths, even though the path integral includes every possible trajectory. Subtracting the phases gives

$$
  \Delta\varphi =\frac{m}{2\hbar T}\left[(b+d/2)^2-(b-d/2)^2\right] =\frac{mbd}{\hbar T}
$$

To predict the count rate we **add the amplitudes before squaring**

$$
  I(b)\propto\left|1+e^{i\Delta\varphi}\right|^2 =2+2\cos\Delta\varphi.
$$

At the first minimum the phase difference is $\pi$. With $T=L/v$ the position of the first minimum is thus:

$$
  b\simeq\frac{hL}{2mvd}=\frac{\lambda L}{2d} \qquad \lambda=\frac{h}{mv}.
$$

In first-quantized single-particle quantum mechanics, quantum states are superpositions of positions, and the wave function $\psi(\mathbf x)$ assigns a complex amplitude to each position. In the second quantization quantum states are superpositions of field configurations, and the wave functional $\Psi[\phi(\mathbf x)]$ assigns a complex amplitude to each entire spatial field configuration $\phi$.

## Table of contents

- [Klein–Gordon field](#klein-gordon-field)
- [Path integral](#path-integral)
- [Classical limit](#classical-limit)
- [Correlation functions](#correlation-functions)
- [Feynman diagrams](#feynman-diagrams)
- [Dirac equation](#dirac-equation)
- [Electrons and photons](#electrons-and-photons)
- [Schrödinger equation](#schrödinger-equation)


## Klein-Gordon field

We calculated the interference pattern by summing over the possible paths of one electron. What do we sum over when the number of particles can change? Let us start with a system whose shape can change at every point.

Suppose we stretch a string between two walls and attach a little spring to each point of the string. If we displace a piece of the string, the neighboring pieces pull on it and the springs pull it back towards its original position.

![A string fixed to two walls a distance L apart. The springs above the string compress and stretch as the string moves away from its dashed equilibrium position.](/quantum-springs.svg)

The dashed line shows the string at rest. Denoting its displacement at position $x$ and time $t$ by $\phi(x,t)$ we can write the Lagrangian per unit length as

$$
  \mathcal L=\frac12\left[ (\partial_t\phi)^2-c^2(\partial_x\phi)^2-\Omega^2\phi^2\right].
$$

From the kinetic energy we subtract the energy stored in the string and in the springs. Here $c$ is the wave speed in the absence of the springs and $\Omega$ is the angular frequency at which each piece would oscillate on its own. We have absorbed the mass per unit length into the definition of $\phi$.

Now let us give $\phi$ a value at every point in three-dimensional space and let $c$ be the speed of light. This gives us the **Klein–Gordon Lagrangian density**

$$
  \mathcal L_{\rm KG}=\frac12\left[ (\partial_t\phi)^2-c^2|\nabla\phi|^2-\Omega^2\phi^2\right].
$$

Integrating over space and time gives the action $S[\phi]=\int dt\,d^3x\,\mathcal L_{\rm KG}$. Which shape will the field take at a later time?

Classically we would look for a history of the field for which $\delta S=0$. Varying $\phi$ and integrating by parts gives the [Klein–Gordon equation](https://en.wikipedia.org/wiki/Klein%E2%80%93Gordon_equation):

$$
  \partial_t^2\phi-c^2\nabla^2\phi+\Omega^2\phi=0
$$


What does this field have to do with relativistic particles? Consider a plane wave

$$
  \phi(\mathbf x,t)\propto e^{i(\mathbf k\cdot\mathbf x-\omega t)}.
$$

Substituting it into the Klein–Gordon equation gives the dispersion relation $\omega^2=c^2|\mathbf k|^2+\Omega^2$. We thus obtain with $E=\hbar\omega$ and $\mathbf p=\hbar\mathbf k$:

$$
  E^2=c^2|\mathbf p|^2+\hbar^2\Omega^2\overset{!}{=}c^2|\mathbf p|^2+m^2c^4
$$

Thus the spring force in our string analogy sets the mass of the particle:

$$
  \hbar\Omega=mc^2
$$

The dispersion relation alone does not give us particles. These appear once we quantize the field: each plane-wave mode is a harmonic oscillator with energy levels spaced by $\hbar\omega$, and each quantum of excitation is a particle. Acting with $\phi$ on the vacuum creates one such quantum.

## Path integral

Consider a string prepared in an initial configuration $\phi_i$ at time $0$. We seek the transition amplitude for finding it in a final configuration $\phi_f$ at time $T$.

![Two histories of a string with the same initial and final shapes. At every intermediate time we integrate over the height of every point on the string.](/quantum-histories.svg)

Each row shows one way of getting from $\phi_i$ to $\phi_f$. For the electron we integrated over one position at each intermediate time. For the string we integrate over the height of every movable dot. Each history again contributes a phase $e^{iS[\phi]/\hbar}$.

Denoting the displacement of the $i$th dot at time $t_j$ by $\phi_{ij}=\phi(x_i,t_j)$ we obtain:

$$
  \mathcal K\propto \int e^{iS[\phi]/\hbar}\prod_{ij}\mathrm{d}\phi_{ij}
$$

Each height ranges from $-\infty$ to $\infty$. We calculate $S$ by replacing the derivatives in the Lagrangian with finite differences. Making the grid finer in space and time gives the path integral

$$
  \mathcal K[\phi_f,T|\phi_i,0]= \int_{\phi(0)=\phi_i}^{\phi(T)=\phi_f} \mathcal D\phi\,e^{iS[\phi]/\hbar}.
$$

Here $\mathcal D\phi$ stands for all these integrations including the normalization. In three dimensions we proceed in exactly the same way, assigning a field value to every point of a spatial grid at each time.

## Classical limit

If we sum over every possible history, why do we recover classical mechanics as $\hbar\to0$?

Wherever $\frac{\delta S}{\delta\phi}\neq0$, the phase $e^{iS[\phi]/\hbar}$ oscillates increasingly rapidly as $\hbar\to0$ and neighboring contributions cancel. The dominant contributions therefore come from field histories satisfying $\frac{\delta S}{\delta\phi}=0$. This is the **principle of stationary action**.

Expanding the action around a classical field evolution $\phi_0$ satisfying this condition gives

$$
S[\phi_0+\xi]=S[\phi_0]+O(\xi^2).
$$

To leading order, the path integral becomes a sum over classical field evolutions, $\phi_{\rm classical}^{(n)}$, each weighted by a functional Gaussian integral over its fluctuations:

$$
\int\mathcal D\phi\,e^{iS[\phi]/\hbar}
\approx\sum_n
C_n\,e^{iS\left[\phi_{\rm classical}^{(n)}\right]/\hbar}
$$

Thus, in the classical limit, the path integral is dominated by stationary field histories, with the neighboring fluctuations determining their prefactors $C_n$.

## Correlation functions

Rather than specifying the configuration of the entire field, we can ask how correlated its values at two spacetime points are. These will give the probability amplitude for a particle to travel from one place to another in a given period of time.

Denoting the initial and final spacetime points as $y=(\mathbf y,t_y)$ and $x=(\mathbf x,t_x)$ we have the two-point correlation function:

$$
  \langle\phi(x)\phi(y)\rangle= \frac{\int\mathcal D\phi\,\phi(x)\phi(y)e^{iS[\phi]/\hbar}} {\int\mathcal D\phi\,e^{iS[\phi]/\hbar}}.
$$

The path integral automatically orders the fields in time, with the later one acting last. The correlation functions are therefore **time-ordered**.

Here we sum over the endpoint shapes as well, weighting them by the vacuum amplitudes $\langle\phi_i|0\rangle$ and $\langle 0|\phi_f\rangle$. But how do we ensure that the field starts and ends in the vacuum without explicitly specifying its wave function?

Suppose we extend the time interval to infinity and tilt the time axis slightly into the complex plane. Replacing a positive duration $T\mapsto T(1-i\varepsilon)$, a state of energy $E$ acquires the factor

$$
  e^{-iET(1-i\varepsilon)/\hbar}=e^{-iET/\hbar}e^{-\varepsilon ET/\hbar}
$$

States of higher energy are suppressed more strongly than states of lower energy. As $T\to\infty$, only the lowest-energy state survives relative to all the others. This is the vacuum. We can therefore select the vacuum at both temporal boundaries by introducing an infinitesimal imaginary component to the time evolution.

The denominator divides out the amplitude for the vacuum to evolve into itself. Inserting $n$ field values in the numerator gives an $n$-point correlation function.

### Free propagator

How do we calculate $\langle\phi(x)\phi(y)\rangle_0$ for the free Klein–Gordon field, where the subscript $0$ denotes the free theory? Integrating the action by parts gives

$$
  S_0[\phi]=-\frac12\int d^4x\,\phi\left(\partial_t^2-c^2\nabla^2+\frac{m^2c^4}{\hbar^2}\right)\phi.
$$

With Gaussian integration we get the propagator as the inverse of the operator between the fields

$$
\langle\phi(x)\phi(y)\rangle_0=
\frac{\int\mathcal D\phi\,\phi(x)\phi(y)e^{\frac{i}{2\hbar}\int d^4z\,\phi(z)A\phi(z)}}{\int\mathcal D\phi\,e^{\frac{i}{2\hbar}\int d^4z\,\phi(z)A\phi(z)}}=i\hbar A^{-1}(x,y).
$$

Fourier transforming in energy $E$ and momentum $\mathbf p$ replaces $\partial_t$ with $-iE/\hbar$ and $\nabla$ with $i\mathbf p/\hbar$, and yields

$$
  \langle\phi(x)\phi(y)\rangle_0=\int\frac{dE\,d^3p}{(2\pi\hbar)^4}
  \frac{i\hbar^3\,e^{\frac{i}{\hbar}[\mathbf p\cdot(\mathbf x-\mathbf y)-E(t_x-t_y)]}}
  {E^2-c^2|\mathbf p|^2-m^2c^4+i\varepsilon}.
$$

The $i\varepsilon$ term in the denominator comes from the imaginary time tilt (with the infinitesimal rescaled to have units of energy squared). Without it the denominator would vanish at

$$
  E=\pm\sqrt{c^2|\mathbf p|^2+m^2c^4}.
$$

Taking $\varepsilon\to0^+$ tells us how to pass these poles when integrating over $E$. The positive-frequency pole lies below the real axis and the negative-frequency pole above it. This ensures that positive frequencies propagate forward in time and negative frequencies backward in time, as required by the time-ordered vacuum correlation function.

## Feynman diagrams

How does an interaction change the amplitude for a particle to travel from $y$ to $x$? Let us write $S=S_0+S_{\rm int}$, where $S_0$ describes the free field. Since the exponential of a sum is a product, our two-point function becomes

$$
  \langle\phi(x)\phi(y)\rangle= \frac{\langle\phi(x)\phi(y) e^{iS_{\rm int}/\hbar}\rangle_0} {\langle e^{iS_{\rm int}/\hbar}\rangle_0}.
$$

The subscript $0$ means that we average with the free action $S_0$. Let us Taylor expand the interaction exponential

$$
  e^{iS_{\rm int}/\hbar} =1+\frac{i}{\hbar}S_{\rm int} -\frac{1}{2\hbar^2}S_{\rm int}^2-\frac{i}{6\hbar^3}S_{\rm int}^3+\ldots
$$

The constant term gives the free propagator. What does the quadratic term add? Writing $x_i=(\mathbf x_i,t_i)$ and $d^4x_i=dt_i\,d^3\mathbf x_i$ we have

$$
  S_{\rm int}^2=\int d^4x_1\,d^4x_2\, \mathcal L_{\rm int}(x_1)\mathcal L_{\rm int}(x_2).
$$

We now have two more points in the integral. The interaction tells us which fields to insert at each point. For a polynomial interaction we only need to average products of fields in the free theory.

Since $S_0$ is quadratic, the free path integral is Gaussian. [Wick's theorem](https://en.wikipedia.org/wiki/Wick%27s_theorem) tells us how to evaluate these averages. Pick the first field and pair it with any of the others. Repeat until every field has a partner. Multiply the free propagators for the pairs and add up all possible pairings. An odd number of fields gives zero.

Now draw a line for each propagator. All fields from the same interaction term sit at the same point, so their lines meet at a **vertex**. These drawings are called **Feynman diagrams**. The order of the Taylor expansion tells us how many vertices to draw. Wick's theorem tells us how to connect them.

## Dirac equation

The particles of our Klein–Gordon field have spin zero. How can we describe an electron with spin $1/2$?

Dirac asked whether we could take a **square root** of the relativistic energy relation $H^2=c^2\hat{\mathbf p}^2+m^2c^4$.

To make time and space stand on an equal footing, the Hamiltonian must be linear (not quadratic) in momentum:

$$
  H=c\boldsymbol{\alpha} \cdot \hat{\mathbf p}+\beta mc^2 \qquad \hat{\mathbf p}=-i\hbar\nabla
$$

For $H^2=c^2\hat{\mathbf p}^2+m^2c^4$ we get the condition for two distinct $A, B\in\{\alpha_1,\alpha_2,\alpha_3,\beta\}$: 

$$
  A^2=B^2=1\qquad AB+BA=0
$$

The second condition says that the coefficients **anticommute**. Ordinary numbers would give $2AB=0$, which is impossible if both square to one. The [Pauli matrices](https://en.wikipedia.org/wiki/Pauli_matrices) $\sigma_j$ allow us to construct a solution

$$
  \alpha_j=\begin{pmatrix}0&\sigma_j\\\sigma_j&0\end{pmatrix} \qquad\beta=\begin{pmatrix}I_2&0\\0&-I_2\end{pmatrix}.
$$

This gives the [Dirac equation](https://en.wikipedia.org/wiki/Dirac_equation) for a four-component spinor

$$
  i\hbar\partial_t\psi= \left(-i\hbar c\boldsymbol{\alpha}\cdot\nabla+\beta mc^2\right)\psi.
$$

Squaring the free Dirac operator in Hamiltonian form gives the same energy relation as before. For each momentum we now have two positive energy solutions corresponding to the two spin states of the electron. There are also two negative energy solutions, which in the quantum field theory describe the electron's antiparticle, the positron.

What becomes of the path integral? Electrons are fermions. Exchanging two identical electrons changes the sign of the amplitude. In the fermionic path integral we account for this by using Grassmann variables $\psi_i\psi_j=-\psi_j\psi_i$ for the components of the field at each point of the grid. In particular $\psi_i^2=0$, and we define integration over one variable to pick out its coefficient, $\int d\psi\,(a+b\psi)=b$.

Using independent Grassmann fields $\psi$ and $\psi^\dagger$ we can write the free Dirac action as

$$
  S=\int dt\,d^3x\,\psi^\dagger(i\hbar\partial_t+i\hbar c\boldsymbol{\alpha}\cdot\nabla-\beta mc^2)\psi.
$$

With vacuum boundary conditions the electron two-point function is

$$
  \langle\psi(x)\psi^\dagger(y)\rangle_0=\frac{\int\mathcal D\psi^\dagger\mathcal D\psi\,\psi(x)\psi^\dagger(y)e^{iS/\hbar}}{\int\mathcal D\psi^\dagger\mathcal D\psi\,e^{iS/\hbar}}.
$$

This two-point function is a matrix. Its indices tell us which spinor components we inserted at $y$ and $x$. In the path integral $\psi$ has Grassmann components. The one-electron wave function $\psi_D$ has ordinary complex components.

### Pauli equation

By taking the non-relativistic limit $mc^2\gg p^2/2m$ the Dirac equation becomes the [Pauli equation](https://en.wikipedia.org/wiki/Pauli_equation).

An electron has charge $-e$. In an electric potential $\Phi$ and a magnetic vector potential $\mathbf A$ we account for this by **minimal coupling**, replacing $i\hbar\partial_t\to i\hbar\partial_t+e\Phi$ and $\mathbf p\to\mathbf p+e\mathbf A$ in the Dirac equation.

Let $\tilde\psi$ be the Dirac spinor solving this equation. We split off the rapid oscillation due to the rest energy by writing $\tilde\psi=e^{-imc^2t/\hbar}\psi$, so that the Dirac equation becomes:

$$
  (i\hbar\partial_t+e\Phi+mc^2)\psi=(c\boldsymbol\alpha\cdot(\mathbf p+e\mathbf A)+\beta mc^2)\psi
$$

Applying $i\hbar\partial_t+e\Phi+mc^2$ to both sides, dividing by $2mc^2$ and discarding terms of order $c^{-1}$ and $c^{-2}$ yields the **Pauli equation** for the upper two components $\psi_+$ of $\psi$:

$$
  \left(i\hbar\partial_t+e\Phi-\frac{(\boldsymbol\sigma\cdot(\mathbf p+e\mathbf A))^2}{2m}\right)\psi_+=0.
$$

The lower two components are smaller by a factor of order $1/c$ and drop out in this limit.

## Electrons and photons

What makes an electron couple to light? The electron carries charge $-e$, and moving charge gives rise to an electric current. In [quantum electrodynamics](https://en.wikipedia.org/wiki/Quantum_electrodynamics) the charge density $\rho$ and current density $\mathbf j$ form the **four-current**

$$
  j^\mu=(c\rho,\mathbf j) =-ec\,\psi^\dagger\alpha^\mu\psi \qquad \alpha^\mu=(I_4,\boldsymbol\alpha).
$$

The time component gives $\rho=-e\psi^\dagger\psi$. The spatial components give $\mathbf j=-ec\,\psi^\dagger\boldsymbol\alpha\psi$. With the electromagnetic four-potential $A_\mu=(\Phi/c,-\mathbf A)$ in the metric signature $(+,-,-,-)$ the interaction takes a particularly simple form

$$
  \mathcal L_{\rm int}=-j^\mu A_\mu=-\rho\Phi+\mathbf j\cdot\mathbf A=ec\,\psi^\dagger\alpha^\mu\psi\,A_\mu.
$$

Each vertex thus joins **two electron lines and one photon line**. The exponential of the interaction action can be expanded as:

$$
e^{iS_{\rm int}/\hbar}
=1
-\frac{i}{\hbar}\int d^4x_1\,
j^\mu(x_1)A_\mu(x_1)
-\frac{1}{2\hbar^2}\int d^4x_1\,d^4x_2\,
j^\mu(x_1)A_\mu(x_1)
j^\nu(x_2)A_\nu(x_2)
+\dots
$$

### Electron propagator

We will use this expansion to calculate $\langle\psi(x)\psi^\dagger(y)\rangle=\frac{\langle\psi(x)\psi^\dagger(y)e^{iS_{\rm int}/\hbar}\rangle_0}{\langle e^{iS_{\rm int}/\hbar}\rangle_0}$. The free action $S_0$ now contains both the Dirac action and the Maxwell action of the electromagnetic field. The latter is quadratic in $A_\mu$, so once we fix a gauge we can invert its operator as before. This gives the free photon propagator $\langle A_\mu(x)A_\nu(y)\rangle_0$.

The first order term does not contribute since the average over a single $\langle A_\mu(x_1)\rangle_0=0$. The second-order term in the numerator becomes

$$
-\frac{e^2c^2}{2\hbar^2}
\int d^4x_1\,d^4x_2\,\langle A_\mu(x_2)A_\nu(x_1)\rangle_0
\Big\langle
\psi(x)\psi^\dagger(y)
\psi^\dagger(x_2)\alpha^\mu\psi(x_2)
\psi^\dagger(x_1)\alpha^\nu\psi(x_1)
\Big\rangle_0.
$$

Each current contains a $\psi$ and a $\psi^\dagger$. Together with the two external fields this gives three of each, so there are $3!=6$ pairings. Each exchange of Grassmann variables contributes a minus sign. Let us sort the pairings by how many vertices the electron line from $y$ to $x$ passes through.

* **Neither vertex.** If we pair $\psi(x)$ directly with $\psi^\dagger(y)$, the remaining fields can pair in two ways. Together they give $\langle\psi(x)\psi^\dagger(y)\rangle_0\langle S_{\rm int}^2\rangle_0$. This is precisely the term subtracted by the denominator.
* **One vertex.** The electron line passes through either $x_1$ or $x_2$. At the other vertex the electron fields pair with each other, forming a closed loop with a single photon attached. Both contributions vanish by charge conjugation symmetry, a special case of [Furry's theorem](https://en.wikipedia.org/wiki/Furry%27s_theorem).
* **Both vertices.** The electron line runs through $x_1$ and $x_2$ in either order. These are the two surviving pairings.

An arrow from $A$ to $B$ represents the pairing $\langle\psi(B)\psi^\dagger(A)\rangle_0$. The arrows impose no time ordering on the vertices. For the electron line $y\to x_1\to x_2\to x$ we multiply the three propagators in reverse order. Each current inserts a matrix $-ec\,\alpha^\mu$ between two electron propagators. The two currents together supply the factor $e^2c^2$. Exchanging $x_1$ and $x_2$ gives the same integral since we integrate over both points. This factor of two cancels the $2!$ from the Taylor expansion. The three electron lines and two vertices give the matrix product

$$
  \mathcal P^{\mu\nu}=\langle\psi(x)\psi^\dagger(x_2)\rangle_0\,\alpha^\mu\,\langle\psi(x_2)\psi^\dagger(x_1)\rangle_0\,\alpha^\nu\,\langle\psi(x_1)\psi^\dagger(y)\rangle_0.
$$

Combining it with the photon line and integrating over both vertices gives

$$
  \langle\psi(x)\psi^\dagger(y)\rangle=\langle\psi(x)\psi^\dagger(y)\rangle_0-\frac{e^2c^2}{\hbar^2}\int d^4x_1\,d^4x_2\,\langle A_\mu(x_2)A_\nu(x_1)\rangle_0\mathcal P^{\mu\nu}+O(e^4).
$$

This correction is called the **electron self-energy** contribution. The photon is **virtual** because both ends of its line lie inside the diagram. The loop integral requires regularization and renormalization before we can extract a finite prediction.

![Representative Wick pairings. A separate vacuum loop, a one-photon tadpole and the electron self-energy. Straight arrows denote electron propagators and wavy lines denote photon propagators.](/quantum-pairings.svg)

![Diagrams for the electron propagator at fourth order in e. Straight arrows denote electron propagators and wavy lines denote photon propagators.](/electron-fourth-all.svg)

## Schrödinger equation

How does the single-particle path integral from the beginning of this article emerge from the field theory?

Since the two spin components evolve independently, we can suppress the spin index and write the Schrödinger action (from the Pauli equation for $\mathbf A = 0$, with potential energy $V=-e\Phi$) as

$$
  S[\psi^\dagger,\psi]=\int dt\,d^3x\,\psi^\dagger\left(i\hbar\partial_t+\frac{\hbar^2}{2m}\nabla^2-V\right)\psi.
$$

To describe an electron propagating from $\mathbf y$ at time $0$ to $\mathbf x$ at time $t>0$, we calculate the propagator with vacuum boundary conditions

$$
  K(\mathbf x,t|\mathbf y,0)=\frac{\int\mathcal D\psi^\dagger\mathcal D\psi\,\psi(\mathbf x,t)\psi^\dagger(\mathbf y,0)e^{iS/\hbar}}{\int\mathcal D\psi^\dagger\mathcal D\psi\,e^{iS/\hbar}}.
$$

The insertion at $\mathbf y$ creates an electron and the insertion at $\mathbf x$ removes it. Since the action conserves particle number, the field evolves in the one-particle sector between these insertions, even though we integrate over all Grassmann field configurations.

As for the free Klein–Gordon field, the action is quadratic and the path integral is Gaussian. The two-point function is $i\hbar$ times the inverse of the operator in the action. Applying this operator to the propagator therefore gives

$$
  \left(i\hbar\partial_t+\frac{\hbar^2}{2m}\nabla^2-V(\mathbf x)\right)
  K(\mathbf x,t|\mathbf y,0)
  =i\hbar\delta(t)\delta^{(3)}(\mathbf x-\mathbf y).
$$

For $t>0$ the right-hand side vanishes. The propagator thus satisfies

$$
  i\hbar\partial_t K(\mathbf x,t|\mathbf y,0)
  =\left(-\frac{\hbar^2}{2m}\nabla^2+V(\mathbf x)\right)
  K(\mathbf x,t|\mathbf y,0).
$$

For a free electron ($V=0$), we can invert the quadratic operator by Fourier transforming, just as we did for the Klein–Gordon field

$$
  K(\mathbf x,t|\mathbf y,0)
  =\int\frac{dE\,d^3p}{(2\pi\hbar)^4}
  \frac{i\hbar\,e^{\frac{i}{\hbar}[\mathbf p\cdot(\mathbf x-\mathbf y)-Et]}}
  {E-|\mathbf p|^2/(2m)+i\varepsilon}
  =\left(\frac{m}{2\pi i\hbar t}\right)^{3/2}
  \exp\left(\frac{im(\mathbf x-\mathbf y)^2}{2\hbar t}\right)
$$

This is the free-particle amplitude we obtained in the double-slit experiment, now in three spatial dimensions and with its normalization fixed.

For a general prescribed potential $V(\mathbf x)$, we can divide the propagation into short time intervals of duration $\Delta t$. To leading order in $\Delta t$, the potential contributes a phase $e^{-iV(\mathbf x)\Delta t/\hbar}$ to each free-particle propagator. Composing these propagators, integrating over the intermediate positions and taking the limit $\Delta t\to0$ gives

$$
  K(\mathbf b,t|\mathbf a,0)=
  \int_{\mathbf x(0)=\mathbf a}^{\mathbf x(t)=\mathbf b}
  \mathcal D\mathbf x(t')\,
  \exp\left[
  \frac{i}{\hbar}\int_0^t
  \left(\frac{m\dot{\mathbf x}^2}{2}-V(\mathbf x)\right)
  dt'\right].
$$

We have thus recovered both the Schrödinger equation and the single-particle path integral from the field-theoretic path integral.

### Relativistic particle path integral

Can we also express the Klein–Gordon propagator as a sum over particle trajectories rather than field histories? Setting $\hbar=c=1$ for simplicity, we can rewrite its momentum-space representation using the identity (with $p^2=E^2-|\mathbf p|^2$)

$$
  \frac{i}{p^2-m^2+i\varepsilon}
  =\int_0^\infty ds\,e^{is(p^2-m^2+i\varepsilon)}.
$$

For each value of $s$ the momentum integral is Gaussian, just as for the Schrödinger propagator. Dividing $s$ into infinitesimal intervals and inserting intermediate spacetime positions gives

$$
 \langle\phi(x)\phi(y)\rangle_0=\int_0^\infty ds
  \int_{X(0)=y}^{X(s)=x}\mathcal DX(\tau)\,
  \exp\left[-i\int_0^s
  \left(\frac14\dot X^\mu\dot X_\mu+m^2-i\varepsilon\right)d\tau\right].
$$

Unlike in the Schrödinger path integral, we now integrate over trajectories in spacetime rather than just in space. Time itself is one of the fluctuating coordinates, and we use an auxiliary parameter $\tau$ to parametrize the trajectory.

This is called the **worldline formalism**. It can also be extended to Dirac particles by accounting for their spin.
