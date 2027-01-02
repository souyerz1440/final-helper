---
title: 习题 M3.31　证明残差向量满足 e = (I - H)ε
short_title: M3.31 证明残差向量 e = (I - H)ε
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在列满秩多元线性回归模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$ 中，证明最小二乘残差向量 $\mathbf{e} = \mathbf{y} - \hat{\mathbf{y}}$ 可以表示为

$$
\mathbf{e} = (\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon},
$$

其中 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 为帽子矩阵。

## 答案与解析

::::{dropdown} 查看参考答案与解析

由定义，$\mathbf{e} = \mathbf{y} - \hat{\mathbf{y}} = \mathbf{y} - \mathbf{H}\mathbf{y} = (\mathbf{I}_n - \mathbf{H})\mathbf{y}$。

将 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$ 代入：

$$
\begin{aligned}
\mathbf{e} &= (\mathbf{I}_n - \mathbf{H})(\mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}) \\
&= \mathbf{X}\boldsymbol{\beta} - \mathbf{H}\mathbf{X}\boldsymbol{\beta} + (\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon}.
\end{aligned}
$$

由于 $\mathbf{H}\mathbf{X} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{X} = \mathbf{X}$，前两项精确抵消：

$$
\mathbf{e} = (\mathbf{X}\boldsymbol{\beta} - \mathbf{X}\boldsymbol{\beta}) + (\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon} = (\mathbf{I}_n - \mathbf{H})\boldsymbol{\varepsilon}.
$$

证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.31 题（教材第 131 页，解答手册第 24 页）
