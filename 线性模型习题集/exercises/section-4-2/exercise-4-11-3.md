---
title: 习题 4.11(3)　一元线性回归中 β̂₀ 与 β̂₁ 不相关的充要条件
short_title: 4.11(3) β̂₀ 与 β̂₁ 不相关的充要条件
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设一元线性回归模型为 $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$，其中 $\mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0}$，$\operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{I}_n$（$x_i$ 不全相等）。求 $\beta_0$ 与 $\beta_1$ 的最小二乘估计，并证明 $\hat{\beta}_0$ 与 $\hat{\beta}_1$ 不相关当且仅当 $\bar{x} = 0$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 求最小二乘估计

极小化 $Q(\beta_0, \beta_1) = \sum_{i=1}^n (Y_i - \beta_0 - \beta_1 x_i)^2$，正规方程为

$$
\begin{cases}
n\hat{\beta}_0 + \left(\sum_{i=1}^n x_i\right)\hat{\beta}_1 = \sum_{i=1}^n Y_i, \\
\left(\sum_{i=1}^n x_i\right)\hat{\beta}_0 + \left(\sum_{i=1}^n x_i^2\right)\hat{\beta}_1 = \sum_{i=1}^n x_i Y_i.
\end{cases}
$$

解得：

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^n (x_i - \bar{x})(Y_i - \bar{Y})}{\sum_{i=1}^n (x_i - \bar{x})^2} = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{Y} - \hat{\beta}_1\bar{x}.
$$

### 2. 证明 $\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = 0 \iff \bar{x} = 0$

方法一（利用矩阵协方差）：设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \mathbf{x})$，则

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} n & n\bar{x} \\ n\bar{x} & \sum_{i=1}^n x_i^2 \end{pmatrix}, \qquad \det(\mathbf{X}'\mathbf{X}) = n\sum_{i=1}^n x_i^2 - n^2\bar{x}^2 = n S_{xx} > 0.
$$

求逆得：

$$
\operatorname{Var}\begin{pmatrix} \hat{\beta}_0 \\ \hat{\beta}_1 \end{pmatrix} = \sigma^2(\mathbf{X}'\mathbf{X})^{-1} = \frac{\sigma^2}{n S_{xx}} \begin{pmatrix} \sum_{i=1}^n x_i^2 & -n\bar{x} \\ -n\bar{x} & n \end{pmatrix} = \sigma^2 \begin{pmatrix} \dfrac{1}{n} + \dfrac{\bar{x}^2}{S_{xx}} & -\dfrac{\bar{x}}{S_{xx}} \\[8pt] -\dfrac{\bar{x}}{S_{xx}} & \dfrac{1}{S_{xx}} \end{pmatrix}.
$$

读取非对角元即得：

$$
\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = -\frac{\bar{x}\sigma^2}{S_{xx}}.
$$

因为 $\sigma^2 > 0$ 且 $S_{xx} > 0$，故

$$
\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = 0 \iff \bar{x} = 0.
$$

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 3 题（教材第 155 页）
