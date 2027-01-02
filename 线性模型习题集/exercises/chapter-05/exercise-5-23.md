---
title: 习题 5.10(23)　正交设计下单个 F_j 与 R² 的关系及显著性悖论解释
short_title: 5.10(23) 正交设计下 F_j 与 R² 的关系及悖论解释
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑正态线性回归模型

$$
\mathbf{Y} = \mathbf{1}_n\beta_0 + \sum_{j=1}^{p-1} \mathbf{x}_j\beta_j + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n),
$$

其中 $\mathbf{x}_j \in \mathbb{R}^n\ (j=1,\dots,p-1)$ 为非零列向量，且所有 $\mathbf{x}_1, \dots, \mathbf{x}_{p-1}$ 两两正交并且均与 $\mathbf{1}_n$ 正交（即 $\mathbf{x}_i'\mathbf{x}_j = 0\ (i\neq j)$ 且 $\mathbf{1}_n'\mathbf{x}_j = 0$）。

1. 求检验单个假设 $H_{j0}: \beta_j = 0$ 的 $F$ 统计量 $F_j\ (j = 1, \dots, p-1)$；
2. 证明复决定系数 $R^2$ 与各 $F_j$ 满足如下关系：
   $$
   R^2 = \frac{\sum_{j=1}^{p-1} F_j}{n - p + \sum_{j=1}^{p-1} F_j};
   $$
3. 结合上述结论（及一般非正交回归情形），解释为什么在实际应用中可能出现“对每个单独系数检验 $\beta_j = 0$ 均不显著，但整体复决定系数 $R^2$（或复相关系数 $R$）却非常高”的现象。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 求单个检验的 $F$ 统计量 $F_j$

记设计矩阵 $\mathbf{X} = (\mathbf{1}_n, \mathbf{x}_1, \dots, \mathbf{x}_{p-1})$。由于所有列两两正交，$\mathbf{X}'\mathbf{X}$ 为对角矩阵：

$$
\mathbf{X}'\mathbf{X} = \operatorname{diag}\big(n,\ \mathbf{x}_1'\mathbf{x}_1,\ \dots,\ \mathbf{x}_{p-1}'\mathbf{x}_{p-1}\big).
$$

因此各系数的最小二乘估计彼此独立求解：

$$
\hat{\beta}_0 = \bar{Y}, \qquad \hat{\beta}_j = \frac{\mathbf{x}_j'\mathbf{Y}}{\mathbf{x}_j'\mathbf{x}_j}, \qquad j = 1, \dots, p-1.
$$

记全模型残差平方和 $\text{RSS} = \mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}$ 与无偏方差估计 $\hat{\sigma}^2 = \dfrac{\text{RSS}}{n - p}$。

对于检验 $H_{j0}: \beta_j = 0$（约束向量 $\mathbf{a}_j' = \mathbf{e}_{j+1}'$），有 $\mathbf{a}_j'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a}_j = (\mathbf{x}_j'\mathbf{x}_j)^{-1}$，从而约束残差平方和增量为：

