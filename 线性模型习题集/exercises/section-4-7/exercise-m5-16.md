---
title: "习题 M5.16　广义最小二乘分块模型中 H₀: β₂ = 0 的假设检验与分布"
short_title: M5.16 广义最小二乘分块模型的假设检验
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

考虑分块广义线性回归模型

$$
\mathbf{y} = \mathbf{X}_1\boldsymbol{\beta}_1 + \mathbf{X}_2\boldsymbol{\beta}_2 + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{V}),
$$

其中 $\mathbf{X} = (\mathbf{X}_1, \mathbf{X}_2) \in \mathbb{R}^{n \times p}$ 列满秩，$\boldsymbol{\beta}_2 \in \mathbb{R}^{p_2}$，$\mathbf{V} > \mathbf{0}$ 为已知正定矩阵。假设 $\sigma^2$ 与 $\mathbf{V}$ **均已知**，推导检验零假设

$$
H_0: \boldsymbol{\beta}_2 = \mathbf{0} \quad \longleftrightarrow \quad H_1: \boldsymbol{\beta}_2 \neq \mathbf{0}
$$

的合适检验统计量，并给出该统计量在零假设 $H_0$ 与备择假设 $H_1$ 下的精确分布。（同时补充说明当 $\sigma^2$ 未知时的 $F$ 检验形式。）

## 答案与解析

::::{dropdown} 查看参考答案与解析

（**勘误提示**：Montgomery 官方解答手册第 68 页误用了忽略 $\mathbf{V}$ 的普通最小二乘 $F$ 统计量，且未利用 $\sigma^2$ 已知的条件。下面给出基于广义最小二乘白化变换的严格精确推导。）

### 第一步：白化变换将 GLS 模型化为标准正态模型

因为 $\mathbf{V} > \mathbf{0}$，令 $\tilde{\mathbf{y}} = \mathbf{V}^{-1/2}\mathbf{y}$，$\tilde{\mathbf{X}}_1 = \mathbf{V}^{-1/2}\mathbf{X}_1$，$\tilde{\mathbf{X}}_2 = \mathbf{V}^{-1/2}\mathbf{X}_2$，$\tilde{\mathbf{X}} = (\tilde{\mathbf{X}}_1, \tilde{\mathbf{X}}_2)$，$\tilde{\boldsymbol{\varepsilon}} = \mathbf{V}^{-1/2}\boldsymbol{\varepsilon}$，则原模型等价转化为标准正态线性模型：

$$
\tilde{\mathbf{y}} = \tilde{\mathbf{X}}_1\boldsymbol{\beta}_1 + \tilde{\mathbf{X}}_2\boldsymbol{\beta}_2 + \tilde{\boldsymbol{\varepsilon}}, \qquad \tilde{\boldsymbol{\varepsilon}} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n).
$$

