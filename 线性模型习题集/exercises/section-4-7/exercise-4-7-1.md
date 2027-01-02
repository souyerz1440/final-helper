---
title: 习题 4.7.5(1)　重复观测数据普通最小二乘与组均值加权最小二乘的比较
short_title: 4.7.5(1) 重复观测 OLS 与组均值 WLS 的比较
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

考虑重复观测线性回归模型：

$$
\text{模型 (I)}:\quad Y_{ij} = \mathbf{X}_i'\boldsymbol{\beta} + \varepsilon_{ij}, \qquad j = 1, 2, \dots, n_i,\quad i = 1, 2, \dots, n,
$$

其中所有 $\varepsilon_{ij}$ 均值为 $0$、方差为常数 $\sigma^2$ 且两两不相关。记各设计点处的组内均值为 $\bar{Y}_i = \dfrac{1}{n_i}\sum_{j=1}^{n_i} Y_{ij}$ 以及 $\bar{\varepsilon}_i = \dfrac{1}{n_i}\sum_{j=1}^{n_i} \varepsilon_{ij}\ (i=1,2,\dots,n)$，则组均值满足如下异方差线性模型：

$$
\text{模型 (II)}:\quad \bar{Y}_i = \mathbf{X}_i'\boldsymbol{\beta} + \bar{\varepsilon}_i, \qquad \operatorname{Var}(\bar{\varepsilon}_i) = \frac{\sigma^2}{n_i}, \quad i = 1, 2, \dots, n,
$$

其中 $\bar{\varepsilon}_i$ 均值为 $0$ 且两两不相关。请分别求出模型 (I) 下 $\boldsymbol{\beta}$ 与 $\sigma^2$ 的普通最小二乘（OLS）估计，以及模型 (II) 下 $\boldsymbol{\beta}$ 与 $\sigma^2$ 的广义最小二乘（GLS，此处即加权最小二乘 WLS）估计，并对这两套估计进行比较与评述。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记总样本量 $N = \sum_{i=1}^n n_i$，设计矩阵 $\mathbf{X} = (\mathbf{X}_1, \dots, \mathbf{X}_n)' \in \mathbb{R}^{n \times p}$（设列满秩，$\operatorname{rank}(\mathbf{X}) = p < n$），权重矩阵 $\mathbf{W} = \operatorname{diag}(n_1, \dots, n_n)$，组均值向量 $\bar{\mathbf{Y}} = (\bar{Y}_1, \dots, \bar{Y}_n)'$。

### 1. 模型 (I) 下的 OLS 估计

