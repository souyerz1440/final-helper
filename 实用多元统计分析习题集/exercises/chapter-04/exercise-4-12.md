---
title: 习题 4.12　分块逆矩阵的左上块
short_title: 4.12 分块逆矩阵的左上块
---

[第 4 章题目目录](../chapter-04.md)

## 题目

若 A 为对称矩阵, 证明

$$
\mathbf {A} ^ {- 1} = \left[ \begin{array}{c c} \mathbf {I} & \mathbf {0} \\ - \mathbf {A} _ {2 2} ^ {- 1} \mathbf {A} _ {2 1} & \mathbf {I} \end{array} \right] \left[ \begin{array}{c c} (\mathbf {A} _ {1 1} - \mathbf {A} _ {1 2} \mathbf {A} _ {2 2} ^ {- 1} \mathbf {A} _ {2 1}) ^ {- 1} & \mathbf {0} \\ \mathbf {0} ^ {\prime} & \mathbf {A} _ {2 2} ^ {- 1} \end{array} \right] \left[ \begin{array}{c c} \mathbf {I} & - \mathbf {A} _ {1 2} \mathbf {A} _ {2 2} ^ {- 1} \\ \mathbf {0} ^ {\prime} & \mathbf {I} \end{array} \right]
$$

因此， $(A_{11} - A_{12}A_{22}^{-1}A_{21})^{-1}$ 是 $A^{-1}$ 的左上角的块.

提示：用 $\left[ \begin{array}{cc}I & -A_{12}A_{22}^{-1}\\ 0' & I \end{array} \right]^{-1}$ 左乘练习4.11提示中的表达式，并用 $\left[ \begin{array}{cc}I & 0\\ -A_{22}^{-1}A_{21} & I \end{array} \right]^{-1}$ 右乘该式，最后对所得结果取逆.

关联题与数据　[习题 4.11](../chapter-04/exercise-4-11.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $T=A_{11}-A_{12}A_{22}^{-1}A_{21}$。先利用块行消元消去右上块，再利用块列消元消去左下块，得到 $LAR=\operatorname{diag}(T,A_{22})$。L 是单位对角的块上三角矩阵，右乘的 R 为其转置。

取逆得 $A^{-1}=R\cdot \operatorname{diag}(T^{-1},A_{22}^{-1})\cdot L$。R 的第一块行为 [I,0]，L 的第一块列为 $[I,0]^{\mathsf T}$，因此逆矩阵的左上块是 $T^{-1}$。

::::

**来源**　中文教材 PDF 第 168 页 · 英文教材 PDF 第 208 页
