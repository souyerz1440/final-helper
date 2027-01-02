---
title: 习题 5.10(24)　K 组线性回归模型的重合性与平行性检验
short_title: 5.10(24) K 组回归模型的重合性与平行性检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

（**比较多个回归函数 / Comparing regression functions**）设我们希望比较 $K$ 个线性回归模型，为此收集了 $K$ 组独立样本数据：

$$
\mathbf{Y}_k = \mathbf{X}_k\boldsymbol{\beta}_k + \boldsymbol{\varepsilon}_k, \qquad \boldsymbol{\varepsilon}_k \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_{n_k}), \qquad k = 1, 2, \dots, K,
$$

其中所有设计矩阵 $\mathbf{X}_k \in \mathbb{R}^{n_k \times p}$ 具有相同的列数 $p$（且列满秩），各组误差相互独立且具有相同方差 $\sigma^2$，总样本量 $N = \sum_{k=1}^K n_k > Kp$。

1. 为比较这 $K$ 个回归函数是否完全重合，需检验零假设 $H_0: \boldsymbol{\beta}_1 = \boldsymbol{\beta}_2 = \dots = \boldsymbol{\beta}_K$。请导出检验统计量及其零分布；
2. 假定所有设计矩阵均包含截距列 $\mathbf{1}_{n_k}$，即 $\mathbf{X}_k = (\mathbf{1}_{n_k}, \tilde{\mathbf{X}}_k)$，$\boldsymbol{\beta}_k = (\beta_{k0}, \tilde{\boldsymbol{\beta}}_k')'$，请导出检验这 $K$ 个回归超平面是否**相互平行**（即 $H_0': \tilde{\boldsymbol{\beta}}_1 = \tilde{\boldsymbol{\beta}}_2 = \dots = \tilde{\boldsymbol{\beta}}_K$）的检验统计量及其零分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

将 $K$ 组模型堆叠为一个统一的线性回归模型（全模型）：

$$
\mathbf{Y} = \begin{pmatrix} \mathbf{Y}_1 \\ \vdots \\ \mathbf{Y}_K \end{pmatrix} = \begin{pmatrix} \mathbf{X}_1 & & \\ & \ddots & \\ & & \mathbf{X}_K \end{pmatrix} \begin{pmatrix} \boldsymbol{\beta}_1 \\ \vdots \\ \boldsymbol{\beta}_K \end{pmatrix} + \begin{pmatrix} \boldsymbol{\varepsilon}_1 \\ \vdots \\ \boldsymbol{\varepsilon}_K \end{pmatrix} \triangleq \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2\mathbf{I}_N).
$$

在全模型下，共有 $Kp$ 个参数，由于设计矩阵分块对角，各组独立做最小二乘估计 $\hat{\boldsymbol{\beta}}_k = (\mathbf{X}_k'\mathbf{X}_k)^{-1}\mathbf{X}_k'\mathbf{Y}_k$，全模型残差平方和（自由度 $N - Kp$）为：

$$
\text{RSS}_F = \sum_{k=1}^K \text{RSS}_k = \sum_{k=1}^K \|\mathbf{Y}_k - \mathbf{X}_k\hat{\boldsymbol{\beta}}_k\|^2 = \sum_{k=1}^K \mathbf{Y}_k'\mathbf{N}_{\mathbf{X}_k}\mathbf{Y}_k.
$$

### (1) 检验回归函数重合：$H_0: \boldsymbol{\beta}_1 = \boldsymbol{\beta}_2 = \dots = \boldsymbol{\beta}_K = \boldsymbol{\beta}_0$

在 $H_0$ 下，共有 $q_1 = (K - 1)p$ 个独立线性约束，模型合并为单个 $p$-参数回归模型：

$$
\mathbf{Y} = \mathbf{X}_{\text{pool}}\boldsymbol{\beta}_0 + \boldsymbol{\varepsilon}, \qquad \text{其中 } \mathbf{X}_{\text{pool}} = \begin{pmatrix} \mathbf{X}_1 \\ \vdots \\ \mathbf{X}_K \end{pmatrix}.
$$

合并估计为 $\hat{\boldsymbol{\beta}}_{\text{pool}} = \left(\sum_{k=1}^K \mathbf{X}_k'\mathbf{X}_k\right)^{-1}\left(\sum_{k=1}^K \mathbf{X}_k'\mathbf{Y}_k\right)$，约束残差平方和为：

$$
\text{RSS}_{H_0} = \sum_{k=1}^K \|\mathbf{Y}_k - \mathbf{X}_k\hat{\boldsymbol{\beta}}_{\text{pool}}\|^2 = \text{RSS}_F + \sum_{k=1}^K (\hat{\boldsymbol{\beta}}_k - \hat{\boldsymbol{\beta}}_{\text{pool}})'(\mathbf{X}_k'\mathbf{X}_k)(\hat{\boldsymbol{\beta}}_k - \hat{\boldsymbol{\beta}}_{\text{pool}}).
$$

