---
title: 习题 4.11(4)　无截距二元回归中 β̂₁ 与 β̂₂ 独立的充要条件
short_title: 4.11(4) 无截距二元回归中 β̂₁ 与 β̂₂ 独立的条件
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设回归模型为 $Y_i = a_i\beta_1 + b_i\beta_2 + \varepsilon_i\ (i = 1, 2, \dots, n)$，其中 $a_i$ 与 $b_i$ 已知（向量 $\mathbf{a} = (a_1,\dots,a_n)'$ 与 $\mathbf{b} = (b_1,\dots,b_n)'$ 线性无关），误差 $\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$。求 $\beta_1$ 与 $\beta_2$ 的最小二乘估计 $\hat{\beta}_1$ 与 $\hat{\beta}_2$ 相互独立的充要条件。

## 答案与解析

::::{dropdown} 查看参考答案与解析

设计矩阵为 $\mathbf{X} = (\mathbf{a}, \mathbf{b})$，则

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} \mathbf{a}'\mathbf{a} & \mathbf{a}'\mathbf{b} \\ \mathbf{a}'\mathbf{b} & \mathbf{b}'\mathbf{b} \end{pmatrix}.
$$

因 $\mathbf{a}, \mathbf{b}$ 线性无关，$\Delta \triangleq \det(\mathbf{X}'\mathbf{X}) = (\mathbf{a}'\mathbf{a})(\mathbf{b}'\mathbf{b}) - (\mathbf{a}'\mathbf{b})^2 > 0$。

由于 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_n)$，最小二乘估计服从二元联合正态分布：

$$
\begin{pmatrix} \hat{\beta}_1 \\ \hat{\beta}_2 \end{pmatrix} \sim N\!\left(\begin{pmatrix} \beta_1 \\ \beta_2 \end{pmatrix},\ \sigma^2(\mathbf{X}'\mathbf{X})^{-1}\right),
$$

其中协方差矩阵为

$$
\sigma^2(\mathbf{X}'\mathbf{X})^{-1} = \frac{\sigma^2}{\Delta}\begin{pmatrix} \mathbf{b}'\mathbf{b} & -\mathbf{a}'\mathbf{b} \\ -\mathbf{a}'\mathbf{b} & \mathbf{a}'\mathbf{a} \end{pmatrix}.
$$

对于联合正态分布，两个分量相互独立当且仅当它们不相关（协方差为零）：

$$
\hat{\beta}_1 \perp \hat{\beta}_2 \iff \operatorname{Cov}(\hat{\beta}_1, \hat{\beta}_2) = -\frac{\sigma^2}{\Delta}\mathbf{a}'\mathbf{b} = 0 \iff \mathbf{a}'\mathbf{b} = \sum_{i=1}^n a_i b_i = 0.
$$

即充要条件为两个回归列向量 $\mathbf{a}$ 与 $\mathbf{b}$ **正交**（$\sum_{i=1}^n a_i b_i = 0$）。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 4 题（教材第 155 页）
