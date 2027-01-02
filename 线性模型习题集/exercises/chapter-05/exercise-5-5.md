---
title: 习题 5.10(5)　两条过原点回归直线斜率相等检验的 F 统计量
short_title: 5.10(5) 两条过原点直线斜率相等的 F 检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

给定两条过原点的独立回归直线：

$$
Y_{ki} = \beta_k x_i + \varepsilon_{ki}, \qquad k = 1, 2;\quad i = 1, 2, \dots, n,
$$

其中 $\varepsilon_{ki} \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2)$（两组共享相同的非零自变量 $x_1, \dots, x_n$）。证明检验零假设 $H_0: \beta_1 = \beta_2$ 的 $F$ 统计量可以写成

$$
F = \frac{\left(\sum_{i=1}^n x_i^2\right)(\hat{\beta}_1 - \hat{\beta}_2)^2}{2 S^2},
$$

其中 $S^2 = \dfrac{\text{RSS}}{2n - 2}$。并求出 $\text{RSS}$ 与 $\text{RSS}_R$，验证：

$$
\text{RSS}_R - \text{RSS} = \frac{\left(\sum_{i=1}^n x_i^2\right)(\hat{\beta}_1 - \hat{\beta}_2)^2}{2}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

记 $\mathbf{x} = (x_1, \dots, x_n)'$，$\mathbf{Y}_k = (Y_{k1}, \dots, Y_{kn})'\ (k=1,2)$，$S_0 = \sum_{i=1}^n x_i^2 = \mathbf{x}'\mathbf{x} > 0$。

### 1. 无约束模型（全模型）与 $\text{RSS}$

将两条直线合并写为一个线性模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中 $\boldsymbol{\beta} = (\beta_1, \beta_2)'$，$\mathbf{Y} = \begin{pmatrix} \mathbf{Y}_1 \\ \mathbf{Y}_2 \end{pmatrix}$，

$$
\mathbf{X} = \begin{pmatrix} \mathbf{x} & \mathbf{0} \\ \mathbf{0} & \mathbf{x} \end{pmatrix}, \qquad \mathbf{X}'\mathbf{X} = \begin{pmatrix} S_0 & 0 \\ 0 & S_0 \end{pmatrix} = S_0 \mathbf{I}_2.
$$

全模型的最小二乘估计为

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^n x_i Y_{1i}}{\sum_{i=1}^n x_i^2}, \qquad \hat{\beta}_2 = \frac{\sum_{i=1}^n x_i Y_{2i}}{\sum_{i=1}^n x_i^2}.
$$

无约束残差平方和（自由度 $2n - 2$）为

$$
\text{RSS} = \sum_{i=1}^n (Y_{1i} - \hat{\beta}_1 x_i)^2 + \sum_{i=1}^n (Y_{2i} - \hat{\beta}_2 x_i)^2, \qquad S^2 = \frac{\text{RSS}}{2n - 2}.
$$

### 2. 约束模型（$H_0: \beta_1 = \beta_2 = \beta$）与 $\text{RSS}_R$

在 $H_0$ 下，合并模型为 $Y_{ki} = \beta x_i + \varepsilon_{ki}\ (k=1,2;\ i=1,\dots,n)$，公共斜率的最小二乘估计为

$$
\hat{\beta} = \frac{\sum_{i=1}^n x_i Y_{1i} + \sum_{i=1}^n x_i Y_{2i}}{2\sum_{i=1}^n x_i^2} = \frac{\hat{\beta}_1 + \hat{\beta}_2}{2}.
$$

约束残差平方和为

$$
\text{RSS}_R = \sum_{i=1}^n (Y_{1i} - \hat{\beta} x_i)^2 + \sum_{i=1}^n (Y_{2i} - \hat{\beta} x_i)^2.
$$

### 3. 验证 $\text{RSS}_R - \text{RSS}$ 与 $F$ 统计量

对第 $k$ 组（$k = 1, 2$），利用正规方程 $\sum_{i=1}^n x_i (Y_{ki} - \hat{\beta}_k x_i) = 0$，展开得：

$$
\sum_{i=1}^n (Y_{ki} - \hat{\beta} x_i)^2 = \sum_{i=1}^n \big[(Y_{ki} - \hat{\beta}_k x_i) + (\hat{\beta}_k - \hat{\beta})x_i\big]^2 = \sum_{i=1}^n (Y_{ki} - \hat{\beta}_k x_i)^2 + (\hat{\beta}_k - \hat{\beta})^2 \sum_{i=1}^n x_i^2.
$$

注意到 $\hat{\beta}_1 - \hat{\beta} = \dfrac{\hat{\beta}_1 - \hat{\beta}_2}{2}$ 且 $\hat{\beta}_2 - \hat{\beta} = -\dfrac{\hat{\beta}_1 - \hat{\beta}_2}{2}$，将两组相加即得：

$$
\text{RSS}_R - \text{RSS} = \left[\left(\frac{\hat{\beta}_1 - \hat{\beta}_2}{2}\right)^2 + \left(-\frac{\hat{\beta}_1 - \hat{\beta}_2}{2}\right)^2\right]\sum_{i=1}^n x_i^2 = \frac{\left(\sum_{i=1}^n x_i^2\right)(\hat{\beta}_1 - \hat{\beta}_2)^2}{2}.
$$

（也可用 Theorem 5.1 直接验算：取 $\mathbf{a}' = (1, -1)$，则 $\mathbf{a}'(\mathbf{X}'\mathbf{X})^{-1}\mathbf{a} = \dfrac{2}{S_0}$，故 $\text{RSS}_R - \text{RSS} = \dfrac{(\hat{\beta}_1 - \hat{\beta}_2)^2}{2/S_0} = \dfrac{S_0(\hat{\beta}_1 - \hat{\beta}_2)^2}{2}$。）

约束个数 $q = 1$，因此检验 $H_0: \beta_1 = \beta_2$ 的 $F$ 统计量为

$$
F = \frac{(\text{RSS}_R - \text{RSS})/1}{\text{RSS}/(2n - 2)} = \frac{\left(\sum_{i=1}^n x_i^2\right)(\hat{\beta}_1 - \hat{\beta}_2)^2}{2 S^2} \stackrel{H_0}{\sim} F(1, 2n - 2).
$$

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 5 题（教材第 218 页）
