---
title: "Common probability distributions"
pubDate: 2025-10-30
categories: [Statistics]
description: Derivations of common probability distributions, including the Normal, Student t, χ, Poisson and Erlang distribution.
---

### Table of contents

- [Sum of random variables](#probability-of-finding-a-sum-of-random-variables)
- [Normal distribution](#normal-distribution)
- [$\chi$ distribution](#-chi--distribution)
- [Student-t distribution](#student-t-distribution)
- [Multinomial distribution](#multinomial-coefficient)
- [Poisson distribution](#poisson-distribution)
- [Erlang distribution](#erlang-distribution)

### Probability of finding a sum of random variables

The probability density $\mathbb{P}(s)$ of finding the sum $s = \sum_i x_i$ of $n$ random variables distributed by $\textrm{p}_i(x_i)$ can be written using the [Delta distribution](https://en.wikipedia.org/wiki/Dirac_delta_function) as:

$$
  \mathbb{P}( s) = \int \delta\left(s-\sum_i x_i\right)\textrm{p}_1(x_1) \dots \textrm{p}_n(x_n)\mathrm{d}x_1 \dots \mathrm{d}x_n  = \int \delta\left(s-\sum_i x_i\right)\prod_i \textrm{p}_i(x_i) \mathrm{d}x_i
$$

Calculating the Fourier transform $\hat{\mathbb{P}}(k)$ yields:

$$
  \hat{\mathbb{P}}(k) = \int e^{-ik s}\mathbb{P}(s)\mathrm{d}s = \int e^{-ik \sum_i x_i}\prod_i \textrm{p}_i(x_i) \mathrm{d}x_i = \prod_i \hat{\textrm{p}}_i(k)
$$

The original $\mathbb{P}(s)$ can now be recovered from the inverse Fourier transform:

$$
  \mathbb{P}(s)
  = \frac{1}{2\pi} \int e^{ik s}\prod_i \hat{\textrm{p}}_i(k)\mathrm{d}k
$$

Looking at the probability density $\mathbb{P}(y)$ of finding the mean $y \equiv s/n$ instead yields:

$$
  \mathbb{P}(y)
  = \frac{n}{2\pi} \int e^{ik ny}\prod_i \hat{\textrm{p}}_i(k)\mathrm{d}k  = \frac{1}{2\pi} \int e^{i\tilde{k} y}\prod_i \hat{\textrm{p}}_i(\tilde{k}/n)\mathrm{d}\tilde{k}
$$

### Normal distribution

Taylor expanding any Fourier transformed $\hat{\textrm{p}}(k)$ around $k = 0$ yields:

$$
  \hat{\textrm{p}}(k) = \sum_m \frac{\partial_k^m \hat{\textrm{p}}(0)}{m!}k^m  = 1 - ik \langle x \rangle + \frac{i^2k^2\langle x^2 \rangle}{2} + \dots
$$

For the sum of identically distributed variables one has $\prod_i \hat{\textrm{p}}_i(k) = \hat{\textrm{p}}(k)^n$.

The Taylor series of $\ln  \hat{\mathbb{P}}(k/n)$ is up to second order:

$$
\begin{aligned}
  \ln  \hat{\mathbb{P}}(k/n) = \ln \hat{\textrm{p}}(k/n)^n
  &= n\ln\left(1 - \frac{ik \langle x \rangle}{n} + \frac{i^2k^2\langle x^2 \rangle}{2n^2} + \dots \right) \\
  &= -ik \underbrace{\langle x \rangle}_{\equiv \,\mu} - \frac{k^2}{2n}\underbrace{(\langle x^2 \rangle-\langle x \rangle^2)}_{\equiv \, \sigma^2}+\mathcal{O}(n^{-2})
\end{aligned}
$$

The probability density $\mathbb{P}(y)$ can then be derived from the inverse Fourier transformation:

$$
  \mathbb{P}(y) \approx \frac{1}{2\pi} \int e^{iky}e^{-ik \mu-k^2 \sigma^2/2n}\mathrm{d}k
  = \frac{e^{-\frac{(y-\mu)^2}{2\sigma^2/n}}}{\sqrt{2\pi \sigma^2/n}}
$$

![Normal densities of the sample mean for 1, 4, and 9 independent standard normal draws, narrowing around zero as the sample size grows.](/normal.svg)


### $\chi$ distribution

The probability of finding the root of the sum of squares of $n$ standard-normal distributed random variables is proportional to the surface area of a [$n$ dimensional sphere](https://en.wikipedia.org/wiki/N-sphere#Volume_and_area):

$$
  \mathbb{P}(\chi) = \int\delta\left(\chi-\sqrt{\sum_ix_i^2}\right)\prod_i \frac{e^{-x_i^2/2}}{\sqrt{2\pi}}\mathrm{d}x_i
  = \int\mathrm{d}A\int\delta(\chi-r)\frac{e^{-r^2/2}}{\sqrt{2\pi}^n}r^{n-1}\mathrm{d}r
  = \frac{e^{-\chi^2/2}\chi^{n-1}}{\sqrt{2^{n-2}}\Gamma\left(\frac{n}{2}\right)}
$$

> The surface area of the n-dimensional sphere can be calculated from:
>
> $$
> 1=\prod_i \int\frac{e^{-x_i^2/2}}{\sqrt{2\pi}}\mathrm{d}x_i = \int \mathrm{d}A \int \frac{e^{-r^2/2}r^{n-1}}{\sqrt{2\pi}^n}\mathrm{d}r = \int \mathrm{d}A \int \frac{e^{-t}t^{\frac{n}{2}-1}}{2\sqrt{\pi^n}}\mathrm{d}t \equiv \frac{\Gamma\left(\frac{n}{2}\right)}{2\sqrt{\pi^n}} \int \mathrm{d}A
> $$
>
> Where the gamma function is defined as $\Gamma(x) \equiv \int_0^\infty e^{-t}t^{x-1}\mathrm{d}t$.

![Chi densities for 1, 3, and 6 degrees of freedom, with the peak moving toward larger lengths.](/chi.svg)

#### $\chi^2$ distribution

A change of variables yields the distribution for the sum of squares, called the [$\chi^2$ distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution):

$$
  \mathbb{P}(\chi^2) = \textrm{p}(\chi)\frac{\mathrm{d} \chi}{\mathrm{d} \chi^2} = \frac{e^{-\chi^2/2}\chi^{n-2}}{\sqrt{2^n}\Gamma\left(\frac{n}{2}\right)}
$$

![Chi-squared densities for 2, 4, and 8 degrees of freedom, showing how the sum of squares shifts to larger values.](/chi-squared.svg)

### Student-t distribution

When estimating the true mean $\mu$ of a normally-distributed random variable $x$ by the sample mean $\overline{x} \equiv \frac{\sum_i x_i}{n}$, the deviation $\overline{x}-\mu$ is again normally-distributed with a standard deviation of $\frac{\sigma}{\sqrt{n}}$, making $\Delta \equiv \frac{\overline{x}-\mu}{\sigma/\sqrt{n}}$ standard-normal distributed. By [Cochran's theorem](https://en.wikipedia.org/wiki/Cochran%27s_theorem) the ratio $\chi^2 \equiv \frac{(n-1)s^2}{\sigma^2}$ between sample variance $s^2 \equiv \frac{\sum_i (x_i-\overline{x})^2}{n-1}$ and true variance $\sigma^2$ follows a $\chi^2$-distribution of degree $n-1$. The deviation $t \equiv \frac{\overline{x}-\mu}{s/\sqrt{n}} = \frac{\delta}{\chi/\sqrt{n-1}}$ will then depend only on the measurable quantities $\overline{x}$ and $s^2$, following a so-called [Student-t distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution) of degree $n-1$:

$$
\begin{aligned}
  \mathbb{P}(t)
  &= \iint\delta\left(t-\frac{\Delta}{\chi/\sqrt{n-1}}\right)\underbrace{\frac{e^{-\Delta^2/2}}{\sqrt{2\pi}}}_{p(\Delta)}\underbrace{\frac{e^{-\chi^2/2}\chi^{n-3}}{\sqrt{2^{n-1}}\Gamma\left(\frac{n-1}{2}\right)}}_{p(\chi^2)}\mathrm{d}\Delta\mathrm{d}\chi^2 \\
  &= \int\frac{e^{-(t\chi)^2/2(n-1)}}{\sqrt{2\pi}}\frac{e^{-\chi^2/2}\chi^{n-3}}{\sqrt{2^{n-1}}\Gamma\left(\frac{n-1}{2}\right)}\frac{\chi}{\sqrt{n-1}}\mathrm{d}\chi^2 \\
  &= \int\frac{e^{-u}u^{\frac{n}{2}-1}}{\sqrt{2^n\pi(n-1)}}\frac{\left(\frac{2}{t^2/(n-1)+1}\right)^{\frac{n}{2}}}{\Gamma\left(\frac{n-1}{2}\right)}\mathrm{d}u \\
  &= \frac{\Gamma\left(\frac{n}{2}\right)}{\sqrt{\pi (n-1)}\Gamma\left(\frac{n-1}{2}\right)}\left(1+\frac{t^2}{n-1}\right)^{-\frac{n}{2}}
\end{aligned}
$$

![Student t densities for 1, 3, and 15 degrees of freedom, with heavier tails at smaller degrees of freedom.](/student-t.svg)

### Multinomial coefficient

Suppose you wants to arrange $k_i$ copys of $i$ different things into $n = \sum_i k_i$ bins. How many distinct ways $\binom{n}{k_1,\dots,k_i}$ are there to do this?

Starting with the case that each thing is unique (all $k_i$ = 1), then the first bin can be filled with one of $n$ things, the second with $(n-1)$ remaining things, and so on, yielding $n!$ distinct possibilities:

$$
  \binom{n}{k_1=1,\dots,k_i=1} = n(n-1)(n-2)(\dots) = n!
$$

Grouping together $k_i$ of the previously unique things into a category $i$ reduces the amount by a factor of $k_i!$ since there are now $k_i$ ways to select the first thing out of the category $i$, and $k_i - 1$ ways to select the second, and so on, yielding an overall result of:

$$
  \binom{n}{k_1,\dots,k_i}  = \frac{n!}{k_1!,\dots,k_i!}= \frac{n!}{\prod_i k_i!}
$$

> What if multiple things can go into one bin? This problem can be reduce to the previous problem by adding $n-1$ separators to the number of bins and treating the separators as an additional category of thing that can be place in a single-occupied bin.

#### Multinomial distribution

Now what is the probability $\textrm{P}(k_1,\dots,k_i)$ when measuring $n = \sum_i k_i$ outcomes that there will be $k_i$ outcomes of each type $i$? With the probabilities $p_i$ of measuring outcome $i$ in a single observation the total proability $P$ is then the number of possibilities realizing this outcome multiplied by the product all of the $p_i$:

$$
  \textrm{P}(k_1,\dots,k_i) = \binom{n}{k_1,\dots,k_i} \prod_i p_i^{k_i} = n!\prod_i \frac{p_i^{k_i}}{k_i!}
$$

![Binomial probabilities for 12 trials with success probabilities 0.25, 0.5, and 0.75, centered at 3, 6, and 9 successes.](/binomial.svg)

> For two possible outcomes with $k_1 + k_2 = n$ and $p_1 + p_2 = 1$ one recovers the **binomial distribution**:
>
> $$
> \textrm{P}(n, k) = \frac{n!}{k!(n-k)!}p^k(1-p)^{n-k}
> $$
>

### Poisson distribution

Now taking the limit $n \to \infty$ and $p_i \to 0$ while keeping the expectation values $\lambda_i \equiv n \cdot p_i$ constant yields the Poisson distribution. With the requirement $\sum_i p_i = 1$ we set $p_0 \equiv 1-\sum_i p_i = 1-\sum_i \frac{\lambda_i}{n}$ as the probability of nothing happening during one of the $n$ obervations and $k_0 \equiv n-\sum_i k_i \equiv n-k$ as the number of times this happens. The probability of observing each event ${k_i}$ times is then given by:

$$
\begin{aligned}
  \textrm{P}(k_1,\dots,k_i) &= n!\frac{p_0^{k_0}}{k_0!}\prod_i \frac{p_i^{k_i}}{k_i!}  \\
  &= \frac{n!}{(n-k)!}p_0^{n-k}\frac{1}{n^k}\prod_i \frac{\lambda_i^{k_i}}{k_i!} \\
  &= \underbrace{\frac{n!}{(n-k)!}\frac{1}{n^k}}_{\to\ 1}\underbrace{\left(1-\frac{\sum_i \lambda_i}{n}\right)^n}_{\to\ \exp\left(-\sum_i \lambda_i\right)} \bigg({\underbrace{1-\frac{\sum_i \lambda_i}{n}}_{\to\ 1}} \bigg)^{-k}\prod_i \frac{\lambda_i^{k_i}}{k_i!} \\
  &\overset{n\to\infty}{\to} \prod_i \frac{\lambda_i^{k_i}}{k_i!}e^{-\lambda_i}
\end{aligned}
$$

![Poisson probabilities for one event type with expected counts of 1, 4, and 8.](/poisson.svg)

### Geometric distribution

The probability of having the first success in a binomial setup after exactly $k$ trials is simply given by:

$$
  \textrm{P}(k) = (1-p)^k p
$$

![Geometric probabilities of k failures before the first success. The bars begin at k = 0 for success probabilities 0.2, 0.4, and 0.7.](/geometric.svg)

#### Exponential distribution

Writing $x = \frac{k}{n}$, $p = \frac{\lambda}{n}$, $\frac{1}{n} = \mathrm{d}x$ and taking the limit $n \to \infty$ yields the waiting time distribution in a Poisson process:

$$
  P(x) = \left(1-\frac{\lambda}{n}\right)^{xn} \frac{\lambda}{n} \quad\to\quad \mathbb{P}(x)\mathrm{d}x e^{-\lambda x}\lambda\mathrm{d}x
$$

![Exponential densities for event rates 0.5, 1, and 2. Higher rates put more probability on short waiting times.](/exponential.svg)

### Erlang distribution

The cumulative waiting time for $n$ events is the sum of $n$ exponential distributions. Since the exponential distribution is a special case of a $\chi^2$ distribution with $k=2$ we can get the sum of $n$ exponential distributions simply as $\chi^2$ distribution with $k=2n$:

$$
  \mathbb{P}(\chi^2=2\lambda x, k=2n) = \frac{(2\lambda x)^{n-1}}{2^n\Gamma(n)}e^{-\lambda x}\frac{\mathrm{d}\chi^2}{\mathrm{d}x} = \frac{\lambda^n x^{n-1}}{(n-1)!}e^{-\lambda x}
$$

![Erlang waiting-time densities for the first, third, and sixth events of a Poisson process with rate 1.](/erlang.svg)
