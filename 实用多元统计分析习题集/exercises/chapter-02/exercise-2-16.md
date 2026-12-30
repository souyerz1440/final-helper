---
title: 习题 2.16　Gram 矩阵的非负定性
short_title: 2.16 Gram 矩阵的非负定性
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设任一 $n \times p$ 矩阵 $A$ , 则 $A' A$ 是一 $p \times p$ 对称矩阵. 证明 $A' A$ 必是非负定的. 提示: 令 $y = A x$ , 因而 $y' y = x' A' A x$ .

## 答案与解析

::::{dropdown} 查看参考答案与解析

$(A^{\mathsf T}A)^{\mathsf T}=A^{\mathsf T}A$，所以它是对称矩阵。对任意 $x\in\mathbb R^p$ 令 $y=Ax$，则 $x^{\mathsf T}A^{\mathsf T}Ax=y^{\mathsf T}y=\sum_i y_i^2\ge0$，因此它非负定。等号恰在 $x$ 属于 $A$ 的零空间时成立。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 147 页 · 英文解答 PDF 第 32 页
