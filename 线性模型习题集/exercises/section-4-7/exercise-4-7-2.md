---
title: 习题 4.7.5(2)　组内等相关误差结构下 OLS 与 GLS 的方差比较及相等条件
short_title: 4.7.5(2) 组内等相关误差下 OLS 与 GLS 比较
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

考虑分组线性回归模型

$$
Y_{ij} = \mathbf{X}_i'\boldsymbol{\beta} + \varepsilon_{ij}, \qquad j = 1, 2, \dots, n_i,\quad i = 1, 2, \dots, n,
$$

其中误差项 $\varepsilon_{ij}$ 满足：
- (a) 均值为 $0$，方差均为常数 $\sigma^2$；
- (b) 在每一组 $i = 1, 2, \dots, n$ 内，任意两个不同观测的误差具有相同的相关系数 $\rho_i$（或公共相关系数 $\rho$，满足 $0 \le \rho < 1$，更一般地 $-\frac{1}{n_i - 1} < \rho < 1$）；
- (c) 不同组（$i \neq k$）之间的误差 $\varepsilon_{ij}$ 与 $\varepsilon_{ks}$ 互不相关。

试回答：

1. 比较回归系数 $\boldsymbol{\beta}$ 的普通最小二乘（OLS）估计与广义最小二乘（GLS）估计的协方差矩阵；
2. 给出 OLS 估计与 GLS 估计完全相等的充要条件。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记总样本量 $N = \sum_{i=1}^n n_i$。将模型写成矩阵形式 $\mathbf{Y} = \mathbf{Z}\mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中 $\mathbf{X} = (\mathbf{X}_1, \dots, \mathbf{X}_n)' \in \mathbb{R}^{n \times p}$（设列满秩），分组示性矩阵 $\mathbf{Z} = \operatorname{diag}(\mathbf{1}_{n_1}, \dots, \mathbf{1}_{n_n}) \in \mathbb{R}^{N \times n}$，从而完整设计矩阵为 $\tilde{\mathbf{X}} = \mathbf{Z}\mathbf{X}$。

误差协方差矩阵为 $\operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{V}$，其中 $\mathbf{V} = \operatorname{diag}(\mathbf{V}_1, \dots, \mathbf{V}_n)$ 为分块对角阵，第 $i$ 块为等相关矩阵（设组内相关系数为 $\rho_i$）：

$$
\mathbf{V}_i = (1 - \rho_i)\mathbf{I}_{n_i} + \rho_i \mathbf{1}_{n_i}\mathbf{1}_{n_i}'.
$$

### (1) OLS 与 GLS 估计量的方差比较

利用 Sherman-Morrison 公式求 $\mathbf{V}_i^{-1}$：

