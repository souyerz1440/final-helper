---
title: 习题 M3.35　分块矩阵求逆推导单系数方差 Var(β̂_j) 的残差投影表达
short_title: M3.35 单回归系数方差的残差投影表达
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

在列满秩多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{I}_n$ 中，设 $\mathbf{x}_j$ 为设计矩阵 $\mathbf{X}$ 的第 $j$ 列，而 $\mathbf{X}_{-j}$ 为删去第 $j$ 列后剩余的矩阵。证明第 $j$ 个回归系数最小二乘估计量 $\hat{\beta}_j$ 的方差为：

$$
\operatorname{Var}(\hat{\beta}_j) = \sigma^2\Big[\mathbf{x}_j'\mathbf{x}_j - \mathbf{x}_j'\mathbf{X}_{-j}(\mathbf{X}_{-j}'\mathbf{X}_{-j})^{-1}\mathbf{X}_{-j}'\mathbf{x}_j\Big]^{-1}.
$$

（注：原教材印刷时误将“第 $j$ 列”写成了“第 $j$ 行”且漏掉了指数 $-1$，此处已对照官方解答手册第 25 页及 Wu & Wu 第 4.4.3 节练习第 2 题修正为准确陈述。）

## 答案与解析

::::{dropdown} 查看参考答案与解析

不失一般性（通过重排列顺序），将设计矩阵 $\mathbf{X}$ 分块写为 $\mathbf{X} = (\mathbf{X}_{-j},\ \mathbf{x}_j)$，相应参数分块为 $\boldsymbol{\beta} = (\boldsymbol{\beta}_{-j}',\ \beta_j)'$。

于是信息矩阵为：

$$
\mathbf{X}'\mathbf{X} = \begin{pmatrix} \mathbf{X}_{-j}'\mathbf{X}_{-j} & \mathbf{X}_{-j}'\mathbf{x}_j \\ \mathbf{x}_j'\mathbf{X}_{-j} & \mathbf{x}_j'\mathbf{x}_j \end{pmatrix}.
$$

回忆分块矩阵求逆公式：若 $\mathbf{M} = \begin{pmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{pmatrix}$ 中 $\mathbf{A}$ 可逆，则 $\mathbf{M}^{-1}$ 的右下角分块为 Schur 补的逆 $(\mathbf{D} - \mathbf{C}\mathbf{A}^{-1}\mathbf{B})^{-1}$。

此处 $\mathbf{A} = \mathbf{X}_{-j}'\mathbf{X}_{-j}$，$\mathbf{B} = \mathbf{X}_{-j}'\mathbf{x}_j$，$\mathbf{C} = \mathbf{x}_j'\mathbf{X}_{-j}$，$\mathbf{D} = \mathbf{x}_j'\mathbf{x}_j$。因此，$(\mathbf{X}'\mathbf{X})^{-1}$ 对应 $\beta_j$ 的第 $j$ 个主对角元为：

$$
\big[(\mathbf{X}'\mathbf{X})^{-1}\big]_{jj} = \Big[\mathbf{x}_j'\mathbf{x}_j - \mathbf{x}_j'\mathbf{X}_{-j}(\mathbf{X}_{-j}'\mathbf{X}_{-j})^{-1}\mathbf{X}_{-j}'\mathbf{x}_j\Big]^{-1} = \big(\mathbf{x}_j'\mathbf{N}_{\mathbf{X}_{-j}}\mathbf{x}_j\big)^{-1},
$$

其中 $\mathbf{N}_{\mathbf{X}_{-j}} = \mathbf{I}_n - \mathbf{X}_{-j}(\mathbf{X}_{-j}'\mathbf{X}_{-j})^{-1}\mathbf{X}_{-j}'$。

因为 $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \sigma^2(\mathbf{X}'\mathbf{X})^{-1}$，读取第 $j$ 个主对角元即得：

$$
\operatorname{Var}(\hat{\beta}_j) = \sigma^2\Big[\mathbf{x}_j'\mathbf{x}_j - \mathbf{x}_j'\mathbf{X}_{-j}(\mathbf{X}_{-j}'\mathbf{X}_{-j})^{-1}\mathbf{X}_{-j}'\mathbf{x}_j\Big]^{-1} = \frac{\sigma^2}{\|\mathbf{N}_{\mathbf{X}_{-j}}\mathbf{x}_j\|^2}.
$$

**统计意义**：分母 $\|\mathbf{N}_{\mathbf{X}_{-j}}\mathbf{x}_j\|^2$ 正是将第 $j$ 个自变量 $\mathbf{x}_j$ 对其余所有自变量 $\mathbf{X}_{-j}$ 做回归后的**残差平方和**！当 $\mathbf{x}_j$ 与其余自变量高度共线性时，该残差平方和趋于 $0$，导致 $\operatorname{Var}(\hat{\beta}_j)$ 急剧膨胀（这正是方差膨胀因子 VIF 的来源，见 M3.39）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.35 题（教材第 132 页，解答手册第 25 页；亦见 Wu & Wu 第 4.4.3 节练习第 2 题）
