---
title: 习题 4.14　正态向量的分块独立性
short_title: 4.14 正态向量的分块独立性
---

[第 4 章题目目录](../chapter-04.md)

## 题目

若 X 的分布为 $N_p(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 且 $|\boldsymbol{\Sigma}| \neq 0$ ，试证明若 $\boldsymbol{\Sigma}_{12} = \underset{(q \times (p - q))}{0}$ ，则联合密度可写成 $X_{1}$ 和 $X_{2}$ 的两个边缘密度的乘积.

提示：用分块乘法证明 $\begin{bmatrix} \pmb{\Sigma}_{11}^{-1} & \pmb{0} \\ \pmb{0}' & \pmb{\Sigma}_{22}^{-1} \end{bmatrix}$ 为 $\pmb{\Sigma} = \begin{bmatrix} \pmb{\Sigma}_{11} & \pmb{0} \\ \pmb{0}' & \pmb{\Sigma}_{22} \end{bmatrix}$ 的逆. 然后写出

$$
\begin{aligned}
(x - \mu) ^ {\prime} \Sigma^ {- 1} (x - \mu) &= \left[ (x _ {1} - \mu_ {1}) ^ {\prime},\; (x _ {2} - \mu_ {2}) ^ {\prime} \right] \left[ \begin{array}{c c} \Sigma_ {1 1} ^ {- 1} & 0 \\ 0 ^ {\prime} & \Sigma_ {2 2} ^ {- 1} \end{array} \right] \left[ \begin{array}{c} x _ {1} - \mu_ {1} \\ x _ {2} - \mu_ {2} \end{array} \right] \\
&= \left(x _ {1} - \mu_ {1}\right) ^ {\prime} \Sigma_ {1 1} ^ {- 1} \left(x _ {1} - \mu_ {1}\right) + \left(x _ {2} - \mu_ {2}\right) ^ {\prime} \Sigma_ {2 2} ^ {- 1} \left(x _ {2} - \mu_ {2}\right)
\end{aligned}
$$

由练习4.10(a)注意到 $|\pmb{\Sigma}| = |\pmb{\Sigma}_{11}| |\pmb{\Sigma}_{22}|$ ，便可分解为联合密度。

关联题与数据　[习题 4.10](../chapter-04/exercise-4-10.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

$\Sigma _{12}=0$ 时，$\Sigma $ 与 $\Sigma ^{-1}$ 均为块对角矩阵。行列式为 $\vert \Sigma _{11}\vert \vert \Sigma _{22}\vert $，平方距离为两组自身平方距离之和。将它们代入联合密度，得到两个分别只含 $x_{1}$ 与 $x_{2}$ 的正态密度之积，由此可知两个子向量独立。

::::

**来源**　中文教材 PDF 第 168 页 · 英文教材 PDF 第 209 页
