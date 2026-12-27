---
title: 习题 9.7　因子载荷、共同度与因子得分
short_title: 9.7 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

9.7（因子模型参数化不必是唯一的。）令因子模型 $p = 2$ 和 $m = 1$ 成立.证明

$$
\begin{array}{l} \sigma_ {1 1} = l _ {1 1} ^ {2} + \psi_ {1}, \quad \sigma_ {1 2} = \sigma_ {2 1} = l _ {1 1} l _ {2 1} \\ \sigma_ {2 2} = l _ {2 1} ^ {2} + \psi_ {2} \end{array}
$$

以及对给定 $\sigma_{11},\sigma_{22}$ 和 $\sigma_{12}$ ，对 $L$ 和 $\Psi$ 存在无限多的选择.

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

由方程 $\Sigma = LL' + \Psi$（$m = 1$）得

$$
\begin{bmatrix} \sigma_{11} & \sigma_{12} \\ \sigma_{12} & \sigma_{22} \end{bmatrix} = \begin{bmatrix} \ell_{11}^{2} + \psi_{1} & \ell_{11}\ell_{21} \\ \ell_{11}\ell_{21} & \ell_{21}^{2} + \psi_{2} \end{bmatrix}
$$

所以 $\sigma_{11} = \ell_{11}^2 +\psi_1$、$\sigma_{22} = \ell_{21}^2 +\psi_2$、$\sigma_{12} = \sigma_{21} = \ell_{11}\ell_{21}$。

令 $\rho = \sigma_{12} / (\sqrt{\sigma_{11}}\sqrt{\sigma_{22}})$。当 $\sigma_{12} \neq 0$ 时，任取满足 $|\rho|\sqrt{\sigma_{22}} \leq \ell_{21} \leq \sqrt{\sigma_{22}}$ 的 $\ell_{21}$，再设 $\ell_{11} = \sigma_{12} / \ell_{21}$ 并代回验算。由 $\sigma_{12} = \ell_{11}\ell_{21}$，得到

$$
\psi_{1} = \sigma_{11} - \ell_{11}^{2} = \sigma_{11} - \frac{\sigma_{12}^{2}}{\ell_{21}^{2}} \geq \sigma_{11} - \frac{\sigma_{12}^{2}}{\rho^{2}\sigma_{22}} = \sigma_{11} - \sigma_{11} = 0
$$

并有 $\psi_{2} = \sigma_{22} - \ell_{21}^{2} \geq \sigma_{22} - \sigma_{22} = 0$。当 $\sigma_{12} = 0$ 时，可取 $\ell_{21} = 0$ 及任意满足 $\ell_{11}^2 \leq \sigma_{11}$ 的 $\ell_{11}$（或对称地取 $\ell_{11} = 0$）。由于载荷可在区间内任意取值，因而对 $L$ 和 $\Psi$ 存在无穷多种选择。

**来源**　中文教材 PDF 第 424 页 · 英文教材 PDF 第 536 页 · 英文解答 PDF 第 208 页
