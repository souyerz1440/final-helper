---
title: 习题 4.2.4(1)　正态线性模型中 β 与 σ² 的极大似然估计
short_title: 4.2.4(1) 正态线性模型的极大似然估计
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设线性回归模型为 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中误差向量 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$，设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩。求 $\boldsymbol{\beta}$ 与 $\sigma^2$ 的极大似然估计（MLE）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

在 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$ 下，$\mathbf{Y} \sim N(\mathbf{X}\boldsymbol{\beta}, \sigma^2 \mathbf{I}_n)$，其联合概率密度函数（即似然函数）为

$$
L(\boldsymbol{\beta}, \sigma^2) = (2\pi\sigma^2)^{-n/2} \exp\left\{-\frac{1}{2\sigma^2}(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta})'(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta})\right\}.
$$

取对数得对数似然函数：

$$
\ell(\boldsymbol{\beta}, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log\sigma^2 - \frac{1}{2\sigma^2}\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2.
$$

1. **求解 $\hat{\boldsymbol{\beta}}_{\text{MLE}}$**：
   对任意固定的 $\sigma^2 > 0$，最大化 $\ell(\boldsymbol{\beta}, \sigma^2)$ 等价于极小化 $\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2$。由于 $\mathbf{X}$ 列满秩，其唯一极小值点为普通最小二乘估计：
   $$
   \hat{\boldsymbol{\beta}}_{\text{MLE}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y} = \hat{\boldsymbol{\beta}}_{\text{LS}}.
   $$

2. **求解 $\hat{\sigma}^2_{\text{MLE}}$**：
   将 $\hat{\boldsymbol{\beta}}_{\text{MLE}}$ 代入对数似然函数得剖面对数似然函数（记 $\text{RSS} = \|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}\|^2 = \mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}$）：
   $$
   \ell(\hat{\boldsymbol{\beta}}_{\text{MLE}}, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log\sigma^2 - \frac{\text{RSS}}{2\sigma^2}.
   $$
   对 $\sigma^2$ 求导并令其为零：
   $$
   \frac{\partial \ell}{\partial \sigma^2} = -\frac{n}{2\sigma^2} + \frac{\text{RSS}}{2(\sigma^2)^2} = 0 \implies \hat{\sigma}^2_{\text{MLE}} = \frac{\text{RSS}}{n} = \frac{1}{n}\mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}.
   $$
   进一步检查二阶导数：在 $\sigma^2 = \hat{\sigma}^2_{\text{MLE}}$ 处，$\dfrac{\partial^2 \ell}{\partial (\sigma^2)^2} = \dfrac{n}{2(\sigma^2)^2} - \dfrac{\text{RSS}}{(\sigma^2)^3} = -\dfrac{n}{2(\hat{\sigma}^2_{\text{MLE}})^2} < 0$，故确为全局极大值点。

**注**：$\hat{\sigma}^2_{\text{MLE}} = \dfrac{\text{RSS}}{n}$ 是有偏估计，因为 $\mathbb{E}(\hat{\sigma}^2_{\text{MLE}}) = \dfrac{n-p}{n}\sigma^2$；而无偏最小二乘估计为 $S^2 = \dfrac{\text{RSS}}{n-p}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 1 题（教材第 96 页）
