---
title: 习题 5.10(12)　单个系数检验 F 统计量与 R² 减少量的关系
short_title: 5.10(12) 单系数 F 检验与 R² 减少量的关系
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在含截距项的列满秩正态线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$（$\mathbf{X} \in \mathbb{R}^{n \times p}$）中，考虑检验单个斜率系数为零的零假设 $H_{0j}: \beta_j = 0\ (j \neq 0)$。记全模型的复决定系数为 $R^2$，在约束 $\beta_j = 0$（即删去第 $j$ 个自变量）下拟合的约化模型的复决定系数为 $R_{H_{0j}}^2$。证明检验 $H_{0j}$ 的 $F$ 统计量为

$$
F = \frac{R^2 - R_{H_{0j}}^2}{1 - R^2} \cdot \frac{n - p}{1}.
$$

（该结果说明，检验单个回归系数显著性的 $F$ 检验本质上是在检验删去该变量后 $R^2$ 的减少量是否显著。）

## 答案与解析

::::{dropdown} 查看参考答案与解析

记总平方和 $\text{SST} = \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}$，全模型的残差平方和为 $\text{RSS}$，约化模型（$\beta_j = 0$）的残差平方和为 $\text{RSS}_{H_{0j}}$。

因为全模型与约化模型都包含截距项 $\mathbf{1}_n$（$j \neq 0$），两者具有完全相同的总平方和 $\text{SST}$。由复决定系数的定义 $R^2 = 1 - \dfrac{\text{RSS}}{\text{SST}}$，有：

$$
\text{RSS} = (1 - R^2)\,\text{SST}, \qquad \text{RSS}_{H_{0j}} = (1 - R_{H_{0j}}^2)\,\text{SST}.
$$

两式相减，得约束引起的残差平方和增量：

$$
\text{RSS}_{H_{0j}} - \text{RSS} = \big[(1 - R_{H_{0j}}^2) - (1 - R^2)\big]\text{SST} = (R^2 - R_{H_{0j}}^2)\,\text{SST}.
$$

由于零假设 $H_{0j}: \beta_j = 0$ 仅包含 $q = 1$ 个线性约束，代入一般线性假设 $F$ 统计量公式（Theorem 5.1），分子分母中的 $\text{SST}$ 消去：

$$
F = \frac{(\text{RSS}_{H_{0j}} - \text{RSS})/1}{\text{RSS}/(n - p)} = \frac{(R^2 - R_{H_{0j}}^2)\,\text{SST}/1}{(1 - R^2)\,\text{SST}/(n - p)} = \frac{R^2 - R_{H_{0j}}^2}{1 - R^2}\cdot \frac{n - p}{1}.
$$

证毕。

**推广**：若同时检验 $q$ 个斜率系数为零 $H_0: \boldsymbol{\beta}_2 = \mathbf{0}$，完全同理可得 $F = \dfrac{R^2 - R_{H_0}^2}{1 - R^2}\cdot \dfrac{n - p}{q}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 12 题（教材第 219 页）
