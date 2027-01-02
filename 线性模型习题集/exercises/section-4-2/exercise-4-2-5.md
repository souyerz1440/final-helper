---
title: 习题 4.2.4(5)　违背渐近正态性条件时的反例构造
short_title: 4.2.4(5) 违背渐近正态性条件的反例
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

正文 **Theorem 4.9（渐近正态性）** 指出：设线性模型 $\mathbf{Y}_n = \mathbf{X}_n\boldsymbol{\beta} + \boldsymbol{\varepsilon}_n$ 中 $\varepsilon_1, \dots, \varepsilon_n$ 独立同分布，零均值、方差 $\sigma^2 \in (0, \infty)$，记投影阵 $\mathbf{P}_n = \mathbf{X}_n(\mathbf{X}_n'\mathbf{X}_n)^{-1}\mathbf{X}_n'$。若以下两个等价条件之一成立：

1. $\mathbf{P}_n$ 的最大对角元趋于 $0$，即 $\max_{1\le i\le n} h_{ni} = \max_{1\le i\le n} \mathbf{x}_i'(\mathbf{X}_n'\mathbf{X}_n)^{-1}\mathbf{x}_i \to 0\ (n\to\infty)$；
2. 存在 $\delta > 0$，使得 $\sum_{i=1}^n h_{ni}^{1+\delta/2} \to 0\ (n\to\infty)$，

则有

$$
(\mathbf{X}_n'\mathbf{X}_n)^{1/2}(\hat{\boldsymbol{\beta}}_n - \boldsymbol{\beta}) \xrightarrow{L} N(\mathbf{0}, \sigma^2 \mathbf{I}_p), \quad n \to \infty.
$$

请构造一个或多个反例，说明若不满足 Theorem 4.9 中的条件（且误差非正态），上述渐近正态性结论将不再成立。

（**提示**：考虑有截距或无截距的一元线性回归。）

## 答案与解析

::::{dropdown} 查看参考答案与解析

为了使结论失效，我们需要两件事：（a）设计序列违背条件 $\max_{1\le i\le n} h_{ni} \to 0$，使得个别观测的权重在极限中不消失；（b）误差分布 $\varepsilon_i$ 取**非正态**分布（若 $\varepsilon_i$ 本身正态，则任意线性组合天然精确正态，无法构成反例）。

### 反例 1：无截距一元线性回归（稀疏/伪样本设计）

考虑无截距模型 $Y_i = x_i\beta + \varepsilon_i,\ i=1,2,\dots,n$，其中 $\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} \text{Rademacher}$ 分布（即 $P(\varepsilon_i = 1) = P(\varepsilon_i = -1) = 1/2$，零均值、方差 $\sigma^2 = 1$）。

取设计点为：

$$
x_1 = 1, \qquad x_2 = x_3 = \dots = x_n = 0.
$$

则 $\mathbf{X}_n'\mathbf{X}_n = \sum_{i=1}^n x_i^2 = 1$，投影阵最大对角元为

$$
\max_{1\le i\le n} h_{ni} = \max_{1\le i\le n}\frac{x_i^2}{\sum_{j=1}^n x_j^2} = 1 \not\to 0.
$$

此时标准化估计误差恒为

$$
(\mathbf{X}_n'\mathbf{X}_n)^{1/2}(\hat{\beta}_n - \beta) = \frac{\sum_{i=1}^n x_i \varepsilon_i}{\sqrt{\sum_{i=1}^n x_i^2}} = \varepsilon_1,
$$

对所有 $n \ge 1$ 均服从两点分布 $P(\pm 1) = 1/2$，显然不依分布收敛于 $N(0, 1)$。

### 反例 2：无截距一元线性回归（所有 $x_i \neq 0$ 且 $\sum x_i^2 \to \infty$，指数增长设计）

即便要求所有 $x_i \neq 0$ 且 $\sum_{i=1}^n x_i^2 \to \infty$（即 $\hat{\beta}_n$ 仍相合），只要最大杠杆率不趋于 $0$，渐近正态性依然可以失效。

取 $x_i = 2^i\ (i=1, 2, \dots, n)$，误差 $\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} \text{Uniform}(-\sqrt{3}, \sqrt{3})$（或 Rademacher 分布，零均值、单位方差 $\sigma^2=1$）。

计算得 $\sum_{i=1}^n x_i^2 = \sum_{i=1}^n 4^i = \dfrac{4(4^n - 1)}{3}$，最大杠杆率为

$$
\max_{1\le i\le n} h_{ni} = \frac{4^n}{\frac{4}{3}(4^n - 1)} \xrightarrow{n\to\infty} \frac{3}{4} \neq 0,
$$

违背 Theorem 4.9 的条件。此时

$$
(\mathbf{X}_n'\mathbf{X}_n)^{1/2}(\hat{\beta}_n - \beta) = \frac{\sum_{i=1}^n 2^i \varepsilon_i}{\sqrt{\frac{4}{3}(4^n - 1)}} = \frac{\sqrt{3}}{2\sqrt{1 - 4^{-n}}}\sum_{k=0}^{n-1} 2^{-k} \varepsilon_{n-k} \stackrel{d}{=} \frac{\sqrt{3}}{2\sqrt{1 - 4^{-n}}}\sum_{k=0}^{n-1} 2^{-k}\tilde{\varepsilon}_k.
$$

当 $n \to \infty$ 时，若 $\varepsilon_i$ 取 Rademacher 分布（$\pm 1$），则 $\sum_{k=0}^{\infty} 2^{-k}\tilde{\varepsilon}_k$ 依分布收敛于 $[-2, 2]$ 上的连续均匀分布 $\text{Uniform}(-2, 2)$（经典二进制展开结论），乘以 $\frac{\sqrt{3}}{2}$ 后极限分布为 $\text{Uniform}(-\sqrt{3}, \sqrt{3})$，而不是 $N(0, 1)$！

### 反例 3：含截距一元线性回归（单点离群设计 / 习题 4.1.3(8) 的低效设计）

考虑 $Y_i = \beta_0 + x_i\beta_1 + \varepsilon_i$，取 $x_1 = 1,\ x_2 = \dots = x_n = 0$，$\varepsilon_i$ 独立同分布且非正态（如指数分布中心化 $\text{Exp}(1) - 1$）。

此时 $\hat{\beta}_1 = Y_1 - \bar{Y}_{(2:n)} = \beta_1 + \varepsilon_1 - \dfrac{1}{n-1}\sum_{i=2}^n \varepsilon_i$，且 $S_{xx} = 1 - \dfrac{1}{n} \to 1$，$h_{n1} = \dfrac{1}{n} + \dfrac{(1 - 1/n)^2}{1 - 1/n} = 1 \not\to 0$。当 $n \to \infty$ 时，由大数定律 $\dfrac{1}{n-1}\sum_{i=2}^n \varepsilon_i \xrightarrow{\text{a.s.}} 0$，故

$$
\sqrt{S_{xx}}(\hat{\beta}_1 - \beta_1) \xrightarrow{d} \varepsilon_1,
$$

极限分布就是单个误差 $\varepsilon_1$ 的非正态分布，而非正态分布。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 5 题（教材第 96 页，已补全正文 Theorem 4.9）
