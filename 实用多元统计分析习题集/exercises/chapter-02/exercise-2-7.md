---
title: 习题 2.7　正定矩阵及其逆矩阵的谱分解
short_title: 2.7 正定矩阵及其逆矩阵的谱分解
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设 A 是练习 2.6 中所给出的矩阵.

(a) 确定 A 的特征值和特征向量.

(b) 写出 A 的谱分解.

(c) 求 $A^{-1}$ .

(d) 求 $A^{-1}$ 的特征值和特征向量.

关联题与数据　[习题 2.6](../chapter-02/exercise-2-6.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** $\det(A-\lambda I)=(9-\lambda)(6-\lambda)-4=(\lambda-10)(\lambda-5)$。解 $(A-\lambda I)e=0$ 并归一化，得到
$e_1=(2,-1)^{\mathsf T}/\sqrt5$、$e_2=(1,2)^{\mathsf T}/\sqrt5$。

**（b）** $A=10e_1e_1^{\mathsf T}+5e_2e_2^{\mathsf T}$，展开得 $\begin{bmatrix}9&-2\\-2&6\end{bmatrix}$。

**（c）** $A^{-1}=\frac1{50}\begin{bmatrix}6&2\\2&9\end{bmatrix}$，也可将谱分解中的两个特征值分别取倒数。

**（d）** 由 $Ae_i=\lambda_i e_i$ 左乘 $A^{-1}$，得 $A^{-1}e_i=\lambda_i^{-1}e_i$。因此逆矩阵特征值为 $1/10,1/5$，特征向量仍为 $e_1,e_2$。

::::

**来源**　中文教材 PDF 第 91 页 · 英文教材 PDF 第 147 页 · 英文解答 PDF 第 29 页
