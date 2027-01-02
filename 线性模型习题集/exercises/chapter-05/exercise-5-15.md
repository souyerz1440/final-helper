---
title: 习题 5.10(15)　(1-α) 置信椭球与线性假设检验族的对偶等价性
short_title: 5.10(15) 置信椭球与假设检验族的等价性
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在正态线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$（$\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩，$\mathbf{A} \in \mathbb{R}^{q \times p}$ 行满秩）下，正文公式 (5.5.1) 给出了线性函数 $\mathbf{A}\boldsymbol{\beta}$ 的 $(1 - \alpha)$ 置信椭球：

$$
\text{CI} = \Big\{\boldsymbol{\theta} \in \mathbb{R}^q : (\boldsymbol{\theta} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\boldsymbol{\theta} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}}) \le q\hat{\sigma}^2 F_{1-\alpha}(q, n - p)\Big\},
$$

其中 $\hat{\sigma}^2 = \dfrac{\text{RSS}}{n - p}$。

证明：该置信椭球 $\text{CI}$ 与显著性水平为 $\alpha$ 的一族线性假设检验 $H_0(\mathbf{c}): \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\ (\mathbf{c} \in \mathbb{R}^q)$ 存在如下精确对偶等价关系：

$$
\mathbf{c} \in \text{CI} \iff \text{在显著性水平 } \alpha \text{ 下接受 } H_0(\mathbf{c}).
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

对任意给定的常数向量 $\mathbf{c} \in \mathbb{R}^q$，考虑检验一般线性假设

$$
H_0(\mathbf{c}): \mathbf{A}\boldsymbol{\beta} = \mathbf{c} \quad \longleftrightarrow \quad H_1(\mathbf{c}): \mathbf{A}\boldsymbol{\beta} \neq \mathbf{c}.
$$

由正文 Theorem 5.1，该假设的水平 $\alpha$ 似然比（$F$）检验统计量为：

$$
F(\mathbf{c}) = \frac{(\text{RSS}_{H_0(\mathbf{c})} - \text{RSS})/q}{\text{RSS}/(n - p)} = \frac{(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})}{q\hat{\sigma}^2}.
$$

当 $H_0(\mathbf{c})$ 成立时，$F(\mathbf{c}) \sim F(q, n - p)$。因此，显著性水平为 $\alpha$ 的检验的**接受域**（不拒绝 $H_0(\mathbf{c})$ 的条件）为：

$$
F(\mathbf{c}) \le F_{1-\alpha}(q, n - p).
$$

将 $F(\mathbf{c})$ 的表达式代入并两边同乘正数 $q\hat{\sigma}^2$（同时利用二次型的对称性 $(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}) = -(\mathbf{c} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}})$）：

$$
\begin{aligned}
\text{在水平 } \alpha \text{ 下接受 } H_0(\mathbf{c}) &\iff \frac{(\mathbf{c} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{c} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}})}{q\hat{\sigma}^2} \le F_{1-\alpha}(q, n - p) \\
&\iff (\mathbf{c} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{c} - \mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}}) \le q\hat{\sigma}^2 F_{1-\alpha}(q, n - p) \\
&\iff \mathbf{c} \in \text{CI}.
\end{aligned}
$$

此外，覆盖概率也自动匹配：对真实参数 $\boldsymbol{\beta}$，令 $\mathbf{c}_0 = \mathbf{A}\boldsymbol{\beta}$，有

$$
P_{\boldsymbol{\beta}}(\mathbf{A}\boldsymbol{\beta} \in \text{CI}) = P_{\boldsymbol{\beta}}\big(F(\mathbf{A}\boldsymbol{\beta}) \le F_{1-\alpha}(q, n - p)\big) = 1 - \alpha.
$$

由此证毕。这说明 $(1 - \alpha)$ 置信椭球 $\text{CI}$ 恰好就是所有在显著性水平 $\alpha$ 下**不会被 $F$ 检验拒绝**的参数值 $\mathbf{c}$ 的全体集合。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 15 题（教材第 220 页，已补全正文公式 (5.5.1)）
