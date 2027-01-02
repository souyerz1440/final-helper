---
title: "习题 5.10(6)　三观测线性模型检验 H₀: θ₁ = 2θ₂ 的 F 统计量"
short_title: "5.10(6) 三观测模型检验 H₀: θ₁ = 2θ₂"
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设线性模型为

$$
\begin{cases}
Y_1 = \theta_1 + \theta_2 + \varepsilon_1, \\
Y_2 = 2\theta_2 + \varepsilon_2, \\
Y_3 = -\theta_1 + \theta_2 + \varepsilon_3,
\end{cases}
$$

其中 $\varepsilon_1, \varepsilon_2, \varepsilon_3 \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$。推导检验零假设 $H_0: \theta_1 = 2\theta_2$ 的 $F$ 统计量及其在 $H_0$ 下的分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 无约束模型的最小二乘估计与 $\text{RSS}$

设计矩阵为 $\mathbf{X} = \begin{pmatrix} 1 & 1 \\ 0 & 2 \\ -1 & 1 \end{pmatrix}$，参数向量 $\boldsymbol{\theta} = \begin{pmatrix} \theta_1 \\ \theta_2 \end{pmatrix}$。

计算 $\mathbf{X}'\mathbf{X}$ 与 $\mathbf{X}'\mathbf{Y}$：

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} 1 & 0 & -1 \\ 1 & 2 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & 2 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 6 \end{pmatrix}, \qquad \mathbf{X}'\mathbf{Y} = \begin{pmatrix} Y_1 - Y_3 \\ Y_1 + 2Y_2 + Y_3 \end{pmatrix}.
$$

因此无约束最小二乘估计为

$$
\hat{\theta}_1 = \frac{Y_1 - Y_3}{2}, \qquad \hat{\theta}_2 = \frac{Y_1 + 2Y_2 + Y_3}{6}.
$$

拟合值为：
- $\hat{Y}_1 = \hat{\theta}_1 + \hat{\theta}_2 = \dfrac{4Y_1 + 2Y_2 - 2Y_3}{6} = \dfrac{2Y_1 + Y_2 - Y_3}{3}$，
- $\hat{Y}_2 = 2\hat{\theta}_2 = \dfrac{Y_1 + 2Y_2 + Y_3}{3}$，
- $\hat{Y}_3 = -\hat{\theta}_1 + \hat{\theta}_2 = \dfrac{-Y_1 + Y_2 + 2Y_3}{3}$。

残差向量 $\mathbf{e} = \mathbf{Y} - \hat{\mathbf{Y}}$ 为：

$$
e_1 = \frac{Y_1 - Y_2 + Y_3}{3}, \qquad e_2 = \frac{-Y_1 + Y_2 - Y_3}{3}, \qquad e_3 = \frac{Y_1 - Y_2 + Y_3}{3}.
$$

从而无约束残差平方和（自由度 $n - p = 3 - 2 = 1$）为：

$$
\text{RSS} = e_1^2 + e_2^2 + e_3^2 = \frac{(Y_1 - Y_2 + Y_3)^2}{3}.
$$

### 2. 利用一般线性假设公式求 $\text{RSS}_{H_0} - \text{RSS}$

将 $H_0: \theta_1 - 2\theta_2 = 0$ 写为 $\mathbf{a}'\boldsymbol{\theta} = 0$，其中 $\mathbf{a}' = (1, -2)$（约束个数 $q = 1$）。

计算：

$$
\mathbf{a}'\hat{\boldsymbol{\theta}} = \hat{\theta}_1 - 2\hat{\theta}_2 = \frac{Y_1 - Y_3}{2} - \frac{Y_1 + 2Y_2 + Y_3}{3} = \frac{Y_1 - 4Y_2 - 5Y_3}{6},
$$

$$
\mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a} = (1, -2)\begin{pmatrix} 1/2 & 0 \\ 0 & 1/6 \end{pmatrix}\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \frac{1}{2} + \frac{4}{6} = \frac{7}{6}.
$$

因此

$$
\text{RSS}_{H_0} - \text{RSS} = \frac{(\mathbf{a}'\hat{\boldsymbol{\theta}})^2}{\mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a}} = \frac{(Y_1 - 4Y_2 - 5Y_3)^2 / 36}{7/6} = \frac{(Y_1 - 4Y_2 - 5Y_3)^2}{42}.
$$

### 3. 构造 $F$ 统计量

因为 $q = 1$，$n - p = 1$，故 $F$ 统计量为

$$
F = \frac{(\text{RSS}_{H_0} - \text{RSS})/1}{\text{RSS}/1} = \frac{(Y_1 - 4Y_2 - 5Y_3)^2 / 42}{(Y_1 - Y_2 + Y_3)^2 / 3} = \frac{(Y_1 - 4Y_2 - 5Y_3)^2}{14(Y_1 - Y_2 + Y_3)^2}.
$$

在零假设 $H_0: \theta_1 = 2\theta_2$ 下，$F \sim F(1, 1)$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 6 题（教材第 218–219 页）
