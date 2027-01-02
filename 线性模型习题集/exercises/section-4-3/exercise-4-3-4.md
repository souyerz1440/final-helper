---
title: 习题 4.3.4(4)　亏秩设计矩阵下约束估计定理 4.13 的证明
short_title: 4.3.4(4) 亏秩设计矩阵下定理 4.13 的证明
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

在正文 4.3.3 节中，考虑设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 未必列满秩的线性约束回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{I}_n),\ \mathbf{A}\boldsymbol{\beta} = \mathbf{c}$（假设约束相容且 $\boldsymbol{\beta}_0$ 为其任一特解）。令 $\boldsymbol{\gamma} = \boldsymbol{\beta} - \boldsymbol{\beta}_0$，则约束化为 $\mathbf{A}\boldsymbol{\gamma} = \mathbf{0}$，可参数化为 $\boldsymbol{\gamma} = \mathbf{Z}\boldsymbol{\eta}$，其中矩阵 $\mathbf{Z}$ 的列构成 $\mathcal{M}^{\perp}(\mathbf{A}')$ 的一组基。记 $\tilde{\mathbf{Y}} = \mathbf{Y} - \mathbf{X}\boldsymbol{\beta}_0 = \mathbf{X}\mathbf{Z}\boldsymbol{\eta} + \boldsymbol{\varepsilon}$，并定义正交投影阵 $\mathbf{P}_{\mathbf{X}\mathbf{Z}} = \mathbf{X}\mathbf{Z}(\mathbf{Z}'\mathbf{X}'\mathbf{X}\mathbf{Z})^-\mathbf{Z}'\mathbf{X}'$ 与 $\mathbf{N}_{\mathbf{X}\mathbf{Z}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}\mathbf{Z}}$，由此得约束拟合值与残差平方和（正文 (4.3.22)–(4.3.23)）：

$$
\mathbf{X}\hat{\boldsymbol{\beta}}_R = \mathbf{X}\boldsymbol{\beta}_0 + \mathbf{P}_{\mathbf{X}\mathbf{Z}}(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}_0), \qquad \text{RSS}_R = \|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}_R\|^2 = \tilde{\mathbf{Y}}'\mathbf{N}_{\mathbf{X}\mathbf{Z}}\tilde{\mathbf{Y}}.
$$

请证明正文 **Theorem 4.13**：在约束子空间 $\{\boldsymbol{\beta} : \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\}$ 上，

1. 估计量 $\mathbf{X}\hat{\boldsymbol{\beta}}_R$ 是 $\mathbf{X}\boldsymbol{\beta}$ 的无偏估计，且其协方差矩阵小于等于无约束估计 $\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}$ 的协方差矩阵；
2. $\mathbb{E}(\text{RSS}_R) = [n - \operatorname{rank}(\mathbf{X}\mathbf{Z})]\sigma^2$，从而 $\hat{\sigma}_R^2 = \dfrac{\text{RSS}_R}{n - \operatorname{rank}(\mathbf{X}\mathbf{Z})}$ 是 $\sigma^2$ 的无偏估计。

## 答案与解析

::::{dropdown} 查看参考答案与解析

在子空间 $\{\boldsymbol{\beta} : \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\}$ 上，存在 $\boldsymbol{\eta}$ 使得 $\boldsymbol{\beta} - \boldsymbol{\beta}_0 = \mathbf{Z}\boldsymbol{\eta}$，从而 $\tilde{\mathbf{Y}} = \mathbf{Y} - \mathbf{X}\boldsymbol{\beta}_0 = \mathbf{X}\mathbf{Z}\boldsymbol{\eta} + \boldsymbol{\varepsilon}$ 满足 $\mathbb{E}(\tilde{\mathbf{Y}}) = \mathbf{X}\mathbf{Z}\boldsymbol{\eta}$ 且 $\operatorname{Var}(\tilde{\mathbf{Y}}) = \sigma^2\mathbf{I}_n$。

### (1) 证明 $\mathbf{X}\hat{\boldsymbol{\beta}}_R$ 的无偏性与更小协方差矩阵

1. **无偏性**：
   利用投影矩阵性质 $\mathbf{P}_{\mathbf{X}\mathbf{Z}}(\mathbf{X}\mathbf{Z}) = \mathbf{X}\mathbf{Z}$，取期望得：
   $$
   \begin{aligned}
   \mathbb{E}(\mathbf{X}\hat{\boldsymbol{\beta}}_R) &= \mathbf{X}\boldsymbol{\beta}_0 + \mathbf{P}_{\mathbf{X}\mathbf{Z}}\mathbb{E}(\tilde{\mathbf{Y}}) \\
   &= \mathbf{X}\boldsymbol{\beta}_0 + \mathbf{P}_{\mathbf{X}\mathbf{Z}}\mathbf{X}\mathbf{Z}\boldsymbol{\eta} \\
   &= \mathbf{X}\boldsymbol{\beta}_0 + \mathbf{X}\mathbf{Z}\boldsymbol{\eta} = \mathbf{X}(\boldsymbol{\beta}_0 + \mathbf{Z}\boldsymbol{\eta}) = \mathbf{X}\boldsymbol{\beta}.
   \end{aligned}
   $$
   故 $\mathbf{X}\hat{\boldsymbol{\beta}}_R$ 是 $\mathbf{X}\boldsymbol{\beta}$ 的无偏估计。

