---
title: 习题 4.11(14)　最小二乘估计与随机设计线性预测矩估计的一致性
short_title: 4.11(14) LS 估计与线性预测矩估计的一致性
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

在正文 Section 4.4.3 中，设随机样本 $(\tilde{\mathbf{x}}_i', Y_i)'\ (i=1,2,\dots,n)$ 独立同分布于随机向量 $(\tilde{\mathbf{x}}', Y)'$，其总体均值为 $\boldsymbol{\mu} = (\boldsymbol{\mu}_x', \mu_Y)'$、协方差矩阵为 $\boldsymbol{\Sigma} = \begin{pmatrix} \boldsymbol{\Sigma}_{xx} & \boldsymbol{\Sigma}_{xY} \\ \boldsymbol{\Sigma}_{Yx} & \Sigma_{YY} \end{pmatrix}$。

在均方误差最优线性预测（Theorem 3.2）框架下，总体最优线性预测系数为

$$
\boldsymbol{\beta}_c = \boldsymbol{\Sigma}_{xx}^{-1}\boldsymbol{\Sigma}_{xY}, \qquad \beta_0 = \mu_Y - \boldsymbol{\Sigma}_{Yx}\boldsymbol{\Sigma}_{xx}^{-1}\boldsymbol{\mu}_x.
$$

用样本均值 $\hat{\boldsymbol{\mu}} = \frac{1}{n}\sum_{i=1}^n \begin{pmatrix}\tilde{\mathbf{x}}_i \\ Y_i\end{pmatrix}$ 与样本协方差阵 $\hat{\boldsymbol{\Sigma}} = \frac{1}{n}\begin{pmatrix} \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} & \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} \\ \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} & \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} \end{pmatrix}$ 替换总体矩，得到的矩估计（插入估计）为

$$
\hat{\boldsymbol{\beta}}_c = \hat{\boldsymbol{\Sigma}}_{xx}^{-1}\hat{\boldsymbol{\Sigma}}_{xY} = (\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}, \qquad \hat{\beta}_0 = \bar{Y} - \bar{\tilde{\mathbf{x}}}'\hat{\boldsymbol{\beta}}_c,
$$

恰好与固定设计含截距模型的最小二乘估计（LSE）完全一致。请对这一性质给出理论阐释。

## 答案与解析

::::{dropdown} 查看参考答案与解析

最小二乘估计与最优线性预测的矩估计之所以完全重合，核心在于**经验风险最小化（ERM）与总体正交条件（矩条件）的一一对应**：

1. **总体层面：最优线性预测等价于极小化总体期望平方误差**

   在随机设计中，最优线性预测系数 $(\beta_0, \boldsymbol{\beta}_c)$ 的定义为：
   $$
   (\beta_0, \boldsymbol{\beta}_c) = \arg\min_{b_0 \in \mathbb{R},\, \mathbf{b} \in \mathbb{R}^{p-1}} \mathbb{E}\big[(Y - b_0 - \tilde{\mathbf{x}}'\mathbf{b})^2\big].
   $$
   该二次凸优化问题的一阶最优性条件（总体正规方程）为：
   $$
   \begin{cases}
   \mathbb{E}(Y - \beta_0 - \tilde{\mathbf{x}}'\boldsymbol{\beta}_c) = 0, \\
   \mathbb{E}\big[\tilde{\mathbf{x}}(Y - \beta_0 - \tilde{\mathbf{x}}'\boldsymbol{\beta}_c)\big] = \mathbf{0},
   \end{cases}
   $$
   改写为矩形式正是 $\beta_0 = \mu_Y - \boldsymbol{\mu}_x'\boldsymbol{\beta}_c$ 以及 $\operatorname{Cov}(\tilde{\mathbf{x}}, Y - \tilde{\mathbf{x}}'\boldsymbol{\beta}_c) = \mathbf{0} \iff \boldsymbol{\Sigma}_{xx}\boldsymbol{\beta}_c = \boldsymbol{\Sigma}_{xY}$。

2. **样本层面：用经验分布替换总体分布**

   给定独立同分布样本 $(\tilde{\mathbf{x}}_i', Y_i)'\ (i=1,\dots,n)$，记其**经验分布**为 $\mathbb{P}_n = \frac{1}{n}\sum_{i=1}^n \delta_{(\tilde{\mathbf{x}}_i, Y_i)}$。
   - **从矩估计视角**：样本均值 $\hat{\boldsymbol{\mu}}$ 与样本协方差阵 $\hat{\boldsymbol{\Sigma}}$ 正是经验分布 $\mathbb{P}_n$ 下的精确一阶矩与二阶中心矩，因此将总体公式 $\boldsymbol{\beta}_c = \boldsymbol{\Sigma}_{xx}^{-1}\boldsymbol{\Sigma}_{xY}$ 和 $\beta_0 = \mu_Y - \boldsymbol{\mu}_x'\boldsymbol{\beta}_c$ 中的总体矩替换为经验矩，得到的就是经验分布 $\mathbb{P}_n$ 下的最优线性预测系数。
   - **从最小二乘视角**：在经验分布 $\mathbb{P}_n$ 下极小化期望平方误差，即极小化
     $$
     \mathbb{E}_{\mathbb{P}_n}\big[(Y - b_0 - \tilde{\mathbf{x}}'\mathbf{b})^2\big] = \frac{1}{n}\sum_{i=1}^n (Y_i - b_0 - \tilde{\mathbf{x}}_i'\mathbf{b})^2,
     $$
     这恰恰就是最小二乘准则！

3. **代数验证（含截距分块正规方程）**

   含截距设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \tilde{\mathbf{X}})$ 的最小二乘正规方程为 $\mathbf{1}_n'(\mathbf{Y} - \mathbf{1}_n\hat{\beta}_0 - \tilde{\mathbf{X}}\hat{\boldsymbol{\beta}}_c) = 0$（解得 $\hat{\beta}_0 = \bar{Y} - \bar{\tilde{\mathbf{x}}}'\hat{\boldsymbol{\beta}}_c$），代回后得 $(\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})\hat{\boldsymbol{\beta}}_c = \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}$，两边同除以 $n$ 恰好就是 $\hat{\boldsymbol{\Sigma}}_{xx}\hat{\boldsymbol{\beta}}_c = \hat{\boldsymbol{\Sigma}}_{xY}$。

**总结**：因为最小二乘目标函数本质上是关于二阶矩的二次泛函，所以“先用经验分布求样本矩再代入总体最优预测公式（矩估计）”与“直接在经验分布上极小化平方预测误差（最小二乘估计）”是同一优化问题的两种等价表述。此外，这也意味着即使真实条件期望 $\mathbb{E}(Y\mid \tilde{\mathbf{x}})$ 不是线性的，最小二乘估计 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 在大样本下依然相合地收敛于总体最优线性预测（线性投影）系数。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 14 题（教材第 156 页，亦见第 4.4.3 节练习第 1 题，已补全 Section 4.4.3 背景）
