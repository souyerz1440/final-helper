---
title: 习题 4.2.4(7)　回归系数解释与辛普森悖论的经验版本
short_title: 4.2.4(7) 辛普森悖论的经验版本
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

在正文 Section 3.2.2（随机协变量下的辛普森悖论）中，考虑二元线性回归模型

$$
Y = \beta_0 + x_1\beta_1 + x_2\beta_2 + \varepsilon,
$$

其中 $(x_1, x_2, \varepsilon)'$ 联合正态分布，均值为 $(\mu_1, \mu_2, 0)'$，协方差矩阵为 $\begin{pmatrix} \sigma_{11} & \sigma_{12} & 0 \\ \sigma_{21} & \sigma_{22} & 0 \\ 0 & 0 & \sigma^2 \end{pmatrix}$。若仅将 $Y$ 对 $x_1$ 回归，得到边际线性回归模型 $Y = \tilde{\beta}_{10} + x_1\tilde{\beta}_1 + \tilde{\varepsilon}_1$，其中总体斜率满足

$$
\tilde{\beta}_1 = \beta_1 + \frac{\sigma_{21}}{\sigma_{11}}\beta_2.
$$

现在基于样本 $(x_{i1}, x_{i2}, Y_i),\ i=1,\dots,n$，记二元回归中 $\beta_1$ 的最小二乘估计为 $\hat{\beta}_1$，一元回归（仅含 $x_1$）中 $\tilde{\beta}_1$ 的最小二乘估计为 $\hat{\tilde{\beta}}_1$。试讨论 $\hat{\beta}_1$ 与 $\hat{\tilde{\beta}}_1$ 的取值关系与统计解释，从而给出**辛普森悖论的经验（样本）版本**。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 1. 样本估计量 $\hat{\beta}_1$ 与 $\hat{\tilde{\beta}}_1$ 的精确代数关系

记中心化向量 $\tilde{\mathbf{x}}_1 = \mathbf{N}_{\mathbf{1}_n}\mathbf{x}_1$，$\tilde{\mathbf{x}}_2 = \mathbf{N}_{\mathbf{1}_n}\mathbf{x}_2$，$\tilde{\mathbf{Y}} = \mathbf{N}_{\mathbf{1}_n}\mathbf{Y}$，以及样本离差积：

$$
S_{11} = \tilde{\mathbf{x}}_1'\tilde{\mathbf{x}}_1, \quad S_{22} = \tilde{\mathbf{x}}_2'\tilde{\mathbf{x}}_2, \quad S_{12} = \tilde{\mathbf{x}}_1'\tilde{\mathbf{x}}_2, \quad S_{1y} = \tilde{\mathbf{x}}_1'\tilde{\mathbf{Y}}, \quad S_{2y} = \tilde{\mathbf{x}}_2'\tilde{\mathbf{Y}}.
$$

1. **仅对 $x_1$ 做一元回归的最小二乘估计**：
   $$
   \hat{\tilde{\beta}}_1 = \frac{S_{1y}}{S_{11}}.
   $$

2. **同时对 $(x_1, x_2)$ 做二元回归的正规方程**（消去截距后）：
   $$
   \begin{cases}
   S_{11}\hat{\beta}_1 + S_{12}\hat{\beta}_2 = S_{1y}, \\
   S_{12}\hat{\beta}_1 + S_{22}\hat{\beta}_2 = S_{2y}.
   \end{cases}
   $$
   将第一式两边同除以 $S_{11}$，立即得到样本层面的精确恒等式：
   $$
   \hat{\tilde{\beta}}_1 = \hat{\beta}_1 + \frac{S_{12}}{S_{11}}\hat{\beta}_2.
   $$

注意，系数 $\dfrac{S_{12}}{S_{11}} \triangleq \hat{\gamma}_{2\mid 1}$ 正是将 $x_2$ 对 $x_1$ 做一元线性回归所得的**样本斜率**！上式正是总体关系 $\tilde{\beta}_1 = \beta_1 + \dfrac{\sigma_{21}}{\sigma_{11}}\beta_2$ 的精确经验（样本）版本，亦即经典的**遗漏变量公式（Omitted Variable Bias Formula）**。

### 2. 辛普森悖论的经验版本与解释

由 $\hat{\tilde{\beta}}_1 = \hat{\beta}_1 + \hat{\gamma}_{2\mid 1}\hat{\beta}_2$ 可见：

- **符号反转（经验辛普森悖论）**：即使在样本中控制 $x_2$ 后 $x_1$ 对 $Y$ 的偏效应 $\hat{\beta}_1 > 0$，只要混淆变量 $x_2$ 与 $x_1$ 的样本回归斜率 $\hat{\gamma}_{2\mid 1}$ 以及 $x_2$ 对 $Y$ 的偏效应 $\hat{\beta}_2$ 乘积为负且绝对值大于 $\hat{\beta}_1$（即 $\hat{\gamma}_{2\mid 1}\hat{\beta}_2 < -\hat{\beta}_1$），就会出现边际回归斜率 $\hat{\tilde{\beta}}_1 < 0$，与 $\hat{\beta}_1$ **符号完全相反**！
- **虚假零效应或虚假显著**：完全可能出现 $\hat{\beta}_1 \neq 0$ 但 $\hat{\tilde{\beta}}_1 \approx 0$（两项抵消），或者 $\hat{\beta}_1 \approx 0$ 但 $\hat{\tilde{\beta}}_1 \neq 0$（完全由 $x_2$ 的混淆效应驱动）。
- **两者相等的充要条件**：$\hat{\tilde{\beta}}_1 = \hat{\beta}_1 \iff S_{12} = 0$（$x_1$ 与 $x_2$ 样本正交）或 $\hat{\beta}_2 = 0$（$x_2$ 在二元模型中样本偏斜率为 $0$）。

**统计含义**：
- $\hat{\beta}_1$ 是**偏回归系数**，度量的是“在样本中**保持 $x_2$ 不变**时，$x_1$ 每增加 $1$ 个单位所对应的 $Y$ 的拟合变化量”；
- $\hat{\tilde{\beta}}_1$ 是**总（边际）回归系数**，度量的是“**不控制 $x_2$** 时，$x_1$ 变化 $1$ 个单位通过直接路径（$\hat{\beta}_1$）和伴随 $x_2$ 变化的间接路径（$\hat{\gamma}_{2\mid 1}\hat{\beta}_2$）对 $Y$ 产生的综合效应”。

因此，回归系数的数值和符号必须结合其所在的完整模型（包含哪些控制变量）来解释，脱离模型谈单个变量系数的正负是没有意义的。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 7 题（教材第 96 页，已补全正文 Section 3.2.2）
