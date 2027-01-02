---
title: 习题 M5.14　方差与 x_i² 成正比时的方差稳定变换与加权最小二乘等价性
short_title: M5.14 异方差变换与 WLS 的等价性
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

考虑异方差一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (x_i \neq 0,\ i=1,\dots,n)$，其中误差互不相关且方差与 $x_i^2$ 成正比，即 $\operatorname{Var}(\varepsilon_i) = \sigma^2 x_i^2$。

1. 若采用变量变换 $y_i' = y_i / x_i$ 与 $x_i' = 1 / x_i$，这是否是一个方差稳定变换（即变换后模型满足同方差假设）？
2. 原模型参数 $(\beta_0, \beta_1)$ 与变换后模型参数之间是什么关系？
3. 若直接对原模型使用权重为 $w_i = 1 / x_i^2$ 的加权最小二乘法（WLS），所得结果与第 (1) 问的变换后普通最小二乘法是否完全等价？

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 方差稳定性检验

将原模型两边同除以 $x_i$，令 $y_i' = y_i / x_i$，$x_i' = 1 / x_i$，$\varepsilon_i' = \varepsilon_i / x_i$，得到变换后的线性回归模型：

$$
y_i' = \beta_1 + \beta_0 x_i' + \varepsilon_i'.
$$

计算新误差项 $\varepsilon_i'$ 的均值与方差：

$$
\mathbb{E}(\varepsilon_i') = \frac{1}{x_i}\mathbb{E}(\varepsilon_i) = 0, \qquad \operatorname{Var}(\varepsilon_i') = \frac{1}{x_i^2}\operatorname{Var}(\varepsilon_i) = \frac{1}{x_i^2}(\sigma^2 x_i^2) = \sigma^2 \quad (\text{常数}).
$$

且各 $\varepsilon_i'$ 仍互不相关。因此，**是的**，这是一个精确的方差稳定变换，变换后的模型满足经典 Gauss-Markov 同方差假定。

### (2) 参数对应关系

对比原模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ 与变换后模型 $y_i' = \beta_1 + \beta_0 x_i' + \varepsilon_i'$：

**截距与斜率的角色正好互换！**
- 原模型的**斜率 $\beta_1$** 变为变换后模型的**截距**；
- 原模型的**截距 $\beta_0$** 变为变换后模型的**斜率**（$x_i' = 1/x_i$ 的系数）。

### (3) 与加权最小二乘法（$w_i = 1/x_i^2$）的等价性

**完全等价。**考察两种方法的优化目标函数：

- 对原模型使用权重 $w_i = 1/x_i^2$ 的 WLS 目标函数为：
  $$
  S_{\text{WLS}}(\beta_0, \beta_1) = \sum_{i=1}^n w_i (y_i - \beta_0 - \beta_1 x_i)^2 = \sum_{i=1}^n \frac{1}{x_i^2}(y_i - \beta_0 - \beta_1 x_i)^2 = \sum_{i=1}^n \left(\frac{y_i}{x_i} - \beta_1 - \beta_0\frac{1}{x_i}\right)^2.
  $$
- 对变换后模型 $(x_i', y_i')$ 做 OLS 的目标函数为：
  $$
  S_{\text{OLS}}(\beta_1, \beta_0) = \sum_{i=1}^n (y_i' - \beta_1 - \beta_0 x_i')^2 = \sum_{i=1}^n \left(\frac{y_i}{x_i} - \beta_1 - \beta_0\frac{1}{x_i}\right)^2.
  $$

两个目标函数**逐项恒等**！因此它们产生完全相同的参数估计 $\hat{\beta}_0, \hat{\beta}_1$、完全相同的标准误以及完全相同的统计推断结果（只需注意在读取变换后模型的软件输出时，把输出的“截距”还原为 $\hat{\beta}_1$、把输出的“斜率”还原为 $\hat{\beta}_0$）。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 5.14 题（教材第 213 页，解答手册第 66 页）
