---
title: 习题 4.22　正态样本、极大似然与 Wishart 分布
short_title: 4.22 正态样本、极大似然与 Wishart 分布
---

[第 4 章题目目录](../chapter-04.md)

## 题目

设 $X_{1}, X_{2}, \cdots, X_{75}$ 为来自均值为 $\mu$ ，协方差矩阵为 $\Sigma$ 的总体分布的随机样本，下面每个统计量的近似分布是什么？

(a) $\bar{X}$

$$
(b) n (\bar {X} - \mu) ^ {\prime} S ^ {- 1} (\bar {X} - \mu)
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

样本独立同分布，协方差矩阵有限且正定。当样本量相对维数足够大时：

(a) 由多元中心极限定理，$\sqrt n(\bar X-\mu)\xrightarrow{d}N_p(0,\Sigma)$，因此 $\bar X$ 可近似看作 $N_p(\mu,\Sigma/75)$。

(b) $S$ 依概率收敛到 $\Sigma$。由 Slutsky 定理，$n(\bar X-\mu)^\top S^{-1}(\bar X-\mu)\xrightarrow{d}\chi_p^2$。

::::

**来源**　中文教材 PDF 第 169 页 · 英文教材 PDF 第 210 页 · 英文解答 PDF 第 60 页
