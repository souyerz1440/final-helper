---
title: 习题 M3.24　回归平方和的等价计算公式 SS_R = ∑ ŷ_i² - nȳ²
short_title: M3.24 回归平方和的等价计算公式
---

[第 5 章题目目录](../chapter-05.md)

## 题目

证明：在包含截距项的线性回归模型中，回归平方和 $\text{SS}_R = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2$ 可以等价地表示为

$$
\text{SS}_R = \sum_{i=1}^n \hat{y}_i^2 - n\bar{y}^2.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

展开回归平方和的定义式：

$$
\text{SS}_R = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \sum_{i=1}^n \hat{y}_i^2 - 2\bar{y}\sum_{i=1}^n \hat{y}_i + n\bar{y}^2.
$$

因为模型包含截距项，由第一条正规方程知残差之和为零：

$$
\sum_{i=1}^n (y_i - \hat{y}_i) = 0 \implies \sum_{i=1}^n \hat{y}_i = \sum_{i=1}^n y_i = n\bar{y}.
$$

将其代入上式：

$$
\text{SS}_R = \sum_{i=1}^n \hat{y}_i^2 - 2\bar{y}(n\bar{y}) + n\bar{y}^2 = \sum_{i=1}^n \hat{y}_i^2 - n\bar{y}^2.
$$

（用矩阵记号亦可直接验证：$\text{SS}_R = \mathbf{y}'(\mathbf{H} - \frac{1}{n}\mathbf{1}_n\mathbf{1}_n')\mathbf{y} = \mathbf{y}'\mathbf{H}\mathbf{y} - n\bar{y}^2 = \hat{\mathbf{y}}'\hat{\mathbf{y}} - n\bar{y}^2 = \sum_{i=1}^n \hat{y}_i^2 - n\bar{y}^2$。）

证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.24 题（教材第 130 页）
