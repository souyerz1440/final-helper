---
title: 习题 5.10(3)　多区间分段线性回归（变点检验）的 F 统计量
short_title: 5.10(3) 多区间变点分段线性回归检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

（**检验变点 / Testing a changing point**）将实数轴从左到右划分为 $m$ 个连续不相交的区间 $S_1, S_2, \dots, S_m$。响应变量与自变量的关系为分段线性模型：

$$
Y = \sum_{i=1}^m (\alpha_i + \beta_i x)\mathbf{I}_{S_i}(x) + \varepsilon,
$$

其中 $\mathbf{I}_A(x)$ 为集合 $A$ 的示性函数。假设我们在第 $i$ 个区间 $S_i$ 内收集到 $n_i$ 组观测数据 $(x_{ij}, Y_{ij}),\ j=1,2,\dots,n_i;\ i=1,2,\dots,m$（总样本量 $N = \sum_{i=1}^m n_i$，每个区间内至少有两个不同的 $x_{ij}$，且误差 $\varepsilon_{ij} \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$）。请构造用于检验零假设

$$
H_0: \alpha_1 = \alpha_2 = \dots = \alpha_m, \quad \beta_1 = \beta_2 = \dots = \beta_m
$$

的检验统计量，并给出该统计量在零假设下的分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 全模型（无约束模型）的最小二乘拟合与 $\text{RSS}$

在全模型下，共有 $p = 2m$ 个参数 $\boldsymbol{\theta} = (\alpha_1, \beta_1, \dots, \alpha_m, \beta_m)'$，设计矩阵为分块对角矩阵 $\mathbf{X} = \operatorname{diag}(\mathbf{X}_1, \dots, \mathbf{X}_m)$，其中 $\mathbf{X}_i = (\mathbf{1}_{n_i}, \mathbf{x}_i)$。

因此全模型的最小二乘估计等价于对 $m$ 个区间**分别独立做一元线性回归**：对每个 $i = 1, \dots, m$，

$$
\hat{\beta}_i = \frac{\sum_{j=1}^{n_i} (x_{ij} - \bar{x}_i)(Y_{ij} - \bar{Y}_i)}{\sum_{j=1}^{n_i} (x_{ij} - \bar{x}_i)^2}, \qquad \hat{\alpha}_i = \bar{Y}_i - \hat{\beta}_i\bar{x}_i.
$$

全模型的残差平方和为各区间残差平方和之和：

$$
\text{RSS} = \sum_{i=1}^m \text{RSS}_i = \sum_{i=1}^m \sum_{j=1}^{n_i} (Y_{ij} - \hat{\alpha}_i - \hat{\beta}_i x_{ij})^2,
$$

其自由度为 $N - 2m$。

### 2. 零假设模型（约化模型）的最小二乘拟合与 $\text{RSS}_{H_0}$

在零假设 $H_0: \alpha_1 = \dots = \alpha_m = \alpha,\ \beta_1 = \dots = \beta_m = \beta$ 下，共有 $q = 2(m - 1)$ 个独立线性约束，模型退化为将全部 $N$ 个样本合并拟合**同一条直线** $Y_{ij} = \alpha + \beta x_{ij} + \varepsilon_{ij}$：

$$
\hat{\beta} = \frac{\sum_{i=1}^m\sum_{j=1}^{n_i} (x_{ij} - \bar{x})(Y_{ij} - \bar{Y})}{\sum_{i=1}^m\sum_{j=1}^{n_i} (x_{ij} - \bar{x})^2}, \qquad \hat{\alpha} = \bar{Y} - \hat{\beta}\bar{x},
$$

其中 $\bar{x} = \frac{1}{N}\sum_{i,j} x_{ij},\ \bar{Y} = \frac{1}{N}\sum_{i,j} Y_{ij}$。合并模型的残差平方和为

$$
\text{RSS}_{H_0} = \sum_{i=1}^m \sum_{j=1}^{n_i} (Y_{ij} - \hat{\alpha} - \hat{\beta} x_{ij})^2,
$$

其自由度为 $N - 2$。

### 3. 检验统计量与零分布

由一般线性假设 $F$ 检验定理（Theorem 5.1，亦即经典的 **Chow 检验**的多区间推广），约束个数 $q = (N - 2) - (N - 2m) = 2(m - 1)$，检验统计量为

$$
F = \frac{(\text{RSS}_{H_0} - \text{RSS}) / [2(m - 1)]}{\text{RSS} / (N - 2m)}.
$$

在零假设 $H_0$ 成立时，该统计量服从自由度为 $(2(m - 1),\ N - 2m)$ 的中心 $F$ 分布：

$$
F \sim F\big(2(m - 1),\ N - 2m\big).
$$

在显著性水平 $\alpha$ 下，若 $F \ge F_{1-\alpha}(2(m-1), N-2m)$，则拒绝 $H_0$，认为至少存在一个区间变点导致回归直线发生变化。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 3 题（教材第 218 页）
