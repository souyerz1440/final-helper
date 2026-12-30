---
title: 习题 4.15　中心化后的交叉项消失
short_title: 4.15 中心化后的交叉项消失
---

[第 4 章题目目录](../chapter-04.md)

## 题目

证明 $\sum_{j=1}^{n}(x_j - \bar{x})(\bar x-\mu)^{\mathsf T}$ 和 $\sum_{j=1}^{n} (\bar{x} - \mu)(x_j-\bar x)^{\mathsf T}$ 二者皆为 $p \times p$ 的零矩阵，此处

$x_{j}^{\prime}=\left[x_{j1},x_{j2},\cdots,x_{jp}\right],j=1,2,\cdots,n$ 和

$$
\bar {x} = \frac {1}{n} \sum_ {j = 1} ^ {n} x _ {j}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

由样本均值的定义，$\sum_j(x_j-\bar x)=\sum_j x_j-n\bar x=0$。因此
$$
\sum_j(x_j-\bar x)(\bar x-\mu)^{\mathsf T}
=\left[\sum_j(x_j-\bar x)\right](\bar x-\mu)^{\mathsf T}=0.
$$
另一交叉项是该矩阵的转置，也等于零。这正是以 $\bar x$ 为中心展开 $\sum_j(x_j-\mu)(x_j-\mu)^{\mathsf T}$ 时两项消失的原因。

::::

**来源**　中文教材 PDF 第 168 页 · 英文教材 PDF 第 209 页 · 英文解答 PDF 第 57 页
