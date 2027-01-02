---
title: 习题 5.10(20)　证明多元 Student t 分布的均值与协方差公式
short_title: 5.10(20) 证明多元 t 分布的均值与协方差公式 (5.8.4)
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设随机向量 $\mathbf{U} \sim N(\mathbf{0}, \boldsymbol{\Sigma})$ 与随机变量 $V \sim \chi^2_\nu$ 相互统计独立。定义随机向量

$$
\mathbf{T} = \boldsymbol{\mu} + \frac{\mathbf{U}}{\sqrt{V/\nu}},
$$

其分布称为自由度为 $\nu$ 的多元 Student $t$ 分布，记作 $t_\nu(\boldsymbol{\mu}, \boldsymbol{\Sigma})$。证明正文公式 (5.8.4)：

$$
\mathbb{E}(\mathbf{T}) = \boldsymbol{\mu} \quad (\nu > 1), \qquad \operatorname{Var}(\mathbf{T}) = \frac{\nu}{\nu - 2}\boldsymbol{\Sigma} \quad (\nu > 2).
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 证明 $\mathbb{E}(\mathbf{T}) = \boldsymbol{\mu}\ (\nu > 1)$

首先检验 $\mathbb{E}(V^{-1/2})$ 是否有限。由于 $V \sim \chi^2_\nu = \operatorname{Gamma}(\nu/2, 1/2)$，其密度函数为

$$
f_V(v) = \frac{1}{2^{\nu/2}\Gamma(\nu/2)}v^{\nu/2 - 1} e^{-v/2}, \qquad v > 0.
$$

对任意实数 $k$，当 $\nu/2 + k > 0$（即 $\nu > -2k$）时，$V^k$ 的期望存在且为：

$$
\mathbb{E}(V^k) = \int_0^\infty \frac{1}{2^{\nu/2}\Gamma(\nu/2)}v^{\nu/2 + k - 1} e^{-v/2}\,\mathrm{d}v = \frac{2^k \Gamma(\nu/2 + k)}{\Gamma(\nu/2)}.
$$

- 当 $\nu > 1$ 时，取 $k = -1/2$，有 $\nu/2 - 1/2 > 0$，故 $\mathbb{E}(V^{-1/2}) < \infty$。
- 又 $\mathbb{E}\|\mathbf{U}\| < \infty$ 且 $\mathbf{U}$ 与 $V$ 相互独立，因此 $\mathbb{E}\left\|\dfrac{\mathbf{U}}{\sqrt{V/\nu}}\right\| = \sqrt{\nu}\,\mathbb{E}(V^{-1/2})\,\mathbb{E}\|\mathbf{U}\| < \infty$，期望存在，且

$$
\mathbb{E}(\mathbf{T}) = \boldsymbol{\mu} + \sqrt{\nu}\,\mathbb{E}(V^{-1/2})\,\mathbb{E}(\mathbf{U}) = \boldsymbol{\mu} + \sqrt{\nu}\,\mathbb{E}(V^{-1/2})\cdot \mathbf{0} = \boldsymbol{\mu}.
$$

### 2. 证明 $\operatorname{Var}(\mathbf{T}) = \dfrac{\nu}{\nu - 2}\boldsymbol{\Sigma}\ (\nu > 2)$

当 $\nu > 2$ 时，取 $k = -1$，有 $\nu/2 - 1 > 0$，利用伽马函数性质 $\Gamma(\nu/2) = (\frac{\nu}{2} - 1)\Gamma(\nu/2 - 1)$，得：

$$
\mathbb{E}(V^{-1}) = \frac{2^{-1}\Gamma(\nu/2 - 1)}{\Gamma(\nu/2)} = \frac{1}{2\left(\frac{\nu}{2} - 1\right)} = \frac{1}{\nu - 2}.
$$

由 $\mathbf{U}$ 与 $V$ 相互独立，直接计算协方差矩阵：

$$
\begin{aligned}
\operatorname{Var}(\mathbf{T}) &= \mathbb{E}\big[(\mathbf{T} - \boldsymbol{\mu})(\mathbf{T} - \boldsymbol{\mu})'\big] \\
&= \mathbb{E}\left[\frac{\nu}{V}\mathbf{U}\mathbf{U}'\right] \\
&= \nu\,\mathbb{E}(V^{-1})\,\mathbb{E}(\mathbf{U}\mathbf{U}') \\
&= \nu \cdot \frac{1}{\nu - 2}\cdot \boldsymbol{\Sigma} = \frac{\nu}{\nu - 2}\boldsymbol{\Sigma}.
\end{aligned}
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 20 题（教材第 220 页，已补全正文公式 (5.8.4)）
