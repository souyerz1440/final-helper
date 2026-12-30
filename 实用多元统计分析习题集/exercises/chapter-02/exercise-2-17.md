---
title: 习题 2.17　正定矩阵的特征值为正
short_title: 2.17 正定矩阵的特征值为正
---

[第 2 章题目目录](../chapter-02.md)

## 题目

证明 $k \times k$ 正定矩阵 $\mathbf{A}$ 的每个特征值都是正的.

提示：考虑特征值定义，其中 $Ae = \lambda e$ 。用 $e'$ 左乘，从而有 $e' A e = \lambda e' e$ 。

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $Ae=\lambda e$，$e\ne 0$。左乘 $e^{\mathsf T}$ 得 $\lambda =e^{\mathsf T}Ae/(e^{\mathsf T}e)$。分子由正定性严格为正，分母是非零向量的长度平方，故 $\lambda >0$。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页
