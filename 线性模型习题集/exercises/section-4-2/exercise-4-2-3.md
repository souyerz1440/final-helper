---
title: 习题 4.2.4(3)　样本量增大时 Var(β̂_LS) 与 Var(σ̂²_LS) 的单调性
short_title: 4.2.4(3) Var(β̂_LS) 与 Var(σ̂²_LS) 随样本量的单调性
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

回顾正文公式 (4.2.12) 中无偏估计 $\hat{\boldsymbol{\beta}}_{\text{LS}}$ 与 $\hat{\sigma}^2_{\text{LS}} = \dfrac{\mathbf{Y}'\mathbf{N}\mathbf{Y}}{n - \operatorname{rank}(\mathbf{X})}$ 的方差表达式（假设 $\varepsilon_1, \dots, \varepsilon_n$ 独立同分布，零均值、方差 $\sigma^2$、四阶中心矩 $\mu_4$）：

$$
\operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{LS}}) = \sigma^2(\mathbf{X}'\mathbf{X})^{-1}, \qquad \operatorname{Var}(\hat{\sigma}^2_{\text{LS}}) = \frac{(\mu_4 - 3\sigma^4)\mathbf{r}'\mathbf{r}}{[n - \operatorname{rank}(\mathbf{X})]^2} + \frac{2\sigma^4}{n - \operatorname{rank}(\mathbf{X})},
$$

其中 $\mathbf{r} = (n_{11}, \dots, n_{nn})'$ 为矩阵 $\mathbf{N} = \mathbf{I}_n - \mathbf{P}$ 的主对角元构成的向量（$\mathbf{P} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$）。

1. 证明当新增观测（样本量由 $n$ 增至 $n+1$）时，$\operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{LS}})$ 是样本量 $n$ 的单调递减函数（按矩阵 Löwner 序）；
2. 尽可能寻找一般性的条件，使得 $\operatorname{Var}(\hat{\sigma}^2_{\text{LS}})$ 是样本量 $n$ 的递减函数；
3. 对“任何统计推断在任意损失函数下的期望损失（风险函数）都应当随样本量严格递减”这一要求发表评述。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 证明 $\operatorname{Var}(\hat{\boldsymbol{\beta}}_{\text{LS}})$ 随样本量 $n$ 单调递减

设样本量为 $n$ 时设计矩阵为 $\mathbf{X}_n$（列满秩，秩为 $p$），增加第 $n+1$ 个观测 $\mathbf{x}_{n+1}'$ 后，设计矩阵为 $\mathbf{X}_{n+1} = \begin{pmatrix} \mathbf{X}_n \\ \mathbf{x}_{n+1}' \end{pmatrix}$。

于是

$$
\mathbf{X}_{n+1}'\mathbf{X}_{n+1} = \mathbf{X}_n'\mathbf{X}_n + \mathbf{x}_{n+1}\mathbf{x}_{n+1}' \succeq \mathbf{X}_n'\mathbf{X}_n > \mathbf{0},
$$

因为 $\mathbf{x}_{n+1}\mathbf{x}_{n+1}'$ 为半正定矩阵。由正定矩阵求逆反序性质（$A \succeq B > 0 \implies A^{-1} \preceq B^{-1}$），立即得到

$$
\operatorname{Var}(\hat{\boldsymbol{\beta}}_{n+1}) = \sigma^2(\mathbf{X}_{n+1}'\mathbf{X}_{n+1})^{-1} \preceq \sigma^2(\mathbf{X}_n'\mathbf{X}_n)^{-1} = \operatorname{Var}(\hat{\boldsymbol{\beta}}_n).
$$

