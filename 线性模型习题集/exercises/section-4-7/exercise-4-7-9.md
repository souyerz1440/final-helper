---
title: 习题 4.7.5(9)　多响应回归中误差协方差阵估计 Σ̂_e 的无偏性
short_title: 4.7.5(9) 多响应回归 Σ̂_e 的无偏性证明
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

在多响应线性回归模型（正文 4.7.3 节）$\mathbb{Y} = \mathbf{X}\mathbf{B} + \mathbf{E}$ 中，$\mathbb{Y} \in \mathbb{R}^{n \times K}$，$\mathbf{X} \in \mathbb{R}^{n \times p}$，$\mathbf{B} \in \mathbb{R}^{p \times K}$，误差矩阵 $\mathbf{E}$ 的各行 $\mathbf{e}_1', \dots, \mathbf{e}_n'$ 均值为 $\mathbf{0}'$、两两不相关且具有共同协方差矩阵 $\boldsymbol{\Sigma}_e = (\sigma_{jk})_{K \times K}$。正文公式 (4.7.9) 定义了 $\boldsymbol{\Sigma}_e$ 的估计量：

$$
\hat{\boldsymbol{\Sigma}}_e = \frac{1}{n - r(\mathbf{X})}\mathbb{Y}'\mathbf{N}_{\mathbf{X}}\mathbb{Y},
$$

其中 $\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}'\mathbf{X})^-\mathbf{X}'$，$r(\mathbf{X}) = \operatorname{rank}(\mathbf{X})$。证明 $\hat{\boldsymbol{\Sigma}}_e$ 是 $\boldsymbol{\Sigma}_e$ 的无偏估计。

## 答案与解析

::::{dropdown} 查看参考答案与解析

由于 $\mathbf{N}_{\mathbf{X}}\mathbf{X} = \mathbf{0}$，有

$$
\mathbb{Y}'\mathbf{N}_{\mathbf{X}}\mathbb{Y} = (\mathbf{X}\mathbf{B} + \mathbf{E})'\mathbf{N}_{\mathbf{X}}(\mathbf{X}\mathbf{B} + \mathbf{E}) = \mathbf{E}'\mathbf{N}_{\mathbf{X}}\mathbf{E}.
$$

记 $\mathbf{E} = (\boldsymbol{\varepsilon}_1, \dots, \boldsymbol{\varepsilon}_K)$，其中第 $j$ 列 $\boldsymbol{\varepsilon}_j = (\varepsilon_{1j}, \dots, \varepsilon_{nj})'$ 为第 $j$ 个响应的误差向量。由模型假设：

$$
\mathbb{E}(\boldsymbol{\varepsilon}_j) = \mathbf{0}, \qquad \operatorname{Cov}(\boldsymbol{\varepsilon}_j, \boldsymbol{\varepsilon}_k) = \mathbb{E}(\boldsymbol{\varepsilon}_j\boldsymbol{\varepsilon}_k') = \sigma_{jk}\mathbf{I}_n, \qquad \forall\, j, k \in \{1, \dots, K\}.
$$

考察矩阵 $\mathbb{E}(\mathbf{E}'\mathbf{N}_{\mathbf{X}}\mathbf{E})$ 的第 $(j, k)$ 个元素：

$$
\begin{aligned}
\big[\mathbb{E}(\mathbf{E}'\mathbf{N}_{\mathbf{X}}\mathbf{E})\big]_{jk} &= \mathbb{E}(\boldsymbol{\varepsilon}_j'\mathbf{N}_{\mathbf{X}}\boldsymbol{\varepsilon}_k) \\
&= \mathbb{E}\big[\operatorname{tr}(\boldsymbol{\varepsilon}_j'\mathbf{N}_{\mathbf{X}}\boldsymbol{\varepsilon}_k)\big] \\
&= \mathbb{E}\big[\operatorname{tr}(\mathbf{N}_{\mathbf{X}}\boldsymbol{\varepsilon}_k\boldsymbol{\varepsilon}_j')\big] \\
&= \operatorname{tr}\big[\mathbf{N}_{\mathbf{X}}\mathbb{E}(\boldsymbol{\varepsilon}_k\boldsymbol{\varepsilon}_j')\big] \\
&= \operatorname{tr}(\mathbf{N}_{\mathbf{X}} \cdot \sigma_{kj}\mathbf{I}_n) \\
&= \sigma_{jk}\operatorname{tr}(\mathbf{N}_{\mathbf{X}}) \quad (\text{因 } \sigma_{kj} = \sigma_{jk}).
\end{aligned}
$$

因为 $\mathbf{N}_{\mathbf{X}}$ 为对称幂等矩阵，其迹等于其秩：

$$
\operatorname{tr}(\mathbf{N}_{\mathbf{X}}) = n - r(\mathbf{X}).
$$

故对一切 $j, k \in \{1, \dots, K\}$，均有 $\big[\mathbb{E}(\mathbf{E}'\mathbf{N}_{\mathbf{X}}\mathbf{E})\big]_{jk} = [n - r(\mathbf{X})]\sigma_{jk}$，即

$$
\mathbb{E}(\mathbb{Y}'\mathbf{N}_{\mathbf{X}}\mathbb{Y}) = [n - r(\mathbf{X})]\boldsymbol{\Sigma}_e.
$$

两边同除以 $n - r(\mathbf{X})$ 即得

$$
\mathbb{E}(\hat{\boldsymbol{\Sigma}}_e) = \boldsymbol{\Sigma}_e.
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 9 题（教材第 135 页，已补全正文公式 (4.7.9)）
