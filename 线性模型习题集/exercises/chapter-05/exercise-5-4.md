---
title: 习题 5.10(4)　自变量尺度变换下 F 检验统计量的不变性
short_title: 5.10(4) 自变量尺度变换下 F 统计量的不变性
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在正态线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$ 中，考虑检验零假设 $H_0: \boldsymbol{\beta} = \mathbf{0}$（或其部分分量、线性函数为零）。现在对模型做如下等价的尺度变换：令 $\tilde{\boldsymbol{\beta}} = c\boldsymbol{\beta}$ 与 $\tilde{\mathbf{X}} = \dfrac{1}{c}\mathbf{X}$（$c \neq 0$ 为常数），使得 $\mathbf{X}\boldsymbol{\beta} = \tilde{\mathbf{X}}\tilde{\boldsymbol{\beta}}$。即使取非常小的正数 $c$（例如使缩放后的参数 $\tilde{\boldsymbol{\beta}}$ 在数量级上小至 $10^{-5}$ 甚至更小），再检验新假设 $\tilde{H}_0: \tilde{\boldsymbol{\beta}} = \mathbf{0}$。

请问：$H_0$ 与 $\tilde{H}_0$ 对应的 $F$ 检验统计量是否相同？为什么？

## 答案与解析

::::{dropdown} 查看参考答案与解析

**答案：完全相同。**

### 证明与解释

1. **从残差平方和与子空间角度（最直观）**：
   对于任意非零常数 $c$，$\tilde{\mathbf{X}} = \frac{1}{c}\mathbf{X}$ 与 $\mathbf{X}$ 张成完全相同的列空间：
   $$
   \mathcal{M}(\tilde{\mathbf{X}}) = \mathcal{M}(\mathbf{X}).
   $$
   因此正交投影矩阵完全不变：
   $$
   \mathbf{P}_{\tilde{\mathbf{X}}} = \tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}' = \left(\frac{1}{c}\mathbf{X}\right)\left(\frac{1}{c^2}\mathbf{X}'\mathbf{X}\right)^{-1}\left(\frac{1}{c}\mathbf{X}'\right) = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' = \mathbf{P}_{\mathbf{X}},
   $$
   从而无约束残差平方和不变：$\widetilde{\text{RSS}} = \mathbf{Y}'(\mathbf{I}_n - \mathbf{P}_{\tilde{\mathbf{X}}})\mathbf{Y} = \mathbf{Y}'(\mathbf{I}_n - \mathbf{P}_{\mathbf{X}})\mathbf{Y} = \text{RSS}$。
   同样，零假设 $\tilde{H}_0: \tilde{\boldsymbol{\beta}} = \mathbf{0}$ 与 $H_0: \boldsymbol{\beta} = \mathbf{0}$ 定义了完全相同的约束模型 $\mathbf{Y} = \boldsymbol{\varepsilon}$（对一般线性假设 $\mathbf{A}\boldsymbol{\beta} = \mathbf{0} \iff \mathbf{A}\tilde{\boldsymbol{\beta}} = \mathbf{0}$ 亦然），故 $\widetilde{\text{RSS}}_{\tilde{H}_0} = \text{RSS}_{H_0}$。
   因此 $F$ 统计量
   $$
   \tilde{F} = \frac{(\widetilde{\text{RSS}}_{\tilde{H}_0} - \widetilde{\text{RSS}})/q}{\widetilde{\text{RSS}}/(n - p)} = \frac{(\text{RSS}_{H_0} - \text{RSS})/q}{\text{RSS}/(n - p)} = F
   $$
   完全不变！

2. **从估计量与标准误的比值角度**：
   直接计算变换后的估计量与协方差矩阵：
   $$
   \hat{\tilde{\boldsymbol{\beta}}} = (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{Y} = c\,\hat{\boldsymbol{\beta}}, \qquad (\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1} = c^2 (\mathbf{X}'\mathbf{X})^{-1}.
   $$
   代入二次型形式的 $F$ 统计量（对一般 $\mathbf{A}\boldsymbol{\beta} = \mathbf{0}$）：
   $$
   \tilde{F} = \frac{(\mathbf{A}\hat{\tilde{\boldsymbol{\beta}}})'\big[\mathbf{A}(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\tilde{\boldsymbol{\beta}}})}{q\hat{\sigma}^2} = \frac{(c\,\mathbf{A}\hat{\boldsymbol{\beta}})'\big[c^2\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(c\,\mathbf{A}\hat{\boldsymbol{\beta}})}{q\hat{\sigma}^2} = F.
   $$
   尺度因子 $c^2$ 在分子和分母中精确抵消！

**统计启示**：
- 虽然缩小 $c$ 会把回归系数 $\tilde{\boldsymbol{\beta}} = c\boldsymbol{\beta}$ 的数值压得极小（比如 $10^{-5}$），但与此同时其估计标准误也按完全相同的比例 $c$ 缩小了；
- $F$ 统计量衡量的是无量纲的**信噪比**（$\hat{\tilde{\boldsymbol{\beta}}}$ 相对于其标准误的大小），具有**尺度不变性**（改变自变量的度量单位，如将“米”改为“千米”，不会影响显著性检验的结果）；
- 这也提醒我们：**不能仅凭回归系数估计值的绝对数值很小就断定该变量不显著！**

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 4 题（教材第 218 页）
