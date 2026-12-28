---
title: "Principle of relativity"
pubDate: 2027-01-01
categories: [Physics]
description: According to the principle of relativity it is impossible to determine whether one is at rest in an absolute sense. With Maxwell's equations this yields the Lorentz transformations.
---

Suppose two persons, Alice and Bob, are floating in outer space. One could now ask: **Are they at rest or moving with constant velocity in an absolute sense?**

![Alice and Bob floating in outer space.](/space.svg)


## Classical mechanics

Using classical mechanics this question cannot be answered on a fundamental level. Denoting Alice's position as $ \mathbf r_1 $ and Bob's as $ \mathbf r_2 $, Newton's second law takes on the following form for all classical mechanical forces (which only depend on the relative position of Alice and Bob):

$$
  m_1\ddot{\mathbf r}_1 = \mathbf F(\mathbf r_1-\mathbf r_2) = -m_2\ddot{\mathbf r}_2
$$

If we add constant motion of velocity $\mathbf v $ to $ \mathbf r_{1,2}' = \mathbf r_{1,2} + \mathbf v t $, then Newton's second law **remains unchanged**:

$$
\begin{gather*}
  m_1\ddot{\mathbf r}_1' = \mathbf F(\mathbf r_1'-\mathbf r_2') = -m_2\ddot{\mathbf r}_2' \\
  \iff \partial_t^2 m_1(\mathbf r_1+\mathbf vt) = \mathbf F(\mathbf r_1+\mathbf vt-\mathbf r_2-\mathbf vt) = -\partial_t^2 m_2(\mathbf r_2+\mathbf vt) \\
  \iff m_1\ddot{\mathbf r}_1 = \mathbf F(\mathbf r_1-\mathbf r_2) = -m_2\ddot{\mathbf r}_2
\end{gather*}
$$

The $ \mathbf v t $ terms vanish in the second derivative and cancel in the argument of the force. Thus we cannot determine whether they are at rest or in constant motion from classical mechanics, since its laws look exactly the same in both cases. This is called the **principle of relativity**.

## Waves

To find out whether they are at rest or moving, Alice could hum at a reference frequency $ f_0 $. If Alice and Bob are at rest relative to the air between them, the wavelength is $ \lambda_0=c/f_0 $, where $ c $ denotes the speed of sound.

Now suppose that both move through the air with speed $ v $ in the direction from Alice to Bob. Since Alice and Bob move together, Bob measures the same frequency $ f = f_0 $ that Alice emits. The sound waves arriving at Bob propagate with velocity $ c-v $ relative to him, so he will measure a shifted wavelength $ \lambda $:

$$
  \lambda = \frac{c-v}{f_0} = \left(1-\frac{v}{c}\right)\lambda_0
$$

So if Bob measures $ \lambda=\lambda_0 $ they are at rest along this direction, and otherwise they are moving.

Unfortunately, sound waves need a medium to travel, so in empty space Bob cannot possibly hear Alice. And if we add a medium between them, then we can find out whether they are moving or not - but only relative to the medium.

![Alice hums and the sound waves travel through the air to Bob.](/space-sound.svg)

## Electromagnetism

Electromagnetic waves in contrast need no medium. So we could let Alice emit light waves with wavelength $ \lambda_0 $ and let Bob measure the wavelength $ \lambda $ of the light arriving at him. 

