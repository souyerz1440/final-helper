---
title: 习题 4.2.4(6)　含测量误差时的密度参数 ρ 极大似然估计
short_title: 4.2.4(6) 含测量误差时的密度参数 ρ 的 MLE
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设 $X$ 表示某块密度为 $\rho$、质量为 $Y$ 的物质的测量体积，则真实密度满足 $\rho = Y/\mu$（其中 $\mu$ 为未知的真实体积）。然而，体积测量值 $X$ 存在测量误差，即 $X = \mu + \varepsilon$。为了估计密度 $\rho$，对 $n$ 块该种物质分别测量其体积 $X_i$ 与质量 $Y_i$（假设质量 $Y_i$ 精确测得，体积测量误差为 $\varepsilon_i$）。若误差 $\varepsilon_i\ (i=1,2,\dots,n)$ 相互独立且服从 $N(0, \sigma_\varepsilon^2)$，其中 $\sigma_\varepsilon^2$ 未知，求密度 $\rho$ 的极大似然估计（MLE）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

由题意，第 $i$ 块物质的真实体积为 $\mu_i = \dfrac{Y_i}{\rho}$，因此体积测量值满足：

$$
X_i = \frac{1}{\rho} Y_i + \varepsilon_i, \qquad \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma_\varepsilon^2), \quad i = 1, 2, \dots, n.
$$

令 $\theta = \dfrac{1}{\rho}$（即比容），则上述模型恰好是一个以 $X_i$ 为响应变量、$Y_i$ 为无误差自变量的**无截距一元正态线性回归模型**：

$$
X_i = \theta Y_i + \varepsilon_i, \qquad \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma_\varepsilon^2).
$$

写出 $(\theta, \sigma_\varepsilon^2)$ 的对数似然函数：

$$
\ell(\theta, \sigma_\varepsilon^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log\sigma_\varepsilon^2 - \frac{1}{2\sigma_\varepsilon^2}\sum_{i=1}^n (X_i - \theta Y_i)^2.
$$

对 $\theta$ 求偏导并令其为零：

$$
\frac{\partial \ell}{\partial \theta} = \frac{1}{\sigma_\varepsilon^2}\sum_{i=1}^n (X_i - \theta Y_i)Y_i = 0 \implies \hat{\theta}_{\text{MLE}} = \frac{\sum_{i=1}^n X_i Y_i}{\sum_{i=1}^n Y_i^2}.
$$

由**极大似然估计的不变性**（$\rho = 1/\theta$ 为一对一映射，假定 $\sum_{i=1}^n X_i Y_i > 0$），密度 $\rho$ 的极大似然估计为

$$
\hat{\rho}_{\text{MLE}} = \frac{1}{\hat{\theta}_{\text{MLE}}} = \frac{\sum_{i=1}^n Y_i^2}{\sum_{i=1}^n X_i Y_i}.
$$

**警示（回归方向不可颠倒）**：如果错误地把 $Y_i$ 当作响应变量直接做 $Y_i = \rho X_i + e_i$ 的最小二乘回归，会得到 $\tilde{\rho} = \dfrac{\sum X_i Y_i}{\sum X_i^2}$。由于 $X_i$ 含测量误差，分母 $\sum X_i^2 = \sum \mu_i^2 + \sum \varepsilon_i^2 + 2\sum \mu_i\varepsilon_i$ 系统性偏大，会导致经典的**衰减偏误（attenuation bias）**，使 $\tilde{\rho}$ 不相合；而将含误差的 $X_i$ 放在模型左边作为响应变量，则完全避免了测量误差问题，得到相合的 MLE $\hat{\rho}_{\text{MLE}} = \dfrac{\sum Y_i^2}{\sum X_i Y_i}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 6 题（教材第 96 页）
