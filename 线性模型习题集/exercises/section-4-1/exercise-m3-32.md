---
title: 习题 M3.32　证明 SS_R(β) = y'Hy
short_title: M3.32 证明未校正回归平方和 SS_R(β) = y'Hy
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在列满秩多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$ 中，证明未校正（含截距在内）的总回归平方和 $\text{SS}_R(\boldsymbol{\beta}) = \hat{\boldsymbol{\beta}}'\mathbf{X}'\mathbf{y}$ 等于二次型

$$
\text{SS}_R(\boldsymbol{\beta}) = \mathbf{y}'\mathbf{H}\mathbf{y},
$$

其中 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 为帽子矩阵。

## 答案与解析

::::{dropdown} 查看参考答案与解析

将最小二乘估计 $\hat{\boldsymbol{\beta}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{y}$ 代入 $\text{SS}_R(\boldsymbol{\beta}) = \hat{\boldsymbol{\beta}}'\mathbf{X}'\mathbf{y}$：

$$
\begin{aligned}
\text{SS}_R(\boldsymbol{\beta}) &= \big[(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{y}\big]'\mathbf{X}'\mathbf{y} \\
&= \mathbf{y}'\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{y} \\
&= \mathbf{y}'\mathbf{H}\mathbf{y}.
\end{aligned}
$$

（注意到 $\hat{\mathbf{y}} = \mathbf{H}\mathbf{y}$ 且 $\mathbf{H}$ 对称幂等，亦有 $\mathbf{y}'\mathbf{H}\mathbf{y} = \mathbf{y}'\mathbf{H}'\mathbf{H}\mathbf{y} = \hat{\mathbf{y}}'\hat{\mathbf{y}} = \|\hat{\mathbf{y}}\|^2$。）

证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.32 题（教材第 131 页，解答手册第 24 页）
