---
title: 习题 11.22　总判别分离量等于特征值之和
short_title: 11.22 总判别分离量等于特征值之和
---

[第 11 章题目目录](../chapter-11.md)

## 题目

证明 $\Delta_{\mathrm{S}}^{2} = \lambda_{1} + \lambda_{2} + \dots +\lambda_{p} = \lambda_{1} + \lambda_{2} + \dots +\lambda_{s}$ ，其中 $\lambda_1,\lambda_2,\dots ,\lambda_s$ 为 $\pmb{\Sigma}^{-1}\pmb{B}_{\mu}$ （或 $\pmb{\Sigma}^{-1 / 2}\pmb{B}_{\mu}\pmb{\Sigma}^{-1 / 2})$ 的非零特征值， $\Delta_S^2$ 由式(11-68)给出.再证明：当只用前 $r$ 个判别量 $Y_{1}$ $Y_{2},\dots ,Y_{r}$ 时，所得到的分离量为 $\lambda_1 + \lambda_2 + \dots +\lambda_r.$

提示：设 P 为正交矩阵，其第 i 行 $e_{i}^{\prime}$ 为 $\Sigma^{-1/2}B_{\mu}\Sigma^{-1/2}$ 的对应于第 i 个最大特征值的特征向量， $i=1,2,\cdots,p.$ 考虑

$$
\mathbf {Y} _ {(p \times 1)} = \left[ \begin{array}{c} Y _ {1} \\ \vdots \\ Y _ {s} \\ \vdots \\ Y _ {p} \end{array} \right] = \left[ \begin{array}{c} e _ {1} ^ {\prime} \boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {X} \\ \vdots \\ e _ {s} ^ {\prime} \boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {X} \\ \vdots \\ e _ {p} ^ {\prime} \boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {X} \end{array} \right] = P \boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {X}
$$

现在有 $\pmb{\mu}_{iY} = E(Y|\pi_i) = P\Sigma^{-1 / 2}\pmb{\mu}_i$ 和 $\pmb{\mu}_{Y} = P\Sigma^{-1 / 2}\pmb{\mu}$ ，故

$$
\begin{array}{r l} (\boldsymbol {\mu} _ {i Y} - \bar {\boldsymbol {\mu}} _ {Y}) ^ {\prime} (\boldsymbol {\mu} _ {i Y} - \bar {\boldsymbol {\mu}} _ {Y}) & = (\boldsymbol {\mu} _ {i} - \bar {\boldsymbol {\mu}}) ^ {\prime} \boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {P} ^ {\prime} \boldsymbol {P} \boldsymbol {\Sigma} ^ {- 1 / 2} (\boldsymbol {\mu} _ {i} - \bar {\boldsymbol {\mu}}) \\ & = (\boldsymbol {\mu} _ {i} - \bar {\boldsymbol {\mu}}) ^ {\prime} \boldsymbol {\Sigma} ^ {- 1} (\boldsymbol {\mu} _ {i} - \bar {\boldsymbol {\mu}}) \end{array}
$$

因此 $\Delta_{S}^{2} = \sum_{i=1}^{g} (\boldsymbol{\mu}_{iY} - \bar{\boldsymbol{\mu}}_{Y})' (\boldsymbol{\mu}_{iY} - \bar{\boldsymbol{\mu}}_{Y})$ 。利用 $Y_{1}$ 我们有

$$
\begin{aligned}
\sum_{i=1}^{g} (\mu_{iY_1} - \bar{\mu}_{Y_1})^2 &= \sum_{i=1}^{g} \boldsymbol{e}_1' \boldsymbol{\Sigma}^{-1/2} (\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}}) (\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})' \boldsymbol{\Sigma}^{-1/2} \boldsymbol{e}_1 \\
&= \boldsymbol{e}_1' \boldsymbol{\Sigma}^{-1/2} \boldsymbol{B}_{\mu} \boldsymbol{\Sigma}^{-1/2} \boldsymbol{e}_1 = \lambda_1
\end{aligned}
$$

因为 $\boldsymbol{e}_1$ 有特征值 $\lambda_1$ . 类似的, 用 $Y_2$ 可得

$$
\sum_{i=1}^{g} (\mu_{iY_2} - \bar{\mu}_{Y_2})^2 = \boldsymbol{e}_2' \boldsymbol{\Sigma}^{-1/2} \boldsymbol{B}_{\mu} \boldsymbol{\Sigma}^{-1/2} \boldsymbol{e}_2 = \lambda_2
$$

以及用 $Y_p$ 可得

$$
\sum_{i=1}^{g} (\mu_{iY_p} - \bar{\mu}_{Y_p})^2 = \boldsymbol{e}_p' \boldsymbol{\Sigma}^{-1/2} \boldsymbol{B}_{\mu} \boldsymbol{\Sigma}^{-1/2} \boldsymbol{e}_p = \lambda_p
$$

这样

$$
\begin{aligned}
\Delta_S^2 &= \sum_{i=1}^{g} (\boldsymbol{\mu}_{iY} - \bar{\boldsymbol{\mu}}_Y)' (\boldsymbol{\mu}_{iY} - \bar{\boldsymbol{\mu}}_Y) \\
&= \sum_{i=1}^{g} (\mu_{iY_1} - \bar{\mu}_{Y_1})^2 + \sum_{i=1}^{g} (\mu_{iY_2} - \bar{\mu}_{Y_2})^2 + \dots + \sum_{i=1}^{g} (\mu_{iY_p} - \bar{\mu}_{Y_p})^2 \\
&= \lambda_1 + \lambda_2 + \dots + \lambda_p = \lambda_1 + \lambda_2 + \dots + \lambda_s
\end{aligned}
$$

因为 $\lambda_{s+1}=\cdots=\lambda_{p}=0$ . 若只用前 r 个判别量，则它们对 $\Delta_{S}^{2}$ 的贡献为 $\lambda_{1}+\lambda_{2}+\cdots+\lambda_{r}$ . 以下练习需要使用计算机.

### 本题所用公式

**教材式（11-68）**

$$
\Delta_S^2=\sum_{i=1}^g(\mu_i-\bar\mu)^\top\Sigma^{-1}(\mu_i-\bar\mu),\qquad \bar\mu=\frac1g\sum_{i=1}^g\mu_i
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

原分离量为 $\sum_{i=1}^{g}(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})^{\mathsf T}\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_i - \bar{\boldsymbol{\mu}})$。把每项写成迹并求和，得到 $\operatorname{tr}(\boldsymbol{\Sigma}^{-1/2}\boldsymbol{B}_{\mu}\boldsymbol{\Sigma}^{-1/2})$。该矩阵的迹是特征值之和，零根没有贡献。

仅留前 $r$ 个白化后的正交判别方向时，分离量为 $\sum_{j=1}^{r} \boldsymbol{q}_j^{\mathsf T}(\boldsymbol{\Sigma}^{-1/2}\boldsymbol{B}_{\mu}\boldsymbol{\Sigma}^{-1/2})\boldsymbol{q}_j = \sum_{j=1}^{r}\lambda_j$。每个方向的贡献就是其对应特征值。

::::

**来源**　中文教材 PDF 第 521 页 · 英文教材 PDF 第 660 页
