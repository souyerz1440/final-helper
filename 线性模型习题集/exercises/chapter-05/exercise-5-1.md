---
title: 习题 5.10(1)　证明线性假设 F 检验与似然比检验的等价性
short_title: 5.10(1) 证明定理 5.1(iii)：F 检验与 LRT 等价
---

[第 5 章题目目录](../chapter-05.md)

## 题目

在正态线性回归模型（正文 (5.1.1)）：

$$
\mathbf{Y} = \mathbf{X}_{n \times p}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)
$$

（其中 $\mathbf{X}$ 列满秩）下，考虑检验一般线性假设（正文 (5.1.2)）：

$$
H_0: \mathbf{A}\boldsymbol{\beta} = \mathbf{c} \quad \longleftrightarrow \quad H_1: \mathbf{A}\boldsymbol{\beta} \neq \mathbf{c},
$$

其中 $\mathbf{A} \in \mathbb{R}^{q \times p}$ 行满秩（$\operatorname{rank}(\mathbf{A}) = q$）。记无约束残差平方和为 $\text{RSS}$，约束 $H_0$ 下的残差平方和为 $\text{RSS}_{H_0}$，正文公式 (5.1.4) 定义 $F$ 统计量为

$$
F = \frac{(\text{RSS}_{H_0} - \text{RSS})/q}{\text{RSS}/(n - p)}.
$$

请证明正文 **Theorem 5.1 (iii)**：检验统计量 $F$ 与假设 (5.1.2) 的似然比检验（LRT）统计量严格单调等价（至多相差一个单调变换）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

参数空间为 $\Omega = \{(\boldsymbol{\beta}, \sigma^2) : \boldsymbol{\beta} \in \mathbb{R}^p,\ \sigma^2 > 0\}$，零假设子空间为 $\Omega_0 = \{(\boldsymbol{\beta}, \sigma^2) \in \Omega : \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\}$。

似然函数为

$$
L(\boldsymbol{\beta}, \sigma^2) = (2\pi\sigma^2)^{-n/2}\exp\left\{-\frac{\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2}{2\sigma^2}\right\}.
$$

1. **全参数空间 $\Omega$ 上的极大似然值**：
   由习题 4.2.4(1)，无约束极大似然估计为 $\hat{\boldsymbol{\beta}}_{\text{LS}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$ 与 $\hat{\sigma}^2_{\text{MLE}} = \dfrac{\text{RSS}}{n}$。代入似然函数得：
   $$
   \sup_{\Omega} L(\boldsymbol{\beta}, \sigma^2) = \left(2\pi \cdot \frac{\text{RSS}}{n}\right)^{-n/2} e^{-n/2}.
   $$

2. **零假设子空间 $\Omega_0$ 上的极大似然值**：
   在约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 下，对任意固定 $\sigma^2 > 0$，极大化 $L(\boldsymbol{\beta}, \sigma^2)$ 等价于极小化 $\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2$，故约束极大似然估计为约束最小二乘估计 $\hat{\boldsymbol{\beta}}_{H_0} = \hat{\boldsymbol{\beta}}_R$，对应的最小残差平方和为 $\text{RSS}_{H_0}$。再对 $\sigma^2$ 求极大值，得 $\hat{\sigma}^2_{H_0,\text{MLE}} = \dfrac{\text{RSS}_{H_0}}{n}$。代入似然函数得：
   $$
   \sup_{\Omega_0} L(\boldsymbol{\beta}, \sigma^2) = \left(2\pi \cdot \frac{\text{RSS}_{H_0}}{n}\right)^{-n/2} e^{-n/2}.
   $$

3. **计算似然比统计量 $\Lambda$ 并与 $F$ 建立单调关系**：
   $$
   \Lambda = \frac{\sup_{\Omega_0} L(\boldsymbol{\beta}, \sigma^2)}{\sup_{\Omega} L(\boldsymbol{\beta}, \sigma^2)} = \left(\frac{\text{RSS}}{\text{RSS}_{H_0}}\right)^{n/2} = \left(1 + \frac{\text{RSS}_{H_0} - \text{RSS}}{\text{RSS}}\right)^{-n/2} = \left(1 + \frac{q}{n - p}F\right)^{-n/2}.
   $$

由于 $n > p$ 且 $q > 0$，函数 $h(F) = \left(1 + \dfrac{q}{n - p}F\right)^{-n/2}$ 在 $F \ge 0$ 上是严格单调递减函数。因此，似然比检验拒绝域 $\{\Lambda \le c_0\}$ 与 $F$ 检验拒绝域 $\{F \ge c_1\}$ 完全等价（其中 $c_1 = \dfrac{n-p}{q}(c_0^{-2/n} - 1)$）。

由此证明了 $F$ 检验正是正态线性模型下一般线性假设的似然比检验。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 1 题（教材第 218 页，已补全正文 Theorem 5.1）
