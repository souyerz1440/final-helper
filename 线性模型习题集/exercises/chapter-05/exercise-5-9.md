---
title: 习题 5.10(9)　条件（偏）复相关系数 (RSS_R - RSS)/RSS_R 的总体含义
short_title: 5.10(9) 偏复相关系数的总体估计含义
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑含截距项的多元线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon} = \mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2 + \boldsymbol{\varepsilon}$，其中截距列 $\mathbf{1}_n$ 包含在 $\mathbf{X}_1$ 中。考虑线性约束 $H_0: \boldsymbol{\beta}_2 = \mathbf{0}$，记全模型与约化模型的残差平方和分别为 $\text{RSS}$ 与 $\text{RSS}_R$。我们定义给定 $\mathbf{X}_1$ 时 $\mathbf{X}_2$ 与 $\mathbf{Y}$ 的**条件（偏）复决定系数**（正文 5.3.3 节记作 $R_{\text{par}}^2$）为

$$
R_{\text{par}}^2 = \frac{\text{RSS}_R - \text{RSS}}{\text{RSS}_R}.
$$

在随机设计下（设样本独立同分布抽自随机向量 $(\tilde{\mathbf{x}}_1', \tilde{\mathbf{x}}_2', Y)'$），请说明 $R_{\text{par}}^2$ 估计的是什么总体量？

## 答案与解析

::::{dropdown} 查看参考答案与解析

记随机向量 $(\tilde{\mathbf{x}}_1', \tilde{\mathbf{x}}_2', Y)'$ 的总体协方差矩阵，令

- $\Sigma_{Y\cdot \tilde{\mathbf{x}}_1} = \operatorname{Var}\big(Y - \text{proj}(Y\mid 1, \tilde{\mathbf{x}}_1)\big)$ 表示仅用 $\tilde{\mathbf{x}}_1$ 线性预测 $Y$ 时的总体残差方差（在联合正态下即为条件方差 $\operatorname{Var}(Y\mid \tilde{\mathbf{x}}_1)$）；
- $\Sigma_{Y\cdot \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2} = \operatorname{Var}\big(Y - \text{proj}(Y\mid 1, \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2)\big)$ 表示同时用 $(\tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2)$ 线性预测 $Y$ 时的总体残差方差（在联合正态下即为条件方差 $\operatorname{Var}(Y\mid \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2)$）。

### 1. $R_{\text{par}}^2$ 估计的总体量

$R_{\text{par}}^2$ 是**总体偏复决定系数（Population Squared Partial Multiple Correlation Coefficient）** $\rho^2_{Y,\tilde{\mathbf{x}}_2 \mid \tilde{\mathbf{x}}_1}$ 的强相合矩估计量：

$$
\rho^2_{Y,\tilde{\mathbf{x}}_2 \mid \tilde{\mathbf{x}}_1} = \frac{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1} - \Sigma_{Y\cdot \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2}}{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1}} = 1 - \frac{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2}}{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1}}.
$$

### 2. 等价的残差相关解释与相合性证明

记 $e_{Y\mid \tilde{\mathbf{x}}_1} = Y - \text{proj}(Y\mid 1, \tilde{\mathbf{x}}_1)$ 与 $\mathbf{e}_{\tilde{\mathbf{x}}_2\mid \tilde{\mathbf{x}}_1} = \tilde{\mathbf{x}}_2 - \text{proj}(\tilde{\mathbf{x}}_2\mid 1, \tilde{\mathbf{x}}_1)$ 分别为剔除 $\tilde{\mathbf{x}}_1$ 的线性影响后 $Y$ 与 $\tilde{\mathbf{x}}_2$ 的总体残差。记它们的协方差阵块为 $\boldsymbol{\Sigma}_{22\cdot 1} = \operatorname{Var}(\mathbf{e}_{\tilde{\mathbf{x}}_2\mid \tilde{\mathbf{x}}_1})$ 与 $\boldsymbol{\Sigma}_{2Y\cdot 1} = \operatorname{Cov}(\mathbf{e}_{\tilde{\mathbf{x}}_2\mid \tilde{\mathbf{x}}_1}, e_{Y\mid \tilde{\mathbf{x}}_1})$。

由分块回归（Frisch-Waugh-Lovell）思想：
- $\dfrac{1}{n}\text{RSS}_R = \dfrac{1}{n}\mathbf{Y}'\mathbf{N}_{\mathbf{X}_1}\mathbf{Y} \xrightarrow{\text{a.s.}} \Sigma_{Y\cdot \tilde{\mathbf{x}}_1}$；
- $\dfrac{1}{n}\text{RSS} = \dfrac{1}{n}\mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y} \xrightarrow{\text{a.s.}} \Sigma_{Y\cdot \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2}$；
- $\dfrac{1}{n}(\text{RSS}_R - \text{RSS}) = \dfrac{1}{n}\mathbf{Y}'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2(\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{X}_2)^{-1}\mathbf{X}_2'\mathbf{N}_{\mathbf{X}_1}\mathbf{Y} \xrightarrow{\text{a.s.}} \boldsymbol{\Sigma}_{Y2\cdot 1}\boldsymbol{\Sigma}_{22\cdot 1}^{-1}\boldsymbol{\Sigma}_{2Y\cdot 1}$。

因此，

$$
R_{\text{par}}^2 = \frac{\text{RSS}_R - \text{RSS}}{\text{RSS}_R} \xrightarrow{\text{a.s.}} \frac{\boldsymbol{\Sigma}_{Y2\cdot 1}\boldsymbol{\Sigma}_{22\cdot 1}^{-1}\boldsymbol{\Sigma}_{2Y\cdot 1}}{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1}} = \frac{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1} - \Sigma_{Y\cdot \tilde{\mathbf{x}}_1, \tilde{\mathbf{x}}_2}}{\Sigma_{Y\cdot \tilde{\mathbf{x}}_1}} = \rho^2_{Y,\tilde{\mathbf{x}}_2\mid \tilde{\mathbf{x}}_1}.
$$

**直观意义**：$\rho^2_{Y,\tilde{\mathbf{x}}_2\mid \tilde{\mathbf{x}}_1}$ 度量了在已经控制（剔除）了 $\tilde{\mathbf{x}}_1$ 的线性影响之后，引入新变量组 $\tilde{\mathbf{x}}_2$ 所能**额外解释的 $Y$ 的剩余方差的比例**（在联合正态下，恰好等于给定 $\tilde{\mathbf{x}}_1$ 的条件分布中 $Y$ 与 $\tilde{\mathbf{x}}_2$ 的条件复决定系数）。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 9 题（教材第 219 页）
