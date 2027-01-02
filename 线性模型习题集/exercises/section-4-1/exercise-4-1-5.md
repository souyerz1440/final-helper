---
title: 习题 4.1.3(5)　中心化一元回归中 β̂ 与 (γ̂₀, β̂₁)' 的等价性
short_title: 4.1.3(5) 中心化一元回归的估计等价性
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在正文 Example 4.5（一元线性回归）中，考虑模型

$$
\mathbf{Y} = \mathbf{1}_n\beta_0 + \mathbf{x}\beta_1 + \boldsymbol{\varepsilon},
$$

其中 $\mathbf{x} = (x_1, \dots, x_n)'$。将模型改写为正交化（中心化）形式：

$$
\mathbf{Y} = \mathbf{1}_n\beta_0 + \mathbf{P}_{\mathbf{1}_n}\mathbf{x}\beta_1 + \mathbf{N}_{\mathbf{1}_n}\mathbf{x}\beta_1 + \boldsymbol{\varepsilon} = \mathbf{1}_n\gamma_0 + (\mathbf{N}_{\mathbf{1}_n}\mathbf{x})\beta_1 + \boldsymbol{\varepsilon},
$$

其中 $\gamma_0 = \beta_0 + \bar{x}\beta_1$，从而直接求得 $(\gamma_0, \beta_1)'$ 的最小二乘估计为

$$
\hat{\gamma}_0 = \bar{Y}, \qquad \hat{\beta}_1 = (\mathbf{x}'\mathbf{N}_{\mathbf{1}_n}\mathbf{x})^{-1}\mathbf{x}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} = \frac{S_{xy}}{S_{xx}}.
$$

试证明：原参数 $\boldsymbol{\beta} = (\beta_0, \beta_1)'$ 的最小二乘估计 $\hat{\boldsymbol{\beta}}$ 可以由 $(\hat{\gamma}_0, \hat{\beta}_1)'$ 通过逆变换 $\hat{\beta}_0 = \hat{\gamma}_0 - \bar{x}\hat{\beta}_1$ 直接导出。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记原模型的设计矩阵为 $\mathbf{X} = (\mathbf{1}_n, \mathbf{x})$，中心化模型的设计矩阵为 $\mathbf{Z} = (\mathbf{1}_n, \mathbf{N}_{\mathbf{1}_n}\mathbf{x}) = (\mathbf{1}_n, \mathbf{x} - \bar{x}\mathbf{1}_n)$。

注意到两个设计矩阵之间存在可逆线性变换：

$$
\mathbf{X} = \mathbf{Z}\mathbf{T}, \qquad \text{其中 } \mathbf{T} = \begin{pmatrix} 1 & \bar{x} \\ 0 & 1 \end{pmatrix}.
$$

验证：$\mathbf{Z}\mathbf{T} = (\mathbf{1}_n,\ \mathbf{x} - \bar{x}\mathbf{1}_n)\begin{pmatrix} 1 & \bar{x} \\ 0 & 1 \end{pmatrix} = (\mathbf{1}_n,\ \bar{x}\mathbf{1}_n + \mathbf{x} - \bar{x}\mathbf{1}_n) = (\mathbf{1}_n, \mathbf{x}) = \mathbf{X}$。且 $\det(\mathbf{T}) = 1 \neq 0$，故 $\mathbf{T}$ 非奇异，其逆矩阵为

$$
\mathbf{T}^{-1} = \begin{pmatrix} 1 & -\bar{x} \\ 0 & 1 \end{pmatrix}.
$$

定义新参数向量 $\boldsymbol{\gamma} = \begin{pmatrix} \gamma_0 \\ \beta_1 \end{pmatrix} = \mathbf{T}\boldsymbol{\beta} = \begin{pmatrix} \beta_0 + \bar{x}\beta_1 \\ \beta_1 \end{pmatrix}$，则对任意 $\boldsymbol{\beta} \in \mathbb{R}^2$ 均有恒等式

$$
\mathbf{X}\boldsymbol{\beta} = \mathbf{Z}\mathbf{T}\boldsymbol{\beta} = \mathbf{Z}\boldsymbol{\gamma}.
$$

由于映射 $\boldsymbol{\beta} \mapsto \boldsymbol{\gamma} = \mathbf{T}\boldsymbol{\beta}$ 是 $\mathbb{R}^2 \to \mathbb{R}^2$ 的一一对应（双射），最小二乘目标函数满足

$$
\min_{\boldsymbol{\beta} \in \mathbb{R}^2} \|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2 = \min_{\boldsymbol{\gamma} \in \mathbb{R}^2} \|\mathbf{Y} - \mathbf{Z}\boldsymbol{\gamma}\|^2.
$$

设 $\hat{\boldsymbol{\gamma}}$ 是右端问题的唯一极小值点，则 $\hat{\boldsymbol{\beta}} = \mathbf{T}^{-1}\hat{\boldsymbol{\gamma}}$ 必为左端问题的唯一极小值点（也可直接验证正规方程：$\mathbf{X}'\mathbf{X}\hat{\boldsymbol{\beta}} = \mathbf{T}'\mathbf{Z}'\mathbf{Z}\mathbf{T}(\mathbf{T}^{-1}\hat{\boldsymbol{\gamma}}) = \mathbf{T}'\mathbf{Z}'\mathbf{Z}\hat{\boldsymbol{\gamma}} = \mathbf{T}'\mathbf{Z}'\mathbf{Y} = \mathbf{X}'\mathbf{Y}$）。

将 $\mathbf{T}^{-1}$ 代入即得：

$$
\begin{pmatrix} \hat{\beta}_0 \\ \hat{\beta}_1 \end{pmatrix} = \begin{pmatrix} 1 & -\bar{x} \\ 0 & 1 \end{pmatrix} \begin{pmatrix} \hat{\gamma}_0 \\ \hat{\beta}_1 \end{pmatrix} = \begin{pmatrix} \hat{\gamma}_0 - \bar{x}\hat{\beta}_1 \\ \hat{\beta}_1 \end{pmatrix} = \begin{pmatrix} \bar{Y} - \bar{x}\hat{\beta}_1 \\ \hat{\beta}_1 \end{pmatrix}.
$$

**推广**：一般地，对任意可逆参数线性变换 $\boldsymbol{\gamma} = \mathbf{T}\boldsymbol{\beta}$，最小二乘估计具有**线性变换等变性**，即 $\hat{\boldsymbol{\gamma}}_{\text{LS}} = \mathbf{T}\hat{\boldsymbol{\beta}}_{\text{LS}}$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 5 题（教材第 80 页，已补全正文 Example 4.5）
