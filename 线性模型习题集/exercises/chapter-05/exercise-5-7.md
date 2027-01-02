---
title: 习题 5.10(7)　四边形内角测量模型中检验是否为平行四边形
short_title: 5.10(7) 四边形内角测量检验平行四边形
---

[第 5 章题目目录](../chapter-05.md)

## 题目

对地面上某平面四边形的四个内角 $\theta_1, \theta_2, \theta_3, \theta_4$ 进行航空观测，分别得到观测值 $Y_1, Y_2, Y_3, Y_4$。假设观测误差相互独立且服从均值为 $0$、方差为 $\sigma^2$ 的正态分布（即 $Y_i = \theta_i + \varepsilon_i,\ \varepsilon_i \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2),\ i=1,2,3,4$）。考虑到平面四边形内角和恒为 $2\pi$（即 $360^\circ$），请推导检验该四边形为平行四边形（即 $H_0: \theta_1 = \theta_3,\ \theta_2 = \theta_4$）的检验统计量及其在 $H_0$ 下的分布。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 利用四边形内角和约束建立无约束（基础）模型

由于是平面四边形，四个真实内角必然满足几何恒等式（先验精确约束）：

$$
\theta_1 + \theta_2 + \theta_3 + \theta_4 = 2\pi \quad (\text{或 } 360^\circ).
$$

注意：如果没有这条先验几何约束，4 个观测对应 4 个自由参数，全模型残差平方和恒为 $0$，无法估计 $\sigma^2$！正因为已知 $\theta_1 + \theta_2 + \theta_3 + \theta_4 = 2\pi$，自由参数个数降为 $p = 3$，残差自由度为 $n - p = 4 - 3 = 1$，从而可以估计 $\sigma^2$。

记向量 $\mathbf{Y} = (Y_1, Y_2, Y_3, Y_4)'$，$\boldsymbol{\theta} = (\theta_1, \theta_2, \theta_3, \theta_4)'$。在基础模型 $\Omega: \mathbf{1}_4'\boldsymbol{\theta} = 2\pi$ 下，极小化 $\|\mathbf{Y} - \boldsymbol{\theta}\|^2$（由 Theorem 4.10，其中 $\mathbf{X} = \mathbf{I}_4,\ \mathbf{A} = \mathbf{1}_4',\ c = 2\pi$）：

$$
\hat{\boldsymbol{\theta}}_\Omega = \mathbf{Y} - \frac{\mathbf{1}_4'\mathbf{Y} - 2\pi}{4}\mathbf{1}_4 = \mathbf{Y} - (\bar{Y} - \tfrac{\pi}{2})\mathbf{1}_4.
$$

于是基础模型的残差平方和（自由度 $1$）为：

$$
\text{RSS}_\Omega = \|\mathbf{Y} - \hat{\boldsymbol{\theta}}_\Omega\|^2 = \frac{(\mathbf{1}_4'\mathbf{Y} - 2\pi)^2}{4} = \frac{(Y_1 + Y_2 + Y_3 + Y_4 - 2\pi)^2}{4}.
$$

### 2. 在平行四边形零假设 $H_0$ 下的估计与 $\text{RSS}_{H_0}$

在零假设 $H_0: \theta_1 = \theta_3,\ \theta_2 = \theta_4$ 并结合 $\theta_1 + \theta_2 + \theta_3 + \theta_4 = 2\pi$ 下，有 $\theta_2 = \theta_4 = \pi - \theta_1$，模型仅剩 $1$ 个自由参数 $\theta_1$：

$$
\begin{cases}
Y_1 = \theta_1 + \varepsilon_1, \\
Y_2 = \pi - \theta_1 + \varepsilon_2, \\
Y_3 = \theta_1 + \varepsilon_3, \\
Y_4 = \pi - \theta_1 + \varepsilon_4.
\end{cases}
$$

极小化目标函数 $Q(\theta_1) = (Y_1 - \theta_1)^2 + (Y_3 - \theta_1)^2 + (Y_2 - \pi + \theta_1)^2 + (Y_4 - \pi + \theta_1)^2$，对 $\theta_1$ 求导并令其为零得：

$$
\hat{\theta}_1 = \frac{Y_1 + Y_3 + 2\pi - Y_2 - Y_4}{4}, \qquad \hat{\theta}_2 = \pi - \hat{\theta}_1 = \frac{Y_2 + Y_4 + 2\pi - Y_1 - Y_3}{4}.
$$

为简化 $\text{RSS}_{H_0} - \text{RSS}_\Omega$，做正交分解！定义 4 个正交对比向量：
- $\mathbf{u}_1 = \frac{1}{2}(1, 1, 1, 1)'$（对应内角和约束 $\mathbf{1}_4'\boldsymbol{\theta} = 2\pi$），
- $\mathbf{u}_2 = \frac{1}{2}(1, -1, 1, -1)'$（对应 $\theta_1 - \theta_2$ 的自由度），
- $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(1, 0, -1, 0)'$（对应约束 $\theta_1 - \theta_3 = 0$），
- $\mathbf{u}_4 = \frac{1}{\sqrt{2}}(0, 1, 0, -1)'$（对应约束 $\theta_2 - \theta_4 = 0$）。

显然 $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3, \mathbf{u}_4$ 构成 $\mathbb{R}^4$ 的标准正交基！
- 基础模型 $\Omega$ 仅固定了 $\mathbf{u}_1'\boldsymbol{\theta} = \pi$，故 $\text{RSS}_\Omega = (\mathbf{u}_1'\mathbf{Y} - \pi)^2 = \dfrac{(Y_1 + Y_2 + Y_3 + Y_4 - 2\pi)^2}{4}$；
- 零假设 $H_0$ 进一步固定了 $\mathbf{u}_3'\boldsymbol{\theta} = 0$ 与 $\mathbf{u}_4'\boldsymbol{\theta} = 0$（共增加 $q = 2$ 个正交约束），故

$$
\text{RSS}_{H_0} - \text{RSS}_\Omega = (\mathbf{u}_3'\mathbf{Y})^2 + (\mathbf{u}_4'\mathbf{Y})^2 = \frac{(Y_1 - Y_3)^2 + (Y_2 - Y_4)^2}{2}.
$$

### 3. 构造 $F$ 统计量与零分布

由一般线性假设 $F$ 检验定理，分子自由度 $q = 2$，分母自由度 $4 - 3 = 1$，检验统计量为

$$
F = \frac{(\text{RSS}_{H_0} - \text{RSS}_\Omega)/2}{\text{RSS}_\Omega/1} = \frac{\big[(Y_1 - Y_3)^2 + (Y_2 - Y_4)^2\big]/4}{(Y_1 + Y_2 + Y_3 + Y_4 - 2\pi)^2/4} = \frac{(Y_1 - Y_3)^2 + (Y_2 - Y_4)^2}{(Y_1 + Y_2 + Y_3 + Y_4 - 2\pi)^2}.
$$

在零假设 $H_0$ 下，$F \sim F(2, 1)$。若 $F \ge F_{1-\alpha}(2, 1)$，则拒绝该四边形为平行四边形的假设。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 7 题（教材第 219 页）
