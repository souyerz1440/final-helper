---
title: 习题 11.18　判别规则、先验代价与误判率
short_title: 11.18 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

B 定义为 $c(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})'$ ，c 为常数。验证 $e=c\Sigma^{-1}(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})$ 是 $\Sigma^{-1}B$ 的特征向量，其中 $\Sigma$ 为一个协方差矩阵。

## 答案与解析

::::{dropdown} 查看参考答案与解析

向量 $\boldsymbol{e} = c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)$ 是 $\boldsymbol{\Sigma}^{-1}\boldsymbol{B}$ 的特征向量，因为

$$
\begin{aligned}
\boldsymbol{\Sigma}^{-1}\boldsymbol{B}\boldsymbol{e} &= \boldsymbol{\Sigma}^{-1} \cdot c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)' \cdot c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) \\
&= \left[c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)\right] \cdot c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) \\
&= \lambda \boldsymbol{e},
\end{aligned}
$$

其中对应特征值为 $\lambda = c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)$。

::::

**来源**　中文教材 PDF 第 520 页 · 英文教材 PDF 第 658 页 · 英文解答 PDF 第 299 页
