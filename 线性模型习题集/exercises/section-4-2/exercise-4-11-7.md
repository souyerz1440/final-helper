---
title: 习题 4.11(7)　拟合值方差之和 ∑ Var(Ŷ_i) = pσ²
short_title: 4.11(7) 拟合值方差之和等于 pσ²
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{I}_n)$ 中，设设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩，拟合值向量为 $\hat{\mathbf{Y}} = \mathbf{X}\hat{\boldsymbol{\beta}}$。证明：

$$
\sum_{i=1}^n \operatorname{Var}(\hat{Y}_i) = p\sigma^2.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

拟合值向量为 $\hat{\mathbf{Y}} = \mathbf{P}_{\mathbf{X}}\mathbf{Y}$，其中帽子矩阵 $\mathbf{P}_{\mathbf{X}} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 对称且幂等（$\mathbf{P}_{\mathbf{X}}' = \mathbf{P}_{\mathbf{X}},\ \mathbf{P}_{\mathbf{X}}^2 = \mathbf{P}_{\mathbf{X}}$）。

计算 $\hat{\mathbf{Y}}$ 的协方差矩阵：

$$
\operatorname{Var}(\hat{\mathbf{Y}}) = \mathbf{P}_{\mathbf{X}}\operatorname{Var}(\mathbf{Y})\mathbf{P}_{\mathbf{X}}' = \sigma^2 \mathbf{P}_{\mathbf{X}}^2 = \sigma^2 \mathbf{P}_{\mathbf{X}}.
$$

因为 $\operatorname{Var}(\hat{Y}_i)$ 正是协方差矩阵 $\operatorname{Var}(\hat{\mathbf{Y}})$ 的第 $i$ 个主对角元，故对所有 $i = 1, \dots, n$ 求和即等于该矩阵的迹：

$$
\sum_{i=1}^n \operatorname{Var}(\hat{Y}_i) = \operatorname{tr}\big(\operatorname{Var}(\hat{\mathbf{Y}})\big) = \sigma^2 \operatorname{tr}(\mathbf{P}_{\mathbf{X}}).
$$

利用迹的循环不变性 $\operatorname{tr}(\mathbf{A}\mathbf{B}) = \operatorname{tr}(\mathbf{B}\mathbf{A})$：

$$
\operatorname{tr}(\mathbf{P}_{\mathbf{X}}) = \operatorname{tr}\big(\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big) = \operatorname{tr}\big((\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{X}\big) = \operatorname{tr}(\mathbf{I}_p) = p.
$$

因此

$$
\sum_{i=1}^n \operatorname{Var}(\hat{Y}_i) = p\sigma^2.
$$

**统计意义**：单个拟合值的平均方差为 $\dfrac{1}{n}\sum_{i=1}^n \operatorname{Var}(\hat{Y}_i) = \dfrac{p}{n}\sigma^2$，它随着模型参数个数 $p$ 线性增长——这就是回归中引入过多冗余变量会放大预测方差的直观体现。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 7 题（教材第 155 页；亦对应 Montgomery 第 3.38 题）
