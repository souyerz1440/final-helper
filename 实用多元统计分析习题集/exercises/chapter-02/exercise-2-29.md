---
title: 习题 2.29　按变量顺序重排协方差分块
short_title: 2.29 按变量顺序重排协方差分块
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑任意随机向量 $X' = [X_{1}, X_{2}, X_{3}, X_{4}, X_{5}]$ 和均值向量 $\mu' = [\mu_{1}, \mu_{2}, \mu_{3}, \mu_{4}, \mu_{5}]$ . 划分 X 为

$$
\boldsymbol {X} = \left[ \begin{array}{l} \boldsymbol {X} ^ {(1)} \\ \dots \\ \boldsymbol {X} ^ {(2)} \end{array} \right]
$$

其中

$$
\pmb {X} ^ {(1)} = \left[ \begin{array}{c} {{\pmb {X} _ {1}}} \\ {{\pmb {X} _ {2}}} \end{array} \right] \quad \text {和} \quad \pmb {X} ^ {(2)} = \left[ \begin{array}{c} {{\pmb {X} _ {3}}} \\ {{\pmb {X} _ {4}}} \\ {{\pmb {X} _ {5}}} \end{array} \right]
$$

设 $\pmb{\Sigma}$ 是 $X$ 的协方差矩阵，一般元素为 $\sigma_{ik}$ . 划分 $\pmb{\Sigma}$ 为 $X^{(1)}$ 和 $X^{(2)}$ 的协方差矩阵，以及 $X^{(1)}$ 的一个元素和 $X^{(2)}$ 的一个元素的协方差矩阵.

## 答案与解析

::::{dropdown} 查看参考答案与解析

两组分别按 $(1,2)$ 与 $(3,4,5)$ 排列。$\Sigma_{11}=\begin{bmatrix}\sigma_{11}&\sigma_{12}\\\sigma_{21}&\sigma_{22}\end{bmatrix}$，$\Sigma_{22}$ 是 $\Sigma$ 的第 3 至 5 行和第 3 至 5 列组成的三阶矩阵。

$\Sigma_{12}=\begin{bmatrix}\sigma_{13}&\sigma_{14}&\sigma_{15}\\\sigma_{23}&\sigma_{24}&\sigma_{25}\end{bmatrix}$，$\Sigma_{21}=\Sigma_{12}^{\mathsf T}$。$\Sigma_{12}$ 的行索引取自第一组、列索引取自第二组。

$$
\Sigma = \left[ \begin{array}{c c | c c c} \sigma_{11} & \sigma_{12} & \sigma_{13} & \sigma_{14} & \sigma_{15} \\ \sigma_{21} & \sigma_{22} & \sigma_{23} & \sigma_{24} & \sigma_{25} \\ \hline \sigma_{31} & \sigma_{32} & \sigma_{33} & \sigma_{34} & \sigma_{35} \\ \sigma_{41} & \sigma_{42} & \sigma_{43} & \sigma_{44} & \sigma_{45} \\ \sigma_{51} & \sigma_{52} & \sigma_{53} & \sigma_{54} & \sigma_{55} \end{array} \right] = \left[ \begin{array}{c | c} \Sigma_{11} & \Sigma_{12} \\ \hline \Sigma_{21} & \Sigma_{22} \end{array} \right]
$$

::::

**来源**　中文教材 PDF 第 94 页 · 英文教材 PDF 第 150 页 · 英文解答 PDF 第 38 页
