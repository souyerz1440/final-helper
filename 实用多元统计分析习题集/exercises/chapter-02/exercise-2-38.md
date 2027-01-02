---
title: 习题 2.38　三维对称矩阵 Rayleigh 商的极值
short_title: 2.38 三维对称矩阵 Rayleigh 商的极值
---

[第 2 章题目目录](../chapter-02.md)

## 题目

如果

$$
\mathbf{A} = \left[ \begin{array}{c c c} 13 & -4 & 2 \\ -4 & 13 & -2 \\ 2 & -2 & 10 \end{array} \right]
$$

对任何非零向量 $x^{\prime} = [x_{1},x_{2},x_{3}]$ ，求比率 $x^{\prime}Ax / x^{\prime}x$ 的最大值和最小值.

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $v=(2,-2,1)^{\mathsf T}$。逐项比较可得 $A=9I+vv^{\mathsf T}$，所以
$$
\frac{x^{\mathsf T}Ax}{x^{\mathsf T}x}
=9+\frac{(v^{\mathsf T}x)^2}{x^{\mathsf T}x}.
$$
第二项介于 0 与 $v^{\mathsf T}v=9$ 之间。$x$ 与 $v$ 共线时最大值为 18；任何与 $v$ 正交的非零 $x$ 给出最小值 9，例如 $(1,1,0)^{\mathsf T}$。

::::

**来源**　中文教材 PDF 第 96 页 · 英文教材 PDF 第 152 页 · 英文解答 PDF 第 43 页
