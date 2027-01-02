---
title: 习题 2.6　对称矩阵的正定性判定
short_title: 2.6 对称矩阵的正定性判定
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设

$$
\mathbf {A} = \left[ \begin{array}{c c} 9 & - 2 \\ - 2 & 6 \end{array} \right]
$$

(a) A 是对称的吗?

(b) 证明 A 是正定的.

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 两个非对角元都为 $-2$，故 $A^{\mathsf T}=A$。

**（b）** 对任意 $x=(u,v)^{\mathsf T}$，
$x^{\mathsf T}Ax=9u^2-4uv+6v^2=(2u-v)^2+5u^2+5v^2$。当 $x\ne0$ 时最后两项之和严格为正，所以 $A$ 正定。

::::

**来源**　中文教材 PDF 第 91 页 · 英文教材 PDF 第 146 页 · 英文解答 PDF 第 29 页
