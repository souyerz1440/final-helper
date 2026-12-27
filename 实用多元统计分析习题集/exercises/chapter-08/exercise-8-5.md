---
title: 习题 8.5　主成分、解释方差与得分
short_title: 8.5 主成分、解释方差与得分
---

[第 8 章题目目录](../chapter-08.md)

## 题目

(a) 求相关系数矩阵 $\rho$ 的特征值，

$$
\boldsymbol {\rho} = \left[ \begin{array}{c c c} 1 & \rho & \rho \\ \rho & 1 & \rho \\ \rho & \rho & 1 \end{array} \right]
$$

你的结果与式(8-16)和式(8-17)相一致吗?

(b) 验证式(8-15)给出的 $p \times p$ 矩阵 $\rho$ 的特征值-特征向量对.

### 本题所用公式

**教材式（8-15）**

$$
R=(1-r)I_p+r\mathbf1\mathbf1^\top
$$

**教材式（8-16）**

$$
\lambda_1=1+(p-1)r
$$

**教材式（8-17）**

$$
e_1=p^{-1/2}\mathbf1
$$

## 答案与解析

### 解题思路

按题意使用协方差 S 或相关矩阵 R，将特征值从大到小排列。第 j 个系数为单位特征向量 $e_{j}$，第 j 个方差解释率为 $\lambda _{j}/\sum_k\lambda_k$。

用同一中心化或标准化规则形成数据矩阵，得分为各行乘 $e_{j}$。若要解读变量与成分的关系，可比较载荷及方向，并说明得分图中的组别、离群点或主要变化轴。

### 参考解答

**（a）** $\boldsymbol{\rho}$ 的特征值满足

$$
\left| \boldsymbol{\rho} - \lambda \mathbf{I} \right| = (1 - \lambda)^{3} + 2 \rho^{3} - 3 (1 - \lambda) \rho^{2} = 0
$$

等价地，$(1 + 2\rho - \lambda)(1 - \rho - \lambda)^{2} = 0$。因此特征值为 $\lambda_{1} = 1 + 2\rho$，$\lambda_{2} = \lambda_{3} = 1 - \rho$，与 $p = 3$ 情形下的式（8-16）一致。

将 $\lambda_1 = 1 + 2\rho$ 代入 $(\boldsymbol{\rho} - \lambda_1 \mathbf{I})\mathbf{e}_1 = \mathbf{0}$，得 $e_{11} = e_{12} = e_{13}$，归一化后有 $\mathbf{e}_1 = \frac{1}{\sqrt{3}}(1, 1, 1)^{\top}$，与式（8-17）一致。

**（b）** 将式（8-15）写为 $\boldsymbol{\rho} = (1 - \rho)\mathbf{I}_p + \rho \mathbf{1}\mathbf{1}^{\top}$，直接相乘得

$$
\boldsymbol{\rho} \left(\frac{1}{\sqrt{p}} \mathbf{1}\right) = (1 - \rho)\frac{1}{\sqrt{p}}\mathbf{1} + \rho \frac{p}{\sqrt{p}}\mathbf{1} = \bigl[1 + (p - 1)\rho\bigr] \left(\frac{1}{\sqrt{p}} \mathbf{1}\right)
$$

由此验证第一组特征值 $\lambda_1 = 1 + (p-1)\rho$ 与单位特征向量 $\mathbf{e}_1 = p^{-1/2}\mathbf{1}$。对任意与 $\mathbf{e}_1$ 正交（即满足 $\mathbf{1}^{\top}\mathbf{e}_i = 0$）的单位向量 $\mathbf{e}_i$（$i = 2, 3, \ldots, p$），有

$$
\boldsymbol{\rho} \mathbf{e}_{i} = (1 - \rho)\mathbf{e}_{i} + \rho \mathbf{1}(\mathbf{1}^{\top}\mathbf{e}_{i}) = (1 - \rho)\mathbf{e}_{i}
$$

由此验证其余 $p-1$ 个特征值均为 $\lambda_i = 1 - \rho$。

**来源**　中文教材 PDF 第 376 页 · 英文教材 PDF 第 476 页 · 英文解答 PDF 第 170 页
