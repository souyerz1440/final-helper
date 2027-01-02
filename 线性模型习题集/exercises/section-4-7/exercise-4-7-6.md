---
title: 习题 4.7.5(6)　线性约束回归模型转化为广义线性回归模型
short_title: 4.7.5(6) 线性约束模型转化为广义线性模型
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

证明：带有线性约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 的线性回归模型可以改写为一个（误差协方差阵为半正定的）广义线性回归模型（Aitken 模型），并给出对应的增广设计矩阵与误差协方差矩阵。

## 答案与解析

::::{dropdown} 查看参考答案与解析

考虑线性约束回归模型：

$$
\begin{cases}
\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, & \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2 \mathbf{I}_n), \\
\mathbf{A}\boldsymbol{\beta} = \mathbf{c}, & \mathbf{A} \in \mathbb{R}^{q \times p}.
\end{cases}
$$

将确定性线性约束 $\mathbf{c} = \mathbf{A}\boldsymbol{\beta}$ 视为一组**无误差（方差为零）的“精确观测”**，即写为

$$
\mathbf{c} = \mathbf{A}\boldsymbol{\beta} + \boldsymbol{\varepsilon}_0, \qquad \text{其中 } \boldsymbol{\varepsilon}_0 \equiv \mathbf{0} \sim (\mathbf{0}, \mathbf{0}_{q \times q}).
$$

将原观测方程与约束方程垂直堆叠，构造增广模型：

$$
\underbrace{\begin{pmatrix} \mathbf{Y} \\ \mathbf{c} \end{pmatrix}}_{\tilde{\mathbf{Y}}}
=
\underbrace{\begin{pmatrix} \mathbf{X} \\ \mathbf{A} \end{pmatrix}}_{\tilde{\mathbf{X}}}
\boldsymbol{\beta}
+
\underbrace{\begin{pmatrix} \boldsymbol{\varepsilon} \\ \mathbf{0}_q \end{pmatrix}}_{\tilde{\boldsymbol{\varepsilon}}}.
$$

显然，增广误差向量 $\tilde{\boldsymbol{\varepsilon}}$ 的均值和协方差矩阵为：

$$
\mathbb{E}(\tilde{\boldsymbol{\varepsilon}}) = \mathbf{0}_{n+q}, \qquad \operatorname{Var}(\tilde{\boldsymbol{\varepsilon}}) = \sigma^2 \mathbf{V},
$$

其中对应的半正定（奇异）协方差矩阵为

$$
\mathbf{V} = \begin{pmatrix} \mathbf{I}_n & \mathbf{0}_{n \times q} \\ \mathbf{0}_{q \times n} & \mathbf{0}_{q \times q} \end{pmatrix}.
$$

**等价性验证**（与正文 4.7.1 节奇异 $\mathbf{V}$ 的处理方式 (4.7.4)–(4.7.5) 完全互逆）：
对 $\mathbf{V}$ 做谱分解，$\mathbf{V}$ 对应特征值 $1$ 的子空间是前 $n$ 个坐标（对应 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$），对应特征值 $0$ 的子空间是后 $q$ 个坐标（对应方差为零的随机误差 $\mathbf{0}_q$，从而几乎必然成立约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$）。因此，按正文 4.7.1 节奇异协方差阵的广义最小二乘定义，该增广 Aitken 模型的 Gauss-Markov 估计恰好就是原模型的线性约束最小二乘估计 $\hat{\boldsymbol{\beta}}_R$。

**理论意义**：这与正文 (4.7.4)–(4.7.5) 共同说明，“带线性约束的普通线性模型”与“误差协方差阵奇异（半正定）的广义线性模型”在数学上是**完全等价**的。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 6 题（教材第 134 页）
