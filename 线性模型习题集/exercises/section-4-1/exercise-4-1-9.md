---
title: 习题 4.1.3(9)　变点分段线性回归模型的最小二乘估计
short_title: 4.1.3(9) 变点分段线性回归模型的 LSE
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

（**变点模型 / Change point model**）设回归函数具有如下分段形式：

$$
f(x) = \begin{cases} \alpha_1 + \beta_1 x, & x \le 0, \\ \alpha_2 + \beta_2 x, & x > 0, \end{cases}
$$

它是关于 $x$ 的非线性函数。现有 $m + n$ 个试验点 $x_i$，其中前 $m$ 个点位于非正半轴（$x_i \le 0,\ i=1,\dots,m$），后 $n$ 个点满足 $x_i > 0\ (i=m+1,\dots,m+n)$，且各自对应的样本不全相同。该模型能否纳入线性回归框架？若能，请给出回归系数 $(\alpha_1, \beta_1, \alpha_2, \beta_2)'$ 的最小二乘估计。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 纳入线性回归框架

**可以**纳入线性回归框架。线性回归中的“线性”是指关于**未知参数**线性，而非关于自变量 $x$ 线性。引入示性函数 $I_1(x) = \mathbf{I}_{\{x \le 0\}}$ 与 $I_2(x) = \mathbf{I}_{\{x > 0\}}$，则回归模型可改写为

$$
Y_i = \alpha_1 I_1(x_i) + \beta_1 \big(x_i I_1(x_i)\big) + \alpha_2 I_2(x_i) + \beta_2 \big(x_i I_2(x_i)\big) + \varepsilon_i, \quad i = 1, \dots, m+n.
$$

写成矩阵形式 $\mathbf{Y} = \mathbf{X}\boldsymbol{\theta} + \boldsymbol{\varepsilon}$，其中 $\boldsymbol{\theta} = (\alpha_1, \beta_1, \alpha_2, \beta_2)'$，且

$$
\mathbf{Y} = \begin{pmatrix} \mathbf{Y}_1 \\ \mathbf{Y}_2 \end{pmatrix}, \qquad \mathbf{X} = \begin{pmatrix} \mathbf{1}_m & \mathbf{x}_1 & \mathbf{0}_m & \mathbf{0}_m \\ \mathbf{0}_n & \mathbf{0}_n & \mathbf{1}_n & \mathbf{x}_2 \end{pmatrix} = \begin{pmatrix} \mathbf{X}_1 & \mathbf{0} \\ \mathbf{0} & \mathbf{X}_2 \end{pmatrix},
$$

这里 $\mathbf{Y}_1 = (Y_1, \dots, Y_m)',\ \mathbf{x}_1 = (x_1, \dots, x_m)'$，$\mathbf{Y}_2 = (Y_{m+1}, \dots, Y_{m+n})',\ \mathbf{x}_2 = (x_{m+1}, \dots, x_{m+n})'$，$\mathbf{X}_1 = (\mathbf{1}_m, \mathbf{x}_1)$，$\mathbf{X}_2 = (\mathbf{1}_n, \mathbf{x}_2)$。

### 2. 最小二乘估计

由于设计矩阵 $\mathbf{X}$ 呈分块对角结构，有

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} \mathbf{X}_1'\mathbf{X}_1 & \mathbf{0} \\ \mathbf{0} & \mathbf{X}_2'\mathbf{X}_2 \end{pmatrix}, \qquad \mathbf{X}'\mathbf{Y} = \begin{pmatrix} \mathbf{X}_1'\mathbf{Y}_1 \\ \mathbf{X}_2'\mathbf{Y}_2 \end{pmatrix}.
$$

因此最小二乘估计解耦为两组独立的一元线性回归：

$$
\hat{\boldsymbol{\theta}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y} = \begin{pmatrix} (\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{Y}_1 \\ (\mathbf{X}_2'\mathbf{X}_2)^{-1}\mathbf{X}_2'\mathbf{Y}_2 \end{pmatrix}.
$$

具体展开即得：

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^m (x_i - \bar{x}_1)(Y_i - \bar{Y}_1)}{\sum_{i=1}^m (x_i - \bar{x}_1)^2}, \qquad \hat{\alpha}_1 = \bar{Y}_1 - \hat{\beta}_1\bar{x}_1,
$$

$$
\hat{\beta}_2 = \frac{\sum_{i=m+1}^{m+n} (x_i - \bar{x}_2)(Y_i - \bar{Y}_2)}{\sum_{i=m+1}^{m+n} (x_i - \bar{x}_2)^2}, \qquad \hat{\alpha}_2 = \bar{Y}_2 - \hat{\beta}_2\bar{x}_2,
$$

其中 $\bar{x}_1 = \frac{1}{m}\sum_{i=1}^m x_i,\ \bar{Y}_1 = \frac{1}{m}\sum_{i=1}^m Y_i$，$\bar{x}_2 = \frac{1}{n}\sum_{i=m+1}^{m+n} x_i,\ \bar{Y}_2 = \frac{1}{n}\sum_{i=m+1}^{m+n} Y_i$。

**注**：若进一步要求分段函数在变点 $x = 0$ 处连续，则需施加线性约束 $\alpha_1 = \alpha_2$，此时属于第 4.3 节的线性约束回归问题（或将模型简化为 $Y_i = \alpha + \beta_1 x_i I_1(x_i) + \beta_2 x_i I_2(x_i) + \varepsilon_i$）。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 9 题（教材第 80 页）
