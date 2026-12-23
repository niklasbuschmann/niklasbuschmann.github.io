---
title: "The Black-Scholes equation"
pubDate: 2026-01-22
categories: [Finance]
description: Derivation of the Bachelier and Black–Scholes pricing equations from Itô’s lemma and delta hedging.
---

When writing an option, the market maker will hedge his exposure by buying stock of the amount equal to the first derivative of the option with respect to the underlying $\frac{\partial V}{\partial S}$. When $S$ changes by some amount, the change in price of the option will be compensated up to first order by the change of $S$.

However, the option price is convex in regard to the stock price, thus the amount of stock held $\frac{\partial V}{\partial S}$ decreases when $S$ decreases and increases when $S$ increases. In other words: the market maker always buys high and sells low, making volatility costly for him. To compensate for this, an option will lose value over time, compensating for the volatility experienced during that time, and leaving the market maker with the risk-free return when averaged over many small time steps.

The famous [Black-Scholes equation](https://en.wikipedia.org/wiki/Black–Scholes_equation) quantifies this relationship between the time evolution of the option price and its second derivative with respect to $S$, allowing one to calculate the time premium for a given expected volatility.

![Value of a call option.](/call.svg)

### Random Walk

Assume one takes steps of equal size $s$ after a fixed interval $\tau$, with the direction of each step decided randomly between north and south. Let $p_\uparrow$ be the probability of a step north and $p_\downarrow=1-p_\uparrow$ that of a step south. After the time $t$ there will have been made $\frac{t}{\tau}$ steps, and the probability of then being at point $x(t)$ will after many steps, by the [central limit theorem](https://en.wikipedia.org/wiki/Central_limit_theorem), follow a normal distribution with expectation value $\mathbb{E}[x] = \frac{t}{\tau} (p_\uparrow-p_\downarrow) s =: \mu t$ and variance $\mathbb{V}[x] = \frac{t}{\tau} 4p_\uparrow p_\downarrow s^2 =: \sigma^2 t$.

Taking the limit $\tau \to 0$ while keeping $\mu$ and $\sigma^2$ constant results in a Brownian motion with drift $\mu$ and volatility $\sigma$. For $\mu=0$ and $\sigma=1$ it is called a [Wiener process](https://en.wikipedia.org/wiki/Wiener_process). A change $\Delta x$ after time $\Delta t$ is then again drawn from a normal distribution $\Delta x \sim \mathcal{N}(\Delta t \mu, \Delta t \sigma^2) \sim \mu\Delta t + \sigma\sqrt{\Delta t}\,\mathcal{N}(0, 1)$, making the derivative $\frac{\Delta x}{\Delta t} \sim \mu + \frac{\sigma}{\sqrt{\Delta t}}\mathcal{N}(0, 1)$ divergent in the limit $\Delta t \to 0$ and leaving the function $x(t)$ continuous everywhere but differentiable nowhere.

![Random walk](/random-walk.svg)

### Itô's lemma

If one now assumes that the price of a stock is governed by such a Brownian motion, and the option price $V(S, t)$ depends only on the stock price $S$ and time $t$, with the other parameters $\mu, \sigma, r$ assumed to be constant, then one can look at the change $\Delta V(S, t)$ after the time $\Delta t$ by using the Taylor expansion of $V$:

$$
\begin{aligned}
  \Delta V(S,t) &= \frac{\partial V}{\partial t}\Delta t + \frac{\partial V}{\partial S}\Delta S + \frac{1}{2}\frac{\partial^2 V}{\partial t^2}(\Delta t)^2 + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 + \frac{\partial^2 V}{\partial t\partial S}\Delta t \Delta S + \dots \\[1.5ex]
  &\approx \frac{\partial V}{\partial t}\Delta t + \frac{\partial V}{\partial S}\Delta S + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2
\end{aligned}
$$

For small $\Delta t$ we only keep terms up to order $\Delta t$. Compared to the usual chain rule, there is now an additional term $\frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2$ due to the fact that $\Delta S$ is of the order $\sqrt{\Delta t}$, requiring one to include the second order term $(\Delta S)^2$ when looking at changes of the order $\Delta t$.

### Delta hedging

Since there is still a $\Delta S$ term in the expression for $\Delta V$, the time derivative of the option price is also divergent. But this is not the case when looking at the delta-hedged portfolio $V - \frac{\partial V}{\partial S}S$ (the market maker who wrote the option holds the negative of it). During each time step $\Delta t$ the amount of stock $\frac{\partial V}{\partial S}$ is held fixed, and afterwards it is adjusted to its new value:

$$
  \Delta \left(V - \frac{\partial V}{\partial S}S \right) = \frac{\partial V}{\partial t}\Delta t + \cancel{\frac{\partial V}{\partial S}\Delta S} + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 - \cancel{\frac{\partial V}{\partial S}\Delta S} \overset{!}{=} r \left(V - \frac{\partial V}{\partial S}S \right)\Delta t
$$

Since the first-order price-swings of the portfolio have been eliminated and only the (small) second-order changes remain, one can require the portfolio to grow at the risk-free interest rate $r$. The drift $\mu$ of the stock only enters through $\Delta S$, so it has dropped out as well: the price of the option does not depend on it.

![Delta and gamma of a call option.](/delta.svg)

### Bachelier model

The only remaining part is the expression for $(\Delta S)^2$. Assuming the stock price itself follows a Brownian motion, then $\mathbb{E}[(\Delta S)^2] = \sigma^2\Delta t$ and $\mathbb{V}[(\Delta S)^2] = 2\sigma^4(\Delta t)^2$, up to leading order in $\Delta t$. Here the random part behaves much nicer and causes no divergence in the limit $\Delta t \to 0$. Summing over the $T/\Delta t$ time steps until expiration, the variance of the random parts is of order $\Delta t$ and vanishes in the limit $\Delta t \to 0$. By the [law of large numbers](https://en.wikipedia.org/wiki/Law_of_large_numbers) the random parts thus cancel each other and we can replace $(\Delta S)^2$ by its expectation value $\mathbb{E}[(\Delta S)^2] = \sigma^2\Delta t$.

This model was first described in 1900 by [Louis Bachelier](https://en.wikipedia.org/wiki/Louis_Bachelier), predating Black and Scholes by seven decades. The resulting differential equation is then given by:

$$
  \frac{\partial V}{\partial t} + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}\sigma^2 \overset{!}{=} r V - r\frac{\partial V}{\partial S}S
$$

This equation has many solutions. Which one we need is determined by the payoff at expiration. For a European option, which can only be exercised at the time $T$, it is

$$
  V(S,T)=\max\left(\pm(S-K),0\right)
$$

with the positive sign for the call and the negative for the put option.

> With this condition the equation is solved by:
> 
>  $$
>    e^{r\tau}V = (F-K)\Phi_\pm\left(\frac{F-K}{\Sigma}\right)+\Sigma\,\phi\left(\frac{F-K}{\Sigma}\right) \qquad \Sigma=\sigma\sqrt{\frac{e^{2r\tau}-1}{2r}}
>  $$
>
>  Here $\tau = T - t$ is the remaining time, $F = e^{r\tau}S$ the forward price of the stock and $K$ the strike price of the option. $\Sigma$ is the standard deviation of the stock price at expiration if the stock is expected to grow at the risk-free rate, and for $r\to0$ it becomes $\sqrt{\tau}\sigma$. Further, $\phi(x)=\frac{e^{-x^2/2}}{\sqrt{2\pi}}$ is the density of the standard normal distribution and $\Phi_\pm(x) = \pm\int_{-\infty}^{\pm x} \phi(u)\,\mathrm{d}u$ with positive sign for the call and negative for the put option.

In this model, the stock price itself follows a normal distribution, whereas in a more appropriate model one would expect the stock prices to follow a log-normal distribution, avoiding the possibility of negative prices.

### Black-Scholes model

To get to the log-normal distribution, one needs to instead assume that the logarithm of the stock price follows a Brownian motion: $\Delta \ln S \sim \mathcal{N}(\mu\Delta t, \sigma^2\Delta t)$. Using to leading order $\Delta \ln S \approx \frac{\partial \ln S}{\partial S}\Delta S = \frac{\Delta S}{S} \implies (\Delta S)^2 \approx (S\Delta \ln S)^2$ and again using the expectation value $\mathbb{E}[(\Delta S)^2] = S^2\sigma^2 \Delta t$ yields the Black-Scholes equation:

$$
  \frac{\partial V}{\partial t} + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}S^2\sigma^2 \overset{!}{=} r V - r\frac{\partial V}{\partial S}S
$$

>  With the same payoff at expiration this differential equation is solved by:
>
>  $$
>    e^{r\tau}V = F\Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)+\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)-K\Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)-\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)
>  $$
>
>  Here $\tau$, $F$, $K$ and $\Phi_\pm$ are defined as in the Bachelier model.
> Here $\tau = T - t$ is the remaining time, $F = e^{r\tau}S$ the forward price of the stock and $K$ the strike price of the option. Further, $\phi(x)=\frac{e^{-x^2/2}}{\sqrt{2\pi}}$ is the density of the standard normal distribution and $\Phi_\pm(x) = \pm\int_{-\infty}^{\pm x} \phi(u)\,\mathrm{d}u$ with positive sign for the call and negative for the put option.


