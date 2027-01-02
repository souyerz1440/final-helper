---
title: 习题 4.1.3(4)　分位数回归的估计思想与非对称 Laplace 分布 MLE
short_title: 4.1.3(4) 分位数回归的估计思想与非对称 Laplace 分布 MLE
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

（**分位数回归**）对给定的 $\tau \in (0, 1)$，定义检验损失函数（check loss）：

$$
L(a, Y) = |Y - a|\big[\tau \mathbf{I}_{\{Y > a\}} + (1 - \tau)\mathbf{I}_{\{Y < a\}}\big].
$$

设观测样本为 $(\mathbf{X}_i', Y_i),\ i=1,2,\dots,n$，假定给定 $\mathbf{X}_i$ 时 $Y_i$ 的条件 $\tau$-分位数为 $\mathbf{X}_i'\boldsymbol{\beta}$。

1. 给出估计 $\boldsymbol{\beta}$ 的基本思路；
2. 若 $Y_i$ 的条件密度函数正比于
   $$
   \exp\Big\{-|Y_i - \mathbf{X}_i'\boldsymbol{\beta}|\big[\tau \mathbf{I}_{\{Y_i > \mathbf{X}_i'\boldsymbol{\beta}\}} + (1 - \tau)\mathbf{I}_{\{Y_i < \mathbf{X}_i'\boldsymbol{\beta}\}}\big]\Big\},
   $$
   请对 $\boldsymbol{\beta}$ 的极大似然估计（MLE）给出相应结论。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 估计 $\boldsymbol{\beta}$ 的基本思路

首先考察总体层面的优化问题：给定 $\mathbf{X}$，极小化条件期望损失 $h(a) = \mathbb{E}[L(a, Y) \mid \mathbf{X}]$。将期望拆分为 $Y > a$ 与 $Y < a$ 两部分：

$$
h(a) = \tau \int_a^{+\infty} (y - a)\,\mathrm{d}F_{Y\mid \mathbf{X}}(y) + (1 - \tau)\int_{-\infty}^a (a - y)\,\mathrm{d}F_{Y\mid \mathbf{X}}(y).
$$

对 $a$ 求导并令导数为零：

$$
h'(a) = -\tau\big(1 - F_{Y\mid \mathbf{X}}(a)\big) + (1 - \tau)F_{Y\mid \mathbf{X}}(a) = F_{Y\mid \mathbf{X}}(a) - \tau = 0 \iff F_{Y\mid \mathbf{X}}(a) = \tau.
$$

由于 $h''(a) = f_{Y\mid\mathbf{X}}(a) \ge 0$，$h(a)$ 的极小值点恰好是 $Y\mid \mathbf{X}$ 的条件 $\tau$-分位数 $q_\tau(\mathbf{X}) = \mathbf{X}'\boldsymbol{\beta}$。因此，真参数 $\boldsymbol{\beta}$ 极小化总体目标函数 $\sum_{i=1}^n \mathbb{E}[L(\mathbf{X}_i'\mathbf{t}, Y_i)]$。

用样本经验风险替代总体期望，即得**分位数回归估计量**：

$$
\hat{\boldsymbol{\beta}}(\tau) = \arg\min_{\mathbf{t} \in \mathbb{R}^p} \sum_{i=1}^n L(\mathbf{X}_i'\mathbf{t}, Y_i) = \arg\min_{\mathbf{t} \in \mathbb{R}^p} \sum_{i=1}^n \rho_\tau(Y_i - \mathbf{X}_i'\mathbf{t}),
$$

其中 $\rho_\tau(u) = u(\tau - \mathbf{I}_{\{u < 0\}})$。该目标函数为分段线性凸函数，虽然在 $Y_i = \mathbf{X}_i'\mathbf{t}$ 处不可微、没有显式解析解，但可通过引入非负松弛变量 $u_i^+, u_i^- \ge 0$（满足 $Y_i - \mathbf{X}_i'\mathbf{t} = u_i^+ - u_i^-$），将其等价转化为**线性规划问题**：

$$
\min_{\mathbf{t}, \mathbf{u}^+, \mathbf{u}^-} \sum_{i=1}^n \big(\tau u_i^+ + (1-\tau)u_i^-\big) \quad \text{s.t.}\quad \mathbf{X}_i'\mathbf{t} + u_i^+ - u_i^- = Y_i,\quad u_i^+, u_i^- \ge 0.
$$

### (2) 非对称 Laplace 分布下的 MLE 结论

题目给出的密度函数即为位置参数为 $\mathbf{X}_i'\boldsymbol{\beta}$、尺度参数为 $1$、偏度参数为 $\tau$ 的**非对称 Laplace 分布（Asymmetric Laplace Distribution, ALD）**：

$$
f(y_i \mid \mathbf{X}_i, \boldsymbol{\beta}) = \tau(1 - \tau)\exp\big\{-L(\mathbf{X}_i'\boldsymbol{\beta}, y_i)\big\}.
$$

给定独立样本 $(\mathbf{X}_i', Y_i),\ i=1,\dots,n$，对数似然函数为

$$
\ell(\boldsymbol{\beta}) = n\log[\tau(1-\tau)] - \sum_{i=1}^n L(\mathbf{X}_i'\boldsymbol{\beta}, Y_i).
$$

显然，最大化 $\ell(\boldsymbol{\beta})$ 与极小化 $\sum_{i=1}^n L(\mathbf{X}_i'\boldsymbol{\beta}, Y_i)$ **完全等价**。因此，在该非对称 Laplace 误差分布假设下，$\boldsymbol{\beta}$ 的极大似然估计（MLE）恰好就是 $\tau$-分位数回归估计 $\hat{\boldsymbol{\beta}}(\tau)$。这与“正态误差下 MLE = 最小二乘估计（均值回归）”以及“对称 Laplace 误差（$\tau=1/2$）下 MLE = 最小一乘估计（中位数回归）”构成完美平行关系。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 4 题（教材第 80 页）