The crucial experimental observation is that **this does not work**, as supported by tests such as the [Michelson–Morley experiment](https://en.wikipedia.org/wiki/Michelson%E2%80%93Morley_experiment). Bob will always measure $ \lambda = \lambda_0 $, since the speed of light in vacuum is the same in every inertial frame:

$$
  \lambda=\frac{c}{f_0}=\lambda_0
$$

Thus we cannot determine their common motion by measuring the wavelength of light, and **the principle of relativity holds for the laws of electromagnetism** experimentally.

![Alice emits light waves that travel through empty space to Bob.](/space-light.svg)

## Lorentz transformations

Using the [four-potential](https://en.wikipedia.org/wiki/Electromagnetic_four-potential) in the Lorenz gauge Maxwell's equations can be written compactly as:

$$
  \left(\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2\right)\begin{pmatrix}\phi \\ \mathbf A\end{pmatrix} = \begin{pmatrix}\frac{1}{\varepsilon_0}\,\rho \\ \mu_0\,\mathbf j\end{pmatrix}
$$

But with our previous relation $ \mathbf r' = \mathbf r + \mathbf v t $ and $ t' = t $ this law changes its form by the chain rule to:

$$
  \left[\left(\frac{1}{c}\frac{\partial}{\partial {t'}}+\frac{\mathbf v\cdot\nabla'}{c}\right)^2 - {\nabla'}^2\right]
  \begin{pmatrix}\phi \\ \mathbf A\end{pmatrix}
  = \begin{pmatrix}\frac{1}{\varepsilon_0}\,\rho \\ \mu_0\,\mathbf j\end{pmatrix}
$$

Accordingly $ \mathbf r' = \mathbf r + \mathbf v t $ cannot be the correct transformation between inertial frames, since we could find out whether we are in motion by measuring the relation between the four-potential $(\phi/c,\mathbf A)$ and the four-current $(c\rho, \mathbf j)$.

From the principle of relativity **the electromagnetic laws must remain unchanged for constant motion**, and we get the condition:

$$
  \frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2
  \overset{!}{=} \frac{1}{c^2}\frac{\partial^2}{\partial t'^2}-\nabla'^2
$$

The four-potential and the four-current then transform in the same way as $(ct,\mathbf r)$. Since both sides of the equation transform identically, an unchanged wave operator is enough to keep the whole law unchanged.

From the condition on the wave operator the [Lorentz transformation](https://en.wikipedia.org/wiki/Lorentz_transformation) can be derived:

$$
  \mathbf r' = \mathbf r + (\gamma-1)\frac{\mathbf v\cdot\mathbf r}{v^2}\mathbf v+\gamma\mathbf vt \qquad
  t' = \gamma\left(t+\frac{\mathbf v\cdot\mathbf r}{c^2}\right)
$$

where $ \gamma \equiv 1/\sqrt{1-v^2/c^2} $ is called the [Lorentz factor](https://en.wikipedia.org/wiki/Lorentz_factor). For $ c\to\infty $ we recover $ \mathbf r' = \mathbf r + \mathbf v t $ and $ t' = t $.

### Derivation

Introducing the spacetime coordinates $x$ and the Minkowski metric $\eta$

$$
  x\equiv\begin{pmatrix}ct\\x\\y\\z\end{pmatrix}
  \qquad
  \eta\equiv\begin{pmatrix}1&0&0&0\\0&-1&0&0\\0&0&-1&0\\0&0&0&-1\end{pmatrix}
$$

the wave operator can with $\partial \equiv (\partial_{ct},\partial_x,\partial_y,\partial_z)$ be written as:

$$
  \frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2=\partial^\top\eta\partial=\partial^\mu\partial_\mu
$$

Assuming a linear transformation $x'=\Lambda x$, the chain rule gives $\partial=\Lambda^\top\partial'$:

$$
  \partial^\top\eta\partial=\partial'^\top\Lambda\eta\Lambda^\top\partial'
  \overset{!}{=}\partial'^\top\eta\partial'
$$

Hence all transformations that leave the wave operator unchanged must satisfy:

$$
  \Lambda\eta\Lambda^\top=\eta
$$

Replacing $t \mapsto it$ replaces the Minkowski metric $\eta$ with the Euclidean metric and the condition is fulfilled by all rotation matrices.

For rotations between space and time the angle $\theta$ becomes imaginary since:

$$
  \tan(\theta)=\frac{ix'}{ct'}=i\frac{v}{c}
$$

This yields the **Lorentz boost** for $\theta=\tan^{-1}(iv/c)$:

$$
  \begin{pmatrix}ict'\\x'\end{pmatrix}=\begin{pmatrix}\cos(\theta) & \sin(\theta)\\ -\sin(\theta) & \cos(\theta)\end{pmatrix}\begin{pmatrix}ict\\x\end{pmatrix}
$$

Simplifying the expressions and moving back to real time  $it \mapsto t$ yields:

$$
  \begin{pmatrix}ct'\\x'\end{pmatrix}=\frac{1}{\sqrt{1-(\frac{v}{c})^2}}\begin{pmatrix}1 & \frac{v}{c}\\ \frac{v}{c} & 1\end{pmatrix}\begin{pmatrix}ct\\x\end{pmatrix}
$$

For a velocity $\mathbf v$ in any direction, we apply this to the component of $\mathbf r$ parallel to $\mathbf v$ and leave the perpendicular components unchanged. This yields the general formula above.

Besides boosts, the condition is also satisfied by Euclidean rotations in space, by reflections and time reversal, and by combinations of all of these.

## General relativity

In special relativity we assume that spacetime is flat and thus described everywhere by the same Minkowski metric $\eta_{\mu\nu}$.

According to the [equivalence principle](https://en.wikipedia.org/wiki/Equivalence_principle), the laws of special relativity must also hold locally in a freely falling reference frame. In particular, the locally measured speed of light must still be $c$.

However, in the presence of gravity spacetime can be curved. We therefore generalize the Minkowski metric to a position-dependent metric $g_{\mu\nu}(x)$ and replace the partial derivative $\partial_\mu$ by the [covariant derivative](https://en.wikipedia.org/wiki/Covariant_derivative) $\nabla_\mu$, which accounts for the variation of the coordinate basis from point to point and can be expressed using the [Christoffel symbols](https://en.wikipedia.org/wiki/Christoffel_symbols) $\Gamma$:

$$
  \nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\rho}V^\rho
$$

For general relativity the wave operator acting on a scalar field generalizes to:

$$
  \eta^{\mu\nu}\partial_\mu\partial_\nu
  \quad\longrightarrow\quad
  g^{\mu\nu}\nabla_\mu\nabla_\nu
$$

For the four-potential $A^\mu=(\phi/c,\mathbf A)$ the curvature of spacetime adds another term. Since covariant derivatives do not commute, Maxwell's equations in the Lorenz gauge $\nabla_\mu A^\mu=0$ become

$$
  \nabla^\mu\nabla_\mu A^\nu-R^\nu{}_\mu A^\mu=\mu_0 j^\nu,
$$

where $R_{\mu\nu}$ is the [Ricci tensor](https://en.wikipedia.org/wiki/Ricci_curvature).

While in special relativity the geometry of spacetime is fixed, in general relativity it is itself a dynamical quantity determined by [Einstein's field equations](https://en.wikipedia.org/wiki/Einstein_field_equations):

$$
  R_{\mu\nu}-\frac{1}{2}Rg_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}
$$

Here $\Lambda$ is the [cosmological constant](https://en.wikipedia.org/wiki/Cosmological_constant), not the transformation matrix from before. Its term has a minus sign because we use the metric signature $(+,-,-,-)$. With the opposite signature $(-,+,+,+)$ the sign is positive.

By [Lovelock's theorem](https://en.wikipedia.org/wiki/Lovelock%27s_theorem) the form of the left-hand side follows from assuming:

- General covariance
- Construction from the metric and its derivatives
- Derivatives of the metric limited to second order
- Compatibility with local energy-momentum conservation
- Four spacetime dimensions

The constant $8\pi G/c^4$ is then fixed by requiring that we recover Newton's law of gravity for weak fields and slow motion.
