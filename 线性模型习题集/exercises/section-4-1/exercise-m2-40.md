---
title: 习题 M2.40–2.44　一元线性回归核心概念辨析（5 道判断题合集）
short_title: M2.40–2.44 一元回归核心概念辨析
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

判断下列关于一元线性回归的 5 个命题的正误（True / False），并简要说明理由：

1. **（M2.40）** 带有截距项的线性回归直线（或超平面）必然经过样本数据的中心点（质心）$(\bar{x}, \bar{y})$。
2. **（M2.41）** 在一元线性回归模型中，预测响应（均值响应或新观测）的方差在自变量取样本均值 $x_0 = \bar{x}$ 处达到最小。
3. **（M2.42）** 在自变量的同一取值点 $x_0$ 处，均值响应的置信区间总是比新观测值的预测区间更宽。
4. **（M2.43）** 最小二乘法保证了线性回归模型中斜率与截距的估计量是最佳线性无偏估计（BLUE）。
5. **（M2.44）** 对于任意包含截距项的一元线性回归模型，所有最小二乘残差之和恒等于零。

## 答案与解析

::::{dropdown} 查看参考答案与解析

（**勘误说明**：Montgomery 官方解答手册第 12 页在 2.40 之后题号错位跳过了 2.41 并顺延至 2.45；以下按教材第 68 页原题号逐一核对并给出严谨解答。）

1. **（M2.40）正确（True）**。
   含截距模型的第一条正规方程为 $\sum_{i=1}^n (y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i) = 0$，两边除以 $n$ 即得 $\hat{\beta}_0 + \hat{\beta}_1\bar{x} = \bar{y}$，因此拟合直线必然经过质心 $(\bar{x}, \bar{y})$（多元含截距模型同理经过 $(\bar{\mathbf{x}}, \bar{y})$）。

2. **（M2.41）正确（True）**。
   均值响应拟合值方差为 $\operatorname{Var}(\hat{y}_0) = \sigma^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)$，新观测预测误差方差为 $\operatorname{Var}(y_0 - \hat{y}_0) = \sigma^2\left(1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)$。二者均在 $x_0 = \bar{x}$ 处取最小值。

3. **（M2.42）错误（False）**。
   正好相反！新观测的预测区间不仅包含估计回归均值的不确定性 $\operatorname{Var}(\hat{y}_0)$，还额外包含新观测自身的随机误差方差 $\sigma^2$（即多出一个 $+1$），因此**预测区间总是严格宽于同一处的均值置信区间**。

4. **（M2.43）在标准 Gauss-Markov 假设下正确（True）；若无前提假设则需注意条件**。
   在教材默认的标准回归假定（$\mathbb{E}(\varepsilon_i) = 0,\ \operatorname{Var}(\varepsilon_i) = \sigma^2$ 且误差两两不相关）下，由 Gauss-Markov 定理，最小二乘估计 $\hat{\beta}_0, \hat{\beta}_1$ 确实是 BLUE（官方解答手册标为 True）。但复习时务必牢记其前提：若存在异方差或误差自相关（$\operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{V} \neq \sigma^2\mathbf{I}$），普通最小二乘一般**不再是** BLUE（见 2026 秋期中第 5 题），此时需采用广义最小二乘（GLS）。

5. **（M2.44）正确（True）**。
   由含截距项的第一条正规方程 $\mathbf{1}_n'\mathbf{e} = \sum_{i=1}^n e_i = \sum_{i=1}^n (y_i - \hat{y}_i) = 0$，残差和恒等于零。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.40–2.44 题（教材第 68 页，解答手册第 12 页）
