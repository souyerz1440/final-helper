---
title: 习题 10.1　由白化交叉协方差块求解总体典型变量
short_title: 10.1 由白化交叉协方差块求解总体典型变量
---

[第 10 章题目目录](../chapter-10.md)

## 题目

考虑例 10.3 给出的协方差矩阵

$$
\operatorname{Cov}\left(\begin{bmatrix} X_1^{(1)} \\ X_2^{(1)} \\ X_1^{(2)} \\ X_2^{(2)} \end{bmatrix}\right) = \begin{bmatrix} \boldsymbol{\Sigma}_{11} & \boldsymbol{\Sigma}_{12} \\ \boldsymbol{\Sigma}_{21} & \boldsymbol{\Sigma}_{22} \end{bmatrix} = \begin{bmatrix} 100 & 0 & 0 & 0 \\ 0 & 1 & 0.95 & 0 \\ 0 & 0.95 & 1 & 0 \\ 0 & 0 & 0 & 100 \end{bmatrix}
$$

验证第一对典型变量为 $U_{1}=X_{2}^{(1)}$ , $V_{1}=X_{1}^{(2)}$ ，且它们的典型相关系数 $\rho_{1}^{*}=0.95$ .

### 题面引用的数据

**例 10.3 · 按两组各两个变量排列的协方差矩阵**

$$
\Sigma=\begin{bmatrix}100&0&0&0\\0&1&0.95&0\\0&0.95&1&0\\0&0&0&100\end{bmatrix}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

两组的组内协方差块分别为 diag(100,1) 与 diag(1,100)。以其逆平方根白化后，两组间的交叉块仅在第 2 行、第 1 列非零，数值为 0.95。

该秩一矩阵的唯一正奇异值是 0.95，对应左向量 $(0,1)^{\mathsf T}$ 与右向量 $(1,0)^{\mathsf T}$。换回原尺度，得到 $U_{1}=X_{2}^{(1)}$、$V_{1}=X_{1}^{(2)}$。两者方差均为 1，相关系数为 0.95。

由题设，$\boldsymbol{\Sigma}_{11} = \operatorname{diag}(100, 1)$，$\boldsymbol{\Sigma}_{22} = \operatorname{diag}(1, 100)$，$\boldsymbol{\Sigma}_{12} = \begin{bmatrix} 0 & 0 \\ 0.95 & 0 \end{bmatrix}$。计算得

$$
\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2} = \begin{bmatrix} 0 & 0 \\ 0 & (0.95)^2 \end{bmatrix}
$$

该矩阵的特征值为 $\rho_1^{*2} = (0.95)^2$、$\rho_2^{*2} = 0$，故 $\rho_1^* = 0.95$。

对应的单位特征向量为 $\mathbf{e}_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$、$\mathbf{e}_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$。

因此

$$
U_1 = \mathbf{e}_1'\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{X}^{(1)} = \begin{bmatrix} 0 & 1 \end{bmatrix} \begin{bmatrix} 0.1 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} X_1^{(1)} \\ X_2^{(1)} \end{bmatrix} = X_2^{(1)}
$$

类似地，$\boldsymbol{\Sigma}_{22}^{-1/2}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1/2} = \begin{bmatrix} (0.95)^2 & 0 \\ 0 & 0 \end{bmatrix}$，对应于 $\rho_1^{*2} = (0.95)^2$ 的单位特征向量为 $\mathbf{f}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$。由 $\mathbf{f}_1'\boldsymbol{\Sigma}_{22}^{-1/2} = \begin{bmatrix} 1 & 0 \end{bmatrix}$，得

$$
V_1 = \mathbf{f}_1'\boldsymbol{\Sigma}_{22}^{-1/2}\mathbf{X}^{(2)} = X_1^{(2)}
$$

由此验证得第一对典型变量为 $U_1 = X_2^{(1)}$、$V_1 = X_1^{(2)}$，典型相关系数为 $\rho_1^* = 0.95$。

::::

**来源**　中文教材 PDF 第 452 页 · 英文教材 PDF 第 572 页 · 英文解答 PDF 第 269 页
