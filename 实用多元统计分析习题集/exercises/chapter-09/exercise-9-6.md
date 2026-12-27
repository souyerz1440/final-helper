---
title: 习题 9.6　因子载荷、共同度与因子得分
short_title: 9.6 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

验证下列矩阵性质

(a) $(I + L'\Psi^{-1}L)^{-1} L'\Psi^{-1}L = I - (I + L'\Psi^{-1}L)^{-1}$

提示：两边左乘 $(I + L'\Psi^{-1}L)$。

(b) $(LL' + \Psi)^{-1} = \Psi^{-1} - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}$

提示：两边右乘 $(LL' + \Psi)$ 并利用(a).

$$
(c) L ^ {\prime} (L L ^ {\prime} + \Psi) ^ {- 1} = (I + L ^ {\prime} \Psi^ {- 1} L) ^ {- 1} L ^ {\prime} \Psi^ {- 1}
$$

提示：将(b)两边右乘 $L$ ，利用(a)，并将两边取转置，注意 $(LL' + \Psi)^{-1},\Psi^{-1}$ 及 $(I + L'\Psi^{-1}L)^{-1}$ 为对称矩阵.

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

**（a）** 两边左乘 $(I + L'\Psi^{-1}L)$，左边为 $L'\Psi^{-1}L$，右边为

$$
(I + L'\Psi^{-1}L)\left[I - (I + L'\Psi^{-1}L)^{-1}\right] = (I + L'\Psi^{-1}L) - I = L'\Psi^{-1}L
$$

两边相等，再左乘可逆矩阵 $(I + L'\Psi^{-1}L)^{-1}$ 即得结论。

**（b）** 按提示在右侧乘 $(LL' + \Psi)$，得

$$
\begin{aligned}
&\left[\Psi^{-1} - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}\right](LL' + \Psi) \\
&= \Psi^{-1}(LL' + \Psi) - \Psi^{-1}L\underbrace{(I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}L}_{\text{利用 (a)}}L' - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L' \\
&= \Psi^{-1}LL' + I - \Psi^{-1}L\left[I - (I + L'\Psi^{-1}L)^{-1}\right]L' - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L' \\
&= \Psi^{-1}LL' + I - \Psi^{-1}LL' + \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L' - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L' \\
&= I
\end{aligned}
$$

从而 $(LL' + \Psi)^{-1} = \Psi^{-1} - \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}$。

**（c）** 将（b）所得等式两边右乘 $L$：

$$
\begin{aligned}
(LL' + \Psi)^{-1}L &= \Psi^{-1}L - \Psi^{-1}L\underbrace{(I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}L}_{\text{利用 (a)}} \\
&= \Psi^{-1}L - \Psi^{-1}L\left[I - (I + L'\Psi^{-1}L)^{-1}\right] = \Psi^{-1}L(I + L'\Psi^{-1}L)^{-1}
\end{aligned}
$$

利用 $(LL' + \Psi)^{-1}$、$\Psi^{-1}$ 与 $(I + L'\Psi^{-1}L)^{-1}$ 的对称性，对上式两边同时转置，即得

$$
L'(LL' + \Psi)^{-1} = (I + L'\Psi^{-1}L)^{-1}L'\Psi^{-1}
$$

**来源**　中文教材 PDF 第 424 页 · 英文教材 PDF 第 536 页 · 英文解答 PDF 第 207 页
