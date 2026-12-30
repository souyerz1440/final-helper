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

::::{dropdown} 查看参考答案与解析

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

::::

**来源**　中文教材 PDF 第 427 页 · 英文教材 PDF 第 539 页 · 英文解答 PDF 第 214 页
