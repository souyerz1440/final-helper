---
title: 习题 4.3.4(5)　约束预测残差平方和的正交分解与独立性
short_title: 4.3.4(5) 约束残差平方和的正交分解与独立性
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

考虑线性约束回归模型

$$
\begin{cases}
\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \quad \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{I}_n), \\
\mathbf{A}\boldsymbol{\beta} = \mathbf{c},
\end{cases}
$$

记线性约束最小二乘预测值为 $\hat{\mathbf{Y}}_R = \mathbf{X}\hat{\boldsymbol{\beta}}_R$，无约束最小二乘预测值为 $\hat{\mathbf{Y}} = \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}$。设 $\mathbf{X}$ 列满秩，证明：

1. $\|\mathbf{Y} - \hat{\mathbf{Y}}_R\|^2 = \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2 + \|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2$；
2. 若进一步假定误差服从正态分布 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_n)$，则 $\|\mathbf{Y} - \hat{\mathbf{Y}}\|^2$ 与 $\|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2$ 相互独立。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 正交分解（勾股定理）

将残差向量写作 $\mathbf{Y} - \hat{\mathbf{Y}}_R = (\mathbf{Y} - \hat{\mathbf{Y}}) + (\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R)$，展开其欧氏范数的平方：

$$
\|\mathbf{Y} - \hat{\mathbf{Y}}_R\|^2 = \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2 + \|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2 + 2(\mathbf{Y} - \hat{\mathbf{Y}})'(\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R).
$$

考察交叉内积项：注意到 $\mathbf{Y} - \hat{\mathbf{Y}} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}$，而 $\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R = \mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R) \in \mathcal{M}(\mathbf{X})$。

由 $\mathbf{N}_{\mathbf{X}}\mathbf{X} = \mathbf{0}$，交叉项恒为零：

$$
(\mathbf{Y} - \hat{\mathbf{Y}})'(\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R) = \mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R) = 0.
$$

于是立得

$$
\|\mathbf{Y} - \hat{\mathbf{Y}}_R\|^2 = \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2 + \|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2.
$$

（注：此代数恒等式对任意误差分布、甚至无论约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 是否成立都恒成立。）

### (2) 正态假设下的统计独立性

（注：原题干中仅写 $\boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{I}_n)$，严格证明独立性需要误差正态假设 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_n)$；在无正态假设时只能得到两个向量的协方差为零。）

在 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_n)$ 下，考察两个向量：

- $\mathbf{e} = \mathbf{Y} - \hat{\mathbf{Y}} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}$；
- $\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R = \mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R) = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})$。

记矩阵 $\mathbf{B} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 与常数向量 $\mathbf{d} = -\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}\mathbf{c}$，则

$$
\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R = \mathbf{B}\mathbf{Y} + \mathbf{d}.
$$

因为 $\mathbf{e} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}$ 与 $\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R = \mathbf{B}\mathbf{Y} + \mathbf{d}$ 均为正态随机向量 $\mathbf{Y}$ 的仿射变换，故二者服从联合多元正态分布。

计算两者的协方差矩阵（利用 $\mathbf{N}_{\mathbf{X}}\mathbf{X} = \mathbf{0} \implies \mathbf{N}_{\mathbf{X}}\mathbf{B}' = \mathbf{0}$）：

$$
\operatorname{Cov}(\mathbf{e},\ \hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R) = \mathbf{N}_{\mathbf{X}}\operatorname{Var}(\mathbf{Y})\mathbf{B}' = \sigma^2 \mathbf{N}_{\mathbf{X}}\mathbf{B}' = \mathbf{0}.
$$

因此向量 $\mathbf{Y} - \hat{\mathbf{Y}}$ 与 $\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R$ 相互独立，从而它们的平方范数 $\|\mathbf{Y} - \hat{\mathbf{Y}}\|^2$ 与 $\|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2$ 也相互独立。

（实际上，本题结论正是第 5 章一般线性假设 $F$ 检验中分子 $\text{RSS}_R - \text{RSS} = \|\hat{\mathbf{Y}} - \hat{\mathbf{Y}}_R\|^2$ 与分母 $\text{RSS} = \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2$ 相互独立的直接基石！）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 5 题（教材第 105 页）
