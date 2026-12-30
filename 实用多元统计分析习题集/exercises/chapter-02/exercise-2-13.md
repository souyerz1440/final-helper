---
title: 习题 2.13　正交矩阵的行列式
short_title: 2.13 正交矩阵的行列式
---

[第 2 章题目目录](../chapter-02.md)

## 题目

若 $Q$ 是 $p \times p$ 正交阵，证明 $|Q| = +1$ 或-1.

提示： $|QQ'|=|I|$ . 又从结论 2A.11， $|QQ'|=|Q||Q'|=|Q|^2$ . 这样， $|Q|^2=|I|$ . 现在利用练习 2.11 的结论.

关联题与数据　[习题 2.11](../chapter-02/exercise-2-11.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

由 $QQ^{\mathsf T}=I$ 和行列式的乘法性，$1=\operatorname{det}(I)=\operatorname{det}(Q)\operatorname{det}(Q^{\mathsf T})=\operatorname{det}(Q)^{2}$。由于 Q 为实矩阵，det(Q) 只能取 1 或 $-1$。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 147 页
