---
title: 习题 10.6　典型相关对组内可逆线性变换的不变性
short_title: 10.6 典型相关对组内可逆线性变换的不变性
---

[第 10 章题目目录](../chapter-10.md)

## 题目

证明将 $X^{(1)}, X^{(2)}$ 的变量以形式 $\underset{(p \times p)(p \times 1)}{C} X^{(1)}$ 及 $\underset{(q \times q)(q \times 1)}{D} X^{(2)}$ 做非奇异线性变换后，典型相关系数是不变的.

提示：考虑 $\operatorname{Cov}\left[\begin{array}{c} \boldsymbol{C}\boldsymbol{X}^{(1)} \\ \cdots \\ \boldsymbol{D}\boldsymbol{X}^{(2)} \end{array}\right] = \begin{bmatrix} \boldsymbol{C}\boldsymbol{\Sigma}_{11}\boldsymbol{C}' & \boldsymbol{C}\boldsymbol{\Sigma}_{12}\boldsymbol{D}' \\ \cdots & \cdots \\ \boldsymbol{D}\boldsymbol{\Sigma}_{21}\boldsymbol{C}' & \boldsymbol{D}\boldsymbol{\Sigma}_{22}\boldsymbol{D}' \end{bmatrix}$ 及任意线性组合 $a_1'(\boldsymbol{C}\boldsymbol{X}^{(1)}) = a' \boldsymbol{X}^{(1)}$ ，且 $a' = a_1' \boldsymbol{C}$ . 类似考虑， $b_1'(\boldsymbol{D}\boldsymbol{X}^{(2)}) = b' \boldsymbol{X}^{(2)}$ ，且 $b' = b_1' \boldsymbol{D}$ . 选取 $a_1' = e' \boldsymbol{\Sigma}_{11}^{-1/2} \boldsymbol{C}^{-1}$ 和 $b_1' = f' \boldsymbol{\Sigma}_{22}^{-1/2} \boldsymbol{D}^{-1}$ ，使相关系数最大.

## 答案与解析

::::{dropdown} 查看参考答案与解析

变换后第一组任一线性组合 $\tilde{\mathbf{a}}^{\mathsf T}\mathbf{C}\mathbf{X}^{(1)}$ 等于原变量线性组合 $\mathbf{a}^{\mathsf T}\mathbf{X}^{(1)}$，其中 $\mathbf{a} = \mathbf{C}^{\mathsf T}\tilde{\mathbf{a}}$。第二组同理，$\mathbf{b} = \mathbf{D}^{\mathsf T}\tilde{\mathbf{b}}$。由于 $\mathbf{C}$、$\mathbf{D}$ 可逆，这两组系数对应均为双射。

每对组合实际是同一对随机变量，故最大化目标和单位方差、与先前典型变量不相关等约束都保持。第一根和逐步求得的后续各根均不改变。

令变换后的随机向量为 $\tilde{\mathbf{X}}^{(1)} = \mathbf{C}\mathbf{X}^{(1)}$ 与 $\tilde{\mathbf{X}}^{(2)} = \mathbf{D}\mathbf{X}^{(2)}$，其中 $\mathbf{C}$ 为 $p \times p$ 非奇异矩阵，$\mathbf{D}$ 为 $q \times q$ 非奇异矩阵。其联合协方差矩阵为

$$
\operatorname{Cov}\begin{bmatrix} \tilde{\mathbf{X}}^{(1)} \\ \tilde{\mathbf{X}}^{(2)} \end{bmatrix} = \begin{bmatrix} \mathbf{C}\boldsymbol{\Sigma}_{11}\mathbf{C}' & \mathbf{C}\boldsymbol{\Sigma}_{12}\mathbf{D}' \\ \mathbf{D}\boldsymbol{\Sigma}_{21}\mathbf{C}' & \mathbf{D}\boldsymbol{\Sigma}_{22}\mathbf{D}' \end{bmatrix}
$$

对任意线性组合 $\mathbf{a}_1'\tilde{\mathbf{X}}^{(1)}$ 和 $\mathbf{b}_1'\tilde{\mathbf{X}}^{(2)}$，令 $\mathbf{a}' = \mathbf{a}_1'\mathbf{C}$、$\mathbf{b}' = \mathbf{b}_1'\mathbf{D}$，则

$$
\mathbf{a}_1'(\mathbf{C}\mathbf{X}^{(1)}) = \mathbf{a}'\mathbf{X}^{(1)}, \quad \mathbf{b}_1'(\mathbf{D}\mathbf{X}^{(2)}) = \mathbf{b}'\mathbf{X}^{(2)}
$$

由于 $\mathbf{C}$ 与 $\mathbf{D}$ 可逆，系数映射 $\mathbf{a}_1' \mapsto \mathbf{a}' = \mathbf{a}_1'\mathbf{C}$ 与 $\mathbf{b}_1' \mapsto \mathbf{b}' = \mathbf{b}_1'\mathbf{D}$ 是一一对应的。

具体地，若 $(\rho_i^{*2}, \mathbf{e}_i)$ 为 $\boldsymbol{\Sigma}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1/2}$ 的特征对，而 $\mathbf{f}_i$ 为 $\boldsymbol{\Sigma}_{22}^{-1/2}\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1/2}$ 对应的单位特征向量，则取

$$
\mathbf{a}_{1,i}' = \mathbf{e}_i'\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{C}^{-1}, \quad \mathbf{b}_{1,i}' = \mathbf{f}_i'\boldsymbol{\Sigma}_{22}^{-1/2}\mathbf{D}^{-1}
$$

可得

$$
\tilde{U}_i = \mathbf{a}_{1,i}'(\mathbf{C}\mathbf{X}^{(1)}) = \mathbf{e}_i'\boldsymbol{\Sigma}_{11}^{-1/2}\mathbf{X}^{(1)} = U_i, \quad \tilde{V}_i = \mathbf{b}_{1,i}'(\mathbf{D}\mathbf{X}^{(2)}) = \mathbf{f}_i'\boldsymbol{\Sigma}_{22}^{-1/2}\mathbf{X}^{(2)} = V_i
$$

它们满足单位方差、组内与跨组非配对不相关，并达到与原变量相同的逐阶最大相关系数 $\rho_1^*, \rho_2^*, \dots, \rho_p^*$。因此，典型相关系数在组内非奇异线性变换下保持不变。证毕。

::::

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 573 页
