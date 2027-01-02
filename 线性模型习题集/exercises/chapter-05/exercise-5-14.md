---
title: "习题 5.10(14)　检验 H₀: E(Y) = f(x)（已知函数 f）的拟合优度检验设计"
short_title: 5.10(14) 检验已知回归函数 f(x) 的拟合优度检验
---

[第 5 章题目目录](../chapter-05.md)

## 题目

模仿正文 5.4 节检验回归函数线性性的方法，设计一个基于重复观测的统计检验，用于检验零假设

$$
H_0: \mathbb{E}(Y\mid \mathbf{x}) = f(\mathbf{x}),
$$

其中 $f(\cdot)$ 为某个**完全已知**（不含未知参数）的函数。请给出检验统计量、零分布及拒绝域。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 试验设计与模型设定

在自变量空间中选取 $n$ 个试验点 $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_n$，在每个试验点 $\mathbf{x}_i$ 处进行 $R_i$ 次独立重复试验（至少有一个点满足 $R_i \ge 2$，使总样本量 $N = \sum_{i=1}^n R_i > n$），获得观测值

$$
Y_{ij} = \phi_i + \varepsilon_{ij}, \qquad \varepsilon_{ij} \stackrel{\text{i.i.d.}}{\sim} N(0, \sigma^2), \qquad j = 1, \dots, R_i,\quad i = 1, \dots, n,
$$

其中 $\phi_i = \mathbb{E}(Y\mid \mathbf{x}_i)$ 为未知真实均值。矩阵形式为 $\mathbf{Y} = \mathbf{J}\boldsymbol{\phi} + \boldsymbol{\varepsilon}$，$\mathbf{J} = \operatorname{diag}(\mathbf{1}_{R_1}, \dots, \mathbf{1}_{R_n})$。

### 2. 零假设的线性约束表示与两个残差平方和

记已知常数向量 $\mathbf{f}_0 = \big(f(\mathbf{x}_1), f(\mathbf{x}_2), \dots, f(\mathbf{x}_n)\big)'$。则零假设在试验点上化为简单的线性（点）约束：

$$
H_0: \boldsymbol{\phi} = \mathbf{f}_0 \quad (\text{即 } \mathbf{I}_n\boldsymbol{\phi} = \mathbf{f}_0,\ \text{约束个数 } q = n).
$$

1. **全模型（无约束）残差平方和（纯误差平方和）**：
   $\hat{\phi}_i = \bar{Y}_{i\cdot} = \dfrac{1}{R_i}\sum_{j=1}^{R_i} Y_{ij}$，自由度为 $N - n$：
   $$
   \text{RSS}_{\text{I}} = \sum_{i=1}^n \sum_{j=1}^{R_i} (Y_{ij} - \bar{Y}_{i\cdot})^2.
   $$

2. **零假设下的残差平方和**：
   由于 $f(\cdot)$ 完全已知、没有任何待估参数（自由参数个数 $0$），故约束残差平方和为：
   $$
   \text{RSS}_{\text{II}} = \sum_{i=1}^n \sum_{j=1}^{R_i} \big(Y_{ij} - f(\mathbf{x}_i)\big)^2 = \sum_{i=1}^n \sum_{j=1}^{R_i} (Y_{ij} - \bar{Y}_{i\cdot})^2 + \sum_{i=1}^n R_i\big(\bar{Y}_{i\cdot} - f(\mathbf{x}_i)\big)^2.
   $$
   由此得失拟平方和：
   $$
   \text{RSS}_{\text{II}} - \text{RSS}_{\text{I}} = \sum_{i=1}^n R_i\big(\bar{Y}_{i\cdot} - f(\mathbf{x}_i)\big)^2.
   $$

### 3. 检验统计量、分布与拒绝域

由 Theorem 5.1，构造 $F$ 检验统计量：

$$
F = \frac{(\text{RSS}_{\text{II}} - \text{RSS}_{\text{I}})/n}{\text{RSS}_{\text{I}}/(N - n)} = \frac{\displaystyle\frac{1}{n}\sum_{i=1}^n R_i\big(\bar{Y}_{i\cdot} - f(\mathbf{x}_i)\big)^2}{\displaystyle\frac{1}{N - n}\sum_{i=1}^n\sum_{j=1}^{R_i} (Y_{ij} - \bar{Y}_{i\cdot})^2}.
$$

- **零分布**：当 $H_0$ 成立时，$F \sim F(n, N - n)$；
- **备择分布**：一般地，$F \sim F(n, N - n; \delta^2)$，非中心参数为 $\delta^2 = \dfrac{1}{\sigma^2}\sum_{i=1}^n R_i\big(\phi_i - f(\mathbf{x}_i)\big)^2$；
- **拒绝域**：在显著性水平 $\alpha$ 下，当 $F \ge F_{1-\alpha}(n, N - n)$ 时拒绝 $H_0$。

（**注**：与 5.4 节 Remark 5.4 类似，该检验实际上检验的是 $\mathbb{E}(Y\mid \mathbf{x}) = f(\mathbf{x})$ 在这 $n$ 个试验点上是否成立；若 $\sigma^2$ 已知，则分子直接除以 $\sigma^2$ 构成 $\chi^2_n$ 检验。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 14 题（教材第 219 页）