2. **协方差矩阵比较**：
   由于 $\mathbf{X}\boldsymbol{\beta}_0$ 为非随机常数向量，且 $\mathbf{P}_{\mathbf{X}\mathbf{Z}}$ 对称幂等，有
   $$
   \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_R) = \operatorname{Var}(\mathbf{P}_{\mathbf{X}\mathbf{Z}}\mathbf{Y}) = \sigma^2 \mathbf{P}_{\mathbf{X}\mathbf{Z}}\mathbf{P}_{\mathbf{X}\mathbf{Z}}' = \sigma^2\mathbf{P}_{\mathbf{X}\mathbf{Z}}.
   $$
   另一方面，无约束拟合值 $\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}} = \mathbf{P}_{\mathbf{X}}\mathbf{Y}$ 的协方差矩阵为
   $$
   \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}) = \sigma^2\mathbf{P}_{\mathbf{X}}.
   $$
   因为列空间满足包含关系 $\mathcal{M}(\mathbf{X}\mathbf{Z}) \subseteq \mathcal{M}(\mathbf{X})$，两个正交投影阵满足 $\mathbf{P}_{\mathbf{X}}\mathbf{P}_{\mathbf{X}\mathbf{Z}} = \mathbf{P}_{\mathbf{X}\mathbf{Z}}\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{X}\mathbf{Z}}$，故差矩阵 $\mathbf{P}_{\mathbf{X}} - \mathbf{P}_{\mathbf{X}\mathbf{Z}}$ 也是对称幂等（从而半正定）矩阵：
   $$
   \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}}) - \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_R) = \sigma^2(\mathbf{P}_{\mathbf{X}} - \mathbf{P}_{\mathbf{X}\mathbf{Z}}) \succeq \mathbf{0}.
   $$
   因此 $\operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_R) \preceq \operatorname{Var}(\mathbf{X}\hat{\boldsymbol{\beta}}_{\text{LS}})$。

### (2) 证明 $\mathbb{E}(\text{RSS}_R) = [n - \operatorname{rank}(\mathbf{X}\mathbf{Z})]\sigma^2$

因为 $\mathbf{N}_{\mathbf{X}\mathbf{Z}}\mathbf{X}\mathbf{Z} = \mathbf{0}$，所以

$$
\mathbf{N}_{\mathbf{X}\mathbf{Z}}\tilde{\mathbf{Y}} = \mathbf{N}_{\mathbf{X}\mathbf{Z}}(\mathbf{X}\mathbf{Z}\boldsymbol{\eta} + \boldsymbol{\varepsilon}) = \mathbf{N}_{\mathbf{X}\mathbf{Z}}\boldsymbol{\varepsilon}.
$$

从而 $\text{RSS}_R = \tilde{\mathbf{Y}}'\mathbf{N}_{\mathbf{X}\mathbf{Z}}\tilde{\mathbf{Y}} = \boldsymbol{\varepsilon}'\mathbf{N}_{\mathbf{X}\mathbf{Z}}\boldsymbol{\varepsilon}$。

由于 $\mathbf{N}_{\mathbf{X}\mathbf{Z}} = \mathbf{I}_n - \mathbf{P}_{\mathbf{X}\mathbf{Z}}$ 对称幂等，其迹等于其秩：

$$
\operatorname{tr}(\mathbf{N}_{\mathbf{X}\mathbf{Z}}) = \operatorname{tr}(\mathbf{I}_n) - \operatorname{tr}(\mathbf{P}_{\mathbf{X}\mathbf{Z}}) = n - \operatorname{rank}(\mathbf{X}\mathbf{Z}).
$$

取期望即得：

$$
\mathbb{E}(\text{RSS}_R) = \mathbb{E}(\boldsymbol{\varepsilon}'\mathbf{N}_{\mathbf{X}\mathbf{Z}}\boldsymbol{\varepsilon}) = \sigma^2 \operatorname{tr}(\mathbf{N}_{\mathbf{X}\mathbf{Z}}) = [n - \operatorname{rank}(\mathbf{X}\mathbf{Z})]\sigma^2.
$$

故当 $n > \operatorname{rank}(\mathbf{X}\mathbf{Z})$ 时，$\hat{\sigma}_R^2 = \dfrac{\text{RSS}_R}{n - \operatorname{rank}(\mathbf{X}\mathbf{Z})}$ 是 $\sigma^2$ 的无偏估计。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 4 题（教材第 105 页，已补全正文 Theorem 4.13）
