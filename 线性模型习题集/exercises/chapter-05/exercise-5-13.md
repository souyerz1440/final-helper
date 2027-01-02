---
title: 习题 5.10(13)　检验回归函数是否为过原点的线性函数 f(0) = 0
short_title: 5.10(13) 检验过原点线性回归函数的拟合优度
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在正文 5.4 节（线性性拟合优度检验）的重复观测模型中，设有 $n$ 个互不相同的试验点 $\tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2, \dots, \tilde{\mathbf{x}}_n \in \mathbb{R}^{p-1}$，在每个试验点 $\tilde{\mathbf{x}}_i$ 处独立重复试验 $R_i$ 次（总样本量 $N = \sum_{i=1}^n R_i > n$），观测值满足

$$
Y_{ij} \stackrel{\text{i.i.d.}}{\sim} N\big(f(\tilde{\mathbf{x}}_i), \sigma^2\big), \qquad j = 1, 2, \dots, R_i,\quad i = 1, 2, \dots, n.
$$

记 $\phi_i = f(\tilde{\mathbf{x}}_i)$，$\boldsymbol{\phi} = (\phi_1, \dots, \phi_n)'$，全模型为 $\mathbf{Y} = \mathbf{J}\boldsymbol{\phi} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_N)$，其中 $\mathbf{J} = \operatorname{diag}(\mathbf{1}_{R_1}, \dots, \mathbf{1}_{R_n})$。

试构造检验统计量以检验如下零假设：

$$
H_0: f \text{ 是关于 } \tilde{\mathbf{x}} \text{ 的过原点线性函数，即 } f(\tilde{\mathbf{x}}) = \tilde{\mathbf{x}}'\boldsymbol{\beta}_c\ \big(f(\mathbf{0}) = 0\big),
$$

并给出该统计量在 $H_0$ 下的分布（假设 $\tilde{\mathbf{X}} = (\tilde{\mathbf{x}}_1, \dots, \tilde{\mathbf{x}}_n)' \in \mathbb{R}^{n \times (p-1)}$ 列满秩，且 $n > p - 1$）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 全模型（饱和均值模型）的最小二乘估计与纯误差平方和

在全模型 $\mathbf{Y} = \mathbf{J}\boldsymbol{\phi} + \boldsymbol{\varepsilon}$（参数个数为 $n$）下，$\phi_i$ 的最小二乘估计为各组样本均值 $\hat{\phi}_i = \bar{Y}_{i\cdot} = \dfrac{1}{R_i}\sum_{j=1}^{R_i} Y_{ij}$，全模型残差平方和（即**纯误差平方和** $\text{SS}_{\text{PE}}$）为：

$$
\text{RSS}_{\text{I}} = \mathbf{Y}'\mathbf{N}_{\mathbf{J}}\mathbf{Y} = \sum_{i=1}^n \sum_{j=1}^{R_i} (Y_{ij} - \bar{Y}_{i\cdot})^2,
$$

其自由度为 $N - n$。

### 2. 零假设 $H_0$ 下的约化模型与残差平方和

在零假设 $H_0: f(\tilde{\mathbf{x}}) = \tilde{\mathbf{x}}'\boldsymbol{\beta}_c$（无截距项，共 $k = p - 1$ 个参数）下，有 $\boldsymbol{\phi} = \tilde{\mathbf{X}}\boldsymbol{\beta}_c$（等价于线性约束 $\mathbf{N}_{\tilde{\mathbf{X}}}\boldsymbol{\phi} = \mathbf{0}$，共有 $q = n - (p - 1) = n - p + 1$ 个独立线性约束）。

约化模型为：

$$
\mathbf{Y} = \mathbf{J}\tilde{\mathbf{X}}\boldsymbol{\beta}_c + \boldsymbol{\varepsilon}.
$$

其最小二乘估计为

$$
\hat{\boldsymbol{\beta}}_c = (\tilde{\mathbf{X}}'\mathbf{J}'\mathbf{J}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{J}'\mathbf{Y} = \left(\sum_{i=1}^n R_i \tilde{\mathbf{x}}_i\tilde{\mathbf{x}}_i'\right)^{-1}\left(\sum_{i=1}^n R_i \tilde{\mathbf{x}}_i\bar{Y}_{i\cdot}\right).
$$

记拟合值 $\hat{Y}_i = \tilde{\mathbf{x}}_i'\hat{\boldsymbol{\beta}}_c$，则约化模型的残差平方和为：

$$
\text{RSS}_{\text{II}} = \sum_{i=1}^n \sum_{j=1}^{R_i} (Y_{ij} - \hat{Y}_i)^2 = \text{RSS}_{\text{I}} + \sum_{i=1}^n R_i(\hat{Y}_i - \bar{Y}_{i\cdot})^2,
$$

其中失拟平方和（Lack-of-Fit SS）为

$$
\text{RSS}_{\text{II}} - \text{RSS}_{\text{I}} = \sum_{i=1}^n R_i(\hat{Y}_i - \bar{Y}_{i\cdot})^2.
$$

### 3. 检验统计量与零分布

由一般线性假设 $F$ 检验定理（Theorem 5.1），分子自由度为 $n - (p - 1) = n - p + 1$（比含截距情形多 $1$ 个自由度，因额外约束了截距为 $0$），分母自由度为 $N - n$。构造 $F$ 统计量：

$$
F = \frac{(\text{RSS}_{\text{II}} - \text{RSS}_{\text{I}})/(n - p + 1)}{\text{RSS}_{\text{I}}/(N - n)} = \frac{\displaystyle\sum_{i=1}^n R_i(\hat{Y}_i - \bar{Y}_{i\cdot})^2 / (n - p + 1)}{\displaystyle\sum_{i=1}^n\sum_{j=1}^{R_i} (Y_{ij} - \bar{Y}_{i\cdot})^2 / (N - n)}.
$$

在零假设 $H_0$ 下，$F \sim F(n - p + 1,\ N - n)$。在显著性水平 $\alpha$ 下，当 $F \ge F_{1-\alpha}(n - p + 1,\ N - n)$ 时拒绝 $H_0$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 13 题（教材第 219 页，已补全正文 Section 5.4 模型）
