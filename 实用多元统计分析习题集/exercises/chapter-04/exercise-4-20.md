---
title: 习题 4.20　变换后的 Wishart 散布矩阵
short_title: 4.20 变换后的 Wishart 散布矩阵
---

[第 4 章题目目录](../chapter-04.md)

## 题目

对练习 4.19 中的随机变量 $X_{1}, X_{2}, \cdots, X_{20}$ ，详细说明以下情况中 $B(19S)B'$ 的分布：

$$
\text {(a)} \boldsymbol {B} = \left[ \begin{array}{c c c c c c} 1 & - 1 / 2 & - 1 / 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & - 1 / 2 & - 1 / 2 & 1 \end{array} \right]
$$

$$
\text {(b)} \mathbf {B} = \left[ \begin{array}{c c c c c c} 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 & 0 \end{array} \right]
$$

关联题与数据　[习题 4.19](../chapter-04/exercise-4-19.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $Z_i=BX_i$。它们是独立同分布的二元正态向量，协方差为 $B\Sigma B^{\mathsf T}$。由 $Z_i-\bar Z=B(X_i-\bar X)$，其散布矩阵为 $B(19S)B^{\mathsf T}$。故两问均有
$$
B(19S)B^{\mathsf T}\sim W_2(B\Sigma B^{\mathsf T},19).
$$

**（a）** 记 $U=X_1-(X_2+X_3)/2$、$V=X_6-(X_4+X_5)/2$，其中 $X_j$ 在此表示一次六维观测的第 $j$ 个分量。尺度矩阵的三个不同元素为
$$
\begin{aligned}
\operatorname{Var}(U)&=\sigma_{11}+\tfrac14(\sigma_{22}+\sigma_{33}+2\sigma_{23})-\sigma_{12}-\sigma_{13},\\
\operatorname{Var}(V)&=\sigma_{66}+\tfrac14(\sigma_{44}+\sigma_{55}+2\sigma_{45})-\sigma_{46}-\sigma_{56},\\
\operatorname{Cov}(U,V)&=\sigma_{16}-\tfrac12(\sigma_{14}+\sigma_{15}+\sigma_{26}+\sigma_{36})
+\tfrac14(\sigma_{24}+\sigma_{25}+\sigma_{34}+\sigma_{35}).
\end{aligned}
$$

**（b）** 变换直接选出第 1、3 个分量，尺度矩阵为 $\begin{bmatrix}\sigma_{11}&\sigma_{13}\\\sigma_{13}&\sigma_{33}\end{bmatrix}$，自由度仍为 19。

::::

**来源**　中文教材 PDF 第 169 页 · 英文教材 PDF 第 210 页 · 英文解答 PDF 第 58 页
