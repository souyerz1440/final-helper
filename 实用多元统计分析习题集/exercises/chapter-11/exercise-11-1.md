---
title: 习题 11.1　小样本两总体的等先验 Fisher 线性判别
short_title: 11.1 小样本两总体的等先验 Fisher 线性判别
---

[第 11 章题目目录](../chapter-11.md)

## 题目

考虑两个数据集

其中

及

$$
\pmb {X} _ {1} = \left[ \begin{array}{l l} 3 & 7 \\ 2 & 4 \\ 4 & 7 \end{array} \right] \text {和} \pmb {X} _ {2} = \left[ \begin{array}{l l} 6 & 9 \\ 5 & 7 \\ 4 & 8 \end{array} \right]
$$

$$
\bar {x} _ {1} = \left[ \begin{array}{l} 3 \\ 6 \end{array} \right], \bar {x} _ {2} = \left[ \begin{array}{l} 5 \\ 8 \end{array} \right]
$$

$$
\boldsymbol {S} _ {\mathrm{p}} = \left[ \begin{array}{l l} 1 & 1 \\ 1 & 2 \end{array} \right]
$$

(a) 计算式(11-19)中的线性判别函数.

（b）用法则(11-18)，在相同先验概率和相同代价下将观测值 $x_{0}^{\prime}=[2\quad7]$ 分类到总体 $\pi_{1}$ 或总体 $\pi_{2}$ .

### 本题所用公式

**教材式（11-19）**

$$
\hat y=\hat a^\top x=(\bar x_1-\bar x_2)^\top S_{\mathrm{pooled}}^{-1}x
$$

### 本题补充公式

**教材式（11-18）**

$$
(\bar x_1-\bar x_2)^\top S_p^{-1}\left[x_0-\tfrac12(\bar x_1+\bar x_2)\right]\ge\log\frac{c(1\mid2)p_2}{c(2\mid1)p_1}\implies x_0\in R_1
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

#### （a）判别函数

两组均值差为 $(-2,-2)^{\mathsf T}$，$S_{p}^{-1}$ 的两行为 $(2,-1)$ 与 $(-1,1)$。故 $a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})=(-2,0)^{\mathsf T}$，线性得分为 $-2x_{1}$，两组投影均值的中点为 $-8$。

#### （b）新观测分类

等先验且等代价时，得分至少为 $-8$ 划到第 1 组。本题新点 (2,7) 的得分为 $-4$，划到第 1 组。

**（a）** 式（11-19）的线性判别函数为

$$
\hat{y} = (\bar{\boldsymbol{x}}_1 - \bar{\boldsymbol{x}}_2)' \boldsymbol{S}_{\text{合并}}^{-1} \boldsymbol{x} = \hat{\boldsymbol{a}}' \boldsymbol{x}
$$

其中

$$
\boldsymbol{S}_{\text{合并}}^{-1} = \begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}
$$

所以线性判别函数为

$$
\left(\begin{bmatrix} 3 \\ 6 \end{bmatrix} - \begin{bmatrix} 5 \\ 8 \end{bmatrix}\right)' \begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix} \boldsymbol{x} = [-2 \quad 0] \boldsymbol{x} = -2x_1
$$

**（b）** 计算中点

$$
\hat{m} = \frac{1}{2}(\bar{y}_1 + \bar{y}_2) = \frac{1}{2}(\hat{\boldsymbol{a}}' \bar{\boldsymbol{x}}_1 + \hat{\boldsymbol{a}}' \bar{\boldsymbol{x}}_2) = -8
$$

满足下式时，将 $\boldsymbol{x}_0$ 判为 $\pi_1$：

$$
\hat{y}_0 = \hat{\boldsymbol{a}}' \boldsymbol{x}_0 = [-2 \quad 0] \boldsymbol{x}_0 \ge \hat{m} = -8
$$

其余情形将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

对 $\boldsymbol{x}_0' = [2 \quad 7]$，$\hat{y}_0 = [-2 \quad 0] \boldsymbol{x}_0 = -4 > \hat{m} = -8$，因此 $\boldsymbol{x}_0$ 应判入总体 $\pi_1$。

::::

**来源**　中文教材 PDF 第 516 页 · 英文教材 PDF 第 655 页 · 英文解答 PDF 第 285 页
