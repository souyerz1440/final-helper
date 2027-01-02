---
title: 习题 M3.37　欠拟合模型中 β̂₁ 的期望、方差及无偏条件
short_title: M3.37 欠拟合模型中 β̂₁ 的期望与方差
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

假设我们拟合了约化（欠拟合）模型 $\mathbf{y} = \mathbf{X}_1\boldsymbol{\beta}_1 + \boldsymbol{\varepsilon}$，但真实的数据生成模型实际上为全模型

$$
\mathbf{y} = \mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2 + \boldsymbol{\varepsilon},
$$

其中 $\mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0},\ \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{I}_n$，$(\mathbf{X}_1, \mathbf{X}_2)$ 列满秩。记约化模型下 $\boldsymbol{\beta}_1$ 的普通最小二乘估计为 $\tilde{\boldsymbol{\beta}}_1 = (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{y}$。

1. 求 $\tilde{\boldsymbol{\beta}}_1$ 的期望 $\mathbb{E}(\tilde{\boldsymbol{\beta}}_1)$ 与协方差矩阵 $\operatorname{Var}(\tilde{\boldsymbol{\beta}}_1)$；
2. 给出 $\tilde{\boldsymbol{\beta}}_1$ 成为 $\boldsymbol{\beta}_1$ 的无偏估计的充要条件。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 求 $\mathbb{E}(\tilde{\boldsymbol{\beta}}_1)$ 与 $\operatorname{Var}(\tilde{\boldsymbol{\beta}}_1)$

1. **期望**：
   将真实模型 $\mathbb{E}(\mathbf{y}) = \mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2$ 代入：
   $$
   \begin{aligned}
   \mathbb{E}(\tilde{\boldsymbol{\beta}}_1) &= (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbb{E}(\mathbf{y}) \\
   &= (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'(\mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2) \\
   &= \boldsymbol{\beta}_1 + (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\boldsymbol{\beta}_2.
   \end{aligned}
   $$
   记别名矩阵（alias matrix）$\mathbf{A} = (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2$，则偏误为 $\operatorname{Bias}(\tilde{\boldsymbol{\beta}}_1) = \mathbf{A}\boldsymbol{\beta}_2$。

2. **协方差矩阵**：
   因为 $\mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2$ 为非随机常数向量，故 $\operatorname{Var}(\mathbf{y}) = \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2\mathbf{I}_n$，从而：
   $$
   \operatorname{Var}(\tilde{\boldsymbol{\beta}}_1) = (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\operatorname{Var}(\mathbf{y})\mathbf{X}_1(\mathbf{X}_1'\mathbf{X}_1)^{-1} = \sigma^2(\mathbf{X}_1'\mathbf{X}_1)^{-1}.
   $$

### (2) 无偏的充要条件

由 $\mathbb{E}(\tilde{\boldsymbol{\beta}}_1) - \boldsymbol{\beta}_1 = (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{X}_2\boldsymbol{\beta}_2$，因为 $(\mathbf{X}_1'\mathbf{X}_1)^{-1}$ 可逆，故 $\tilde{\boldsymbol{\beta}}_1$ 无偏的充要条件为：

$$
\mathbf{X}_1'\mathbf{X}_2\boldsymbol{\beta}_2 = \mathbf{0}.
$$

在实际应用中，这通常对应两种核心情形：
- **对任意 $\boldsymbol{\beta}_2$ 均无偏**：$\mathbf{X}_1'\mathbf{X}_2 = \mathbf{0}$（即被保留的自变量矩阵 $\mathbf{X}_1$ 与被遗漏的自变量矩阵 $\mathbf{X}_2$ **列正交**）；
- **特定参数值**：$\boldsymbol{\beta}_2 = \mathbf{0}$（即被遗漏的变量实际上对 $\mathbf{y}$ 没有线性影响，约化模型本身就是真实模型）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.37 题（教材第 132 页，解答手册第 25 页；亦见 Wu & Wu 第 4.4.3 节练习第 3 题及 2024 秋期末 A 卷第 2 题 (3)）
