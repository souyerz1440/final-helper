---
title: 习题 3.17　随机向量独立推出分量独立
short_title: 3.17 随机向量独立推出分量独立
---

[第 3 章题目目录](../chapter-03.md)

## 题目

证明如果 $X_{(p \times 1)}$ 和 $Z_{(q \times 1)}$ 是独立的，则 $X$ 的每个分量与 $Z$ 的每个分量也是独立的。提示：由独立性

$$
P [ X _ {1} \leqslant x _ {1}, X _ {2} \leqslant x _ {2}, \dots , X _ {p} \leqslant x _ {p} \text {和} Z _ {1} \leqslant z _ {1}, \dots , Z _ {q} \leqslant z _ {q} ]
$$

$$
= P \left[ X _ {1} \leqslant x _ {1}, X _ {2} \leqslant x _ {2}, \dots , X _ {p} \leqslant x _ {p} \right] \cdot P \left[ Z _ {1} \leqslant z _ {1}, \dots , Z _ {q} \leqslant z _ {q} \right],
$$

令 $x_{2},\cdots,x_{p}$ 和 $z_{2},\cdots,z_{q}$ 趋向无穷大，得到，对所有 $x_{1},z_{1}$

$$
P [ X _ {1} \leqslant x _ {1} \text {和} Z _ {1} \leqslant z _ {1} ] = P [ X _ {1} \leqslant x _ {1} ] \cdot P [ Z _ {1} \leqslant z _ {1} ]
$$

所以 $X_{1}, Z_{1}$ 是独立的. 对于其他对重复该过程.

## 答案与解析

::::{dropdown} 查看参考答案与解析

任取两个指标 $j,k$ 和 Borel 集合 $A,B$。事件 $\{X_{j}\in A\}$ 属于 $X$ 生成的 $\sigma$ 代数，$\{Z_{k}\in B\}$ 属于 $Z$ 生成的 $\sigma$ 代数。由随机向量独立，联合事件的概率等于两事件概率的乘积。因此任取的一对分量 $X_{j}$ 与 $Z_{k}$ 独立。

::::

**来源**　中文教材 PDF 第 125 页 · 英文教材 PDF 第 90 页
