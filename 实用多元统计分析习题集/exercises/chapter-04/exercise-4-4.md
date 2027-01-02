---
title: 习题 4.4　三元正态线性组合分布与独立向量构造
short_title: 4.4 三元正态线性组合分布与独立向量构造
---

[第 4 章题目目录](../chapter-04.md)

## 题目

设 X 服从 $\mu'=[2,-3,1]$ 和

$$
\boldsymbol {\Sigma} = \left[ \begin{array}{l l l} 1 & 1 & 1 \\ 1 & 3 & 2 \\ 1 & 2 & 2 \end{array} \right]
$$

的 $N_{3}(\pmb{\mu},\pmb{\Sigma})$

(a) 求 $3X_{1}-2X_{2}+X_{3}$ 的分布.

(b) 如果必要, 重新给变量标号, 并求一个 $2 \times 1$ 向量 $\pmb{a}$ , 使得 $X_{2}$ 与 $X_{2} - a^{\prime}\begin{bmatrix} X_{1}\\ X_{3} \end{bmatrix}$ 相互独立.

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 取 $a=(3,-2,1)^{\mathsf T}$。线性组合仍服从正态，$a^{\mathsf T}\mu=6+6+1=13$，$\Sigma a=(2,-1,1)^{\mathsf T}$，故方差 $a^{\mathsf T}\Sigma a=9$。分布为 $N(13,9)$。

**（b）** 记 $Y=X_2-a_1X_1-a_3X_3$，则 $\operatorname{Cov}(X_2,Y)=3-a_1-2a_3$。由于 $(X_2,Y)$ 联合正态，只需令 $a_1+2a_3=3$。例如取 $a=(1,1)^{\mathsf T}$。

::::

**来源**　中文教材 PDF 第 166 页 · 英文教材 PDF 第 206 页 · 英文解答 PDF 第 56 页
