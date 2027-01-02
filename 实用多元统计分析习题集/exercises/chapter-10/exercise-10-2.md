---
title: 习题 10.2　二维双组正态向量的典型相关系数与典型变量
short_title: 10.2 二维双组正态向量的典型相关系数与典型变量
---

[第 10 章题目目录](../chapter-10.md)

## 题目

(2×1)随机向量 $X^{(1)}$ 和 $X^{(2)}$ 的联合均值向量和联合协方差矩阵为

$$
\boldsymbol{\mu} = \begin{bmatrix} \boldsymbol{\mu}^{(1)} \\ \hdashline \boldsymbol{\mu}^{(2)} \end{bmatrix} = \begin{bmatrix} -3 \\ 2 \\ \hdashline 0 \\ 1 \end{bmatrix}
$$

$$
\boldsymbol{\Sigma} = \begin{bmatrix} \boldsymbol{\Sigma}_{11} & \boldsymbol{\Sigma}_{12} \\ \boldsymbol{\Sigma}_{21} & \boldsymbol{\Sigma}_{22} \end{bmatrix} = \begin{bmatrix} 8 & 2 & 3 & 1 \\ 2 & 5 & -1 & 3 \\ 3 & -1 & 6 & -2 \\ 1 & 3 & -2 & 7 \end{bmatrix}
$$

(a) 计算典型相关系数 $\rho_{1}^{*}, \rho_{2}^{*}$ .

(b) 确定典型变量配对 $(U_{1}, V_{1})$ 和 $(U_{2}, V_{2})$ .

(c) 令 $U = [U_1, U_2]'$ 及 $V = [V_1, V_2]'$ . 由第一准则，求

$$
E\left(\begin{bmatrix} \mathbf{U} \\ \mathbf{V} \end{bmatrix}\right) \quad \text{和} \quad \operatorname{Cov}\left(\begin{bmatrix} \mathbf{U} \\ \mathbf{V} \end{bmatrix}\right) = \begin{bmatrix} \boldsymbol{\Sigma}_{UU} & \boldsymbol{\Sigma}_{UV} \\ \boldsymbol{\Sigma}_{VU} & \boldsymbol{\Sigma}_{VV} \end{bmatrix}
$$

将你得到的结果和结论 10.1 的性质作比较.

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 典型相关系数为

$$
\rho_1^* = 0.5519 \approx 0.55, \quad \rho_2^* = 0.4899 \approx 0.49
$$

**（b）** 典型变量配对（保留四位小数，括号内为两位近似）为

$$
\begin{aligned}
U_1 &= 0.3168 X_1^{(1)} - 0.3622 X_2^{(1)} \approx 0.32 X_1^{(1)} - 0.36 X_2^{(1)} \\
V_1 &= 0.3647 X_1^{(2)} - 0.0951 X_2^{(2)} \approx 0.36 X_1^{(2)} - 0.10 X_2^{(2)} \\
U_2 &= 0.1962 X_1^{(1)} + 0.3017 X_2^{(1)} \approx 0.20 X_1^{(1)} + 0.30 X_2^{(1)} \\
V_2 &= 0.2263 X_1^{(2)} + 0.3858 X_2^{(2)} \approx 0.23 X_1^{(2)} + 0.39 X_2^{(2)}
\end{aligned}
$$

**（c）** 由 $E(\mathbf{A}'\mathbf{X}^{(1)}) = \mathbf{A}'\boldsymbol{\mu}^{(1)}$ 及 $E(\mathbf{B}'\mathbf{X}^{(2)}) = \mathbf{B}'\boldsymbol{\mu}^{(2)}$，得

$$
E\begin{bmatrix} U_1 \\ U_2 \\ V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} -1.675 \\ 0.015 \\ -0.095 \\ 0.386 \end{bmatrix}
$$

由协方差性质直接计算得

$$
\operatorname{Cov}\begin{bmatrix} \mathbf{U} \\ \mathbf{V} \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0.55 & 0 \\ 0 & 1 & 0 & 0.49 \\ 0.55 & 0 & 1 & 0 \\ 0 & 0.49 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & \rho_1^* & 0 \\ 0 & 1 & 0 & \rho_2^* \\ \rho_1^* & 0 & 1 & 0 \\ 0 & \rho_2^* & 0 & 1 \end{bmatrix}
$$

可见 $\boldsymbol{\Sigma}_{UU} = \mathbf{I}_2$、$\boldsymbol{\Sigma}_{VV} = \mathbf{I}_2$，且 $\boldsymbol{\Sigma}_{UV} = \operatorname{diag}(\rho_1^*, \rho_2^*)$，与结论 10.1 的性质完全一致。

::::

**来源**　中文教材 PDF 第 452 页 · 英文教材 PDF 第 572 页 · 英文解答 PDF 第 269 页
