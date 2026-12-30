---
title: 习题 7.12　最小二乘、多元回归与诊断
short_title: 7.12 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

给定 $Y, Z_{1}$ 和 $Z_{2}$ 的均值向量和协方差阵

$$
\boldsymbol{\mu} = \left[ \begin{array}{c} \mu_{Y} \\ \hline \boldsymbol{\mu}_{Z} \end{array} \right] = \left[ \begin{array}{c} 4 \\ \hline 3 \\ -2 \end{array} \right], \quad \boldsymbol{\Sigma} = \left[ \begin{array}{c|c} \sigma_{YY} & \boldsymbol{\sigma}_{ZY}' \\ \hline \boldsymbol{\sigma}_{ZY} & \boldsymbol{\Sigma}_{ZZ} \end{array} \right] = \left[ \begin{array}{c|cc} 9 & 3 & 1 \\ \hline 3 & 2 & 1 \\ 1 & 1 & 1 \end{array} \right]
$$

确定下列诸量：

(a) Y 的最佳线性预测量 $\beta_{0} + \beta_{1} Z_{1} + \beta_{2} Z_{2}$

(b) 该最佳线性预测量的均方误差.

(c) 总体多重相关系数.

(d) 偏相关系数 $\rho_{YZ_1 \cdot Z_2}$.

## 答案与解析

::::{dropdown} 查看参考答案与解析

按 $Z=(Z_1,Z_2)^\top$ 分块，$\Sigma_{ZZ}=\begin{bmatrix}2&1\\1&1\end{bmatrix}$，$\sigma_{ZY}=(3,1)^\top$，$\mu_Z=(3,-2)^\top$。

**（a）最佳线性预测。** $\beta=\Sigma_{ZZ}^{-1}\sigma_{ZY}=(2,-1)^\top$，$\beta_0=4-\beta^\top\mu_Z=-4$，故 $\widehat Y=-4+2Z_1-Z_2$。

**（b）均方预测误差。** $\sigma_{YY}-\sigma_{ZY}^\top\Sigma_{ZZ}^{-1}\sigma_{ZY}=9-5=4$。

**（c）总体多重相关系数。** $\rho_{Y\cdot Z}=\sqrt{5/9}=\sqrt{5}/3\approx0.7454$。分子 5 是线性预测解释的方差，分母 9 是 $Y$ 的总方差。

**（d）控制 $Z_2$ 后的偏相关。** 先对 $Z_2$ 作线性投影，再求 $Y$ 和 $Z_1$ 残差间的相关。残差协方差矩阵为

$$
\begin{bmatrix}9&3\\3&2\end{bmatrix}
-\begin{bmatrix}1\\1\end{bmatrix}(1)^{-1}\begin{bmatrix}1&1\end{bmatrix}
=\begin{bmatrix}8&2\\2&1\end{bmatrix},
\qquad
\rho_{Y Z_1\cdot Z_2}=\frac{2}{\sqrt{8}\sqrt{1}}=\frac{1}{\sqrt{2}}\approx0.7071.
$$

::::

**来源**　中文教材 PDF 第 340 页 · 英文教材 PDF 第 427 页 · 英文解答 PDF 第 146 页
