---
title: 习题 11.6　判别规则、先验代价与误判率
short_title: 11.6 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

考虑线性函数 $Y = a'X$ . 当 $X$ 属于总体 $\pi_1$ 时，记 $E(X) = \mu_1$ 和 $\operatorname{Cov}(X) = \Sigma$ . 当 $X$ 属于总体 $\pi_2$ 时，记 $E(X) = \mu_2$ 和 $\operatorname{Cov}(X) = \Sigma$ . 令 $m = \frac{1}{2} (\mu_{1Y} + \mu_{2Y}) = \frac{1}{2} (a'\mu_1 + a'\mu_2)$ . 给定 $a' = (\mu_1 - \mu_2)'\Sigma^{-1}$ ，证明下列结论：

(a) $E(a^{\prime}X|\pi_{1}) - m = a^{\prime}\mu_{1} - m > 0$

(b) $E(a^{\prime}X \mid \pi_{2}) - m = a^{\prime}\mu_{2} - m < 0$

提示：回顾 $\pmb{\Sigma}$ 是满秩的，因而也是正定的，故 $\pmb{\Sigma}^{-1}$ 存在且正定.

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

**（a）**

$$
\begin{aligned}
E(\boldsymbol{a}'\boldsymbol{X}\mid\pi_1) - m &= \boldsymbol{a}'\boldsymbol{\mu}_1 - m = \boldsymbol{a}'\boldsymbol{\mu}_1 - \frac{1}{2}\boldsymbol{a}'(\boldsymbol{\mu}_1 + \boldsymbol{\mu}_2) \\
&= \frac{1}{2}\boldsymbol{a}'(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) = \frac{1}{2}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) > 0,
\end{aligned}
$$

这是因为 $\boldsymbol{\Sigma}^{-1}$ 正定（假定 $\boldsymbol{\mu}_1 \ne \boldsymbol{\mu}_2$）。

**（b）**

$$
\begin{aligned}
E(\boldsymbol{a}'\boldsymbol{X}\mid\pi_2) - m &= \boldsymbol{a}'\boldsymbol{\mu}_2 - m = \frac{1}{2}\boldsymbol{a}'(\boldsymbol{\mu}_2 - \boldsymbol{\mu}_1) \\
&= -\frac{1}{2}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2) < 0.
\end{aligned}
$$

**来源**　中文教材 PDF 第 518 页 · 英文教材 PDF 第 656 页 · 英文解答 PDF 第 290 页
