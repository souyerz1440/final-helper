---
title: 习题 2.8　不定矩阵的特征值与谱分解
short_title: 2.8 不定矩阵的特征值与谱分解
---

[第 2 章题目目录](../chapter-02.md)

## 题目

给定矩阵

$$
\mathbf {A} = \left[ \begin{array}{c c} 1 & 2 \\ 2 & - 2 \end{array} \right]
$$

求特征值 $\lambda_{1}$ 和 $\lambda_{2}$ ，并求相应的标准化特征向量 $e_{1}$ 和 $e_{2}$ 。确定 A 的谱分解(2-16).

### 本题补充公式

**教材式（2-16）**

$$
A=\sum_{i=1}^k\lambda_i e_i e_i^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

特征方程为 $(1-\lambda)(-2-\lambda)-4=(\lambda-2)(\lambda+3)=0$。在 $\lambda_1=2$ 时有 $e_{11}=2e_{12}$，在 $\lambda_2=-3$ 时有 $e_{22}=-2e_{21}$。取单位向量
$e_1=(2,1)^{\mathsf T}/\sqrt5$、$e_2=(1,-2)^{\mathsf T}/\sqrt5$。

两个向量正交，因此谱分解为
$$
A=2e_1e_1^{\mathsf T}-3e_2e_2^{\mathsf T}
=\frac25\begin{bmatrix}4&2\\2&1\end{bmatrix}
-\frac35\begin{bmatrix}1&-2\\-2&4\end{bmatrix}.
$$

::::

**来源**　中文教材 PDF 第 91 页 · 英文教材 PDF 第 147 页 · 英文解答 PDF 第 30 页