在全模型下，广义最小二乘估计为 $\hat{\boldsymbol{\beta}}_{\text{GLS}} = (\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\mathbf{y} = (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\tilde{\mathbf{y}}$。

记 $\mathbf{K}' = (\mathbf{0}_{p_2 \times (p - p_2)},\ \mathbf{I}_{p_2})$，则 $H_0: \boldsymbol{\beta}_2 = \mathbf{0}$ 等价于 $\mathbf{K}'\boldsymbol{\beta} = \mathbf{0}$，且 $\mathbf{K}'\hat{\boldsymbol{\beta}}_{\text{GLS}} = \hat{\boldsymbol{\beta}}_{2,\text{GLS}}$。

由分块矩阵求逆公式（令 $\mathbf{N}_{\tilde{\mathbf{X}}_1} = \mathbf{I}_n - \tilde{\mathbf{X}}_1(\tilde{\mathbf{X}}_1'\tilde{\mathbf{X}}_1)^{-1}\tilde{\mathbf{X}}_1'$）：

$$
\hat{\boldsymbol{\beta}}_{2,\text{GLS}} \sim N_{p_2}\!\Big(\boldsymbol{\beta}_2,\ \sigma^2 \mathbf{K}'(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{K}\Big) = N_{p_2}\!\Big(\boldsymbol{\beta}_2,\ \sigma^2 (\tilde{\mathbf{X}}_2'\mathbf{N}_{\tilde{\mathbf{X}}_1}\tilde{\mathbf{X}}_2)^{-1}\Big).
$$

### 第二步：$\sigma^2$ 与 $\mathbf{V}$ 均已知时的精确 $\chi^2$ 检验统计量

构造加权残差平方和之差（额外平方和）：

$$
\begin{aligned}
Q &= \text{SS}_{\text{GLS}, H_0} - \text{SS}_{\text{GLS}} \\
&= \hat{\boldsymbol{\beta}}_{2,\text{GLS}}'\big[\mathbf{K}'(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{K}\big]^{-1}\hat{\boldsymbol{\beta}}_{2,\text{GLS}} \\
&= \hat{\boldsymbol{\beta}}_{2,\text{GLS}}'\big(\tilde{\mathbf{X}}_2'\mathbf{N}_{\tilde{\mathbf{X}}_1}\tilde{\mathbf{X}}_2\big)\hat{\boldsymbol{\beta}}_{2,\text{GLS}}.
\end{aligned}
$$

因为 $\sigma^2$ **已知**，直接除以 $\sigma^2$ 即得最优（似然比）检验统计量：

$$
\chi_0^2 = \frac{Q}{\sigma^2} = \frac{1}{\sigma^2}\hat{\boldsymbol{\beta}}_{2,\text{GLS}}'\big[\mathbf{K}'(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{K}\big]^{-1}\hat{\boldsymbol{\beta}}_{2,\text{GLS}}.
$$

其精确分布为：
- **在零假设 $H_0: \boldsymbol{\beta}_2 = \mathbf{0}$ 下**：$\chi_0^2 \sim \chi^2_{p_2}$（自由度为 $p_2$ 的中心卡方分布），水平 $\alpha$ 拒绝域为 $\chi_0^2 > \chi^2_{\alpha,\, p_2}$；
- **在备择假设 $H_1: \boldsymbol{\beta}_2 \neq \mathbf{0}$ 下**：$\chi_0^2 \sim \chi^2_{p_2}(\lambda)$（非中心卡方分布），非中心参数为
  $$
  \lambda = \frac{1}{\sigma^2}\boldsymbol{\beta}_2'\big[\mathbf{K}'(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{K}\big]^{-1}\boldsymbol{\beta}_2 = \frac{1}{\sigma^2}\boldsymbol{\beta}_2'(\tilde{\mathbf{X}}_2'\mathbf{N}_{\tilde{\mathbf{X}}_1}\tilde{\mathbf{X}}_2)\boldsymbol{\beta}_2 > 0.
  $$

### 第三步（补充）：若 $\sigma^2$ 未知但 $\mathbf{V}$ 已知时的 $F$ 检验

若 $\sigma^2$ 未知，则用广义最小二乘无偏方差估计（见下一题 M5.17）

$$
\hat{\sigma}_{\text{GLS}}^2 = \frac{\text{SS}_{\text{GLS}}}{n - p} = \frac{\mathbf{y}'\big[\mathbf{V}^{-1} - \mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\big]\mathbf{y}}{n - p}
$$

替代 $\sigma^2$，构造 $F$ 统计量：

$$
F_0 = \frac{Q / p_2}{\hat{\sigma}_{\text{GLS}}^2}.
$$

在 $H_0$ 下 $F_0 \sim F(p_2, n - p)$；在 $H_1$ 下 $F_0 \sim F(p_2, n - p; \lambda)$（非中心参数 $\lambda$ 同上）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 5.16 题（教材第 213 页，解答手册第 68 页，已按 GLS 与已知 $\sigma^2$ 严格订正）
