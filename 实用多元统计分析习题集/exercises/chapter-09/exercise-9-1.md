---
title: 习题 9.1　三变量单因子模型重构相关矩阵验证
short_title: 9.1 三变量单因子模型重构相关矩阵验证
---

[第 9 章题目目录](../chapter-09.md)

## 题目

证明对 $p = 3$ 个标准化随机变量 $Z_{1}, Z_{2}$ 和 $Z_{3}$ 的协方差矩阵

$$
\boldsymbol{\rho} = \begin{bmatrix} 1.0 & 0.63 & 0.45 \\ 0.63 & 1.0 & 0.35 \\ 0.45 & 0.35 & 1.0 \end{bmatrix}
$$

可以由 $m = 1$ 的因子模型

$$
\left\{ \begin{array}{l} Z_{1} = 0.9 F_{1} + \varepsilon_{1} \\ Z_{2} = 0.7 F_{1} + \varepsilon_{2} \\ Z_{3} = 0.5 F_{1} + \varepsilon_{3} \end{array} \right.
$$

来生成，其中 $\mathrm{Var}(F_1) = 1, \mathrm{Cov}(\varepsilon, F_1) = 0$ ，且

$$
\boldsymbol{\Psi} = \operatorname{Cov}(\varepsilon) = \begin{bmatrix} 0.19 & 0 & 0 \\ 0 & 0.51 & 0 \\ 0 & 0 & 0.75 \end{bmatrix}
$$

也即，将 $\boldsymbol{\rho}$ 写成形式 $\boldsymbol{\rho} = \boldsymbol{L}\boldsymbol{L}' + \boldsymbol{\Psi}$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

由 $Z=LF_{1}+\varepsilon $，且因子与特殊误差不相关，得 $\operatorname{Cov}(Z)=L \operatorname{Var}(F_{1})L^{\mathsf T}+\Psi =LL^{\mathsf T}+\Psi $，其中 $L=(0.9,0.7,0.5)^{\mathsf T}$。

三个非对角元为 $0.9\times 0.7=0.63$、$0.9\times 0.5=0.45$、$0.7\times 0.5=0.35$。三个对角元为 $0.81+0.19=1$、$0.49+0.51=1$、$0.25+0.75=1$，恰好重构题给相关矩阵。

$$
\boldsymbol{L}' = [0.9,\; 0.7,\; 0.5], \quad \boldsymbol{L}\boldsymbol{L}' = \begin{bmatrix} 0.81 & 0.63 & 0.45 \\ 0.63 & 0.49 & 0.35 \\ 0.45 & 0.35 & 0.25 \end{bmatrix}
$$

因此

$$
\boldsymbol{\rho} = \boldsymbol{L}\boldsymbol{L}' + \boldsymbol{\Psi}
$$

::::

**来源**　中文教材 PDF 第 423 页 · 英文教材 PDF 第 535 页 · 英文解答 PDF 第 206 页
