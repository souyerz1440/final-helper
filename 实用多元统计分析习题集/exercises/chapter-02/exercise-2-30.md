---
title: 习题 2.30　四维随机向量分块线性变换的均值与协方差
short_title: 2.30 四维随机向量分块线性变换的均值与协方差
---

[第 2 章题目目录](../chapter-02.md)

## 题目

给出随机向量 $X^{\prime} = [X_{1}, X_{2}, X_{3}, X_{4}]$ ，均值向量 $\mu_{X}^{\prime} = [4, 3, 2, 1]$ 以及方差-协方差矩阵

$$
\Sigma_ {x} = \left[ \begin{array}{c c c c} 3 & 0 & 2 & 2 \\ 0 & 1 & 1 & 0 \\ 2 & 1 & 9 & - 2 \\ 2 & 0 & - 2 & 4 \end{array} \right]
$$

$\pmb{X}$ 划分为

$$
\boldsymbol {X} = \left[ \begin{array}{l} X _ {1} \\ X _ {2} \\ \dots \\ X _ {3} \\ X _ {4} \end{array} \right] = \left[ \begin{array}{l} \boldsymbol {X} ^ {(1)} \\ \dots \\ \boldsymbol {X} ^ {(2)} \end{array} \right]
$$

令

$$
\mathbf {A} = \left[ \begin{array}{l l} 1 & 2 \end{array} \right] \quad \text {和} \quad \mathbf {B} = \left[ \begin{array}{l l} 1 & - 2 \\ 2 & - 1 \end{array} \right]
$$

考虑 $AX^{(1)}$ 和 $BX^{(2)}$ 的线性组合，求

(a) $E(X^{(1)})$

(b) $E(\mathbf{A}\mathbf{X}^{(1)})$

(c) $\mathrm{Cov}(\boldsymbol{X}^{(1)})$

(d) $\operatorname{Cov}(\mathbf{A}\mathbf{X}^{(1)})$

(e) $E(X^{(2)})$

(f) $E(BX^{(2)})$

(g) $\mathrm{Cov}(\boldsymbol{X}^{(2)})$

(h) $\mathrm{Cov}(\mathbf{B}\mathbf{X}^{(2)})$

(i) $\mathrm{Cov}(X^{(1)}, X^{(2)})$

(j) $\mathrm{Cov}(AX^{(1)},BX^{(2)})$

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
| （b） | $A\mu_1$ | $10$ |
| （c） | $\Sigma_{11}$ | $\begin{bmatrix}3&0\\0&1\end{bmatrix}$ |
| （d） | $A\Sigma_{11}A^{\mathsf T}$ | $7$ |
| （e） | $\mu_2$ | $\begin{bmatrix}2\\1\end{bmatrix}$ |
| （f） | $B\mu_2$ | $\begin{bmatrix}0\\3\end{bmatrix}$ |
| （g） | $\Sigma_{22}$ | $\begin{bmatrix}9&-2\\-2&4\end{bmatrix}$ |
| （h） | $B\Sigma_{22}B^{\mathsf T}$ | $\begin{bmatrix}33&36\\36&48\end{bmatrix}$ |
| （i） | $\Sigma_{12}$ | $\begin{bmatrix}2&2\\1&0\end{bmatrix}$ |
| （j） | $A\Sigma_{12}B^{\mathsf T}$ | $\begin{bmatrix}0&6\end{bmatrix}$ |

::::

**来源**　中文教材 PDF 第 94 页 · 英文教材 PDF 第 150 页
