---
title: 习题 7.9　单预测变量双响应的多元回归最小二乘拟合
short_title: 7.9 单预测变量双响应的多元回归最小二乘拟合
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑下面关于一个预测变量 $z_{1}$ 及两个响应变量 $y_{1}$ 和 $y_{2}$ 的数据：

| $z_1$ | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y_1$ | 5 | 3 | 4 | 2 | 1 |
| $y_2$ | -3 | -1 | -1 | 2 | 3 |

对直线回归模型

$$
\begin{array}{l} Y _ {j 1} = \beta_ {0 1} + \beta_ {1 1} z _ {j 1} + \varepsilon_ {j 1} \\ Y _ {j 2} = \beta_ {0 2} + \beta_ {1 2} z _ {j 1} + \varepsilon_ {j 2}, j = 1, 2, 3, 4, 5 \end{array}
$$

求参数的最小二乘估计值. 计算拟合值矩阵 $\hat{Y} = [\hat{y}_1 : \hat{y}_2]$ 和残差阵 $\hat{\epsilon} = [\hat{\epsilon}_1 : \hat{\epsilon}_2]$ . 验证平方与交叉乘积之和的分解式

$$
Y ^ {\prime} Y = \hat {Y} ^ {\prime} \hat {Y} + \hat {\varepsilon} ^ {\prime} \hat {\varepsilon}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

$$
\mathbf{Z}' = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ -2 & -1 & 0 & 1 & 2 \end{bmatrix}, \quad (\mathbf{Z}'\mathbf{Z})^{-1} = \begin{bmatrix} 1/5 & 0 \\ 0 & 1/10 \end{bmatrix}
$$

$$
\hat{\boldsymbol{\beta}}_{(1)} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{y}_{(1)} = \begin{bmatrix} 3 \\ -0.9 \end{bmatrix}, \quad \hat{\boldsymbol{\beta}}_{(2)} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{y}_{(2)} = \begin{bmatrix} 0 \\ 1.5 \end{bmatrix}
$$

$$
\hat{\mathbf{B}} = \begin{bmatrix} \hat{\boldsymbol{\beta}}_{(1)} & \hat{\boldsymbol{\beta}}_{(2)} \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ -0.9 & 1.5 \end{bmatrix}
$$

因而

$$
\hat{\mathbf{Y}} = \mathbf{Z}\hat{\mathbf{B}} = \begin{bmatrix} 4.8 & -3.0 \\ 3.9 & -1.5 \\ 3.0 & 0 \\ 2.1 & 1.5 \\ 1.2 & 3.0 \end{bmatrix}
$$

$$
\hat{\boldsymbol{\varepsilon}} = \mathbf{Y} - \hat{\mathbf{Y}} = \begin{bmatrix} 5 & -3 \\ 3 & -1 \\ 4 & -1 \\ 2 & 2 \\ 1 & 3 \end{bmatrix} - \begin{bmatrix} 4.8 & -3.0 \\ 3.9 & -1.5 \\ 3.0 & 0 \\ 2.1 & 1.5 \\ 1.2 & 3.0 \end{bmatrix} = \begin{bmatrix} 0.2 & 0 \\ -0.9 & 0.5 \\ 1.0 & -1.0 \\ -0.1 & 0.5 \\ -0.2 & 0 \end{bmatrix}
$$

验证平方和与交叉乘积矩阵分解式 $\mathbf{Y}'\mathbf{Y} = \hat{\mathbf{Y}}'\hat{\mathbf{Y}} + \hat{\boldsymbol{\varepsilon}}'\hat{\boldsymbol{\varepsilon}}$：

$$
\begin{bmatrix} 55 & -15 \\ -15 & 24 \end{bmatrix} = \begin{bmatrix} 53.1 & -13.5 \\ -13.5 & 22.5 \end{bmatrix} + \begin{bmatrix} 1.9 & -1.5 \\ -1.5 & 1.5 \end{bmatrix}
$$

::::

**来源**　中文教材 PDF 第 339 页 · 英文教材 PDF 第 427 页 · 英文解答 PDF 第 143 页
