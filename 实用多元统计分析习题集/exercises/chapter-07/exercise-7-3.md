---
title: 习题 7.3　最小二乘、多元回归与诊断
short_title: 7.3 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

（加权最小二乘估计量.）设

$$
\underset{(n \times 1)}{\mathbf{Y}} = \underset{(n \times (r + 1))}{\mathbf{Z}} \underset{((r + 1) \times 1)}{\boldsymbol{\beta}} + \underset{(n \times 1)}{\boldsymbol{\varepsilon}}
$$

其中 $E(\boldsymbol{\varepsilon}) = \mathbf{0}, E(\boldsymbol{\varepsilon}\boldsymbol{\varepsilon}') = \sigma^{2}\mathbf{V}, \mathbf{V}(n\times n)$ 为正定矩阵. 对满秩的 $\mathbf{Z}$, 证明: 加权最小二乘估计量为

$$
\hat{\boldsymbol{\beta}}_{w} = \left(\mathbf{Z}' \mathbf{V}^{-1} \mathbf{Z}\right)^{-1} \mathbf{Z}' \mathbf{V}^{-1} \mathbf{Y}
$$

若 $\sigma^2$ 未知，则其无偏估计量为 $(n - r - 1)^{-1} (\mathbf{Y} - \mathbf{Z}\hat{\boldsymbol{\beta}}_w)'\mathbf{V}^{-1}(\mathbf{Y} - \mathbf{Z}\hat{\boldsymbol{\beta}}_w)$.

提示：令 $\mathbf{Y}^{*} = \mathbf{V}^{-1/2}\mathbf{Y}, \mathbf{Z}^{*} = \mathbf{V}^{-1/2}\mathbf{Z}$，及 $\boldsymbol{\varepsilon}^{*} = \mathbf{V}^{-1/2}\boldsymbol{\varepsilon}$，则 $\mathbf{Y}^{*} = \mathbf{Z}^{*}\boldsymbol{\beta} + \boldsymbol{\varepsilon}^{*}$ 为经典线性回归形式，其中 $E(\boldsymbol{\varepsilon}^{*}) = \mathbf{0}, E(\boldsymbol{\varepsilon}^{*}\boldsymbol{\varepsilon}^{*\prime}) = \sigma^{2}\mathbf{I}$. 这样，$\hat{\boldsymbol{\beta}}_{w} = \hat{\boldsymbol{\beta}}^{*} = (\mathbf{Z}^{*\prime}\mathbf{Z}^{*})^{-1}\mathbf{Z}^{*\prime}\mathbf{Y}^{*}$.

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

按提示，因为 $\mathbf{V}$ 正定，存在对称正定矩阵 $\mathbf{V}^{-1/2}$ 满足 $\mathbf{V}^{-1/2}\mathbf{V}^{-1/2} = \mathbf{V}^{-1}$。在模型两端左乘 $\mathbf{V}^{-1/2}$，令 $\mathbf{Y}^{*} = \mathbf{V}^{-1/2}\mathbf{Y}$，$\mathbf{Z}^{*} = \mathbf{V}^{-1/2}\mathbf{Z}$，$\boldsymbol{\varepsilon}^{*} = \mathbf{V}^{-1/2}\boldsymbol{\varepsilon}$，则变换后的模型 $\mathbf{Y}^{*} = \mathbf{Z}^{*}\boldsymbol{\beta} + \boldsymbol{\varepsilon}^{*}$ 满足经典假设：
$$
E(\boldsymbol{\varepsilon}^{*}) = \mathbf{V}^{-1/2}E(\boldsymbol{\varepsilon}) = \mathbf{0}, \qquad E(\boldsymbol{\varepsilon}^{*}\boldsymbol{\varepsilon}^{*\prime}) = \mathbf{V}^{-1/2}(\sigma^2\mathbf{V})\mathbf{V}^{-1/2} = \sigma^2\mathbf{I}.
$$
且由于 $\mathbf{V}^{-1/2}$ 非奇异、$\mathbf{Z}$ 列满秩，$\mathbf{Z}^{*}$ 亦列满秩。

对变换后的模型求普通最小二乘估计量（即极小化 $(\mathbf{Y}^* - \mathbf{Z}^*\boldsymbol{\beta})'(\mathbf{Y}^* - \mathbf{Z}^*\boldsymbol{\beta}) = (\mathbf{Y} - \mathbf{Z}\boldsymbol{\beta})'\mathbf{V}^{-1}(\mathbf{Y} - \mathbf{Z}\boldsymbol{\beta})$），立得
$$
\hat{\boldsymbol{\beta}}_w = (\mathbf{Z}^{*\prime}\mathbf{Z}^{*})^{-1}\mathbf{Z}^{*\prime}\mathbf{Y}^{*} = (\mathbf{Z}'\mathbf{V}^{-1}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{V}^{-1}\mathbf{Y}.
$$

变换后模型的残差向量为 $\hat{\boldsymbol{\varepsilon}}^{*} = \mathbf{Y}^{*} - \mathbf{Z}^{*}\hat{\boldsymbol{\beta}}_w = \mathbf{V}^{-1/2}(\mathbf{Y} - \mathbf{Z}\hat{\boldsymbol{\beta}}_w)$。由经典线性回归结论 7.2，残差平方和满足 $E(\hat{\boldsymbol{\varepsilon}}^{*\prime}\hat{\boldsymbol{\varepsilon}}^{*}) = (n - r - 1)\sigma^2$（在正态假设下更有 $\hat{\boldsymbol{\varepsilon}}^{*\prime}\hat{\boldsymbol{\varepsilon}}^{*} / \sigma^2 \sim \chi^2_{n-r-1}$）。因此
$$
s_w^2 = \frac{1}{n - r - 1}\hat{\boldsymbol{\varepsilon}}^{*\prime}\hat{\boldsymbol{\varepsilon}}^{*} = \frac{1}{n - r - 1}(\mathbf{Y} - \mathbf{Z}\hat{\boldsymbol{\beta}}_w)'\mathbf{V}^{-1}(\mathbf{Y} - \mathbf{Z}\hat{\boldsymbol{\beta}}_w)
$$
是 $\sigma^2$ 的无偏估计量。

**来源**　中文教材 PDF 第 338 页 · 英文教材 PDF 第 425 页 · 英文解答 PDF 第 140 页
