---
title: 习题 4.7.5(3)　子抽样混合效应模型中协方差结构及 OLS = GLS 的证明
short_title: 4.7.5(3) 子抽样模型协方差与 OLS = GLS
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

（注：本题亦对应 Montgomery 第 5.19 题）

考虑如下子抽样模型（subsampling model）：

$$
Y_{ij} = \beta_0 + \beta_1 x_i + b_i + \varepsilon_{ij}, \qquad i = 1, 2, \dots, m,\quad j = 1, 2, \dots, r,
$$

其中 $m$ 为纸直升机个数，$r$ 为每架直升机重复测量飞行时间的次数，$Y_{ij}$ 为第 $i$ 架直升机第 $j$ 次飞行的飞行时间，$x_i$ 为第 $i$ 架直升机的翼长，$b_i$ 为与第 $i$ 架直升机相关的随机效应，$\varepsilon_{ij}$ 为第 $i$ 架直升机第 $j$ 次飞行的随机误差。假定 $b_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma_b^2)$，$\varepsilon_{ij} \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$，且 $\{b_i\}$ 与 $\{\varepsilon_{ij}\}$ 相互独立。总观测数为 $n = mr$。该模型的矩阵形式为

$$
\mathbf{Y} = \mathbf{Z}\mathbf{X}\boldsymbol{\beta} + \mathbf{Z}\mathbf{b} + \boldsymbol{\varepsilon},
$$

其中 $\mathbf{Z} = \mathbf{I}_m \otimes \mathbf{1}_r$ 为 $n \times m$ 示性矩阵，$\mathbf{X} = (\mathbf{1}_m, \mathbf{x})$ 为 $m \times 2$ 矩阵，$\mathbf{b} = (b_1, \dots, b_m)'$。

1. 证明 $\operatorname{Var}(\mathbf{Y}) = \sigma^2 \mathbf{I}_n + \sigma_b^2 \mathbf{Z}\mathbf{Z}'$；
2. 证明 $\boldsymbol{\beta}$ 的普通最小二乘（OLS）估计与广义最小二乘（GLS）估计完全相同。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 推导 $\operatorname{Var}(\mathbf{Y})$

由于 $\mathbf{Z}\mathbf{X}\boldsymbol{\beta}$ 为非随机常数向量，且 $\mathbf{b}$ 与 $\boldsymbol{\varepsilon}$ 相互独立，有

$$
\begin{aligned}
\operatorname{Var}(\mathbf{Y}) &= \operatorname{Var}(\mathbf{Z}\mathbf{b} + \boldsymbol{\varepsilon}) \\
&= \operatorname{Var}(\mathbf{Z}\mathbf{b}) + \operatorname{Var}(\boldsymbol{\varepsilon}) \\
&= \mathbf{Z}\operatorname{Var}(\mathbf{b})\mathbf{Z}' + \operatorname{Var}(\boldsymbol{\varepsilon}) \\
&= \mathbf{Z}(\sigma_b^2 \mathbf{I}_m)\mathbf{Z}' + \sigma^2 \mathbf{I}_n \\
&= \sigma^2 \mathbf{I}_n + \sigma_b^2 \mathbf{Z}\mathbf{Z}'.
\end{aligned}
$$

### (2) 证明 OLS 估计与 GLS 估计相同

记总设计矩阵为 $\tilde{\mathbf{X}} = \mathbf{Z}\mathbf{X}$，协方差矩阵为 $\boldsymbol{\Sigma} = \sigma^2 \mathbf{I}_n + \sigma_b^2 \mathbf{Z}\mathbf{Z}'$。

#### 方法一：利用不变子空间定理（Theorem 4.17，最简洁）

注意到 $\mathbf{Z}'\mathbf{Z} = (\mathbf{I}_m \otimes \mathbf{1}_r')(\mathbf{I}_m \otimes \mathbf{1}_r) = r \mathbf{I}_m$。直接将 $\boldsymbol{\Sigma}$ 作用到 $\tilde{\mathbf{X}} = \mathbf{Z}\mathbf{X}$ 上：

