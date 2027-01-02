---
title: 习题 M3.29　一元回归帽子矩阵元素 h_ii, h_ij 的显式表达式与杠杆率性质
short_title: M3.29 一元回归帽子矩阵元素的显式推导
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$ 中，证明帽子矩阵 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 的元素为

$$
h_{ij} = \frac{1}{n} + \frac{(x_i - \bar{x})(x_j - \bar{x})}{S_{xx}}, \qquad h_{ii} = \frac{1}{n} + \frac{(x_i - \bar{x})^2}{S_{xx}},
$$

并讨论当 $x_i$ 越来越远离样本均值 $\bar{x}$ 时，这些元素的变化规律。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 推导 $h_{ij}$ 与 $h_{ii}$

设计矩阵 $\mathbf{X}$ 的第 $i$ 行为 $\mathbf{x}_i' = (1, x_i)$。由二阶矩阵求逆公式：

$$
(\mathbf{X}'\mathbf{X})^{-1} = \begin{pmatrix} n & n\bar{x} \\ n\bar{x} & \sum_{k=1}^n x_k^2 \end{pmatrix}^{-1} = \frac{1}{S_{xx}}\begin{pmatrix} \dfrac{1}{n}\sum_{k=1}^n x_k^2 & -\bar{x} \\[6pt] -\bar{x} & 1 \end{pmatrix}.
$$

计算第 $(i, j)$ 个元素 $h_{ij} = \mathbf{x}_i'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x}_j$：

$$
\begin{aligned}
h_{ij} &= (1,\ x_i)\cdot \frac{1}{S_{xx}}\begin{pmatrix} \dfrac{1}{n}\sum x_k^2 & -\bar{x} \\[6pt] -\bar{x} & 1 \end{pmatrix}\begin{pmatrix} 1 \\ x_j \end{pmatrix} \\
&= \frac{1}{S_{xx}}\left(\frac{1}{n}\sum_{k=1}^n x_k^2 - x_i\bar{x} - x_j\bar{x} + x_i x_j\right).
\end{aligned}
$$

在括号内同时减去并加上 $\bar{x}^2$：

$$
\begin{aligned}
h_{ij} &= \frac{1}{S_{xx}}\left[\left(\frac{1}{n}\sum_{k=1}^n x_k^2 - \bar{x}^2\right) + \left(x_i x_j - x_i\bar{x} - x_j\bar{x} + \bar{x}^2\right)\right] \\
&= \frac{1}{S_{xx}}\left[\frac{S_{xx}}{n} + (x_i - \bar{x})(x_j - \bar{x})\right] \\
&= \frac{1}{n} + \frac{(x_i - \bar{x})(x_j - \bar{x})}{S_{xx}}.
\end{aligned}
$$

令 $j = i$，立即得到主对角元（第 $i$ 个观测的杠杆率）：

$$
h_{ii} = \frac{1}{n} + \frac{(x_i - \bar{x})^2}{S_{xx}}.
$$

### 2. 当 $x_i$ 远离 $\bar{x}$ 时的变化规律

- **杠杆率 $h_{ii}$**：随 $|x_i - \bar{x}|$ 增大而**二次单调递增**（始终满足 $\frac{1}{n} \le h_{ii} \le 1$）。当 $x_i$ 远离数据中心 $\bar{x}$ 时，$h_{ii}$ 变大，说明该观测点在拟合值 $\hat{y}_i = \sum_j h_{ij} y_j$ 中对自身所占权重更大，即对回归直线斜率的“撬动（杠杆）作用”更强；
- **非对角元 $h_{ij}$**：当 $x_i$ 与 $x_j$ 位于 $\bar{x}$ 同侧时，$h_{ij}$ 随 $|x_i - \bar{x}|$ 增大而增大；位于异侧时，$h_{ij}$ 减小（甚至变为负值），但绝对值 $|h_{ij}|$ 的变化幅度增大。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.29 题（教材第 131 页，解答手册第 23 页）
