---
title: 习题 6.10　单因素观测分解的正交性
short_title: 6.10 单因素观测分解的正交性
---

[第 6 章题目目录](../chapter-06.md)

## 题目

考虑由式(6-34)给出的观测值 $x_{ij}$ 的一元单因子分解式，证明均值向量 $\bar{x}$ 恒垂直于处理效应向量 $(\bar{x}_{1}-\bar{x})u_{1}+(\bar{x}_{2}-\bar{x})u_{2}+\cdots+(\bar{x}_{k}-\bar{x})u_{k}$ ，此处

$$
\boldsymbol {u} _ {1} = \left[ \begin{array}{l} 1 \\ \vdots \\ 1 \\ 0 \\ \vdots \\ 0 \\ 0 \\ \vdots \\ 0 \end{array} \right] \Bigg \} n _ {1}, \boldsymbol {u} _ {2} = \left[ \begin{array}{l} 0 \\ \vdots \\ 0 \\ 1 \\ \vdots \\ 1 \\ 0 \\ \vdots \\ 0 \end{array} \right] \Bigg \} n _ {2}, \dots , \boldsymbol {u} _ {k} = \left[ \begin{array}{l} 0 \\ \vdots \\ 0 \\ 0 \\ \vdots \\ 0 \\ 1 \\ \vdots \\ 1 \end{array} \right] \Bigg \} n _ {k}
$$

### 本题所用公式

**教材式（6-34）**

$$
x_{\ell j}=\bar x+(\bar x_\ell-\bar x)+(x_{\ell j}-\bar x_\ell)
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $u=\sum_{i=1}^k u_i$ 为全 1 向量，总平均部分是 $\bar x\,u$。这里 $u^{\mathsf T}u_i=n_i$，所以它与处理效应向量的内积为
$$
(\bar x\,u)^{\mathsf T}\sum_{i=1}^k(\bar x_i-\bar x)u_i
=\bar x\sum_{i=1}^k n_i(\bar x_i-\bar x)=0.
$$
最后一步来自 $\sum_i n_i\bar x_i=(\sum_i n_i)\bar x$，即总平均按组样本量加权。由此证明两个分解项正交。

::::

**来源**　中文教材 PDF 第 271 页 · 英文教材 PDF 第 344 页 · 英文解答 PDF 第 108 页
