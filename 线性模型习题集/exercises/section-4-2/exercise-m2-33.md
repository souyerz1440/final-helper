---
title: 习题 M2.33　一元回归最小二乘残差方差 Var(e_i) 的非常数性
short_title: M2.33 最小二乘残差方差的非常数性
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

考虑一元线性回归模型 $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i=1,2,\dots,n)$（$\mathbb{E}(\varepsilon_i)=0,\ \operatorname{Var}(\varepsilon_i)=\sigma^2$ 且误差互不相关）的最小二乘残差 $e_i = y_i - \hat{y}_i$。求残差方差 $\operatorname{Var}(e_i)$，并讨论残差方差是否为常数。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 推导 $\operatorname{Var}(e_i)$

利用拟合值 $\hat{y}_i = \bar{y} + \hat{\beta}_1(x_i - \bar{x})$，先计算 $\operatorname{Var}(\hat{y}_i)$ 与 $\operatorname{Cov}(y_i, \hat{y}_i)$。

因为 $\operatorname{Cov}(\bar{y}, \hat{\beta}_1) = 0$（见 M2.25），有：

$$
\operatorname{Var}(\hat{y}_i) = \operatorname{Var}(\bar{y}) + (x_i - \bar{x})^2\operatorname{Var}(\hat{\beta}_1) = \sigma^2\left(\frac{1}{n} + \frac{(x_i - \bar{x})^2}{S_{xx}}\right).
$$

又由于 $\hat{y}_i = \sum_{j=1}^n \left(\frac{1}{n} + \frac{(x_i - \bar{x})(x_j - \bar{x})}{S_{xx}}\right)y_j = \sum_{j=1}^n h_{ij} y_j$，故

$$
\operatorname{Cov}(y_i, \hat{y}_i) = h_{ii}\operatorname{Var}(y_i) = \sigma^2\left(\frac{1}{n} + \frac{(x_i - \bar{x})^2}{S_{xx}}\right) = \operatorname{Var}(\hat{y}_i).
$$

（也可直接由矩阵性质 $\mathbf{e} = (\mathbf{I}_n - \mathbf{H})\mathbf{y} \implies \operatorname{Var}(\mathbf{e}) = \sigma^2(\mathbf{I}_n - \mathbf{H})$ 直接读出第 $i$ 个对角元 $\sigma^2(1 - h_{ii})$。）

于是：

$$
\begin{aligned}
\operatorname{Var}(e_i) &= \operatorname{Var}(y_i - \hat{y}_i) \\
&= \operatorname{Var}(y_i) + \operatorname{Var}(\hat{y}_i) - 2\operatorname{Cov}(y_i, \hat{y}_i) \\
&= \sigma^2 - \operatorname{Var}(\hat{y}_i) \\
&= \sigma^2\left[1 - \frac{1}{n} - \frac{(x_i - \bar{x})^2}{S_{xx}}\right] = \sigma^2(1 - h_{ii}).
\end{aligned}
$$

### 2. 讨论：残差方差不是常数

尽管模型假设真实随机误差 $\varepsilon_i$ 具有**等方差** $\sigma^2$，但最小二乘残差 $e_i$ 的方差 $\operatorname{Var}(e_i) = \sigma^2(1 - h_{ii})$ **依赖于 $x_i$ 到样本中心 $\bar{x}$ 的距离**，一般**不是常数**：

- 越靠近中心 $\bar{x}$ 的点，$h_{ii}$ 越小，残差方差 $\operatorname{Var}(e_i)$ 越大（最大不超过 $\sigma^2(1 - 1/n)$）；
- 越远离中心 $\bar{x}$ 的高杠杆点，$h_{ii}$ 越大，拟合直线被该点“拉近”，反而导致其残差方差 $\operatorname{Var}(e_i)$ **更小**！
- 这正是残差诊断中需要引入**学生化残差** $r_i = \dfrac{e_i}{\sqrt{\text{MS}_{\text{Res}}(1 - h_{ii})}}$ 来消除杠杆率影响的根本原因。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.33 题（教材第 67 页，解答手册第 11 页）