极小化残差平方和 $\sum_{i=1}^n \sum_{j=1}^{n_i} (Y_{ij} - \mathbf{X}_i'\boldsymbol{\beta})^2$。利用组内-组间正交分解（$\sum_{j=1}^{n_i}(Y_{ij} - \bar{Y}_i) = 0$）：

$$
\sum_{i=1}^n \sum_{j=1}^{n_i} (Y_{ij} - \mathbf{X}_i'\boldsymbol{\beta})^2 = \underbrace{\sum_{i=1}^n \sum_{j=1}^{n_i} (Y_{ij} - \bar{Y}_i)^2}_{\text{与 } \boldsymbol{\beta} \text{ 无关（纯误差 } \text{SS}_{\text{PE}}\text{）}} + \sum_{i=1}^n n_i(\bar{Y}_i - \mathbf{X}_i'\boldsymbol{\beta})^2.
$$

对 $\boldsymbol{\beta}$ 求导并令其为零，得模型 (I) 下 $\boldsymbol{\beta}$ 的 OLS 估计：

$$
\hat{\boldsymbol{\beta}}_{\text{I}} = \left(\sum_{i=1}^n n_i \mathbf{X}_i\mathbf{X}_i'\right)^{-1}\left(\sum_{i=1}^n n_i \mathbf{X}_i\bar{Y}_i\right) = (\mathbf{X}'\mathbf{W}\mathbf{X})^{-1}\mathbf{X}'\mathbf{W}\bar{\mathbf{Y}}.
$$

模型 (I) 的残差平方和为 $\text{RSS}_{\text{I}} = \sum_{i=1}^n \sum_{j=1}^{n_i}(Y_{ij} - \mathbf{X}_i'\hat{\boldsymbol{\beta}}_{\text{I}})^2$，自由度为 $N - p$，故 $\sigma^2$ 的无偏估计为

$$
\hat{\sigma}^2_{\text{I}} = \frac{\text{RSS}_{\text{I}}}{N - p} = \frac{1}{N - p}\left[\sum_{i=1}^n \sum_{j=1}^{n_i}(Y_{ij} - \bar{Y}_i)^2 + \sum_{i=1}^n n_i(\bar{Y}_i - \mathbf{X}_i'\hat{\boldsymbol{\beta}}_{\text{I}})^2\right].
$$

### 2. 模型 (II) 下的 GLS（WLS）估计

在模型 (II) 中，$\bar{\mathbf{Y}} = \mathbf{X}\boldsymbol{\beta} + \bar{\boldsymbol{\varepsilon}}$，$\operatorname{Var}(\bar{\boldsymbol{\varepsilon}}) = \sigma^2 \mathbf{V}$，其中 $\mathbf{V} = \operatorname{diag}(n_1^{-1}, \dots, n_n^{-1}) = \mathbf{W}^{-1}$。

极小化加权残差平方和 $(\bar{\mathbf{Y}} - \mathbf{X}\boldsymbol{\beta})'\mathbf{V}^{-1}(\bar{\mathbf{Y}} - \mathbf{X}\boldsymbol{\beta}) = \sum_{i=1}^n n_i(\bar{Y}_i - \mathbf{X}_i'\boldsymbol{\beta})^2$，得：

$$
\hat{\boldsymbol{\beta}}_{\text{II}} = (\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\bar{\mathbf{Y}} = (\mathbf{X}'\mathbf{W}\mathbf{X})^{-1}\mathbf{X}'\mathbf{W}\bar{\mathbf{Y}}.
$$

模型 (II) 对应的加权残差平方和为 $\text{RSS}_{\text{II}} = \sum_{i=1}^n n_i(\bar{Y}_i - \mathbf{X}_i'\hat{\boldsymbol{\beta}}_{\text{II}})^2$，自由度为 $n - p$，故 $\sigma^2$ 的无偏估计为

$$
\hat{\sigma}^2_{\text{II}} = \frac{\text{RSS}_{\text{II}}}{n - p} = \frac{1}{n - p}\sum_{i=1}^n n_i(\bar{Y}_i - \mathbf{X}_i'\hat{\boldsymbol{\beta}}_{\text{II}})^2.
$$

### 3. 两套估计的比较与评述

1. **回归系数估计完全相同**：$\hat{\boldsymbol{\beta}}_{\text{I}} \equiv \hat{\boldsymbol{\beta}}_{\text{II}}$。这说明在估计 $\boldsymbol{\beta}$ 时，组均值 $\bar{Y}_i$ 已经充分浓缩了原始数据关于 $\boldsymbol{\beta}$ 的全部信息，用样本量 $n_i$ 加权对组均值做 WLS 不会损失任何效率（二者具有完全相同的方差 $\sigma^2(\mathbf{X}'\mathbf{W}\mathbf{X})^{-1}$，均为 BLUE）。
2. **误差方差估计不同，且 $\hat{\sigma}^2_{\text{I}}$ 更有效**：
   - 虽然两者都是 $\sigma^2$ 的无偏估计，但模型 (II) 只利用了组间自由度 $n - p$，丢弃了组内重复观测提供的 $N - n$ 个纯误差自由度 $\text{SS}_{\text{PE}} = \sum_i\sum_j(Y_{ij} - \bar{Y}_i)^2$；
   - 在正态误差下，$\operatorname{Var}(\hat{\sigma}^2_{\text{I}}) = \dfrac{2\sigma^4}{N - p} < \dfrac{2\sigma^4}{n - p} = \operatorname{Var}(\hat{\sigma}^2_{\text{II}})$（当存在重复观测 $N > n$ 时），因此模型 (I) 的方差估计更精确；
   - 此外，模型 (I) 保留了纯误差 $\text{SS}_{\text{PE}}$，可以用于进行**失拟检验（Lack-of-Fit Test）**以检验线性假设本身是否成立，而仅凭模型 (II) 无法区分“模型失拟”与“随机纯误差”。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 1 题（教材第 133 页；亦与 2024 秋期末 A 卷第 4 题高度相关）
