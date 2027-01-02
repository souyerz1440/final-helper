---
title: 习题 4.2.4(9)　BLUE 属于拟合值线性空间与 LZF 属于残差线性空间
short_title: 4.2.4(9) BLUE 与拟合值、LZF 与残差的等价刻画
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在线性回归模型 $(\mathbf{Y}, \mathbf{X}\boldsymbol{\beta}, \sigma^2\mathbf{I}_n)$ 中，记拟合值向量为 $\hat{\mathbf{Y}} = \mathbf{P}_{\mathbf{X}}\mathbf{Y}$，残差向量为 $\mathbf{e} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}$（其中 $\mathbf{P}_{\mathbf{X}} = \mathbf{X}(\mathbf{X}'\mathbf{X})^-\mathbf{X}'$，$\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}}$）。证明：

1. 每一个 BLUE（最佳线性无偏估计）都是拟合值向量 $\hat{\mathbf{Y}}$ 的线性函数；
2. 每一个线性零函数（LZF）都是残差向量 $\mathbf{e}$ 的线性函数。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (2) 证明每个 LZF 都是残差向量 $\mathbf{e}$ 的线性函数

设 $\mathbf{l}'\mathbf{Y}$ 是一个线性零函数（LZF），则对一切 $\boldsymbol{\beta} \in \mathbb{R}^p$ 均有 $\mathbb{E}(\mathbf{l}'\mathbf{Y}) = \mathbf{l}'\mathbf{X}\boldsymbol{\beta} = 0$，这等价于

$$
\mathbf{l}'\mathbf{X} = \mathbf{0}' \iff \mathbf{l} \in \mathcal{M}^{\perp}(\mathbf{X}).
$$

因为 $\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}}$ 是向正交补空间 $\mathcal{M}^{\perp}(\mathbf{X})$ 的正交投影矩阵，所以 $\mathbf{l} \in \mathcal{M}^{\perp}(\mathbf{X})$ 当且仅当 $\mathbf{N}_{\mathbf{X}}\mathbf{l} = \mathbf{l}$。

于是

$$
\mathbf{l}'\mathbf{Y} = (\mathbf{N}_{\mathbf{X}}\mathbf{l})'\mathbf{Y} = \mathbf{l}'\mathbf{N}_{\mathbf{X}}\mathbf{Y} = \mathbf{l}'\mathbf{e},
$$

即每个 LZF 都是残差向量 $\mathbf{e}$ 的线性函数。（反之，任意 $\mathbf{c}'\mathbf{e} = (\mathbf{N}_{\mathbf{X}}\mathbf{c})'\mathbf{Y}$ 满足 $\mathbf{c}'\mathbf{N}_{\mathbf{X}}\mathbf{X} = \mathbf{0}'$，也是 LZF。）

### (1) 证明每个 BLUE 都是拟合值向量 $\hat{\mathbf{Y}}$ 的线性函数

设 $\mathbf{a}'\mathbf{Y}$ 是其期望 $\mathbb{E}(\mathbf{a}'\mathbf{Y})$ 的 BLUE。由上一题（习题 4.2.4(8)）的充要条件，$\mathbf{a}'\mathbf{Y}$ 与所有 LZF 不相关，即对一切满足 $\mathbf{l} \in \mathcal{M}^{\perp}(\mathbf{X})$ 的向量 $\mathbf{l}$，均有

$$
0 = \operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = \sigma^2 \mathbf{a}'\mathbf{l}.
$$

这说明 $\mathbf{a}$ 与 $\mathcal{M}^{\perp}(\mathbf{X})$ 中的一切向量正交，从而

$$
\mathbf{a} \in \big(\mathcal{M}^{\perp}(\mathbf{X})\big)^{\perp} = \mathcal{M}(\mathbf{X}).
$$

因为 $\mathbf{P}_{\mathbf{X}}$ 是向列空间 $\mathcal{M}(\mathbf{X})$ 的正交投影矩阵，所以 $\mathbf{a} \in \mathcal{M}(\mathbf{X}) \iff \mathbf{P}_{\mathbf{X}}\mathbf{a} = \mathbf{a}$。

于是

$$
\mathbf{a}'\mathbf{Y} = (\mathbf{P}_{\mathbf{X}}\mathbf{a})'\mathbf{Y} = \mathbf{a}'\mathbf{P}_{\mathbf{X}}\mathbf{Y} = \mathbf{a}'\hat{\mathbf{Y}},
$$

即每一个 BLUE 都是拟合值向量 $\hat{\mathbf{Y}}$ 的线性函数。

**几何直观**：$\mathbb{R}^n = \mathcal{M}(\mathbf{X}) \oplus \mathcal{M}^{\perp}(\mathbf{X})$ 的正交分解，正好对应观测向量 $\mathbf{Y} = \hat{\mathbf{Y}} + \mathbf{e}$ 的分解——所有 BLUE 落在由 $\hat{\mathbf{Y}}$ 张成的空间中，而所有 LZF（仅含噪声信息、用于估计 $\sigma^2$）落在与之正交的残差空间中。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 9 题（教材第 97 页）
