---
title: 习题 4.11　Schur 补与分块行列式
short_title: 4.11 Schur 补与分块行列式
---

[第 4 章题目目录](../chapter-04.md)

## 题目

若 A 是方阵, 证明

$$
\begin{array}{r l} {\mid \textbf {A} \mid = \mid \textbf {A} _ {2 2} \mid \mid \textbf {A} _ {1 1} - \textbf {A} _ {1 2} \textbf {A} _ {2 2} ^ {- 1} \textbf {A} _ {2 1} \mid} & {\quad \text {对} \mid \textbf {A} _ {2 2} \mid \neq 0} \\ {= \mid \textbf {A} _ {1 1} \mid \mid \textbf {A} _ {2 2} - \textbf {A} _ {2 1} \textbf {A} _ {1 1} ^ {- 1} \textbf {A} _ {1 2} \mid} & {\quad \text {对} \mid \textbf {A} _ {1 1} \mid \neq 0} \end{array}
$$

提示：将 $\pmb{A}$ 分块并证明

$$
\begin{array}{r l} \left[ \begin{array}{c c} I & - A _ {1 2} A _ {2 2} ^ {- 1} \\ 0 ^ {\prime} & I \end{array} \right] \left[ \begin{array}{c c} A _ {1 1} & A _ {1 2} \\ A _ {2 1} & A _ {2 2} \end{array} \right] \left[ \begin{array}{c c} I & 0 \\ - A _ {2 2} ^ {- 1} A _ {2 1} & I \end{array} \right] & = \left[ \begin{array}{c c} A _ {1 1} - A _ {1 2} A _ {2 2} ^ {- 1} A _ {2 1} & 0 \\ 0 ^ {\prime} & A _ {2 2} \end{array} \right] \end{array}
$$

对这个等式的两边取行列式,再对左边第1个和第3个行列式以及右边的行列式利用练习4.10的结果.对 $|A|$ 的第2个等式考虑

$$
\left[ \begin{array}{c c} \boldsymbol {I} & \boldsymbol {0} \\ - \boldsymbol {A} _ {2 1} \boldsymbol {A} _ {1 1} ^ {- 1} & \boldsymbol {I} \end{array} \right] \left[ \begin{array}{c c} \boldsymbol {A} _ {1 1} & \boldsymbol {A} _ {1 2} \\ \boldsymbol {A} _ {2 1} & \boldsymbol {A} _ {2 2} \end{array} \right] \left[ \begin{array}{c c} \boldsymbol {I} & - \boldsymbol {A} _ {1 1} ^ {- 1} \boldsymbol {A} _ {1 2} \\ \boldsymbol {0} ^ {\prime} & \boldsymbol {I} \end{array} \right] = \left[ \begin{array}{c c} \boldsymbol {A} _ {1 1} & \boldsymbol {0} \\ \boldsymbol {0} ^ {\prime} & \boldsymbol {A} _ {2 2} - \boldsymbol {A} _ {2 1} \boldsymbol {A} _ {1 1} ^ {- 1} \boldsymbol {A} _ {1 2} \end{array} \right]
$$

关联题与数据　[习题 4.10](../chapter-04/exercise-4-10.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

在 $A_{22}$ 可逆时，用块行消元，将块行 1 减去 $A_{12}A_{22}^{-1}$ 倍块行 2。乘上的块上三角消元矩阵行列式为 1。所得块下三角矩阵的对角块为 $A_{11}-A_{12}A_{22}^{-1}A_{21}$ 与 $A_{22}$，从而得到这两者行列式的乘积。

若 $A_{11}$ 可逆，则用块行 2 减去 $A_{21}A_{11}^{-1}$ 倍块行 1。对角块变为 $A_{11}$ 和 $A_{22}-A_{21}A_{11}^{-1}A_{12}$，取行列式即得第二式。

::::

**来源**　中文教材 PDF 第 167 页 · 英文教材 PDF 第 208 页
