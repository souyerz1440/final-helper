---
title: 习题 5.15　互斥类别指示变量的均值与协方差
short_title: 5.15 互斥类别指示变量的均值与协方差
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设 $X_{ji}$ 和 $X_{jk}$ 分别为 $\boldsymbol{X}_{j}$ 的第 $i$ 个分量与第 $k$ 个分量.

(a) 证明 $\mu_{i} = E(X_{ji}) = p_{i}, \sigma_{ii} = \mathrm{Var}(X_{ji}) = p_{i}(1 - p_{i}), i = 1,2,\dots,p.$

(b) 证明 $\sigma_{ik} = \operatorname{Cov}(X_{ji}, X_{jk}) = -p_i p_k, i \neq k$ . 并说明此协方差为何必为负值.

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）均值和方差

$X_{ji}$ 取 1 的概率为 $p_i$，取 0 的概率为 $1-p_i$。因此 $E(X_{ji})=p_i$。由 $X_{ji}^2=X_{ji}$，
$\operatorname{Var}(X_{ji})=E(X_{ji}^2)-[E(X_{ji})]^2=p_i(1-p_i)$。

### （b）不同类别的协方差

同一人不能同时属于两个互斥类别。因此当 $i\ne k$ 时，$X_{ji}X_{jk}=0$，从而
$$
\operatorname{Cov}(X_{ji},X_{jk})=0-p_i p_k=-p_i p_k.
$$
当两类概率均大于零时协方差严格为负；若一类概率为零，协方差也为零。

::::

**来源**　中文教材 PDF 第 214 页 · 英文教材 PDF 第 270 页 · 英文解答 PDF 第 84 页
