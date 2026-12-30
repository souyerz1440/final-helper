---
title: 习题 10.5　典型相关系数、载荷与显著性
short_title: 10.5 典型相关系数、载荷与显著性
---

[第 10 章题目目录](../chapter-10.md)

## 题目

利用例 10.1 所提供的信息

(a) 求 $\Sigma_{11}^{-1}\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}$ 的特征值并证明这些特征值同 $\Sigma_{11}^{-1/2}\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\Sigma_{11}^{-1/2}$ 的特征值一样.

(b) 求第二对典型变量 $(U_{2}, V_{2})$ ，并由第一准则证明它们的相关系数就是第二典型相关系数 $\rho_{2}^{*} = 0.03$ .

### 题面引用的数据

**例 10.1 · 按两组各两个变量排列的相关矩阵**

$$
R=\begin{bmatrix}1&.4&.5&.6\\.4&1&.3&.4\\.5&.3&1&.2\\.6&.4&.2&1\end{bmatrix}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 对例 10.1 的相关矩阵 $\boldsymbol{\Sigma} = \mathbf{R}$，计算得

$$
\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21} = \mathbf{R}_{11}^{-1}\mathbf{R}_{12}\mathbf{R}_{22}^{-1}\mathbf{R}_{21} = \begin{bmatrix} 0.45188 & 0.28919 \\ 0.14633 & 0.09474 \end{bmatrix}
$$

其特征方程为

$$
\begin{vmatrix} 0.45188 - \lambda & 0.28919 \\ 0.14633 & 0.09474 - \lambda \end{vmatrix} = \lambda^2 - 0.54663\lambda + 0.00050 = (\lambda - 0.5457)(\lambda - 0.0009) = 0
$$

解得特征值为 $\lambda_1 = 0.5457$、$\lambda_2 = 0.0009$（对应典型相关系数 $\rho_1^* = \sqrt{0.5457} \approx 0.74$、$\rho_2^* = \sqrt{0.0009} \approx 0.03$）。

该特征方程与 $\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2}$（见例 10.1）的特征方程相同（由习题 10.4 的相似变换亦可直接证明），因此两矩阵的特征值完全相同。

**（b）** 对应于 $\lambda_2 = 0.0009$ 的第二对典型变量为

$$
\begin{aligned}
U_2 &= -0.677 Z_1^{(1)} + 1.055 Z_2^{(1)} \\
V_2 &= -0.863 Z_1^{(2)} + 0.706 Z_2^{(2)}
\end{aligned}
$$

由定义（第一准则）直接验证方差与相关系数：

$$
\begin{aligned}
\operatorname{Var}(U_2) &= (-0.677)^2 + (1.055)^2 + 2(-0.677)(1.055)(0.4) = 1.000 \\
\operatorname{Var}(V_2) &= (-0.863)^2 + (0.706)^2 + 2(-0.863)(0.706)(0.2) = 1.000 \\
\operatorname{Corr}(U_2, V_2) &= (-0.677)(-0.863)(0.5) + (1.055)(-0.863)(0.3) \\
&\quad + (-0.677)(0.706)(0.6) + (1.055)(0.706)(0.4) = 0.030 = \rho_2^*
\end{aligned}
$$

::::

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 573 页 · 英文解答 PDF 第 270 页
