---
title: 习题 4.11(2)　正交多项式设计与系数估计的不变性
short_title: 4.11(2) 正交多项式设计与估计不变性
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

考虑回归模型

$$
\mathbb{E}(Y_i) = \beta_0 + \beta_1 x_i + \beta_2(3x_i^2 - 2), \qquad i = 1, 2, 3,
$$

其中 $x_1 = -1,\ x_2 = 0,\ x_3 = +1$。求 $\beta_0, \beta_1, \beta_2$ 的最小二乘估计，并证明当施加约束 $\beta_2 = 0$ 时，$\beta_0$ 与 $\beta_1$ 的最小二乘估计保持不变。

## 答案与解析

::::{dropdown} 查看参考答案与解析

将 $x_1 = -1,\ x_2 = 0,\ x_3 = 1$ 代入 $3x_i^2 - 2$，得三个取值分别为 $1,\ -2,\ 1$。于是设计矩阵为

$$
\mathbf{X} = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 0 & -2 \\ 1 & 1 & 1 \end{pmatrix}.
$$

计算 $\mathbf{X}'\mathbf{X}$：

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} 1 & 1 & 1 \\ -1 & 0 & 1 \\ 1 & -2 & 1 \end{pmatrix} \begin{pmatrix} 1 & -1 & 1 \\ 1 & 0 & -2 \\ 1 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 6 \end{pmatrix}.
$$

可见 $\mathbf{X}$ 的三列两两正交！计算 $\mathbf{X}'\mathbf{Y}$：

$$
\mathbf{X}'\mathbf{Y} = \begin{pmatrix} Y_1 + Y_2 + Y_3 \\ -Y_1 + Y_3 \\ Y_1 - 2Y_2 + Y_3 \end{pmatrix}.
$$

因此最小二乘估计为

$$
\hat{\beta}_0 = \frac{Y_1 + Y_2 + Y_3}{3}, \qquad \hat{\beta}_1 = \frac{Y_3 - Y_1}{2}, \qquad \hat{\beta}_2 = \frac{Y_1 - 2Y_2 + Y_3}{6}.
$$

**当 $\beta_2 = 0$ 时**：设计矩阵变为 $\mathbf{X}_1 = \begin{pmatrix} 1 & -1 \\ 1 & 0 \\ 1 & 1 \end{pmatrix}$，其正规方程为

$$
\mathbf{X}_1'\mathbf{X}_1 \begin{pmatrix} \tilde{\beta}_0 \\ \tilde{\beta}_1 \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} \tilde{\beta}_0 \\ \tilde{\beta}_1 \end{pmatrix} = \begin{pmatrix} Y_1 + Y_2 + Y_3 \\ -Y_1 + Y_3 \end{pmatrix}.
$$

解得 $\tilde{\beta}_0 = \dfrac{Y_1 + Y_2 + Y_3}{3} = \hat{\beta}_0$，$\tilde{\beta}_1 = \dfrac{Y_3 - Y_1}{2} = \hat{\beta}_1$，与原估计完全相同。

**本质原因**：因第三列 $\mathbf{x}_2 = (1, -2, 1)'$ 与前两列正交（$\mathbf{X}_1'\mathbf{x}_2 = \mathbf{0}$），在分块回归中 $(\mathbf{X}_1'\mathbf{X}_1)^{-1}\mathbf{X}_1'\mathbf{x}_2\hat{\beta}_2 = \mathbf{0}$，故删去正交项不会改变其余参数的最小二乘估计。这正是**正交多项式回归**的核心优势。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 2 题（教材第 155 页）
