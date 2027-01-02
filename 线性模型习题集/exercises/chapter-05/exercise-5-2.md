---
title: "习题 5.10(2)　一元回归系数相关系数与截距检验 H₀: β₀ = 0"
short_title: "5.10(2) β̂₀ 与 β̂₁ 的相关系数及检验 H₀: β₀ = 0"
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设一元线性回归模型为 $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$，其中 $\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$（$x_i$ 不全相等）。

1. 证明最小二乘估计 $\hat{\beta}_0$ 与 $\hat{\beta}_1$ 的相关系数为
   $$
   \operatorname{Corr}(\hat{\beta}_0, \hat{\beta}_1) = \frac{-n\bar{x}}{\sqrt{n\sum_{i=1}^n x_i^2}} = -\frac{\sqrt{n}\,\bar{x}}{\sqrt{\sum_{i=1}^n x_i^2}};
   $$
   （注：原题印刷写作 $-n\bar{x}/(n\sqrt{\sum x_i^2})$，少了一个 $\sqrt{n}$ 因子，精确表达式如上式所示。）
2. 推导检验零假设 $H_0: \beta_0 = 0$ 的 $F$ 统计量及其在 $H_0$ 下的分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 计算 $\operatorname{Corr}(\hat{\beta}_0, \hat{\beta}_1)$

设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \mathbf{x})$，有

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} n & n\bar{x} \\ n\bar{x} & \sum_{i=1}^n x_i^2 \end{pmatrix}, \qquad (\mathbf{X}'\mathbf{X})^{-1} = \frac{1}{n S_{xx}}\begin{pmatrix} \sum_{i=1}^n x_i^2 & -n\bar{x} \\ -n\bar{x} & n \end{pmatrix},
$$

其中 $S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2 = \sum_{i=1}^n x_i^2 - n\bar{x}^2 > 0$。

由此读出 $\hat{\beta}_0$ 与 $\hat{\beta}_1$ 的方差和协方差：

$$
\operatorname{Var}(\hat{\beta}_0) = \frac{\sigma^2 \sum_{i=1}^n x_i^2}{n S_{xx}}, \qquad \operatorname{Var}(\hat{\beta}_1) = \frac{\sigma^2}{S_{xx}}, \qquad \operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = -\frac{\bar{x}\sigma^2}{S_{xx}}.
$$

代入相关系数定义：

$$
\operatorname{Corr}(\hat{\beta}_0, \hat{\beta}_1) = \frac{\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1)}{\sqrt{\operatorname{Var}(\hat{\beta}_0)\operatorname{Var}(\hat{\beta}_1)}} = \frac{-\bar{x}\sigma^2 / S_{xx}}{\sqrt{\dfrac{\sigma^2 \sum x_i^2}{n S_{xx}} \cdot \dfrac{\sigma^2}{S_{xx}}}} = \frac{-\bar{x}}{\sqrt{\dfrac{1}{n}\sum_{i=1}^n x_i^2}} = -\frac{\sqrt{n}\,\bar{x}}{\sqrt{\sum_{i=1}^n x_i^2}}.
$$

（注：由 Cauchy-Schwarz 不等式，$(n\bar{x})^2 = \left(\sum x_i\right)^2 \le n\sum x_i^2$，故该相关系数恒位于 $[-1, 1]$ 内；原教材公式中分母多乘了一个 $\sqrt{n}$，应为 $-\dfrac{\sqrt{n}\bar{x}}{\sqrt{\sum x_i^2}} = -\dfrac{n\bar{x}}{\sqrt{n\sum x_i^2}}$。）

### (2) 检验 $H_0: \beta_0 = 0$ 的 $F$ 统计量

将零假设写为一般线性假设 $\mathbf{a}'\boldsymbol{\beta} = 0$，其中 $\mathbf{a}' = (1, 0)$（约束个数 $q = 1$）。

由 Theorem 5.1：

$$
\mathbf{a}'\hat{\boldsymbol{\beta}}_{\text{LS}} = \hat{\beta}_0, \qquad \mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a} = \frac{\sum_{i=1}^n x_i^2}{n S_{xx}} = \frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}.
$$

因此分子平方和为

$$
\text{RSS}_{H_0} - \text{RSS} = \frac{\hat{\beta}_0^2}{\mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a}} = \frac{n S_{xx}\hat{\beta}_0^2}{\sum_{i=1}^n x_i^2} = \frac{\hat{\beta}_0^2}{\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}}.
$$

记无偏方差估计 $S^2 = \hat{\sigma}^2 = \dfrac{\text{RSS}}{n - 2} = \dfrac{1}{n - 2}\sum_{i=1}^n (Y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i)^2$，则检验 $H_0: \beta_0 = 0$ 的 $F$ 统计量为

$$
F = \frac{\hat{\beta}_0^2}{S^2\left(\dfrac{1}{n} + \dfrac{\bar{x}^2}{S_{xx}}\right)} = \frac{n S_{xx}\hat{\beta}_0^2}{S^2 \sum_{i=1}^n x_i^2}.
$$

在零假设 $H_0: \beta_0 = 0$ 下，$F \sim F(1, n - 2)$（等价于双侧 $t$ 检验统计量的平方 $t^2$，其中 $t = \dfrac{\hat{\beta}_0}{S\sqrt{\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}}} \sim t(n-2)$）。当 $F \ge F_{1-\alpha}(1, n-2)$ 时拒绝 $H_0$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 2 题（教材第 218 页）
