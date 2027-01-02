---
title: 习题 M2.28　误差方差极大似然估计 σ̃² 的偏误与大样本性质
short_title: M2.28 误差方差 MLE 的偏误与大样本性质
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

考虑正态一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i,\ \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$ 中 $\sigma^2$ 的极大似然估计量 $\tilde{\sigma}^2 = \dfrac{\text{SS}_{\text{Res}}}{n}$。已知 $\tilde{\sigma}^2$ 是 $\sigma^2$ 的有偏估计。

1. 求出 $\tilde{\sigma}^2$ 的偏误大小；
2. 当样本量 $n$ 增大趋于无穷时，该偏误如何变化？

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 计算 $\tilde{\sigma}^2$ 的偏误

由一元线性回归理论，$\mathbb{E}(\text{SS}_{\text{Res}}) = (n - 2)\sigma^2$，因此：

$$
\mathbb{E}(\tilde{\sigma}^2) = \mathbb{E}\left(\frac{\text{SS}_{\text{Res}}}{n}\right) = \frac{n - 2}{n}\sigma^2.
$$

从而 $\tilde{\sigma}^2$ 的偏误为：

$$
\operatorname{Bias}(\tilde{\sigma}^2) = \mathbb{E}(\tilde{\sigma}^2) - \sigma^2 = \frac{n - 2}{n}\sigma^2 - \sigma^2 = -\frac{2}{n}\sigma^2.
$$

可见 $\tilde{\sigma}^2$ 系统性地**低估**了真实误差方差 $\sigma^2$，低估量为 $\dfrac{2}{n}\sigma^2$。

### (2) 大样本性质

当 $n \to \infty$ 时，

$$
\lim_{n\to\infty}\operatorname{Bias}(\tilde{\sigma}^2) = \lim_{n\to\infty}\left(-\frac{2}{n}\sigma^2\right) = 0,
$$

故 $\tilde{\sigma}^2$ 是**渐近无偏估计量**（且由于 $\operatorname{Var}(\tilde{\sigma}^2) = \dfrac{2(n-2)}{n^2}\sigma^4 \to 0$，它也是 $\sigma^2$ 的均方相合估计量）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.28 题（教材第 66 页，解答手册第 10 页）
