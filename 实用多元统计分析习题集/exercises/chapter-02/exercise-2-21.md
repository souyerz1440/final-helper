---
title: 习题 2.21　三行两列矩阵的奇异值分解
short_title: 2.21 三行两列矩阵的奇异值分解
---

[第 2 章题目目录](../chapter-02.md)

## 题目

(参见结论 2A.15) 利用矩阵

$$
\boldsymbol {A} = \left[ \begin{array}{c c} 1 & 1 \\ 2 & - 2 \\ 2 & 2 \end{array} \right]
$$

(a) 计算 $A^{'}A$ 及其特征值和特征向量.

(b) 计算 $AA'$ 及其特征值和特征向量. 核对非零特征值与 (a) 中是否一样.

(c) 求出 A 的奇异值分解.

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）右侧 Gram 矩阵

$A^{\mathsf T}A=\begin{bmatrix}9&1\\1&9\end{bmatrix}$，所以特征值为 10 和 8，对应 $v_1=(1,1)^{\mathsf T}/\sqrt2$ 和 $v_2=(1,-1)^{\mathsf T}/\sqrt2$。

### （b）左侧 Gram 矩阵

$AA^{\mathsf T}=\begin{bmatrix}2&0&4\\0&8&0\\4&0&8\end{bmatrix}$。对 $i=1,2$，令 $u_i=Av_i/\sqrt{\lambda_i}$，得 $u_1=(1,0,2)^{\mathsf T}/\sqrt5$、$u_2=(0,1,0)^{\mathsf T}$。它们分别对应 10、8。$u_3=(-2,0,1)^{\mathsf T}/\sqrt5$ 满足 $A^{\mathsf T}u_3=0$，对应零特征值。

### （c）奇异值分解

取 $U=[u_1,u_2,u_3]$、$V=[v_1,v_2]$，则
$$
A=U\begin{bmatrix}\sqrt{10}&0\\0&\sqrt8\\0&0\end{bmatrix}V^{\mathsf T}
=\sqrt{10}u_1v_1^{\mathsf T}+\sqrt8u_2v_2^{\mathsf T}.
$$
列向量正交归一，且 $Av_i=\sqrt{\lambda_i}u_i$，可由此直接回代核验。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页 · 英文解答 PDF 第 34 页
