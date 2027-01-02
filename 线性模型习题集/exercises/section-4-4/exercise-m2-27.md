---
title: 习题 M2.27　一元回归遗漏重要变量时的斜率估计偏误
short_title: M2.27 遗漏重要变量时的斜率偏误
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

假设我们拟合了一元线性回归模型 $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x_1$，但实际上响应变量 $y$ 还受到第二个自变量 $x_2$ 的影响，真实回归函数为

$$
\mathbb{E}(y) = \beta_0 + \beta_1 x_1 + \beta_2 x_2.
$$

1. 原一元线性回归模型中斜率的最小二乘估计量 $\hat{\beta}_1$ 是否无偏？
2. 推导 $\hat{\beta}_1$ 的偏误表达式，并说明何时无偏。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) $\hat{\beta}_1$ 是否无偏？

**一般有偏（不一定是无偏估计）。**

### (2) 推导 $\hat{\beta}_1$ 的期望与偏误

记 $S_{11} = \sum_{i=1}^n (x_{i1} - \bar{x}_1)^2$，$S_{12} = \sum_{i=1}^n (x_{i1} - \bar{x}_1)(x_{i2} - \bar{x}_2) = \sum_{i=1}^n (x_{i1} - \bar{x}_1)x_{i2}$。

在一元回归中，斜率最小二乘估计为 $\hat{\beta}_1 = \dfrac{\sum_{i=1}^n (x_{i1} - \bar{x}_1)y_i}{S_{11}}$。将真实期望 $\mathbb{E}(y_i) = \beta_0 + \beta_1 x_{i1} + \beta_2 x_{i2}$ 代入并利用 $\sum_{i=1}^n (x_{i1} - \bar{x}_1) = 0$ 与 $\sum_{i=1}^n (x_{i1} - \bar{x}_1)x_{i1} = S_{11}$：

$$
\begin{aligned}
\mathbb{E}(\hat{\beta}_1) &= \frac{1}{S_{11}}\sum_{i=1}^n (x_{i1} - \bar{x}_1)\mathbb{E}(y_i) \\
&= \frac{1}{S_{11}}\sum_{i=1}^n (x_{i1} - \bar{x}_1)(\beta_0 + \beta_1 x_{i1} + \beta_2 x_{i2}) \\
&= \frac{\beta_0 \cdot 0 + \beta_1 S_{11} + \beta_2 \sum_{i=1}^n (x_{i1} - \bar{x}_1)x_{i2}}{S_{11}} \\
&= \beta_1 + \beta_2 \frac{\sum_{i=1}^n (x_{i1} - \bar{x}_1)x_{i2}}{S_{11}} = \beta_1 + \beta_2 \frac{S_{12}}{S_{11}}.
\end{aligned}
$$

因此，$\hat{\beta}_1$ 的偏误为：

$$
\operatorname{Bias}(\hat{\beta}_1) = \mathbb{E}(\hat{\beta}_1) - \beta_1 = \beta_2 \frac{\sum_{i=1}^n (x_{i1} - \bar{x}_1)x_{i2}}{\sum_{i=1}^n (x_{i1} - \bar{x}_1)^2} = \beta_2 \frac{S_{12}}{S_{11}}.
$$

（**注**：官方解答手册第 10 页在最后一步漏写了系数 $\beta_2$，此处已修正。）

**无偏的充要条件**：当且仅当 $\beta_2 = 0$（$x_2$ 实际上不影响 $y$）或 $S_{12} = \sum_{i=1}^n (x_{i1} - \bar{x}_1)(x_{i2} - \bar{x}_2) = 0$（中心化后的 $x_1$ 与 $x_2$ 样本正交/不相关）时，$\hat{\beta}_1$ 才是无偏的。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.27 题（教材第 66 页，解答手册第 10 页，已订正遗漏的 $\beta_2$）
