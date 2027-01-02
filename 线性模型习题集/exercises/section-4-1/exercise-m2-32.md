---
title: 习题 M2.32　已知截距 β₀ 的一元线性回归估计、方差与置信区间
short_title: M2.32 已知截距 β₀ 的一元线性回归推断
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

考虑一元线性回归模型

$$
y_i = \beta_0 + \beta_1 x_i + \varepsilon_i, \qquad \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2),\quad i = 1, 2, \dots, n,
$$

其中截距 $\beta_0$ 是**已知常数**，仅有斜率 $\beta_1$（及 $\sigma^2$）未知。

1. 求该模型下斜率 $\beta_1$ 的最小二乘估计量 $\hat{\beta}_1$，该结果是否直观合理？
2. 求 $\hat{\beta}_1$ 的方差 $\operatorname{Var}(\hat{\beta}_1)$；
3. 构造 $\beta_1$ 的 $100(1 - \alpha)\%$ 置信区间，并与“截距和斜率均未知”情形下的置信区间比较宽窄。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 最小二乘估计 $\hat{\beta}_1$

令 $y_i^* = y_i - \beta_0$（因 $\beta_0$ 已知，$y_i^*$ 可直接观测），原模型等价转化为过原点（无截距）的一元线性回归模型 $y_i^* = \beta_1 x_i + \varepsilon_i$。

极小化残差平方和 $S(\beta_1) = \sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2$，对 $\beta_1$ 求导并令其为零：

$$
\frac{\mathrm{d}S}{\mathrm{d}\beta_1} = -2\sum_{i=1}^n x_i(y_i - \beta_0 - \hat{\beta}_1 x_i) = 0 \implies \hat{\beta}_1 = \frac{\sum_{i=1}^n x_i(y_i - \beta_0)}{\sum_{i=1}^n x_i^2}.
$$

**合理性**：该公式即为把纵坐标平移 $\beta_0$ 后做过原点回归的标准斜率公式，完全直观合理。

### (2) 方差 $\operatorname{Var}(\hat{\beta}_1)$

因为 $\beta_0$ 为常数，且 $y_1, \dots, y_n$ 独立同方差 $\sigma^2$：

$$
\operatorname{Var}(\hat{\beta}_1) = \frac{\sum_{i=1}^n x_i^2 \operatorname{Var}(y_i)}{\left(\sum_{i=1}^n x_i^2\right)^2} = \frac{\sigma^2}{\sum_{i=1}^n x_i^2}.
$$

### (3) $100(1 - \alpha)\%$ 置信区间及宽度比较

由于仅估计了 $p = 1$ 个未知回归系数 $\beta_1$，残差平方和 $\text{SS}_{\text{Res}} = \sum_{i=1}^n (y_i - \beta_0 - \hat{\beta}_1 x_i)^2$ 的自由度为 **$n - 1$**，误差方差的无偏估计为

$$
\text{MS}_{\text{Res}} = \frac{\text{SS}_{\text{Res}}}{n - 1}, \qquad \frac{(n - 1)\text{MS}_{\text{Res}}}{\sigma^2} \sim \chi^2_{n-1},
$$

且 $\hat{\beta}_1 \sim N\!\left(\beta_1,\ \dfrac{\sigma^2}{\sum_{i=1}^n x_i^2}\right)$ 与 $\text{MS}_{\text{Res}}$ 相互独立。因此枢轴量服从自由度为 $n - 1$ 的 $t$ 分布：

$$
\frac{\hat{\beta}_1 - \beta_1}{\sqrt{\text{MS}_{\text{Res}} \big/ \sum_{i=1}^n x_i^2}} \sim t_{n-1}.
$$

由此得 $\beta_1$ 的 $100(1 - \alpha)\%$ 置信区间为：

$$
\hat{\beta}_1 \pm t_{\alpha/2,\, n-1}\sqrt{\frac{\text{MS}_{\text{Res}}}{\sum_{i=1}^n x_i^2}}.
$$

（**勘误提示**：Montgomery 官方解答手册第 11 页误将自由度写为 $t_{\alpha/2,\, n-2}$；由于 $\beta_0$ 已知、模型仅含 $1$ 个未知回归参数，正确自由度应为 $n - 1$。）

**与双参数未知情形的宽度比较**：
- 已知 $\beta_0$ 时，$\sum_{i=1}^n x_i^2 = S_{xx} + n\bar{x}^2 \ge S_{xx}$（只要 $\bar{x} \neq 0$ 则严格大于），故理论方差 $\dfrac{\sigma^2}{\sum x_i^2} \le \dfrac{\sigma^2}{S_{xx}}$；
- 同时误差自由度由 $n - 2$ 增加到 $n - 1$，临界值更小：$t_{\alpha/2,\, n-1} < t_{\alpha/2,\, n-2}$。
- 因此，已知真实截距 $\beta_0$ 提供了额外的先验信息，所得置信区间在期望意义下**严格更窄**（更精确）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.32 题（教材第 67 页，解答手册第 11 页，已订正自由度）
