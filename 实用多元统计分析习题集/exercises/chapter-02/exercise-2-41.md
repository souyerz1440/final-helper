---
title: 习题 2.41　正交对比线性变换的均值与协方差
short_title: 2.41 正交对比线性变换的均值与协方差
---

[第 2 章题目目录](../chapter-02.md)

## 题目

给定随机向量 $X' = [X_1, X_2, X_3, X_4]$ ，其均值向量为 $\mu_x' = [3, 2, -2, 0]$ ，协方差矩阵为

$$
\boldsymbol {\Sigma} _ {x} = \left[ \begin{array}{c c c c} 3 & 0 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 3 & 0 \\ 0 & 0 & 0 & 3 \end{array} \right]
$$

设

$$
\mathbf {A} = \left[ \begin{array}{c c c c} 1 & - 1 & 0 & 0 \\ 1 & 1 & - 2 & 0 \\ 1 & 1 & 1 & - 3 \end{array} \right]
$$

(a) 求 AX 的均值 $E(AX)$ .

(b) 求 $\mathrm{Cov}(AX)$ ，即 AX 的方差和协方差.

(c) 哪几对线性组合有零协方差?

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 把 $A$ 的每一行与 $\mu_X=(3,2,-2,0)^{\mathsf T}$ 作内积，得到 $E(AX)=A\mu_X=(1,9,3)^{\mathsf T}$。

**（b）** 因为 $\Sigma_X=3I$，直接得到 $\operatorname{Cov}(AX)=3AA^{\mathsf T}$。 三行两两正交，行长度平方为 2、6、12。因此 $AA^{\mathsf T}=\operatorname{diag}(2,6,12)$，协方差为 $\operatorname{diag}(6, 18, 36)$。

**（c）** 所有非对角元都为零，所以三个线性组合两两不相关。

::::

**来源**　中文教材 PDF 第 96 页 · 英文教材 PDF 第 152 页 · 英文解答 PDF 第 44 页
