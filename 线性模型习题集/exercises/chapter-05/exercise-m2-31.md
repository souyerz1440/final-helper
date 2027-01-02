---
title: 习题 M2.31　同 x 处存在不同重复观测时 R² < 1 的证明
short_title: M2.31 存在不同重复观测时 R² 严格小于 1
---

[第 5 章题目目录](../chapter-05.md)

## 题目

证明：如果一元（或多元）线性回归数据中，在同一个自变量取值 $x$ 处存在数值互不相同的重复观测 $y$，则复决定系数 $R^2$ 的最大可能取值严格小于 $1$（即 $R^2 < 1$）。

## 答案与解析

::::{dropdown} 查看参考答案与解析

设在某个自变量取值 $x_0$ 处存在至少两个不同的响应观测值 $y_a \neq y_b$。

对于任意拟合回归方程 $\hat{y}(x)$，在同一个自变量取值 $x_0$ 处只能给出**唯一**的拟合值 $\hat{y}_0 = \hat{y}(x_0)$。

利用初等不等式 $(y_a - \hat{y}_0)^2 + (y_b - \hat{y}_0)^2 \ge \dfrac{(y_a - y_b)^2}{2} > 0$（因为 $y_a \neq y_b$，两者不可能同时等于 $\hat{y}_0$），残差平方和必满足：

$$
\text{SS}_{\text{Res}} = \sum_{i=1}^n (y_i - \hat{y}_i)^2 \ge (y_a - \hat{y}_0)^2 + (y_b - \hat{y}_0)^2 \ge \frac{(y_a - y_b)^2}{2} > 0.
$$

更一般地，利用纯误差与失拟分解 $\text{SS}_{\text{Res}} = \text{SS}_{\text{PE}} + \text{SS}_{\text{LOF}} \ge \text{SS}_{\text{PE}} > 0$（其中 $\text{SS}_{\text{PE}} = \sum_i\sum_j (y_{ij} - \bar{y}_i)^2 > 0$ 与所拟合的回归模型无关）。

由 $R^2$ 的定义（假设 $S_{yy} > 0$）：

$$
R^2 = 1 - \frac{\text{SS}_{\text{Res}}}{S_{yy}} \le 1 - \frac{\text{SS}_{\text{PE}}}{S_{yy}} < 1.
$$

由此证毕：无论采用何种回归函数形式（哪怕极其复杂），只要存在不同的重复观测，$R^2$ 永远不可能达到 $1$，其理论上限为 $R_{\max}^2 = 1 - \dfrac{\text{SS}_{\text{PE}}}{S_{yy}} < 1$。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 2.31 题（教材第 67 页，解答手册第 10 页）
