---
title: 习题 9.17　因子载荷、共同度与因子得分
short_title: 9.17 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

参考例 9.12, 利用该例中的信息评估 $(\hat{L}_{z}^{\prime}\hat{\Psi}_{z}^{-1}\hat{L}_{z})^{-1}$ . 注意: 令 $\hat{\Psi}_{z}$ 的第四对角元素为 0.01, 这样可以确定 $\hat{\Psi}_{z}^{-1}$ . 对标准化股价观测构造因子得分的回归和广义最小二乘法将得出几乎相同的结果吗? 提示: 参见式 (9-57) 和随后的讨论.

以下练习需使用计算机.

### 本题所用公式

**教材式（9-57）**

$$
\hat f_{j,\mathrm{reg}}=\left[I+(\widehat L^\top\widehat\Psi^{-1}\widehat L)^{-1}\right]^{-1}\hat f_{j,\mathrm{GLS}}
$$

### 题面引用的数据

**例 9.12 · 标准化股票收益率的旋转载荷及特有方差**

$$
\widehat L_z^*=\begin{bmatrix}.763&.024\\.821&.227\\.669&.104\\.118&.993\\.113&.675\end{bmatrix},\qquad\widehat\Psi_z=\operatorname{diag}(.42,.27,.54,.00,.53)
$$

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

利用例 9.12 的结果（将 $\hat{\Psi}_z$ 的第四个对角元设为 $0.01$），可得

$$
(\hat{\boldsymbol{L}}_z' \hat{\boldsymbol{\Psi}}_z^{-1} \hat{\boldsymbol{L}}_z)^{-1} = \begin{bmatrix} 0.2220 & -0.0283 \\ -0.0283 & 0.0137 \end{bmatrix}
$$

该矩阵近似为对角矩阵，但其 $(1,1)$ 元 $0.2220$ 与单位阵的对应元素 $1$ 相比明显不可忽略。由式（9-57）

$$
\hat{\boldsymbol{f}}_{j,\mathrm{reg}} = \left[I + (\hat{\boldsymbol{L}}_z' \hat{\boldsymbol{\Psi}}_z^{-1} \hat{\boldsymbol{L}}_z)^{-1}\right]^{-1}\hat{\boldsymbol{f}}_{j,\mathrm{GLS}}
$$

可见，回归法和广义最小二乘法所得的因子得分会有所不同（特别是第一因子的得分会有较明显差异）。

**来源**　中文教材 PDF 第 427 页 · 英文教材 PDF 第 539 页 · 英文解答 PDF 第 214 页
