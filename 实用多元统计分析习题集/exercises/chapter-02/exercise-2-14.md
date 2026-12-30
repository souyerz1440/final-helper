---
title: 习题 2.14　正交相似变换保持特征值
short_title: 2.14 正交相似变换保持特征值
---

[第 2 章题目目录](../chapter-02.md)

## 题目

如果 $Q$ 是正交阵，证明 $\underset{(p\times p)}{Q'} A \underset{(p\times p)}{Q}$ 和 $\underset{(p\times p)}{A}$ 有相同的特征值.

提示：设 $\lambda$ 是 $A$ 的一个特征值，则 $0 = |A - \lambda I|$ 。由练习2.13和结论2A.11(e)，因为 $Q'Q = I$ ，可有 $0 = |Q'| |A - \lambda I|| Q| = |Q'AQ - \lambda I|$ 。

关联题与数据　[习题 2.13](../chapter-02/exercise-2-13.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

$Q^{\mathsf T}AQ-\lambda I=Q^{\mathsf T}(A-\lambda I)Q$。取行列式得 $\operatorname{det}(Q^{\mathsf T}AQ-\lambda I)=\operatorname{det}(A-\lambda I)$，因为 $\operatorname{det}(Q)^{2}=1$。两个特征多项式相同，所以特征值及代数重数均相同。若 $Ae=\lambda e$，则 $Q^{\mathsf T}e$ 是变换后的对应特征向量。

令 $\lambda$ 为 $A$ 的特征值，则 $0 = |A - \lambda I|$。若 $Q$ 正交，按习题 2.13 有 $Q'Q = I$ 和 $|Q'||Q| = 1$。利用结论 2A.11（e）可写成

$$
0 = |Q'| |A - \lambda I| |Q| = |Q' A Q - \lambda I|
$$

从而，若 $Q$ 正交，$\lambda$ 也是 $Q^\top A Q$ 的特征值。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 147 页 · 英文解答 PDF 第 32 页
