---
title: 习题 10.3　标准化后典型相关保持不变
short_title: 10.3 标准化后典型相关保持不变
---

[第 10 章题目目录](../chapter-10.md)

## 题目

令 $Z^{(1)} = V_{11}^{-1/2}(X^{(1)} - \mu^{(1)})$ 和 $Z^{(2)} = V_{22}^{-1/2}(X^{(2)} - \mu^{(2)})$ 为两个标准化变量组，如果 $\rho_1^*, \rho_2^*, \dots, \rho_p^*$ 是 $X^{(1)}, X^{(2)}$ 组的典型相关系数并且 $(U_i, V_i) = (a_i' X^{(1)}, b_i' X^{(2)}), i = 1, 2, \dots, p,$ 为相联系的典型变量，确定 $Z^{(1)}, Z^{(2)}$ 组的典型相关系数和典型变量，即用 $X^{(1)}, X^{(2)}$ 组的典型相关系数和典型变量来表达 $Z^{(1)}, Z^{(2)}$ 组相应的量.

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $\mathbf{D}_1 = \mathbf{V}_{11}^{1/2}$、$\mathbf{D}_2 = \mathbf{V}_{22}^{1/2}$。由 $\mathbf{X}^{(j)} = \boldsymbol{\mu}^{(j)} + \mathbf{D}_j \mathbf{Z}^{(j)}$（$j = 1, 2$），以 $\tilde{\mathbf{a}}_i = \mathbf{D}_1 \mathbf{a}_i$ 和 $\tilde{\mathbf{b}}_i = \mathbf{D}_2 \mathbf{b}_i$ 为标准化数据的系数，得到新典型变量 $U_i^* = U_i - \mathbf{a}_i^{\mathsf T}\boldsymbol{\mu}^{(1)}$ 和 $V_i^* = V_i - \mathbf{b}_i^{\mathsf T}\boldsymbol{\mu}^{(2)}$。

减去常数不改变方差、协方差和相关性。由于 $\mathbf{D}_1$、$\mathbf{D}_2$ 可逆，两个尺度上可选系数一一对应，所以最大相关系数以及后续根都保持原值。

由 $\mathbf{Z}^{(1)} = \mathbf{V}_{11}^{-1/2}(\mathbf{X}^{(1)} - \boldsymbol{\mu}^{(1)})$ 与 $\mathbf{Z}^{(2)} = \mathbf{V}_{22}^{-1/2}(\mathbf{X}^{(2)} - \boldsymbol{\mu}^{(2)})$，标准化变量组的协方差矩阵即原变量组的相关矩阵：

$$
\boldsymbol{\rho}_{11} = \mathbf{V}_{11}^{-1/2}\boldsymbol{\Sigma}_{11}\mathbf{V}_{11}^{-1/2}, \quad \boldsymbol{\rho}_{22} = \mathbf{V}_{22}^{-1/2}\boldsymbol{\Sigma}_{22}\mathbf{V}_{22}^{-1/2}, \quad \boldsymbol{\rho}_{12} = \mathbf{V}_{11}^{-1/2}\boldsymbol{\Sigma}_{12}\mathbf{V}_{22}^{-1/2}
$$

对任意线性组合 $\mathbf{c}'\mathbf{Z}^{(1)}$ 和 $\mathbf{d}'\mathbf{Z}^{(2)}$，令 $\mathbf{a}' = \mathbf{c}'\mathbf{V}_{11}^{-1/2}$、$\mathbf{b}' = \mathbf{d}'\mathbf{V}_{22}^{-1/2}$，则

$$
\mathbf{c}'\mathbf{Z}^{(1)} = \mathbf{a}'\mathbf{X}^{(1)} - \mathbf{a}'\boldsymbol{\mu}^{(1)}, \quad \mathbf{d}'\mathbf{Z}^{(2)} = \mathbf{b}'\mathbf{X}^{(2)} - \mathbf{b}'\boldsymbol{\mu}^{(2)}
$$

因为平移不改变方差与相关系数，且 $\mathbf{V}_{11}^{-1/2}$、$\mathbf{V}_{22}^{-1/2}$ 可逆（线性组合之间一一对应），所以：

1. **典型相关系数不变**：$\mathbf{Z}^{(1)}$ 与 $\mathbf{Z}^{(2)}$ 的典型相关系数仍为 $\rho_1^*, \rho_2^*, \dots, \rho_p^*$。
2. **典型变量**：第 $i$ 对典型变量为

$$
U_i^* = \mathbf{a}_i'\mathbf{V}_{11}^{1/2}\mathbf{Z}^{(1)} = U_i - \mathbf{a}_i'\boldsymbol{\mu}^{(1)}, \quad V_i^* = \mathbf{b}_i'\mathbf{V}_{22}^{1/2}\mathbf{Z}^{(2)} = V_i - \mathbf{b}_i'\boldsymbol{\mu}^{(2)} \quad (i = 1, 2, \dots, p)
$$

（仅与原典型变量相差一个常数项，具有完全相同的方差 $1$ 与相关性结构）。

::::

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 572 页
