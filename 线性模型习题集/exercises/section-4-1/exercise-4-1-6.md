---
title: 习题 4.1.3(6)　固定设计 x 较随机设计 x 估计更精确的原因分析
short_title: 4.1.3(6) 固定设计与随机设计的估计精度比较
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在正文 Example 4.6 中，对一元线性回归模型 $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$（$\beta_0 = 3,\ \beta_1 = 0.5,\ \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, 4),\ n = 100$）进行了 2000 次蒙特卡洛模拟，分别考虑了“随机自变量 $x$（每次重复独立生成 $x_i \sim U(0, 10)$）”与“固定自变量 $x$（2000 次重复共用一组固定的 $x_1, \dots, x_{100}$）”两种情形，其模拟汇总结果（Table 4.6）如下：

| 组别 | 参数 | 估计均值 | 估计方差 |
| --- | --- | --- | --- |
| 随机 $x$（Random $x$） | 截距 $\beta_0$ | $2.99999114$ | $0.39013383$ |
| 随机 $x$（Random $x$） | 斜率 $\beta_1$ | $0.50061279$ | $0.01168544$ |
| 固定 $x$（Fixed $x$） | 截距 $\beta_0$ | $2.98493896$ | $0.35454706$ |
| 固定 $x$（Fixed $x$） | 斜率 $\beta_1$ | $0.50266386$ | $0.01022476$ |

请对“固定 $x$ 情形下 $\beta_0$ 和 $\beta_1$ 的估计方差小于随机 $x$ 情形”这一现象给出合理解释。

## 答案与解析

::::{dropdown} 查看参考答案与解析

可以从**理论方差的 Jensen 不等式效应**以及**单次固定设计的抽样随机性**两方面来解释：

1. **随机设计下存在额外的 $S_{xx}$ 波动（Jensen 不等式）**

   在一元线性回归中，给定设计向量 $\mathbf{x} = (x_1, \dots, x_n)'$，最小二乘估计的条件期望与条件方差分别为：

   $$
   \mathbb{E}(\hat{\beta}_1 \mid \mathbf{x}) = \beta_1, \qquad \operatorname{Var}(\hat{\beta}_1 \mid \mathbf{x}) = \frac{\sigma^2}{S_{xx}},
   $$

   $$
   \mathbb{E}(\hat{\beta}_0 \mid \mathbf{x}) = \beta_0, \qquad \operatorname{Var}(\hat{\beta}_0 \mid \mathbf{x}) = \sigma^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right),
   $$

   其中 $S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2$。

   - 当 $\mathbf{x}$ 为**随机变量**时，由全方差公式（且 $\mathbb{E}(\hat{\beta}_j \mid \mathbf{x}) = \beta_j$ 为常数，条件期望的方差为 $0$）：
     $$
     \operatorname{Var}(\hat{\beta}_1) = \mathbb{E}\left[\operatorname{Var}(\hat{\beta}_1 \mid \mathbf{x})\right] = \sigma^2\,\mathbb{E}\left(\frac{1}{S_{xx}}\right).
     $$
     因为函数 $h(s) = 1/s$ 在 $s > 0$ 上严格凸，由 **Jensen 不等式**，有
     $$
     \mathbb{E}\left(\frac{1}{S_{xx}}\right) > \frac{1}{\mathbb{E}(S_{xx})}.
     $$
     即在随机设计下，偶尔抽到分散程度较小（$S_{xx}$ 偏小）的样本会显著拉高条件方差 $1/S_{xx}$，从而导致无条件方差大于把 $S_{xx}$ 固定在均值水平 $\mathbb{E}(S_{xx})$ 时的方差。同样地，对于 $\hat{\beta}_0$，方差还受到 $\bar{x}^2/S_{xx}$ 随机波动的额外放大。

2. **模拟中固定设计实现值本身的影响**

   在 Example 4.6 的模拟中，固定 $x$ 组只抽取了一组 $n=100$ 的样本 $x_1, \dots, x_{100}$ 并在 2000 次重复中保持不变。其条件方差为 $\sigma^2 / S_{xx,\text{fixed}}$。如果这组固定实现恰巧具有略大于平均水平的离散度 $S_{xx,\text{fixed}}$（在 $U(0, 10)$ 下，理论 $\mathbb{E}(S_{xx}) = (n-1)\cdot \frac{100}{12} = 825$，对应 $\sigma^2/\mathbb{E}(S_{xx}) = 4/825 \approx 0.00485$；注意教材 Table 4.4/4.5 代码中 `x = uniform(seed)*10` 与正文描述 `U(-10,10)` 略有差异，且 Table 4.6 的方差数值还受具体实现与随机种子影响），就会表现为固定 $x$ 的估计方差更小。

**结论**：从统计理论上讲，当设计点可以人为控制（固定设计）时，实验者可以避免抽到 $S_{xx}$ 过小的不良设计，从而消除因设计阵随机波动带来的额外方差（Jensen 不等式效应），甚至可以通过最优试验设计（将点布置在区间两端）进一步大幅降低估计方差。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 6 题（教材第 80 页，已补全正文 Example 4.6 与 Table 4.6）
