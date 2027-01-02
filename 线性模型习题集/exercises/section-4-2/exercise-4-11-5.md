---
title: 习题 4.11(5)　正态随机样本均值的最佳线性无偏估计
short_title: 4.11(5) 正态样本均值的 BLUE
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设 $Y_1, Y_2, \dots, Y_n$ 是来自正态总体 $N(\theta, \sigma^2)$ 的简单随机样本。求 $\theta$ 的具有最小方差的线性无偏估计（BLUE）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：转化为线性模型应用 Gauss-Markov 定理

将样本写成仅含截距项的线性回归模型：

$$
\mathbf{Y} = \mathbf{1}_n\theta + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_n).
$$

设计矩阵 $\mathbf{X} = \mathbf{1}_n$ 列满秩。由 Gauss-Markov 定理，$\theta$ 的 BLUE 即为其最小二乘估计：

$$
\hat{\theta}_{\text{BLUE}} = (\mathbf{1}_n'\mathbf{1}_n)^{-1}\mathbf{1}_n'\mathbf{Y} = \frac{1}{n}\sum_{i=1}^n Y_i = \bar{Y}.
$$

### 方法二：直接用 Cauchy-Schwarz 不等式证明

设 $\theta$ 的任意线性无偏估计为 $\tilde{\theta} = \sum_{i=1}^n c_i Y_i$。由无偏性：

$$
\mathbb{E}(\tilde{\theta}) = \theta\sum_{i=1}^n c_i = \theta \quad (\forall\,\theta \in \mathbb{R}) \iff \sum_{i=1}^n c_i = 1.
$$

由独立同分布性及 Cauchy-Schwarz 不等式：

$$
\operatorname{Var}(\tilde{\theta}) = \sigma^2 \sum_{i=1}^n c_i^2 = \frac{\sigma^2}{n}\left(\sum_{i=1}^n 1^2\right)\left(\sum_{i=1}^n c_i^2\right) \ge \frac{\sigma^2}{n}\left(\sum_{i=1}^n c_i\right)^2 = \frac{\sigma^2}{n} = \operatorname{Var}(\bar{Y}),
$$

等号成立当且仅当 $c_1 = c_2 = \dots = c_n = \dfrac{1}{n}$。故 $\theta$ 的唯一 BLUE 是样本均值 $\bar{Y}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 5 题（教材第 155 页）
