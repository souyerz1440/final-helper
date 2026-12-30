---
title: 习题 2.2　矩阵的数乘、乘积与维数
short_title: 2.2 矩阵的数乘、乘积与维数
---

[第 2 章题目目录](../chapter-02.md)

## 题目

已知矩阵

$$
\mathbf {A} = \left[ \begin{array}{c c} {- 1} & {3} \\ {4} & {2} \end{array} \right], \quad \mathbf {B} = \left[ \begin{array}{c c} {4} & {- 3} \\ {1} & {- 2} \\ {- 2} & {0} \end{array} \right] \text {及} \mathbf {C} = \left[ \begin{array}{c} {5} \\ {- 4} \\ {2} \end{array} \right]
$$

做下述指定的乘法.

(a) 5A

(b) BA

(c) $A^{\prime}B^{\prime}$

(d) $C'B$

(e) AB 有定义吗?

## 答案与解析

::::{dropdown} 查看参考答案与解析

数乘作用于每个元素；矩阵乘积的第 $(i,j)$ 项由左矩阵第 $i$ 行与右矩阵第 $j$ 列内积得到。例如 $(BA)_{11}=4(-1)+(-3)4=-16$。

$$
5A=\begin{bmatrix}-5&15\\20&10\end{bmatrix},\qquad BA=\begin{bmatrix}-16&6\\-9&-1\\2&-6\end{bmatrix}.
$$

由转置反转乘积次序，$A^{\mathsf T}B^{\mathsf T}=(BA)^{\mathsf T}=\begin{bmatrix}-16&-9&2\\6&-1&-6\end{bmatrix}$。$C^{\mathsf T}B=\begin{bmatrix}12&-7\end{bmatrix}$，首项为 $5(4)-4(1)+2(-2)=12$。
$AB$ 不存在，因为 $A$ 有两列，$B$ 有三行。

::::

**来源**　中文教材 PDF 第 90 页 · 英文教材 PDF 第 146 页 · 英文解答 PDF 第 28 页
