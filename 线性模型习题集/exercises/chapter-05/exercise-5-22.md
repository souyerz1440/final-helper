---
title: 习题 5.10(22)　正态样本第 n+1 个观测均值突变检验
short_title: 5.10(22) 第 n+1 个正态观测的均值突变检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设 $Y_1, Y_2, \dots, Y_{n+1}$ 是来自方差未知（$\sigma^2$ 未知）的正态分布的独立观测值。前 $n$ 个观测 $Y_1, \dots, Y_n \stackrel{\text{i.i.d.}}{\sim} N(\mu_1, \sigma^2)$，获取第 $n+1$ 个观测 $Y_{n+1} \sim N(\mu_2, \sigma^2)$ 后，怀疑均值可能发生了突变。推导用于检验零假设 $H_0: \mu_2 = \mu_1$（即第 $n+1$ 个观测与前 $n$ 个观测具有相同的总体均值）的检验统计量及其在 $H_0$ 下的分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：线性模型一般线性假设 $F$ 检验（标准回归框架）

引入均值漂移参数 $\delta = \mu_2 - \mu_1$，将 $n+1$ 个观测写成线性回归模型：

$$
\begin{cases}
Y_i = \mu_1 + \varepsilon_i, & i = 1, 2, \dots, n, \\
Y_{n+1} = \mu_1 + \delta + \varepsilon_{n+1},
\end{cases}
\qquad \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2).
$$

记前 $n$ 个观测的样本均值和样本方差为：

$$
\bar{Y}_n = \frac{1}{n}\sum_{i=1}^n Y_i, \qquad S_n^2 = \frac{1}{n - 1}\sum_{i=1}^n (Y_i - \bar{Y}_n)^2.
$$

1. **全模型（$p = 2$ 个参数 $\mu_1, \delta$）**：
   极小化 $\sum_{i=1}^n (Y_i - \mu_1)^2 + (Y_{n+1} - \mu_1 - \delta)^2$，显然有 $\hat{\mu}_1 = \bar{Y}_n$，$\hat{\delta} = Y_{n+1} - \bar{Y}_n$（第 $n+1$ 项残差恰好为 $0$）。
   因此全模型残差平方和（自由度 $(n+1) - 2 = n - 1$）为：
   $$
   \text{RSS} = \sum_{i=1}^n (Y_i - \bar{Y}_n)^2 = (n - 1)S_n^2.
   $$

2. **零假设 $H_0: \delta = 0$ 下的约化模型（$p_0 = 1$ 个参数 $\mu_1$）**：
   所有 $n+1$ 个观测的共同均值估计为 $\bar{Y}_{n+1} = \dfrac{n\bar{Y}_n + Y_{n+1}}{n + 1}$。
   利用样本均值递推恒等式计算 $\text{RSS}_{H_0}$：
   $$
   \begin{aligned}
   \text{RSS}_{H_0} &= \sum_{i=1}^{n+1}(Y_i - \bar{Y}_{n+1})^2 \\
   &= \sum_{i=1}^n (Y_i - \bar{Y}_n)^2 + n(\bar{Y}_n - \bar{Y}_{n+1})^2 + (Y_{n+1} - \bar{Y}_{n+1})^2 \\
   &= \text{RSS} + n\left(\frac{Y_{n+1} - \bar{Y}_n}{n + 1}\right)^2 + \left(\frac{n(Y_{n+1} - \bar{Y}_n)}{n + 1}\right)^2 \\
   &= \text{RSS} + \frac{n}{n + 1}(Y_{n+1} - \bar{Y}_n)^2.
   \end{aligned}
   $$
   故 $\text{RSS}_{H_0} - \text{RSS} = \dfrac{n}{n + 1}(Y_{n+1} - \bar{Y}_n)^2$。

3. **构造 $F$ 统计量与等价的 $t$ 统计量**：
   由 Theorem 5.1（约束个数 $q = 1$，误差自由度 $n - 1$）：
   $$
   F = \frac{(\text{RSS}_{H_0} - \text{RSS})/1}{\text{RSS}/(n - 1)} = \frac{n}{n + 1}\cdot\frac{(Y_{n+1} - \bar{Y}_n)^2}{S_n^2} \stackrel{H_0}{\sim} F(1, n - 1).
   $$
   开平方即得等价的 Student $t$ 检验统计量（这其实也就是单点预测检验统计量）：
   $$
   T = \frac{Y_{n+1} - \bar{Y}_n}{S_n\sqrt{1 + \dfrac{1}{n}}} \stackrel{H_0}{\sim} t(n - 1).
   $$

### 方法二：直接由正态分布抽样分布推导

在 $H_0: \mu_2 = \mu_1$ 下，$Y_{n+1} - \bar{Y}_n \sim N\!\left(0,\ \sigma^2\left(1 + \frac{1}{n}\right)\right)$，且由于 $Y_{n+1}$ 与前 $n$ 个观测独立、$\bar{Y}_n$ 与 $S_n^2$ 独立，故 $Y_{n+1} - \bar{Y}_n$ 与 $\dfrac{(n-1)S_n^2}{\sigma^2} \sim \chi^2_{n-1}$ 相互独立。直接由 $t$ 分布定义即得：

$$
T = \frac{Y_{n+1} - \bar{Y}_n}{S_n\sqrt{1 + 1/n}} \sim t(n - 1).
$$

在显著性水平 $\alpha$ 下，当 $|T| \ge t_{1-\alpha/2}(n - 1)$（等价于 $F \ge F_{1-\alpha}(1, n - 1)$）时，拒绝 $H_0$，认为第 $n+1$ 个观测均值发生了突变。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 22 题（教材第 220 页）
