---
title: 习题 4.11(8)　样本均值 Ȳ 与残差平方和的统计独立性
short_title: 4.11(8) 样本均值与残差平方和的独立性
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在通常的列满秩正态线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$ 中（假定模型包含截距项，即 $\mathbf{1}_n \in \mathcal{M}(\mathbf{X})$），证明样本均值 $\bar{Y} = \dfrac{1}{n}\sum_{i=1}^n Y_i$ 与残差平方和 $\sum_{i=1}^n (Y_i - \hat{Y}_i)^2$ 相互统计独立。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记残差向量 $\mathbf{e} = \mathbf{Y} - \hat{\mathbf{Y}} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}$，其中 $\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$。

将 $\bar{Y}$ 与 $\mathbf{e}$ 均表示为正态随机向量 $\mathbf{Y} \sim N(\mathbf{X}\boldsymbol{\beta}, \sigma^2\mathbf{I}_n)$ 的线性变换：

$$
\bar{Y} = \frac{1}{n}\mathbf{1}_n'\mathbf{Y}, \qquad \mathbf{e} = \mathbf{N}_{\mathbf{X}}\mathbf{Y}.
$$

因此 $(\bar{Y}, \mathbf{e}')'$ 服从联合多元正态分布。

计算两者的协方差：

$$
\operatorname{Cov}(\bar{Y}, \mathbf{e}) = \frac{1}{n}\mathbf{1}_n'\operatorname{Var}(\mathbf{Y})\mathbf{N}_{\mathbf{X}}' = \frac{\sigma^2}{n}\mathbf{1}_n'\mathbf{N}_{\mathbf{X}}.
$$

因为模型包含截距项，即 $\mathbf{1}_n \in \mathcal{M}(\mathbf{X})$，而 $\mathbf{N}_{\mathbf{X}}$ 是向 $\mathcal{M}^{\perp}(\mathbf{X})$ 的正交投影矩阵，故 $\mathbf{N}_{\mathbf{X}}\mathbf{1}_n = \mathbf{0}$，从而 $\mathbf{1}_n'\mathbf{N}_{\mathbf{X}} = \mathbf{0}'$。

由此得

$$
\operatorname{Cov}(\bar{Y}, \mathbf{e}) = \mathbf{0}'.
$$

由多元正态分布的性质，$\bar{Y}$ 与 $\mathbf{e}$ 相互独立。由于残差平方和 $\sum_{i=1}^n (Y_i - \hat{Y}_i)^2 = \mathbf{e}'\mathbf{e}$ 是 $\mathbf{e}$ 的可测函数，故 $\bar{Y}$ 与 $\sum_{i=1}^n (Y_i - \hat{Y}_i)^2$ 相互独立。

**注**：若模型不含截距项且 $\mathbf{1}_n \notin \mathcal{M}(\mathbf{X})$，则 $\mathbf{N}_{\mathbf{X}}\mathbf{1}_n \neq \mathbf{0}$，此时 $\bar{Y}$ 与 $\mathbf{e}$ 不一定独立，可见“包含截距项（或 $\mathbf{1}_n \in \mathcal{M}(\mathbf{X})$）”是本题成立的关键隐含条件。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 8 题（教材第 155 页）
