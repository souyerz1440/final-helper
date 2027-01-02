---
title: 习题 5.10(25)　未来观测值的一致预测带（PCB）构造
short_title: 5.10(25) 未来观测值的一致预测带（PCB）
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑含截距项的正态线性回归模型 $\mathbf{Y} = \mathbf{1}_n\alpha + \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$（其中设计矩阵 $\mathbf{W} = (\mathbf{1}_n, \mathbf{X}) \in \mathbb{R}^{n \times (p+1)}$ 列满秩，$\boldsymbol{\beta} \in \mathbb{R}^p$，记参数总维数为 $q = p + 1$）。记 $Z(\mathbf{x}) = \alpha + \mathbf{x}'\boldsymbol{\beta} + \varepsilon_{\text{new}}$ 为在任意自变量点 $\mathbf{x} \in \mathbb{R}^p$ 处的未来新观测值（$\varepsilon_{\text{new}} \sim N(0, \sigma^2)$ 与旧样本独立）。

参考正文公式 (5.8.7) 中用 Scheffé 方法构造的回归函数一致置信带：

$$
\left[\mathbf{w}'\hat{\boldsymbol{\theta}} \pm \sqrt{q F_{1-\alpha_0}(q, n - q)}\,\hat{\sigma}\sqrt{\mathbf{w}'(\mathbf{W}'\mathbf{W})^{-1}\mathbf{w}}\right], \qquad \mathbf{w} = (1, \mathbf{x}')',
$$

试讨论并构造未来观测值 $Z(\mathbf{x})$ 的一致预测带（PCB），使其满足

$$
P\big(Z(\mathbf{x}) \in \text{PCB}(\mathbf{x}) \text{ 对所有 } \mathbf{x} \in \mathbb{R}^p \text{ 成立}\big) \ge 1 - \alpha_0.
$$

（注：为避免与截距 $\alpha$ 混淆，此处将显著性水平记作 $\alpha_0$。）

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 关键辨析：无限个独立未来观测 vs. 单一或有限 $m$ 个未来观测

首先需要明确区分“对所有 $\mathbf{x} \in \mathbb{R}^p$ 同时预测”在概率论上的精确含义：

- **情形 A（若对每个 $\mathbf{x} \in \mathbb{R}^p$ 都对应彼此独立的无穷多个新误差 $\varepsilon_{\text{new}}(\mathbf{x})$）**：
  由于无穷多个独立同分布 $N(0, \sigma^2)$ 随机变量的上确界 $\sup_{\mathbf{x} \in \mathbb{R}^p} |\varepsilon_{\text{new}}(\mathbf{x})| = +\infty$ a.s.，任何有限宽度的带都不可能以正概率同时覆盖无穷多个独立新观测！因此，实际统计文献中所谓的“一致预测带（Simultaneous Prediction Band）”是指以下两种严谨可行的构造之一：

### 2. 构造一：有限 $m$ 个未来观测的 Scheffé 型同时预测带（或针对未知个数的保守界）

设我们在任意 $m$ 个（事先或事后任意选取的）自变量点 $\mathbf{x}_1^*, \dots, \mathbf{x}_m^* \in \mathbb{R}^p$ 处观察到独立的新观测 $Z_j = \mathbf{w}_j^{*'}\boldsymbol{\theta} + \varepsilon_j^*$（$\mathbf{w}_j^* = (1, \mathbf{x}_j^{*'})'$，$\boldsymbol{\theta} = (\alpha, \boldsymbol{\beta}')'$，$j=1,\dots,m$）。记预测误差向量 $\mathbf{d} = (Z_1 - \hat{Z}_1, \dots, Z_m - \hat{Z}_m)'$，则：

