---
title: 习题 4.11(10)　线性约束 Aθ = 0 下的最小二乘投影公式
short_title: 4.11(10) 线性约束 Aθ = 0 下的最小二乘估计
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

设模型为 $\mathbf{Y} = \boldsymbol{\theta} + \boldsymbol{\varepsilon}$，其中 $\mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0}$。证明：在齐次线性约束 $\mathbf{A}\boldsymbol{\theta} = \mathbf{0}$（其中 $\mathbf{A}$ 为已知的 $q \times n$ 行满秩矩阵，$\operatorname{rank}(\mathbf{A}) = q$）下，极小化 $\|\mathbf{Y} - \boldsymbol{\theta}\|^2$ 的 $\boldsymbol{\theta}$ 为

$$
\hat{\boldsymbol{\theta}} = \big[\mathbf{I}_n - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\big]\mathbf{Y}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：直接套用约束最小二乘定理（Theorem 4.10）

将模型 $\mathbf{Y} = \boldsymbol{\theta} + \boldsymbol{\varepsilon}$ 视为设计矩阵 $\mathbf{X} = \mathbf{I}_n$ 的线性回归模型，此时无约束最小二乘估计为 $\hat{\boldsymbol{\theta}}_{\text{LS}} = (\mathbf{I}_n'\mathbf{I}_n)^{-1}\mathbf{I}_n'\mathbf{Y} = \mathbf{Y}$，且约束为 $\mathbf{A}\boldsymbol{\theta} = \mathbf{0}$（即 $\mathbf{c} = \mathbf{0}$）。

代入 Theorem 4.10 公式：

$$
\hat{\boldsymbol{\theta}} = \hat{\boldsymbol{\theta}}_{\text{LS}} - (\mathbf{I}_n'\mathbf{I}_n)^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{I}_n'\mathbf{I}_n)^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\theta}}_{\text{LS}} - \mathbf{0}) = \mathbf{Y} - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\mathbf{Y} = \big[\mathbf{I}_n - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\big]\mathbf{Y}.
$$

### 方法二：拉格朗日乘子法直接推导

构造拉格朗日函数：

$$
L(\boldsymbol{\theta}, \boldsymbol{\lambda}) = (\mathbf{Y} - \boldsymbol{\theta})'(\mathbf{Y} - \boldsymbol{\theta}) + 2\boldsymbol{\lambda}'\mathbf{A}\boldsymbol{\theta}.
$$

分别对 $\boldsymbol{\theta}$ 和 $\boldsymbol{\lambda}$ 求偏导并令其为零：

$$
\begin{cases}
\dfrac{\partial L}{\partial \boldsymbol{\theta}} = -2(\mathbf{Y} - \boldsymbol{\theta}) + 2\mathbf{A}'\boldsymbol{\lambda} = \mathbf{0} \implies \boldsymbol{\theta} = \mathbf{Y} - \mathbf{A}'\boldsymbol{\lambda}, \\[8pt]
\dfrac{\partial L}{\partial \boldsymbol{\lambda}} = 2\mathbf{A}\boldsymbol{\theta} = \mathbf{0} \implies \mathbf{A}\boldsymbol{\theta} = \mathbf{0}.
\end{cases}
$$

将第一式代入第二式得 $\mathbf{A}\mathbf{Y} - \mathbf{A}\mathbf{A}'\boldsymbol{\lambda} = \mathbf{0}$。因 $\mathbf{A}$ 行满秩，$\mathbf{A}\mathbf{A}'$ 正定可逆，故

$$
\hat{\boldsymbol{\lambda}} = (\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\mathbf{Y}.
$$

回代第一式即得唯一极小值点：

$$
\hat{\boldsymbol{\theta}} = \mathbf{Y} - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\mathbf{Y} = \big[\mathbf{I}_n - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A}\big]\mathbf{Y}.
$$

**几何解释**：集合 $\{\boldsymbol{\theta} : \mathbf{A}\boldsymbol{\theta} = \mathbf{0}\} = \mathcal{M}^{\perp}(\mathbf{A}')$，而 $\mathbf{I}_n - \mathbf{A}'(\mathbf{A}\mathbf{A}')^{-1}\mathbf{A} = \mathbf{N}_{\mathbf{A}'}$ 正是向该子空间的正交投影矩阵，故 $\hat{\boldsymbol{\theta}}$ 即为 $\mathbf{Y}$ 在可行子空间上的正交投影。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 10 题（教材第 155 页）
