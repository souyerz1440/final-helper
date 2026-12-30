---
title: 习题 3.16　随机向量二阶矩与协方差
short_title: 3.16 随机向量二阶矩与协方差
---

[第 3 章题目目录](../chapter-03.md)

## 题目

设 V 是一个均值向量 $E(V)=\mu_{V}$ 和协方差矩阵 $E(V-\mu_{V})(V-\mu_{V})'=\Sigma_{V}$ 的随机向量. 证明

$$
E(\mathbf{V}\mathbf{V}^{\prime}) = \Sigma_{V} + \mu_{V} \mu_{V}^{\prime}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

记 $D=V-\mu_V$，则 $E(D)=0$。展开外积并对每一项取期望：
$$
E(VV^{\mathsf T})=E(DD^{\mathsf T})
+E(D)\mu_V^{\mathsf T}+\mu_V E(D)^{\mathsf T}+\mu_V\mu_V^{\mathsf T}
=\Sigma_V+\mu_V\mu_V^{\mathsf T}.
$$
交叉项为零，因为常数向量能移出期望，且 $D$ 已居中。

::::

**来源**　中文教材 PDF 第 125 页 · 英文教材 PDF 第 90 页 · 英文解答 PDF 第 53 页
