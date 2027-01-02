---
title: 习题 M3.39　证明方差膨胀因子 VIF_j = 1 / (1 - R_j²)
short_title: M3.39 证明方差膨胀因子公式
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

在含截距项的多元线性回归模型（共 $k$ 个自变量）中，将自变量做单位长度标准化（unit length scaling）：

$$
w_{ij} = \frac{x_{ij} - \bar{x}_j}{\sqrt{S_{jj}}}, \qquad S_{jj} = \sum_{i=1}^n (x_{ij} - \bar{x}_j)^2, \qquad j = 1, \dots, k,
$$

使得 $\mathbf{W}'\mathbf{W}$ 恰好是 $k$ 个自变量的样本相关系数矩阵。第 $j$ 个自变量的方差膨胀因子（Variance Inflation Factor, $\text{VIF}_j$）定义为 $(\mathbf{W}'\mathbf{W})^{-1}$ 的第 $j$ 个主对角元。

设 $R_j^2$ 是将第 $j$ 个自变量 $x_j$ 对其余 $k - 1$ 个自变量做含截距线性回归所得的复决定系数。证明：

$$
\text{VIF}_j = \frac{1}{1 - R_j^2}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

由单位长度标准化定义，矩阵 $\mathbf{W}$ 的每一列 $\mathbf{w}_j$ 均满足：

$$
\mathbf{1}_n'\mathbf{w}_j = 0 \quad (\text{中心化}), \qquad \mathbf{w}_j'\mathbf{w}_j = 1 \quad (\text{单位长度}).
$$

不失一般性，将 $\mathbf{W}$ 分块写为 $\mathbf{W} = (\mathbf{W}_{-j},\ \mathbf{w}_j)$，其中 $\mathbf{W}_{-j}$ 由其余 $k - 1$ 个标准化自变量列构成。于是相关系数矩阵分块为：

$$
\mathbf{W}'\mathbf{W} = \begin{pmatrix} \mathbf{W}_{-j}'\mathbf{W}_{-j} & \mathbf{W}_{-j}'\mathbf{w}_j \\ \mathbf{w}_j'\mathbf{W}_{-j} & \mathbf{w}_j'\mathbf{w}_j \end{pmatrix}.
$$

利用分块矩阵求逆公式（同 M3.35），读取 $(\mathbf{W}'\mathbf{W})^{-1}$ 的第 $j$ 个主对角元，即 $\text{VIF}_j$：

$$
\text{VIF}_j = \Big[\mathbf{w}_j'\mathbf{w}_j - \mathbf{w}_j'\mathbf{W}_{-j}(\mathbf{W}_{-j}'\mathbf{W}_{-j})^{-1}\mathbf{W}_{-j}'\mathbf{w}_j\Big]^{-1} = \Big[1 - \mathbf{w}_j'\mathbf{W}_{-j}(\mathbf{W}_{-j}'\mathbf{W}_{-j})^{-1}\mathbf{W}_{-j}'\mathbf{w}_j\Big]^{-1}.
$$

另一方面，考虑将 $\mathbf{w}_j$ 对其余变量 $\mathbf{W}_{-j}$ 做含截距线性回归（由于线性变换与平移不改变 $R^2$，该回归的复决定系数恰好等于将 $x_j$ 对其余 $k-1$ 个 $x$ 回归的 $R_j^2$）：

- 因为 $\mathbf{1}_n'\mathbf{w}_j = 0$ 且 $\mathbf{1}_n'\mathbf{W}_{-j} = \mathbf{0}'$，截距项的最小二乘估计恒为 $0$，且总平方和为
  $$
  \text{SS}_{T,j} = \mathbf{w}_j'\mathbf{N}_{\mathbf{1}_n}\mathbf{w}_j = \mathbf{w}_j'\mathbf{w}_j = 1;
  $$
- 回归平方和为
  $$
  \text{SS}_{R,j} = \mathbf{w}_j'\mathbf{P}_{\mathbf{W}_{-j}}\mathbf{w}_j = \mathbf{w}_j'\mathbf{W}_{-j}(\mathbf{W}_{-j}'\mathbf{W}_{-j})^{-1}\mathbf{W}_{-j}'\mathbf{w}_j.
  $$

因此，

$$
R_j^2 = \frac{\text{SS}_{R,j}}{\text{SS}_{T,j}} = \mathbf{w}_j'\mathbf{W}_{-j}(\mathbf{W}_{-j}'\mathbf{W}_{-j})^{-1}\mathbf{W}_{-j}'\mathbf{w}_j.
$$

将其代入 $\text{VIF}_j$ 的表达式，立得：

$$
\text{VIF}_j = \frac{1}{1 - R_j^2}.
$$

证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.39 题（教材第 132 页，解答手册第 26 页）
