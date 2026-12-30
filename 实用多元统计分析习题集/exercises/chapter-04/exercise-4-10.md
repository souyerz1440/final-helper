---
title: 习题 4.10　分块三角矩阵的行列式
short_title: 4.10 分块三角矩阵的行列式
---

[第 4 章题目目录](../chapter-04.md)

## 题目

证明下列命题：

(a)

$$
\left| \begin{array}{c c} {\bf A} & {\bf 0} \\ {\bf 0 ^ {\prime}} & {\bf B} \end{array} \right| = | {\bf A} | | {\bf B} |
$$

(b)

$$
\left| \begin{array}{c c} {{A}} & {{C}} \\ {{0 ^ {\prime}}} & {{B}} \end{array} \right| = |   A   |   |   B   |  , \text {其中}   |   A   | \neq 0
$$

提示：

(a) $\begin{vmatrix} A & 0 \\ 0' & B \end{vmatrix} = \begin{vmatrix} A & 0 \\ 0' & I \end{vmatrix} \begin{vmatrix} I & 0 \\ 0' & B \end{vmatrix}$ . 将行列式 $\begin{vmatrix} I & 0 \\ 0' & B \end{vmatrix}$ 按第一行展开(见定义 2A.24)，产生

一个1乘一个降低一阶的 $I$ 的同样形式的行列式. 重复此过程, 直到得出 $1 \times |B|$ . 类似的, 将 $\left| \begin{array}{cc} A & 0 \\ 0' & I \end{array} \right|$ 按最后一行展开, 产生 $\left| \begin{array}{cc} A & 0 \\ 0' & I \end{array} \right| = |A|$ .

(b) $\left| \begin{array}{cc}A & C\\ 0' & B \end{array} \right| = \left| \begin{array}{cc}A & 0\\ 0' & B \end{array} \right|\left| \begin{array}{cc}I & A^{-1}C\\ 0' & I \end{array} \right|$ . 但将行列式 $\left| \begin{array}{cc}I & A^{-1}C\\ 0' & I \end{array} \right|$ 按最后一行展开，给出 $\left| \begin{array}{cc}I & A^{-1}C\\ 0' & I \end{array} \right| = 1.$ 再利用(a)的结果.

## 答案与解析

::::{dropdown} 查看参考答案与解析

对分块对角矩阵，Leibniz 展开中非零项只可在各对角块内选置换，所以 $\det\begin{bmatrix}A & 0 \\ 0' & B\end{bmatrix}=\det(A)\det(B)$。

当 $A$ 可逆时，将 $\begin{bmatrix}A & C \\ 0' & B\end{bmatrix}$ 写成 $\begin{bmatrix}A & 0 \\ 0' & B\end{bmatrix}\begin{bmatrix}I & A^{-1}C \\ 0' & I\end{bmatrix}$。右因子是对角为 1 的上三角矩阵，行列式为 1。因此分块上三角矩阵也得到同一乘积。

::::

**来源**　中文教材 PDF 第 167 页 · 英文教材 PDF 第 207 页