$$
\boldsymbol{\Sigma}\tilde{\mathbf{X}} = (\sigma^2 \mathbf{I}_n + \sigma_b^2 \mathbf{Z}\mathbf{Z}')\mathbf{Z}\mathbf{X} = \sigma^2 \mathbf{Z}\mathbf{X} + \sigma_b^2 \mathbf{Z}(\mathbf{Z}'\mathbf{Z})\mathbf{X} = (\sigma^2 + r\sigma_b^2)\mathbf{Z}\mathbf{X} = (\sigma^2 + r\sigma_b^2)\tilde{\mathbf{X}}.
$$

这表明 $\mathcal{M}(\tilde{\mathbf{X}})$ 是 $\boldsymbol{\Sigma}$ 的不变子空间（$\tilde{\mathbf{X}}$ 的每一列都是 $\boldsymbol{\Sigma}$ 对应于特征值 $\sigma^2 + r\sigma_b^2$ 的特征向量）。由 Theorem 4.17，立即得证 $\hat{\boldsymbol{\beta}}_{\text{GLS}} = \hat{\boldsymbol{\beta}}_{\text{LS}}$。

#### 方法二：直接求 $\boldsymbol{\Sigma}^{-1}$ 验证

利用 Woodbury（Sherman-Morrison-Woodbury）矩阵求逆公式：

$$
\boldsymbol{\Sigma}^{-1} = (\sigma^2 \mathbf{I}_n + \sigma_b^2 \mathbf{Z}\mathbf{Z}')^{-1} = \frac{1}{\sigma^2}\mathbf{I}_n - \frac{\sigma_b^2}{\sigma^2(\sigma^2 + r\sigma_b^2)}\mathbf{Z}\mathbf{Z}'.
$$

（可验证 $\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{-1} = \mathbf{I}_n + \left(\frac{\sigma_b^2}{\sigma^2} - \frac{\sigma_b^2}{\sigma^2 + r\sigma_b^2} - \frac{r\sigma_b^4}{\sigma^2(\sigma^2 + r\sigma_b^2)}\right)\mathbf{Z}\mathbf{Z}' = \mathbf{I}_n$。）

于是

$$
\tilde{\mathbf{X}}'\boldsymbol{\Sigma}^{-1} = \mathbf{X}'\mathbf{Z}'\left(\frac{1}{\sigma^2}\mathbf{I}_n - \frac{\sigma_b^2}{\sigma^2(\sigma^2 + r\sigma_b^2)}\mathbf{Z}\mathbf{Z}'\right) = \left(\frac{1}{\sigma^2} - \frac{r\sigma_b^2}{\sigma^2(\sigma^2 + r\sigma_b^2)}\right)\mathbf{X}'\mathbf{Z}' = \frac{1}{\sigma^2 + r\sigma_b^2}\tilde{\mathbf{X}}'.
$$

代入 GLS 公式，标量因子 $\dfrac{1}{\sigma^2 + r\sigma_b^2}$ 上下消去：

$$
\hat{\boldsymbol{\beta}}_{\text{GLS}} = (\tilde{\mathbf{X}}'\boldsymbol{\Sigma}^{-1}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\boldsymbol{\Sigma}^{-1}\mathbf{Y} = \left(\frac{1}{\sigma^2 + r\sigma_b^2}\tilde{\mathbf{X}}'\tilde{\mathbf{X}}\right)^{-1}\left(\frac{1}{\sigma^2 + r\sigma_b^2}\tilde{\mathbf{X}}'\mathbf{Y}\right) = (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{Y} = \hat{\boldsymbol{\beta}}_{\text{LS}}.
$$

**补充注记（对应 Montgomery 5.19(c)）**：尽管点估计 $\hat{\boldsymbol{\beta}}_{\text{LS}} = \hat{\boldsymbol{\beta}}_{\text{GLS}}$，但 $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = (\sigma^2 + r\sigma_b^2)(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}$，因此在检验 $\beta_1$ 时**不能**使用普通残差均方 $\text{MS}_{\text{Res}}$（它混杂了组内误差 $\sigma^2$），而应使用反映组间总方差 $\sigma^2 + r\sigma_b^2$ 的“架间误差均方”（即对 $m$ 个组均值 $\bar{Y}_i$ 回归的残差均方乘以 $r$，自由度为 $m - 2$）。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.7.5 节第 3 题（教材第 134 页；亦对应 Montgomery 第 5.19 题）
