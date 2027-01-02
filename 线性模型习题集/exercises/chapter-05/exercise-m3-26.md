---
title: 习题 M3.26　两独立样本回归直线的合并建模与一般线性假设检验
short_title: M3.26 两独立样本回归直线的合并与检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

假设我们有两组相互独立的样本：
- 样本 1：$(y_i, x_i),\ i = 1, 2, \dots, n_1$；
- 样本 2：$(y_i, x_i),\ i = n_1 + 1, n_1 + 2, \dots, n_1 + n_2$。

对这两组样本分别拟合两条一元线性回归直线（假定所有误差独立同分布于 $N(0, \sigma^2)$）：

$$
y_i = \beta_0 + \beta_1 x_i + \varepsilon_i, \qquad i = 1, 2, \dots, n_1,
$$

$$
y_i = \gamma_0 + \gamma_1 x_i + \varepsilon_i, \qquad i = n_1 + 1, n_1 + 2, \dots, n_1 + n_2.
$$

1. 说明如何将这两个独立的模型合并为一个单一的多元线性回归模型；
2. 利用第 (1) 问的合并模型，说明如何用一般线性假设 $H_0: \mathbf{T}\boldsymbol{\theta} = \mathbf{c}$ 检验两条直线斜率相等（$\beta_1 = \gamma_1$）；
3. 利用第 (1) 问的合并模型，说明如何用一般线性假设检验两条回归直线完全重合（$\beta_0 = \gamma_0$ 且 $\beta_1 = \gamma_1$）；
4. 利用第 (1) 问的合并模型，说明如何用一般线性假设检验两条直线的斜率同时等于某个已知常数 $c_0$（$\beta_1 = \gamma_1 = c_0$）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 合并为单一多元线性回归模型

这里给出两种等价的经典写法（二者张成完全相同的列空间）：

- **写法一（示性变量 / 差值参数化，Montgomery 解答手册采用）**：
  引入示性变量 $z_i = \begin{cases} 0, & i \in \text{样本 1}, \\ 1, & i \in \text{样本 2}, \end{cases}$ 并令 $\nu_1 = \gamma_0 - \beta_0$（截距差），$\nu_2 = \gamma_1 - \beta_1$（斜率差）。则合并模型为：
  $$
  y_i = \beta_0 + \beta_1 x_i + \nu_1 z_i + \nu_2(x_i z_i) + \varepsilon_i, \qquad i = 1, \dots, n_1 + n_2,
  $$
  参数向量为 $\boldsymbol{\theta} = (\beta_0, \beta_1, \nu_1, \nu_2)'$。

- **写法二（分块对角设计阵，2026 秋期中试卷第 4 题采用）**：
  令 $\boldsymbol{\theta}^* = (\beta_0, \gamma_0, \beta_1, \gamma_1)'$，设计矩阵为
  $$
  \mathbf{X}^* = \begin{pmatrix} \mathbf{1}_{n_1} & \mathbf{0}_{n_1} & \mathbf{x}_1 & \mathbf{0}_{n_1} \\ \mathbf{0}_{n_2} & \mathbf{1}_{n_2} & \mathbf{0}_{n_2} & \mathbf{x}_2 \end{pmatrix},
  $$
  模型写为 $\mathbf{y} = \mathbf{X}^*\boldsymbol{\theta}^* + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_{n_1+n_2})$。

下面以**写法一** $\boldsymbol{\theta} = (\beta_0, \beta_1, \nu_1, \nu_2)'$ 为例写出一般线性假设 $\mathbf{T}\boldsymbol{\theta} = \mathbf{c}$（并附注写法二对应的矩阵）。

### (2) 检验斜率相等：$H_0: \beta_1 = \gamma_1 \iff \nu_2 = 0$

约束个数 $q = 1$：

$$
\mathbf{T} = \begin{pmatrix} 0 & 0 & 0 & 1 \end{pmatrix}, \qquad \mathbf{c} = 0.
$$

（在写法二中，$\mathbf{T}^* = (0, 0, 1, -1),\ c = 0$。）检验统计量

$$
F_0 = \frac{(\mathbf{T}\hat{\boldsymbol{\theta}})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\hat{\boldsymbol{\theta}})}{1 \cdot \text{MS}_{\text{Res}}} \stackrel{H_0}{\sim} F(1,\ n_1 + n_2 - 4).
$$

### (3) 检验两条直线完全重合：$H_0: \beta_0 = \gamma_0,\ \beta_1 = \gamma_1 \iff \nu_1 = 0,\ \nu_2 = 0$

约束个数 $q = 2$：

$$
\mathbf{T} = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}, \qquad \mathbf{c} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.
$$

（在写法二中，$\mathbf{T}^* = \begin{pmatrix} 1 & -1 & 0 & 0 \\ 0 & 0 & 1 & -1 \end{pmatrix},\ \mathbf{c} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$。）在 $H_0$ 下，$F_0 \sim F(2,\ n_1 + n_2 - 4)$。

### (4) 检验两条直线的斜率都等于常数 $c_0$：$H_0: \beta_1 = c_0,\ \gamma_1 = c_0 \iff \beta_1 = c_0,\ \nu_2 = 0$

约束个数 $q = 2$：

$$
\mathbf{T} = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}, \qquad \mathbf{c} = \begin{pmatrix} c_0 \\ 0 \end{pmatrix}.
$$

（在写法二中，$\mathbf{T}^* = \begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix},\ \mathbf{c} = \begin{pmatrix} c_0 \\ c_0 \end{pmatrix}$。）在 $H_0$ 下，

$$
F_0 = \frac{(\mathbf{T}\hat{\boldsymbol{\theta}} - \mathbf{c})'\big[\mathbf{T}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{T}'\big]^{-1}(\mathbf{T}\hat{\boldsymbol{\theta}} - \mathbf{c})}{2\,\text{MS}_{\text{Res}}} \sim F(2,\ n_1 + n_2 - 4).
$$

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.26 题（教材第 131 页，解答手册第 22 页；亦与 2026 秋期中试卷第 4 题、2024 秋期末 A 卷第 3 题高度对应）
