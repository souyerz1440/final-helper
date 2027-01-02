---
title: "习题 M3.40　一般线性假设 H₀: Tβ = c 的 F 检验统计量及分布推导"
short_title: M3.40 一般线性假设 F 检验的分布推导
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在列满秩正态多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$（$\mathbf{X} \in \mathbb{R}^{n \times p}$）中，考虑检验一般线性假设

$$
H_0: \mathbf{T}\boldsymbol{\beta} = \mathbf{c} \quad \longleftrightarrow \quad H_1: \mathbf{T}\boldsymbol{\beta} \neq \mathbf{c},
$$

其中 $\mathbf{T} \in \mathbb{R}^{q \times p}$ 为已知的行满秩矩阵（$\operatorname{rank}(\mathbf{T}) = q$），$\mathbf{c} \in \mathbb{R}^q$ 为已知常数向量。推导检验该假设的 $F$ 统计量，并严格给出其在零假设 $H_0$ 与备择假设 $H_1$ 下的精确分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 分子二次型 $Q = \text{SS}_{\text{Res},H_0} - \text{SS}_{\text{Res}}$ 的分布

由最小二乘估计的性质，在正态模型下 $\hat{\boldsymbol{\beta}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{y} \sim N_p\!\big(\boldsymbol{\beta},\ \sigma^2(\mathbf{X}'\mathbf{X})^{-1}\big)$。

因此线性变换 $\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c}$ 服从 $q$ 维正态分布：

$$
\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c} \sim N_q\!\Big(\mathbf{T}\boldsymbol{\beta} - \mathbf{c},\ \sigma^2 \mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\Big).
$$

因为 $\mathbf{T}$ 行满秩且 $(\mathbf{X}'\mathbf{X})^{-1}$ 正定，故 $\mathbf{M} \triangleq \mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'$ 是 $q \times q$ 正定可逆矩阵。定义二次型（即约束与无约束残差平方和之差 $\text{SS}_{\text{Res},H_0} - \text{SS}_{\text{Res}}$）：

$$
Q = (\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c}).
$$

由正态向量标准化二次型分布定理（若 $\mathbf{Z} \sim N_q(\boldsymbol{\mu}, \boldsymbol{\Sigma}),\ \boldsymbol{\Sigma} > \mathbf{0}$，则 $\mathbf{Z}'\boldsymbol{\Sigma}^{-1}\mathbf{Z} \sim \chi^2_q(\lambda)$，非中心参数 $\lambda = \boldsymbol{\mu}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}$）：

$$
\frac{Q}{\sigma^2} \sim \chi^2_q(\lambda), \qquad \text{其中非中心参数 } \lambda = \frac{(\mathbf{T}\boldsymbol{\beta} - \mathbf{c})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\boldsymbol{\beta} - \mathbf{c})}{\sigma^2}.
$$

特别地，在 $H_0: \mathbf{T}\boldsymbol{\beta} = \mathbf{c}$ 下，$\lambda = 0$，故 $\dfrac{Q}{\sigma^2} \sim \chi^2_q$（中心卡方分布）。

### 2. 分母残差平方和 $\text{SS}_{\text{Res}}$ 的分布及与 $Q$ 的独立性

无约束残差平方和为 $\text{SS}_{\text{Res}} = \mathbf{y}'(\mathbf{I}_n - \mathbf{H})\mathbf{y} = \boldsymbol{\varepsilon}'(\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon}$。

由于 $\mathbf{I}_n - \mathbf{H}$ 是对称幂等矩阵且秩为 $n - p$，故无论 $H_0$ 还是 $H_1$ 成立，恒有：

$$
\frac{\text{SS}_{\text{Res}}}{\sigma^2} \sim \chi^2_{n-p}.
$$

再验证独立性：$\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c}$ 是 $\hat{\boldsymbol{\beta}}$ 的仿射函数，而 $\text{SS}_{\text{Res}} = \mathbf{e}'\mathbf{e}$ 是残差 $\mathbf{e} = (\mathbf{I}_n - \mathbf{H})\mathbf{y}$ 的函数。计算协方差：

$$
\operatorname{Cov}(\hat{\boldsymbol{\beta}}, \mathbf{e}) = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'(\sigma^2\mathbf{I}_n)(\mathbf{I}_n - \mathbf{H}) = \mathbf{0}.
$$

由联合正态性，$\hat{\boldsymbol{\beta}}$ 与 $\mathbf{e}$ 相互独立，从而 $\dfrac{Q}{\sigma^2}$ 与 $\dfrac{\text{SS}_{\text{Res}}}{\sigma^2}$ 相互独立。

### 3. 构造 $F$ 统计量及零/备择分布

记 $\text{MS}_{\text{Res}} = \dfrac{\text{SS}_{\text{Res}}}{n - p}$，构造 $F$ 检验统计量（注意：官方解答手册第 27 页误将分母 $q$ 印作 $p$，正确应为 $q$）：

$$
F_0 = \frac{Q / q}{\text{MS}_{\text{Res}}} = \frac{(\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\hat{\boldsymbol{\beta}} - \mathbf{c})}{q\,\text{MS}_{\text{Res}}} = \frac{Q / (q\sigma^2)}{\text{SS}_{\text{Res}} / [(n - p)\sigma^2]}.
$$

由独立非中心卡方与中心卡方之比的定义：
- **在零假设 $H_0: \mathbf{T}\boldsymbol{\beta} = \mathbf{c}$ 下**：$\lambda = 0$，$F_0$ 服从自由度为 $(q, n - p)$ 的**中心 $F$ 分布** $F(q, n - p)$；
- **在备择假设 $H_1: \mathbf{T}\boldsymbol{\beta} \neq \mathbf{c}$ 下**：$\lambda > 0$，$F_0$ 服从自由度为 $(q, n - p)$、非中心参数为 $\lambda = \dfrac{(\mathbf{T}\boldsymbol{\beta} - \mathbf{c})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\boldsymbol{\beta} - \mathbf{c})}{\sigma^2}$ 的**非中心 $F$ 分布** $F(q, n - p; \lambda)$。

在显著性水平 $\alpha$ 下，当 $F_0 > F_{\alpha,\, q,\, n-p}$ 时拒绝 $H_0$。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.40 题（教材第 132 页，解答手册第 27 页，已订正 $q$ 与非中心参数中遗漏的 $1/\sigma^2$）
