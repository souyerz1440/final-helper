---
title: 习题 4.3.4(7)　含截距设计矩阵投影阵的中心化分解
short_title: 4.3.4(7) 投影阵的中心化分解
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

设含截距项的列满秩设计矩阵为 $\mathbf{X} = (\mathbf{1}_n,\ \tilde{\mathbf{X}}_{n \times (p-1)})$，其中 $\mathbf{P}_{\mathbf{1}_n} = \frac{1}{n}\mathbf{1}_n\mathbf{1}_n'$，$\mathbf{N}_{\mathbf{1}_n} = \mathbf{I}_n - \mathbf{P}_{\mathbf{1}_n}$。证明：

$$
\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{1}_n} + \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}} \qquad \text{且} \qquad \mathbf{N}_{\mathbf{X}} = \mathbf{N}_{\mathbf{1}_n} - \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：子空间正交直和法（最简洁）

首先证明 $\mathbf{X} = (\mathbf{1}_n, \tilde{\mathbf{X}})$ 与 $\mathbf{W} \triangleq (\mathbf{1}_n, \mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})$ 具有相同的列空间。

由于 $\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} = \tilde{\mathbf{X}} - \mathbf{P}_{\mathbf{1}_n}\tilde{\mathbf{X}} = \tilde{\mathbf{X}} - \mathbf{1}_n\left(\frac{1}{n}\mathbf{1}_n'\tilde{\mathbf{X}}\right)$，故存在可逆初等列变换矩阵

$$
\mathbf{W} = (\mathbf{1}_n,\ \mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}) = (\mathbf{1}_n,\ \tilde{\mathbf{X}}) \begin{pmatrix} 1 & -\frac{1}{n}\mathbf{1}_n'\tilde{\mathbf{X}} \\ \mathbf{0} & \mathbf{I}_{p-1} \end{pmatrix} = \mathbf{X}\mathbf{T},
$$

其中 $\mathbf{T}$ 非奇异。因此 $\mathcal{M}(\mathbf{X}) = \mathcal{M}(\mathbf{W})$，且 $\mathbf{W}$ 列满秩，从而 $\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{W}}$。

注意到 $\mathbf{W}$ 的两部分列彼此正交：

$$
\mathbf{1}_n'(\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}) = \mathbf{0}' \quad (\text{因 } \mathbf{1}_n'\mathbf{N}_{\mathbf{1}_n} = \mathbf{0}').
$$

因此 $\mathbf{W}'\mathbf{W}$ 为分块对角矩阵：

$$
\mathbf{W}'\mathbf{W} = \begin{pmatrix} \mathbf{1}_n'\mathbf{1}_n & \mathbf{0}' \\ \mathbf{0} & \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} \end{pmatrix}.
$$

直接计算 $\mathbf{P}_{\mathbf{W}}$：

$$
\begin{aligned}
\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{W}} &= \mathbf{W}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{W}' \\
&= (\mathbf{1}_n,\ \mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}) \begin{pmatrix} (\mathbf{1}_n'\mathbf{1}_n)^{-1} & \mathbf{0}' \\ \mathbf{0} & (\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1} \end{pmatrix} \begin{pmatrix} \mathbf{1}_n' \\ \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n} \end{pmatrix} \\
&= \mathbf{1}_n(\mathbf{1}_n'\mathbf{1}_n)^{-1}\mathbf{1}_n' + \mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n} \\
&= \mathbf{P}_{\mathbf{1}_n} + \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}.
\end{aligned}
$$

对于第二式，用 $\mathbf{I}_n$ 减去上式两边即得：

$$
\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}} = (\mathbf{I}_n - \mathbf{P}_{\mathbf{1}_n}) - \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}} = \mathbf{N}_{\mathbf{1}_n} - \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}.
$$

### 重要应用

该恒等式在回归分析中极为常用：将 $\mathbf{Y}'(\cdot)\mathbf{Y}$ 作用到 $\mathbf{N}_{\mathbf{1}_n} = \mathbf{N}_{\mathbf{X}} + \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}$ 上，立即得到含截距模型的**平方和基本分解**：

$$
\underbrace{\mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}}_{\text{SST}} = \underbrace{\mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}}_{\text{RSS}} + \underbrace{\mathbf{Y}'\mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}\mathbf{Y}}_{\text{SSR}}.
$$

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 7 题（教材第 105 页）
