---
title: 习题 M3.43–3.44　多元回归误差方差估计 σ̂² 与调整复决定系数 R²_Adj 计算
short_title: M3.43–3.44 多元回归 σ̂² 与 R²_Adj 计算
---

[第 5 章题目目录](../chapter-05.md)

## 题目

对一组包含 $n = 50$ 个观测的样本拟合了一个含截距项及 $k = 3$ 个自变量的多元线性回归模型。已知总平方和 $\text{SS}_T = 150$，回归平方和 $\text{SS}_R = 120$。

1. **（M3.43）** 误差方差 $\sigma^2$ 的无偏估计值 $\hat{\sigma}^2 = \text{MS}_{\text{Res}}$ 为（　）
   - A. $15.1$　B. $10$　C. $13$　D. $9.85$　E. 以上均不对
2. **（M3.44）** 该模型的调整复决定系数 $R_{\text{Adj}}^2$ 约为（　）
   - A. $0.80$　B. $0.75$　C. $0.78$　D. $0.65$　E. 以上均不对

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 计算 $\hat{\sigma}^2 = \text{MS}_{\text{Res}}$（答案：E）

- 参数总个数 $p = k + 1 = 3 + 1 = 4$，残差自由度为 $n - p = 50 - 4 = 46$。
- 残差平方和 $\text{SS}_{\text{Res}} = \text{SS}_T - \text{SS}_R = 150 - 120 = 30$。
- 因此误差方差估计为：
  $$
  \hat{\sigma}^2 = \text{MS}_{\text{Res}} = \frac{\text{SS}_{\text{Res}}}{n - p} = \frac{30}{46} = \frac{15}{23} \approx 0.6522.
  $$
不在选项 A–D 中，故选 **E**。

### (2) 计算调整复决定系数 $R_{\text{Adj}}^2$（答案：C）

先算普通复决定系数 $R^2 = \dfrac{\text{SS}_R}{\text{SS}_T} = \dfrac{120}{150} = 0.80$。

代入调整复决定系数公式：

$$
R_{\text{Adj}}^2 = 1 - \frac{\text{SS}_{\text{Res}}/(n - p)}{\text{SS}_T/(n - 1)} = 1 - \frac{n - 1}{n - p}(1 - R^2) = 1 - \frac{49}{46}\times (1 - 0.80) = 1 - \frac{49}{46}\times 0.20 = 1 - 0.2130 = 0.7870 \approx 0.79.
$$

在给定选项中最接近（官方解答手册截断两位小数取 $0.78$）的为 **C（$0.78$）**。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.43–3.44 题（教材第 133 页，解答手册第 28 页）
