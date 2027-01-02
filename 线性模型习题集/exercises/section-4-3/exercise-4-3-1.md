---
title: 习题 4.3.4(1)　利用分块正规方程证明约束最小二乘定理 4.10
short_title: 4.3.4(1) 利用分块正规方程证明定理 4.10
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

考虑线性约束回归模型（正文 (4.3.1)）：

$$
\begin{cases}
\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \\
\mathbf{A}\boldsymbol{\beta} = \mathbf{c},
\end{cases}
$$

其中设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩，约束矩阵 $\mathbf{A} \in \mathbb{R}^{q \times p}$ 行满秩（$\operatorname{rank}(\mathbf{A}) = q$）。由拉格朗日乘子法得到的分块正规方程（正文公式 (4.3.6)）为

$$
\begin{pmatrix}
\mathbf{X}'\mathbf{X} & \mathbf{A}' \\
\mathbf{A} & \mathbf{0}
\end{pmatrix}
\begin{pmatrix}
\boldsymbol{\beta} \\
\boldsymbol{\lambda}
\end{pmatrix}
=
\begin{pmatrix}
\mathbf{X}'\mathbf{Y} \\
\mathbf{c}
\end{pmatrix}.
$$

请直接利用分块矩阵求逆公式由 (4.3.6) 证明正文 **Theorem 4.10**：

1. 约束最小二乘估计为
   $$
   \hat{\boldsymbol{\beta}}_R = \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c});
   $$
2. 约束残差平方和满足
   $$
   \text{RSS}_R = \text{RSS}_F + (\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}),
   $$
   其中 $\text{RSS}_F = \|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}\|^2$ 为无约束模型的残差平方和。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 用分块矩阵求逆求解 (4.3.6)

回忆分块矩阵求逆公式：若 $\mathbf{M} = \begin{pmatrix} \mathbf{B} & \mathbf{C} \\ \mathbf{D} & \mathbf{E} \end{pmatrix}$ 中 $\mathbf{B}$ 可逆，且 Schur 补 $\mathbf{S} = \mathbf{E} - \mathbf{D}\mathbf{B}^{-1}\mathbf{C}$ 可逆，则

$$
\begin{pmatrix} \mathbf{B} & \mathbf{C} \\ \mathbf{D} & \mathbf{E} \end{pmatrix}^{-1} = \begin{pmatrix} \mathbf{B}^{-1} + \mathbf{B}^{-1}\mathbf{C}\mathbf{S}^{-1}\mathbf{D}\mathbf{B}^{-1} & -\mathbf{B}^{-1}\mathbf{C}\mathbf{S}^{-1} \\ -\mathbf{S}^{-1}\mathbf{D}\mathbf{B}^{-1} & \mathbf{S}^{-1} \end{pmatrix}.
$$

在 (4.3.6) 中，取 $\mathbf{B} = \mathbf{X}'\mathbf{X}$（正定可逆），$\mathbf{C} = \mathbf{A}'$，$\mathbf{D} = \mathbf{A}$，$\mathbf{E} = \mathbf{0}$。由于 $\mathbf{A}$ 行满秩且 $(\mathbf{X}'\mathbf{X})^{-1}$ 正定，矩阵 $\mathbf{Q} \triangleq \mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'$ 正定可逆，故 Schur 补为

$$
\mathbf{S} = \mathbf{0} - \mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}' = -\mathbf{Q}, \qquad \mathbf{S}^{-1} = -\mathbf{Q}^{-1}.
$$

代入分块求逆公式得：

$$
\begin{pmatrix} \mathbf{X}'\mathbf{X} & \mathbf{A}' \\ \mathbf{A} & \mathbf{0} \end{pmatrix}^{-1} = \begin{pmatrix} (\mathbf{X}'\mathbf{X})^{-1} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1} & (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1} \\ \mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1} & -\mathbf{Q}^{-1} \end{pmatrix}.
$$

将其左乘方程 (4.3.6) 右端的 $\begin{pmatrix} \mathbf{X}'\mathbf{Y} \\ \mathbf{c} \end{pmatrix}$，读取第一分块（利用 $\hat{\boldsymbol{\beta}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$）：

$$
\begin{aligned}
\hat{\boldsymbol{\beta}}_R &= \Big[(\mathbf{X}'\mathbf{X})^{-1} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\Big]\mathbf{X}'\mathbf{Y} + (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{c} \\
&= \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} + (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{c} \\
&= \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}).
\end{aligned}
$$

（同时由第二分块可得拉格朗日乘子 $\hat{\boldsymbol{\lambda}} = \mathbf{Q}^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})$。）

### (2) 推导 $\text{RSS}_R$ 与 $\text{RSS}_F$ 的关系

将残差拆分为 $\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_R = (\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}) + \mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R)$。

因为 $\mathbf{X}'(\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}) = \mathbf{0}$，两项正交，故

$$
\begin{aligned}
\text{RSS}_R &= \|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}\|^2 + \|\mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R)\|^2 \\
&= \text{RSS}_F + (\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R)'\mathbf{X}'\mathbf{X}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R).
\end{aligned}
$$

将 $\hat{\boldsymbol{\beta}}_{\text{LS}} - \hat{\boldsymbol{\beta}}_R = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})$ 代入第二项：

$$
\begin{aligned}
&(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}(\mathbf{X}'\mathbf{X})(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}) \\
&= (\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\mathbf{Q}^{-1}\underbrace{\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]}_{\mathbf{Q}}\mathbf{Q}^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}) \\
&= (\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}).
\end{aligned}
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 1 题（教材第 105 页，已补全正文公式 (4.3.6) 与 Theorem 4.10）
