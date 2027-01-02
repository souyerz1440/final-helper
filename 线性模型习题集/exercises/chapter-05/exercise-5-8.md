---
title: 习题 5.10(8)　随机设计下 R² 估计的总体统计量
short_title: 5.10(8) 随机设计下 R² 估计的总体量
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设自变量 $\tilde{\mathbf{x}}$ 也是随机变量，且 $(\tilde{\mathbf{x}}_i', Y_i)'\ (i=1,2,\dots,n)$ 是来自随机向量 $(\tilde{\mathbf{x}}', Y)'$ 的独立同分布样本，其总体协方差矩阵为 $\boldsymbol{\Sigma} = \begin{pmatrix} \boldsymbol{\Sigma}_{\tilde{x}\tilde{x}} & \boldsymbol{\Sigma}_{\tilde{x}Y} \\ \boldsymbol{\Sigma}_{Y\tilde{x}} & \Sigma_{YY} \end{pmatrix}$，总体相关系数矩阵为 $\mathbf{R} = \begin{pmatrix} \mathbf{R}_{\tilde{x}\tilde{x}} & \mathbf{R}_{\tilde{x}Y} \\ \mathbf{R}_{Y\tilde{x}} & 1 \end{pmatrix}$。

参考正文 **Theorem 5.4**：样本复决定系数满足

$$
R^2 = \frac{\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}}}{\hat{\Sigma}_{YY}} = \hat{\mathbf{R}}_{Y\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}Y},
$$

其中 $\hat{\Sigma}_{Y\cdot\tilde{x}} = \hat{\Sigma}_{YY} - \hat{\mathbf{R}}$ 对应的样本条件/残差方差 $\hat{\Sigma}_{YY} - \hat{\boldsymbol{\Sigma}}_{Y\tilde{x}}\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}^{-1}\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y}$。请问：我们能否将 $R^2$ 视为某个仅涉及 $(\tilde{\mathbf{x}}, Y)$ 一、二阶矩的总体量的估计量？该总体量是什么？

## 答案与解析

::::{dropdown} 查看参考答案与解析

**可以。**在随机设计下，样本复决定系数 $R^2$ 是**总体复决定系数（Population Squared Multiple Correlation Coefficient）** $\rho^2_{Y\cdot \tilde{\mathbf{x}}}$ 的自然矩估计（且为强相合估计量）。

该总体量仅依赖于 $(\tilde{\mathbf{x}}, Y)$ 的二阶矩（协方差阵 $\boldsymbol{\Sigma}$ 或相关系数阵 $\mathbf{R}$），其等价表达式为：

$$
\rho^2_{Y\cdot \tilde{\mathbf{x}}} = \frac{\boldsymbol{\Sigma}_{Y\tilde{x}}\boldsymbol{\Sigma}_{\tilde{x}\tilde{x}}^{-1}\boldsymbol{\Sigma}_{\tilde{x}Y}}{\Sigma_{YY}} = \frac{\Sigma_{YY} - \Sigma_{Y\cdot\tilde{x}}}{\Sigma_{YY}} = \mathbf{R}_{Y\tilde{x}}\mathbf{R}_{\tilde{x}\tilde{x}}^{-1}\mathbf{R}_{\tilde{x}Y},
$$

其中 $\Sigma_{Y\cdot\tilde{x}} = \Sigma_{YY} - \boldsymbol{\Sigma}_{Y\tilde{x}}\boldsymbol{\Sigma}_{\tilde{x}\tilde{x}}^{-1}\boldsymbol{\Sigma}_{\tilde{x}Y}$。

### 统计意义与相合性

1. **最优线性预测（线性投影）视角**：
   设 $Y^* = \beta_0 + \tilde{\mathbf{x}}'\boldsymbol{\beta}_c$ 是 $Y$ 在 $\tilde{\mathbf{x}}$ 的仿射函数类中的最优均方误差预测（Theorem 3.2），则预测方差为 $\operatorname{Var}(Y^*) = \boldsymbol{\Sigma}_{Y\tilde{x}}\boldsymbol{\Sigma}_{\tilde{x}\tilde{x}}^{-1}\boldsymbol{\Sigma}_{\tilde{x}Y}$，预测误差方差为 $\operatorname{Var}(Y - Y^*) = \Sigma_{Y\cdot\tilde{x}}$。因此
   $$
   \rho^2_{Y\cdot \tilde{\mathbf{x}}} = \frac{\operatorname{Var}(Y^*)}{\operatorname{Var}(Y)} = 1 - \frac{\operatorname{Var}(Y - Y^*)}{\operatorname{Var}(Y)} = \big[\operatorname{Corr}(Y, Y^*)\big]^2 = \max_{\mathbf{b} \neq \mathbf{0}} \big[\operatorname{Corr}(Y, \tilde{\mathbf{x}}'\mathbf{b})\big]^2,
   $$
   即 $Y$ 与 $\tilde{\mathbf{x}}$ 的一切线性组合之间的最大相关系数的平方，度量了 $\tilde{\mathbf{x}}$ 通过线性关系所能解释的 $Y$ 的总体方差比例。
2. **联合正态情形**：
   若 $(\tilde{\mathbf{x}}', Y)'$ 服从联合多元正态分布，则 $\Sigma_{Y\cdot\tilde{x}} = \operatorname{Var}(Y\mid \tilde{\mathbf{x}})$ 为条件方差，且 $R^2$ 还是 $\rho^2_{Y\cdot\tilde{\mathbf{x}}}$ 的极大似然估计（MLE）。
3. **相合性**：
   由大数定律，当 $(\tilde{\mathbf{x}}_i', Y_i)'$ 独立同分布且具有有限二阶矩（$\boldsymbol{\Sigma}_{\tilde{x}\tilde{x}} > \mathbf{0}$）时，$\hat{\boldsymbol{\Sigma}} \xrightarrow{\text{a.s.}} \boldsymbol{\Sigma}$，由连续映射定理立得 $R^2 \xrightarrow{\text{a.s.}} \rho^2_{Y\cdot\tilde{\mathbf{x}}}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 8 题（教材第 219 页，已补全正文 Theorem 5.4）
