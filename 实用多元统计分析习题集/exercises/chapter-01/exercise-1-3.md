---
title: 习题 1.3　样本均值、协方差与相关
short_title: 1.3 样本均值、协方差与相关
---

[第 1 章题目目录](../chapter-01.md)

## 题目

下面是变量 $x_{1}, x_{2}$ 和 $x_{3}$ 的5个测量值：

| $x_{1}$ | 9 | 2 | 6 | 5 | 8 |
| --- | --- | --- | --- | --- | --- |
| $x_{2}$ | 12 | 8 | 6 | 4 | 10 |
| $x_{3}$ | 3 | 4 | 0 | 2 | 1 |

求阵列 $\bar{x}, S_{n}$ 和 R.

## 答案与解析

::::{dropdown} 查看参考答案与解析

把每一列对应的三个变量读成一组观测。先求样本均值，再用 $S_n=n^{-1}\sum_i(\mathbf{x}_i-\bar{\mathbf{x}})(\mathbf{x}_i-\bar{\mathbf{x}})^\top$。最后用 $r_{jk}=s_{jk}/\sqrt{s_{jj}s_{kk}}$ 得相关矩阵。

$$
\bar{\mathbf{x}}=\begin{bmatrix}6\\8\\2\end{bmatrix},\qquad S_n=\begin{bmatrix}6&4&-1.4\\4&8&1.2\\-1.4&1.2&2\end{bmatrix},\qquad R=\begin{bmatrix}1&0.57735&-0.404145\\0.57735&1&0.3\\-0.404145&0.3&1\end{bmatrix}.
$$

::::

**来源**　中文教材 PDF 第 40 页 · 英文教材 PDF 第 43 页 · 英文解答 PDF 第 3 页
