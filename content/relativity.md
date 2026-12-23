---
title: "Principle of relativity"
pubDate: 2027-01-01
categories: [Physics]
description: According to the principle of relativity it is impossible to determine whether one is at rest in an absolute sense. With Maxwell's equations this yields the Lorentz transformations.
---

Suppose two persons, Alice and Bob, are floating in outer space. One could now ask: **Are they at rest or moving with constant velocity relative to the universe?**

![Alice and Bob in space](/space.svg)


## Classical mechanics

Using classical mechanics this question can not be answered on a fundamental level. Denoting Alice's position as $ \mathbf r_1 $ and Bob's as $ \mathbf r_2 $. Newton's second law takes on the following form for all classical mechanical forces (which only depend on the distance between Alice and Bob): 

$$
  m_1\ddot{\mathbf r}_1 = \mathbf F(\mathbf r_1-\mathbf r_2) = -m_2\ddot{\mathbf r}_2
$$

If we add constant motion of velocity $\mathbf v $ to $ \mathbf r_{1,2} \mapsto \mathbf r_{1,2} + \mathbf v t $, then Newton's second law **remains unchanged**:

$$
\begin{gather*}
  \partial_t^2 m_1(\mathbf r_1+\mathbf vt) = \mathbf F(\mathbf r_1+\mathbf vt-\mathbf r_2-\mathbf vt) = -\partial_t^2 m_2(\mathbf r_2+\mathbf vt) \\
  \iff m_1\ddot{\mathbf r}_1 = \mathbf F(\mathbf r_1-\mathbf r_2) = -m_2\ddot{\mathbf r}_2
\end{gather*}
$$

The $ \mathbf v t $ terms vanish in the second derivative and cancel in the argument of the force. Thus we can not determine whether they are at rest or in constant motion from classical mechanics, since all fundamental laws of physics look exactly the same. This is called the **principle of relativity**.

## Waves

To find out whether they are at rest or moving, Alice could hum at a reference frequency $ f_0 $. If Alice and Bob are at rest relative to the air between them, the wavelength is $ \lambda_0=c/f_0 $, where $ c $ denotes the speed of sound.

Since Alice and Bob move together, Bob measures the same frequency $ f = f_0 $ that Alice emits. The sound waves arriving at Bob propagate with velocity $ c-v $ relative to him, so he will measure a shifted wavelength $ \lambda $:

$$
  \lambda = \frac{c-v}{f_0} = \left(1-\frac{v}{c}\right)\lambda_0
$$

So if Bob measures $ \lambda=\lambda_0 $ they are at rest, and otherwise they are moving.

Unfortunately, sound waves need a medium to travel, so in empty space Bob can not possibly hear Alice. And if we add a medium between them, then we can find out whether they are moving or not - but only relative to the medium.

![Alice and Bob in space](/space-sound.svg)

## Electromagnetism

Electromagnetic waves in contrast need no medium. So we could let Alice emit light waves with wavelength $ \lambda_0 $ and let Bob measure the wavelength $ \lambda $ of the light arriving at him. 

The crucial experimental observation is that **this does not work**. Bob will always measure $ \lambda = \lambda_0 $, since the speed of light in vacuum is the same in every inertial frame:
$$
  \lambda=\frac{c}{f_0}=\lambda_0
$$
Thus we cannot determine their common motion by measuring the wavelength of light, and **the principle of relativity holds for the laws of electromagnetism** experimentally.

![Alice and Bob in space](/space-light.svg)

## Lorentz transformations

