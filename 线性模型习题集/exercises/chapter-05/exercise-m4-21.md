---
title: 习题 M4.21　失拟检验中 E(MS_PE) 与 E(MS_LOF) 的理论推导
short_title: M4.21 失拟检验中纯误差与失拟均方的期望
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑一元线性回归模型的失拟检验（Lack-of-Fit Test）：设有 $m$ 个互不相同的自变量水平 $x_1, x_2, \dots, x_m$，在每个水平 $x_i$ 处独立重复观测 $n_i$ 次（总样本量 $n = \sum_{i=1}^m n_i > m > 2$），观测值为 $y_{ij} = \mathbb{E}(y_i) + \varepsilon_{ij}\ (j=1,\dots,n_i;\ i=1,\dots,m)$，其中 $\mathbb{E}(\varepsilon_{ij})=0,\ \operatorname{Var}(\varepsilon_{ij})=\sigma^2$ 且误差互不相关。记各水平样本均值为 $\bar{y}_i = \dfrac{1}{n_i}\sum_{j=1}^{n_i} y_{ij}$，纯误差均方为 $\text{MS}_{\text{PE}} = \dfrac{\text{SS}_{\text{PE}}}{n - m}$，失拟均方为 $\text{MS}_{\text{LOF}} = \dfrac{\text{SS}_{\text{LOF}}}{m - 2}$。

试推导 $\mathbb{E}(\text{MS}_{\text{PE}})$ 与 $\mathbb{E}(\text{MS}_{\text{LOF}})$，并说明由此为何用 $F_0 = \dfrac{\text{MS}_{\text{LOF}}}{\text{MS}_{\text{PE}}}$ 检验线性性。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 推导 $\mathbb{E}(\text{MS}_{\text{PE}}) = \sigma^2$

纯误差平方和定义为 $\text{SS}_{\text{PE}} = \sum_{i=1}^m \sum_{j=1}^{n_i} (y_{ij} - \bar{y}_i)^2$。

对每个固定的水平 $i$，令 $\mu_i = \mathbb{E}(y_i)$，则 $y_{ij} - \bar{y}_i = \varepsilon_{ij} - \bar{\varepsilon}_i$，与真实回归函数 $\mu_i$ **完全无关**！于是：

$$
\mathbb{E}\left[\sum_{j=1}^{n_i} (y_{ij} - \bar{y}_i)^2\right] = \mathbb{E}\left[\sum_{j=1}^{n_i} (\varepsilon_{ij} - \bar{\varepsilon}_i)^2\right] = \sum_{j=1}^{n_i}\mathbb{E}(\varepsilon_{ij}^2) - n_i\mathbb{E}(\bar{\varepsilon}_i^2) = n_i\sigma^2 - n_i\cdot\frac{\sigma^2}{n_i} = (n_i - 1)\sigma^2.
$$

对所有 $i = 1, \dots, m$ 求和：

$$
\mathbb{E}(\text{SS}_{\text{PE}}) = \sum_{i=1}^m (n_i - 1)\sigma^2 = (n - m)\sigma^2.
$$

因此，**无论线性模型是否正确**，纯误差均方始终是 $\sigma^2$ 的无偏估计：

$$
\mathbb{E}(\text{MS}_{\text{PE}}) = \frac{\mathbb{E}(\text{SS}_{\text{PE}})}{n - m} = \sigma^2.
$$

### 2. 推导 $\mathbb{E}(\text{MS}_{\text{LOF}})$

记全体观测向量 $\mathbf{y} \in \mathbb{R}^n$，其真实期望向量为 $\boldsymbol{\mu} = \mathbb{E}(\mathbf{y}) = (\mu_1\mathbf{1}_{n_1}', \dots, \mu_m\mathbf{1}_{n_m}')'$。记一元线性回归的设计矩阵为 $\mathbf{X} \in \mathbb{R}^{n \times 2}$，帽子矩阵为 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$。

总残差平方和为 $\text{SS}_{\text{Res}} = \mathbf{y}'(\mathbf{I}_n - \mathbf{H})\mathbf{y}$。由二次型期望公式 $\mathbb{E}(\mathbf{y}'\mathbf{A}\mathbf{y}) = \sigma^2\operatorname{tr}(\mathbf{A}) + \boldsymbol{\mu}'\mathbf{A}\boldsymbol{\mu}$，并利用 $\operatorname{tr}(\mathbf{I}_n - \mathbf{H}) = n - 2$：

$$
\mathbb{E}(\text{SS}_{\text{Res}}) = (n - 2)\sigma^2 + \boldsymbol{\mu}'(\mathbf{I}_n - \mathbf{H})\boldsymbol{\mu}.
$$

记 $\boldsymbol{\beta}^* = (\beta_0^*, \beta_1^*)' = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\boldsymbol{\mu}$ 为真实均值向量 $\boldsymbol{\mu}$ 在 $\mathcal{M}(\mathbf{X})$ 上的最佳线性逼近系数，则：

$$
\boldsymbol{\mu}'(\mathbf{I}_n - \mathbf{H})\boldsymbol{\mu} = \|\boldsymbol{\mu} - \mathbf{X}\boldsymbol{\beta}^*\|^2 = \sum_{i=1}^m n_i\big[\mathbb{E}(y_i) - (\beta_0^* + \beta_1^* x_i)\big]^2.
$$

由正交分解 $\text{SS}_{\text{LOF}} = \text{SS}_{\text{Res}} - \text{SS}_{\text{PE}}$，两式相减得：

$$
\mathbb{E}(\text{SS}_{\text{LOF}}) = \mathbb{E}(\text{SS}_{\text{Res}}) - \mathbb{E}(\text{SS}_{\text{PE}}) = (m - 2)\sigma^2 + \sum_{i=1}^m n_i\big[\mathbb{E}(y_i) - (\beta_0^* + \beta_1^* x_i)\big]^2.
$$

两边同除以自由度 $m - 2$，即得失拟均方的期望：

$$
\mathbb{E}(\text{MS}_{\text{LOF}}) = \sigma^2 + \frac{\displaystyle\sum_{i=1}^m n_i\big[\mathbb{E}(y_i) - (\beta_0^* + \beta_1^* x_i)\big]^2}{m - 2}.
$$

（**勘误提示**：Montgomery 官方解答手册第 47 页在求和号内漏掉了重复次数权重 $n_i$，此处已按矩阵二次型严格补全。）

### 3. 失拟 $F$ 检验的直观原理

- 若真实回归函数确实为直线（$H_0: \mathbb{E}(y_i) = \beta_0 + \beta_1 x_i$ 成立），则附加项为 $0$，$\mathbb{E}(\text{MS}_{\text{LOF}}) = \mathbb{E}(\text{MS}_{\text{PE}}) = \sigma^2$，此时 $F_0 = \dfrac{\text{MS}_{\text{LOF}}}{\text{MS}_{\text{PE}}}$ 在 $1$ 附近波动（正态下精确服从 $F(m-2, n-m)$）；
- 若真实回归函数非线性，则附加项严格为正，使得 $\mathbb{E}(\text{MS}_{\text{LOF}}) > \sigma^2 = \mathbb{E}(\text{MS}_{\text{PE}})$，$F_0$ 倾向于取较大值，从而通过右尾拒绝域 $F_0 > F_{\alpha,\, m-2,\, n-m}$ 检出模型失拟。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 4.21 题（教材第 174 页，解答手册第 46–47 页，已补全漏写的权重 $n_i$）
