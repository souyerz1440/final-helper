---
title: 习题 7.1　一元线性回归的最小二乘估计与残差计算
short_title: 7.1 一元线性回归的最小二乘估计与残差计算
---

[第 7 章题目目录](../chapter-07.md)

## 题目

已知数据

| $z_1$ | 10 | 5 | 7 | 19 | 11 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| y | 15 | 9 | 3 | 25 | 7 | 13 |

拟合线性回归模型 $Y_{j}=\beta_{0}+\beta_{1}z_{j1}+\varepsilon_{j}, j=1,2,\cdots,6$ 。具体说，计算出最小二乘估计 $\hat{\beta}$ ，拟合的响应值 $\hat{y}$ ，残差 $\hat{\varepsilon}$ ，以及残差平方和 $\hat{\varepsilon}'\hat{\varepsilon}$ 。

## 答案与解析

::::{dropdown} 查看参考答案与解析

含截距模型的最小二乘斜率为 $\sum (z_{i}-\bar{z})(y_{i}-\bar{y})/\sum (z_{i}-\bar{z})^{2}=1.26667$。由 $\hat{\beta}_{0}=\bar{y}-\hat{\beta}_{1}\bar{z}$ 得截距 $-0.66667$。

| 序号 | 自变量 | 响应 | 拟合值 | 残差 |
| --- | --- | --- | --- | --- |
| 1 | 10 | 15 | 12 | 3 |
| 2 | 5 | 9 | 5.66667 | 3.33333 |
| 3 | 7 | 3 | 8.2 | $-5.2$ |
| 4 | 19 | 25 | 23.4 | 1.6 |
| 5 | 11 | 7 | 13.2667 | $-6.26667$ |
| 6 | 8 | 13 | 9.46667 | 3.53333 |

残差平方和为 $\sum e_{i}^{2}=101.467$。代回正规方程可验证 $\sum e_{i}=\sum z_{i}e_{i}=0$。

$$
\hat{\boldsymbol{\beta}} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{y} = \frac{1}{120}\begin{bmatrix} 120 & -10 \\ -10 & 1 \end{bmatrix}\begin{bmatrix} 72 \\ 872 \end{bmatrix} = \frac{1}{15}\begin{bmatrix} -10 \\ 19 \end{bmatrix} = \begin{bmatrix} -0.667 \\ 1.267 \end{bmatrix}
$$

$$
\hat{\mathbf{y}} = \mathbf{Z}\hat{\boldsymbol{\beta}} = \frac{1}{15}\begin{bmatrix} 180 \\ 85 \\ 123 \\ 351 \\ 199 \\ 142 \end{bmatrix} = \begin{bmatrix} 12.000 \\ 5.667 \\ 8.200 \\ 23.400 \\ 13.267 \\ 9.467 \end{bmatrix}, \quad \hat{\boldsymbol{\varepsilon}} = \mathbf{y} - \hat{\mathbf{y}} = \begin{bmatrix} 15 \\ 9 \\ 3 \\ 25 \\ 7 \\ 13 \end{bmatrix} - \begin{bmatrix} 12.000 \\ 5.667 \\ 8.200 \\ 23.400 \\ 13.267 \\ 9.467 \end{bmatrix} = \begin{bmatrix} 3.000 \\ 3.333 \\ -5.200 \\ 1.600 \\ -6.267 \\ 3.533 \end{bmatrix}
$$

残差平方和为 $\hat{\boldsymbol{\varepsilon}}'\hat{\boldsymbol{\varepsilon}} = 101.467$。

拟合方程为 $\hat{y} = -0.667 + 1.267z_{1}$。

::::

**来源**　中文教材 PDF 第 337 页 · 英文教材 PDF 第 425 页 · 英文解答 PDF 第 140 页
