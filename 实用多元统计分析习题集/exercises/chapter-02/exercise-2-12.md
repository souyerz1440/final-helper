---
title: 习题 2.12　对称矩阵行列式与特征值
short_title: 2.12 对称矩阵行列式与特征值
---

[第 2 章题目目录](../chapter-02.md)

## 题目

证明 $p \times p$ 对称方阵 $\mathbf{A}$ 的行列式可表示成其特征值 $\lambda_1, \lambda_2, \dots, \lambda_p$ 的乘积，即 $|\mathbf{A}| = \prod_{i=1}^{p} \lambda_i$ .

提示：由式(2-16)和式(2-20)， $A=P\Lambda P'$ ，其中 $P^{\prime}P=I$ 。由结论2A.11(e)， $|A|=|P\Lambda P'|=$

$$
| P | | \Lambda P ^ {\prime} | = | P | | \Lambda | | P ^ {\prime} | = | \Lambda | | I |, \text {因为} | I | = | P ^ {\prime} P | = | P ^ {\prime} | | P |. \text {运用练习2.11的结论.}
$$

关联题与数据　[习题 2.11](../chapter-02/exercise-2-11.md)

### 本题所用公式

**教材式（2-16）**

$$
A=\sum_{i=1}^k\lambda_i e_i e_i^\top
$$

**教材式（2-20）**

$$
A=P\Lambda P^\top=\sum_{i=1}^k\lambda_i e_i e_i^\top,\qquad P^\top P=I
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

实对称矩阵可写为 $A=Q\operatorname{diag}(\lambda_1,\ldots,\lambda_p)Q^{\mathsf T}$。$Q^{\mathsf T}Q=I$ 给出 $|Q^{\mathsf T}||Q|=1$。对谱分解取行列式，两个正交因子抵消，剩下对角阵的行列式 $\prod_i\lambda_i$。某个特征值为零时，该结论同样成立。

::::

**来源**　中文教材 PDF 第 91 页 · 英文教材 PDF 第 147 页 · 英文解答 PDF 第 32 页
