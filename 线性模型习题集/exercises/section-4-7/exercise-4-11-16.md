---
title: 习题 4.11(16)　参数化相关误差三点回归的广义最小二乘估计
short_title: 4.11(16) 相关误差三点回归的 GLS 估计
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

设一元线性回归模型为 $Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i\ (i = 1, 2, 3)$，其中 $\mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0}$，$\operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{V}$，协方差结构矩阵为

$$
\mathbf{V} = \begin{pmatrix} 1 & \rho a & \rho \\ \rho a & a^2 & \rho a \\ \rho & \rho a & 1 \end{pmatrix}, \qquad a > 0,\quad 0 < \rho < 1,
$$

且试验点为 $x_1 = -1,\ x_2 = 0,\ x_3 = 1$。证明 $\beta_0$ 与 $\beta_1$ 的广义最小二乘（GLS）估计为

$$
\begin{pmatrix} \beta_0^* \\ \beta_1^* \end{pmatrix} = \begin{pmatrix} r^{-1}\big\{(a^2 - a\rho)Y_1 + (1 - 2a\rho + \rho)Y_2 + (a^2 - a\rho)Y_3\big\} \\[6pt] -\dfrac{1}{2}Y_1 + \dfrac{1}{2}Y_3 \end{pmatrix},
$$

其中 $r = 1 + \rho + 2a^2 - 4a\rho$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 第一步：利用对称性分解 $\mathbf{V}$ 或直接求 $\mathbf{V}^{-1}$

设计矩阵为 $\mathbf{X} = \begin{pmatrix} 1 & -1 \\ 1 & 0 \\ 1 & 1 \end{pmatrix} = (\mathbf{1}_3, \mathbf{x})$。

注意，我们可以先做对角缩放将 $\mathbf{V}$ 化为等方差相关矩阵！令 $\mathbf{D} = \operatorname{diag}(1, a, 1)$，则

$$
\mathbf{V} = \mathbf{D}\mathbf{R}\mathbf{D}, \qquad \text{其中 } \mathbf{R} = \begin{pmatrix} 1 & \rho & \rho \\ \rho & 1 & \rho \\ \rho & \rho & 1 \end{pmatrix} = (1 - \rho)\mathbf{I}_3 + \rho\mathbf{1}_3\mathbf{1}_3'.
$$

由于 $0 < \rho < 1$ 且 $a \neq 0$，$\mathbf{R}$ 与 $\mathbf{D}$ 均正定可逆。利用 Sherman-Morrison 公式立得 $\mathbf{R}^{-1}$：

$$
\mathbf{R}^{-1} = \frac{1}{1 - \rho}\left(\mathbf{I}_3 - \frac{\rho}{1 + 2\rho}\mathbf{1}_3\mathbf{1}_3'\right) = \frac{1}{(1 - \rho)(1 + 2\rho)}\begin{pmatrix} 1 + \rho & -\rho & -\rho \\ -\rho & 1 + \rho & -\rho \\ -\rho & -\rho & 1 + \rho \end{pmatrix}.
$$

从而

$$
\mathbf{V}^{-1} = \mathbf{D}^{-1}\mathbf{R}^{-1}\mathbf{D}^{-1} = \frac{1}{a^2(1 - \rho)(1 + 2\rho)}\begin{pmatrix} a^2(1 + \rho) & -a\rho & -a^2\rho \\ -a\rho & 1 + \rho & -a\rho \\ -a^2\rho & -a\rho & a^2(1 + \rho) \end{pmatrix}.
$$

### 第二步：计算 $\mathbf{X}'\mathbf{V}^{-1}$ 与 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{X}$

记常数因子 $c = \dfrac{1}{a^2(1 - \rho)(1 + 2\rho)}$，分别计算 $\mathbf{1}_3'\mathbf{V}^{-1}$ 与 $\mathbf{x}'\mathbf{V}^{-1}$：

1. **第一行 $\mathbf{1}_3'\mathbf{V}^{-1}$**：
   - 第 1 列和：$a^2(1 + \rho) - a\rho - a^2\rho = a^2 - a\rho$；
   - 第 2 列和：$-a\rho + (1 + \rho) - a\rho = 1 + \rho - 2a\rho$；
   - 第 3 列和：$-a^2\rho - a\rho + a^2(1 + \rho) = a^2 - a\rho$。

   故
   $$
   \mathbf{1}_3'\mathbf{V}^{-1} = c\,\big(a^2 - a\rho,\ 1 - 2a\rho + \rho,\ a^2 - a\rho\big).
   $$

2. **第二行 $\mathbf{x}'\mathbf{V}^{-1}$**（其中 $\mathbf{x}' = (-1, 0, 1)$）：
   - 第 1 列：$-a^2(1 + \rho) - a^2\rho = -a^2(1 + 2\rho)$；
   - 第 2 列：$a\rho - a\rho = 0$；
   - 第 3 列：$a^2\rho + a^2(1 + \rho) = a^2(1 + 2\rho)$。

   故
   $$
   \mathbf{x}'\mathbf{V}^{-1} = c\,a^2(1 + 2\rho)(-1,\ 0,\ 1) = \frac{1}{1 - \rho}(-1,\ 0,\ 1).
   $$

3. **计算 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{X}$**：
   - $(1,1)$ 元：$\mathbf{1}_3'\mathbf{V}^{-1}\mathbf{1}_3 = c\big[(a^2 - a\rho) + (1 - 2a\rho + \rho) + (a^2 - a\rho)\big] = c\,(1 + \rho + 2a^2 - 4a\rho) = c\,r$；
   - $(1,2)$ 与 $(2,1)$ 元：$\mathbf{1}_3'\mathbf{V}^{-1}\mathbf{x} = c\big[-(a^2 - a\rho) + 0 + (a^2 - a\rho)\big] = 0$；
   - $(2,2)$ 元：$\mathbf{x}'\mathbf{V}^{-1}\mathbf{x} = \dfrac{1}{1 - \rho}[(-1)(-1) + 0 + 1\cdot 1] = \dfrac{2}{1 - \rho}$。

   因此 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{X}$ 是对角矩阵：
   $$
   \mathbf{X}'\mathbf{V}^{-1}\mathbf{X} = \begin{pmatrix} c\,r & 0 \\ 0 & \dfrac{2}{1 - \rho} \end{pmatrix}.
   $$

### 第三步：求解 $\beta_0^*$ 与 $\beta_1^*$

直接求逆并乘以 $\mathbf{X}'\mathbf{V}^{-1}\mathbf{Y}$：

$$
\beta_0^* = \frac{\mathbf{1}_3'\mathbf{V}^{-1}\mathbf{Y}}{c\,r} = r^{-1}\big\{(a^2 - a\rho)Y_1 + (1 - 2a\rho + \rho)Y_2 + (a^2 - a\rho)Y_3\big\},
$$

$$
\beta_1^* = \frac{1 - \rho}{2}\cdot \frac{1}{1 - \rho}(-Y_1 + Y_3) = -\frac{1}{2}Y_1 + \frac{1}{2}Y_3.
$$

证毕。（有趣的是，斜率的 GLS 估计 $\beta_1^* = \frac{1}{2}(Y_3 - Y_1)$ 与 $a, \rho$ 无关，且与 OLS 估计完全一致；但截距的 GLS 估计 $\beta_0^*$ 依赖于 $a$ 与 $\rho$。）

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 16 题（教材第 156 页）
