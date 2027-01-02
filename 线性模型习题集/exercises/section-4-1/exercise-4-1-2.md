---
title: 习题 4.1.3(2)　极大似然估计的期望对数似然动机
short_title: 4.1.3(2) 极大似然估计的期望对数似然动机
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

类比第 4.1.1 节中通过“总体目标函数 $g(\mathbf{t})$ 的唯一极值点识别真参数，再用样本经验版本 $\frac{1}{n}\hat{g}_n(\mathbf{t})$ 替代并优化”来引出最小二乘估计（LSE）的思路，给出极大似然估计（MLE）的合理性论证。

**提示**：设 $X_1, X_2, \dots, X_n$ 独立同分布地抽自密度函数为 $f(x\mid \theta_0)$ 的总体。定义函数 $g(\theta) = \mathbb{E}_{\theta_0}[\log f(X\mid \theta)]$。利用不等式 $\log(1+u) \le u$（对一切 $u > -1$ 成立，且仅在 $u=0$ 时取等号），有

$$
\mathbb{E}_{\theta_0}\left[\log\frac{f(X\mid\theta)}{f(X\mid\theta_0)}\right] \le \mathbb{E}_{\theta_0}\left[\frac{f(X\mid\theta)}{f(X\mid\theta_0)} - 1\right] = 0,
$$

等号成立当且仅当 $f(X\mid\theta) = f(X\mid\theta_0)$ a.s.。也即，若参数可识别（$\theta_1 \neq \theta_2 \implies f(\cdot\mid\theta_1)$ 与 $f(\cdot\mid\theta_2)$ 是不同密度），则 $g(\theta) \le g(\theta_0)$ 且仅在 $\theta = \theta_0$ 处取唯一最大值。请据此讨论 $g(\theta)$ 的经验估计及其与对数似然函数的关系。

## 答案与解析

::::{dropdown} 查看参考答案与解析

1. **总体目标函数及其唯一极大值点**

   定义总体期望对数密度函数

   $$
   g(\theta) = \mathbb{E}_{\theta_0}\big[\log f(X\mid\theta)\big].
   $$

   计算 $g(\theta) - g(\theta_0)$，即为负的 Kullback-Leibler（KL）散度：

   $$
   g(\theta) - g(\theta_0) = \mathbb{E}_{\theta_0}\left[\log\frac{f(X\mid\theta)}{f(X\mid\theta_0)}\right] \le \mathbb{E}_{\theta_0}\left[\frac{f(X\mid\theta)}{f(X\mid\theta_0)} - 1\right] = \int f(x\mid\theta)\,\mathrm{d}x - 1 = 0.
   $$

   在模型可识别的条件下，当且仅当 $\theta = \theta_0$ 时取等号。因此，未知真参数 $\theta_0$ 是总体目标函数 $g(\theta)$ 的**唯一极大值点**：

   $$
   \theta_0 = \arg\max_{\theta \in \Theta} g(\theta).
   $$

2. **经验估计与对数似然函数**

   由于 $g(\theta)$ 依赖于未知的真实分布 $f(x\mid\theta_0)$，实际中无法直接计算。给定独立同分布样本 $X_1, \dots, X_n$，用样本均值构造 $g(\theta)$ 的自然经验估计（矩估计）：

   $$
   \hat{g}_n(\theta) = \frac{1}{n}\sum_{i=1}^n \log f(X_i\mid\theta) = \frac{1}{n}\ell_n(\theta),
   $$

   其中 $\ell_n(\theta) = \sum_{i=1}^n \log f(X_i\mid\theta)$ 正是样本的**对数似然函数**。

3. **大数定律与 MLE 的直观动机**

   由大数定律，对每个固定的 $\theta \in \Theta$，当 $n \to \infty$ 时有

   $$
   \hat{g}_n(\theta) = \frac{1}{n}\ell_n(\theta) \xrightarrow{\text{a.s. / } P} g(\theta).
   $$

   既然真值 $\theta_0$ 唯一极大化总体函数 $g(\theta)$，那么极大化其经验近似 $\hat{g}_n(\theta)$（等价于极大化对数似然函数 $\ell_n(\theta)$）所得的解

   $$
   \hat{\theta}_{\text{MLE}} = \arg\max_{\theta \in \Theta} \hat{g}_n(\theta) = \arg\max_{\theta \in \Theta} \ell_n(\theta)
   $$

   在大样本下应当逼近 $\theta_0$。这与第 4.1.1 节中通过极小化 $\frac{1}{n}\hat{g}_n(\mathbf{t}) = \frac{1}{n}\sum (Y_i - \mathbf{x}_i'\mathbf{t})^2$ 来逼近总体风险 $g(\mathbf{t}) = \mathbb{E}(Y - \mathbf{x}'\mathbf{t})^2$ 的极小值点 $\boldsymbol{\beta}$ 具有完全一致的 M-估计思想。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 2 题（教材第 79 页）
