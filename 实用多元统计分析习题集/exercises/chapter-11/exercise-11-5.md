---
title: 习题 11.5　判别规则、先验代价与误判率
short_title: 11.5 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

证明

$$
\begin{array}{r l} & - \frac {1}{2} (x - \mu_ {1}) ^ {\prime} \Sigma^ {- 1} (x - \mu_ {1}) + \frac {1}{2} (x - \mu_ {2}) ^ {\prime} \Sigma^ {- 1} (x - \mu_ {2}) \\ & = (\mu_ {1} - \mu_ {2}) ^ {\prime} \Sigma^ {- 1} x - \frac {1}{2} (\mu_ {1} - \mu_ {2}) ^ {\prime} \Sigma^ {- 1} (\mu_ {1} + \mu_ {2}) \end{array}
$$

[见式(11-13).]

### 本题所用公式

**教材式（11-13）**

$$
\log\frac{f_1(x)}{f_2(x)}=(\mu_1-\mu_2)^\top\Sigma^{-1}x-\tfrac12(\mu_1-\mu_2)^\top\Sigma^{-1}(\mu_1+\mu_2)
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

$$
\begin{aligned}
& -\frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_1)' \boldsymbol{\Sigma}^{-1} (\boldsymbol{x} - \boldsymbol{\mu}_1) + \frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_2)' \boldsymbol{\Sigma}^{-1} (\boldsymbol{x} - \boldsymbol{\mu}_2) \\
&= -\frac{1}{2}\left[\boldsymbol{x}'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} - 2\boldsymbol{\mu}_1'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} + \boldsymbol{\mu}_1'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_1 - \boldsymbol{x}'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} + 2\boldsymbol{\mu}_2'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_2\right] \\
&= -\frac{1}{2}\left[-2(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} + \boldsymbol{\mu}_1'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_2\right] \\
&= (\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} - \frac{1}{2}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 + \boldsymbol{\mu}_2).
\end{aligned}
$$

**来源**　中文教材 PDF 第 517 页 · 英文教材 PDF 第 656 页 · 英文解答 PDF 第 289 页
