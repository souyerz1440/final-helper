---
title: 习题 2.19　正定矩阵平方根的谱分解性质
short_title: 2.19 正定矩阵平方根的谱分解性质
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设 $A_{(m\times m)}^{1/2}=\sum_{i=1}^{m}\sqrt{\lambda_{i}}e_{i}e_{i}^{\prime}=P\Lambda^{1/2}P^{\prime}$ ，其中 $PP^{\prime}=P^{\prime}P=I$ 。（$\lambda_{i}$ 和 $e_{i}$ 是矩阵 $A$ 的特征值和对应的标准化特征向量。）证明式(2-22)中平方根矩阵的性质(1)～(4)。

### 本题所用公式

**教材式（2-22）**

$$
A^{1/2}=P\Lambda^{1/2}P^\top=\sum_{i=1}^p\sqrt{\lambda_i}\,e_i e_i^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $A=P\Lambda P^{\mathsf T}$，其中 $\Lambda$ 的各对角元 $\lambda_{j}>0$，令 $B=A^{1/2}=P\Lambda^{1/2}P^{\mathsf T}$。

1. **对称性**：$B^{\mathsf T}=(P\Lambda^{1/2}P^{\mathsf T})^{\mathsf T}=P\Lambda^{1/2}P^{\mathsf T}=B$，即 $(A^{1/2})^{\mathsf T}=A^{1/2}$。
2. **平方还原**：利用 $P^{\mathsf T}P=I$，有 $B^{2}=P\Lambda^{1/2}P^{\mathsf T}P\Lambda^{1/2}P^{\mathsf T}=P\Lambda P^{\mathsf T}=A$，即 $A^{1/2}A^{1/2}=A$。
3. **逆矩阵**：由于 $\lambda_{j}>0$，$B$ 可逆且 $(A^{1/2})^{-1}=P\Lambda^{-1/2}P^{\mathsf T}=\sum_{i=1}^{m}\lambda_{i}^{-1/2}e_{i}e_{i}^{\mathsf T}=A^{-1/2}$。
4. **乘积恒等式**：直接相乘得 $A^{1/2}A^{-1/2}=A^{-1/2}A^{1/2}=P\Lambda^{1/2}\Lambda^{-1/2}P^{\mathsf T}=I$，且 $A^{-1/2}A^{-1/2}=P\Lambda^{-1}P^{\mathsf T}=A^{-1}$（同时也有 $A^{-1/2}AA^{-1/2}=I$）。此外 $A^{1/2}$ 的特征值为 $\sqrt{\lambda_j}>0$，故其正定，并与 $A$、$A^{-1/2}$ 共用特征向量。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页
