---
title: 习题 4.17　两个独立样本线性组合的二阶矩
short_title: 4.17 两个独立样本线性组合的二阶矩
---

[第 4 章题目目录](../chapter-04.md)

## 题目

设 $X_{1}, X_{2}, X_{3}, X_{4}$ 和 $X_{5}$ 是有均值向量 $\mu$ 和协方差矩阵 $\Sigma$ 的独立同分布随机向量，试对这些随机向量的两个线性组合

$$
\frac {1}{5} \mathbf {X} _ {1} + \frac {1}{5} \mathbf {X} _ {2} + \frac {1}{5} \mathbf {X} _ {3} + \frac {1}{5} \mathbf {X} _ {4} + \frac {1}{5} \mathbf {X} _ {5}
$$

和

$$
\boldsymbol {X} _ {1} - \boldsymbol {X} _ {2} + \boldsymbol {X} _ {3} - \boldsymbol {X} _ {4} + \boldsymbol {X} _ {5}
$$

分别求均值向量和协方差矩阵，并求这两个线性组合之间的协方差.

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $V_1=(X_1+\cdots+X_5)/5$，$V_2=X_1-X_2+X_3-X_4+X_5$。因为不同 $X_i$ 独立，任意系数向量 $a,b$ 给出
$\operatorname{Cov}(\sum_i a_iX_i,\sum_i b_iX_i)=(\sum_i a_ib_i)\Sigma$。

- $V_1$ 的系数和为 1，平方和为 $5/25$，故 $E(V_1)=\mu$、$\operatorname{Cov}(V_1)=\Sigma/5$。
- $V_2$ 的系数和为 1，平方和为 5，故 $E(V_2)=\mu$、$\operatorname{Cov}(V_2)=5\Sigma$。
- 对应系数乘积之和为 $(1-1+1-1+1)/5=1/5$，故 $\operatorname{Cov}(V_1,V_2)=\Sigma/5$。

::::

**来源**　中文教材 PDF 第 169 页 · 英文教材 PDF 第 209 页 · 英文解答 PDF 第 57 页
