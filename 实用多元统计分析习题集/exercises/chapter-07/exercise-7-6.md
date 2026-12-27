---
title: 习题 7.6　最小二乘、多元回归与诊断
short_title: 7.6 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

(Z'Z 的广义逆.) 矩阵 (Z'Z)⁻ 称为 (Z'Z) 的广义逆, 若 Z'Z(Z'Z)⁻ Z'Z = Z'Z. 设 $r_{1} + 1 = \text{秩}(Z)$ , 并设 $\lambda_{1} \geqslant \lambda_{2} \geqslant \cdots \geqslant \lambda_{r_{1} + 1} > 0$ 为 Z'Z 的非零特征根, 对应的特征向量为 $e_{1}, e_{2}, \cdots, e_{r_{1} + 1}$ .

(a) 证明

$$
(\mathbf{Z}'\mathbf{Z})^{-} = \sum_{i = 1}^{r_1 + 1} \lambda_i^{-1} \mathbf{e}_i \mathbf{e}_i'
$$

（b）最小化平方误差 $(\mathbf{y}-\mathbf{Z}\boldsymbol{\beta})'(\mathbf{y}-\mathbf{Z}\boldsymbol{\beta})$ 的系数 $\hat{\boldsymbol{\beta}}$ 满足正规方程组 $(\mathbf{Z}'\mathbf{Z})\hat{\boldsymbol{\beta}}=\mathbf{Z}'\mathbf{y}$ 。证明：对任意 $\hat{\boldsymbol{\beta}}$ ，若 $\mathbf{Z}\hat{\boldsymbol{\beta}}$ 为 $\mathbf{y}$ 到 $\mathbf{Z}$ 的列空间的投影，则 $\hat{\boldsymbol{\beta}}$ 满足正规方程组。

(c) 证明 $\mathbf{Z}\hat{\boldsymbol{\beta}} = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}$ 为 $\mathbf{y}$ 到 $\mathbf{Z}$ 的列空间的投影.

(d) 直接验证 $\hat{\boldsymbol{\beta}}=(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}$ 为正规方程 $(\mathbf{Z}'\mathbf{Z})[(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}]=\mathbf{Z}'\mathbf{y}$ 的一个解.

提示：(b) 若 $\mathbf{Z}\hat{\boldsymbol{\beta}}$ 为投影，则 $\mathbf{y}-\mathbf{Z}\hat{\boldsymbol{\beta}}$ 垂直于 $\mathbf{Z}$ 的列。(d) $(\mathbf{Z}'\mathbf{Z})(\lambda_{i}^{-1}\mathbf{e}_{i}) = \mathbf{e}_{i}, i \leqslant r_{1} + 1$，及 $0 = \mathbf{e}_{i}'(\mathbf{Z}'\mathbf{Z})\mathbf{e}_{i}, i > r_{1} + 1$。因此 $(\mathbf{Z}'\mathbf{Z})(\lambda_{i}^{-1}\mathbf{e}_{i})\mathbf{e}_{i}'\mathbf{Z}' = \mathbf{e}_{i}\mathbf{e}_{i}'\mathbf{Z}'$。由于当 $i > r_{1} + 1$ 时 $\mathbf{e}_{i}'\mathbf{Z}' = \mathbf{0}'$，对 $i$ 求和得到

$$
\begin{aligned}
(\mathbf{Z}'\mathbf{Z})(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}' &= \mathbf{Z}'\mathbf{Z}\left(\sum_{i = 1}^{r_1 + 1} \lambda_i^{-1} \mathbf{e}_i \mathbf{e}_i'\right)\mathbf{Z}' \\
&= \left(\sum_{i = 1}^{r_1 + 1} \mathbf{e}_i \mathbf{e}_i'\right)\mathbf{Z}' = \left(\sum_{i = 1}^{r + 1} \mathbf{e}_i \mathbf{e}_i'\right)\mathbf{Z}' = \mathbf{I}\mathbf{Z}' = \mathbf{Z}'
\end{aligned}
$$

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

**（a）** 首先验证 $\boldsymbol{\Lambda}^{-} = \operatorname{diag}(\lambda_{1}^{-1}, \ldots, \lambda_{r_{1}+1}^{-1}, 0, \ldots, 0)$ 是 $\boldsymbol{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_{r_1+1}, 0, \dots, 0)$ 的广义逆，因为

$$
\boldsymbol{\Lambda} \boldsymbol{\Lambda}^{-} = \begin{bmatrix} \mathbf{I}_{r_1 + 1} & \mathbf{0} \\ \mathbf{0} & \mathbf{0} \end{bmatrix}, \quad \text{从而} \quad \boldsymbol{\Lambda} \boldsymbol{\Lambda}^{-} \boldsymbol{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_{r_1+1}, 0, \dots, 0) = \boldsymbol{\Lambda}.
$$

设 $\mathbf{P} = [\mathbf{e}_1, \dots, \mathbf{e}_{r+1}]$ 为由 $\mathbf{Z}'\mathbf{Z}$ 的全部标准正交特征向量组成的正交阵，则

$$
\mathbf{Z}'\mathbf{Z} = \sum_{i = 1}^{r+1} \lambda_i \mathbf{e}_i \mathbf{e}_i' = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}', \qquad (\mathbf{Z}'\mathbf{Z})^{-} = \sum_{i = 1}^{r_1 + 1} \lambda_i^{-1} \mathbf{e}_i \mathbf{e}_i' = \mathbf{P}\boldsymbol{\Lambda}^{-}\mathbf{P}'.
$$

结合 $\mathbf{P}\mathbf{P}' = \mathbf{P}'\mathbf{P} = \mathbf{I}_{r+1}$，可验证满足广义逆的定义关系：

$$
\begin{aligned}
(\mathbf{Z}'\mathbf{Z}) (\mathbf{Z}'\mathbf{Z})^{-} (\mathbf{Z}'\mathbf{Z}) &= \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}' (\mathbf{P}\boldsymbol{\Lambda}^{-}\mathbf{P}') \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}' \\
&= \mathbf{P}\boldsymbol{\Lambda}\boldsymbol{\Lambda}^{-}\boldsymbol{\Lambda}\mathbf{P}' \\
&= \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}' = \mathbf{Z}'\mathbf{Z}.
\end{aligned}
$$

**（b）** 按提示，若 $\mathbf{Z}\hat{\boldsymbol{\beta}}$ 为 $\mathbf{y}$ 到 $\mathbf{Z}$ 的列空间的投影，则残差 $\mathbf{y} - \mathbf{Z}\hat{\boldsymbol{\beta}}$ 与 $\mathbf{Z}$ 的每一列正交，即 $\mathbf{Z}'(\mathbf{y} - \mathbf{Z}\hat{\boldsymbol{\beta}}) = \mathbf{0}$，从而 $\mathbf{Z}'\mathbf{Z}\hat{\boldsymbol{\beta}} = \mathbf{Z}'\mathbf{y}$。

**（c）** 对 $i = 1, 2, \ldots, r_{1} + 1$ 考察向量 $\mathbf{q}_{i} = \lambda_{i}^{-1/2} \mathbf{Z}\mathbf{e}_{i}$。因为 $\mathbf{q}_i'\mathbf{q}_k = (\lambda_i \lambda_k)^{-1/2} \mathbf{e}_i'(\mathbf{Z}'\mathbf{Z})\mathbf{e}_k = \delta_{ik}$，故 $\{\mathbf{q}_1, \dots, \mathbf{q}_{r_1+1}\}$ 是 $r_1 + 1$ 个两两正交的单位向量，它们位于 $\mathbf{Z}$ 的列空间中且个数等于 $\operatorname{rank}(\mathbf{Z}) = r_1 + 1$，因而张成 $\mathbf{Z}$ 的列空间。又

$$
\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}' = \mathbf{Z}\left(\sum_{i = 1}^{r_1 + 1} \lambda_i^{-1} \mathbf{e}_i \mathbf{e}_i'\right)\mathbf{Z}' = \sum_{i = 1}^{r_1 + 1} \mathbf{q}_i \mathbf{q}_i'.
$$

按结论 2A.2 和定义 2A.12，$\mathbf{y}$ 在 $\mathbf{Z}$ 的列空间上的正交投影为

$$
\sum_{i = 1}^{r_1 + 1} (\mathbf{q}_i'\mathbf{y})\mathbf{q}_i = \sum_{i = 1}^{r_1 + 1} \mathbf{q}_i(\mathbf{q}_i'\mathbf{y}) = \left(\sum_{i = 1}^{r_1 + 1} \mathbf{q}_i \mathbf{q}_i'\right)\mathbf{y} = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}.
$$

**（d）** 依题目提示，已证 $(\mathbf{Z}'\mathbf{Z})(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}' = \mathbf{Z}'$。两端右乘 $\mathbf{y}$，直接得到

$$
(\mathbf{Z}'\mathbf{Z})\left[(\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}\right] = \mathbf{Z}'\mathbf{y},
$$

故 $\hat{\boldsymbol{\beta}} = (\mathbf{Z}'\mathbf{Z})^{-}\mathbf{Z}'\mathbf{y}$ 是正规方程组的一个解。

**来源**　中文教材 PDF 第 338 页 · 英文教材 PDF 第 426 页 · 英文解答 PDF 第 141 页
