---
title: 习题 4.3.4(6)　四元线性回归在不同线性约束下的约束最小二乘估计
short_title: 4.3.4(6) 四元回归在不同线性约束下的估计
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

考虑多元线性回归模型

$$
Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \beta_3 x_3 + \beta_4 x_4 + \varepsilon,
$$

记参数向量 $\boldsymbol{\beta} = (\beta_0, \beta_1, \beta_2, \beta_3, \beta_4)'$，设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \mathbf{x}_1, \mathbf{x}_2, \mathbf{x}_3, \mathbf{x}_4)$ 列满秩。试分别给出以下四种线性约束条件下的约束最小二乘估计（可通过写出约束矩阵 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 套用定理 4.10，或直接代入约化模型求解）：

1. $\beta_1 = \beta_2 = \beta_3 = \beta_4 = \beta$（公共未知参数）；
2. $\beta_1 = \beta_2,\ \beta_3 = \beta_4$；
3. $\beta_1 - 2\beta_2 = 4\beta_3,\ \beta_1 + 2\beta_2 = 0$；
4. $\beta_1 = \beta_2 = \beta_3 = 0$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

对一般约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$，由 Theorem 4.10，约束最小二乘估计为

$$
\hat{\boldsymbol{\beta}}_R = \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}}.
$$

同时，由于四个约束均为齐次线性约束，也可直接将约束代入原模型得到无约束的**约化回归模型**，给出更加直观显式的表达式。下面分别给出两种等价刻画：

### (a) $\beta_1 = \beta_2 = \beta_3 = \beta_4 = \beta$

- **约束矩阵形式**：$\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$，其中（$3 \times 5$ 行满秩）
  $$
  \mathbf{A} = \begin{pmatrix} 0 & 1 & -1 & 0 & 0 \\ 0 & 1 & 0 & -1 & 0 \\ 0 & 1 & 0 & 0 & -1 \end{pmatrix}.
  $$
- **约化模型显式解**：代入模型得一元线性回归
  $$
  Y = \beta_0 + \beta(x_1 + x_2 + x_3 + x_4) + \varepsilon = \beta_0 + \beta z + \varepsilon,
  $$
  其中 $z_i = x_{i1} + x_{i2} + x_{i3} + x_{i4}$。记 $\mathbf{Z}_a = (\mathbf{1}_n, \mathbf{z})$，则
  $$
  \hat{\beta} = \frac{\sum_{i=1}^n (z_i - \bar{z})(Y_i - \bar{Y})}{\sum_{i=1}^n (z_i - \bar{z})^2}, \qquad \hat{\beta}_0 = \bar{Y} - \hat{\beta}\bar{z},
  $$
  约束估计为 $\hat{\boldsymbol{\beta}}_{R,a} = (\hat{\beta}_0, \hat{\beta}, \hat{\beta}, \hat{\beta}, \hat{\beta})'$。

### (b) $\beta_1 = \beta_2,\ \beta_3 = \beta_4$

- **约束矩阵形式**：$\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$，其中（$2 \times 5$ 行满秩）
  $$
  \mathbf{A} = \begin{pmatrix} 0 & 1 & -1 & 0 & 0 \\ 0 & 0 & 0 & 1 & -1 \end{pmatrix}.
  $$
- **约化模型显式解**：令 $\theta_1 = \beta_1 = \beta_2,\ \theta_2 = \beta_3 = \beta_4$，代入得二元线性回归
  $$
  Y = \beta_0 + \theta_1(x_1 + x_2) + \theta_2(x_3 + x_4) + \varepsilon.
  $$
  记约化设计矩阵 $\mathbf{Z}_b = (\mathbf{1}_n,\ \mathbf{x}_1 + \mathbf{x}_2,\ \mathbf{x}_3 + \mathbf{x}_4)$，则 $(\hat{\beta}_0, \hat{\theta}_1, \hat{\theta}_2)' = (\mathbf{Z}_b'\mathbf{Z}_b)^{-1}\mathbf{Z}_b'\mathbf{Y}$，从而约束估计为
  $$
  \hat{\boldsymbol{\beta}}_{R,b} = (\hat{\beta}_0,\ \hat{\theta}_1,\ \hat{\theta}_1,\ \hat{\theta}_2,\ \hat{\theta}_2)'.
  $$

### (c) $\beta_1 - 2\beta_2 = 4\beta_3,\ \beta_1 + 2\beta_2 = 0$

- **约束矩阵形式**：$\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$，其中（$2 \times 5$ 行满秩）
  $$
  \mathbf{A} = \begin{pmatrix} 0 & 1 & -2 & -4 & 0 \\ 0 & 1 & 2 & 0 & 0 \end{pmatrix}.
  $$
- **约化模型显式解**：由第二个约束得 $\beta_1 = -2\beta_2$；代入第一个约束得 $-2\beta_2 - 2\beta_2 = 4\beta_3 \implies \beta_3 = -\beta_2$。
  故可将模型约化为仅含 $(\beta_0, \beta_2, \beta_4)$ 的二元回归：
  $$
  Y = \beta_0 + \beta_2(-2x_1 + x_2 - x_3) + \beta_4 x_4 + \varepsilon.
  $$
  记约化设计矩阵 $\mathbf{Z}_c = (\mathbf{1}_n,\ -2\mathbf{x}_1 + \mathbf{x}_2 - \mathbf{x}_3,\ \mathbf{x}_4)$，解得 $(\hat{\beta}_0, \hat{\beta}_2, \hat{\beta}_4)' = (\mathbf{Z}_c'\mathbf{Z}_c)^{-1}\mathbf{Z}_c'\mathbf{Y}$，从而约束估计为
  $$
  \hat{\boldsymbol{\beta}}_{R,c} = (\hat{\beta}_0,\ -2\hat{\beta}_2,\ \hat{\beta}_2,\ -\hat{\beta}_2,\ \hat{\beta}_4)'.
  $$

### (d) $\beta_1 = \beta_2 = \beta_3 = 0$

- **约束矩阵形式**：$\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$，其中（$3 \times 5$ 行满秩）
  $$
  \mathbf{A} = \begin{pmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{pmatrix}.
  $$
- **约化模型显式解**：直接删去 $x_1, x_2, x_3$，模型退化为仅对 $x_4$ 的一元线性回归 $Y = \beta_0 + \beta_4 x_4 + \varepsilon$，得
  $$
  \hat{\beta}_4 = \frac{\sum_{i=1}^n (x_{i4} - \bar{x}_4)(Y_i - \bar{Y})}{\sum_{i=1}^n (x_{i4} - \bar{x}_4)^2}, \qquad \hat{\beta}_0 = \bar{Y} - \hat{\beta}_4\bar{x}_4,
  $$
  约束估计为 $\hat{\boldsymbol{\beta}}_{R,d} = (\hat{\beta}_0, 0, 0, 0, \hat{\beta}_4)'$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 6 题（教材第 105 页；亦对应 Montgomery 第 3.25 题）
