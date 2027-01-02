---
title: 习题 M2.25　证明 Cov(β̂₀, β̂₁) = -x̄σ²/S_xx 与 Cov(ȳ, β̂₁) = 0
short_title: M2.25 一元回归估计量的协方差性质
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

考虑一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$，其中 $\mathbb{E}(\varepsilon_i) = 0,\ \operatorname{Var}(\varepsilon_i) = \sigma^2$ 且各误差项 $\varepsilon_i$ 互不相关。记 $S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2 > 0$。证明：

1. $\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = -\dfrac{\bar{x}\sigma^2}{S_{xx}}$；
2. $\operatorname{Cov}(\bar{y}, \hat{\beta}_1) = 0$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

先证第 (2) 问，再由第 (2) 问直接推出第 (1) 问。

### (2) 证明 $\operatorname{Cov}(\bar{y}, \hat{\beta}_1) = 0$

写出 $\bar{y}$ 与 $\hat{\beta}_1$ 关于观测值 $y_1, \dots, y_n$ 的线性表示：

$$
\bar{y} = \frac{1}{n}\sum_{i=1}^n y_i, \qquad \hat{\beta}_1 = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{S_{xx}} = \frac{\sum_{i=1}^n (x_i - \bar{x})y_i}{S_{xx}}.
$$

因为 $y_1, \dots, y_n$ 互不相关且方差均为 $\sigma^2$（$\operatorname{Cov}(y_i, y_j) = \sigma^2\delta_{ij}$），由协方差的双线性性质得：

$$
\begin{aligned}
\operatorname{Cov}(\bar{y}, \hat{\beta}_1) &= \frac{1}{n S_{xx}}\operatorname{Cov}\!\left(\sum_{i=1}^n y_i,\ \sum_{j=1}^n (x_j - \bar{x})y_j\right) \\
&= \frac{1}{n S_{xx}}\sum_{i=1}^n (x_i - \bar{x})\operatorname{Var}(y_i) \\
&= \frac{\sigma^2}{n S_{xx}}\sum_{i=1}^n (x_i - \bar{x}) = 0.
\end{aligned}
$$

### (1) 证明 $\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = -\dfrac{\bar{x}\sigma^2}{S_{xx}}$

由 $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$、第 (2) 问结论 $\operatorname{Cov}(\bar{y}, \hat{\beta}_1) = 0$ 以及 $\operatorname{Var}(\hat{\beta}_1) = \dfrac{\sigma^2}{S_{xx}}$，立得：

$$
\begin{aligned}
\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) &= \operatorname{Cov}(\bar{y} - \hat{\beta}_1\bar{x},\ \hat{\beta}_1) \\
&= \operatorname{Cov}(\bar{y}, \hat{\beta}_1) - \bar{x}\operatorname{Var}(\hat{\beta}_1) \\
&= 0 - \bar{x}\cdot \frac{\sigma^2}{S_{xx}} = -\frac{\bar{x}\sigma^2}{S_{xx}}.
\end{aligned}
$$

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.25 题（教材第 66 页，解答手册第 9 页）
