---
title: 习题 10.4　典型相关特征问题的相似变换
short_title: 10.4 典型相关特征问题的相似变换
---

[第 10 章题目目录](../chapter-10.md)

## 题目

（典型相关系数和变量的交替计算。）试证明，如果 $\lambda_{i}$ 为与特征向量 $\boldsymbol{e}_{i}$ 联系的 $\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2}$ 的一个特征值，则 $\lambda_{i}$ 还是特征向量为 $\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{e}_i$ 的 $\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}$ 的一个特征值.

提示： $|\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2} - \lambda_i\boldsymbol{I}| = 0$ 意味着

$$
\begin{aligned}
0 &= \left|\boldsymbol{\Sigma}_{11}^{-1/2}\right| \left|\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2} - \lambda_i\boldsymbol{I}\right| \left|\boldsymbol{\Sigma}_{11}^{1/2}\right| \\
  &= \left|\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21} - \lambda_i\boldsymbol{I}\right|
\end{aligned}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

记 $\mathbf{W} = \boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2}$、$\mathbf{M} = \boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}$。逐项相乘可验证 $\mathbf{M} = \boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{W}\boldsymbol{\Sigma}_{11}^{1/2}$，所以两矩阵相似，有相同特征值。

若 $\mathbf{W}\mathbf{e}_i = \lambda_i \mathbf{e}_i$，则左乘 $\boldsymbol{\Sigma}_{11}^{-1/2}$ 得 $\mathbf{M}(\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i) = \lambda_i(\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i)$，即题目所要求的特征向量。

由已知，存在非零向量 $\mathbf{e}_i$ 使得

$$
\left(\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2}\right)\mathbf{e}_i = \lambda_i \mathbf{e}_i
$$

等式两边同时左乘正定可逆矩阵 $\boldsymbol{\Sigma}_{11}^{-1/2}$，得

$$
\left(\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\right)\left(\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i\right) = \lambda_i \left(\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i\right)
$$

因为 $\boldsymbol{\Sigma}_{11}^{-1/2}$ 非奇异且 $\mathbf{e}_i \neq \mathbf{0}$，故 $\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i \neq \mathbf{0}$。这直接表明 $\lambda_i$ 是矩阵 $\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}$ 的特征值，且对应的特征向量为 $\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{e}_i$（这正是第 $i$ 个典型变量的系数向量 $\mathbf{a}_i$）。证毕。

::::

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 572 页
