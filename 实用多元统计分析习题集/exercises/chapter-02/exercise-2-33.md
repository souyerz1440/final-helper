---
title: 习题 2.33　改变五维随机向量的分块和系数
short_title: 2.33 改变五维随机向量的分块和系数
---

[第 2 章题目目录](../chapter-02.md)

## 题目

重复练习2.32，但 $\pmb{X}$ 划分为

$$
\mathbf {X} = \left[ \begin{array}{l} X _ {1} \\ X _ {2} \\ X _ {3} \\ \dots \\ X _ {4} \\ X _ {5} \end{array} \right] = \left[ \begin{array}{l} \mathbf {X} ^ {(1)} \\ \dots \\ \mathbf {X} ^ {(2)} \end{array} \right]
$$

$\mathbf{A}$ 和 $\pmb{B}$ 变为

$$
\mathbf {A} = \left[ \begin{array}{c c c} {2} & {- 1} & {0} \\ {1} & {1} & {3} \end{array} \right] \quad \text {和} \quad \mathbf {B} = \left[ \begin{array}{c c} {1} & {2} \\ {1} & {- 1} \end{array} \right]
$$

关联题与数据　[习题 2.32](../chapter-02/exercise-2-32.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

按题面先切分 $\mu$ 与 $\Sigma$。第一块有 3 个变量，第二块有 2 个。均值经左乘变换，组内协方差左右分别乘同一变换与其转置。交叉协方差由
$$
\operatorname{Cov}(AX^{(1)},BX^{(2)})
=A\,E[(X^{(1)}-\mu_1)(X^{(2)}-\mu_2)^{\mathsf T}]\,B^{\mathsf T}
=A\Sigma_{12}B^{\mathsf T}
$$
得到，其中 $\Sigma_{12}$ 取原矩阵的右上块。

| 小问 | 计算式 | 结果 |
| --- | --- | --- |
| （a） | $\mu_1$ | $\begin{bmatrix}2\\4\\-1\end{bmatrix}$ |
| （b） | $A\mu_1$ | $\begin{bmatrix}0\\3\end{bmatrix}$ |
| （c） | $\Sigma_{11}$ | $\begin{bmatrix}4&-1&0.5\\-1&3&1\\0.5&1&6\end{bmatrix}$ |
| （d） | $A\Sigma_{11}A^{\mathsf T}$ | $\begin{bmatrix}23&4\\4&68\end{bmatrix}$ |
| （e） | $\mu_2$ | $\begin{bmatrix}3\\0\end{bmatrix}$ |
| （f） | $B\mu_2$ | $\begin{bmatrix}3\\3\end{bmatrix}$ |
| （g） | $\Sigma_{22}$ | $\begin{bmatrix}4&0\\0&2\end{bmatrix}$ |
| （h） | $B\Sigma_{22}B^{\mathsf T}$ | $\begin{bmatrix}12&0\\0&6\end{bmatrix}$ |
| （i） | $\Sigma_{12}$ | $\begin{bmatrix}-0.5&0\\-1&0\\1&-1\end{bmatrix}$ |
| （j） | $A\Sigma_{12}B^{\mathsf T}$ | $\begin{bmatrix}0&0\\-4.5&4.5\end{bmatrix}$ |

::::

**来源**　中文教材 PDF 第 95 页 · 英文教材 PDF 第 151 页 · 英文解答 PDF 第 41 页
