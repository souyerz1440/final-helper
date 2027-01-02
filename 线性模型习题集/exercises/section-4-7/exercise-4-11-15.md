---
title: 习题 4.11(15)　异方差两观测无截距模型的加权最小二乘估计与方差
short_title: 4.11(15) 异方差两观测模型的 WLS 估计与方差
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

设模型为 $Y_i = \beta x_i + \varepsilon_i\ (i = 1, 2)$，其中 $\varepsilon_1 \sim N(0, \sigma^2)$，$\varepsilon_2 \sim N(0, 2\sigma^2)$，且 $\varepsilon_1$ 与 $\varepsilon_2$ 相互统计独立。若 $x_1 = +1,\ x_2 = -1$，求 $\beta$ 的加权最小二乘（WLS）估计量及其方差。

## 答案与解析

::::{dropdown} 查看参考答案与解析

模型写成矩阵形式 $\mathbf{Y} = \mathbf{x}\beta + \boldsymbol{\varepsilon}$，其中 $\mathbf{x} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$，$\operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2\mathbf{V}$，协方差结构矩阵为

$$
\mathbf{V} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}, \qquad \mathbf{W} = \mathbf{V}^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}.
$$

即两个观测的权重分别为 $w_1 = 1,\ w_2 = \dfrac{1}{2}$。

1. **加权最小二乘估计 $\hat{\beta}_{\text{WLS}}$**：
   极小化 $Q(\beta) = w_1(Y_1 - x_1\beta)^2 + w_2(Y_2 - x_2\beta)^2 = (Y_1 - \beta)^2 + \frac{1}{2}(Y_2 + \beta)^2$，或直接套用公式：
   $$
   \mathbf{x}'\mathbf{W}\mathbf{x} = w_1 x_1^2 + w_2 x_2^2 = 1\cdot 1^2 + \frac{1}{2}\cdot (-1)^2 = \frac{3}{2},
   $$
   $$
   \mathbf{x}'\mathbf{W}\mathbf{Y} = w_1 x_1 Y_1 + w_2 x_2 Y_2 = 1\cdot 1 \cdot Y_1 + \frac{1}{2}\cdot (-1)\cdot Y_2 = Y_1 - \frac{1}{2}Y_2.
   $$
   因此
   $$
   \hat{\beta}_{\text{WLS}} = (\mathbf{x}'\mathbf{W}\mathbf{x})^{-1}\mathbf{x}'\mathbf{W}\mathbf{Y} = \frac{2}{3}\left(Y_1 - \frac{1}{2}Y_2\right) = \frac{2}{3}Y_1 - \frac{1}{3}Y_2.
   $$

2. **方差 $\operatorname{Var}(\hat{\beta}_{\text{WLS}})$**：
   $$
   \operatorname{Var}(\hat{\beta}_{\text{WLS}}) = \sigma^2(\mathbf{x}'\mathbf{W}\mathbf{x})^{-1} = \frac{2}{3}\sigma^2.
   $$
   （直接验算：$\operatorname{Var}\left(\frac{2}{3}Y_1 - \frac{1}{3}Y_2\right) = \frac{4}{9}\sigma^2 + \frac{1}{9}(2\sigma^2) = \frac{6}{9}\sigma^2 = \frac{2}{3}\sigma^2$。对比普通最小二乘估计 $\hat{\beta}_{\text{LS}} = \frac{1}{2}(Y_1 - Y_2)$，其方差为 $\frac{1}{4}(\sigma^2 + 2\sigma^2) = \frac{3}{4}\sigma^2 > \frac{2}{3}\sigma^2$，可见 WLS 严格提升了估计效率。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 15 题（教材第 156 页）
