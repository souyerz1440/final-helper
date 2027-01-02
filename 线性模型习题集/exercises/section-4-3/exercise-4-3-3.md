---
title: 习题 4.3.4(3)　无约束与约束估计量的均方误差（MSE）比较
short_title: 4.3.4(3) 无约束与约束估计量的 MSE 比较
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

在列满秩线性回归模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2\mathbf{I}_n)$ 下，考虑线性约束 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$（$\mathbf{A} \in \mathbb{R}^{q \times p}$ 行满秩，注意此处**不假定**真实参数 $\boldsymbol{\beta}$ 必然满足该约束）。由正文公式 (4.3.3)，约束最小二乘估计为

$$
\hat{\boldsymbol{\beta}}_R = \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}).
$$

对任意非零向量 $\mathbf{x} \in \mathbb{R}^p$ 及线性参数函数 $\mathbf{x}'\boldsymbol{\beta}$：

1. 计算无约束估计 $\mathbf{x}'\hat{\boldsymbol{\beta}}_{\text{LS}}$ 的均方误差 $\text{MSE}_1 = \mathbb{E}(\mathbf{x}'\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{x}'\boldsymbol{\beta})^2$ 与约束估计 $\mathbf{x}'\hat{\boldsymbol{\beta}}_R$ 的均方误差 $\text{MSE}_2 = \mathbb{E}(\mathbf{x}'\hat{\boldsymbol{\beta}}_R - \mathbf{x}'\boldsymbol{\beta})^2$；
2. 在均方误差意义下比较这两个估计量的优劣，并给出 $\text{MSE}_2 \le \text{MSE}_1$ 的充要条件。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 计算 $\text{MSE}_1$ 与 $\text{MSE}_2$

记 $\mathbf{Q} = \mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'$，以及向量 $\mathbf{g} = \mathbf{Q}^{-1/2}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x} \in \mathbb{R}^q$ 和偏差标准化向量 $\boldsymbol{\delta} = \mathbf{Q}^{-1/2}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c}) \in \mathbb{R}^q$。

1. **无约束估计的均方误差 $\text{MSE}_1$**：
   由于 $\mathbf{x}'\hat{\boldsymbol{\beta}}_{\text{LS}}$ 是 $\mathbf{x}'\boldsymbol{\beta}$ 的无偏估计，其均方误差等于方差：
   $$
   \text{MSE}_1 = \operatorname{Var}(\mathbf{x}'\hat{\boldsymbol{\beta}}_{\text{LS}}) = \sigma^2 \mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x}.
   $$

2. **约束估计的均方误差 $\text{MSE}_2$**：
   利用均方误差的“方差 + 偏差平方”分解：
   $$
   \text{MSE}_2 = \operatorname{Var}(\mathbf{x}'\hat{\boldsymbol{\beta}}_R) + \big[\mathbb{E}(\mathbf{x}'\hat{\boldsymbol{\beta}}_R) - \mathbf{x}'\boldsymbol{\beta}\big]^2.
   $$
   由 Theorem 4.11：
   - **方差项**：
     $$
     \begin{aligned}
     \operatorname{Var}(\mathbf{x}'\hat{\boldsymbol{\beta}}_R) &= \sigma^2\Big\{\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x} - \mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x}\Big\} \\
     &= \sigma^2\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x} - \sigma^2\|\mathbf{g}\|^2.
     \end{aligned}
     $$
   - **偏差项**：
     $$
     \mathbb{E}(\mathbf{x}'\hat{\boldsymbol{\beta}}_R) - \mathbf{x}'\boldsymbol{\beta} = -\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c}) = -\mathbf{g}'\boldsymbol{\delta}.
     $$

   合并两项得：
   $$
   \text{MSE}_2 = \sigma^2\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x} - \sigma^2\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x} + \Big[\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c})\Big]^2,
   $$
   即紧凑地写为
   $$
   \text{MSE}_2 = \text{MSE}_1 - \sigma^2\|\mathbf{g}\|^2 + (\mathbf{g}'\boldsymbol{\delta})^2.
   $$

### (2) 两种估计量的 MSE 比较

作差得：

$$
\text{MSE}_1 - \text{MSE}_2 = \sigma^2\|\mathbf{g}\|^2 - (\mathbf{g}'\boldsymbol{\delta})^2.
$$

1. **对固定的 $\mathbf{x}$**：
   $\text{MSE}_2 \le \text{MSE}_1$ 的充要条件为
   $$
   (\mathbf{g}'\boldsymbol{\delta})^2 \le \sigma^2\|\mathbf{g}\|^2,
   $$
   即
   $$
   \Big[\mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c})\Big]^2 \le \sigma^2 \mathbf{x}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{x}.
   $$
   - 当约束正确（$\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$，即 $\boldsymbol{\delta} = \mathbf{0}$）时，恒有 $\text{MSE}_2 \le \text{MSE}_1$（严格缩减方差且无偏）。
   - 当约束略有偏差（$\mathbf{A}\boldsymbol{\beta} \neq \mathbf{c}$ 但偏差较小）时，只要偏差平方小于方差缩减量，$\hat{\boldsymbol{\beta}}_R$ 在 MSE 上仍优于 $\hat{\boldsymbol{\beta}}_{\text{LS}}$；但若约束严重偏离真值，则偏差项主导，无约束估计 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 更优。

2. **对一切 $\mathbf{x} \in \mathbb{R}^p$ 一致更优（即矩阵均方误差 $\operatorname{MSE}(\hat{\boldsymbol{\beta}}_R) \preceq \operatorname{MSE}(\hat{\boldsymbol{\beta}}_{\text{LS}})$）的充要条件**：
   由 Cauchy-Schwarz 不等式，
   $$
   \sup_{\mathbf{g} \neq \mathbf{0}} \frac{(\mathbf{g}'\boldsymbol{\delta})^2}{\|\mathbf{g}\|^2} = \|\boldsymbol{\delta}\|^2 = (\mathbf{A}\boldsymbol{\beta} - \mathbf{c})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c}).
   $$
   因此，$\text{MSE}_2 \le \text{MSE}_1$ 对**所有** $\mathbf{x} \in \mathbb{R}^p$ 均成立的充要条件（Toro-Vizcarrondo & Wallace 条件）为：
   $$
   \lambda \triangleq \frac{(\mathbf{A}\boldsymbol{\beta} - \mathbf{c})'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c})}{\sigma^2} \le 1.
   $$
   （注意：该量 $\lambda$ 恰好是第 5 章检验 $H_0: \mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 时 $F$ 统计量的非中心参数 $\delta_A^2$！这亦与 2024 秋期末 A 卷第 2 题 (3) 中分块模型的 MSE 比较条件完全一致。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 3 题（教材第 105 页，已补全正文公式 (4.3.3)）
