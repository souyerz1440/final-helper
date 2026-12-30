---
title: 习题 2.32　五维随机向量的两块变换
short_title: 2.32 五维随机向量的两块变换
---

[第 2 章题目目录](../chapter-02.md)

## 题目

给定随机向量 $X' = [X_{1}, X_{2}, \cdots, X_{5}]$ ，均值向量 $\mu_{X}' = [2, 4, -1, 3, 0]$ 及方差-协方差矩阵

$$
\boldsymbol {\Sigma} _ {x} = \left[ \begin{array}{c c c c c} 4 & - 1 & \frac {1}{2} & - \frac {1}{2} & 0 \\ - 1 & 3 & 1 & - 1 & 0 \\ \frac {1}{2} & 1 & 6 & 1 & - 1 \\ - \frac {1}{2} & - 1 & 1 & 4 & 0 \\ 0 & 0 & - 1 & 0 & 2 \end{array} \right]
$$

$\pmb{X}$ 划分为

$$
\boldsymbol {X} = \left[ \begin{array}{l} \boldsymbol {X} _ {1} \\ \boldsymbol {X} _ {2} \\ \dots \\ \boldsymbol {X} _ {3} \\ \boldsymbol {X} _ {4} \\ \boldsymbol {X} _ {5} \end{array} \right] = \left[ \begin{array}{l} \boldsymbol {X} ^ {(1)} \\ \dots \\ \boldsymbol {X} ^ {(2)} \end{array} \right]
$$

设

$$
\pmb {A} = \left[ \begin{array}{c c} {{1}} & {{- 1}} \\ {{1}} & {{1}} \end{array} \right] \quad \text {和} \quad \pmb {B} = \left[ \begin{array}{c c c} {{1}} & {{1}} & {{1}} \\ {{1}} & {{1}} & {{- 2}} \end{array} \right]
$$

考虑 $AX^{(1)}$ 和 $BX^{(2)}$ 的线性组合，求

(a) $E(X^{(1)})$

(b) $E(\mathbf{AX}^{(1)})$

(c) $\mathrm{Cov}(\boldsymbol{X}^{(1)})$

(d) $\mathrm{Cov}(AX^{(1)})$

(e) $E(X^{(2)})$

(f) $E(BX^{(2)})$

(g) $\mathrm{Cov}(\boldsymbol{X}^{(2)})$

(h) $\mathrm{Cov}(\boldsymbol{B}\boldsymbol{X}^{(2)})$

(i) $\mathrm{Cov}(\boldsymbol{X}^{(1)},\boldsymbol{X}^{(2)})$

(j) $\text{Cov}(AX^{(1)}, BX^{(2)})$

## 答案与解析

::::{dropdown} 查看参考答案与解析

按题面先切分 $\mu$ 与 $\Sigma$。第一块有 2 个变量，第二块有 3 个。均值经左乘变换，组内协方差左右分别乘同一变换与其转置。交叉协方差由
$$
\operatorname{Cov}(AX^{(1)},BX^{(2)})
=A\,E[(X^{(1)}-\mu_1)(X^{(2)}-\mu_2)^{\mathsf T}]\,B^{\mathsf T}
=A\Sigma_{12}B^{\mathsf T}
$$
得到，其中 $\Sigma_{12}$ 取原矩阵的右上块。

| 小问 | 计算式 | 结果 |
| --- | --- | --- |
| （a） | $\mu_1$ | $\begin{bmatrix}2\\4\end{bmatrix}$ |
| （b） | $A\mu_1$ | $\begin{bmatrix}-2\\6\end{bmatrix}$ |
| （c） | $\Sigma_{11}$ | $\begin{bmatrix}4&-1\\-1&3\end{bmatrix}$ |
| （d） | $A\Sigma_{11}A^{\mathsf T}$ | $\begin{bmatrix}9&1\\1&5\end{bmatrix}$ |
| （e） | $\mu_2$ | $\begin{bmatrix}-1\\3\\0\end{bmatrix}$ |
| （f） | $B\mu_2$ | $\begin{bmatrix}2\\2\end{bmatrix}$ |
| （g） | $\Sigma_{22}$ | $\begin{bmatrix}6&1&-1\\1&4&0\\-1&0&2\end{bmatrix}$ |
| （h） | $B\Sigma_{22}B^{\mathsf T}$ | $\begin{bmatrix}12&9\\9&24\end{bmatrix}$ |
| （i） | $\Sigma_{12}$ | $\begin{bmatrix}0.5&-0.5&0\\1&-1&0\end{bmatrix}$ |
| （j） | $A\Sigma_{12}B^{\mathsf T}$ | $\begin{bmatrix}0&0\\0&0\end{bmatrix}$ |

::::

**来源**　中文教材 PDF 第 94 页 · 英文教材 PDF 第 151 页 · 英文解答 PDF 第 40 页
