---
title: 习题 10.7　典型相关系数、载荷与显著性
short_title: 10.7 典型相关系数、载荷与显著性
---

[第 10 章题目目录](../chapter-10.md)

## 题目

令 $\boldsymbol{\rho}_{12} = \begin{bmatrix} \rho & \rho \\ \rho & \rho \end{bmatrix}$ 且 $\boldsymbol{\rho}_{11} = \boldsymbol{\rho}_{22} = \begin{bmatrix} 1 & \rho \\ \rho & 1 \end{bmatrix}$ ，对应于等相关结构，其中 $\mathbf{X}^{(1)}$ 和 $\mathbf{X}^{(2)}$ 每一个都有两个成分。

(a) 求对应于非零典型相关系数的典型变量.

(b) 将(a)中结果推广到 $\mathbf{X}^{(1)}$ 有 $p$ 个成分以及 $\mathbf{X}^{(2)}$ 有 $q \geqslant p$ 个成分的情况.

提示： $\boldsymbol{\rho}_{12}=\rho \mathbf{1}\mathbf{1}'$ ，$\mathbf{1}$ 是每个元素都为 $1$ 的 $(p\times 1)$ 列向量，并且 $\mathbf{1}'$ 是每个元素都为 $1$ 的 $(1\times q)$ 行向量。注意， $\boldsymbol{\rho}_{11}\mathbf{1}=[1+(p-1)\rho]\mathbf{1}$ ，故 $\boldsymbol{\rho}_{11}^{-1/2}\mathbf{1}=[1+(p-1)\rho]^{-1/2}\mathbf{1}$ 。

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 当 $p = q = 2$ 时，$\boldsymbol{\rho}_{11}\mathbf{1}_2 = (1+\rho)\mathbf{1}_2$，故 $\boldsymbol{\rho}_{11}^{-1/2}\mathbf{1}_2 = (1+\rho)^{-1/2}\mathbf{1}_2$，同理 $\boldsymbol{\rho}_{22}^{-1/2}\mathbf{1}_2 = (1+\rho)^{-1/2}\mathbf{1}_2$。白化交叉相关矩阵为

$$
\boldsymbol{\rho}_{11}^{-1/2}\boldsymbol{\rho}_{12}\boldsymbol{\rho}_{22}^{-1/2} = \frac{\rho}{1+\rho}\mathbf{1}_2\mathbf{1}_2' = \frac{2\rho}{1+\rho}\left(\frac{1}{\sqrt{2}}\mathbf{1}_2\right)\left(\frac{1}{\sqrt{2}}\mathbf{1}_2\right)'
$$

该矩阵秩为 $1$，唯一的非零典型相关系数为 $\rho_1^* = \dfrac{2|\rho|}{1+\rho}$（当 $\rho > 0$ 时 $\rho_1^* = \dfrac{2\rho}{1+\rho}$；其余 $\rho_2^* = 0$）。对应的单位奇异向量为 $\mathbf{e}_1 = \frac{1}{\sqrt{2}}\mathbf{1}_2$、$\mathbf{f}_1 = \frac{\operatorname{sgn}(\rho)}{\sqrt{2}}\mathbf{1}_2$。由此得 $\mathbf{a}_1 = \boldsymbol{\rho}_{11}^{-1/2}\mathbf{e}_1 = \frac{1}{\sqrt{2(1+\rho)}}\mathbf{1}_2$、$\mathbf{b}_1 = \boldsymbol{\rho}_{22}^{-1/2}\mathbf{f}_1 = \frac{\operatorname{sgn}(\rho)}{\sqrt{2(1+\rho)}}\mathbf{1}_2$。当 $\rho > 0$ 时，对应于非零典型相关系数的典型变量为

$$
U_1 = \frac{1}{\sqrt{2(1+\rho)}}\left(X_1^{(1)} + X_2^{(1)}\right), \quad V_1 = \frac{1}{\sqrt{2(1+\rho)}}\left(X_1^{(2)} + X_2^{(2)}\right)
$$

（若 $\rho < 0$，则 $V_1$ 取负号以保证 $\operatorname{Corr}(U_1, V_1) = \rho_1^* > 0$）。

**（b）** 推广到 $\mathbf{X}^{(1)}$ 有 $p$ 个成分、$\mathbf{X}^{(2)}$ 有 $q \geqslant p$ 个成分的等相关结构：$\boldsymbol{\rho}_{11} = (1-\rho)\mathbf{I}_p + \rho\mathbf{1}_p\mathbf{1}_p'$、$\boldsymbol{\rho}_{22} = (1-\rho)\mathbf{I}_q + \rho\mathbf{1}_q\mathbf{1}_q'$、$\boldsymbol{\rho}_{12} = \rho\mathbf{1}_p\mathbf{1}_q'$。利用提示得

$$
\boldsymbol{\rho}_{11}^{-1/2}\boldsymbol{\rho}_{12}\boldsymbol{\rho}_{22}^{-1/2} = \frac{\rho\sqrt{pq}}{\sqrt{[1+(p-1)\rho][1+(q-1)\rho]}}\left(\frac{1}{\sqrt{p}}\mathbf{1}_p\right)\left(\frac{1}{\sqrt{q}}\mathbf{1}_q\right)'
$$

该秩一矩阵的唯一非零典型相关系数为

$$
\rho_1^* = \frac{|\rho|\sqrt{pq}}{\sqrt{[1+(p-1)\rho][1+(q-1)\rho]}}, \quad \rho_2^* = \dots = \rho_p^* = 0
$$

当 $\rho > 0$ 时，对应的第一对典型变量为

$$
U_1 = \frac{1}{\sqrt{p[1+(p-1)\rho]}}\sum_{i=1}^{p} X_i^{(1)}, \quad V_1 = \frac{1}{\sqrt{q[1+(q-1)\rho]}}\sum_{j=1}^{q} X_j^{(2)}
$$

（若 $\rho < 0$，同样将 $V_1$ 取负号即可）。

::::

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 573 页 · 英文解答 PDF 第 271 页
