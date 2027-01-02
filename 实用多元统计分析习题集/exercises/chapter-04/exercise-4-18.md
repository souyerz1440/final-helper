---
title: 习题 4.18　二元正态样本均值与协方差的极大似然估计
short_title: 4.18 二元正态样本均值与协方差的极大似然估计
---

[第 4 章题目目录](../chapter-04.md)

## 题目

试根据来自二维正态总体的随机样本

$$
\boldsymbol {X} = \left[ \begin{array}{l l} 3 & 6 \\ 4 & 4 \\ 5 & 7 \\ 4 & 7 \end{array} \right]
$$

求 $2 \times 1$ 均值向量 $\mu$ 和 $2 \times 2$ 协方差矩阵 $\Sigma$ 的极大似然估计.

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 按极大似然估计均值和协方差

对任意给定正定的 $\Sigma$，以 $\bar x$ 居中分解正态对数似然的二次型，和 $\mu$ 有关的部分为 $-n(\bar x-\mu)^{\mathsf T}\Sigma^{-1}(\bar x-\mu)/2$。该项在 $\mu=\bar x$ 处取得最大值。

代入后记 $D=X-\mathbf1\bar x^{\mathsf T}$。对 $\Sigma$ 极大化得到 $\widehat\Sigma=D^{\mathsf T}D/n$。这里用分母 $n=4$，因为求的是正态似然下的估计量。

### 代入四条记录

$$
\widehat\mu=\bar x=\begin{bmatrix}4\\6\end{bmatrix},\qquad
D=\begin{bmatrix}-1&0\\0&-2\\1&1\\0&1\end{bmatrix}.
$$
$$
\widehat\Sigma=\frac14D^{\mathsf T}D
=\frac14\begin{bmatrix}2&1\\1&6\end{bmatrix}
=\begin{bmatrix}0.5&0.25\\0.25&1.5\end{bmatrix}.
$$

::::

**来源**　中文教材 PDF 第 169 页 · 英文教材 PDF 第 210 页 · 英文解答 PDF 第 58 页
