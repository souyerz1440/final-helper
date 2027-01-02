---
title: 习题 4.7.5(5)　利用不变子空间定理证明多响应回归中 GLS = OLS
short_title: 4.7.5(5) 用定理 4.17 证明多响应回归 GLS = OLS
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

在正文 4.7.3 节（多响应线性回归模型）中，每个个体有 $K$ 个响应变量与相同的设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$（列满秩）：

$$
\mathbf{Y}_k = \mathbf{X}\boldsymbol{\beta}_k + \boldsymbol{\varepsilon}_k, \qquad k = 1, 2, \dots, K,
$$

其中同一观测个体的 $K$ 个误差向量 $\mathbf{e}_i = (\varepsilon_{i1}, \dots, \varepsilon_{iK})'$ 具有共同的正定协方差矩阵 $\boldsymbol{\Sigma}_e = (\sigma_{jk})_{K \times K}$，不同个体间误差不相关。将 $K$ 个方程按列拉直堆叠为一个大线性模型：

$$
\operatorname{vec}(\mathbb{Y}) = (\mathbf{I}_K \otimes \mathbf{X})\operatorname{vec}(\mathbf{B}) + \operatorname{vec}(\mathbf{E}), \qquad \operatorname{Var}\big(\operatorname{vec}(\mathbf{E})\big) = \boldsymbol{\Sigma}_e \otimes \mathbf{I}_n,
$$

其中 $\mathbb{Y} = (\mathbf{Y}_1, \dots, \mathbf{Y}_K)$，$\mathbf{B} = (\boldsymbol{\beta}_1, \dots, \boldsymbol{\beta}_K)$。

正文 **Theorem 4.17** 指出：在模型 $\mathbf{Y} = \tilde{\mathbf{X}}\boldsymbol{\theta} + \boldsymbol{\varepsilon},\ \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{V}\ (\mathbf{V} > \mathbf{0})$ 中，$\hat{\boldsymbol{\theta}}_{\text{GM}} = \hat{\boldsymbol{\theta}}_{\text{LS}}$ a.s. 当且仅当 $\mathcal{M}(\tilde{\mathbf{X}})$ 是 $\mathbf{V}$ 的不变子空间（等价于 $\mathbf{V}\mathbf{P}_{\tilde{\mathbf{X}}} = \mathbf{P}_{\tilde{\mathbf{X}}}\mathbf{V}$ 或 $\tilde{\mathbf{X}}'\mathbf{V}\mathbf{N}_{\tilde{\mathbf{X}}} = \mathbf{0}$）。

请利用 Theorem 4.17 证明正文 4.7.3 节的结论：多响应线性回归模型中参数矩阵 $\mathbf{B}$ 的广义最小二乘（GLS）估计与误差协方差阵 $\boldsymbol{\Sigma}_e$ 无关，且恰好等于逐个响应做普通最小二乘（OLS）的估计 $\hat{\mathbf{B}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbb{Y}$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

在拉直后的模型中：
- 合并设计矩阵为 $\tilde{\mathbf{X}} = \mathbf{I}_K \otimes \mathbf{X} \in \mathbb{R}^{(nK) \times (pK)}$（列满秩）；
- 误差协方差矩阵为 $\mathbf{V} = \boldsymbol{\Sigma}_e \otimes \mathbf{I}_n \in \mathbb{R}^{(nK) \times (nK)}$（正定）。

利用 Kronecker 积的混合乘积性质 $(\mathbf{A} \otimes \mathbf{B})(\mathbf{C} \otimes \mathbf{D}) = (\mathbf{A}\mathbf{C}) \otimes (\mathbf{B}\mathbf{D})$，我们验证 $\mathcal{M}(\tilde{\mathbf{X}})$ 是 $\mathbf{V}$ 的不变子空间：

$$
\begin{aligned}
\mathbf{V}\tilde{\mathbf{X}} &= (\boldsymbol{\Sigma}_e \otimes \mathbf{I}_n)(\mathbf{I}_K \otimes \mathbf{X}) \\
&= (\boldsymbol{\Sigma}_e \mathbf{I}_K) \otimes (\mathbf{I}_n \mathbf{X}) \\
&= \boldsymbol{\Sigma}_e \otimes \mathbf{X} \\
&= (\mathbf{I}_K \boldsymbol{\Sigma}_e) \otimes (\mathbf{X}\mathbf{I}_p) \\
&= (\mathbf{I}_K \otimes \mathbf{X})(\boldsymbol{\Sigma}_e \otimes \mathbf{I}_p) \\
&= \tilde{\mathbf{X}}(\boldsymbol{\Sigma}_e \otimes \mathbf{I}_p).
\end{aligned}
$$

这表明 $\mathbf{V}\tilde{\mathbf{X}}$ 的每一列都是 $\tilde{\mathbf{X}}$ 的列的线性组合，即 $\mathcal{M}(\mathbf{V}\tilde{\mathbf{X}}) \subseteq \mathcal{M}(\tilde{\mathbf{X}})$，因此 $\mathcal{M}(\tilde{\mathbf{X}})$ 是 $\mathbf{V}$ 的不变子空间！

（亦可直接验证 $\mathbf{P}_{\tilde{\mathbf{X}}}\mathbf{V} = \mathbf{V}\mathbf{P}_{\tilde{\mathbf{X}}}$：由于 $\mathbf{P}_{\tilde{\mathbf{X}}} = \mathbf{I}_K \otimes \mathbf{P}_{\mathbf{X}}$，故
$$
\mathbf{P}_{\tilde{\mathbf{X}}}\mathbf{V} = (\mathbf{I}_K \otimes \mathbf{P}_{\mathbf{X}})(\boldsymbol{\Sigma}_e \otimes \mathbf{I}_n) = \boldsymbol{\Sigma}_e \otimes \mathbf{P}_{\mathbf{X}} = (\boldsymbol{\Sigma}_e \otimes \mathbf{I}_n)(\mathbf{I}_K \otimes \mathbf{P}_{\mathbf{X}}) = \mathbf{V}\mathbf{P}_{\tilde{\mathbf{X}}}.
$$
）

由 **Theorem 4.17**，立即得出 $\operatorname{vec}(\mathbf{B})$ 的 GLS 估计与 OLS 估计完全一致：

$$
\operatorname{vec}(\hat{\mathbf{B}}_{\text{GLS}}) = \operatorname{vec}(\hat{\mathbf{B}}_{\text{LS}}) = (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\operatorname{vec}(\mathbb{Y}) = \big(\mathbf{I}_K \otimes (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big)\operatorname{vec}(\mathbb{Y}) = \operatorname{vec}\big((\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbb{Y}\big).
$$

从而 $\hat{\mathbf{B}}_{\text{GLS}} = \hat{\mathbf{B}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbb{Y}$，与未知的响应间协方差矩阵 $\boldsymbol{\Sigma}_e$ 完全无关，只需对每个响应变量 $Y_k$ 分别做普通最小二乘回归即可。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 5 题（教材第 134 页，已补全正文 Theorem 4.17 与 4.7.3 节模型）
