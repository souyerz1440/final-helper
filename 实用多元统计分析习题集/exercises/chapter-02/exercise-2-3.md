---
title: 习题 2.3　矩阵转置及其乘积规则
short_title: 2.3 矩阵转置及其乘积规则
---

[第 2 章题目目录](../chapter-02.md)

## 题目

当

$$
\mathbf {A} = \left[ \begin{array}{l l} 2 & 1 \\ 1 & 3 \end{array} \right], \quad \mathbf {B} = \left[ \begin{array}{l l l} 1 & 4 & 2 \\ 5 & 0 & 3 \end{array} \right] \text {及} \mathbf {C} = \left[ \begin{array}{l l} 1 & 4 \\ 3 & 2 \end{array} \right]
$$

时，证明转置的下列性质：

(a) $(A')' = A$

(b) $(C')^{-1} = (C^{-1})'$

(c) $(\mathbf{A}\mathbf{B})' = \mathbf{B}'\mathbf{A}'$

(d) 对一般的 $\underset{(m\times k)}{A}$ 和 $\underset{(k\times l)}{B}, (AB)' = B'A'$ .

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 交换行列两次得到原矩阵。题给 $A$ 还满足 $A^{\mathsf T}=A$。

**（b）** $|C|=2-12=-10$，用二阶逆矩阵公式得
$$
C^{-1}=\frac1{10}\begin{bmatrix}-2&4\\3&-1\end{bmatrix},\qquad
(C^{\mathsf T})^{-1}=\frac1{10}\begin{bmatrix}-2&3\\4&-1\end{bmatrix}=(C^{-1})^{\mathsf T}.
$$

**（c）** 直接相乘得 $AB=\begin{bmatrix}7&8&7\\16&4&11\end{bmatrix}$，而 $B^{\mathsf T}A^{\mathsf T}=\begin{bmatrix}7&16\\8&4\\7&11\end{bmatrix}$，正是前者的转置。

**（d）** 一般情形下，$(AB)^{\mathsf T}_{ij}=(AB)_{ji}=\sum_{r=1}^{k}a_{jr}b_{ri}=(B^{\mathsf T}A^{\mathsf T})_{ij}$，故两个矩阵相同。

::::

**来源**　中文教材 PDF 第 90 页 · 英文教材 PDF 第 146 页 · 英文解答 PDF 第 28 页