$$
\mathbf{V}_i^{-1} = \frac{1}{1 - \rho_i}\left(\mathbf{I}_{n_i} - \frac{\rho_i}{1 + (n_i - 1)\rho_i}\mathbf{1}_{n_i}\mathbf{1}_{n_i}'\right).
$$

注意到 $\mathbf{1}_{n_i}$ 是 $\mathbf{V}_i$ 和 $\mathbf{V}_i^{-1}$ 的特征向量：

$$
\mathbf{V}_i\mathbf{1}_{n_i} = \big[1 + (n_i - 1)\rho_i\big]\mathbf{1}_{n_i}, \qquad \mathbf{V}_i^{-1}\mathbf{1}_{n_i} = \frac{1}{1 + (n_i - 1)\rho_i}\mathbf{1}_{n_i}.
$$

记 $c_i = 1 + (n_i - 1)\rho_i > 0$，则：

1. **GLS 估计及其方差**：
   $$
   \tilde{\mathbf{X}}'\mathbf{V}^{-1}\tilde{\mathbf{X}} = \sum_{i=1}^n \frac{n_i}{c_i}\mathbf{X}_i\mathbf{X}_i', \qquad \tilde{\mathbf{X}}'\mathbf{V}^{-1}\mathbf{Y} = \sum_{i=1}^n \frac{n_i}{c_i}\mathbf{X}_i\bar{Y}_i,
   $$
   故
   $$
   \hat{\boldsymbol{\beta}}_{\text{GLS}} = \left(\sum_{i=1}^n \frac{n_i}{1 + (n_i - 1)\rho_i}\mathbf{X}_i\mathbf{X}_i'\right)^{-1}\left(\sum_{i=1}^n \frac{n_i}{1 + (n_i - 1)\rho_i}\mathbf{X}_i\bar{Y}_i\right),
   $$
   其协方差矩阵为
   $$
   \operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{GLS}}) = \sigma^2\left(\sum_{i=1}^n \frac{n_i}{1 + (n_i - 1)\rho_i}\mathbf{X}_i\mathbf{X}_i'\right)^{-1}.
   $$

2. **OLS 估计及其方差**：
   $$
   \hat{\boldsymbol{\beta}}_{\text{LS}} = \left(\sum_{i=1}^n n_i\mathbf{X}_i\mathbf{X}_i'\right)^{-1}\left(\sum_{i=1}^n n_i\mathbf{X}_i\bar{Y}_i\right),
   $$
   由于 $\tilde{\mathbf{X}}'\mathbf{V}\tilde{\mathbf{X}} = \sum_{i=1}^n n_i c_i \mathbf{X}_i\mathbf{X}_i'$，其协方差矩阵为
   $$
   \operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{LS}}) = \sigma^2\left(\sum_{i=1}^n n_i\mathbf{X}_i\mathbf{X}_i'\right)^{-1}\left(\sum_{i=1}^n n_i[1 + (n_i - 1)\rho_i]\mathbf{X}_i\mathbf{X}_i'\right)\left(\sum_{i=1}^n n_i\mathbf{X}_i\mathbf{X}_i'\right)^{-1}.
   $$

由广义 Gauss-Markov 定理（Theorem 4.16），恒有

$$
\operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{GLS}}) \preceq \operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{LS}}).
$$

### (2) OLS 与 GLS 估计完全相等的条件

由不变子空间定理（Theorem 4.17），$\hat{\boldsymbol{\beta}}_{\text{LS}} = \hat{\boldsymbol{\beta}}_{\text{GLS}}$ a.s. 的充要条件是 $\mathcal{M}(\tilde{\mathbf{X}})$ 为 $\mathbf{V}$ 的不变子空间，即存在 $p \times p$ 矩阵 $\mathbf{B}$ 使得 $\mathbf{V}\tilde{\mathbf{X}} = \tilde{\mathbf{X}}\mathbf{B}$。

由于 $\mathbf{V}\tilde{\mathbf{X}} = \mathbf{V}\mathbf{Z}\mathbf{X} = \mathbf{Z}\mathbf{C}\mathbf{X}$（其中 $\mathbf{C} = \operatorname{diag}(c_1, \dots, c_n)$，$c_i = 1 + (n_i - 1)\rho_i$），上述条件等价于：

$$
\mathcal{M}(\mathbf{C}\mathbf{X}) \subseteq \mathcal{M}(\mathbf{X}) \quad (\text{即 } \mathcal{M}(\mathbf{X}) \text{ 是 } \mathbf{C} \text{ 的不变子空间}).
$$

特别地，以下是最常见且实用的**充分条件**：

1. **各组 $c_i = 1 + (n_i - 1)\rho_i$ 全相等**（此时 $\mathbf{C} = c\mathbf{I}_n$，显然满足 $\mathbf{C}\mathbf{X} = c\mathbf{X}$）。具体包含两种重要特例：
   - **平衡设计且同相关系数**：$n_1 = n_2 = \dots = n_n = r$ 且 $\rho_1 = \dots = \rho_n = \rho$（参见下一题 4.7.5(3)）；
   - **独立误差**：所有 $\rho_i = 0$（退化为普通最小二乘）。
2. 当 $n = p$（即 $\mathbf{X}$ 为满秩方阵，饱和模型）时，任意可逆 $\mathbf{C}$ 都满足 $\mathcal{M}(\mathbf{C}\mathbf{X}) = \mathbb{R}^p = \mathcal{M}(\mathbf{X})$，此时 OLS 与 GLS 亦恒等。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 2 题（教材第 133–134 页）
