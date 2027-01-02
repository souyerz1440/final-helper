---
title: 习题 M3.33　证明 R² 等于观测值 y 与拟合值 ŷ 相关系数的平方
short_title: M3.33 证明 R² = [Corr(y, ŷ)]²
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在包含截距项的多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$ 中，证明复决定系数 $R^2 = \dfrac{\text{SS}_R}{\text{SS}_T}$ 等于观测值向量 $\mathbf{y}$ 与拟合值向量 $\hat{\mathbf{y}}$ 之间样本相关系数的平方，即

$$
R^2 = \big[\operatorname{Corr}(\mathbf{y}, \hat{\mathbf{y}})\big]^2 = \frac{\left[\sum_{i=1}^n (y_i - \bar{y})(\hat{y}_i - \bar{\hat{y}})\right]^2}{\left[\sum_{i=1}^n (y_i - \bar{y})^2\right]\left[\sum_{i=1}^n (\hat{y}_i - \bar{\hat{y}})^2\right]}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

因为模型包含截距项，故 $\mathbf{1}_n \in \mathcal{M}(\mathbf{X})$，由残差和为零知 $\bar{\hat{y}} = \bar{y}$。

记中心化矩阵 $\mathbf{N}_{\mathbf{1}_n} = \mathbf{I}_n - \frac{1}{n}\mathbf{1}_n\mathbf{1}_n'$，帽子矩阵 $\mathbf{H} = \mathbf{P}_{\mathbf{X}}$。由 $\mathbf{1}_n \in \mathcal{M}(\mathbf{X})$ 知 $\mathbf{H}\mathbf{P}_{\mathbf{1}_n} = \mathbf{P}_{\mathbf{1}_n}\mathbf{H} = \mathbf{P}_{\mathbf{1}_n}$，从而 $\mathbf{H}$ 与 $\mathbf{N}_{\mathbf{1}_n}$ 可交换：

$$
\mathbf{H}\mathbf{N}_{\mathbf{1}_n} = \mathbf{N}_{\mathbf{1}_n}\mathbf{H} = \mathbf{H} - \mathbf{P}_{\mathbf{1}_n}.
$$

计算样本相关系数分子中的内积 $\sum_{i=1}^n (y_i - \bar{y})(\hat{y}_i - \bar{y}) = \mathbf{y}'\mathbf{N}_{\mathbf{1}_n}\hat{\mathbf{y}}$：

$$
\mathbf{y}'\mathbf{N}_{\mathbf{1}_n}\hat{\mathbf{y}} = \mathbf{y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{H}\mathbf{y} = \mathbf{y}'(\mathbf{H} - \mathbf{P}_{\mathbf{1}_n})\mathbf{y}.
$$

再计算 $\hat{\mathbf{y}}$ 的离差平方和 $\sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \hat{\mathbf{y}}'\mathbf{N}_{\mathbf{1}_n}\hat{\mathbf{y}}$：

$$
\hat{\mathbf{y}}'\mathbf{N}_{\mathbf{1}_n}\hat{\mathbf{y}} = \mathbf{y}'\mathbf{H}\mathbf{N}_{\mathbf{1}_n}\mathbf{H}\mathbf{y} = \mathbf{y}'(\mathbf{H} - \mathbf{P}_{\mathbf{1}_n})\mathbf{H}\mathbf{y} = \mathbf{y}'(\mathbf{H} - \mathbf{P}_{\mathbf{1}_n})\mathbf{y} = \text{SS}_R.
$$

（也可用求和直接验证：$\sum (y_i - \bar{y})(\hat{y}_i - \bar{y}) = \sum [(\hat{y}_i - \bar{y}) + e_i](\hat{y}_i - \bar{y}) = \sum (\hat{y}_i - \bar{y})^2 + \sum e_i \hat{y}_i - \bar{y}\sum e_i = \text{SS}_R + 0 - 0 = \text{SS}_R$。）

而 $\sum_{i=1}^n (y_i - \bar{y})^2 = \mathbf{y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{y} = \text{SS}_T$。代入样本相关系数平方公式：

$$
\big[\operatorname{Corr}(\mathbf{y}, \hat{\mathbf{y}})\big]^2 = \frac{(\text{SS}_R)^2}{\text{SS}_T \cdot \text{SS}_R} = \frac{\text{SS}_R}{\text{SS}_T} = R^2.
$$

（并且因为分子 $\text{SS}_R \ge 0$，样本相关系数 $\operatorname{Corr}(\mathbf{y}, \hat{\mathbf{y}}) = +\sqrt{R^2} \ge 0$ 恒非负，亦见 2024 秋期末 A 卷第 2 题 (1)。）

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.33 题（教材第 131 页，解答手册第 24 页；亦对应 2024 秋期末 A 卷第 2 题 (1)）
