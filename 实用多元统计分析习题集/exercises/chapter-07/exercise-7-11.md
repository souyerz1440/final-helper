---
title: 习题 7.11　最小二乘、多元回归与诊断
short_title: 7.11 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

（多元多重回归的广义最小二乘估计。）设 $\mathbf{A}$ 为正定阵，故 $d_j^2(\mathbf{B}) = (\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j)'\mathbf{A}(\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j)$ 为观测 $\mathbf{y}_j$ 对它的回归 $\mathbf{B}'\mathbf{z}_j$ 的平方统计距离. 证明：对任意正定的 $\mathbf{A}$（$\mathbf{A}$ 包括 $\boldsymbol{\Sigma}^{-1}$ 和 $\mathbf{I}$），$\mathbf{B} = \hat{\mathbf{B}} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Y}$ 使平方统计距离之和 $\sum_{j = 1}^{n} d_{j}^{2}(\mathbf{B})$ 达到极小.

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

证明参照结论 7.10，将 $\boldsymbol{\Sigma}^{-1}$ 换成任意正定阵 $\mathbf{A}$。

注意 $(\mathbf{Y} - \mathbf{Z}\mathbf{B})'(\mathbf{Y} - \mathbf{Z}\mathbf{B}) = \sum_{j = 1}^{n} (\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j)(\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j)'$，利用迹的性质得

$$
\sum_{j = 1}^{n} d_j^{2}(\mathbf{B}) = \sum_{j = 1}^{n} (\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j)'\mathbf{A}(\mathbf{y}_j - \mathbf{B}'\mathbf{z}_j) = \operatorname{tr}\left[\mathbf{A}(\mathbf{Y} - \mathbf{Z}\mathbf{B})'(\mathbf{Y} - \mathbf{Z}\mathbf{B})\right].
$$

令 $\hat{\mathbf{B}} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Y}$，$\hat{\boldsymbol{\varepsilon}} = \mathbf{Y} - \mathbf{Z}\hat{\mathbf{B}}$。由于 $\mathbf{Z}'\hat{\boldsymbol{\varepsilon}} = \mathbf{0}$，交叉项为零，故

$$
\begin{aligned}
(\mathbf{Y} - \mathbf{Z}\mathbf{B})'(\mathbf{Y} - \mathbf{Z}\mathbf{B}) &= (\mathbf{Y} - \mathbf{Z}\hat{\mathbf{B}} + \mathbf{Z}\hat{\mathbf{B}} - \mathbf{Z}\mathbf{B})'(\mathbf{Y} - \mathbf{Z}\hat{\mathbf{B}} + \mathbf{Z}\hat{\mathbf{B}} - \mathbf{Z}\mathbf{B}) \\
&= \hat{\boldsymbol{\varepsilon}}'\hat{\boldsymbol{\varepsilon}} + (\hat{\mathbf{B}} - \mathbf{B})'\mathbf{Z}'\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B}).
\end{aligned}
$$

因此

$$
\sum_{j = 1}^{n} d_j^{2}(\mathbf{B}) = \operatorname{tr}\left(\mathbf{A}\hat{\boldsymbol{\varepsilon}}'\hat{\boldsymbol{\varepsilon}}\right) + \operatorname{tr}\left[\mathbf{A}(\hat{\mathbf{B}} - \mathbf{B})'\mathbf{Z}'\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B})\right].
$$

第一项与 $\mathbf{B}$ 的取值无关。对第二项利用迹的循环性质（结论 2A.12(c)），得

$$
\begin{aligned}
\operatorname{tr}\left[\mathbf{A}(\hat{\mathbf{B}} - \mathbf{B})'\mathbf{Z}'\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B})\right] &= \operatorname{tr}\left[\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B})\mathbf{A}(\hat{\mathbf{B}} - \mathbf{B})'\mathbf{Z}'\right] \\
&= \sum_{j = 1}^{n} \mathbf{c}_j'\mathbf{A}\mathbf{c}_j \geqslant 0,
\end{aligned}
$$

其中 $\mathbf{c}_j'$ 是矩阵 $\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B})$ 的第 $j$ 行。因为 $\mathbf{A}$ 正定，每项 $\mathbf{c}_j'\mathbf{A}\mathbf{c}_j \geqslant 0$，且当且仅当 $\mathbf{Z}(\hat{\mathbf{B}} - \mathbf{B}) = \mathbf{0}$ 时等号成立；当 $\mathbf{Z}$ 列满秩时即唯一地要求 $\mathbf{B} = \hat{\mathbf{B}}$。因此对任意正定阵 $\mathbf{A}$，使平方统计距离之和达到极小的最优选择均为 $\hat{\mathbf{B}} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Y}$。

**来源**　中文教材 PDF 第 339 页 · 英文教材 PDF 第 427 页 · 英文解答 PDF 第 145 页
