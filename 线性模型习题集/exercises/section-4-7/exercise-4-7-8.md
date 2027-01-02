---
title: 习题 4.7.5(8)　直接矩阵运算证明等相关误差结构下 GLS = OLS
short_title: 4.7.5(8) 直接矩阵运算证明 Example 4.12
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

在正文 **Example 4.12** 中，考虑列满秩线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2 \mathbf{V})$，其中

$$
\mathbf{V} = (1 - \rho)\mathbf{I}_n + \rho\mathbf{A}\mathbf{A}' \quad (\mathbf{V} > \mathbf{0}),
$$

$\rho$ 为常数，$\mathbf{A}$ 为满足 $\mathcal{M}(\mathbf{A}) \subseteq \mathcal{M}(\mathbf{X})$ 的矩阵（特别地，当 $\mathbf{X}$ 含截距列 $\mathbf{1}_n$ 且 $\mathbf{V} = (1 - \rho)\mathbf{I}_n + \rho\mathbf{1}_n\mathbf{1}_n'$ 时即对应等相关误差结构）。

请**不借助 Theorem 4.17**，仅通过直接的矩阵运算证明该模型下广义最小二乘估计 $\hat{\boldsymbol{\beta}}_{\text{GM}} = (\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\mathbf{Y}$ 与普通最小二乘估计 $\hat{\boldsymbol{\beta}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$ 完全相等。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 第一步：利用 Woodbury 公式求 $\mathbf{V}^{-1}$

假定 $\rho \neq 1$（若 $\rho = 1$ 且 $\mathbf{V} > 0$ 则 $\mathbf{A}\mathbf{A}'$ 满秩，$\mathcal{M}(\mathbf{X}) = \mathbb{R}^n$，$\mathbf{X}$ 为可逆方阵，结论平凡）。设 $\mathbf{A} \in \mathbb{R}^{n \times k}$，由 Sherman-Morrison-Woodbury 求逆公式：

$$
\mathbf{V}^{-1} = \big[(1 - \rho)\mathbf{I}_n + \rho\mathbf{A}\mathbf{A}'\big]^{-1} = \frac{1}{1 - \rho}\mathbf{I}_n - \frac{\rho}{(1 - \rho)^2}\mathbf{A}\left(\mathbf{I}_k + \frac{\rho}{1 - \rho}\mathbf{A}'\mathbf{A}\right)^{-1}\mathbf{A}'.
$$

记矩阵 $\mathbf{C} = \dfrac{\rho}{1 - \rho}\left(\mathbf{I}_k + \dfrac{\rho}{1 - \rho}\mathbf{A}'\mathbf{A}\right)^{-1}$，则上式可简洁写为：

$$
\mathbf{V}^{-1} = \frac{1}{1 - \rho}\left(\mathbf{I}_n - \mathbf{A}\mathbf{C}\mathbf{A}'\right).
$$

### 第二步：利用 $\mathcal{M}(\mathbf{A}) \subseteq \mathcal{M}(\mathbf{X})$ 化简 $\mathbf{X}'\mathbf{V}^{-1}$

因为 $\mathcal{M}(\mathbf{A}) \subseteq \mathcal{M}(\mathbf{X})$，存在矩阵 $\mathbf{B} \in \mathbb{R}^{p \times k}$ 使得 $\mathbf{A} = \mathbf{X}\mathbf{B}$。于是 $\mathbf{A}' = \mathbf{B}'\mathbf{X}'$，且

$$
\begin{aligned}
\mathbf{X}'\mathbf{V}^{-1} &= \frac{1}{1 - \rho}\left(\mathbf{X}' - \mathbf{X}'\mathbf{A}\mathbf{C}\mathbf{A}'\right) \\
&= \frac{1}{1 - \rho}\left(\mathbf{X}' - \mathbf{X}'\mathbf{A}\mathbf{C}\mathbf{B}'\mathbf{X}'\right) \\
&= \frac{1}{1 - \rho}\underbrace{\left(\mathbf{I}_p - \mathbf{X}'\mathbf{A}\mathbf{C}\mathbf{B}'\right)}_{\mathbf{M}}\mathbf{X}'.
\end{aligned}
$$

我们来确认 $p \times p$ 矩阵 $\mathbf{M} = \mathbf{I}_p - \mathbf{X}'\mathbf{A}\mathbf{C}\mathbf{B}'$ 可逆：由于 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{X} = \dfrac{1}{1 - \rho}\mathbf{M}(\mathbf{X}'\mathbf{X})$，而 $\mathbf{V}^{-1} > \mathbf{0}$ 且 $\mathbf{X}$ 列满秩，故 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{X}$ 与 $\mathbf{X}'\mathbf{X}$ 均可逆，从而 $\mathbf{M}$ 必可逆！

### 第三步：代入 GLS 公式直接消去 $\mathbf{M}$

$$
\begin{aligned}
\hat{\boldsymbol{\beta}}_{\text{GM}} &= (\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\mathbf{Y} \\
&= \left[\frac{1}{1 - \rho}\mathbf{M}(\mathbf{X}'\mathbf{X})\right]^{-1}\left[\frac{1}{1 - \rho}\mathbf{M}\mathbf{X}'\mathbf{Y}\right] \\
&= (\mathbf{X}'\mathbf{X})^{-1}\mathbf{M}^{-1}\mathbf{M}\mathbf{X}'\mathbf{Y} \\
&= (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y} = \hat{\boldsymbol{\beta}}_{\text{LS}}.
\end{aligned}
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 8 题（教材第 135 页，已补全正文 Example 4.12）
