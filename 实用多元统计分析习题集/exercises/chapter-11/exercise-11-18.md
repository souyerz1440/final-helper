---
title: 习题 11.18　判别规则、先验代价与误判率
short_title: 11.18 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

B 定义为 $c(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})'$ ，c 为常数。验证 $e=c\Sigma^{-1}(\boldsymbol{\mu}_{1}-\boldsymbol{\mu}_{2})$ 是 $\Sigma^{-1}B$ 的特征向量，其中 $\Sigma$ 为一个协方差矩阵。

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

向量 $\boldsymbol{e} = c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)$ 是 $\boldsymbol{\Sigma}^{-1}\boldsymbol{B}$ 的特征向量，因为

$$
\begin{aligned}
\boldsymbol{\Sigma}^{-1}\boldsymbol{B}\boldsymbol{e} &= \boldsymbol{\Sigma}^{-1} \cdot c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)' \cdot c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) \\
&= \left[c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)\right] \cdot c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) \\
&= \lambda \boldsymbol{e},
\end{aligned}
$$

其中对应特征值为 $\lambda = c(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)$。

**来源**　中文教材 PDF 第 520 页 · 英文教材 PDF 第 658 页 · 英文解答 PDF 第 299 页