### Expectation value

Instead of delta hedging one could alternatively just calculate the expected value of the option at expiration, using e.g. a normal or log-normal distribution for the stock price $S_T$ at expiration:

$$
  e^{r\tau}V = \int_K^{\pm \infty} (S_T - K)\,p(S_T)\, \mathrm{d}S_T
$$

Here $p(S_T)$ is the probability density of $S_T$.

Let $\mu_{\rm ex}$ describe the expected growth of the stock in excess of the risk-free rate. It is not the same as the drift $\mu$ from before. We choose the distributions as follows:

- **Normal:** $S_T$ has the expectation value $F+\mu_{\rm ex}\tau$ and the standard deviation $\Sigma$.
- **Log-normal:** $S_T$ has the expectation value $e^{\mu_{\rm ex}\tau}F$ and $\ln S_T$ has the standard deviation $\sqrt{\tau}\sigma$.

With $\tau$, $F$, $K$, $\Sigma$, $\phi$ and $\Phi_\pm$ defined as above, the result is:

$$
  e^{r\tau}V  = \begin{cases}
    (F-K+\mu_{\rm ex}\tau)\Phi_\pm\left(\frac{F-K+\mu_{\rm ex}\tau}{\Sigma}\right)+\Sigma\,\phi\left(\frac{F-K+\mu_{\rm ex}\tau}{\Sigma}\right) & \quad\text{Normal}\\
    e^{\mu_{\rm ex}\tau}F \Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)+\mu_{\rm ex}\tau+\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)-K \Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)+\mu_{\rm ex}\tau-\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right) & \quad\text{Log-Normal}
  \end{cases}