$$
\mathbf{d} \sim N_m\!\left(\mathbf{0},\ \sigma^2\big(\mathbf{I}_m + \mathbf{W}_* (\mathbf{W}'\mathbf{W})^{-1}\mathbf{W}_*'\big)\right),
$$

且 $\mathbf{d}$ 与 $\hat{\sigma}^2 = \dfrac{\text{RSS}}{n - q}$ 相互独立。记 $\mathbf{V}_* = \mathbf{I}_m + \mathbf{W}_*(\mathbf{W}'\mathbf{W})^{-1}\mathbf{W}_*'$，则 $\dfrac{\mathbf{d}'\mathbf{V}_*^{-1}\mathbf{d}}{m\hat{\sigma}^2} \sim F(m, n - q)$。

由与 Scheffé 定理（Theorem 5.8）完全相同的 Cauchy-Schwarz 论证，对一切 $\mathbf{h} \in \mathbb{R}^m$ 同时有：

$$
P\left(\frac{|\mathbf{h}'\mathbf{d}|}{\hat{\sigma}\sqrt{\mathbf{h}'\mathbf{V}_*\mathbf{h}}} \le \sqrt{m F_{1-\alpha_0}(m, n - q)},\ \forall\,\mathbf{h} \in \mathbb{R}^m\right) = 1 - \alpha_0.
$$

特别取 $\mathbf{h} = \mathbf{e}_j\ (j=1,\dots,m)$，立即得到 $m$ 个未来观测的**同时 $(1 - \alpha_0)$ 预测区间**：

$$
\hat{Z}(\mathbf{x}_j^*) \pm \sqrt{m F_{1-\alpha_0}(m, n - q)}\,\hat{\sigma}\sqrt{1 + \mathbf{w}_j^{*'}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{w}_j^*}, \qquad j = 1, \dots, m.
$$

### 3. 构造二：单次未来观测在任意（最坏/数据驱动）点 $\mathbf{x} \in \mathbb{R}^p$ 处的一致预测带（Working-Hotelling-Scheffé 联合界）

若考虑一个未来观测 $Z(\mathbf{x}) = \mathbf{w}'\boldsymbol{\theta} + \varepsilon_{\text{new}}$（单一新误差 $\varepsilon_{\text{new}} \sim N(0, \sigma^2)$），要求预测带对**任意选取的 $\mathbf{x} \in \mathbb{R}^p$**（即使 $\mathbf{x}$ 在看到旧样本后任意挑选）均保证覆盖概率 $\ge 1 - \alpha_0$：

考虑增广向量 $\mathbf{u} = \begin{pmatrix} \hat{\boldsymbol{\theta}} - \boldsymbol{\theta} \\ -\varepsilon_{\text{new}} \end{pmatrix} \in \mathbb{R}^{q+1}$，其分布为

$$
\mathbf{u} \sim N_{q+1}\!\left(\mathbf{0},\ \sigma^2 \begin{pmatrix} (\mathbf{W}'\mathbf{W})^{-1} & \mathbf{0} \\ \mathbf{0}' & 1 \end{pmatrix}\right) \triangleq N_{q+1}(\mathbf{0}, \sigma^2 \mathbf{G}),
$$

且 $\mathbf{u}$ 与 $\hat{\sigma}^2 = \dfrac{\text{RSS}}{n - q}$ 独立！

注意到对任意 $\mathbf{x} \in \mathbb{R}^p$，预测误差恰好是 $\mathbf{u}$ 的线性函数：令 $\tilde{\mathbf{w}} = \begin{pmatrix} \mathbf{w} \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ \mathbf{x} \\ 1 \end{pmatrix} \in \mathbb{R}^{q+1}$，则

$$
\hat{Z}(\mathbf{x}) - Z(\mathbf{x}) = \mathbf{w}'(\hat{\boldsymbol{\theta}} - \boldsymbol{\theta}) - \varepsilon_{\text{new}} = \tilde{\mathbf{w}}'\mathbf{u},
$$

其标准化方差因子为

$$
\tilde{\mathbf{w}}'\mathbf{G}\tilde{\mathbf{w}} = \mathbf{w}'(\mathbf{W}'\mathbf{W})^{-1}\mathbf{w} + 1.
$$

因为 $\dfrac{\mathbf{u}'\mathbf{G}^{-1}\mathbf{u}}{(q+1)\hat{\sigma}^2} \sim F(q + 1,\ n - q)$，对 $\mathbf{u}$ 应用 Scheffé 方法（Theorem 5.8，维数为 $q + 1 = p + 2$）：

$$
P\left(\sup_{\tilde{\mathbf{w}} \in \mathbb{R}^{q+1}} \frac{|\tilde{\mathbf{w}}'\mathbf{u}|}{\hat{\sigma}\sqrt{\tilde{\mathbf{w}}'\mathbf{G}\tilde{\mathbf{w}}}} \le \sqrt{(q + 1)F_{1-\alpha_0}(q + 1,\ n - q)}\right) = 1 - \alpha_0.
$$

将 $\tilde{\mathbf{w}} = (1, \mathbf{x}', 1)'$ 限制在子集 $\{\tilde{\mathbf{w}} : \mathbf{x} \in \mathbb{R}^p\}$ 上，立得覆盖概率 $\ge 1 - \alpha_0$ 的**一致预测带（PCB）**：

$$
\text{PCB}(\mathbf{x}) = \left[\mathbf{w}'\hat{\boldsymbol{\theta}} \pm \sqrt{(p + 2)F_{1-\alpha_0}(p + 2,\ n - p - 1)}\,\hat{\sigma}\sqrt{1 + \mathbf{w}'(\mathbf{W}'\mathbf{W})^{-1}\mathbf{w}}\right], \qquad \forall\,\mathbf{x} \in \mathbb{R}^p.
$$

（也可用 Bonferroni 拆分法：以 $1 - \alpha_1$ 构造回归面的一致置信带 (5.8.7)，以 $1 - \alpha_2$ 覆盖 $|\varepsilon_{\text{new}}|$（$\alpha_1 + \alpha_2 = \alpha_0$），得到 $\mathbf{w}'\hat{\boldsymbol{\theta}} \pm \hat{\sigma}\Big[\sqrt{(p+1)F_{1-\alpha_1}(p+1, n-p-1)}\sqrt{\mathbf{w}'(\mathbf{W}'\mathbf{W})^{-1}\mathbf{w}} + t_{1-\alpha_2/2}(n-p-1)\Big]$。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 25 题（教材第 221 页，已补全正文公式 (5.8.7)）
