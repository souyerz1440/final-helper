---
title: 习题 4.11(12)　由约束最小二乘定理 4.10 推导分块回归定理 4.14
short_title: 4.11(12) 由定理 4.10 推导分块回归定理 4.14
---

[4.4 分块回归与变量增删题目目录](../section-4-4.md)

## 题目

考虑全模型 $F:\ \mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \mathbf{Z}\boldsymbol{\gamma} + \boldsymbol{\varepsilon}$ 与约化模型 $R:\ \mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，其中 $(\mathbf{X}, \mathbf{Z})$ 列满秩。记全模型下的最小二乘估计为 $(\hat{\boldsymbol{\beta}}_F', \hat{\boldsymbol{\gamma}}_{\text{LS}}')'$、残差平方和为 $\text{RSS}_F$，约化模型下的最小二乘估计为 $\hat{\boldsymbol{\beta}}_R = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$、残差平方和为 $\text{RSS}_{\mathbf{X}}$。

已知约束最小二乘 **Theorem 4.10**：在约束 $\mathbf{A}\boldsymbol{\theta} = \mathbf{c}$ 下，

$$
\hat{\boldsymbol{\theta}}_R = \hat{\boldsymbol{\theta}}_{\text{LS}} - (\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\theta}}_{\text{LS}} - \mathbf{c}),
$$

$$
\text{RSS}_R = \text{RSS}_F + (\mathbf{A}\hat{\boldsymbol{\theta}}_{\text{LS}} - \mathbf{c})'\big[\mathbf{A}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\theta}}_{\text{LS}} - \mathbf{c}).
$$

请直接利用 Theorem 4.10 证明正文 **Theorem 4.14** 的如下结论：

1. $\hat{\boldsymbol{\beta}}_F = \hat{\boldsymbol{\beta}}_R - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}}$；
2. $\text{RSS}_F = \text{RSS}_{\mathbf{X}} - \hat{\boldsymbol{\gamma}}_{\text{LS}}'\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}} = \text{RSS}_{\mathbf{X}} - \mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $\mathbf{W} = (\mathbf{X}, \mathbf{Z})$，$\boldsymbol{\theta} = \begin{pmatrix} \boldsymbol{\beta} \\ \boldsymbol{\gamma} \end{pmatrix}$。约化模型 $R$ 等价于在全模型 $F$ 上施加线性约束

$$
\mathbf{A}\boldsymbol{\theta} = (\mathbf{0}, \mathbf{I}_q)\begin{pmatrix} \boldsymbol{\beta} \\ \boldsymbol{\gamma} \end{pmatrix} = \boldsymbol{\gamma} = \mathbf{0} \quad (\text{即 } \mathbf{A} = (\mathbf{0}, \mathbf{I}_q),\ \mathbf{c} = \mathbf{0}).
$$

在此设定下，全模型的无约束估计为 $\hat{\boldsymbol{\theta}}_{\text{LS}} = \begin{pmatrix} \hat{\boldsymbol{\beta}}_F \\ \hat{\boldsymbol{\gamma}}_{\text{LS}} \end{pmatrix}$，而约束估计为 $\hat{\boldsymbol{\theta}}_R = \begin{pmatrix} \hat{\boldsymbol{\beta}}_R \\ \mathbf{0} \end{pmatrix}$，对应的约束残差平方和为 $\text{RSS}_R = \text{RSS}_{\mathbf{X}}$。

由分块矩阵求逆公式（参见正文 (4.4.3)），有：

$$
(\mathbf{W}'\mathbf{W})^{-1} = \begin{pmatrix} \mathbf{X}'\mathbf{X} & \mathbf{X}'\mathbf{Z} \\ \mathbf{Z}'\mathbf{X} & \mathbf{Z}'\mathbf{Z} \end{pmatrix}^{-1} = \begin{pmatrix} (\mathbf{X}'\mathbf{N}_{\mathbf{Z}}\mathbf{X})^{-1} & -(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \\ -(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1} & (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \end{pmatrix}.
$$

据此直接计算 Theorem 4.10 所需的两个矩阵块：

- $(\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}' = (\mathbf{W}'\mathbf{W})^{-1}\begin{pmatrix} \mathbf{0} \\ \mathbf{I}_q \end{pmatrix} = \begin{pmatrix} -(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \\ (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \end{pmatrix}$；
- $\mathbf{A}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}' = (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}$，从而 $\big[\mathbf{A}(\mathbf{W}'\mathbf{W})^{-1}\mathbf{A}'\big]^{-1} = \mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}$；
- $\mathbf{A}\hat{\boldsymbol{\theta}}_{\text{LS}} - \mathbf{c} = \hat{\boldsymbol{\gamma}}_{\text{LS}}$。

### (1) 证明 $\hat{\boldsymbol{\beta}}_F = \hat{\boldsymbol{\beta}}_R - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}}$

将上述分块结果代入 Theorem 4.10 的估计量公式：

$$
\begin{pmatrix} \hat{\boldsymbol{\beta}}_R \\ \mathbf{0} \end{pmatrix} = \begin{pmatrix} \hat{\boldsymbol{\beta}}_F \\ \hat{\boldsymbol{\gamma}}_{\text{LS}} \end{pmatrix} - \begin{pmatrix} -(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \\ (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1} \end{pmatrix} (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}) \hat{\boldsymbol{\gamma}}_{\text{LS}} = \begin{pmatrix} \hat{\boldsymbol{\beta}}_F + (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}} \\ \mathbf{0} \end{pmatrix}.
$$

比较第一分块即得：

$$
\hat{\boldsymbol{\beta}}_R = \hat{\boldsymbol{\beta}}_F + (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}} \implies \hat{\boldsymbol{\beta}}_F = \hat{\boldsymbol{\beta}}_R - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Z}\hat{\boldsymbol{\gamma}}_{\text{LS}}.
$$

### (2) 证明 $\text{RSS}_F$ 与 $\text{RSS}_{\mathbf{X}}$ 的关系

将上述分块结果代入 Theorem 4.10 的残差平方和公式：

$$
\text{RSS}_{\mathbf{X}} = \text{RSS}_F + \hat{\boldsymbol{\gamma}}_{\text{LS}}' (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}) \hat{\boldsymbol{\gamma}}_{\text{LS}}.
$$

移项得第一等式：

$$
\text{RSS}_F = \text{RSS}_{\mathbf{X}} - \hat{\boldsymbol{\gamma}}_{\text{LS}}' \mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z} \hat{\boldsymbol{\gamma}}_{\text{LS}}.
$$

再由分块矩阵求逆的第二行直接写出 $\hat{\boldsymbol{\gamma}}_{\text{LS}}$：

$$
\begin{aligned}
\hat{\boldsymbol{\gamma}}_{\text{LS}} &= -(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y} + (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Y} \\
&= (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'(\mathbf{I}_n - \mathbf{P}_{\mathbf{X}})\mathbf{Y} = (\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}.
\end{aligned}
$$

代入上式即得第二等式：

$$
\text{RSS}_F = \text{RSS}_{\mathbf{X}} - \mathbf{Y}'\mathbf{N}_{\mathbf{X}}\mathbf{Z}(\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{N}_{\mathbf{X}}\mathbf{Y}.
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.11 节第 12 题（教材第 156 页，已补全正文 Theorem 4.10 与 Theorem 4.14）
