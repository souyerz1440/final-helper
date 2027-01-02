---
title: 习题 4.1.3(8)　低效设计下回归系数方差的极限分析
short_title: 4.1.3(8) 低效设计下回归系数方差的极限
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

（**低效设计 / Inefficient design**）考虑一元线性回归模型 $Y_i = \beta_0 + x_i\beta_1 + \varepsilon_i,\ i=1,2,\dots,n$（$\mathbb{E}(\varepsilon_i)=0,\ \operatorname{Var}(\varepsilon_i)=\sigma^2$ 且误差互不相关），其中 $x_i$ 为标量，且当 $i \ge m$（固定正整数 $m \ge 2$，假设前 $m$ 个 $x_i$ 不全相等）时，所有 $x_i$ 均取同一个固定值 $x_m$。

1. 讨论当 $n \to \infty$ 时，$\operatorname{Var}(\hat{\beta}_0^{\text{LS}})$、$\operatorname{Var}(\hat{\beta}_1^{\text{LS}})$ 以及 $\operatorname{Var}(\hat{\beta}_0^{\text{LS}} + x_m\hat{\beta}_1^{\text{LS}})$ 的极限；
2. 对上述结果进行评述；
3. 给出使得 $\lim_{n\to\infty}\operatorname{Var}(\hat{\beta}_0^{\text{LS}}) = 0$ 且 $\lim_{n\to\infty}\operatorname{Var}(\hat{\beta}_1^{\text{LS}}) = 0$ 的充要条件，并解释其背后的统计原因。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 三个方差的极限

令 $z_i = x_i - x_m$。当 $i \ge m$ 时，$z_i = 0$。将模型改写为

$$
Y_i = (\beta_0 + x_m\beta_1) + z_i\beta_1 + \varepsilon_i \triangleq \gamma_0 + z_i\beta_1 + \varepsilon_i.
$$

由最小二乘的线性变换等变性，$\hat{\gamma}_0^{\text{LS}} = \hat{\beta}_0^{\text{LS}} + x_m\hat{\beta}_1^{\text{LS}}$。

计算设计统计量（记 $A = \sum_{i=1}^{m-1} z_i$，$B = \sum_{i=1}^{m-1} z_i^2 > 0$，均为与 $n$ 无关的常数）：

$$
\bar{z}_n = \frac{1}{n}\sum_{i=1}^n z_i = \frac{A}{n} \xrightarrow{n\to\infty} 0,
$$

$$
S_{xx,n} = S_{zz,n} = \sum_{i=1}^n z_i^2 - n\bar{z}_n^2 = B - \frac{A^2}{n} \xrightarrow{n\to\infty} B = \sum_{i=1}^{m-1}(x_i - x_m)^2 > 0.
$$

由此可得三个方差的精确表达式与极限：

1. **斜率估计的方差**：
   $$
   \operatorname{Var}(\hat{\beta}_1^{\text{LS}}) = \frac{\sigma^2}{S_{xx,n}} = \frac{\sigma^2}{B - A^2/n} \xrightarrow{n\to\infty} \frac{\sigma^2}{\sum_{i=1}^{m-1}(x_i - x_m)^2} > 0.
   $$

2. **$x_m$ 处拟合均值估计的方差**：
   $$
   \operatorname{Var}(\hat{\beta}_0^{\text{LS}} + x_m\hat{\beta}_1^{\text{LS}}) = \operatorname{Var}(\hat{\gamma}_0^{\text{LS}}) = \sigma^2\left(\frac{1}{n} + \frac{\bar{z}_n^2}{S_{zz,n}}\right) = \sigma^2\left(\frac{1}{n} + \frac{A^2/n^2}{B - A^2/n}\right) \xrightarrow{n\to\infty} 0.
   $$

