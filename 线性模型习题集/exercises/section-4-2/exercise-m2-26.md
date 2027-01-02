---
title: 习题 M2.26　证明 E(MS_R) = σ² + β₁²S_xx 与 E(MS_Res) = σ²
short_title: M2.26 一元回归均方期望的证明
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

考虑一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$，其中 $\mathbb{E}(\varepsilon_i) = 0,\ \operatorname{Var}(\varepsilon_i) = \sigma^2$ 且各误差项 $\varepsilon_i$ 互不相关。证明：

1. $\mathbb{E}(\text{MS}_R) = \sigma^2 + \beta_1^2 S_{xx}$；
2. $\mathbb{E}(\text{MS}_{\text{Res}}) = \sigma^2$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 证明 $\mathbb{E}(\text{MS}_R) = \sigma^2 + \beta_1^2 S_{xx}$

在一元线性回归中，回归自由度为 $1$，故回归均方等于回归平方和：

$$
\text{MS}_R = \text{SS}_R = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \hat{\beta}_1^2 \sum_{i=1}^n (x_i - \bar{x})^2 = \hat{\beta}_1^2 S_{xx}.
$$

利用二阶矩公式 $\mathbb{E}(\hat{\beta}_1^2) = \operatorname{Var}(\hat{\beta}_1) + [\mathbb{E}(\hat{\beta}_1)]^2$，以及 $\mathbb{E}(\hat{\beta}_1) = \beta_1,\ \operatorname{Var}(\hat{\beta}_1) = \dfrac{\sigma^2}{S_{xx}}$：

$$
\mathbb{E}(\text{MS}_R) = S_{xx}\,\mathbb{E}(\hat{\beta}_1^2) = S_{xx}\left(\frac{\sigma^2}{S_{xx}} + \beta_1^2\right) = \sigma^2 + \beta_1^2 S_{xx}.
$$

### (2) 证明 $\mathbb{E}(\text{MS}_{\text{Res}}) = \sigma^2$

（注意本题仅假定二阶矩条件，不需依赖正态分布的 $\chi^2$ 结论。）

利用平方和恒等式 $\text{SS}_{\text{Res}} = S_{yy} - \text{SS}_R$，其中 $S_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2$。

先计算 $\mathbb{E}(S_{yy})$：注意到 $y_i - \bar{y} = \beta_1(x_i - \bar{x}) + (\varepsilon_i - \bar{\varepsilon})$，展开取期望（交叉项期望为 $0$）：

$$
\mathbb{E}(S_{yy}) = \beta_1^2 \sum_{i=1}^n (x_i - \bar{x})^2 + \mathbb{E}\left[\sum_{i=1}^n (\varepsilon_i - \bar{\varepsilon})^2\right] = \beta_1^2 S_{xx} + (n - 1)\sigma^2.
$$

（因为 $\mathbb{E}\sum_{i=1}^n (\varepsilon_i - \bar{\varepsilon})^2 = \sum_{i=1}^n \mathbb{E}(\varepsilon_i^2) - n\mathbb{E}(\bar{\varepsilon}^2) = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n - 1)\sigma^2$。）

结合第 (1) 问结果 $\mathbb{E}(\text{SS}_R) = \sigma^2 + \beta_1^2 S_{xx}$，相减得：

$$
\mathbb{E}(\text{SS}_{\text{Res}}) = \mathbb{E}(S_{yy}) - \mathbb{E}(\text{SS}_R) = \big[\beta_1^2 S_{xx} + (n - 1)\sigma^2\big] - (\sigma^2 + \beta_1^2 S_{xx}) = (n - 2)\sigma^2.
$$

故

$$
\mathbb{E}(\text{MS}_{\text{Res}}) = \mathbb{E}\left(\frac{\text{SS}_{\text{Res}}}{n - 2}\right) = \sigma^2.
$$

（**注**：亦可直接用矩阵形式 $\text{SS}_{\text{Res}} = \boldsymbol{\varepsilon}'(\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon}$，由 $\operatorname{tr}(\mathbf{I}_n - \mathbf{H}) = n - 2$ 立即得 $\mathbb{E}(\text{SS}_{\text{Res}}) = (n-2)\sigma^2$。）

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.26 题（教材第 66 页，解答手册第 9 页）
