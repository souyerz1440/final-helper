---
title: 习题 4.7.5(7)　误设协方差阵 σ²U 时 β̂_GM = β̂_U 与 σ̂² = σ̂²_U 的条件
short_title: 4.7.5(7) 误设协方差阵下 GLS 相等的条件
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

在列满秩广义线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{V})$（$\mathbf{V} > \mathbf{0}$）中，假设真实误差协方差阵 $\sigma^2\mathbf{V}$ 被误设为 $\sigma^2\mathbf{U}$（$\mathbf{U} > \mathbf{0}$），从而错误地使用

$$
\hat{\boldsymbol{\beta}}_U = (\mathbf{X}'\mathbf{U}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{U}^{-1}\mathbf{Y}
$$

作为回归系数的 Gauss-Markov 估计，并使用

$$
\hat{\sigma}_U^2 = \frac{1}{n - p}\mathbf{Y}'\big[\mathbf{U}^{-1} - \mathbf{U}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{U}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{U}^{-1}\big]\mathbf{Y}
$$

作为方差估计。求使得 $\hat{\boldsymbol{\beta}}_{\text{GM}} = \hat{\boldsymbol{\beta}}_U$ a.s. 以及 $\hat{\sigma}^2_{\text{GM}} = \hat{\sigma}_U^2$ a.s. 成立的充要条件。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 核心思路：通过 $\mathbf{U}^{-1/2}$ 变换归约到 Theorem 4.17

对模型两边左乘 $\mathbf{U}^{-1/2}$，记

$$
\tilde{\mathbf{Y}} = \mathbf{U}^{-1/2}\mathbf{Y}, \qquad \tilde{\mathbf{X}} = \mathbf{U}^{-1/2}\mathbf{X}, \qquad \tilde{\boldsymbol{\varepsilon}} = \mathbf{U}^{-1/2}\boldsymbol{\varepsilon}.
$$

则变换后的模型为

$$
\tilde{\mathbf{Y}} = \tilde{\mathbf{X}}\boldsymbol{\beta} + \tilde{\boldsymbol{\varepsilon}}, \qquad \operatorname{Var}(\tilde{\boldsymbol{\varepsilon}}) = \sigma^2 \tilde{\mathbf{V}}, \quad \text{其中 } \tilde{\mathbf{V}} = \mathbf{U}^{-1/2}\mathbf{V}\mathbf{U}^{-1/2} > \mathbf{0}.
$$

在此变换坐标系下：
- 误设 $\mathbf{U}$ 对应的估计量恰好变为**普通最小二乘（OLS）估计**：
  $$
  \hat{\boldsymbol{\beta}}_U = (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\tilde{\mathbf{Y}} = \hat{\boldsymbol{\beta}}_{\text{LS}}(\tilde{\mathbf{Y}}, \tilde{\mathbf{X}}), \qquad \hat{\sigma}_U^2 = \frac{1}{n - p}\tilde{\mathbf{Y}}'\mathbf{N}_{\tilde{\mathbf{X}}}\tilde{\mathbf{Y}} = \hat{\sigma}^2_{\text{LS}}(\tilde{\mathbf{Y}}, \tilde{\mathbf{X}}).
  $$
- 真实 $\mathbf{V}$ 对应的 Gauss-Markov 估计量恰好变为变换模型的 **GLS 估计**：
  $$
  \hat{\boldsymbol{\beta}}_{\text{GM}} = (\tilde{\mathbf{X}}'\tilde{\mathbf{V}}^{-1}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\tilde{\mathbf{V}}^{-1}\tilde{\mathbf{Y}}, \qquad \hat{\sigma}^2_{\text{GM}} = \frac{1}{n - p}\tilde{\mathbf{Y}}'\big[\tilde{\mathbf{V}}^{-1} - \tilde{\mathbf{V}}^{-1}\tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\tilde{\mathbf{V}}^{-1}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\tilde{\mathbf{V}}^{-1}\big]\tilde{\mathbf{Y}}.
  $$

直接应用正文 **Theorem 4.17** 即可得到所有等价充要条件，再还原回原符号 $\mathbf{X}, \mathbf{V}, \mathbf{U}$：

### 1. $\hat{\boldsymbol{\beta}}_{\text{GM}} = \hat{\boldsymbol{\beta}}_U$ a.s. 的充要条件

在变换模型中，由 Theorem 4.17 第 1 部分，这等价于 $\mathcal{M}(\tilde{\mathbf{X}})$ 是 $\tilde{\mathbf{V}}$ 的不变子空间，即：

$$
\mathcal{M}(\tilde{\mathbf{V}}\tilde{\mathbf{X}}) \subseteq \mathcal{M}(\tilde{\mathbf{X}}) \iff \mathcal{M}(\mathbf{U}^{-1/2}\mathbf{V}\mathbf{U}^{-1}\mathbf{X}) \subseteq \mathcal{M}(\mathbf{U}^{-1/2}\mathbf{X}) \iff \mathcal{M}(\mathbf{V}\mathbf{U}^{-1}\mathbf{X}) \subseteq \mathcal{M}(\mathbf{X}).
$$

换言之，**$\mathcal{M}(\mathbf{X})$ 是矩阵 $\mathbf{V}\mathbf{U}^{-1}$ 的不变子空间**（等价地，存在矩阵 $\mathbf{B}$ 使得 $\mathbf{V}\mathbf{U}^{-1}\mathbf{X} = \mathbf{X}\mathbf{B}$，或 $\mathbf{X}'\mathbf{U}^{-1}\mathbf{V}\mathbf{Z} = \mathbf{0}$，其中 $\mathbf{Z}$ 为满足 $\mathbf{Z}'\mathbf{X} = \mathbf{0}$ 的列满秩矩阵；亦等价于 $\mathcal{M}(\mathbf{U}^{-1}\mathbf{X}) = \mathcal{M}(\mathbf{V}^{-1}\mathbf{X})$）。

### 2. 在 $\hat{\boldsymbol{\beta}}_{\text{GM}} = \hat{\boldsymbol{\beta}}_U$ 的基础上，$\hat{\sigma}^2_{\text{GM}} = \hat{\sigma}_U^2$ a.s. 的充要条件

由 Theorem 4.17 第 2 部分，这等价于 $\tilde{\mathbf{V}}\mathbf{N}_{\tilde{\mathbf{X}}} = \mathbf{N}_{\tilde{\mathbf{X}}}$（即 $\tilde{\mathbf{V}}$ 在 $\mathcal{M}^{\perp}(\tilde{\mathbf{X}})$ 上为恒等变换）。

将其还原回原矩阵：注意到 $\mathbf{N}_{\tilde{\mathbf{X}}} = \mathbf{U}^{1/2}\big(\mathbf{U}^{-1} - \mathbf{U}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{U}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{U}^{-1}\big)\mathbf{U}^{1/2} \triangleq \mathbf{U}^{1/2}\mathbf{M}_U\mathbf{U}^{1/2}$，故

$$
\tilde{\mathbf{V}}\mathbf{N}_{\tilde{\mathbf{X}}} = \mathbf{N}_{\tilde{\mathbf{X}}} \iff \mathbf{U}^{-1/2}\mathbf{V}\mathbf{M}_U\mathbf{U}^{1/2} = \mathbf{U}^{1/2}\mathbf{M}_U\mathbf{U}^{1/2} \iff \mathbf{V}\mathbf{M}_U = \mathbf{U}\mathbf{M}_U,
$$

等价地，对一切满足 $\mathbf{Z}'\mathbf{X} = \mathbf{0}$ 的矩阵 $\mathbf{Z}$（即在正交补空间 $\mathcal{M}^{\perp}(\mathbf{X})$ 上），有

$$
\mathbf{V}\mathbf{U}^{-1}\mathbf{z} = \mathbf{z}\quad (\text{等价于 } \mathbf{Z}'\mathbf{V}\mathbf{Z} = \mathbf{Z}'\mathbf{U}\mathbf{Z} \text{ 且 } \mathbf{V}\mathbf{U}^{-1}\mathbf{X} \subseteq \mathcal{M}(\mathbf{X})).
$$

（若仅要求 $\hat{\sigma}_U^2$ **无偏**，即 $\mathbb{E}(\hat{\sigma}_U^2) = \sigma^2$，则只需较弱条件 $\operatorname{tr}(\mathbf{M}_U \mathbf{V}) = n - p$。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 7 题（教材第 135 页）
