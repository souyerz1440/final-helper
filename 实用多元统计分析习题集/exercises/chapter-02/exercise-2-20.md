---
title: 习题 2.20　正定矩阵的平方根与逆平方根
short_title: 2.20 正定矩阵的平方根与逆平方根
---

[第 2 章题目目录](../chapter-02.md)

## 题目

利用练习 2.3 中的矩阵 A，确定平方根矩阵 $A^{1/2}$ 及 $A^{-1/2}$ ，并证明 $A^{1/2}A^{-1/2}=A^{-1/2}A^{1/2}=I$ .

关联题与数据　[习题 2.3](../chapter-02/exercise-2-3.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

2.3 中 $A=\begin{bmatrix}2&1\\1&3\end{bmatrix}$，$|A|=5$、$\operatorname{tr}A=5$。由 Cayley–Hamilton 恒等式，$A^2-5A+5I=0$，所以
$(A+\sqrt5 I)^2=(5+2\sqrt5)A$。由于 $A$ 正定，$A+\sqrt5 I$ 也正定，因而

$$
A^{1/2}=\frac{1}{\sqrt{5+2\sqrt5}}
\begin{bmatrix}2+\sqrt5&1\\1&3+\sqrt5\end{bmatrix}.
$$

将该矩阵求逆得到

$$
A^{-1/2}=\frac{1}{\sqrt5\sqrt{5+2\sqrt5}}\begin{bmatrix}3+\sqrt5&-1\\-1&2+\sqrt5\end{bmatrix}.
$$

两个矩阵的未缩放分子互为伴随矩阵。相乘得分母中的常数 $(2+\sqrt5)(3+\sqrt5)-1=\sqrt5(5+2\sqrt5)$ 乘单位阵，正、反次序的乘积均为 $I$。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页 · 英文解答 PDF 第 33 页
