---
title: 习题 M3.22　回归显著性 F 检验与 R² 的等价关系证明
short_title: M3.22 回归显著性 F 检验与 R² 的等价关系
---

[第 5 章题目目录](../chapter-05.md)

## 题目

证明在含截距项的多元线性回归模型（共 $k$ 个自变量，参数个数 $p = k + 1$，样本量 $n > p$）中，检验回归显著性的零假设 $H_0: \beta_1 = \beta_2 = \dots = \beta_k = 0$（备择假设 $H_1:$ 至少有一个 $\beta_j \neq 0$）可以等价地通过复决定系数 $R^2$ 来完成，即检验统计量可表示为

$$
F_0 = \frac{R^2 / k}{(1 - R^2) / (n - p)} = \frac{n - p}{k} \cdot \frac{R^2}{1 - R^2},
$$

且在显著性水平 $\alpha$ 下，当 $F_0 > F_{\alpha,\, k,\, n-p}$ 时拒绝 $H_0$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

在含截距项的多元线性回归中，总平方和分解为 $\text{SS}_T = \text{SS}_R + \text{SS}_{\text{Res}}$，且复决定系数定义为

$$
R^2 = \frac{\text{SS}_R}{\text{SS}_T} = 1 - \frac{\text{SS}_{\text{Res}}}{\text{SS}_T}.
$$

由此可得：

$$
\text{SS}_R = R^2\,\text{SS}_T, \qquad \text{SS}_{\text{Res}} = (1 - R^2)\,\text{SS}_T.
$$

检验整体回归显著性 $H_0: \beta_1 = \dots = \beta_k = 0$ 的标准方差分析 $F$ 统计量为（分子自由度为 $k = p - 1$，分母自由度为 $n - p$）：

$$
F_0 = \frac{\text{MS}_R}{\text{MS}_{\text{Res}}} = \frac{\text{SS}_R / k}{\text{SS}_{\text{Res}} / (n - p)}.
$$

将 $\text{SS}_R = R^2\,\text{SS}_T$ 与 $\text{SS}_{\text{Res}} = (1 - R^2)\,\text{SS}_T$ 代入，分子分母消去 $\text{SS}_T$（假定 $\text{SS}_T > 0$）：

$$
F_0 = \frac{R^2\,\text{SS}_T / k}{(1 - R^2)\,\text{SS}_T / (n - p)} = \frac{R^2 / k}{(1 - R^2) / (n - p)} = \frac{n - p}{k}\cdot\frac{R^2}{1 - R^2}.
$$

在正态误差假设与 $H_0$ 下，$F_0 \sim F(k, n - p)$，因此在水平 $\alpha$ 下当 $F_0 > F_{\alpha,\, k,\, n-p}$（即上 $\alpha$ 分位数）时拒绝 $H_0$。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.22 题（教材第 130 页）
