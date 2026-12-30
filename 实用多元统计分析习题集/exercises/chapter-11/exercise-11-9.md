---
title: 习题 11.9　判别规则、先验代价与误判率
short_title: 11.9 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

对 $g = 2$ 个总体，证明式(11-59)中的比值与下述比值成比例：

$$
\begin{array}{r l} \frac {(Y \text {的均值间的平方距离})}{(Y \text {的方差})} & = \frac {(\mu_ {1 Y} - \mu_ {2 Y}) ^ {2}}{\sigma_ {Y} ^ {2}} = \frac {(a ^ {\prime} \mu_ {1} - a ^ {\prime} \mu_ {2}) ^ {2}}{a ^ {\prime} \Sigma a} \\ & = \frac {a ^ {\prime} (\mu_ {1} - \mu_ {2}) (\mu_ {1} - \mu_ {2}) ^ {\prime} a}{a ^ {\prime} \Sigma a} = \frac {(a ^ {\prime} \delta) ^ {2}}{a ^ {\prime} \Sigma a} \end{array}
$$

其中 $\delta = (\mu_{1} - \mu_{2})$ 为均值向量之差.该比值是式(11-23)的总体对应量.试证：对任意 $c\neq 0$ ，该比值通过下面的线性组合达到最大：

$$
\boldsymbol {a} = c \boldsymbol {\Sigma} ^ {- 1} \boldsymbol {\delta} = c \boldsymbol {\Sigma} ^ {- 1} (\boldsymbol {\mu} _ {1} - \boldsymbol {\mu} _ {2})
$$

提示：注意对 $i = 1,2$ ，有

$$
(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})' = \frac{1}{4}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)', \quad \text{其中 } \bar{\boldsymbol{\mu}} = \frac{1}{2}(\boldsymbol{\mu}_1 + \boldsymbol{\mu}_2).
$$

### 本题所用公式

**教材式（11-23）**

$$
\frac{[a^\top(\bar x_1-\bar x_2)]^2}{a^\top S_{\mathrm{pooled}}a}
$$

**教材式（11-59）**

$$
\frac{\sum_{i=1}^g(a^\top\mu_i-a^\top\bar\mu)^2}{a^\top\Sigma a}=\frac{a^\top B_\mu a}{a^\top\Sigma a}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $d=\mu_1-\mu_2$。两个总体平均向量与中心 $\bar\mu=(\mu_1+\mu_2)/2$ 的差分别为 $d/2$ 和 $-d/2$。因此 $B_\mu=dd^\top/2$，式（11-59）成为
$$
\frac{a^\top B_\mu a}{a^\top\Sigma a}=\frac{(a^\top d)^2}{2a^\top\Sigma a}.
$$
由 Cauchy–Schwarz 不等式，最优方向为 $a\propto\Sigma^{-1}d$。因子 $1/2$ 只改变比值的大小，方向与两总体 Fisher 判别方向相同。

1. **证明成比例关系**：当 $g = 2$ 时，$\bar{\boldsymbol{\mu}} = \frac{1}{2}(\boldsymbol{\mu}_1 + \boldsymbol{\mu}_2)$，令 $\boldsymbol{\delta} = \boldsymbol{\mu}_1 - \boldsymbol{\mu}_2$，则
   $$
   \boldsymbol{\mu}_1 - \bar{\boldsymbol{\mu}} = \frac{1}{2}\boldsymbol{\delta}, \qquad \boldsymbol{\mu}_2 - \bar{\boldsymbol{\mu}} = -\frac{1}{2}\boldsymbol{\delta}.
   $$
   于是类间矩阵为
   $$
   \boldsymbol{B}_{\mu} = \sum_{i=1}^{2}(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})' = \frac{1}{4}\boldsymbol{\delta}\boldsymbol{\delta}' + \frac{1}{4}\boldsymbol{\delta}\boldsymbol{\delta}' = \frac{1}{2}\boldsymbol{\delta}\boldsymbol{\delta}'.
   $$
   代入式（11-59）得
   $$
   \frac{\boldsymbol{a}'\boldsymbol{B}_{\mu}\boldsymbol{a}}{\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a}} = \frac{1}{2}\cdot\frac{\boldsymbol{a}'\boldsymbol{\delta}\boldsymbol{\delta}'\boldsymbol{a}}{\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a}} = \frac{1}{2}\cdot\frac{(\boldsymbol{a}'\boldsymbol{\delta})^2}{\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a}},
   $$
   即式（11-59）中的比值与 $\frac{(\boldsymbol{a}'\boldsymbol{\delta})^2}{\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a}}$ 成比例（比例常数为 $\frac{1}{2}$）。

2. **证明最大化向量**：由于 $\boldsymbol{\Sigma}$ 正定，由推广的 Cauchy–Schwarz 不等式（令 $\boldsymbol{u} = \boldsymbol{\Sigma}^{1/2}\boldsymbol{a}$、$\boldsymbol{v} = \boldsymbol{\Sigma}^{-1/2}\boldsymbol{\delta}$），对任意非零向量 $\boldsymbol{a}$ 有
   $$
   (\boldsymbol{a}'\boldsymbol{\delta})^2 = (\boldsymbol{u}'\boldsymbol{v})^2 \le (\boldsymbol{u}'\boldsymbol{u})(\boldsymbol{v}'\boldsymbol{v}) = (\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a})(\boldsymbol{\delta}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\delta}),
   $$
   因此
   $$
   \frac{(\boldsymbol{a}'\boldsymbol{\delta})^2}{\boldsymbol{a}'\boldsymbol{\Sigma}\boldsymbol{a}} \le \boldsymbol{\delta}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\delta}.
   $$
   等号成立当且仅当 $\boldsymbol{u} = c\boldsymbol{v}$（$c \ne 0$），即
   $$
   \boldsymbol{\Sigma}^{1/2}\boldsymbol{a} = c\boldsymbol{\Sigma}^{-1/2}\boldsymbol{\delta} \iff \boldsymbol{a} = c\boldsymbol{\Sigma}^{-1}\boldsymbol{\delta} = c\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2), \quad c \ne 0.
   $$
   此时该比值达到最大值 $\boldsymbol{\delta}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\delta}$（式（11-59）达到最大值 $\frac{1}{2}\boldsymbol{\delta}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\delta}$）。

::::

**来源**　中文教材 PDF 第 518 页 · 英文教材 PDF 第 656 页 · 英文解答 PDF 第 292 页
