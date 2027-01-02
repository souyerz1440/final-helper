---
title: 习题 M2.38　由平方和分解计算误差方差估计 σ̂²
short_title: M2.38 由平方和分解计算误差方差估计
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

对一组包含 $n = 20$ 个观测的样本拟合了一元线性回归模型。已知总平方和 $\text{SS}_T = 100$，回归平方和 $\text{SS}_R = 80$。则误差方差 $\sigma^2$ 的无偏估计值 $\hat{\sigma}^2 = \text{MS}_{\text{Res}}$ 为（　）

- A. $1.5$
- B. $1.2$
- C. $2.0$
- D. $1.88$
- E. 以上均不对

## 答案与解析

::::{dropdown} 查看参考答案与解析

**正确答案：E（以上均不对）。**

### 计算过程

1. 由平方和分解 $\text{SS}_T = \text{SS}_R + \text{SS}_{\text{Res}}$，得残差平方和：
   $$
   \text{SS}_{\text{Res}} = \text{SS}_T - \text{SS}_R = 100 - 80 = 20.
   $$

2. 一元线性回归模型包含 $p = 2$ 个参数（截距 $\beta_0$ 与斜率 $\beta_1$），残差自由度为 $n - 2 = 20 - 2 = 18$。

3. 误差方差的无偏估计为：
   $$
   \hat{\sigma}^2 = \text{MS}_{\text{Res}} = \frac{\text{SS}_{\text{Res}}}{n - 2} = \frac{20}{18} = \frac{10}{9} \approx 1.1111.
   $$

该值不在选项 A–D 中，故正确选项为 **E**。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.38 题（教材第 68 页，解答手册第 12 页）
