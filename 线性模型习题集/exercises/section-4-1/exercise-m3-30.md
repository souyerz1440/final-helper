---
title: 习题 M3.30　最小二乘估计的误差表示 β̂ = β + Rε
short_title: M3.30 最小二乘估计的误差表示
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

考虑列满秩多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$。证明最小二乘估计量 $\hat{\boldsymbol{\beta}}$ 可以写为

$$
\hat{\boldsymbol{\beta}} = \boldsymbol{\beta} + \mathbf{R}\boldsymbol{\varepsilon}, \qquad \text{其中 } \mathbf{R} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

将模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$ 代入最小二乘估计公式 $\hat{\boldsymbol{\beta}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{y}$：

$$
\begin{aligned}
\hat{\boldsymbol{\beta}} &= (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'(\mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}) \\
&= \underbrace{(\mathbf{X}'\mathbf{X})^{-1}(\mathbf{X}'\mathbf{X})}_{\mathbf{I}_p}\boldsymbol{\beta} + (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\boldsymbol{\varepsilon} \\
&= \boldsymbol{\beta} + \mathbf{R}\boldsymbol{\varepsilon},
\end{aligned}
$$

其中 $\mathbf{R} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$。

（**注**：这一简洁表示立即给出 $\mathbb{E}(\hat{\boldsymbol{\beta}}) = \boldsymbol{\beta} + \mathbf{R}\mathbb{E}(\boldsymbol{\varepsilon}) = \boldsymbol{\beta}$ 与 $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \mathbf{R}\operatorname{Var}(\boldsymbol{\varepsilon})\mathbf{R}' = \sigma^2(\mathbf{X}'\mathbf{X})^{-1}$。）

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.30 题（教材第 131 页，解答手册第 24 页）
