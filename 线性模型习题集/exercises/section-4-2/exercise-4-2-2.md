---
title: 习题 4.2.4(2)　证明 β̂_LS 与残差平方和 RSS 相互独立
short_title: 4.2.4(2) 证明 β̂_LS 与 RSS 相互独立
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$ 中，设设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩。证明最小二乘估计 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 与残差平方和 $\text{RSS}$ 相互独立。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记投影矩阵 $\mathbf{P}_{\mathbf{X}} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 与残差生成矩阵 $\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}}$。

最小二乘估计与残差向量分别为 $\mathbf{Y}$ 的线性变换：

$$
\hat{\boldsymbol{\beta}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}, \qquad \mathbf{e} = \mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}.
$$

将两者拼成联合随机向量：

$$
\begin{pmatrix} \hat{\boldsymbol{\beta}}_{\text{LS}} \\ \mathbf{e} \end{pmatrix} = \begin{pmatrix} (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' \\ \mathbf{N}_{\mathbf{X}} \end{pmatrix}\mathbf{Y}.
$$

由于 $\mathbf{Y} \sim N(\mathbf{X}\boldsymbol{\beta}, \sigma^2\mathbf{I}_n)$，其线性变换 $\begin{pmatrix} \hat{\boldsymbol{\beta}}_{\text{LS}} \\ \mathbf{e} \end{pmatrix}$ 服从联合多元正态分布。

计算 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 与 $\mathbf{e}$ 的协方差矩阵：

$$
\operatorname{Cov}(\hat{\boldsymbol{\beta}}_{\text{LS}}, \mathbf{e}) = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' \operatorname{Var}(\mathbf{Y}) \mathbf{N}_{\mathbf{X}}' = \sigma^2 (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{N}_{\mathbf{X}}.
$$

因为 $\mathbf{X}'\mathbf{N}_{\mathbf{X}} = \mathbf{X}'\big(\mathbf{I}_n - \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big) = \mathbf{X}' - \mathbf{X}' = \mathbf{0}$，故

$$
\operatorname{Cov}(\hat{\boldsymbol{\beta}}_{\text{LS}}, \mathbf{e}) = \mathbf{0}.
$$

对于联合正态随机向量，不相关等价于相互独立，因此 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 与 $\mathbf{e}$ 相互独立。

又因为 $\text{RSS} = \mathbf{e}'\mathbf{e}$ 是 $\mathbf{e}$ 的可测函数，从而 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 与 $\text{RSS}$ 相互独立。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 2 题（教材第 96 页）