Using the [four potential](https://en.wikipedia.org/wiki/Electromagnetic_four-potential) in the Lorenz gauge Maxwell's equations can be written compactly as:

$$
  \left(\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2\right)\begin{pmatrix}\phi \\ \mathbf A\end{pmatrix} = \begin{pmatrix}\frac{1}{\varepsilon_0}\,\rho \\ \mu_0\,\mathbf j\end{pmatrix}
$$

But with our previous relation $ \mathbf r' = \mathbf r + \mathbf v t $ and $ t' = t $ this law changes its form by the chain rule to:

$$
  \left[\left(\frac{1}{c}\frac{\partial}{\partial {t'}}+\frac{\mathbf v\cdot\nabla'}{c}\right)^2 - {\nabla'}^2\right]
  \begin{pmatrix}\phi \\ \mathbf A\end{pmatrix}
  = \begin{pmatrix}\frac{1}{\varepsilon_0}\,\rho \\ \mu_0\,\mathbf j\end{pmatrix}
$$

Accordingly $ \mathbf r' = \mathbf r + \mathbf v t $ can not be the correct transformation between inertial frames, since we could find out whether we are at motion by measuring the relation between the four potential $(\phi,\mathbf A)$ and the four current $(\rho, \mathbf j)$.

From the principle of relativity **the electromagnetic laws must remain unchanged for constant motion**, and we get the condition:

$$
  \frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2
  \overset{!}{=} \frac{1}{c^2}\frac{\partial^2}{\partial t'^2}-\nabla'^2
$$

From this the [Lorentz transformation](https://en.wikipedia.org/wiki/Lorentz_transformation) can be derived:

$$
  \mathbf r' = \mathbf r + (\gamma-1)\frac{\mathbf v\cdot\mathbf r}{v^2}\mathbf v-\gamma\mathbf vt \qquad
  t' = \gamma\left(t-\frac{\mathbf v\cdot\mathbf r}{c^2}\right)
$$

where $ \gamma \equiv 1/\sqrt{1-v^2/c^2} $ is called the [Lorentz factor](https://en.wikipedia.org/wiki/Lorentz_factor).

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

Hence the set of all transformations that leave the wave operator unchanged is characterized by:

$$
  \Lambda^\top\eta\Lambda=\eta
$$

This includes the previous hyperbolic rotations between space and time (also called Lorentz boosts)

$$
  \mathbf r' = \mathbf r + (\gamma-1)\frac{\mathbf v\cdot\mathbf r}{v^2}\mathbf v-\gamma\mathbf vt \qquad
  t' = \gamma\left(t-\frac{\mathbf v\cdot\mathbf r}{c^2}\right),
$$

and Euclidean rotations in space, as well as combinations of both.

## General relativity

In special relativity we assume that spacetime is flat and thus described everywhere by the same Minkowski metric $\eta_{\mu\nu}$.

According to the [equivalence principle](https://en.wikipedia.org/wiki/Equivalence_principle), the laws of special relativity must also hold locally in a freely falling reference frame. In particular, the locally measured speed of light must still be $c$.

However, in the presence of gravity spacetime can be curved. We therefore generalize the Minkowski metric to a position-dependent metric $g_{\mu\nu}(x)$ and replace the partial derivative $\partial_\mu$ by the [covariant derivative](https://en.wikipedia.org/wiki/Covariant_derivative) $\nabla_\mu$, which accounts for the variation of the coordinate basis from point to point and can be expressed using the [Christoffel symbols](https://en.wikipedia.org/wiki/Christoffel_symbols) $\Gamma$:
$$
  \nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\rho}V^\rho
$$

For general relativity the wave operator generalizes to:

$$
  \eta^{\mu\nu}\partial_\mu\partial_\nu
  \quad\longrightarrow\quad
  g^{\mu\nu}\nabla_\mu\nabla_\nu
$$

While in special relativity the geometry of spacetime is fixed, in general relativity it is itself a dynamical quantity determined by [Einstein's field equations](https://en.wikipedia.org/wiki/Einstein_field_equations):

$$
  R_{\mu\nu}-\frac{1}{2}Rg_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}
$$

These equations can be derived by assuming:

- General covariance
- Construction from the metric and its derivatives
- Derivatives of the metric limited to second order
- Compatability with local energy-momentum conservation
- Four spacetime dimensions