$$
\text{RSS}_{H_{j0}} - \text{RSS} = \frac{\hat{\beta}_j^2}{(\mathbf{x}_j'\mathbf{x}_j)^{-1}} = (\mathbf{x}_j'\mathbf{x}_j)\hat{\beta}_j^2 = \frac{(\mathbf{x}_j'\mathbf{Y})^2}{\mathbf{x}_j'\mathbf{x}_j} = \mathbf{Y}'\mathbf{P}_{\mathbf{x}_j}\mathbf{Y}.
$$

因此检验 $H_{j0}: \beta_j = 0$ 的 $F$ 统计量为：

$$
F_j = \frac{(\mathbf{x}_j'\mathbf{x}_j)\hat{\beta}_j^2}{\hat{\sigma}^2} = \frac{(\mathbf{x}_j'\mathbf{Y})^2 / (\mathbf{x}_j'\mathbf{x}_j)}{\text{RSS}/(n - p)} \stackrel{H_{j0}}{\sim} F(1, n - p).
$$

### (2) 证明 $R^2 = \dfrac{\sum_{j=1}^{p-1} F_j}{n - p + \sum_{j=1}^{p-1} F_j}$

因为 $\mathbf{1}_n, \mathbf{x}_1, \dots, \mathbf{x}_{p-1}$ 两两正交，投影矩阵满足正交可加分解：

$$
\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{1}_n} + \sum_{j=1}^{p-1}\mathbf{P}_{\mathbf{x}_j} \implies \mathbf{P}_{\mathbf{X}} - \mathbf{P}_{\mathbf{1}_n} = \sum_{j=1}^{p-1}\mathbf{P}_{\mathbf{x}_j}.
$$

因此回归平方和 $\text{SSR}$ 恰好分解为各单个变量贡献平方和之和：

$$
\text{SSR} = \mathbf{Y}'(\mathbf{P}_{\mathbf{X}} - \mathbf{P}_{\mathbf{1}_n})\mathbf{Y} = \sum_{j=1}^{p-1}\mathbf{Y}'\mathbf{P}_{\mathbf{x}_j}\mathbf{Y} = \sum_{j=1}^{p-1}(\mathbf{x}_j'\mathbf{x}_j)\hat{\beta}_j^2 = \hat{\sigma}^2 \sum_{j=1}^{p-1} F_j.
$$

又因为 $\text{RSS} = (n - p)\hat{\sigma}^2$，总平方和为 $\text{SST} = \text{SSR} + \text{RSS} = \hat{\sigma}^2\left(n - p + \sum_{j=1}^{p-1} F_j\right)$。

代入 $R^2 = \dfrac{\text{SSR}}{\text{SST}}$，上下消去 $\hat{\sigma}^2$ 即得：

$$
R^2 = \frac{\text{SSR}}{\text{SST}} = \frac{\hat{\sigma}^2 \sum_{j=1}^{p-1} F_j}{\hat{\sigma}^2\left(n - p + \sum_{j=1}^{p-1} F_j\right)} = \frac{\sum_{j=1}^{p-1} F_j}{n - p + \sum_{j=1}^{p-1} F_j}.
$$

证毕。

### (3) 解释“单个变量均不显著，但 $R^2$ 很高”的现象

在实际回归分析中，这一常见现象主要有两个深层原因：

1. **高维/大变量数累积效应（如本题 (2) 的正交情形）**：
   即使自变量完全正交，由公式 $R^2 = \dfrac{\sum_{j=1}^{p-1} F_j}{n - p + \sum_{j=1}^{p-1} F_j}$ 可见：如果自变量个数 $p - 1$ 很大（特别当 $p$ 接近样本量 $n$，即剩余自由度 $n - p$ 较小时），哪怕每一个单独的 $F_j$ 都小于临界值（例如每个 $F_j \approx 2$，均未通过 $\alpha=0.05$ 的单变量检验），它们的总和 $\sum_{j=1}^{p-1} F_j$ 也会变得远大于 $n - p$，从而把 $R^2$ 推高至接近 $1$！（极端情况：当 $p = n$ 时，$R^2 = 1$，纯属过拟合；或者当许多微弱有效变量叠加在一起时，联合效应显著但单个效应太弱而检不出。）
2. **多重共线性效应（实际非正交回归中最常见的原因）**：
   当自变量之间存在高度线性相关（多重共线性）时，某一个自变量 $x_j$ 的信息可以被其余自变量几乎完全替代，导致删去 $x_j$ 引起的额外残差平方和增量很小（或 $\operatorname{Var}(\hat{\beta}_j)$ 被方差膨胀因子 $\text{VIF}_j = \frac{1}{1 - R_j^2}$ 极大放大），使得每个单独的 $t_j$ 检验（$F_j = t_j^2$）都呈现不显著；但这些变量作为一个整体对 $Y$ 具有很强的联合解释力，因而整体 $R^2$ 和整体回归 $F$ 检验均非常高。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 23 题（教材第 221 页）