3. **截距估计的方差**：
   由 $\hat{\beta}_0^{\text{LS}} = \hat{\gamma}_0^{\text{LS}} - x_m\hat{\beta}_1^{\text{LS}}$，且 $\operatorname{Cov}(\hat{\gamma}_0^{\text{LS}}, \hat{\beta}_1^{\text{LS}}) = -\dfrac{\bar{z}_n\sigma^2}{S_{zz,n}} \to 0$，直接利用公式 $\bar{x}_n = x_m + A/n \to x_m$ 得：
   $$
   \operatorname{Var}(\hat{\beta}_0^{\text{LS}}) = \sigma^2\left(\frac{1}{n} + \frac{\bar{x}_n^2}{S_{xx,n}}\right) \xrightarrow{n\to\infty} \frac{x_m^2\sigma^2}{\sum_{i=1}^{m-1}(x_i - x_m)^2}.
   $$
   特别地，若 $x_m \neq 0$，则 $\lim_{n\to\infty}\operatorname{Var}(\hat{\beta}_0^{\text{LS}}) > 0$；若 $x_m = 0$，则 $\lim_{n\to\infty}\operatorname{Var}(\hat{\beta}_0^{\text{LS}}) = 0$。

### (2) 结果评述

当后续无穷多次观测全部堆叠在同一点 $x_m$ 时，我们实际上是在无限精确地估计该点处的回归均值 $\beta_0 + x_m\beta_1$（因此 $\operatorname{Var}(\hat{\beta}_0^{\text{LS}} + x_m\hat{\beta}_1^{\text{LS}}) \to 0$）。然而，仅固定直线上的一点 $(x_m, \beta_0 + x_m\beta_1)$ 无法确定直线的斜率，确定斜率 $\beta_1$ 的信息完全来自有限的前 $m-1$ 个偏离 $x_m$ 的点，故 $\operatorname{Var}(\hat{\beta}_1^{\text{LS}})$ 无法趋于 $0$。同理，除非 $x_m = 0$（此时固定点本身就是截距），否则截距 $\beta_0$ 也无法被相合估计。这说明**样本量趋于无穷并不自动保证回归系数相合**，试验设计点必须具有足够的分散度。

### (3) $\operatorname{Var}(\hat{\beta}_0^{\text{LS}}) \to 0$ 且 $\operatorname{Var}(\hat{\beta}_1^{\text{LS}}) \to 0$ 的充要条件

一般一元线性回归中：

$$
\operatorname{Var}(\hat{\beta}_1^{\text{LS}}) = \frac{\sigma^2}{S_{xx}}, \qquad \operatorname{Var}(\hat{\beta}_0^{\text{LS}}) = \sigma^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right).
$$

因此，当 $n \to \infty$ 时，两者同时趋于 $0$ 的**充要条件**为：

$$
\lim_{n\to\infty} S_{xx} = +\infty \quad \text{且} \quad \lim_{n\to\infty} \frac{\bar{x}^2}{S_{xx}} = 0.
$$

（注意到 $\frac{\bar{x}^2}{S_{xx}} = \frac{1}{\frac{1}{n}\sum (x_i/\bar{x} - 1)^2} \cdot \frac{1}{n}$，用矩阵形式表示即 $\mathbf{X}'\mathbf{X}$ 的最小特征值 $\lambda_{\min}(\mathbf{X}'\mathbf{X}) \to +\infty$，等价于 $(\mathbf{X}'\mathbf{X})^{-1} \to \mathbf{0}$。）

**统计原因**：
- $S_{xx} \to \infty$ 保证了自变量有无穷大的离差信息来精确锁定斜率 $\beta_1$；
- $\bar{x}^2 / S_{xx} \to 0$ 保证了设计点的中心 $\bar{x}$ 不会相对于离散度 $\sqrt{S_{xx}}$ 逃逸到无穷远——否则即使斜率误差很小，外推回 $x=0$ 处估计截距 $\beta_0 = \mathbb{E}(Y\mid x=\bar{x}) - \bar{x}\beta_1$ 时，微小的斜率误差乘以巨大的 $\bar{x}$ 仍会放大为不可消除的截距方差。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 8 题（教材第 80 页）
