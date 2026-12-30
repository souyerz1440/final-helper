---
title: 习题 2.31　四维随机向量的另一组分块变换
short_title: 2.31 四维随机向量的另一组分块变换
---

[第 2 章题目目录](../chapter-02.md)

## 题目

重复练习 2.30, 但 A 和 B 变换为

$$
\pmb {A} = \left[ \begin{array}{l l} 1 & - 1 \end{array} \right] \quad \text {和} \quad \pmb {B} = \left[ \begin{array}{l l} 2 & - 1 \\ 0 & 1 \end{array} \right]
$$

关联题与数据　[习题 2.30](../chapter-02/exercise-2-30.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

按题面先切分 $\mu$ 与 $\Sigma$。第一块有 2 个变量，第二块有 2 个。均值经左乘变换，组内协方差左右分别乘同一变换与其转置。交叉协方差由
$$
\operatorname{Cov}(AX^{(1)},BX^{(2)})
=A\,E[(X^{(1)}-\mu_1)(X^{(2)}-\mu_2)^{\mathsf T}]\,B^{\mathsf T}
=A\Sigma_{12}B^{\mathsf T}
$$
得到，其中 $\Sigma_{12}$ 取原矩阵的右上块。

| 小问 | 计算式 | 结果 |
| --- | --- | --- |
| （a） | $\mu_1$ | $\begin{bmatrix}4\\3\end{bmatrix}$ |
| （b） | $A\mu_1$ | $1$ |
| （c） | $\Sigma_{11}$ | $\begin{bmatrix}3&0\\0&1\end{bmatrix}$ |
| （d） | $A\Sigma_{11}A^{\mathsf T}$ | $4$ |
| （e） | $\mu_2$ | $\begin{bmatrix}2\\1\end{bmatrix}$ |
| （f） | $B\mu_2$ | $\begin{bmatrix}3\\1\end{bmatrix}$ |
| （g） | $\Sigma_{22}$ | $\begin{bmatrix}9&-2\\-2&4\end{bmatrix}$ |
| （h） | $B\Sigma_{22}B^{\mathsf T}$ | $\begin{bmatrix}48&-8\\-8&4\end{bmatrix}$ |
| （i） | $\Sigma_{12}$ | $\begin{bmatrix}2&2\\1&0\end{bmatrix}$ |
| （j） | $A\Sigma_{12}B^{\mathsf T}$ | $\begin{bmatrix}0&2\end{bmatrix}$ |

::::

**来源**　中文教材 PDF 第 94 页 · 英文教材 PDF 第 150 页 · 英文解答 PDF 第 39 页
