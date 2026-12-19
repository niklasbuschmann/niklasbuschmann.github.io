---
title: "Proof of the multivariate Cramér-Rao bound"
pubDate: 2026-09-01
description: The bound shows how Fisher information limits the precision of (joint) parameter estimates.
---

How accurately can an unknown parameter be estimated from a finite sample? The [Cramér-Rao bound](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound) provides a lower limit on the variance of an estimator:

$$
  \mathbf I(\boldsymbol\theta) \succeq \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle^\intercal\boldsymbol{\Sigma}^{-1}\partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle
$$

The multivariate case can be proven by the fact that the mean $\langle\partial_{\boldsymbol{\theta}} \ln \mathbb{P}\rangle=\partial_{\boldsymbol{\theta}} (1)$ vanishes and that any covariance matrix is positive semi-definite $\Sigma \equiv \mathrm{Cov}(\mathbf X, \mathbf X) \succeq 0$.

From this follows the positive semi-definiteness of the following matrix, where $\delta \mathbf X \equiv \mathbf X - \langle \mathbf X \rangle$:

$$
  \begin{pmatrix}
    \langle(\partial_{\boldsymbol{\theta}}\ln \mathbb{P})^2\rangle & \langle\delta \mathbf X\, \partial_{\boldsymbol{\theta}}\ln \mathbb{P}\rangle^\intercal \\
    \langle\delta \mathbf X\, \partial_{\boldsymbol{\theta}}\ln \mathbb{P}\rangle & \langle\delta \mathbf X\delta \mathbf X^\intercal\rangle
  \end{pmatrix} = \begin{pmatrix}
    \mathbf I(\boldsymbol\theta) & \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle^\intercal \\
    \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle & \boldsymbol{\Sigma}
  \end{pmatrix}\succeq 0
$$

The diagonal entries are equal by definition and the off-diagonal entries hold since:

$$
  \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle = \sum_i\mathbf  X_i\partial_{\boldsymbol{\theta}}\mathbb{P}_i 
  =\sum_i\mathbf X_i\mathbb{P}_i\partial_{\boldsymbol{\theta}}\ln \mathbb{P}_i\\
  =\langle\mathbf X\, \partial_{\boldsymbol{\theta}}\ln \mathbb{P}\rangle
  =\langle(\mathbf X-\langle\mathbf X\rangle)\, \partial_{\boldsymbol{\theta}}\ln \mathbb{P}\rangle
$$

Applying the [Schur-complement](https://en.wikipedia.org/wiki/Schur_complement#Conditions_for_positive_definiteness_and_semi-definiteness) criterion to the first equation yields the Cramér-Rao bound:

$$
  \mathbf I(\boldsymbol\theta) \succeq \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle^\intercal\boldsymbol{\Sigma}^{-1}\partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle
$$

> The Schur-complement criterion establishes the equivalence for a symmetric matrix:
> 
> $$
>   \begin{pmatrix}\mathbf A & \mathbf B \\ \mathbf B^\intercal & \mathbf C\end{pmatrix} \succeq 0 \iff \mathbf C\succ 0\ \land\ \mathbf A\succeq \mathbf B \mathbf C^{-1} \mathbf B^\intercal
> $$
> 
> This can be seen by using the following transformation:
>
> $$
>    \begin{pmatrix}\mathbb{I} & -\mathbf B\mathbf C^{-1}\\ 0 & \mathbb{I}\end{pmatrix}\begin{pmatrix}\mathbf A & \mathbf B \\ \mathbf B^\intercal & \mathbf C\end{pmatrix}\begin{pmatrix}\mathbb{I} & 0 \\ -\mathbf C^{-1}\mathbf B^\intercal & \mathbb{I}\end{pmatrix}
>    =\begin{pmatrix}\mathbf A-\mathbf B \mathbf C^{-1}\mathbf B^\intercal & 0 \\ 0 & \mathbf C \end{pmatrix}
>    \succeq 0
> $$
> 


Proof by [Dave Zachariah and Petre Stoica](https://arxiv.org/abs/1611.07712).
