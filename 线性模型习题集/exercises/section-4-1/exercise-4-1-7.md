---
title: 习题 4.1.3(7)　伪样本（x=0 处试验）与 Var(β̂_LS) → 0 的条件
short_title: 4.1.3(7) 伪样本与方差趋于零的条件
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

（**伪样本 / Fake samples**）考虑无截距一元线性回归模型 $Y_i = x_i\beta + \varepsilon_i,\ i=1,2,\dots,n$，其中 $x_i$ 为标量，$\mathbb{E}(\varepsilon_i)=0,\ \operatorname{Var}(\varepsilon_i)=\sigma^2$ 且各 $\varepsilon_i$ 互不相关。

1. 证明：在 $x = 0$ 处进行的试验对 $\beta$ 的最小二乘估计量 $\hat{\beta}_{\text{LS}}$ 没有任何影响；
2. 对这一现象给出直观解释；
3. 讨论当 $n \to \infty$ 时使得 $\operatorname{Var}(\hat{\beta}_{\text{LS}}) \to 0$ 的充要条件，并解释其统计含义。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 证明 $x=0$ 处的试验不影响 $\hat{\beta}_{\text{LS}}$

假定至少存在一个 $x_i \neq 0$，则该无截距模型的最小二乘目标函数为

$$
Q(\beta) = \sum_{i=1}^n (Y_i - x_i\beta)^2 = \sum_{x_i \neq 0}(Y_i - x_i\beta)^2 + \sum_{x_i = 0} Y_i^2.
$$

由于 $\sum_{x_i=0} Y_i^2$ 与参数 $\beta$ 无关，求导并令导数为零得最小二乘估计：

$$
\hat{\beta}_{\text{LS}} = \frac{\sum_{i=1}^n x_i Y_i}{\sum_{i=1}^n x_i^2} = \frac{\sum_{x_i \neq 0} x_i Y_i}{\sum_{x_i \neq 0} x_i^2}.
$$

可见，所有满足 $x_i = 0$ 的观测 $(0, Y_i)$ 在分子和分母中的贡献均为 $0$，因此它们对 $\hat{\beta}_{\text{LS}}$ 的取值以及方差 $\operatorname{Var}(\hat{\beta}_{\text{LS}})$ 没有任何影响。

### (2) 直观解释

当 $x_i = 0$ 时，模型退化为 $Y_i = 0 \cdot \beta + \varepsilon_i = \varepsilon_i$，此时响应变量 $Y_i$ 的分布完全不包含关于斜率参数 $\beta$ 的任何信息（它只是纯噪声，仅能提供关于误差方差 $\sigma^2$ 的信息）。在几何上，直线 $y = \beta x$ 无论斜率 $\beta$ 取何值都必然经过原点 $(0, 0)$，因此在 $x=0$ 处重复观测无法对确定直线的斜率起到任何帮助。这就是“伪样本”一词的由来——样本量 $n$ 看似增加了，但关于 $\beta$ 的有效信息量并未增加。

### (3) $\operatorname{Var}(\hat{\beta}_{\text{LS}}) \to 0$ 的条件与解释

直接计算 $\hat{\beta}_{\text{LS}}$ 的方差：

$$
\operatorname{Var}(\hat{\beta}_{\text{LS}}) = \frac{\sum_{i=1}^n x_i^2 \operatorname{Var}(Y_i)}{\left(\sum_{i=1}^n x_i^2\right)^2} = \frac{\sigma^2}{\sum_{i=1}^n x_i^2}.
$$

因此，当 $n \to \infty$ 时，

$$
\lim_{n\to\infty}\operatorname{Var}(\hat{\beta}_{\text{LS}}) = 0 \iff \lim_{n\to\infty}\sum_{i=1}^n x_i^2 = +\infty.
$$

**统计解释**：$\sum_{i=1}^n x_i^2$ 衡量了设计点关于参数 $\beta$ 的**累积信息量**（在正态误差下，Fisher 信息量为 $\frac{1}{\sigma^2}\sum_{i=1}^n x_i^2$）。要使估计量 $\hat{\beta}_{\text{LS}}$ 具有均方相合性（方差趋于 $0$），仅仅让样本量 $n \to \infty$ 是不够的（例如若新增加的观测都在 $x_i=0$ 处，或者 $x_i$ 衰减过快如 $x_i = 2^{-i}$ 使得 $\sum x_i^2 < \infty$，则方差将停留在正的常数，无法相合估计 $\beta$），必须要求自变量的平方和发散到无穷大。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 7 题（教材第 80 页）
