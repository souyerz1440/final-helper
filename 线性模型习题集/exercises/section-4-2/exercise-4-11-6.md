---
title: 习题 4.11(6)　残差方差估计 S² 的方差及最优均方误差缩放估计
short_title: 4.11(6) S² 的方差与最优 MSE 缩放估计
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设 $\mathbf{Y} \sim N_n(\mathbf{X}\boldsymbol{\beta}, \sigma^2 \mathbf{I}_n)$，其中 $\mathbf{X}$ 为 $n \times p$ 列满秩矩阵（$\operatorname{rank}(\mathbf{X}) = p$），记无偏方差估计 $S^2 = \dfrac{\mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}}{n - p}$（其中 $\mathbf{N}_{\mathbf{X}} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$）。

1. 求 $\operatorname{Var}(S^2)$；
2. 令 $\mathbf{A}_1 = \dfrac{1}{n - p + 2}\big[\mathbf{I}_n - \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big]$，计算均方误差 $\mathbb{E}(\mathbf{Y}'\mathbf{A}_1\mathbf{Y} - \sigma^2)^2$，并与 $\mathbb{E}(S^2 - \sigma^2)^2$ 比较。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 求 $\operatorname{Var}(S^2)$

由于 $\mathbf{N}_{\mathbf{X}}$ 是对称幂等矩阵且 $\operatorname{rank}(\mathbf{N}_{\mathbf{X}}) = n - p$，在 $\mathbf{Y} \sim N_n(\mathbf{X}\boldsymbol{\beta}, \sigma^2\mathbf{I}_n)$ 下，由正交分解定理有

$$
\frac{\text{RSS}}{\sigma^2} = \frac{\mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}}{\sigma^2} = \frac{\boldsymbol{\varepsilon}'\mathbf{N}_{\mathbf{X}}\boldsymbol{\varepsilon}}{\sigma^2} \sim \chi^2_{n-p}.
$$

利用卡方分布的方差 $\operatorname{Var}(\chi^2_\nu) = 2\nu$，得：

$$
\operatorname{Var}(S^2) = \operatorname{Var}\left(\frac{\sigma^2}{n - p}\cdot\frac{\text{RSS}}{\sigma^2}\right) = \frac{\sigma^4}{(n - p)^2} \cdot 2(n - p) = \frac{2\sigma^4}{n - p}.
$$

### (2) 计算 $\mathbb{E}(\mathbf{Y}'\mathbf{A}_1\mathbf{Y} - \sigma^2)^2$

注意到 $\mathbf{Y}'\mathbf{A}_1\mathbf{Y} = \dfrac{\text{RSS}}{n - p + 2} = \dfrac{n - p}{n - p + 2} S^2$。

记 $c = \dfrac{1}{n - p + 2}$，则 $\tilde{\sigma}^2 \triangleq \mathbf{Y}'\mathbf{A}_1\mathbf{Y} = c\cdot \text{RSS}$。分别计算其偏差与方差：

- **期望与偏差**：
  $$
  \mathbb{E}(\tilde{\sigma}^2) = \frac{n - p}{n - p + 2}\sigma^2 \implies \operatorname{Bias}(\tilde{\sigma}^2) = \mathbb{E}(\tilde{\sigma}^2) - \sigma^2 = -\frac{2}{n - p + 2}\sigma^2.
  $$
- **方差**：
  $$
  \operatorname{Var}(\tilde{\sigma}^2) = \left(\frac{n - p}{n - p + 2}\right)^2 \operatorname{Var}(S^2) = \frac{(n - p)^2}{(n - p + 2)^2}\cdot \frac{2\sigma^4}{n - p} = \frac{2(n - p)}{(n - p + 2)^2}\sigma^4.
  $$

利用 $\text{MSE} = \operatorname{Var} + \operatorname{Bias}^2$，得：

$$
\begin{aligned}
\mathbb{E}(\mathbf{Y}'\mathbf{A}_1\mathbf{Y} - \sigma^2)^2 &= \frac{2(n - p)}{(n - p + 2)^2}\sigma^4 + \frac{4}{(n - p + 2)^2}\sigma^4 \\
&= \frac{2(n - p + 2)}{(n - p + 2)^2}\sigma^4 = \frac{2\sigma^4}{n - p + 2}.
\end{aligned}
$$

**比较与评述**：
对任意形如 $c\cdot \text{RSS}$ 的估计量，其均方误差为 $\sigma^4\big[2(n-p)c^2 + ((n-p)c - 1)^2\big]$，关于 $c$ 求导可得唯一极小值点恰好为 $c^* = \dfrac{1}{n - p + 2}$！因此，尽管 $\mathbf{Y}'\mathbf{A}_1\mathbf{Y} = \dfrac{\text{RSS}}{n - p + 2}$ 是有偏估计，但它在所有 $c\cdot\text{RSS}$ 型估计中具有**最小的均方误差**，且严格小于无偏估计 $S^2$ 的均方误差 $\dfrac{2\sigma^4}{n - p}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 6 题（教材第 155 页）
