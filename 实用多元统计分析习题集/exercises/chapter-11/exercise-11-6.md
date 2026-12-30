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

::::{dropdown} 查看参考答案与解析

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

::::

**来源**　中文教材 PDF 第 518 页 · 英文教材 PDF 第 656 页 · 英文解答 PDF 第 290 页
