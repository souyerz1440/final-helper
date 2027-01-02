---
title: 习题 4.11(13)　分块回归中 β̂₂ 的 Frisch-Waugh-Lovell 显式公式
short_title: 4.11(13) 分块回归中 β̂₂ 的显式公式
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

设线性回归模型为 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中 $\mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0},\ \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{I}_n$，设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩。将 $\mathbf{X}$ 与 $\boldsymbol{\beta}$ 分块为

$$
\mathbf{X}\boldsymbol{\beta} = (\mathbf{X}_1, \mathbf{X}_2)\begin{pmatrix} \boldsymbol{\beta}_1 \\ \boldsymbol{\beta}_2 \end{pmatrix},
$$

证明 $\boldsymbol{\beta}_2$ 的最小二乘估计 $\hat{\boldsymbol{\beta}}_2$ 为

$$
\hat{\boldsymbol{\beta}}_2 = \big[\mathbf{X}_2'\mathbf{X}_2 - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\big]^{-1}\big[\mathbf{X}_2'\mathbf{Y} - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{Y}\big].
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：直接消元求解分块正规方程（最直接）

正规方程 $\mathbf{X}'\mathbf{X}\hat{\boldsymbol{\beta}} = \mathbf{X}'\mathbf{Y}$ 按分块展开为：

$$
\begin{cases}
\mathbf{X}_1'\mathbf{X}_1\hat{\boldsymbol{\beta}}_1 + \mathbf{X}_1'\mathbf{X}_2\hat{\boldsymbol{\beta}}_2 = \mathbf{X}_1'\mathbf{Y}, & (1) \\
\mathbf{X}_2'\mathbf{X}_1\hat{\boldsymbol{\beta}}_1 + \mathbf{X}_2'\mathbf{X}_2\hat{\boldsymbol{\beta}}_2 = \mathbf{X}_2'\mathbf{Y}. & (2)
\end{cases}
$$

由于 $\mathbf{X} = (\mathbf{X}_1, \mathbf{X}_2)$ 列满秩，故 $\mathbf{X}_1$ 也列满秩，$\mathbf{X}_1'\mathbf{X}_1$ 正定可逆。由方程 (1) 解出 $\hat{\boldsymbol{\beta}}_1$：

$$
\hat{\boldsymbol{\beta}}_1 = (\mathbf{X}_1'\mathbf{X}_1)^{-1}(\mathbf{X}_1'\mathbf{Y} - \mathbf{X}_1'\mathbf{X}_2\hat{\boldsymbol{\beta}}_2).
$$

将其代入方程 (2)：

$$
\mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}(\mathbf{X}_1'\mathbf{Y} - \mathbf{X}_1'\mathbf{X}_2\hat{\boldsymbol{\beta}}_2) + \mathbf{X}_2'\mathbf{X}_2\hat{\boldsymbol{\beta}}_2 = \mathbf{X}_2'\mathbf{Y}.
$$

整理合并 $\hat{\boldsymbol{\beta}}_2$ 的系数项：

$$
\big[\mathbf{X}_2'\mathbf{X}_2 - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\big]\hat{\boldsymbol{\beta}}_2 = \mathbf{X}_2'\mathbf{Y} - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{Y}.
$$

注意到左端系数矩阵恰好为 $\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2$（其中 $\mathbf{N}_{\mathbf{X}_1} = \mathbf{I}_n - \mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'$）。因为 $(\mathbf{X}_1, \mathbf{X}_2)$ 列满秩，若 $\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2\mathbf{v} = \mathbf{0}$，则 $\|\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2\mathbf{v}\|^2 = 0 \implies \mathbf{X}_2\mathbf{v} = \mathbf{P}_{\mathbf{X}_1}\mathbf{X}_2\mathbf{v} \in \mathcal{M}(\mathbf{X}_1) \implies \mathbf{v} = \mathbf{0}$，故 $\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2$ 正定可逆。

两边左乘其逆矩阵即得：

$$
\hat{\boldsymbol{\beta}}_2 = \big[\mathbf{X}_2'\mathbf{X}_2 - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\big]^{-1}\big[\mathbf{X}_2'\mathbf{Y} - \mathbf{X}_2'\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{Y}\big] = (\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)^{-1}\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{Y}.
$$

### 方法二：正交重参数化法（Frisch-Waugh-Lovell 定理，亦见 2026 秋期中第 1 题）

利用 $\mathbf{X}_2 = \mathbf{P}_{\mathbf{X}_1}\mathbf{X}_2 + \mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2$，将原模型改写为

$$
\mathbf{Y} = \mathbf{X}_1\underbrace{\big[\boldsymbol{\beta}_1 + (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\boldsymbol{\beta}_2\big]}_{\boldsymbol{\alpha}} + (\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)\boldsymbol{\beta}_2 + \boldsymbol{\varepsilon}.
$$

因为 $\mathbf{X}_1'(\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2) = \mathbf{0}$，两分块正交，从而立即得 $\hat{\boldsymbol{\beta}}_2 = \big[(\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)'(\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)\big]^{-1}(\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)'\mathbf{Y} = (\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)^{-1}\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{Y}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 13 题（教材第 156 页；亦对应 2026 秋期中试卷第 1 题 (2)）
