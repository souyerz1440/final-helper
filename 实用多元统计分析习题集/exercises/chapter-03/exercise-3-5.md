---
title: 习题 3.5　两个二元样本的广义方差
short_title: 3.5 两个二元样本的广义方差
---

[第 3 章题目目录](../chapter-03.md)

## 题目

对以下数据矩阵计算广义样本方差 $|S|$ ：(a)练习3.1中数据矩阵 $\boldsymbol{X}$ 和(b)练习3.2中数据矩阵 $\boldsymbol{X}$

关联题与数据　[习题 3.1](../chapter-03/exercise-3-1.md) · [习题 3.2](../chapter-03/exercise-3-2.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

先在每一列减去该列平均值，得 $D=X-\mathbf1\bar x^{\mathsf T}$。三行数据以 $n-1=2$ 为分母，故 $S=D^{\mathsf T}D/2$。最后计算二维行列式 $s_{11}s_{22}-s_{12}^2$。

**3.1 的数据。** $D=\begin{bmatrix}4&-1\\0&1\\-4&0\end{bmatrix}$，$S=\begin{bmatrix}16&-2\\-2&1\end{bmatrix}$，$|S|=12.00$。

**3.2 的数据。** $D=\begin{bmatrix}-1&3\\2&-3\\-1&0\end{bmatrix}$，$S=\begin{bmatrix}3&-4.5\\-4.5&9\end{bmatrix}$，$|S|=6.75$。

::::

**来源**　中文教材 PDF 第 123 页 · 英文教材 PDF 第 88 页 · 英文解答 PDF 第 46 页
