---
title: 习题 M5.15　无截距模型的加权最小二乘估计、方差及两类异方差特例
short_title: M5.15 无截距模型的加权最小二乘估计与特例
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

假设我们要用加权最小二乘法（WLS）拟合无截距一元线性回归模型 $y_i = \beta x_i + \varepsilon_i\ (i=1,2,\dots,n)$，其中观测值互不相关但方差不相等：$\operatorname{Var}(y_i) = \sigma^2 / w_i$（$w_i > 0$ 为已知权重）。

1. 推导 $\beta$ 的一般加权最小二乘估计量 $\hat{\beta}_{\text{WLS}}$；
2. 求该加权最小二乘估计量的方差 $\operatorname{Var}(\hat{\beta}_{\text{WLS}})$；
3. 若 $\operatorname{Var}(y_i) = c x_i\ (x_i > 0,\ c > 0)$，即方差与 $x_i$ 成正比，利用第 (1)、(2) 问的结果求 $\hat{\beta}_{\text{WLS}}$ 及其方差；
4. 若 $\operatorname{Var}(y_i) = c x_i^2\ (x_i \neq 0,\ c > 0)$，即方差与 $x_i^2$ 成正比，求 $\hat{\beta}_{\text{WLS}}$ 及其方差。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 一般加权最小二乘估计量 $\hat{\beta}_{\text{WLS}}$

极小化加权残差平方和：

$$
S(\beta) = \sum_{i=1}^n w_i (y_i - \beta x_i)^2.
$$

对 $\beta$ 求导并令导数为零：

$$
\frac{\mathrm{d}S}{\mathrm{d}\beta} = -2\sum_{i=1}^n w_i x_i(y_i - \hat{\beta}_{\text{WLS}} x_i) = 0 \implies \hat{\beta}_{\text{WLS}} = \frac{\sum_{i=1}^n w_i x_i y_i}{\sum_{i=1}^n w_i x_i^2}.
$$

### (2) 方差 $\operatorname{Var}(\hat{\beta}_{\text{WLS}})$

由于 $y_1, \dots, y_n$ 互不相关且 $\operatorname{Var}(y_i) = \sigma^2 / w_i$：

$$
\begin{aligned}
\operatorname{Var}(\hat{\beta}_{\text{WLS}}) &= \frac{\sum_{i=1}^n w_i^2 x_i^2 \operatorname{Var}(y_i)}{\left(\sum_{i=1}^n w_i x_i^2\right)^2} \\
&= \frac{\sum_{i=1}^n w_i^2 x_i^2 (\sigma^2 / w_i)}{\left(\sum_{i=1}^n w_i x_i^2\right)^2} \\
&= \frac{\sigma^2 \sum_{i=1}^n w_i x_i^2}{\left(\sum_{i=1}^n w_i x_i^2\right)^2} = \frac{\sigma^2}{\sum_{i=1}^n w_i x_i^2}.
\end{aligned}
$$

### (3) 特例一：$\operatorname{Var}(y_i) = c x_i$（对应 $\sigma^2 = c,\ w_i = 1/x_i$）

将 $w_i = 1/x_i$ 与 $\sigma^2 = c$ 代入上述公式：

$$
\hat{\beta}_{\text{WLS}} = \frac{\sum_{i=1}^n (1/x_i) x_i y_i}{\sum_{i=1}^n (1/x_i) x_i^2} = \frac{\sum_{i=1}^n y_i}{\sum_{i=1}^n x_i} = \frac{\bar{y}}{\bar{x}} \quad (\text{比率估计量}),
$$

$$
\operatorname{Var}(\hat{\beta}_{\text{WLS}}) = \frac{c}{\sum_{i=1}^n (1/x_i) x_i^2} = \frac{c}{\sum_{i=1}^n x_i}.
$$

### (4) 特例二：$\operatorname{Var}(y_i) = c x_i^2$（对应 $\sigma^2 = c,\ w_i = 1/x_i^2$）

将 $w_i = 1/x_i^2$ 与 $\sigma^2 = c$ 代入上述公式：

$$
\hat{\beta}_{\text{WLS}} = \frac{\sum_{i=1}^n (1/x_i^2) x_i y_i}{\sum_{i=1}^n (1/x_i^2) x_i^2} = \frac{1}{n}\sum_{i=1}^n \frac{y_i}{x_i} \quad (\text{各点斜率比的算术平均}),
$$

$$
\operatorname{Var}(\hat{\beta}_{\text{WLS}}) = \frac{c}{\sum_{i=1}^n (1/x_i^2) x_i^2} = \frac{c}{n}.
$$

**直观记忆**：无截距直线 $y = \beta x$ 的三种常见估计——（a）等方差时用 $\dfrac{\sum x_i y_i}{\sum x_i^2}$；（b）方差 $\propto x_i$ 时用“和之比” $\dfrac{\sum y_i}{\sum x_i}$；（c）方差 $\propto x_i^2$ 时用“比之平均” $\dfrac{1}{n}\sum \dfrac{y_i}{x_i}$！

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 5.15 题（教材第 213 页，解答手册第 66–67 页）
