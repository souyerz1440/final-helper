---
title: 习题 4.11(1)　三方程线性系统的最小二乘估计
short_title: 4.11(1) 三方程线性系统的最小二乘估计
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

设观测模型为

$$
\begin{cases}
Y_1 = \theta + \varepsilon_1, \\
Y_2 = 2\theta - \phi + \varepsilon_2, \\
Y_3 = \theta + 2\phi + \varepsilon_3,
\end{cases}
$$

其中 $\mathbb{E}(\varepsilon_i) = 0\ (i = 1, 2, 3)$。求参数 $\theta$ 与 $\phi$ 的最小二乘估计。

## 答案与解析

::::{dropdown} 查看参考答案与解析

将模型写成矩阵形式 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中 $\boldsymbol{\beta} = \begin{pmatrix} \theta \\ \phi \end{pmatrix}$，设计矩阵为

$$
\mathbf{X} = \begin{pmatrix} 1 & 0 \\ 2 & -1 \\ 1 & 2 \end{pmatrix}.
$$

计算 $\mathbf{X}'\mathbf{X}$ 与 $\mathbf{X}'\mathbf{Y}$：

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 2 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 2 & -1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 6 & 0 \\ 0 & 5 \end{pmatrix},
$$

$$
\mathbf{X}'\mathbf{Y} = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 2 \end{pmatrix} \begin{pmatrix} Y_1 \\ Y_2 \\ Y_3 \end{pmatrix} = \begin{pmatrix} Y_1 + 2Y_2 + Y_3 \\ -Y_2 + 2Y_3 \end{pmatrix}.
$$

由于 $\mathbf{X}'\mathbf{X}$ 为对角矩阵（两列正交），立即求得最小二乘估计：

$$
\begin{pmatrix} \hat{\theta} \\ \hat{\phi} \end{pmatrix} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y} = \begin{pmatrix} 1/6 & 0 \\ 0 & 1/5 \end{pmatrix} \begin{pmatrix} Y_1 + 2Y_2 + Y_3 \\ -Y_2 + 2Y_3 \end{pmatrix} = \begin{pmatrix} \dfrac{1}{6}(Y_1 + 2Y_2 + Y_3) \\[8pt] \dfrac{1}{5}(2Y_3 - Y_2) \end{pmatrix}.
$$

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 1 题（教材第 154–155 页）
