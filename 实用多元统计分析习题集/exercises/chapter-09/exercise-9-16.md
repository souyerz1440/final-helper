---
title: 习题 9.16　因子载荷、共同度与因子得分
short_title: 9.16 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

证明由式(9-50)构造的因子得分有样本均值向量0和零样本协方差.

### 本题所用公式

**教材式（9-50）**

$$
\hat f_j=(\widehat L^\top\widehat\Psi^{-1}\widehat L)^{-1}\widehat L^\top\widehat\Psi^{-1}(x_j-\bar x)
$$

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

由式（9-50）及唯一性条件 $\hat{L}'\hat{\Psi}^{-1}\hat{L} = \hat{\Delta}$（对角矩阵），有

$$
\hat{\boldsymbol{f}}_{j} = \hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}})
$$

于是样本均值向量为

$$
\bar{\hat{\boldsymbol{f}}} = \frac{1}{n}\sum_{j=1}^{n}\hat{\boldsymbol{f}}_{j} = \frac{1}{n}\hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}\sum_{j=1}^{n}(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}}) = \boldsymbol{0}
$$

又由于

$$
\hat{\boldsymbol{f}}_{j}\hat{\boldsymbol{f}}_{j}' = \hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}})(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}})'\hat{\Psi}^{-1}\hat{L}\hat{\Delta}^{-1}
$$

求和得

$$
\sum_{j=1}^{n}\hat{\boldsymbol{f}}_{j}\hat{\boldsymbol{f}}_{j}' = \hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}\left[\sum_{j=1}^{n}(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}})(\boldsymbol{x}_{j} - \bar{\boldsymbol{x}})'\right]\hat{\Psi}^{-1}\hat{L}\hat{\Delta}^{-1} = n\hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}S_{n}\hat{\Psi}^{-1}\hat{L}\hat{\Delta}^{-1}
$$

利用极大似然方程式（9A-1），即 $S_{n}\hat{\Psi}^{-1}\hat{L} = \hat{L}(I + \hat{\Delta})$，代入上式得

$$
\begin{aligned}
\sum_{j=1}^{n}\hat{\boldsymbol{f}}_{j}\hat{\boldsymbol{f}}_{j}'
&= n\hat{\Delta}^{-1}\hat{L}'\hat{\Psi}^{-1}\hat{L}(I + \hat{\Delta})\hat{\Delta}^{-1} \\
&= n\hat{\Delta}^{-1}\hat{\Delta}(I + \hat{\Delta})\hat{\Delta}^{-1} = n(I + \hat{\Delta}^{-1})
\end{aligned}
$$

从而因子得分的样本协方差矩阵 $\frac{1}{n-1}\sum_{j=1}^{n}\hat{\boldsymbol{f}}_{j}\hat{\boldsymbol{f}}_{j}' = \frac{n}{n-1}(I + \hat{\Delta}^{-1})$ 为对角矩阵。因此因子得分的样本均值向量为零，各因子得分之间的样本协方差为零。

**来源**　中文教材 PDF 第 427 页 · 英文教材 PDF 第 539 页 · 英文解答 PDF 第 214 页