（也可直接由 Sherman-Morrison 公式写出差值：$(\mathbf{X}_{n+1}'\mathbf{X}_{n+1})^{-1} = (\mathbf{X}_n'\mathbf{X}_n)^{-1} - \dfrac{(\mathbf{X}_n'\mathbf{X}_n)^{-1}\mathbf{x}_{n+1}\mathbf{x}_{n+1}'(\mathbf{X}_n'\mathbf{X}_n)^{-1}}{1 + \mathbf{x}_{n+1}'(\mathbf{X}_n'\mathbf{X}_n)^{-1}\mathbf{x}_{n+1}} \preceq (\mathbf{X}_n'\mathbf{X}_n)^{-1}$。）

### (2) $\operatorname{Var}(\hat{\sigma}^2_{\text{LS}})$ 随样本量递减的充分条件

记 $m = n - p$（$p = \operatorname{rank}(\mathbf{X})$），超额峰度 $\kappa = \mu_4 - 3\sigma^4$，则

$$
\operatorname{Var}(\hat{\sigma}^2_{n}) = \frac{\kappa\,\mathbf{r}_n'\mathbf{r}_n}{m^2} + \frac{2\sigma^4}{m}.
$$

由于 $\mathbf{N}_n$ 幂等对称，其对角元满足 $0 \le r_{ni} = 1 - h_{ni} \le 1$ 且 $\sum_{i=1}^n r_{ni} = \operatorname{tr}(\mathbf{N}_n) = m$，故有基本界 $\dfrac{m^2}{n} \le \mathbf{r}_n'\mathbf{r}_n \le m$。考察以下情形：

1. **正态误差或零超额峰度（$\mu_4 = 3\sigma^4$，即 $\kappa = 0$）**：
   此时 $\operatorname{Var}(\hat{\sigma}^2_n) = \dfrac{2\sigma^4}{n - p}$，严格随 $n$ 递减，对任意设计阵均成立。

2. **厚尾分布（$\kappa = \mu_4 - 3\sigma^4 > 0$）**：
   新增一行 $\mathbf{x}_{n+1}'$ 时，对原有每个 $i \le n$，杠杆率 $h_{n+1,i} \le h_{ni}$，从而 $r_{n+1,i} = 1 - h_{n+1,i} \ge r_{ni}$。利用 $r_{n+1,i} - r_{ni} = h_{ni} - h_{n+1,i} \ge 0$ 及 $\sum_{i=1}^n (h_{ni} - h_{n+1,i}) = h_{n+1,n+1} = 1 - r_{n+1,n+1}$，可以估计 $\mathbf{r}_{n+1}'\mathbf{r}_{n+1}$ 的增量：
   $$
   \mathbf{r}_{n+1}'\mathbf{r}_{n+1} - \mathbf{r}_n'\mathbf{r}_n = r_{n+1,n+1}^2 + \sum_{i=1}^n (r_{n+1,i} + r_{ni})(r_{n+1,i} - r_{ni}) \le r_{n+1,n+1}^2 + 2(1 - r_{n+1,n+1}) = 1 + (1 - r_{n+1,n+1})^2 \le 2.
   $$
   实际上若要求 $\dfrac{\mathbf{r}_{n+1}'\mathbf{r}_{n+1}}{(m+1)^2} \le \dfrac{\mathbf{r}_n'\mathbf{r}_n}{m^2}$，当 $\mathbf{r}_n'\mathbf{r}_n$ 较大（例如设计平衡或 $n$ 较大，满足 $\dfrac{\mathbf{r}_{n+1}'\mathbf{r}_{n+1} - \mathbf{r}_n'\mathbf{r}_n}{\mathbf{r}_n'\mathbf{r}_n} \le \dfrac{2m+1}{m^2}$）时必然递减；特别地，若设计满足**等杠杆率** $h_{ni} = p/n$，则 $\mathbf{r}_n'\mathbf{r}_n = \dfrac{(n-p)^2}{n}$，于是
   $$
   \operatorname{Var}(\hat{\sigma}^2_n) = \frac{\mu_4 - 3\sigma^4}{n} + \frac{2\sigma^4}{n - p} = \frac{\mu_4 - \sigma^4}{n} + \frac{2p\sigma^4}{n(n-p)},
   $$
   由于 $\mu_4 \ge \sigma^4$，该式对**一切误差分布（无论 $\kappa$ 正负）**均随 $n$ 严格递减！

3. **薄尾分布（$-2\sigma^4 \le \kappa < 0$）**：
   此时负项 $\dfrac{\kappa\,\mathbf{r}_n'\mathbf{r}_n}{m^2}$ 的绝对值随 $n$ 减小可能会抵消 $\dfrac{2\sigma^4}{m}$ 的下降，一般需要利用 $\Delta\left(\dfrac{2\sigma^4}{m}\right) + \kappa\,\Delta\left(\dfrac{\mathbf{r}_n'\mathbf{r}_n}{m^2}\right) \le 0$，即
   $$
   \kappa\left(\frac{\mathbf{r}_{n+1}'\mathbf{r}_{n+1}}{(m+1)^2} - \frac{\mathbf{r}_n'\mathbf{r}_n}{m^2}\right) \le \frac{2\sigma^4}{m(m+1)}.
   $$
   当设计较均匀（如等杠杆率或 $\max_i h_{ni}$ 较小）时该条件自动成立；反之若出现极端高杠杆点且 $\kappa < 0$（如两点分布 $\mu_4 = \sigma^4$），在某些特定 $n$ 处方差未必单调递减。

### (3) 对“风险函数必随样本量严格递减”的评述

“期望损失随样本量严格递减”在直观上似乎理所当然，但在数学统计中**并不总是普遍成立**：

1. **信息增量可能为零（退化/伪样本）**：如习题 4.1.3(7) 所示，若在无截距模型中新增 $x_{n+1}=0$ 的观测，则 $\operatorname{Var}(\hat{\beta}_{n+1}) = \operatorname{Var}(\hat{\beta}_n)$，风险**不严格**递减（仅非递增）。
2. **非最优估计量或非正态分布下的反常现象**：即使数据携带正信息，如果所使用的估计量本身在当前分布/损失函数下并非最优（例如厚尾/薄尾非正态误差下的普通二次型估计 $\hat{\sigma}^2_{\text{LS}}$，或带奇偶性效应的中位数估计），增加样本量在有限样本下偶尔可能导致风险不降反升。
3. **最优决策规则的单调性**：只有在采用**贝叶斯最优决策**（或极大似然/最优极小极大决策且样本为独立同分布追加）时，因为新增观测扩大了可测函数类（原本基于 $n$ 个样本的决策仍是 $n+1$ 个样本下的可行决策），最优风险才必然随样本量**单调非增**；即便如此，也只能保证“非增（$\le$）”，而非“严格递减（$<$）”。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 3 题（教材第 96 页，已补全正文公式 (4.2.12)）
