---
title: 习题 2.22　两行三列矩阵的奇异值分解
short_title: 2.22 两行三列矩阵的奇异值分解
---

[第 2 章题目目录](../chapter-02.md)

## 题目

(参见结论 2A.15) 利用矩阵

$$
\mathbf {A} = \left[ \begin{array}{c c c} 4 & 8 & 8 \\ 3 & 6 & - 9 \end{array} \right]
$$

(a) 计算 $AA'$ 及其特征值和特征向量.

(b) 计算 $A^{\prime}A$ 及其特征值和特征向量. 核对非零特征值与 (a) 中是否一样.

(c) 求出 A 的奇异值分解.

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）左侧 Gram 矩阵

$AA^{\mathsf T}=\begin{bmatrix}144&-12\\-12&126\end{bmatrix}$。求行列式得特征方程 $(\lambda-150)(\lambda-120)=0$。单位特征向量可取 $u_1=(2,-1)^{\mathsf T}/\sqrt5$、$u_2=(1,2)^{\mathsf T}/\sqrt5$。

### （b）右侧 Gram 矩阵

$$
A^{\mathsf T}A=\begin{bmatrix}25&50&5\\50&100&10\\5&10&145\end{bmatrix}.
$$
由 $v_i=A^{\mathsf T}u_i/\sqrt{\lambda_i}$ 得 $v_1=(1,2,5)^{\mathsf T}/\sqrt{30}$、$v_2=(1,2,-1)^{\mathsf T}/\sqrt6$，对应相同的非零特征值 150、120。最后取 $v_3=(-2,1,0)^{\mathsf T}/\sqrt5$，因为 $Av_3=0$，对应零特征值。

### （c）奇异值分解

取 $U=[u_1,u_2]$、$V=[v_1,v_2,v_3]$，则
$$
A=U\begin{bmatrix}\sqrt{150}&0&0\\0&\sqrt{120}&0\end{bmatrix}V^{\mathsf T}.
$$
这三列的作用依次为 $Av_1=\sqrt{150}u_1$、$Av_2=\sqrt{120}u_2$、$Av_3=0$。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页 · 英文解答 PDF 第 35 页
