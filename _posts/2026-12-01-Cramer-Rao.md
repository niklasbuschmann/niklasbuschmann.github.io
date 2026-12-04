---
title: "Proof of the multivariate Cramér-Rao bound"
date: 2021-12-01
description: Proof of the multivariate Cramér-Rao bound
mathjax: true
layout: post
---

From \\( \langle\partial_{\boldsymbol{\theta}} \ln \mathbb{P}\rangle=0 \\) and the positive semi-definiteness \\( \Sigma \succeq 0\\) of any covariance matrix \\( \boldsymbol\Sigma = \mathrm{Cov}(\delta \mathbf X \delta \mathbf X^\intercal)\\) one has:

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

Using the [Schur-complement](https://en.wikipedia.org/wiki/Schur_complement#Conditions_for_positive_definiteness_and_semi-definiteness) of the first equation yields the Cramér-Rao bound:

$$
  \mathbf I(\boldsymbol\theta) \succeq \partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle^\intercal\boldsymbol{\Sigma}^{-1}\partial_{\boldsymbol{\theta}}\langle\mathbf X\rangle
$$

Proof by [Dave Zachariah and Petre Stoica](https://arxiv.org/abs/1611.07712).
