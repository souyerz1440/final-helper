---
title: 习题 4.7.5(4)　证明 Gauss-Markov 估计 Xβ̂_GM 为 Xβ 的 BLUE
short_title: 4.7.5(4) 证明 Xβ̂_GM 是 Xβ 的 BLUE
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

在广义线性回归模型（Aitken 模型，正文 (4.7.1)）：

$$
\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{V}),
$$

其中 $\mathbf{V} > \mathbf{0}$ 为已知正定对称矩阵（$\mathbf{X} \in \mathbb{R}^{n \times p}$ 未必列满秩）。正文公式 (4.7.3) 定义了 $\mathbf{X}\boldsymbol{\beta}$ 的广义最小二乘估计（Gauss-Markov 估计）：

$$
\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}} = \mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^-\mathbf{X}'\mathbf{V}^{-1}\mathbf{Y}.
$$

试证明 $\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}$ 是 $\mathbf{X}\boldsymbol{\beta}$ 的最佳线性无偏估计（BLUE）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：白化变换（归约到经典 Gauss-Markov 定理）

因为 $\mathbf{V} > \mathbf{0}$，存在唯一的对称正定平方根矩阵 $\mathbf{V}^{1/2}$ 及其逆 $\mathbf{V}^{-1/2}$。对原模型两边左乘 $\mathbf{V}^{-1/2}$，令

$$
\tilde{\mathbf{Y}} = \mathbf{V}^{-1/2}\mathbf{Y}, \qquad \tilde{\mathbf{X}} = \mathbf{V}^{-1/2}\mathbf{X}, \qquad \tilde{\boldsymbol{\varepsilon}} = \mathbf{V}^{-1/2}\boldsymbol{\varepsilon},
$$

则原模型等价转化为标准球形误差模型：

$$
\tilde{\mathbf{Y}} = \tilde{\mathbf{X}}\boldsymbol{\beta} + \tilde{\boldsymbol{\varepsilon}}, \qquad \mathbb{E}(\tilde{\boldsymbol{\varepsilon}}) = \mathbf{0}, \quad \operatorname{Var}(\tilde{\boldsymbol{\varepsilon}}) = \mathbf{V}^{-1/2}(\sigma^2\mathbf{V})\mathbf{V}^{-1/2} = \sigma^2\mathbf{I}_n.
$$

考察 $\mathbf{X}\boldsymbol{\beta}$ 的任意线性无偏估计 $\mathbf{L}\mathbf{Y}$（其中 $\mathbf{L} \in \mathbb{R}^{n \times n}$ 为常数矩阵）：
- $\mathbf{L}\mathbf{Y} = (\mathbf{L}\mathbf{V}^{1/2})\tilde{\mathbf{Y}} \triangleq \tilde{\mathbf{L}}\tilde{\mathbf{Y}}$，故 $\mathbf{L}\mathbf{Y}$ 是 $\mathbf{X}\boldsymbol{\beta} = \mathbf{V}^{1/2}\tilde{\mathbf{X}}\boldsymbol{\beta}$ 的线性无偏估计，当且仅当 $\tilde{\mathbf{L}}\tilde{\mathbf{Y}}$ 是 $\mathbf{V}^{1/2}\tilde{\mathbf{X}}\boldsymbol{\beta}$ 在标准模型下的线性无偏估计（即 $\tilde{\mathbf{L}}\tilde{\mathbf{X}} = \mathbf{V}^{1/2}\tilde{\mathbf{X}}$）。
- 在标准模型下，由经典 Gauss-Markov 定理（Theorem 4.4），$\mathbf{V}^{1/2}\tilde{\mathbf{X}}\boldsymbol{\beta}$ 的 BLUE 为

$$
\mathbf{V}^{1/2}\mathbf{P}_{\tilde{\mathbf{X}}}\tilde{\mathbf{Y}} = \mathbf{V}^{1/2}\tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^-\tilde{\mathbf{X}}'\tilde{\mathbf{Y}} = \mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^-\mathbf{X}'\mathbf{V}^{-1}\mathbf{Y} = \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}.
$$

因此对任意满足 $\mathbf{L}\mathbf{X} = \mathbf{X}$ 的矩阵 $\mathbf{L}$，均有 $\operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}) \preceq \operatorname{Var}(\mathbf{L}\mathbf{Y})$。

### 方法二：直接矩阵分解验证

1. **线性性与无偏性**：
   记 $\mathbf{G} = \mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^-\mathbf{X}'\mathbf{V}^{-1}$，显然 $\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}} = \mathbf{G}\mathbf{Y}$ 是 $\mathbf{Y}$ 的线性函数。又因为 $\mathbf{V}^{-1/2}\mathbf{G}\mathbf{V}^{1/2} = \tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^-\tilde{\mathbf{X}}' = \mathbf{P}_{\tilde{\mathbf{X}}}$ 满足 $\mathbf{P}_{\tilde{\mathbf{X}}}\tilde{\mathbf{X}} = \tilde{\mathbf{X}}$，故
   $$
   \mathbf{G}\mathbf{X} = \mathbf{V}^{1/2}\mathbf{P}_{\tilde{\mathbf{X}}}\mathbf{V}^{-1/2}\mathbf{X} = \mathbf{V}^{1/2}\mathbf{P}_{\tilde{\mathbf{X}}}\tilde{\mathbf{X}} = \mathbf{V}^{1/2}\tilde{\mathbf{X}} = \mathbf{X}.
   $$
   从而 $\mathbb{E}(\mathbf{G}\mathbf{Y}) = \mathbf{G}\mathbf{X}\boldsymbol{\beta} = \mathbf{X}\boldsymbol{\beta}$，无偏。

2. **最小方差性**：
   设 $\mathbf{L}\mathbf{Y}$ 是 $\mathbf{X}\boldsymbol{\beta}$ 的任意线性无偏估计，则 $\mathbf{L}\mathbf{X} = \mathbf{X}$。令 $\mathbf{D} = \mathbf{L} - \mathbf{G}$，则 $\mathbf{D}\mathbf{X} = \mathbf{0}$。
   计算交叉协方差：
   $$
   \mathbf{D}\mathbf{V}\mathbf{G}' = \mathbf{D}\mathbf{V}\mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-'}\mathbf{X}' = \underbrace{(\mathbf{D}\mathbf{X})}_{\mathbf{0}}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-'}\mathbf{X}' = \mathbf{0}.
   $$
   因此
   $$
   \begin{aligned}
   \operatorname{Var}(\mathbf{L}\mathbf{Y}) &= \sigma^2(\mathbf{G} + \mathbf{D})\mathbf{V}(\mathbf{G} + \mathbf{D})' \\
   &= \sigma^2\mathbf{G}\mathbf{V}\mathbf{G}' + \sigma^2\mathbf{D}\mathbf{V}\mathbf{D}' + \sigma^2\mathbf{D}\mathbf{V}\mathbf{G}' + \sigma^2\mathbf{G}\mathbf{V}\mathbf{D}' \\
   &= \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}) + \sigma^2\mathbf{D}\mathbf{V}\mathbf{D}' \succeq \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}),
   \end{aligned}
   $$
   因 $\mathbf{V} > \mathbf{0} \implies \mathbf{D}\mathbf{V}\mathbf{D}' \succeq \mathbf{0}$。故 $\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{GM}}$ 是 $\mathbf{X}\boldsymbol{\beta}$ 的 BLUE。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 4 题（教材第 134 页，已补全正文公式 (4.7.1) 与 (4.7.3)）