由 Theorem 5.1，检验统计量为：

$$
F_1 = \frac{(\text{RSS}_{H_0} - \text{RSS}_F) / [(K - 1)p]}{\text{RSS}_F / (N - Kp)}.
$$

在零假设 $H_0$ 下，$F_1 \sim F\big((K - 1)p,\ N - Kp\big)$。若 $F_1 \ge F_{1-\alpha}\big((K - 1)p,\ N - Kp\big)$，则拒绝 $H_0$。

### (2) 检验回归超平面平行：$H_0': \tilde{\boldsymbol{\beta}}_1 = \tilde{\boldsymbol{\beta}}_2 = \dots = \tilde{\boldsymbol{\beta}}_K = \tilde{\boldsymbol{\beta}}_0$

在 $H_0'$ 下，各组允许拥有各自不同的截距 $\beta_{10}, \dots, \beta_{K0}$，但共享相同的 $(p-1)$-维斜率向量 $\tilde{\boldsymbol{\beta}}_0$。约化模型含 $K + (p - 1)$ 个参数，即施加了 $q_2 = Kp - (K + p - 1) = (K - 1)(p - 1)$ 个独立线性约束：

$$
\mathbf{Y}_k = \mathbf{1}_{n_k}\beta_{k0} + \tilde{\mathbf{X}}_k\tilde{\boldsymbol{\beta}}_0 + \boldsymbol{\varepsilon}_k, \qquad k = 1, 2, \dots, K.
$$

对每组左乘中心化矩阵 $\mathbf{N}_{\mathbf{1}_{n_k}}$ 消去各组截距，可得公共斜率的最小二乘估计为组内中心化合并估计：

$$
\hat{\tilde{\boldsymbol{\beta}}}_0 = \left(\sum_{k=1}^K \tilde{\mathbf{X}}_k'\mathbf{N}_{\mathbf{1}_{n_k}}\tilde{\mathbf{X}}_k\right)^{-1}\left(\sum_{k=1}^K \tilde{\mathbf{X}}_k'\mathbf{N}_{\mathbf{1}_{n_k}}\mathbf{Y}_k\right),
$$

各组截距估计为 $\hat{\beta}_{k0}' = \bar{Y}_k - \bar{\tilde{\mathbf{x}}}_k'\hat{\tilde{\boldsymbol{\beta}}}_0\ (k = 1, \dots, K)$。

约化模型的残差平方和为：

$$
\text{RSS}_{H_0'} = \sum_{k=1}^K \|\mathbf{Y}_k - \mathbf{1}_{n_k}\hat{\beta}_{k0}' - \tilde{\mathbf{X}}_k\hat{\tilde{\boldsymbol{\beta}}}_0\|^2 = \sum_{k=1}^K \|\mathbf{N}_{\mathbf{1}_{n_k}}(\mathbf{Y}_k - \tilde{\mathbf{X}}_k\hat{\tilde{\boldsymbol{\beta}}}_0)\|^2.
$$

由 Theorem 5.1，检验平行性的 $F$ 统计量为：

$$
F_2 = \frac{(\text{RSS}_{H_0'} - \text{RSS}_F) / [(K - 1)(p - 1)]}{\text{RSS}_F / (N - Kp)}.
$$

在零假设 $H_0'$ 下，$F_2 \sim F\big((K - 1)(p - 1),\ N - Kp\big)$。若 $F_2 \ge F_{1-\alpha}\big((K - 1)(p - 1),\ N - Kp\big)$，则拒绝平行性假设。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 24 题（教材第 221 页）
