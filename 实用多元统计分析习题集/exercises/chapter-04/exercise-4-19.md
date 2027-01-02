---
title: 习题 4.19　正态样本马氏距离与 Wishart 抽样分布
short_title: 4.19 正态样本马氏距离与 Wishart 抽样分布
---

[第 4 章题目目录](../chapter-04.md)

## 题目

设 $X_{1}, X_{2}, \cdots, X_{20}$ 为来自总体 $N_{6}(\mu, \Sigma)$ ，容量 n=20 的一个随机样本，试对下列分布给出完整说明：

(a) $(X_{1}-\mu)^{\prime}\Sigma^{-1}(X_{1}-\mu)$ 的分布.

(b) $\bar{X}$ 和 $\sqrt{n}(\bar{X}-\mu)$ 的分布.

(c) $(n - 1)S$ 的分布.

## 答案与解析

::::{dropdown} 查看参考答案与解析

(a) $Z=\Sigma^{-1/2}(X_1-\mu)\sim N_6(0,I)$。所以 $(X_1-\mu)^\top\Sigma^{-1}(X_1-\mu)=Z^\top Z\sim\chi_6^2$。

(b) $\bar X\sim N_6(\mu,\Sigma/20)$，因此 $\sqrt{20}(\bar X-\mu)\sim N_6(0,\Sigma)$。

(c) $19S\sim W_6(\Sigma,19)$，它与 $\bar X$ 独立。

::::

**来源**　中文教材 PDF 第 169 页 · 英文教材 PDF 第 210 页 · 英文解答 PDF 第 58 页
