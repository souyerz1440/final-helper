---
title: 习题 2.35　验证加权柯西–施瓦茨不等式
short_title: 2.35 验证加权柯西–施瓦茨不等式
---

[第 2 章题目目录](../chapter-02.md)

## 题目

利用向量 $b' = [-4, 3]$ 和 $d' = [1, 1]$ ，又若矩阵

$$
\boldsymbol {B} = \left[ \begin{array}{c c} 2 & - 2 \\ - 2 & 5 \end{array} \right]
$$

验证广义柯西-施瓦茨不等式 $(b^{\prime}d)^{2}\leqslant (b^{\prime}Bb)(d^{\prime}B^{-1}d)$

## 答案与解析

::::{dropdown} 查看参考答案与解析

$B$ 的第一个顺序主子式为 2，行列式为 6，所以正定。令 $u=B^{1/2}b,w=B^{-1/2}d$，普通 Cauchy–Schwarz 不等式作用于 $u,w$ 就给出本题的形式。

代入数据，$b^{\mathsf T}d=-1$，$Bb=(-14,23)^{\mathsf T}$，故 $b^{\mathsf T}Bb=125$。由
$B^{-1}=\frac16\begin{bmatrix}5&2\\2&2\end{bmatrix}$ 得 $d^{\mathsf T}B^{-1}d=11/6$。
所以 $1<125(11/6)=1375/6$。

::::

**来源**　中文教材 PDF 第 96 页 · 英文教材 PDF 第 152 页 · 英文解答 PDF 第 43 页
