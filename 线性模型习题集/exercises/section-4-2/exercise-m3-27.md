---
title: 习题 M3.27　证明拟合值协方差矩阵 Var(ŷ) = σ²H
short_title: M3.27 证明拟合值协方差矩阵 Var(ŷ) = σ²H
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \mathbb{E}(\boldsymbol{\varepsilon})=\mathbf{0},\ \operatorname{Var}(\boldsymbol{\varepsilon})=\sigma^2\mathbf{I}_n$（$\mathbf{X}$ 列满秩）中，记帽子矩阵 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$，拟合值向量 $\hat{\mathbf{y}} = \mathbf{X}\hat{\boldsymbol{\beta}} = \mathbf{H}\mathbf{y}$。证明：

$$
\operatorname{Var}(\hat{\mathbf{y}}) = \sigma^2 \mathbf{H}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

由 $\hat{\mathbf{y}} = \mathbf{X}\hat{\boldsymbol{\beta}}$ 及 $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \sigma^2(\mathbf{X}'\mathbf{X})^{-1}$，直接计算：

$$
\begin{aligned}
\operatorname{Var}(\hat{\mathbf{y}}) &= \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}) \\
&= \mathbf{X}\operatorname{Var}(\hat{\boldsymbol{\beta}})\mathbf{X}' \\
&= \mathbf{X}\big[\sigma^2(\mathbf{X}'\mathbf{X})^{-1}\big]\mathbf{X}' \\
&= \sigma^2 \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' = \sigma^2\mathbf{H}.
\end{aligned}
$$

（或直接用 $\hat{\mathbf{y}} = \mathbf{H}\mathbf{y}$ 及 $\mathbf{H}$ 的对称幂等性：$\operatorname{Var}(\hat{\mathbf{y}}) = \mathbf{H}\operatorname{Var}(\mathbf{y})\mathbf{H}' = \sigma^2\mathbf{H}^2 = \sigma^2\mathbf{H}$。）

证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.27 题（教材第 131 页，解答手册第 22 页）
