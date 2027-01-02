---
title: 习题 5.10(16)　多元正态随机设计下新观测的预测及其均方误差
short_title: 5.10(16) 随机正态设计下的新观测预测与 MSE
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设随机向量 $(\mathbf{x}', Y)' \in \mathbb{R}^{p}$ 服从多元正态分布（其中 $\mathbf{x} \in \mathbb{R}^{p-1}$），我们拥有一组独立同分布样本 $(\mathbf{x}_i', Y_i)',\ i = 1, 2, \dots, n$。现在获得一个与旧样本相互独立的新自变量观测值 $\mathbf{s} \in \mathbb{R}^{p-1}$，试问：

1. 如何利用旧样本预测对应的新响应值 $Y_{\text{new}}$？
2. 计算该预测值的均方预测误差 $\text{MSE} = \mathbb{E}(Y_{\text{new}} - \hat{Y}_{\text{new}})^2$（分别讨论条件于 $(\mathbf{X}, \mathbf{s})$ 与无条件期望情形）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 新观测值 $Y_{\text{new}}$ 的预测方法

由于 $(\mathbf{x}', Y)'$ 服从联合多元正态分布，记其均值为 $\boldsymbol{\mu} = (\boldsymbol{\mu}_x', \mu_Y)'$、协方差矩阵为 $\boldsymbol{\Sigma} = \begin{pmatrix} \boldsymbol{\Sigma}_{xx} & \boldsymbol{\Sigma}_{xY} \\ \boldsymbol{\Sigma}_{Yx} & \Sigma_{YY} \end{pmatrix}$，则条件分布为精确线性正态回归模型：

$$
Y \mid \mathbf{x} \sim N(\beta_0 + \mathbf{x}'\boldsymbol{\beta}_c,\ \sigma^2),
$$

其中 $\boldsymbol{\beta}_c = \boldsymbol{\Sigma}_{xx}^{-1}\boldsymbol{\Sigma}_{xY}$，$\beta_0 = \mu_Y - \boldsymbol{\mu}_x'\boldsymbol{\beta}_c$，条件方差 $\sigma^2 = \Sigma_{YY} - \boldsymbol{\Sigma}_{Yx}\boldsymbol{\Sigma}_{xx}^{-1}\boldsymbol{\Sigma}_{xY}$。

利用旧样本，记含截距设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \tilde{\mathbf{X}}) \in \mathbb{R}^{n \times p}$（$\tilde{\mathbf{X}} = (\mathbf{x}_1, \dots, \mathbf{x}_n)'$），求得最小二乘估计（亦即联合正态 MLE）：

$$
\hat{\boldsymbol{\beta}} = \begin{pmatrix} \hat{\beta}_0 \\ \hat{\boldsymbol{\beta}}_c \end{pmatrix} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y},
$$

等价地 $\hat{\boldsymbol{\beta}}_c = (\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}$，$\hat{\beta}_0 = \bar{Y} - \bar{\mathbf{x}}'\hat{\boldsymbol{\beta}}_c$。

记增广新自变量向量 $\mathbf{a} = (1, \mathbf{s}')'$，则对新响应值 $Y_{\text{new}}$ 的点预测为：

$$
\hat{Y}_{\text{new}} = \mathbf{a}'\hat{\boldsymbol{\beta}} = \hat{\beta}_0 + \mathbf{s}'\hat{\boldsymbol{\beta}}_c = \bar{Y} + (\mathbf{s} - \bar{\mathbf{x}})'\hat{\boldsymbol{\beta}}_c.
$$

### (2) 均方预测误差 $\text{MSE} = \mathbb{E}(Y_{\text{new}} - \hat{Y}_{\text{new}})^2$

#### 1. 条件于设计矩阵 $\tilde{\mathbf{X}}$ 与新观测 $\mathbf{s}$ 的条件 MSE

给定 $(\tilde{\mathbf{X}}, \mathbf{s})$，由于新观测 $(\mathbf{s}, Y_{\text{new}})$ 独立于旧样本，$Y_{\text{new}} = \mathbf{a}'\boldsymbol{\beta} + \varepsilon_{\text{new}}$ 中的 $\varepsilon_{\text{new}} \sim N(0, \sigma^2)$ 与 $\hat{\boldsymbol{\beta}}$ 独立，且 $\mathbb{E}(Y_{\text{new}} - \hat{Y}_{\text{new}} \mid \tilde{\mathbf{X}}, \mathbf{s}) = 0$。

因此条件均方预测误差为：

$$
\begin{aligned}
\mathbb{E}\big[(Y_{\text{new}} - \hat{Y}_{\text{new}})^2 \mid \tilde{\mathbf{X}}, \mathbf{s}\big] &= \operatorname{Var}(Y_{\text{new}} - \hat{Y}_{\text{new}} \mid \tilde{\mathbf{X}}, \mathbf{s}) \\
&= \operatorname{Var}(\varepsilon_{\text{new}}) + \operatorname{Var}(\mathbf{a}'\hat{\boldsymbol{\beta}} \mid \tilde{\mathbf{X}}, \mathbf{s}) \\
&= \sigma^2\big(1 + \mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a}\big) \\
&= \sigma^2\left[1 + \frac{1}{n} + (\mathbf{s} - \bar{\mathbf{x}})'(\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1}(\mathbf{s} - \bar{\mathbf{x}})\right].
\end{aligned}
$$

#### 2. 无条件 MSE（对随机的 $\tilde{\mathbf{X}}$ 与 $\mathbf{s}$ 取期望）

因为 $\mathbf{x}_1, \dots, \mathbf{x}_n, \mathbf{s} \stackrel{\text{i.i.d.}}{\sim} N_{p-1}(\boldsymbol{\mu}_x, \boldsymbol{\Sigma}_{xx})$，有如下标准正态抽样分布性质（记 $k = p - 1$）：
- $\mathbf{s} - \bar{\mathbf{x}} \sim N_k\!\left(\mathbf{0},\ \left(1 + \dfrac{1}{n}\right)\boldsymbol{\Sigma}_{xx}\right)$；
- 离差阵 $\mathbf{S}_{xx} \triangleq \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} \sim W_k(n - 1, \boldsymbol{\Sigma}_{xx})$（Wishart 分布），且与 $\mathbf{s} - \bar{\mathbf{x}}$ 相互独立！

当 $n > k + 2 = p + 1$ 时，利用逆 Wishart 分布的期望公式 $\mathbb{E}(\mathbf{S}_{xx}^{-1}) = \dfrac{1}{n - k - 2}\boldsymbol{\Sigma}_{xx}^{-1} = \dfrac{1}{n - p - 1}\boldsymbol{\Sigma}_{xx}^{-1}$，对条件 MSE 取期望：

$$
\begin{aligned}
\mathbb{E}\big[(\mathbf{s} - \bar{\mathbf{x}})'\mathbf{S}_{xx}^{-1}(\mathbf{s} - \bar{\mathbf{x}})\big] &= \operatorname{tr}\!\Big(\mathbb{E}(\mathbf{S}_{xx}^{-1})\,\mathbb{E}\big[(\mathbf{s} - \bar{\mathbf{x}})(\mathbf{s} - \bar{\mathbf{x}})'\big]\Big) \\
&= \operatorname{tr}\!\left(\frac{1}{n - p - 1}\boldsymbol{\Sigma}_{xx}^{-1} \cdot \frac{n + 1}{n}\boldsymbol{\Sigma}_{xx}\right) \\
&= \frac{n + 1}{n(n - p - 1)}\operatorname{tr}(\mathbf{I}_{p-1}) = \frac{(p - 1)(n + 1)}{n(n - p - 1)}.
\end{aligned}
$$

代回即得无条件均方预测误差的精确闭式解（要求 $n > p + 1$）：

$$
\begin{aligned}
\text{MSE} = \mathbb{E}(Y_{\text{new}} - \hat{Y}_{\text{new}})^2 &= \sigma^2\left(1 + \frac{1}{n} + \frac{(p - 1)(n + 1)}{n(n - p - 1)}\right) \\
&= \sigma^2 \cdot \frac{n + 1}{n}\left(1 + \frac{p - 1}{n - p - 1}\right) \\
&= \sigma^2 \cdot \frac{(n + 1)(n - 2)}{n(n - p - 1)}.
\end{aligned}
$$

（检验特例：当 $p = 1$ 仅有截距无自变量时，公式给出 $\sigma^2(1 + \frac{1}{n})$，与 $\operatorname{Var}(Y_{\text{new}} - \bar{Y}) = \sigma^2(1 + 1/n)$ 完全吻合！当 $n \to \infty$ 时，$\text{MSE} \to \sigma^2$。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 16 题（教材第 220 页）
