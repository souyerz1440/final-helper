---
title: 习题 2.40　随机矩阵求期望的线性性质
short_title: 2.40 随机矩阵求期望的线性性质
---

[第 2 章题目目录](../chapter-02.md)

## 题目

证明式(2-24): $E(X + Y) = E(X) + E(Y)$ 和 $E(AXB) = AE(X)B$ .

提示： $X+Y$ 的第 $(i,j)$ 个元素为 $X_{ij}+Y_{ij}$ ，由期望的性质有 $E(X_{ij}+Y_{ij})=E(X_{ij})+E(Y_{ij})$ 。量 $E(X_{ij})+E(Y_{ij})$ 是 $E(X)+E(Y)$ 的第 $(i,j)$ 个元素。接下来（参考练习 2.39），$AXB$ 的第 $(i,j)$ 个元素是 $\sum_{l}\sum_{k}a_{il}X_{lk}b_{kj}$ ，由期望的加法性质，

$$
E \left(\sum_{l} \sum_{k} a_{il} X_{lk} b_{kj}\right) = \sum_{l} \sum_{k} a_{il} E(X_{lk}) b_{kj}
$$

这是 $AE(X)B$ 的第 $(i,j)$ 个元素.

关联题与数据　[习题 2.39](../chapter-02/exercise-2-39.md)

### 本题所用公式

**教材式（2-24）**

$$
E(X+Y)=E(X)+E(Y),\qquad E(AXB)=AE(X)B
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

期望逐元素定义，所以第 $(i,j)$ 元满足 $E(X_{ij}+Y_{ij})=E(X_{ij})+E(Y_{ij})$。同理，当 $A$、$B$ 为确定矩阵时，$E[(AXB)_{ij}]=\sum_{l}\sum_{k}a_{il} E(X_{lk})b_{kj}$，恰为 $AE(X)B$ 的第 $(i,j)$ 元。

::::

**来源**　中文教材 PDF 第 96 页 · 英文教材 PDF 第 152 页
