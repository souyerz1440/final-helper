---
title: 习题 6.9　配对差向量的线性变换
short_title: 6.9 配对差向量的线性变换
---

[第 6 章题目目录](../chapter-06.md)

## 题目

用式(6-13)的对照阵 C，验证式(6-14)中的关系式： $d_j=Cx_j,\bar{d}=C\bar{x}$ 和 $S_{d}=CSC'$

### 本题所用公式

**教材式（6-13）**

$$
C=[I_p\; -I_p]
$$

**教材式（6-14）**

$$
d_j=Cx_j,\qquad \bar d=C\bar x,\qquad S_d=CSC^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

把第 $j$ 对观测写成 $x_j=(u_j^{\mathsf T},v_j^{\mathsf T})^{\mathsf T}$，其中两部分各有 $p$ 个分量。式（6-13）的 $C=[I_p\; -I_p]$ 给出逐分量配对差 $d_j=Cx_j=u_j-v_j$。

对样本求平均，线性性给出 $\bar d=n^{-1}\sum_jCx_j=C\bar x$。把 $d_j-\bar d=C(x_j-\bar x)$ 代入协方差定义：
$$
S_d=\frac1{n-1}\sum_j C(x_j-\bar x)(x_j-\bar x)^{\mathsf T}C^{\mathsf T}
=CSC^{\mathsf T}.
$$
相同等式也适用于其他固定对比矩阵。

::::

**来源**　中文教材 PDF 第 271 页 · 英文教材 PDF 第 344 页 · 英文解答 PDF 第 108 页