$$

One can see that the solutions to the Bachelier and Black-Scholes equation are exactly the expectation value of the option when using $\mu_{\rm ex} = 0$ instead of the actual value of $\mu_{\rm ex}$. This is what is meant when one states that the value of the option equals the discounted expectation value under a risk-neutral measure.

<details>
<summary>Derivation of the expectation values</summary>

For the **normal distribution** we substitute $x=\frac{S_T-F-\mu_{\rm ex}\tau}{\Sigma}$ and integrate by parts. As the antiderivative of $\phi(x)$ we choose $-\Phi_\pm(-x)$, since it vanishes for $x\to\pm\infty$:

>
> $$
>  \begin{aligned}
>   e^{r\tau}V
>   &= \int_K^{\pm\infty} (S_T-K)\,\phi(x)\, \frac{\mathrm{d}S_T}{\Sigma} \\
>   &= \Big[-(S_T-K)\Phi_\pm(-x)\Big]_{S_T=K}^{\pm\infty} + \int_K^{\pm\infty} \Phi_\pm(-x)\, \mathrm{d}S_T \\
>   &= 0+\Sigma\Big[x\,\Phi_\pm(-x)-\phi(x)\Big]_{S_T=K}^{\pm\infty} \\
>   &= (F-K+\mu_{\rm ex}\tau)\Phi_\pm\left(\frac{F-K+\mu_{\rm ex}\tau}{\Sigma}\right)+\Sigma\,\phi\left(\frac{F-K+\mu_{\rm ex}\tau}{\Sigma}\right)
> \end{aligned}
> $$
>

For the **log-normal distribution** we substitute $u=\ln S_T$ and complete the square in the exponential function:

>
> $$
> \begin{aligned}
>    e^{r\tau}V
>    &= \int_{\ln K}^{\pm\infty} (e^u-K)\,\phi\left(\frac{u-\ln F-\mu_{\rm ex}\tau+\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right) \frac{\mathrm{d}u}{\sqrt{\tau}\sigma} \\
>    &= e^{\mu_{\rm ex}\tau}F\int_{\ln K}^{\pm\infty} \phi\left(\frac{u-\ln F-\mu_{\rm ex}\tau-\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right) \frac{\mathrm{d}u}{\sqrt{\tau}\sigma} - K\int_{\ln K}^{\pm\infty} \phi\left(\frac{u-\ln F-\mu_{\rm ex}\tau+\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)\frac{\mathrm{d}u}{\sqrt{\tau}\sigma}  \\
>    &= e^{\mu_{\rm ex}\tau}F \Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)+\mu_{\rm ex}\tau+\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)-K \Phi_\pm\left(\frac{\ln\left(\frac{F}{K}\right)+\mu_{\rm ex}\tau-\frac{1}{2}\tau\sigma^2}{\sqrt{\tau}\sigma}\right)
> \end{aligned}
> $$
>

</details>
