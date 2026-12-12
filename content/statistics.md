---
title: "Notes on Statistics"
pubDate: 2025-10-01
description: Notes and theorems about the estimation of parameters with Bayesian and Frequentist methods and their convergence in the limit of many observations.
---

Some notes and theorems about the estimation of parameters with Bayesian and Frequentist methods and their convergence in the limit of many observations.

### Table of contents

- [Bayesian](#bayesian)
   - [Bayes' Theorem](#bayes-theorem)
   - [Asymptotic behaviour](#asymptotic-behaviour-of-the-likelihood)
   - [Reference prior](#reference-prior)
   - [Credible intervals](#credible-intervals)
   - [Loss functions](#loss-functions)
- [Frequentist](#frequentist)
   - [Maximum Likelihood](#maximum-likelihood)
   - [Confidence Intervals](#confidence-intervals)
   - [Mean squared error](#mean-squared-error-1)
   - [Cramer Rao bound](#cramér-rao-bound)

## Bayesian

### Bayes' Theorem

From the definition of the [conditional probability](https://en.wikipedia.org/wiki/Conditional_probability) $P(X|Y) \equiv \frac{P(X \cap Y)}{P(Y)}$ one gets the Bayes' Theorem:

$$
  P(X|Y)P(Y) = P(X \cap Y) = P(Y|X)P(X)
$$

Bayes' Theorem can be used to estimate the probability $\mathbb{P}(\theta|\mathbf{x})$ of a parameter being $\theta$ after measuring a value $\mathbf{x}$ drawn from a probability distribution $\mathbb{P}_{\theta}(\mathbf{x}) \equiv \mathbb{P}(\mathbf{x}|\theta)$:

$$
  \mathbb{P}(\theta|\mathbf{x}) = \frac{\mathbb{P}(\mathbf{x}|\theta)\mathbb{P}(\theta)}{\mathbb{P}(\mathbf{x})} = \frac{\mathbb{P}(\mathbf{x}|\theta)\mathbb{P}(\theta)}{\int \mathbb{P}(\mathbf{x}|\tilde{\theta})\mathbb{P}(\tilde{\theta}) \mathrm{d}\tilde{\theta}}
$$

Where the fact that conditional probabilities sum up to one was used, implying that:

$$
  \mathbb{P}(\mathbf{x}) = \mathbb{P}(\mathbf{x})\int \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta = \int \mathbb{P}(\mathbf{x}|\theta)\mathbb{P}(\theta)\mathrm{d}\theta
$$

The four probability densities are then:
 - the **posterior** $\mathbb{P}(\theta|\mathbf{x})$ which is the probability of the parameter being $\theta$ considering that $\mathbf{x}$ was measured
 - the **likelihood** $\mathbb{P}(\mathbf{x}|\theta)$ which is the probability of measuring $\mathbf{x}$ for a given parameter $\theta$
 - the **prior** $\mathbb{P}(\theta)$ which is the assumed distribution of the parameter $\theta$ for many repeated experiments
 - the **marginal probability** $\mathbb{P}(\mathbf{x})$ of measuring $\mathbf{x}$ averaged over all possible parameters $\theta$

After the posterior has been found, the new probability $\int \mathbb{P}(\tilde{x}|\theta)\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta$ is called **posterior predictive distribution**.

Since the likelihood $\mathbb{P}(\mathbf{x}|\theta) = \prod_i \mathbb{P}(\mathbf{x}_i|\theta)$ becomes narrower and narrower for more measurements, the posterior becomes more independent of the prior with more measurements.

### Asymptotic behaviour of the likelihood

That the likelihood becomes narrower with more measurements can be seen by rewriting the likelihood function:

$$
  \mathbb{P}(\mathbf{x}|\theta) = \prod_i \mathbb{P}(\mathbf{x}_i|\theta)
  = \exp\left(\sum_i \ln \mathbb{P}(\mathbf{x}_i|\theta)\right)
$$

Taylor expanding the log-likelihood around the maximum $\hat{\theta}$ yields:

$$
  \ln \mathbb{P}(\mathbf{x}|\theta) \approx \ln\mathbb{P}(\mathbf{x}|\hat{\theta}) + \left(\theta-\hat{\theta}\right)\underbrace{\partial_{\theta} \ln\mathbb{P}(\mathbf{x}|\hat{\theta})}_{=\, 0} + \frac{1}{2}\left(\theta-\hat{\theta}\right)^2\underbrace{\partial_{\theta}^2 \ln\mathbb{P}(\mathbf{x}|\hat{\theta})}_{\to\ -I(\hat{\theta})}
$$

> The Fisher information $I(\theta)$ is defined as
>
> $$
>  I(\theta)\equiv -\mathbb{E}\left[\partial_{\theta}^2\ln\mathbb{P}(\mathbf{x}|\theta)\right] = \mathbb{E}\left[\left(\partial_{\theta}\ln\mathbb{P}(\mathbf{x}|\theta)\right)^2\right]
> $$
>
> It scales linearly with the number of measurements, since
> 
> $$
>  I(\theta)\equiv -\mathbb{E}\left[\sum_i\partial_{\theta}^2\ln\mathbb{P}(\mathbf{x}_i|\theta)\right] \equiv nI_0
> $$
> 

The **likelihood** thus becomes asymptotically:

$$
  \mathbb{P}(\mathbf{x}|\theta) \ \overset{n\to\infty}{\to}\  \mathbb{P}(\mathbf{x}|\hat{\theta}) e^{-\frac{1}{2}\left(\theta-\hat{\theta}\right)^2 I(\hat{\theta})}
$$

The **posterior** then becomes independent of the **prior** in the limit of infinitely many measurements:

$$
  \mathbb{P}(\theta|\mathbf{x})
  = \frac{\mathbb{P}(\mathbf{x}|\theta)\mathbb{P}(\theta)}{\int \mathbb{P}(\mathbf{x}|\tilde{\theta})\mathbb{P}(\tilde{\theta}) \mathrm{d}\tilde{\theta}}
  \ \overset{n\to\infty}{\to}\ \frac{e^{-\frac{1}{2}\left(\theta-\hat{\theta}\right)^2 I(\hat{\theta})}}{\sqrt{2\pi / I(\hat{\theta})}}
$$

**Example of the likelihood function for a binomial distribution with $p = 0.4$**

![Likelihood function for a binomial distribution.](/likelihood.svg)


### Reference prior

A flat prior $\mathbb{P}(\theta)=1$ seems like a sensible choice when having no prior information, but is not invariant under reparameterizations: For example $\mathbb{P}(\sigma)\,\mathrm{d}\sigma=1$ implies $\mathbb{P}(\sigma^2)\,\mathrm{d}\sigma^2=\frac{\mathrm{d}\sigma^2}{2\sigma}$, even though they are the same parameter. A more sensible choice of prior is one that maximizes the difference between prior and posterior distribution. This difference can be measured by the [Kullback-Leibler divergence](https://en.wikipedia.org/wiki/Kullback–Leibler_divergence):


$$
  \iint \mathbb{P}(\theta)\mathbb{P}(\mathbf{x}|\theta)\ln \left(\frac{\mathbb{P}(\theta|\mathbf{x})}{\mathbb{P}(\theta)}\right)\mathrm{d}\theta\mathrm{d}\mathbf{x}
  \approx -\iint \mathbb{P}(\theta)\mathbb{P}(\mathbf{x}|\theta) \left[\frac{I(\hat{\theta})}{2}\left(\theta-\hat{\theta}\right)^2+\ln \left(\frac{\mathbb{P}(\theta)}{\sqrt{I(\hat{\theta})}}\right)-\ln(\sqrt{1/2\pi})\right]\mathrm{d}\theta\mathrm{d}\mathbf{x}
$$

Performing the $\mathbf{x}$ integration yields:

$$
  \iint \mathbb{P}(\theta)\mathbb{P}(\mathbf{x}|\theta)\ln \left(\frac{\mathbb{P}(\theta|\mathbf{x})}{\mathbb{P}(\theta)}\right)\mathrm{d}\theta\mathrm{d}\mathbf{x}
  \approx \ln(\sqrt{1/2\pi e})- \int \mathbb{P}(\theta)\ln \left(\frac{\mathbb{P}(\theta)}{\sqrt{I(\theta)}}\right)\mathrm{d}\theta
$$

This expression becomes maximal for **Jeffrey's prior**:

$$
  \mathbb{P}(\theta) = \sqrt{I(\theta)} \equiv \sqrt{\mathbb{E}\left[\left(\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)\right)^2\right]}
$$

### Credible intervals

From the posterior $\mathbb{P}(\theta|\mathbf{x})$ one can determine a range $[\theta_{\textrm{min}}, \theta_{\textrm{max}}]$ in which $\theta$ lies with probability $1-\alpha$, called credible interval:

$$
  P(\theta\leq \theta_{\textrm{max}}|\mathbf{x})=\int_{-\infty}^{\theta_{\textrm{max}}} \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta \overset{!}{=} 1-\alpha/2 \overset{!}{=} \int^{\infty}_{\theta_{\textrm{min}}} \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta = P(\theta\geq \theta_{\textrm{min}}|\mathbf{x})
$$

### Loss functions

Instead of stating the full posterior $\mathbb{P}(\theta|\mathbf{x})$, one can characterise the distribution by a value $\hat{\theta}$ that minimizes on average a loss function $\mathbb{E}[L] \equiv \int L(\hat{\theta},\theta)\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta$ over the posterior $\mathbb{P}(\theta|\mathbf{x})$. Possible loss functions include:

#### Mean squared error

The loss function $L=\left|\hat{\theta}-\theta\right|^2$  is minimized by the **mean** of $\mathbb{P}(\theta|\mathbf{x})$ since one requires:

$$
  \frac{\partial}{\partial \hat{\theta}} \int \left|\hat{\theta}-\theta\right|^2 \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta = 2\left(\hat{\theta}-\int \theta\,\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta\right) \overset{!}{=} 0
$$

Where was used that $\hat{\theta}$ must be independent of $\theta$. Plugging the mean back into the average squared error shows that the error is then given by the variance of the posterior.

> This can alternatively be seen directly from the average loss function:
> 
> $$
> \mathbb{E}[(\hat{\theta}-\theta)^2] = \mathbb{E}[(\hat{\theta}-\mathbb{E}[\theta])^2 + (\theta - \mathbb{E}[\theta])^2] \geq \mathbb{E}[(\theta - \mathbb{E}[\theta])^2]
> $$
>

#### Mean absolute error

The loss function $L=\left|\hat{\theta}-\theta\right|^1$  is minimized by the **median** of $\mathbb{P}(\theta|\mathbf{x})$ since one requires:

$$
\begin{aligned}
  \frac{\partial}{\partial \hat{\theta}} \int \left|\hat{\theta}-\theta\right|^1 \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta
  &=  \frac{\partial}{\partial \hat{\theta}} \left( \int_{-\infty}^{\hat{\theta}} \left(\hat{\theta}-\theta\right)\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta+\int_{\hat{\theta}}^{\infty} \left(\theta-\hat{\theta}\right)\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta\right)\\
  &= \int_{-\infty}^{\hat{\theta}} \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta - \int_{\hat{\theta}}^{\infty} \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta \overset{!}{=} 0
\end{aligned}
$$

Where by definition the median is the value for that the cumulative probabilities above and below are equal.

#### Mean 0-1 error

The loss function $L=\left|\hat{\theta}-\theta\right|^0$ where $0^0 \equiv 0$ is minimized by the **mode** of $\mathbb{P}(\theta|\mathbf{x})$ since one requires:

$$
  \frac{\partial}{\partial \hat{\theta}} \int \left|\hat{\theta}-\theta\right|^0 \mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta = \frac{\partial}{\partial \hat{\theta}} \left(1 - \int \delta\left(\hat{\theta}-\theta\right)\mathbb{P}(\theta|\mathbf{x})\mathrm{d}\theta\right)
  = -\frac{\partial \mathbb{P}(\hat{\theta}|x)}{\partial \hat{\theta}}  \overset{!}{=} 0
$$

Luckily for **unimodal and symmetric distributions** (e.g. the normal distribution) the **mean, median and mode are the same**. In the following we will concentrate on the mean squared error.
> **Example of the normal distribution**
>
> With $\overline{x} = \sum_i x_i/n$ and $S=\sum_i(x_i-\overline{x})^2$ the likelihood function can be written as
>
> $$
> \begin{aligned}
>   \mathbb{P}(\mathbf{x}|\mu,\sigma)
>   &= \prod_i \frac{e^{-\frac{(x_i-\mu)^2}{2\sigma^2}}}{\sqrt{2\pi \sigma^2}}
>   = \frac{e^{-\frac{S+n(\overline{x}-\mu)^2}{2\sigma^2}}}{(2\pi \sigma^2)^{n/2}}
> \end{aligned}
> $$
>
> We use the [reference prior](https://www.uv.es/~bernardo/BBS2013.pdf#page=14) $\mathbb{P}(\mu,\sigma)\propto 1/\sigma$ for estimating $\mu$ with unknown $\sigma>0$. The joint Jeffreys prior would be proportional to $1/\sigma^2$ since $I_0(\mu,\sigma)=\mathrm{diag}(1,2)/\sigma^2$.
>
> For $n>1$ and $S>0$ the posterior can be normalized. Writing $\nu=n-1$ and integrating first over $\mu$ yields
>
> $$
> \begin{aligned}
>   Z(\mathbf{x}) &= \iint\mathbb{P}(\mathbf{x}|\mu,\sigma)\,\mathrm{d}\mu\,\frac{\mathrm{d}\sigma}{\sigma}\\
>   &= \int_0^\infty \frac{e^{-S/(2\sigma^2)}}{\sqrt{n}(2\pi)^{\nu/2}\sigma^n}\,\mathrm{d}\sigma\\
>   &= \frac{\Gamma(\nu/2)}{2\sqrt{n}(\pi S)^{\nu/2}}
> \end{aligned}
> $$
>
> This normalization constant depends on the arbitrary prefactor of the improper prior. Integrating out $\sigma$ gives a [Student's t distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution) with $\nu$ degrees of freedom for the mean.
>
> $$
> \begin{aligned}
>   &\mathbb{P}(\mu|\mathbf{x}) = \frac{1}{Z(\mathbf{x})}\int_0^\infty\mathbb{P}(\mathbf{x}|\mu,\sigma)\frac{\mathrm{d}\sigma}{\sigma}\\
>   &\quad = \frac{\Gamma(n/2)}{\Gamma(\nu/2)}\sqrt{\frac{n}{\pi S}}
>   \left(1+\frac{n(\overline{x}-\mu)^2}{S}\right)^{-n/2}
> \end{aligned}
> $$
>
> Its mean $\overline{x}$ exists for $n>2$ and its variance $S/[n(n-3)]$ for $n>3$.
>
> Integrating out $\mu$ yields the posterior of the standard deviation. Changing variables to $v=\sigma^2$ with $\mathrm{d}\sigma=\mathrm{d}v/(2\sqrt v)$ gives the [scaled inverse $\chi^2$ distribution](https://en.wikipedia.org/wiki/Scaled_inverse_chi-squared_distribution) of the variance.
>
> $$
>   \mathbb{P}(\sigma|\mathbf{x}) = \frac{2(S/2)^{\nu/2}}{\Gamma(\nu/2)}\,\frac{e^{-S/(2\sigma^2)}}{\sigma^n}
> $$

> **Example of the binomial distribution**
>
> For $x$ successes in $n$ trials Jeffreys' prior $\mathbb{P}(p)=1/(\pi\sqrt{p(1-p)})$ yields a beta distribution with parameters $x+\frac12$ and $n-x+\frac12$. Its mean is
>
> $$
> \hat{p}(x) = \frac{\int_0^1 p\,\mathbb{P}(x|p)\mathbb{P}(p)\,\mathrm{d}p}{\int_0^1 \mathbb{P}(x|p)\mathbb{P}(p)\,\mathrm{d}p} = \frac{x+\frac{1}{2}}{n+1}
> $$
>
> and the posterior mean squared error is
>
> $$
> \begin{aligned}
> (\Delta \hat{p})^2 &= \int_0^1 p^2\,\mathbb{P}(p|x)\,\mathrm{d}p - \hat{p}(x)^2\\
> &= \frac{(n-x+\frac{1}{2})(x+\frac{1}{2})}{(n+2)(n+1)^2}
> \end{aligned}
> $$

## Frequentist

An alternative to the Bayesian method is to not assume a prior/posterior distribution for $\theta$, instead relying on the **mode of the likelihood function** and looking at the distribution of the possible measurements $x$ instead of $\theta$.

### Maximum Likelihood

A way of parameter estimation is the maximum likelihood method where the estimator $\hat{\theta}$ is given by the condition that $\hat{\theta}$ maximizes the likelihood, where $\partial_\theta \ln \mathbb{P}(\mathbf{x}|\hat{\theta}) = 0$. The Taylor expansion of the likelihood around  $\hat{\theta}$ is thus:

$$
   \partial_\theta\ln\mathbb{P}(\mathbf{x}|\theta) \approx \underbrace{\partial_\theta\ln\mathbb{P}(\mathbf{x}|\hat{\theta})}_{=\,0} + \left(\theta-\hat{\theta}\right)\partial_\theta^2 \ln\mathbb{P}(\mathbf{x}|\hat{\theta})
$$

This difference converges by the central limit theorem, the law of large numbers and Slutsky's theorem to the normal distribution:

$$
   \theta-\hat{\theta} \approx \frac{\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)}{\partial_\theta^2 \ln\mathbb{P}(\mathbf{x}|\hat{\theta})} = \frac{\sum_i \partial_\theta \ln\mathbb{P}(\mathbf{x}_i|\theta)}{\sum_i \partial_\theta^2 \ln\mathbb{P}(\mathbf{x}_i|\hat{\theta})} \overset{n\to\infty}{\to} \frac{\mathcal{N}\left(0,\mathbb{E}\left[\left(\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)\right)^2\right]\right)}{\mathbb{E}[\partial_\theta^2 \ln\mathbb{P}(\mathbf{x}|\hat{\theta})]}
$$

Where was used that the derivative of the logarithm vanishes in expectation:

$$
  \mathbb{E}\left[\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)\right] = \int \mathbb{P}(\mathbf{x}|\theta)\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)\mathrm{d}x = \partial_\theta \mathbb{E}[1] = 0
$$

If the estimator converges to the true value $\hat{\theta} \to \theta$, then by scaling $\hat{\theta}$ is normally distributed:

$$
   \theta-\hat{\theta} \to  \mathcal{N}\left(0, \frac{1}{I(\theta)}\right)
$$


### Confidence Intervals

The confidence interval $[\hat{\theta}_\textrm{min},\hat{\theta}_\textrm{max}]$ is the analog of the credible interval, where after repeated measurements the true parameter $\theta$ is included $1-\alpha$ of the time. For a given $x$ the confidence interval can be found from:

$$
  P(X\leq x|\hat{\theta}_{\textrm{min}})=\int_{-\infty}^x \mathbb{P}(\mathbf{x}'|\hat{\theta}_{\textrm{min}})\mathrm{d}x' \overset{!}{=} 1-\alpha/2 \overset{!}{=} \int_x^{\infty} \mathbb{P}(\mathbf{x}'|\hat{\theta}_{\textrm{max}})\mathrm{d}x' = P(X\geq x|\hat{\theta}_{\textrm{max}})
$$

### Mean squared error

The mean squared error is taken as the squared difference between estimated parameter $\hat{\theta}$ and the true parameter $\theta$ over all possible $x$:

$$
  \mathbb{E}\left[\left(\hat{\theta}-\theta\right)^2\right] = \underbrace{\left(\mathbb{E}\left[\hat{\theta}\right]-\theta\right)^2}_{\textrm{bias}^2} + \underbrace{\mathbb{E}\left[\hat{\theta}^2\right] - \mathbb{E}\left[\hat{\theta}\right]^2}_{\textrm{variance}}
$$

For unbiased estimators the mean squared error equals the variance of the estimator.

> Estimating for example the parameter $p$ of a binomial trial with the maximum likelihood estimator yields:
>
> $$
> \hat{p}(x) = \frac{x}{n}
> $$
>
> $$
> (\Delta \hat{p})^2 = \sum_x\binom{n}{x}p^x(1-p)^{n-x}\left(\frac{x}{n}-p\right)^2 = \frac{p-p^2}{n}
> $$

### Cramér-Rao bound

Defining the scalar product $\mathbb{E}\left[f(x)g(x)\right]$ one gets from the [Cauchy–Schwarz inequality](https://en.wikipedia.org/wiki/Cauchy–Schwarz_inequality) that the variance of an estimator $\hat{\theta}$ is bounded by the [Fisher information](https://en.wikipedia.org/wiki/Fisher_information):

$$
  \left(\partial_\theta\mathbb{E}[\hat{\theta}]\right)^2 = \mathbb{E}\left[(\hat{\theta}-\theta) \partial_\theta \ln \mathbb{P}(\mathbf{x}|\theta)\right]^2 \leq \mathbb{E}\left[\left(\hat{\theta}-\theta\right)^2\right]\mathbb{E}\left[\left(\partial_\theta \ln\mathbb{P}(\mathbf{x}|\theta)\right)^2\right]
$$

For unbiased estimators $\left(\mathbb{E}[\hat{\theta}] = \theta \right)$ this gives a lower bound on the mean squared error as the inverse of the fisher information $I(\theta)$:

$$
  \mathbb{E}\left[\left(\hat{\theta}-\theta\right)^2\right] \geq \frac{1}{I(\theta)} 
$$

> The Cauchy-Schwarz inequality follows from:
>
> $$
> \mathbb{E}\left[\left(\frac{\mathbf{x}}{\sqrt{\mathbb{E}[\mathbf{x}^2]}} - \frac{\mathbf{y}}{\sqrt{\mathbb{E}[\mathbf{y}^2]}}\right)^2\right] = 2 - \frac{2\mathbb{E}[\mathbf{x}\mathbf{y}]}{\sqrt{\mathbb{E}[\mathbf{x}^2]\mathbb{E}[\mathbf{y}^2]}} \geq 0
> $$
>