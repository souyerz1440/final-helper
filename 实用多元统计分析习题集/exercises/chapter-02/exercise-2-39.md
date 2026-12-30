---
title: 习题 2.39　三个矩阵乘积的逐项表达
short_title: 2.39 三个矩阵乘积的逐项表达
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设 $A$ 为 $m\times s$、$B$ 为 $s\times t$、$C$ 为 $t\times n$。证明 $ABC$ 的第 $(i,j)$ 个元素为 $\sum_{\ell=1}^{s}\sum_{k=1}^{t}a_{i\ell}b_{\ell k}c_{kj}$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

先乘后面两阵，$(BC)_{\ell j}=\sum_{k=1}^t b_{\ell k}c_{kj}$，因为 $B$ 有 $t$ 列。再按 $A(BC)$ 的元素定义，
$$
(ABC)_{ij}=\sum_{\ell=1}^s a_{i\ell}(BC)_{\ell j}
=\sum_{\ell=1}^s\sum_{k=1}^t a_{i\ell}b_{\ell k}c_{kj}.
$$
外层上限是 $A$ 的列数 $s$，内层上限是 $B$ 的列数 $t$。

::::

**来源**　中文教材 PDF 第 96 页 · 英文教材 PDF 第 152 页
